import Link from 'next/link';
import { GALLERY_IDS, photo } from '../../components/photos';

const THUMBTACK_URL = 'https://www.thumbtack.com/profile/services/444888121324822537/';

export const metadata = {
  title: 'Job Photos — Real TV Mounts & Installs in OKC | I Connect 4 U',
  description: 'Real installation photos from I Connect 4 U jobs across Edmond and the OKC metro — TV mounts, fireplace installs, home theaters and clean in-wall wiring. No stock photos.',
  alternates: { canonical: 'https://ic4u.us/gallery/' }
};

export default function Gallery() {
  return (
    <>
      <div className="subhero">
        <div className="wrap">
          <div className="crumb"><Link href="/">Home</Link> › Job Photos</div>
          <h1>Real jobs. Real walls. <em>No stock photos.</em></h1>
          <p>Every photo below is our own work in OKC-metro homes — mounted level, wires handled, rooms left clean. More photos and 180+ five-star reviews live on our Thumbtack profile.</p>
          <Link className="btn" href="/book/">Book your install</Link>
        </div>
      </div>
      <main>
        <div className="wrap">
          <div className="gallery">
            {GALLERY_IDS.map(id => (
              <img key={id} src={photo(id)} alt="TV mounting and AV installation by I Connect 4 U in the Oklahoma City metro" loading="lazy" />
            ))}
          </div>
          <div className="ctaband">
            <h2>Want yours to look like this?</h2>
            <p>Pick a package, pick a time — most installs happen within the week. <a href={THUMBTACK_URL} target="_blank" rel="noopener" style={{ color: 'var(--amber)' }}>See more on Thumbtack →</a></p>
            <Link className="btn" href="/book/">Book online</Link>
          </div>
        </div>
      </main>
    </>
  );
}
