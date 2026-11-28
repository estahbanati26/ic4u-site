'use client';
import { useEffect, useState } from 'react';
import { SIZES, OWN, FRAME, BRICK, WIRES, EXTRAS, money, mountPrice, calcQuote, bookingParams } from '../lib/pricing';

/* Admin tool: price a lead that came in by Thumbtack, phone, or text, get a
   ready-to-send message with a prefilled booking link, and save the lead to
   the dashboard. Prices come from lib/pricing.js, same as the website. */

const SITE = 'https://ic4u.us';
const SOURCES = ['Thumbtack', 'Phone call', 'Text', 'Facebook', 'Google', 'Referral', 'Other'];
const SERVICES = [
  { id: 'tv', name: 'TV mounting' },
  { id: 'theater', name: 'Home theater / surround' },
  { id: 'audio', name: 'Whole-home audio' },
  { id: 'cameras', name: 'Security cameras' },
  { id: 'wiring', name: 'Wiring / network / WiFi' },
  { id: 'other', name: 'Something else' },
];
const WALLS = [
  { id: 'drywall', name: 'Drywall' },
  { id: 'brick', name: BRICK.name, price: BRICK.price },
  { id: 'unsure', name: 'Not sure yet' },
];

function Choice({ selected, onClick, children }) {
  return (
    <button type="button" aria-pressed={selected} className={'qb-opt' + (selected ? ' sel' : '')} onClick={onClick}>
      {children}
    </button>
  );
}

const store = {
  get(k) { try { return window.localStorage.getItem(k) || ''; } catch (e) { return ''; } },
  set(k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* private mode */ } },
};

export function buildMessage({ first, sender, isTv, serviceName, q, slotA, slotB, link }) {
  const hi = `Hi${first ? ' ' + first : ''}, this is ${sender || 'Amir'} with I Connect 4 U.`;
  const out = [hi];
  if (isTv) {
    out.push('Here’s your price:');
    q.lines.forEach(([n, p]) => out.push(`• ${n}: ${typeof p === 'number' ? money(p) : p}`));
    out.push(`Total: ${money(q.total)}, all-in.`);
  } else {
    out.push(`${serviceName} jobs start with a free walkthrough so I can give you an exact price.`);
  }
  const slots = [slotA, slotB].map(s => s.trim()).filter(Boolean);
  if (slots.length === 2) out.push(`I have ${slots[0]} or ${slots[1]} open. Which works better?`);
  else if (slots.length === 1) out.push(`I have ${slots[0]} open. Does that work?`);
  else out.push('I have openings this week.');
  if (link) out.push(`${isTv ? 'Lock in your time here' : 'Book the walkthrough here'}: ${link}`);
  out.push('Questions? Call or text (469) 288-7126.');
  return out.join('\n');
}

