'use client';
import { useEffect, useRef, useState } from 'react';
import { SERVICES, PROPERTY, TIMELINE, BUDGET, CONTACT, serviceById, describe } from '../lib/request';

const EMAIL_ENDPOINT = 'https://formsubmit.co/ajax/arsalan.sta@gmail.com';
const DASHBOARD_ENDPOINT = 'https://ic4u-site.pages.dev/api/lead';
const LIVE_HOSTS = ['ic4u.us', 'www.ic4u.us', 'okwired.com', 'www.okwired.com', 'ic4u-site.pages.dev'];
const STEPS = ['Services', 'Details', 'The job site', 'Contact'];

function Pill({ on, onClick, children }) {
  return <button type="button" className={'rq-pill' + (on ? ' on' : '')} aria-pressed={on} onClick={onClick}>{children}</button>;
}

function Question({ q, value, onChange }) {
  if (q.type === 'num') {
    const n = Number(value ?? q.def ?? 0);
    return (
      <div className="rq-q">
        <div className="rq-ql">{q.label}</div>
        <div className="rq-num">
          <button type="button" aria-label="Less" onClick={() => onChange(Math.max(q.min, n - 1))}>−</button>
          <input type="number" inputMode="numeric" min={q.min} max={q.max} value={n} onChange={e => onChange(Math.min(q.max, Math.max(q.min, Number(e.target.value) || 0)))} aria-label={q.label} />
          <button type="button" aria-label="More" onClick={() => onChange(Math.min(q.max, n + 1))}>+</button>
        </div>
      </div>
    );
  }
  const many = q.type === 'many';
  const cur = many ? (value || []) : value;
  return (
    <div className="rq-q">
      <div className="rq-ql">{q.label}{many && <span> · pick any</span>}</div>
      <div className="rq-pills">
        {q.opts.map(o => (
          <Pill key={o} on={many ? cur.includes(o) : cur === o}
            onClick={() => onChange(many ? (cur.includes(o) ? cur.filter(x => x !== o) : [...cur, o]) : (cur === o ? '' : o))}>{o}</Pill>
        ))}
      </div>
    </div>
  );
}

