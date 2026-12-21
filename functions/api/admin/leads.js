// Admin-only (behind Cloudflare Access, see _middleware.js).
// Order stages. 'booked' = Scheduled and 'done' = Completed, kept as-is so
// older leads still read correctly.
const STATUSES = ['new', 'contacted', 'walkthrough', 'quoted', 'booked', 'in_progress', 'done', 'paid', 'lost'];
const LABELS = { new: 'New', contacted: 'Contacted', walkthrough: 'Walkthrough set', quoted: 'Quote sent', booked: 'Scheduled', in_progress: 'In progress', done: 'Completed', paid: 'Paid', lost: 'Lost' };
const money = n => (n == null ? '' : '$' + Number(n).toLocaleString('en-US'));
const FIELDS = ['Name', 'Phone', 'Email', 'Address', 'Service', 'TV size', 'Mount', 'Wall', 'Wires', 'Estimate lines', 'Estimated total', 'Notes'];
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
  const log = [];
  if (body.status != null) {
    if (!STATUSES.includes(body.status)) return json({ error: 'bad status' }, 400);
    if (body.status !== lead.status) log.push('Moved to ' + LABELS[body.status]);
    lead.status = body.status;
  }
  if (body.adminNotes != null) lead.adminNotes = String(body.adminNotes).slice(0, 4000);
  const num = v => { const n = Number(v); return v === '' || v === null || !Number.isFinite(n) || n < 0 ? null : n; };
  if (body.finalPrice !== undefined) {
    const n = num(body.finalPrice);
    if (n !== (lead.finalPrice ?? null)) log.push(n == null ? 'Quote cleared' : 'Quote set to ' + money(n));
    lead.finalPrice = n;
  }
  if (body.deposit !== undefined) {
    const n = num(body.deposit);
    if (n !== (lead.deposit ?? null)) log.push(n == null ? 'Deposit cleared' : 'Deposit received ' + money(n));
    lead.deposit = n;
  }
  if (body.paid !== undefined) {
    const n = num(body.paid);
    if (n !== (lead.paid ?? null)) log.push(n == null ? 'Payment cleared' : 'Total paid ' + money(n));
    lead.paid = n;
  }
  if (body.scheduledFor !== undefined) {
    const v = String(body.scheduledFor || '').slice(0, 20);
    if (v && !/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2})?$/.test(v)) return json({ error: 'bad date' }, 400);
    if (v !== (lead.scheduledFor || '')) log.push(v ? 'Scheduled for ' + v.replace('T', ' ') : 'Schedule cleared');
    lead.scheduledFor = v;
  }
  if (body.crew !== undefined) lead.crew = String(body.crew || '').slice(0, 200);
  if (body.logNote) log.push(String(body.logNote).slice(0, 300));
  if (log.length) {
    const now = new Date().toISOString();
    lead.history = [...(lead.history || []), ...log.map(what => ({ at: now, what }))].slice(-80);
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
  lead.adminNotes = clean(input.adminNotes).slice(0, 4000);
  lead.history = [{ at: lead.createdAt, what: 'Order added by hand (' + lead.source + ')' }];
  const id = 'lead:' + String(9999999999999 - Date.now()) + ':' + crypto.randomUUID().slice(0, 8);
  await env.LEADS.put(id, JSON.stringify(lead));
  return json({ ok: true, lead: { id, ...lead } });
}