export default function EstimateMaker() {
  const [service, setService] = useState('tv');
  const [size, setSize] = useState('s65');
  const [mount, setMount] = useState('ours');
  const [wall, setWall] = useState('drywall');
  const [wires, setWires] = useState('none');
  const [extras, setExtras] = useState([]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [source, setSource] = useState('Thumbtack');
  const [slotA, setSlotA] = useState('');
  const [slotB, setSlotB] = useState('');
  const [withLink, setWithLink] = useState(true);
  const [sender, setSender] = useState('Amir');
  const [savedId, setSavedId] = useState('');
  const [state, setState] = useState({ busy: false, msg: '', bad: false });

  useEffect(() => { const s = store.get('ic4u-sender'); if (s) setSender(s); }, []);
  // Any change after saving means the saved lead no longer matches the message.
  useEffect(() => { setSavedId(''); }, [service, size, mount, wall, wires, extras, name, phone, address, notes, source]);

  const isTv = service === 'tv';
  const serviceName = SERVICES.find(s => s.id === service).name;
  const q = calcQuote({ size, mount, wall, wires, extras });
  const toggleExtra = id => setExtras(e => (e.includes(id) ? e.filter(x => x !== id) : [...e, id]));
  const link = withLink ? `${SITE}/book/?${bookingParams({ service, size, mount, wall, wires, extras, ref: savedId })}` : '';
  const first = name.trim().split(/\s+/)[0] || '';
  const message = buildMessage({ first, sender, isTv, serviceName, q, slotA, slotB, link });
  const digits = phone.replace(/\D/g, '').slice(-10);

  const copy = async text => {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) { return false; }
  };

  const fields = () => {
    const lead = { Name: name.trim(), Phone: phone.trim(), Address: address.trim(), Service: serviceName, Notes: notes.trim() };
    if (isTv) {
      lead['TV size'] = SIZES.find(s => s.id === size).name;
      lead['Mount'] = q.frame ? 'Frame / Art TV (flush)' : q.ours ? 'We supply it' : 'Customer has one';
      lead['Wall'] = WALLS.find(w => w.id === wall).name;
      lead['Wires'] = q.wiresIncluded || wires === 'inwall' ? 'Hidden in the wall' : wires === 'cover' || q.ours ? 'Cord cover' : 'Tidied along the wall';
      lead['Estimate lines'] = q.lines.map(([n, p]) => `${n}: ${typeof p === 'number' ? money(p) : p}`).join(' | ');
      lead['Estimated total'] = money(q.total);
    }
    return lead;
  };

  const saveAndCopy = async () => {
    if (savedId) {
      const ok = await copy(message);
      setState({ busy: false, msg: ok ? 'Copied again. This lead is already on the dashboard.' : 'Copy failed. Select the text above.', bad: !ok });
      return;
    }
    if (!name.trim()) { setState({ busy: false, msg: 'Add the client’s name first.', bad: true }); return; }
    setState({ busy: true, msg: '', bad: false });
    try {
      const res = await fetch('/api/admin/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'create', lead: { ...fields(), source, estimateTotal: isTv ? q.total : null, sentMessage: message, status: 'contacted' } }),
      });
      if (!res.ok) throw new Error(res.status === 403 ? 'Your sign-in expired. Reload the page.' : 'Could not save (' + res.status + ').');
      const { lead } = await res.json();
      setSavedId(lead.id);
      const finalLink = withLink ? `${SITE}/book/?${bookingParams({ service, size, mount, wall, wires, extras, ref: lead.id })}` : '';
      const ok = await copy(buildMessage({ first, sender, isTv, serviceName, q, slotA, slotB, link: finalLink }));
      setState({ busy: false, msg: ok ? 'Saved to the dashboard and copied. Paste it into Thumbtack or your texts.' : 'Saved to the dashboard. Copy the message below.', bad: false });
    } catch (e) {
      setState({ busy: false, msg: e.message, bad: true });
    }
  };

  return (
    <div className="bf em">
      <div className="em-head">
        <div>
          <h1>New estimate</h1>
          <p className="od">Price a Thumbtack, phone, or text lead. You get a message to send and the lead goes on your dashboard.</p>
        </div>
        <a className="btn btn-ghost" href="/admin/">← Leads</a>
      </div>
      <div className="qb-grid">
        <div>
          <div className="qb-step">
            <div className="lbl">Where did they find you?</div>
            <div className="em-chips">
              {SOURCES.map(s => (
                <button key={s} type="button" aria-pressed={source === s} className={'em-chip' + (source === s ? ' sel' : '')} onClick={() => setSource(s)}>{s}</button>
              ))}
            </div>
          </div>
          <div className="qb-step">
            <div className="lbl">Client</div>
            <div className="bf-fields">
              <div><label htmlFor="em-name">Name</label><input id="em-name" value={name} onChange={e => setName(e.target.value)} autoComplete="off" /></div>
              <div><label htmlFor="em-phone">Phone (optional)</label><input id="em-phone" type="tel" value={phone} onChange={e => setPhone(e.target.value)} autoComplete="off" /></div>
            </div>
            <label htmlFor="em-addr">Address or area (optional)</label>
            <input id="em-addr" value={address} onChange={e => setAddress(e.target.value)} autoComplete="off" />
          </div>
          <div className="qb-step">
            <div className="lbl">Job</div>
            <div className="qb-opts">
              {SERVICES.map(s => (
                <Choice key={s.id} selected={service === s.id} onClick={() => setService(s.id)}><div className="on"><span>{s.name}</span></div></Choice>
              ))}
            </div>
          </div>
          {isTv && (
            <>
              <div className="qb-step">
                <div className="lbl">TV size</div>
                <div className="qb-opts">
                  {SIZES.map(o => <Choice key={o.id} selected={size === o.id} onClick={() => setSize(o.id)}><div className="on"><span>{o.name}</span></div></Choice>)}
                </div>
              </div>
              <div className="qb-step">
                <div className="lbl">Mount</div>
                <div className="qb-opts">
                  <Choice selected={q.ours} onClick={() => setMount('ours')}><div className="on"><span>We bring it</span><span className="p">{money(mountPrice(size))}</span></div></Choice>
                  <Choice selected={mount === 'mine'} onClick={() => setMount('mine')}><div className="on"><span>They have one</span><span className="p">{money(OWN[size])}</span></div></Choice>
                  <Choice selected={q.frame} onClick={() => setMount('frame')}><div className="on"><span>Frame / Art TV</span><span className="p">{money(FRAME)}</span></div></Choice>
                </div>
              </div>
              <div className="qb-step">
                <div className="lbl">Wall</div>
                <div className="qb-opts">
                  {WALLS.map(w => <Choice key={w.id} selected={wall === w.id} onClick={() => setWall(w.id)}><div className="on"><span>{w.name}</span>{w.price && <span className="p">+{money(w.price)}</span>}</div></Choice>)}
                </div>
              </div>
              <div className="qb-step">
                <div className="lbl">Wires</div>
                {q.wiresIncluded ? (
                  <div className="bf-included">Wires hidden — included with {q.frame ? 'the Frame install' : 'Premium'} ✓</div>
                ) : (
                  <div className="qb-opts">
                    {q.ours ? (
                      <Choice selected={wires !== 'inwall'} onClick={() => setWires('cover')}><div className="on"><span>Cord cover</span><span className="p">Incl.</span></div></Choice>
                    ) : (
                      <>
                        <Choice selected={wires === 'none'} onClick={() => setWires('none')}><div className="on"><span>Tidied</span><span className="p">Incl.</span></div></Choice>
                        <Choice selected={wires === 'cover'} onClick={() => setWires('cover')}><div className="on"><span>Cord cover</span><span className="p">+{money(WIRES.cover.price)}</span></div></Choice>
                      </>
                    )}
                    <Choice selected={wires === 'inwall'} onClick={() => setWires('inwall')}><div className="on"><span>In the wall</span><span className="p">+{money(WIRES.inwall.price)}</span></div></Choice>
                  </div>
                )}
              </div>
              <div className="qb-step">
                <div className="lbl">Extras</div>
                <div className="qb-opts two">
                  {EXTRAS.filter(o => !(o.includedWithOurMount && q.ours)).map(o => (
                    <Choice key={o.id} selected={extras.includes(o.id)} onClick={() => toggleExtra(o.id)}><div className="on"><span>{o.name}</span><span className="p">+{money(o.price)}</span></div></Choice>
                  ))}
                </div>
              </div>
            </>
          )}
          <div className="qb-step">
            <div className="lbl">Your notes (not sent)</div>
            <textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Second TV, parts to bring, what they asked about" />
          </div>
        </div>

        <div>
          <div className="qb-summary">
            <h3>{isTv ? 'Estimate' : 'Walkthrough'}</h3>
            {isTv ? (
              <>
                {q.lines.map(([n, p], i) => <div className="qb-line" key={i}><span>{n}</span><span className="v">{typeof p === 'number' ? money(p) : p}</span></div>)}
                <div className="qb-total"><span className="t">Total</span><span className="a">{money(q.total)}</span></div>
              </>
            ) : (
              <div className="qb-line"><span>{serviceName}</span><span className="v">Free walkthrough</span></div>
            )}
          </div>
          <div className="em-msg">
            <div className="lbl">Offer two times</div>
            <div className="bf-fields">
              <input aria-label="First time" placeholder="Tue at 2pm" value={slotA} onChange={e => setSlotA(e.target.value)} />
              <input aria-label="Second time" placeholder="Wed at 10am" value={slotB} onChange={e => setSlotB(e.target.value)} />
            </div>
            <label className="em-check"><input type="checkbox" checked={withLink} onChange={e => setWithLink(e.target.checked)} /> Include booking link</label>
            {source === 'Thumbtack' && withLink && <div className="od">Thumbtack may hide links until they hire you. If it does, send without the link.</div>}
            <label htmlFor="em-sender">Sign as</label>
            <input id="em-sender" value={sender} onChange={e => { setSender(e.target.value); store.set('ic4u-sender', e.target.value); }} />
            <label htmlFor="em-text">Message</label>
            <textarea id="em-text" className="em-text" readOnly value={message} />
            <button className="btn bf-next" type="button" onClick={saveAndCopy} disabled={state.busy}>{state.busy ? 'Saving…' : savedId ? 'Saved ✓ · Copy again' : 'Save lead + copy message'}</button>
            <div className="em-row">
              <button className="btn btn-ghost" type="button" onClick={async () => setState({ busy: false, msg: (await copy(message)) ? 'Copied (not saved).' : 'Copy failed. Select the text above.', bad: false })}>Copy only</button>
              {digits.length === 10 && <a className="btn btn-ghost" href={`sms:+1${digits}?&body=${encodeURIComponent(message)}`}>Open in Messages</a>}
            </div>
            {state.msg && <div className={state.bad ? 'bf-err' : 'em-ok'} role="status">{state.msg}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
