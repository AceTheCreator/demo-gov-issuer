import QRCode from "qrcode";
import { createOffer, EudiploError } from "@/lib/eudiplo";
import { type PidInput, toClaims, validate } from "@/lib/pid";

const OFFER_LIFETIME_SECONDS = 600;

/** Creates a test-PID offer and returns it as a QR code. */
export async function POST(request: Request) {
  let input: PidInput;
  try {
    input = (await request.json()) as PidInput;
  } catch {
    return Response.json({ error: "Invalid request body" }, { status: 400 });
  }

  const errors = validate(input);
  if (Object.keys(errors).length > 0) {
    return Response.json({ error: "Some fields are invalid", fields: errors }, { status: 400 });
  }

  try {
    const offer = await createOffer(toClaims(input), OFFER_LIFETIME_SECONDS);
    const qr = await QRCode.toDataURL(offer.uri, { width: 360, margin: 2, errorCorrectionLevel: "M" });
    return Response.json({
      session: offer.session,
      uri: offer.uri,
      qr,
      expiresAt: new Date(Date.now() + OFFER_LIFETIME_SECONDS * 1000).toISOString(),
    });
  } catch (error) {
    console.error(error);
    const status = error instanceof EudiploError && error.status === 409 ? 409 : 502;
    const message =
      status === 409
        ? "EUDIPLO rejected the claims: they do not match the credential type."
        : "Could not reach the EUDIPLO issuer. Check the server log.";
    return Response.json({ error: message }, { status });
  }
}
