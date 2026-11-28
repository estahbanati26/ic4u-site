import Link from 'next/link';

import { money, OWN, STANDARD, PREMIUM } from '../../lib/pricing';

export const metadata = {
  title: 'AV & Low-Voltage Services in Oklahoma City & Edmond | TV Mounting, Home Theater, Cameras | I Connect 4 U',
  description: 'Every service I Connect 4 U offers in the OKC metro: TV mounting from $125, home theater and surround sound, whole-home audio, security cameras, Cat6 network wiring and builder prewire. Flat prices on TV mounts, free walkthroughs on bigger jobs.',
  alternates: { canonical: 'https://ic4u.us/services/' },
  openGraph: { title: 'AV & Low-Voltage Services in Oklahoma City & Edmond | TV Mounting, Home Theater, Cameras | I Connect 4 U', description: 'Every service I Connect 4 U offers in the OKC metro: TV mounting from $125, home theater and surround sound, whole-home audio, security cameras, Cat6 network wiring and builder prewire. Flat prices on TV mounts, free walkthroughs on bigger jobs.', url: 'https://ic4u.us/services/', type: 'website' }
};

const SERVICES = [
  ['/tv-mounting-oklahoma-city/', 'TV mounting', `From ${money(OWN.s65)}`, 'Flat published prices. Wires covered or hidden in the wall, fireplace and brick mounts, devices hooked up.'],
  ['/home-theater-installation-okc/', 'Home theater & surround sound', 'Custom quote', '5.1, 7.1 and Dolby Atmos, projectors and screens, dedicated theater rooms.'],
  ['/whole-home-audio-okc/', 'Whole-home & outdoor audio', 'Custom quote', 'Sonos, Bose, in-ceiling speakers, patio and outdoor zones.'],
  ['/security-camera-installation-okc/', 'Security cameras', 'Custom quote', 'Wired PoE camera systems and video doorbells. Your gear or a system we spec.'],
  ['/low-voltage-wiring-okc/', 'Network & low-voltage wiring', 'Custom quote', 'Cat5e/Cat6 drops, structured wiring panels, WiFi access points, coax.'],
  ['/builders/', 'Builders & contractors', 'Custom quote', 'Low-voltage prewire for new builds and remodels.'],
];

const FAQ = [
  ['What does I Connect 4 U do?', 'I Connect 4 U is a residential audio-video and low-voltage installer based in Edmond, Oklahoma. We mount TVs, build home theaters and surround sound systems, install whole-home audio and security cameras, and run network and structured wiring across the OKC metro.'],
  ['Which services have flat prices?', `TV mounting has flat published prices: from ${money(OWN.s65)} for a TV up to 65 inches, ${money(STANDARD)} for the Standard package and ${money(PREMIUM)} for Premium with in-wall wiring. Everything else is custom quoted after a free walkthrough.`],
  ['Do you do commercial work?', 'Yes. We wire and install for offices, shops and storefronts as well as homes.'],
  ['What areas do you serve?', 'Edmond, Oklahoma City, Norman and the rest of the OKC metro, roughly anywhere within 45 minutes of Edmond.']
];

const LD = [
  {
    '@context': 'https://schema.org', '@type': 'ItemList', name: 'I Connect 4 U services',
    itemListElement: SERVICES.map(([href, name], i) => ({ '@type': 'ListItem', position: i + 1, name, url: 'https://ic4u.us' + href }))
  },
  {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://ic4u.us/' },
      { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://ic4u.us/services/' }
    ]
  },
  {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))
  }
];

export default function Page() {
  return (
    <>
      {LD.map((o, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(o) }} />)}
      <div className="subhero">
        <div className="wrap">
          <div className="crumb"><Link href="/">Home</Link> › Services</div>
          <h1>Everything we install in the <em>OKC metro</em>.</h1>
          <p>One local crew for the TV on the wall, the sound in the room, the cameras outside and the wire behind all of it. Flat prices on TV mounts. Free walkthrough and itemized quote on everything bigger.</p>
          <Link className="btn" href="/book/">Book online</Link>
        </div>
      </div>
      <main>
        <div className="prose">
          <h2>Services</h2>
          <div className="svc">
            {SERVICES.map(([href, name, price, blurb]) => (
              <Link className="cell" key={href} href={href} style={{ textDecoration: 'none', color: 'inherit' }}>
                <b style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>{name}<span style={{ color: 'var(--amber-deep)', fontSize: '.85rem', whiteSpace: 'nowrap' }}>{price}</span></b>
                <span>{blurb}</span>
              </Link>
            ))}
          </div>
          <p>Not sure which one you need? <Link href="/quote/">Tell us about the job</Link> and Amir will get back to you the same day, or price a TV mount yourself with the <Link href="/#quote">30-second quote builder</Link>.</p>

          <h2>Common questions</h2>
          <div className="faq">
            {FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><div className="a">{a}</div></details>)}
          </div>

          <div className="ctaband">
            <h2>Ready when you are</h2>
            <p>4.9★ · 300+ installs · background-checked &amp; insured · 3× Thumbtack Top Pro</p>
            <Link className="btn" href="/book/">Book online</Link>
          </div>
        </div>
      </main>
    </>
  );
}
