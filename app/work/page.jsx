import Link from 'next/link';

export const metadata = {
  title: 'Projects | Home Theaters, TV Mounts & Wiring Jobs in the OKC Metro | I Connect 4 U',
  description: 'Real projects by I Connect 4 U across Edmond and the OKC metro: a starfield-ceiling home theater, fireplace TV mounts, in-wall wiring and structured wiring panels. Our jobs, our photos.',
  alternates: { canonical: 'https://ic4u.us/work/' },
  openGraph: { title: 'Projects | Home Theaters, TV Mounts & Wiring Jobs in the OKC Metro | I Connect 4 U', description: 'Real projects by I Connect 4 U across Edmond and the OKC metro: a starfield-ceiling home theater, fireplace TV mounts, in-wall wiring and structured wiring panels. Our jobs, our photos.', url: 'https://ic4u.us/work/', type: 'website' }
};

const LD = [
  {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://ic4u.us/' },
      { '@type': 'ListItem', position: 2, name: 'Projects', item: 'https://ic4u.us/work/' }
    ]
  }
];

export default function Page() {
  return (
    <>
      {LD.map((o, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(o) }} />)}
      <div className="subhero">
        <div className="wrap">
          <div className="crumb"><Link href="/">Home</Link> › Projects</div>
          <h1>Real jobs. <em>Our photos.</em></h1>
          <p>No stock photos. Every project here is one we wired, mounted and tuned somewhere in the OKC metro.</p>
        </div>
      </div>
      <main>
        <div className="prose">
          <h2>Featured project</h2>
          <div className="svc" style={{ gridTemplateColumns: '1fr' }}>
            <Link className="cell" href="/work/starfield-home-theater/" style={{ textDecoration: 'none', color: 'inherit' }}>
              <b>Starfield-ceiling home theater</b>
              <span>Dedicated theater room with a starfield ceiling, wall-to-wall screen and surround sound, every wire run in-wall.</span>
            </Link>
          </div>
          <h2>More of our work</h2>
          <div className="svc">
            <Link className="cell" href="/gallery/" style={{ textDecoration: 'none', color: 'inherit' }}><b>Job photos</b><span>TV mounts, fireplace installs, theaters and clean in-wall wiring.</span></Link>
            <Link className="cell" href="/vlog/" style={{ textDecoration: 'none', color: 'inherit' }}><b>Install vlog</b><span>Video from real installs as we film them.</span></Link>
            <Link className="cell" href="/reviews/" style={{ textDecoration: 'none', color: 'inherit' }}><b>Reviews</b><span>What customers said after the job.</span></Link>
            <Link className="cell" href="/services/" style={{ textDecoration: 'none', color: 'inherit' }}><b>Services</b><span>Everything we install.</span></Link>
          </div>
          <div className="ctaband">
            <h2>Want yours on this page?</h2>
            <p>Free walkthrough for theaters, audio, cameras and wiring.</p>
            <Link className="btn" href="/quote/">Get a free quote</Link>
          </div>
        </div>
      </main>
    </>
  );
}
