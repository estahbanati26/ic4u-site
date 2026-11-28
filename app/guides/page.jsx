import Link from 'next/link';

export const metadata = {
  title: 'TV Mounting & Home AV Guides for Oklahoma City Homeowners | I Connect 4 U',
  description: 'Straight answers from a local installer: what TV mounting costs in Oklahoma City, how to hide TV wires in the wall, and more. Written from real jobs across Edmond and the OKC metro.',
  alternates: { canonical: 'https://ic4u.us/guides/' },
  openGraph: { title: 'TV Mounting & Home AV Guides for Oklahoma City Homeowners | I Connect 4 U', description: 'Straight answers from a local installer: what TV mounting costs in Oklahoma City, how to hide TV wires in the wall, and more. Written from real jobs across Edmond and the OKC metro.', url: 'https://ic4u.us/guides/', type: 'website' }
};

const GUIDES = [
  ['/guides/tv-mounting-cost-oklahoma-city/', 'TV mounting cost in Oklahoma City (2026)', 'Real prices for mounts, in-wall wiring, fireplace installs and add-ons.'],
  ['/guides/hide-tv-wires-in-wall/', 'How to hide TV wires in the wall', 'Cord covers vs. in-wall wiring, what is safe, and what it costs.'],
  ['/guides/tv-mounting-over-fireplace/', 'Mounting a TV over a fireplace', 'What it costs, the heat test, the right height, and what happens to the wires on brick.'],
  ['/vlog/', 'Install vlog', 'Video from real mounts and theater builds around the metro.'],
];

const LD = [
  {
    '@context': 'https://schema.org', '@type': 'ItemList', name: 'I Connect 4 U guides',
    itemListElement: GUIDES.map(([href, name], i) => ({ '@type': 'ListItem', position: i + 1, name, url: 'https://ic4u.us' + href }))
  },
  {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://ic4u.us/' },
      { '@type': 'ListItem', position: 2, name: 'Guides', item: 'https://ic4u.us/guides/' }
    ]
  }
];

export default function Page() {
  return (
    <>
      {LD.map((o, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(o) }} />)}
      <div className="subhero">
        <div className="wrap">
          <div className="crumb"><Link href="/">Home</Link> › Guides</div>
          <h1>Guides from the <em>guy on the ladder</em>.</h1>
          <p>Plain answers to the questions we get on every job, written from real installs across Edmond and the OKC metro.</p>
        </div>
      </div>
      <main>
        <div className="prose">
          <div className="svc" style={{ gridTemplateColumns: '1fr' }}>
            {GUIDES.map(([href, name, blurb]) => (
              <Link className="cell" key={href} href={href} style={{ textDecoration: 'none', color: 'inherit' }}>
                <b>{name}</b><span>{blurb}</span>
              </Link>
            ))}
          </div>
          <p>Have a question we haven&apos;t covered? <Link href="/#faq">Check the FAQ</Link> or call or text (469) 288-7126.</p>
          <div className="ctaband">
            <h2>Skip the reading</h2>
            <p>Price your TV mount in 30 seconds.</p>
            <Link className="btn" href="/#quote">Build my quote</Link>
          </div>
        </div>
      </main>
    </>
  );
}
