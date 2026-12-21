import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="site" id="book">
      <div className="wrap">
        <div className="foot">
          <div>
            <h2>Ready to start a project?</h2>
            <p>One TV or a whole building. Tell Amir what you need: local, insured and background-checked, serving the entire OKC metro.</p>
            <div className="fcta">
              <Link className="btn" href="/quote/">Start a project</Link>
              <a className="btn btn-ghost" href="tel:+14692887126">📞 (469) 288-7126</a>
            </div>
          </div>
          <nav className="foot-links" aria-label="Services">
            <b>Services</b>
            <Link href="/tv-mounting-oklahoma-city/">TV Mounting</Link>
            <Link href="/home-theater-installation-okc/">Home Theater OKC</Link>
            <Link href="/whole-home-audio-okc/">Whole-Home Audio</Link>
            <Link href="/smart-home-automation-okc/">Smart Home &amp; Automation</Link>
            <Link href="/security-camera-installation-okc/">Security Cameras</Link>
            <Link href="/low-voltage-wiring-okc/">Network & Low-Voltage</Link>
            <Link href="/builders/">Builders & Contractors</Link>
            <Link href="/services/">All Services</Link>
          </nav>
          <nav className="foot-links" aria-label="Areas">
            <b>Areas</b>
            <Link href="/tv-mounting-oklahoma-city/">TV Mounting OKC</Link>
            <Link href="/tv-mounting-edmond/">TV Mounting Edmond</Link>
            <Link href="/tv-mounting-norman/">TV Mounting Norman</Link>
            <Link href="/tv-mounting-moore/">TV Mounting Moore</Link>
            <Link href="/tv-mounting-yukon/">TV Mounting Yukon</Link>
            <Link href="/tv-mounting-midwest-city/">TV Mounting Midwest City</Link>
            <Link href="/tv-mounting-mustang/">TV Mounting Mustang</Link>
            <Link href="/tv-mounting-guthrie/">TV Mounting Guthrie</Link>
            <Link href="/tv-mounting-piedmont/">TV Mounting Piedmont</Link>
            <Link href="/tv-mounting-del-city/">TV Mounting Del City</Link>
            <Link href="/service-areas/">All Service Areas</Link>
          </nav>
          <nav className="foot-links" aria-label="Company">
            <b>Company</b>
            <Link href="/about/">About Amir</Link>
            <Link href="/work/">Projects & Photos</Link>
            <Link href="/reviews/">Reviews</Link>
            <Link href="/guides/">Guides</Link>
            <Link href="/vlog/">Install Vlog</Link>
            <Link href="/#pricing">TV Mounting Prices</Link>
            <Link href="/#faq">FAQ</Link>
            <Link href="/book/">Book Online</Link>
          </nav>
        </div>
        <div className="foot-meta">
          <span>© {new Date().getFullYear()} I Connect 4 U LLC · Edmond, OK · serving the OKC metro</span>
          <span>★ 4.9 · 300+ installs · background-checked & insured · 3× Thumbtack Top Pro</span>
        </div>
      </div>
    </footer>
  );
}
