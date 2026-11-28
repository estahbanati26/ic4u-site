// Admin-only (behind Cloudflare Access, see _middleware.js).
const STATUSES = ['new', 'contacted', 'booked', 'done', 'lost'];
const FIELDS = ['Name', 'Phone', 'Address', 'Service', 'TV size', 'Mount', 'Wall', 'Wires', 'Estimate lines', 'Estimated total', 'Notes'];
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

export async function onRequestGet({ env, data }) {
  if (!env.LEADS) return json({ error: 'storage' }, 503);
  const list = await env.LEADS.list({ prefix: 'lead:', limit: 300 });
  const leads = await Promise.all(list.keys.map(async k => {
    const v = await env.LEADS.get(k.name, 'json');
    return v ? { id: k.name, ...v } : null;
  }));
  return json({ user: data.user.email, leads: leads.filter(Boolean), more: !list.list_complete });
}

export async function onRequestPost({ request, env }) {
  if (!env.LEADS) return json({ error: 'storage' }, 503);
  let body;
  try { body = await request.json(); } catch (e) { return json({ error: 'bad request' }, 400); }
  if (body.action === 'create') return create(body.lead, env);
  const id = String(body.id || '');
  if (!id.startsWith('lead:')) return json({ error: 'bad id' }, 400);
  if (body.action === 'delete') {
    await env.LEADS.delete(id);
    return json({ ok: true });
  }
  const lead = await env.LEADS.get(id, 'json');
  if (!lead) return json({ error: 'not found' }, 404);
  if (body.status != null) {
    if (!STATUSES.includes(body.status)) return json({ error: 'bad status' }, 400);
    lead.status = body.status;
  }
  if (body.adminNotes != null) lead.adminNotes = String(body.adminNotes).slice(0, 4000);
  if (body.finalPrice !== undefined) {
    const n = Number(body.finalPrice);
    lead.finalPrice = body.finalPrice === '' || body.finalPrice === null || !Number.isFinite(n) || n < 0 ? null : n;
  }
  lead.updatedAt = new Date().toISOString();
  await env.LEADS.put(id, JSON.stringify(lead));
  return json({ ok: true, lead: { id, ...lead } });
}

// A lead you priced yourself (Thumbtack, a call, a text) from /admin/estimate/.
async function create(input, env) {
  if (!input || typeof input !== 'object') return json({ error: 'bad request' }, 400);
  const clean = v => String(v == null ? '' : v).slice(0, 1500).trim();
  const lead = {};
  FIELDS.forEach(f => { if (input[f] != null && clean(input[f])) lead[f] = clean(input[f]); });
  if (!lead.Name) return json({ error: 'name required' }, 400);
  const total = Number(input.estimateTotal);
  lead.estimateTotal = Number.isFinite(total) && total > 0 && total < 100000 ? total : null;
  lead.source = clean(input.source).slice(0, 80) || 'Estimate maker';
  lead.sentMessage = clean(input.sentMessage).slice(0, 1500);
  lead.createdAt = new Date().toISOString();
  lead.status = STATUSES.includes(input.status) ? input.status : 'contacted';
  lead.adminNotes = '';
  const id = 'lead:' + String(9999999999999 - Date.now()) + ':' + crypto.randomUUID().slice(0, 8);
  await env.LEADS.put(id, JSON.stringify(lead));
  return json({ ok: true, lead: { id, ...lead } });
}
