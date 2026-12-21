import Link from 'next/link';
import RequestWizard from '../../components/RequestWizard';

export const metadata = {
  title: 'Start a Project — Free Quote for AV, Smart Home & Wiring | I Connect 4 U',
  description: 'Tell us about your project in 2 minutes: TV mounting, home theater, audio, cameras, network, smart home, wiring or commercial AV. Free quote from a local Edmond and OKC integrator.',
  alternates: { canonical: 'https://ic4u.us/quote/' }
};

export default function Quote() {
  return (
    <>
      <div className="subhero">
        <div className="wrap">
          <div className="crumb"><Link href="/">Home</Link> › Start a Project</div>
          <h1>Tell us about the project. <em>We will take it from there.</em></h1>
          <p>Two minutes, four steps. Pick every service you need and answer what you know. Amir follows up the same day with questions, a walkthrough time or a price. Only need a TV mounted? <Link href="/book/" style={{ color: 'var(--amber)' }}>Price it and book it now</Link>.</p>
        </div>
      </div>
      <main>
        <div className="wrap">
          <RequestWizard />
        </div>
      </main>
    </>
  );
}
