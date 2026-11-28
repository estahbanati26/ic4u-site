import Link from 'next/link';

export const metadata = {
  title: 'Security Camera Installation Oklahoma City & Edmond | Wired PoE Cameras | I Connect 4 U',
  description: 'Security camera installation in Oklahoma City, Edmond and the OKC metro. Wired PoE camera systems cabled clean and in-wall. We install your cameras (Reolink, Lorex, Ubiquiti, Ring) or spec a system to your budget. Free walkthrough and itemized quote.',
  alternates: { canonical: 'https://ic4u.us/security-camera-installation-okc/' },
  openGraph: { title: 'Security Camera Installation Oklahoma City & Edmond | Wired PoE Cameras | I Connect 4 U', description: 'Security camera installation in Oklahoma City, Edmond and the OKC metro. Wired PoE camera systems cabled clean and in-wall. We install your cameras (Reolink, Lorex, Ubiquiti, Ring) or spec a system to your budget. Free walkthrough and itemized quote.', url: 'https://ic4u.us/security-camera-installation-okc/', type: 'website' }
};

const FAQ = [
  ['Who installs security cameras in Oklahoma City?', 'I Connect 4 U installs and wires security camera systems for homes and small businesses across Oklahoma City, Edmond and the rest of the metro. We are a local, insured, background-checked installer based in Edmond with 300+ installs and a 4.9 star rating.'],
  ['How much does security camera installation cost in OKC?', 'Camera jobs are custom quoted. The price depends on how many cameras you want, where they mount, and how the cable gets there (attic, crawlspace or exterior wall). The walkthrough is free and you get an itemized price per camera before any work starts.'],
  ['Will you install cameras I already bought?', 'Yes. We install and wire customer-supplied systems such as Reolink, Lorex, Ubiquiti and Ring. If you are starting from scratch we will help you pick a system that fits your budget.'],
  ['Wired or wireless cameras, which is better?', 'Wired PoE (power over ethernet) is our specialty and what we recommend when the cable can be run. One cable carries power and video, so there are no batteries to change and no WiFi dropouts.'],
  ['Can you run camera wire in a finished house?', 'In most homes, yes. We fish cable through the attic, crawlspace and wall cavities so finished walls stay finished.']
];

const LD = [
  {
    '@context': 'https://schema.org', '@type': 'Service',
    name: 'Security Camera Installation',
    serviceType: 'Security camera installation and wiring',
    provider: { '@id': 'https://ic4u.us/#business' },
    areaServed: { '@type': 'AdministrativeArea', name: 'Oklahoma City metro' },
    offers: { '@type': 'Offer', priceSpecification: { '@type': 'PriceSpecification', description: 'Custom quote after free walkthrough' } }
  },
  {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://ic4u.us/' },
      { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://ic4u.us/services/' },
      { '@type': 'ListItem', position: 3, name: 'Security Camera Installation OKC', item: 'https://ic4u.us/security-camera-installation-okc/' }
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
          <div className="crumb"><Link href="/">Home</Link> › <Link href="/services/">Services</Link> › Security Cameras</div>
          <h1>Security camera installation in <em>Oklahoma City &amp; Edmond</em>.</h1>
          <p>Wired PoE camera systems, cabled clean and in-wall by a local insured pro. Bring your own cameras or let us spec a system to your budget. Free walkthrough, itemized quote, no obligation.</p>
          <Link className="btn" href="/book/?service=cameras">Book a free walkthrough</Link>
        </div>
      </div>
      <main>
        <div className="prose">
          <h2>What we do on a camera job</h2>
          <div className="svc">
            <div className="cell"><b>Wired PoE camera systems</b><span>One cable per camera for power and video. No batteries to change, no WiFi dropouts.</span></div>
            <div className="cell"><b>Your gear or ours to spec</b><span>We install customer-supplied systems (Reolink, Lorex, Ubiquiti, Ring and others) or help you choose one that fits the budget.</span></div>
            <div className="cell"><b>Clean cable runs</b><span>Cable fished through the attic, crawlspace and wall cavities. Finished walls stay finished.</span></div>
            <div className="cell"><b>Set up before we leave</b><span>Cameras aimed, connected, and pulled up on your phone before we pack up.</span></div>
            <div className="cell"><b>Homes and small businesses</b><span>Front doors, driveways, backyards, shops, offices and storefronts across the metro.</span></div>
            <div className="cell"><b>Video doorbells</b><span>Doorbell cameras mounted, wired and added to your app.</span></div>
          </div>

          <h2>How the quote works</h2>
          <ul>
            <li><b>1 · Free walkthrough.</b> We count camera positions, check attic and crawl access, and talk through what you want to see.</li>
            <li><b>2 · Itemized quote.</b> A clear price per camera. No hourly surprises.</li>
            <li><b>3 · Install day.</b> Cables run and terminated, cameras aimed, app working on your phone.</li>
          </ul>

          <h2>Pairs well with</h2>
          <p>Most camera jobs share cable paths with other work. While we&apos;re in the attic we can add <Link href="/low-voltage-wiring-okc/">Cat6 network drops and WiFi access points</Link>, wire up <Link href="/whole-home-audio-okc/">in-ceiling speakers</Link>, or <Link href="/tv-mounting-oklahoma-city/">mount a TV</Link> with the wires hidden in the wall. Building new? See <Link href="/builders/">prewire for builders</Link>.</p>

          <h2>Security camera questions</h2>
          <div className="faq">
            {FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><div className="a">{a}</div></details>)}
          </div>

          <div className="ctaband">
            <h2>See every corner of your place</h2>
            <p>Free camera walkthrough anywhere in the OKC metro. Call or text (469) 288-7126.</p>
            <Link className="btn" href="/book/?service=cameras">Book a free walkthrough</Link>
          </div>
        </div>
      </main>
    </>
  );
}
