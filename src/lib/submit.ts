// Verzending van formulieren. STUB: er is nog geen endpoint.
// TODO: koppelen aan een Cloudflare Function die server-side naar Odoo schrijft (POST /api/demo en POST /api/concept).
export interface SubmitResult { ok: boolean; stub: boolean }

async function send(_endpoint: string, _payload: unknown): Promise<SubmitResult> {
  // TODO: vervangen door fetch(_endpoint, { method: 'POST', headers: {'content-type':'application/json'}, body: JSON.stringify(_payload) })
  return { ok: false, stub: true };
}

export const submitDemo = (payload: unknown) => send('/api/demo', payload);
export const submitConcept = (payload: unknown) => send('/api/concept', payload);

/** UTM-bron uit de URL, voor de lead-payload. Geen persoonsgegevens. */
export function utm(): Record<string, string> {
  const out: Record<string, string> = {};
  new URLSearchParams(location.search).forEach((v, k) => { if (k.startsWith('utm_')) out[k] = v; });
  return out;
}

export const track = (event: string, data: Record<string, unknown> = {}) =>
  (window as unknown as { dataLayer?: unknown[] }).dataLayer?.push({ event, ...data });
