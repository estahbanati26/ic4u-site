import Link from 'next/link';

export const metadata = {
  title: 'About I Connect 4 U | Local TV Mounting & AV Installer in Edmond, OK',
  description: 'I Connect 4 U is a local audio-video and low-voltage installer based in Edmond, Oklahoma. Owner-run by Amir since 2015. 4.9 stars, 300+ installs, 3× Thumbtack Top Pro, background-checked and insured.',
  alternates: { canonical: 'https://ic4u.us/about/' },
  openGraph: { title: 'About I Connect 4 U | Local TV Mounting & AV Installer in Edmond, OK', description: 'I Connect 4 U is a local audio-video and low-voltage installer based in Edmond, Oklahoma. Owner-run by Amir since 2015. 4.9 stars, 300+ installs, 3× Thumbtack Top Pro, background-checked and insured.', url: 'https://ic4u.us/about/', type: 'website' }
};

const FAQ = [
  ['Who owns I Connect 4 U?', 'I Connect 4 U is owner-run by Amir, who does the installs. The business is based in Edmond, Oklahoma and has been installing since 2015.'],
  ['Is I Connect 4 U insured?', 'Yes. We are insured and background-checked.'],
  ['Where is I Connect 4 U located?', 'We are based in Edmond, Oklahoma and come to you anywhere in the OKC metro. There is no showroom; all work happens at your home or business.'],
  ['How do I book?', 'Book online any day of the week, or call or text (469) 288-7126.']
];

const LD = [
  { '@context': 'https://schema.org', '@type': 'AboutPage', name: 'About I Connect 4 U', url: 'https://ic4u.us/about/', about: { '@id': 'https://ic4u.us/#business' } },
  {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://ic4u.us/' },
      { '@type': 'ListItem', position: 2, name: 'About', item: 'https://ic4u.us/about/' }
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
          <div className="crumb"><Link href="/">Home</Link> › About</div>
          <h1>Local, owner-run, and <em>on the job himself</em>.</h1>
          <p>I Connect 4 U is Amir&apos;s audio-video and low-voltage company, based in Edmond and working across the OKC metro since 2015.</p>
          <Link className="btn" href="/book/">Book with Amir</Link>
        </div>
      </div>
      <main>
        <div className="prose">
          <h2>The short version</h2>
          <div className="svc">
            <div className="cell"><b>4.9★ rated</b><span>On Thumbtack, 4.8★ on Google. <Link href="/reviews/">Read the reviews</Link>.</span></div>
            <div className="cell"><b>300+ installs</b><span>TV mounts, theaters, audio, cameras and wiring.</span></div>
            <div className="cell"><b>3× Thumbtack Top Pro</b><span>Earned on real customer jobs.</span></div>
            <div className="cell"><b>Background-checked &amp; insured</b><span>In your home with both.</span></div>
            <div className="cell"><b>10+ years</b><span>Installing since 2015.</span></div>
            <div className="cell"><b>Open 7 days</b><span>9 am to 5 pm, book online any time.</span></div>
          </div>

          <h2>How we work</h2>
          <ul>
            <li><b>Published prices.</b> TV mounting has flat prices on the site. <Link href="/#pricing">See them</Link>.</li>
            <li><b>Free walkthroughs.</b> Theaters, audio, cameras and wiring get an itemized quote before any work starts.</li>
            <li><b>Wires done right.</b> Hidden in the wall wherever it can be done, and finished walls stay finished.</li>
          </ul>

          <h2>What we install</h2>
          <p><Link href="/tv-mounting-oklahoma-city/">TV mounting</Link>, <Link href="/home-theater-installation-okc/">home theater and surround sound</Link>, <Link href="/whole-home-audio-okc/">whole-home audio</Link>, <Link href="/security-camera-installation-okc/">security cameras</Link>, <Link href="/low-voltage-wiring-okc/">network and low-voltage wiring</Link>, and <Link href="/builders/">prewire for builders</Link>. We cover <Link href="/service-areas/">the whole OKC metro</Link>.</p>

          <h2>About the business</h2>
          <div className="faq">
            {FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><div className="a">{a}</div></details>)}
          </div>

          <div className="ctaband">
            <h2>Talk to Amir</h2>
            <p>Call or text (469) 288-7126, or pick a time online.</p>
            <Link className="btn" href="/book/">Book online</Link>
          </div>
        </div>
      </main>
    </>
  );
}
