import Link from 'next/link';

export const metadata = {
  title: 'Service Areas | TV Mounting & AV Installation Across the OKC Metro | I Connect 4 U',
  description: 'I Connect 4 U is based in Edmond and serves Oklahoma City, Norman, Moore, Yukon, Mustang, Midwest City and the rest of the OKC metro for TV mounting, home theater, cameras and low-voltage wiring. See every city we cover.',
  alternates: { canonical: 'https://ic4u.us/service-areas/' },
  openGraph: { title: 'Service Areas | TV Mounting & AV Installation Across the OKC Metro | I Connect 4 U', description: 'I Connect 4 U is based in Edmond and serves Oklahoma City, Norman, Moore, Yukon, Mustang, Midwest City and the rest of the OKC metro for TV mounting, home theater, cameras and low-voltage wiring. See every city we cover.', url: 'https://ic4u.us/service-areas/', type: 'website' }
};

const PAGES = [
  ['/tv-mounting-edmond/', 'Edmond'],
  ['/tv-mounting-oklahoma-city/', 'Oklahoma City'],
  ['/tv-mounting-norman/', 'Norman'],
  ['/tv-mounting-moore/', 'Moore'],
  ['/tv-mounting-yukon/', 'Yukon'],
  ['/tv-mounting-midwest-city/', 'Midwest City'],
  ['/tv-mounting-mustang/', 'Mustang'],
  ['/tv-mounting-guthrie/', 'Guthrie'],
  ['/tv-mounting-piedmont/', 'Piedmont'],
  ['/tv-mounting-del-city/', 'Del City'],
];
const CITIES = ['Arcadia','Nichols Hills','The Village','Warr Acres','Bethany','Choctaw','Harrah','Jones','Luther','Newcastle','Tuttle','Blanchard','El Reno','Shawnee','Deer Creek'];

const FAQ = [
  ['What areas does I Connect 4 U serve?', 'We are based in Edmond, Oklahoma and serve the whole OKC metro: ' + PAGES.map(p => p[1]).concat(CITIES).join(', ') + '. If you are within about 45 minutes of Edmond, you are in our service area.'],
  ['How soon can you come out?', 'Usually within the week. You can pick a time online, 7 days a week.']
];

const LD = [
  {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://ic4u.us/' },
      { '@type': 'ListItem', position: 2, name: 'Service Areas', item: 'https://ic4u.us/service-areas/' }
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
          <div className="crumb"><Link href="/">Home</Link> › Service Areas</div>
          <h1>Based in Edmond. <em>Serving the whole OKC metro.</em></h1>
          <p>If you&apos;re within about 45 minutes of Edmond, you&apos;re in our service area. Usually on the schedule within the week.</p>
          <Link className="btn" href="/book/">Book online</Link>
        </div>
      </div>
      <main>
        <div className="prose">
          <h2>City pages</h2>
          <div className="areas">
            {PAGES.map(([href, name]) => <Link className="area link" key={href} href={href}>{name}</Link>)}
          </div>
          <h2>Also serving</h2>
          <div className="areas">
            {CITIES.map(c => <span className="area" key={c}>{c}</span>)}
          </div>
          <h2>What we do in every city</h2>
          <p><Link href="/tv-mounting-oklahoma-city/">TV mounting</Link>, <Link href="/home-theater-installation-okc/">home theater and surround sound</Link>, <Link href="/whole-home-audio-okc/">whole-home audio</Link>, <Link href="/security-camera-installation-okc/">security cameras</Link>, and <Link href="/low-voltage-wiring-okc/">network and low-voltage wiring</Link>. See <Link href="/services/">all services</Link>.</p>

          <h2>Service area questions</h2>
          <div className="faq">
            {FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><div className="a">{a}</div></details>)}
          </div>

          <div className="ctaband">
            <h2>Not sure if we come to you?</h2>
            <p>Call or text (469) 288-7126 and ask.</p>
            <Link className="btn" href="/book/">Book online</Link>
          </div>
        </div>
      </main>
    </>
  );
}
