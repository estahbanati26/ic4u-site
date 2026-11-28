// Public endpoint: the booking form posts job details here.
const ALLOWED = ['ic4u.us', 'www.ic4u.us', 'okwired.com', 'www.okwired.com', 'ic4u-site.pages.dev'];
const FIELDS = ['Name', 'Phone', 'Address', 'Service', 'TV size', 'Mount', 'Wall', 'Wires', 'Estimate lines', 'Estimated total', 'Notes'];

function originOk(request) {
  const origin = request.headers.get('Origin') || '';
  try {
    const host = new URL(origin).hostname;
    return ALLOWED.includes(host) || host.endsWith('.ic4u-site.pages.dev');
  } catch (e) {
    return false;
  }
}
function cors(request) {
  const h = { 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type, Accept', Vary: 'Origin' };
  if (originOk(request)) h['Access-Control-Allow-Origin'] = request.headers.get('Origin');
  return h;
}
const json = (request, body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', ...cors(request) } });

export const onRequestOptions = ({ request }) => new Response(null, { status: 204, headers: cors(request) });

export async function onRequestPost({ request, env }) {
  if (!originOk(request)) return json(request, { ok: false }, 403);
  if (!env.LEADS) return json(request, { ok: false, error: 'storage' }, 503);
  const raw = await request.text();
  if (raw.length > 8000) return json(request, { ok: false }, 413);
  let body;
  try { body = JSON.parse(raw); } catch (e) { return json(request, { ok: false }, 400); }
  if (!body || typeof body !== 'object') return json(request, { ok: false }, 400);
  if (body._honey) return json(request, { ok: true }); // bot: pretend it worked
  const clean = v => String(v == null ? '' : v).slice(0, 1500).trim();
  const lead = {};
  FIELDS.forEach(f => { if (body[f] != null) lead[f] = clean(body[f]); });
  if (!lead.Name || lead.Phone.replace(/\D/g, '').length < 10) return json(request, { ok: false }, 400);
  const total = Number(body.estimateTotal);
  lead.estimateTotal = Number.isFinite(total) && total > 0 && total < 100000 ? total : null;
  lead.source = clean(body.source).slice(0, 80);
  // Set when the customer used an estimate link from the dashboard. Only stored,
  // never used to change the original lead (this endpoint is public).
  const ref = clean(body.ref);
  if (/^lead:[0-9]+:[0-9a-f]{8}$/.test(ref)) lead.ref = ref;
  lead.createdAt = new Date().toISOString();
  lead.status = 'new';
  lead.adminNotes = '';
  const id = 'lead:' + String(9999999999999 - Date.now()) + ':' + crypto.randomUUID().slice(0, 8);
  await env.LEADS.put(id, JSON.stringify(lead));
  return json(request, { ok: true });
}
