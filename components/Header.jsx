import Link from 'next/link';

const SERVICES = [
  ['/tv-mounting-oklahoma-city/', 'TV Mounting'],
  ['/home-theater-installation-okc/', 'Home Theater & Surround Sound'],
  ['/whole-home-audio-okc/', 'Whole-Home & Outdoor Audio'],
  ['/smart-home-automation-okc/', 'Smart Home & Automation'],
  ['/security-camera-installation-okc/', 'Security Cameras'],
  ['/low-voltage-wiring-okc/', 'Network & Low-Voltage Wiring'],
  ['/builders/', 'Builders & Contractors'],
  ['/services/', 'All Services'],
];

const AREAS = [
  ['/tv-mounting-edmond/', 'Edmond'],
  ['/tv-mounting-oklahoma-city/', 'Oklahoma City'],
  ['/tv-mounting-norman/', 'Norman'],
  ['/service-areas/', 'All Service Areas'],
];

export default function Header() {
  return (
    <header className="site">
      <div className="wrap">
        <nav className="topnav" aria-label="Main">
          <Link className="brand" href="/">I&nbsp;Connect&nbsp;<span className="glow">4</span>&nbsp;U</Link>
          <div className="navlinks">
            <div className="dropdown">
              <button type="button">Services ▾</button>
              <div className="menu">
                {SERVICES.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
              </div>
            </div>
            <div className="dropdown">
              <button type="button">Areas ▾</button>
              <div className="menu">
                {AREAS.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
              </div>
            </div>
            <Link href="/work/">Projects</Link>
            <Link href="/#pricing">Pricing</Link>
            <Link href="/reviews/">Reviews</Link>
            <Link href="/guides/">Guides</Link>
          </div>
          <div className="nav-cta">
            <a className="nav-phone" href="tel:+14692887126">📞 <span>(469) 288-7126</span></a>
            <Link className="btn-book" href="/quote/">Start a project</Link>
            <details className="mobile-nav">
              <summary>Menu</summary>
              <div className="sheet">
                <div className="grp">Services</div>
                {SERVICES.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
                <div className="grp">Areas</div>
                {AREAS.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
                <div className="grp">Proof</div>
                <Link href="/work/">Projects &amp; Photos</Link>
                <Link href="/reviews/">Reviews</Link>
                <Link href="/guides/">Guides</Link>
                <Link href="/about/">About Amir</Link>
                <div className="grp">Book</div>
                <Link href="/#pricing">Pricing</Link>
                <Link href="/quote/">Start a Project / Free Quote</Link>
                <Link href="/book/">Book online</Link>
                <a href="tel:+14692887126">Call (469) 288-7126</a>
              </div>
            </details>
          </div>
        </nav>
      </div>
    </header>
  );
}
