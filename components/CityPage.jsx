import Link from 'next/link';

// Shared layout for /tv-mounting-<city>/ pages. Copy and prices are the same
// published flat prices as the homepage; each city's local angle lives in
// components/cities.js so pages don't read as duplicates.

// Turns "see [our page](/x/)" into text + <Link>.
function withLinks(text) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return m ? <Link key={i} href={m[2]}>{m[1]}</Link> : part;
  });
}

export function cityMeta(c) {
  const url = `https://ic4u.us/${c.slug}/`;
  const title = `TV Mounting ${c.name}, OK — From $125, Wires Hidden | I Connect 4 U`;
  return {
    title,
    description: c.description,
    alternates: { canonical: url },
    openGraph: { title, description: c.description, url, type: 'website' }
  };
}

export default function CityPage({ c }) {
  const url = `https://ic4u.us/${c.slug}/`;
  const LD = [
    {
      '@context': 'https://schema.org', '@type': 'Service',
      name: `TV Mounting in ${c.name}`, serviceType: 'TV wall mounting and installation',
      provider: { '@id': 'https://ic4u.us/#business' },
      areaServed: { '@type': 'City', name: c.name, containedInPlace: { '@type': 'State', name: 'Oklahoma' } },
      offers: [
        { '@type': 'Offer', name: 'Basic TV Mounting', price: '125', priceCurrency: 'USD' },
        { '@type': 'Offer', name: 'Standard TV Mounting with tilting mount', price: '200', priceCurrency: 'USD' },
        { '@type': 'Offer', name: 'Premium TV Mounting with in-wall wiring', price: '299', priceCurrency: 'USD' }
      ]
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: c.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))
    },
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://ic4u.us/' },
        { '@type': 'ListItem', position: 2, name: 'Service Areas', item: 'https://ic4u.us/service-areas/' },
        { '@type': 'ListItem', position: 3, name: `TV Mounting ${c.name}`, item: url }
      ]
    }
  ];

  return (
    <>
      {LD.map((o, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(o) }} />)}
      <div className="subhero">
        <div className="wrap">
          <div className="crumb"><Link href="/">Home</Link> › <Link href="/service-areas/">Service Areas</Link> › TV Mounting {c.name}</div>
          <h1>TV Mounting in <em>{c.name}, OK</em> — {c.tagline}</h1>
          <p>TV mounting in {c.name} costs <b>$125 to $299</b>, flat — no trip fee, no hourly meter. {c.intro} 4.9★ across 300+ metro installs.</p>
          <Link className="btn" href="/book/">Book online</Link>
        </div>
      </div>
      <main>
        <div className="prose">
          <h2>{c.name} TV mounting prices</h2>
          <div className="prices">
            <div className="prow"><span><b>Basic</b><small>TVs up to 65&quot; · you provide the mount · cords tidied</small></span><span className="p">$125</span></div>
            <div className="prow"><span><b>Standard — most popular</b><small>TVs up to 75&quot; · tilting mount included · every device connected · cords concealed</small></span><span className="p">$200</span></div>
            <div className="prow"><span><b>Premium</b><small>Any size · full-motion mount · wires fully in-wall · recessed outlet</small></span><span className="p">$299</span></div>
          </div>
          <p>Brick, stone, and above-fireplace mounts add $75 (<Link href="/guides/tv-mounting-over-fireplace/">fireplace guide</Link>). Frame &amp; Art TVs install flush for $250. A paintable cord-cover raceway is $50, and in-wall wiring with a recessed outlet is $120. <Link href="/#pricing">Full price list →</Link></p>

          <h2>{c.localHeading}</h2>
          {c.local.map((p, i) => <p key={i}>{withLinks(p)}</p>)}

          <h2>Why {c.name} homes book us</h2>
          <ul>
            <li><b>Flat prices, published online.</b> Build your exact quote in 30 seconds with the <Link href="/quote/">quote builder</Link>. The number you see is the number you pay.</li>
            <li><b>Evenings and weekends.</b> 8am–8pm, 7 days a week, usually on the schedule within the week.</li>
            <li><b>Every wall type.</b> Drywall, plaster, brick, stone and tile, with the right anchors for each.</li>
            <li><b>Insured &amp; background-checked</b>, 3× Thumbtack Top Pro, with <Link href="/reviews/">195+ public reviews</Link>.</li>
          </ul>

          <h2>The whole setup, one visit</h2>
          <p>Soundbars ($79), device hookup ($40), smart-TV and WiFi setup ($49), plus <Link href="/home-theater-installation-okc/">surround sound and Dolby Atmos</Link>, <Link href="/whole-home-audio-okc/">whole-home audio</Link>, <Link href="/security-camera-installation-okc/">security cameras</Link>, and <Link href="/low-voltage-wiring-okc/">Cat6 network wiring</Link>.</p>

          <h2>Common questions in {c.name}</h2>
          <div className="faq">
            {c.faq.map(([q, a]) => <details key={q}><summary>{q}</summary><div className="a">{a}</div></details>)}
          </div>

          <p>Nearby: {c.nearby.map(([href, name], i) => <span key={href}>{i > 0 ? ' · ' : ''}<Link href={href}>{name}</Link></span>)} · <Link href="/service-areas/">all service areas</Link></p>

          <div className="ctaband">
            <h2>Book your {c.name} TV mount</h2>
            <p>Pick a time online — evenings and weekends included.</p>
            <Link className="btn" href="/book/">Book online</Link>
          </div>
        </div>
      </main>
    </>
  );
}
