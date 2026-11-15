import "server-only";

/**
 * Minimal EUDIPLO management API client for the Demo Government issuer.
 * Runs on the server only: the client secret never reaches the browser.
 */

// Read at request time, so the app builds without secrets.
const baseUrl = () => required("EUDIPLO_URL").replace(/\/+$/, "");
const credentialConfigId = () => process.env.CREDENTIAL_CONFIG_ID ?? "pid";

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable ${name}`);
  return value;
}

let cachedToken: { value: string; expiresAt: number } | undefined;

async function token(): Promise<string> {
  if (cachedToken && cachedToken.expiresAt > Date.now() + 30_000) {
    return cachedToken.value;
  }
  const res = await fetch(`${baseUrl()}/api/oauth2/token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "client_credentials",
      client_id: required("EUDIPLO_CLIENT_ID"),
      client_secret: required("EUDIPLO_CLIENT_SECRET"),
    }),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new EudiploError(`Token request failed (${res.status})`, res.status);
  }
  const body = (await res.json()) as { access_token: string; expires_in?: number };
  cachedToken = {
    value: body.access_token,
    expiresAt: Date.now() + (body.expires_in ?? 300) * 1000,
  };
  return cachedToken.value;
}

export class EudiploError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(`${baseUrl()}${path}`, {
    ...init,
    headers: {
      ...init.headers,
      Authorization: `Bearer ${await token()}`,
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });
  if (!res.ok) {
    const detail = await res.text();
    throw new EudiploError(`${init.method ?? "GET"} ${path} failed (${res.status}): ${detail}`, res.status);
  }
  return (await res.json()) as T;
}

export type OfferResult = { session: string; uri: string };

/** Creates a single-use pre-authorized offer. Never fetch the returned URI yourself: the first fetch consumes it. */
export function createOffer(claims: Record<string, unknown>, lifetimeSeconds: number) {
  return api<OfferResult>("/api/issuer/offer", {
    method: "POST",
    body: JSON.stringify({
      response_type: "uri",
      flow: "pre_authorized_code",
      credentialConfigurationIds: [credentialConfigId()],
      credentialClaims: {
        [credentialConfigId()]: { type: "inline", claims },
      },
      offerLifetimeSeconds: lifetimeSeconds,
    }),
  });
}

export type SessionStatus = "active" | "fetched" | "completed" | "failed" | "expired";

export async function getSessionStatus(sessionId: string): Promise<SessionStatus> {
  const session = await api<{ status: SessionStatus }>(`/api/session/${encodeURIComponent(sessionId)}`);
  return session.status;
}