export default function RequestWizard() {
  const [step, setStep] = useState(0);
  const [services, setServices] = useState([]);
  const [answers, setAnswers] = useState({});
  const [property, setProperty] = useState('');
  const [timeline, setTimeline] = useState('');
  const [budget, setBudget] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [contact, setContact] = useState('Text');
  const [honey, setHoney] = useState('');
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(null);
  const top = useRef(null);

  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get('service');
    if (s && serviceById(s)) setServices([s]);
  }, []);

  const toggle = id => setServices(v => (v.includes(id) ? v.filter(x => x !== id) : [...v, id]));
  const setAns = (sid, qid, val) => setAnswers(a => ({ ...a, [sid]: { ...(a[sid] || {}), [qid]: val } }));
  const go = n => { setStep(n); setErrors({}); setTimeout(() => top.current && top.current.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0); };

  const check = n => {
    const e = {};
    if (n === 0 && !services.length) e.services = 'Pick at least one service.';
    if (n === 2) {
      if (!property) e.property = 'Choose the type of property.';
      if (address.trim().length < 5) e.address = 'Enter the job address, or at least the city and zip.';
      if (!timeline) e.timeline = 'Choose a timeline.';
    }
    if (n === 3) {
      if (!name.trim()) e.name = 'Enter your name.';
      if (phone.replace(/\D/g, '').length < 10) e.phone = 'Enter a 10-digit phone number.';
      if (email && !/^\S+@\S+\.\S+$/.test(email)) e.email = 'Check the email address.';
    }
    setErrors(e);
    return !Object.keys(e).length;
  };
  const next = () => { if (check(step)) go(step + 1); };

  const submit = async ev => {
    ev.preventDefault();
    if (!check(3)) return;
    setSending(true);
    const request = { services, answers, property, timeline, budget, contact, company: company.trim(), email: email.trim() };
    const desc = describe(request);
    const svcNames = services.map(id => serviceById(id).short).join(' + ');
    const detailText = desc.map(d => d.service + ' — ' + (d.lines.join('; ') || 'no details')).join('\n');
    const lead = {
      Name: name.trim(), Phone: phone.trim(), Email: email.trim(), Address: address.trim(), Service: svcNames,
      Notes: notes.trim() || '(none)', request, source: window.location.hostname, _honey: honey,
    };
    const live = LIVE_HOSTS.includes(window.location.hostname) || window.location.hostname.endsWith('.ic4u-site.pages.dev');
    let ok = false;
    if (live) {
      const ctl = new AbortController();
      const t = setTimeout(() => ctl.abort(), 9000);
      const post = (url, body) => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body), signal: ctl.signal }).then(r => r.ok).catch(() => false);
      const mail = {
        _subject: `New project request: ${name.trim()} — ${svcNames}`, _template: 'table', _captcha: 'false', _honey: honey,
        Name: lead.Name, Phone: lead.Phone, Email: lead.Email || '(none)', 'Best way to reach': contact, Company: company || '(none)',
        Address: lead.Address, Property: property, Timeline: timeline, Budget: budget || 'Not given', Services: svcNames, Details: detailText, Notes: lead.Notes,
      };
      ok = (await Promise.all([post(EMAIL_ENDPOINT, mail), post(DASHBOARD_ENDPOINT, lead)])).some(Boolean);
      clearTimeout(t);
    } else {
      // Preview copy of the site: keep the request in this browser so the
      // demo orders board can show it.
      try {
        const k = 'ic4u_demo_orders';
        const list = JSON.parse(localStorage.getItem(k) || '[]');
        list.unshift({ ...lead, id: 'lead:demo:' + Date.now(), createdAt: new Date().toISOString(), status: 'new', history: [{ at: new Date().toISOString(), what: 'Request came in from the website' }] });
        localStorage.setItem(k, JSON.stringify(list.slice(0, 50)));
      } catch (e) { /* private mode */ }
      ok = true;
    }
    setSending(false);
    setDone({ ok, desc, svcNames, live });
    setTimeout(() => top.current && top.current.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0);
  };

  if (done) {
    return (
      <div className="rq" ref={top}>
        <div className="rq-done">
          <div className="rq-check" aria-hidden="true">✓</div>
          <h2>{done.ok ? 'Got it. Your request is in.' : 'We could not send that.'}</h2>
          {done.ok
            ? <p>Amir will {contact === 'Call' ? 'call' : contact === 'Email' ? 'email' : 'text'} you, usually the same day, to confirm the details and set up a walkthrough or a time.</p>
            : <p>Please call or text <a href="tel:+14692887126"><b>(469) 288-7126</b></a> and we will take it from there.</p>}
          <div className="rq-recap">
            {done.desc.map(d => (
              <div key={d.service}><b>{d.service}</b>{d.lines.length ? <ul>{d.lines.map(l => <li key={l}>{l}</li>)}</ul> : <p className="rq-muted">Details on the walkthrough</p>}</div>
            ))}
          </div>
          <p className="rq-muted">Have photos of the wall, room or panel? Text them to <a href="sms:+14692887126">(469) 288-7126</a>. It speeds up the quote.</p>
          {!done.live && <p className="rq-demo">Preview mode: this request was saved in this browser only. Open <a href="/admin/">the orders board</a> to see how it lands.</p>}
        </div>
      </div>
    );
  }

  return (
    <form className="rq" ref={top} onSubmit={submit} noValidate>
      <ol className="rq-steps" aria-label="Progress">
        {STEPS.map((s, i) => <li key={s} className={i === step ? 'cur' : i < step ? 'past' : ''}><span>{i + 1}</span>{s}</li>)}
      </ol>
      <input type="text" name="_honey" value={honey} onChange={e => setHoney(e.target.value)} style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />

      {step === 0 && (
        <fieldset>
          <legend>What can we help with? <span>Pick everything that applies.</span></legend>
          <div className="rq-svc">
            {SERVICES.map(s => (
              <button type="button" key={s.id} className={'rq-card' + (services.includes(s.id) ? ' on' : '')} aria-pressed={services.includes(s.id)} onClick={() => toggle(s.id)}>
                <span className="rq-tick" aria-hidden="true" />
                <b>{s.name}</b><small>{s.blurb}</small>
              </button>
            ))}
          </div>
          {errors.services && <p className="rq-err">{errors.services}</p>}
        </fieldset>
      )}

      {step === 1 && (
        <fieldset>
          <legend>A few quick details <span>Skip anything you are not sure about.</span></legend>
          {services.map(id => {
            const s = serviceById(id);
            return (
              <div className="rq-block" key={id}>
                <h3>{s.name}</h3>
                {s.q.map(q => <Question key={q.id} q={q} value={(answers[id] || {})[q.id]} onChange={v => setAns(id, q.id, v)} />)}
              </div>
            );
          })}
        </fieldset>
      )}

      {step === 2 && (
        <fieldset>
          <legend>The job site</legend>
          <div className="rq-q"><div className="rq-ql">Type of property</div><div className="rq-pills">{PROPERTY.map(o => <Pill key={o} on={property === o} onClick={() => setProperty(o)}>{o}</Pill>)}</div>{errors.property && <p className="rq-err">{errors.property}</p>}</div>
          <label className="rq-ql" htmlFor="rq-addr">Job address</label>
          <input id="rq-addr" className="rq-in" value={address} onChange={e => setAddress(e.target.value)} placeholder="Street, city, zip" autoComplete="street-address" />
          {errors.address && <p className="rq-err">{errors.address}</p>}
          <div className="rq-q"><div className="rq-ql">When do you want it done?</div><div className="rq-pills">{TIMELINE.map(o => <Pill key={o} on={timeline === o} onClick={() => setTimeline(o)}>{o}</Pill>)}</div>{errors.timeline && <p className="rq-err">{errors.timeline}</p>}</div>
          <div className="rq-q"><div className="rq-ql">Budget range <span>· optional</span></div><div className="rq-pills">{BUDGET.map(o => <Pill key={o} on={budget === o} onClick={() => setBudget(budget === o ? '' : o)}>{o}</Pill>)}</div></div>
          <label className="rq-ql" htmlFor="rq-notes">Anything else we should know?</label>
          <textarea id="rq-notes" className="rq-in" value={notes} onChange={e => setNotes(e.target.value)} placeholder="Gate code, ceiling height, gear you already bought, a deadline…" />
        </fieldset>
      )}

      {step === 3 && (
        <fieldset>
          <legend>How do we reach you?</legend>
          <div className="rq-two">
            <div><label className="rq-ql" htmlFor="rq-name">Name</label><input id="rq-name" className="rq-in" value={name} onChange={e => setName(e.target.value)} autoComplete="name" />{errors.name && <p className="rq-err">{errors.name}</p>}</div>
            <div><label className="rq-ql" htmlFor="rq-phone">Phone</label><input id="rq-phone" className="rq-in" type="tel" value={phone} onChange={e => setPhone(e.target.value)} autoComplete="tel" placeholder="(405) 555-0100" />{errors.phone && <p className="rq-err">{errors.phone}</p>}</div>
            <div><label className="rq-ql" htmlFor="rq-email">Email <span>· optional</span></label><input id="rq-email" className="rq-in" type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" />{errors.email && <p className="rq-err">{errors.email}</p>}</div>
            <div><label className="rq-ql" htmlFor="rq-co">Company <span>· if it is a business</span></label><input id="rq-co" className="rq-in" value={company} onChange={e => setCompany(e.target.value)} autoComplete="organization" /></div>
          </div>
          <div className="rq-q"><div className="rq-ql">Best way to reach you</div><div className="rq-pills">{CONTACT.map(o => <Pill key={o} on={contact === o} onClick={() => setContact(o)}>{o}</Pill>)}</div></div>
          <div className="rq-recap small">
            <div className="rq-ql">Your request</div>
            {describe({ services, answers }).map(d => <p key={d.service}><b>{d.service}</b>{d.lines.length ? ' — ' + d.lines.join('; ') : ''}</p>)}
            <p>{[property, timeline, budget].filter(Boolean).join(' · ')}</p>
          </div>
        </fieldset>
      )}

      <div className="rq-nav">
        {step > 0 && <button type="button" className="rq-back" onClick={() => go(step - 1)}>Back</button>}
        {step < 3
          ? <button type="button" className="btn" onClick={next}>Continue</button>
          : <button type="submit" className="btn" disabled={sending}>{sending ? 'Sending…' : 'Send my request'}</button>}
      </div>
      <p className="rq-fine">Free quotes. No spam. Prefer to talk? Call or text <a href="tel:+14692887126">(469) 288-7126</a>.</p>
    </form>
  );
}
