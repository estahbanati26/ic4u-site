// Admin-only (behind Cloudflare Access, see _middleware.js).
const STATUSES = ['new', 'contacted', 'booked', 'done', 'lost'];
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
