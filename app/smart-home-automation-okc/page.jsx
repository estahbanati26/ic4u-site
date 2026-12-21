import Link from 'next/link';

export const metadata = {
  title: 'Smart Home Installation & Automation OKC — Lights, Locks, Shades | I Connect 4 U',
  description: 'Smart home installation in Edmond & the OKC metro: smart lights and switches, locks, thermostats, shades, voice control and one-app scenes, on a network wired to handle it. Free walkthrough.',
  alternates: { canonical: 'https://ic4u.us/smart-home-automation-okc/' }
};

const FAQS = [
  ['Which smart home platform should I use?', 'Most homes do great on Google Home, Amazon Alexa or Apple Home. If you want one touchscreen and remote for lights, shades, audio and the theater, a pro system like Control4 is the step up. We recommend one at the walkthrough based on the phones you use and what you want to control.'],
  ['Do I need better WiFi for a smart home?', 'Usually, yes. Smart devices fail most often because the WiFi does not reach. We check coverage first and add wired access points where needed, so switches, cameras and speakers stay online.'],
  ['Can you install devices I already bought?', 'Yes. We install and set up smart switches, locks, thermostats, doorbells and hubs you already own, or spec and supply them for you.'],
  ['Can you do smart home wiring in a new build?', 'Yes. During prewire we run Cat6, speaker wire, shade power and keypad locations so the house is ready on move-in day.'],
];
const LD = [
  { '@context': 'https://schema.org', '@type': 'Service', name: 'Smart Home Installation & Automation', serviceType: 'Smart home installation, home automation and integration', provider: { '@id': 'https://ic4u.us/#business' }, areaServed: { '@type': 'AdministrativeArea', name: 'Oklahoma City metro' } },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://ic4u.us/' },
    { '@type': 'ListItem', position: 2, name: 'Smart Home OKC', item: 'https://ic4u.us/smart-home-automation-okc/' }] },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
];

export default function Page() {
  return (
    <>
      {LD.map((o, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(o) }} />)}
      <div className="subhero">
        <div className="wrap">
          <div className="crumb"><Link href="/">Home</Link> › Smart Home &amp; Automation</div>
          <h1>Smart home installation in the OKC metro. <em>One app, everything works.</em></h1>
          <p>Lights, locks, thermostats, shades, cameras, music and the TV, set up to work together and on a network built to carry it. Installed, programmed and explained before we leave.</p>
          <Link className="btn" href="/quote/?service=smarthome">Start a smart home project</Link>
        </div>
      </div>
      <main>
        <div className="prose">
          <h2>What we set up</h2>
          <div className="svc">
            <div className="cell"><b>Lights &amp; switches</b><span>Smart switches, dimmers and keypads. Scenes like &quot;Movie&quot;, &quot;Away&quot; and &quot;Goodnight&quot;.</span></div>
            <div className="cell"><b>Locks, doorbells &amp; garage</b><span>Keypad and app locks, video doorbells and garage controllers tied to your phone.</span></div>
            <div className="cell"><b>Climate &amp; shades</b><span>Smart thermostats and motorized shades on schedules, sensors or voice.</span></div>
            <div className="cell"><b>One app or one remote</b><span>Google Home, Alexa, Apple Home, or a pro system like Control4 for the whole house.</span></div>
          </div>

          <h2>It starts with the wiring and the network</h2>
          <p>Most smart homes fail because of weak WiFi, not the devices. We are a full low-voltage shop, so we fix the foundation first: <Link href="/low-voltage-wiring-okc/">Cat6 and wired access points</Link>, a clean rack, and power where the gear needs it. Then the automation works the same on day 300 as on day one. It also ties into your <Link href="/home-theater-installation-okc/">theater</Link>, <Link href="/whole-home-audio-okc/">whole-home audio</Link> and <Link href="/security-camera-installation-okc/">cameras</Link>.</p>

          <h2>How a project runs</h2>
          <ul>
            <li><b>1 · Request.</b> Tell us what you want to control in the <Link href="/quote/?service=smarthome">2-minute request form</Link>.</li>
            <li><b>2 · Walkthrough.</b> We check the WiFi, the panel, the switch boxes (many smart switches need a neutral wire) and what you already own.</li>
            <li><b>3 · Written quote.</b> Itemized by room and device. Supply the gear yourself or have us supply it.</li>
            <li><b>4 · Install &amp; program.</b> Devices in, scenes built, every family phone set up, and a walkthrough before we leave.</li>
          </ul>

          <h2>Common questions</h2>
          <div className="faq">
            {FAQS.map(([q, a]) => <details key={q}><summary>{q}</summary><div className="a">{a}</div></details>)}
          </div>

          <div className="ctaband">
            <h2>Make the house work for you</h2>
            <p>Free walkthrough in Edmond, Oklahoma City and the surrounding metro.</p>
            <Link className="btn" href="/quote/?service=smarthome">Start a project</Link>
          </div>
        </div>
      </main>
    </>
  );
}
