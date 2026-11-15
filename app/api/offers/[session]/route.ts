import { getSessionStatus } from "@/lib/eudiplo";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Reports whether the wallet has picked up the offer. */
export async function GET(_request: Request, { params }: { params: Promise<{ session: string }> }) {
  const { session } = await params;
  if (!UUID.test(session)) {
    return Response.json({ error: "Unknown session" }, { status: 404 });
  }
  try {
    return Response.json({ status: await getSessionStatus(session) });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Could not read the session" }, { status: 502 });
  }
}
