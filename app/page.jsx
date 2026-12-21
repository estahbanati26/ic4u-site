import Link from 'next/link';
import { photo, photoAbs } from '../components/photos';
import Ticker from '../components/Ticker';
import QuoteBuilder from '../components/QuoteBuilder';
import TheaterSim from '../components/TheaterSim';
import RoomDiagram from '../components/RoomDiagram';
import { BasicArt, StandardArt, PremiumArt } from '../components/TierArt';
import ServiceIcon from '../components/ServiceIcon';

export const metadata = {
  title: 'TV Mounting, Home Theater & Smart Home — OKC & Edmond | I Connect 4 U',
  description: 'Full AV and smart home integration in Oklahoma City & Edmond: TV mounting from $125, home theater, audio, cameras, WiFi, wiring and automation. 4.9★, 300+ installs, insured & background-checked. Price your install in 30 seconds and book online.',
  alternates: { canonical: 'https://ic4u.us/' },
  openGraph: {
    title: 'TV Mounting OKC & Edmond — From $125 | I Connect 4 U',
    description: 'Pro TV mounting & home theater install across the OKC metro. 4.9★, 300+ installs. Price your install online and book in 60 seconds.',
    url: 'https://ic4u.us/',
    images: [{ url: photoAbs('498519005501972486'), width: 1200, height: 900, alt: 'Home theater installed by I Connect 4 U in the OKC metro' }]
  }
};

const FAQ = [
  ['How much does TV mounting cost in Oklahoma City?', <>TV mounting starts at <b>$125</b> for TVs up to 65&quot; when you provide the mount. Our most popular package is <b>$200</b> — we supply a tilting mount for TVs up to 75&quot;, connect every device, and conceal the cords. Premium installs with a full-motion mount, in-wall wiring, and recessed outlet are <b>$299</b> for any size.</>],
  ['Do you bring the TV mount, or do I need to buy one?', <>Either works. With Basic ($125) you provide the mount. Standard ($200) includes a tilting mount, Premium ($299) includes a full-motion mount, and we also offer a full-motion mount plus install for $225.</>],
  ['Can you hide the TV wires inside the wall?', <>Yes. In-wall wire concealment with a recessed outlet is $120 as an add-on — and included free with Premium. Prefer a simpler fix? A paintable cord-cover raceway is $50.</>],
  ['Can you mount a TV over a brick or stone fireplace?', <>Yes — brick, stone, tile, and above-fireplace mounts are routine for us. It adds $75 to any package for masonry anchors and extra labor.</>],
  ['What areas do you serve?', <>We&apos;re based in Edmond, OK and serve the entire OKC metro: Oklahoma City, Norman, Moore, Midwest City, Del City, Yukon, Mustang, Piedmont, Guthrie, Arcadia, Nichols Hills, The Village, Warr Acres, Bethany, Choctaw, Newcastle, Tuttle, El Reno, Shawnee, and every neighborhood in between. <a href="#areas">See the full list ↓</a></>],
  ['Are you insured and background-checked?', <>Yes. I Connect 4 U LLC is insured and background-checked, with a 4.9-star rating across 300+ installs and three-time Thumbtack Top Pro status.</>],
  ['Do you install security cameras and run Cat5/Cat6 wiring?', <>Yes — wired PoE camera systems, Cat5e/Cat6 ethernet drops, structured wiring, and all low-voltage installs. Custom-quoted after a free walkthrough. <Link href="/low-voltage-wiring-okc/">Learn more →</Link></>],
  ['Do you install surround sound and home theater systems?', <>Yes — 5.1, 7.1, 7.2, and Dolby Atmos, plus theater rooms, projectors, and whole-home audio at $150–200 per speaker installed. <Link href="/home-theater-installation-okc/">Learn more →</Link></>],
  ['Is it safe to put a TV above my fireplace?', <>Usually. Run the fire for 20–30 minutes and hold your hand on the wall where the TV will go — if it&apos;s too hot to keep your hand there, it&apos;s too hot for the TV. We check heat, height and what the wall is made of before we drill. <Link href="/guides/tv-mounting-over-fireplace/">Read the fireplace guide →</Link></>],
  ['Do you install Samsung Frame TVs?', <>Yes. Frame and other art-style TVs install flush to the wall for <b>$250</b>, with the One Connect box placed nearby so only one thin cable runs to the TV. Over a brick or stone fireplace adds $75.</>],
  ['What are your hours? Do you work weekends?', <>9am to 5pm, 7 days a week, including Saturdays and Sundays. Most installs are on the schedule within the week. <Link href="/book/">Pick a time online →</Link></>],
  ['Can you mount a TV in an apartment or rental?', <>Yes. We mount in apartments and rentals all over the metro. A paintable cord-cover raceway ($50) hides the cables without cutting drywall, which keeps it landlord-friendly.</>],
  ['Can you mount more than one TV in the same visit?', <>Yes. Each TV is priced at the same flat package rate, and we can do the living room, bedrooms and patio in one trip, plus soundbars and device setup.</>],
];

const FAQ_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    ['How much does TV mounting cost in Oklahoma City?', 'TV mounting starts at $125 for TVs up to 65 inches when you provide the mount. Our most popular package is $200, which includes a tilting mount for TVs up to 75 inches, full device hookup, and concealed cords. Premium installs with a full-motion mount, in-wall wiring, and a recessed outlet are $299 for any size TV.'],
    ['Do you bring the TV mount, or do I need to buy one?', 'Either works. With the Basic package ($125) you provide the mount. With Standard ($200) we supply a tilting mount, and with Premium ($299) we supply a full-motion mount. We also offer a full-motion mount plus install for $225.'],
    ['Can you hide the TV wires inside the wall?', 'Yes. In-wall wire concealment with a recessed outlet is $120 as an add-on and included free with the Premium package. A paintable cord-cover raceway is $50.'],
    ['Can you mount a TV over a brick or stone fireplace?', 'Yes — we mount on brick, stone, tile, and above fireplaces regularly. It adds $75 to any package for the masonry anchors and extra labor.'],
    ['What areas do you serve?', "We're based in Edmond, OK and serve the entire OKC metro: Oklahoma City, Norman, Moore, Midwest City, Del City, Yukon, Mustang, Piedmont, Guthrie, Arcadia, Nichols Hills, The Village, Warr Acres, Bethany, Choctaw, Harrah, Jones, Luther, Newcastle, Tuttle, Blanchard, El Reno, and Shawnee — including OKC, Edmond, and Norman neighborhoods like Deer Creek, Quail Creek, Gaillardia, Oak Tree, Coffee Creek, Iron Horse Ranch, Brookhaven, and Hall Park."],
    ['Are you insured and background-checked?', 'Yes. I Connect 4 U LLC is insured and background-checked, with a 4.9-star rating across 300+ installs and three-time Thumbtack Top Pro status.'],
    ['Do you install security cameras and run Cat5/Cat6 network wiring?', 'Yes — wired PoE security camera systems, Cat5e/Cat6 ethernet drops, structured wiring, and all types of low-voltage installation across the OKC metro. These are custom-quoted after a free walkthrough.'],
    ['Do you install surround sound and home theater systems?', 'Yes — 5.1, 7.1, 7.2 and Dolby Atmos systems, plus full theater rooms, projectors, and whole-home audio, at $150–200 per speaker installed (wiring included). Exact quote after a free in-home walkthrough.'],
    ['Is it safe to put a TV above my fireplace?', 'Usually. Run the fire for 20 to 30 minutes and hold your hand on the wall where the TV will go. If it is too hot to keep your hand there, it is too hot for the TV. We check heat, height and what the wall is made of before we drill.'],
    ['Do you install Samsung Frame TVs?', 'Yes. Frame and other art-style TVs install flush to the wall for $250, with the One Connect box placed nearby so only one thin cable runs to the TV. Over a brick or stone fireplace adds $75.'],
    ['What are your hours? Do you work weekends?', '9am to 5pm, 7 days a week, including Saturdays and Sundays. Most installs are on the schedule within the week.'],
    ['Can you mount a TV in an apartment or rental?', 'Yes. We mount in apartments and rentals all over the OKC metro. A paintable cord-cover raceway ($50) hides the cables without cutting drywall, which keeps it landlord-friendly.'],
    ['Can you mount more than one TV in the same visit?', 'Yes. Each TV is priced at the same flat package rate, and we can do the living room, bedrooms and patio in one trip, plus soundbars and device setup.'],
  ].map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))
};

const SERVICES = [
  ['tv', 'TV & projector mounting', 'Flat-rate from $125. Frame TVs, fireplaces, projectors and screens, wires in the wall.', '/tv-mounting-oklahoma-city/'],
  ['theater', 'Home theater & surround', '5.1 to 11.2.4 Dolby Atmos, media rooms, acoustic layout. $150–200 per speaker installed.', '/home-theater-installation-okc/'],
  ['audio', 'Whole-home & outdoor audio', 'Sonos, Bose and in-ceiling speakers, patios, pools and multi-zone music.', '/whole-home-audio-okc/'],
  ['smarthome', 'Smart home & automation', 'Lights, locks, thermostats, shades and scenes on one app or voice.', '/smart-home-automation-okc/'],
  ['cameras', 'Security cameras', 'Wired PoE cameras and doorbells for homes, stores and warehouses.', '/security-camera-installation-okc/'],
  ['network', 'Network & WiFi', 'Cat6 drops, access points, racks and bridges. WiFi that reaches every room.', '/low-voltage-wiring-okc/#network'],
  ['wiring', 'Low-voltage wiring & prewire', 'Speaker, coax, Cat6 and conduit for new builds, remodels and finished walls.', '/builders/'],
  ['commercial', 'Commercial AV', 'Offices, restaurants, gyms, churches and warehouses. Labor-only jobs welcome.', '/services/'],
];

const THUMBTACK_URL = 'https://www.thumbtack.com/profile/services/444888121324822537/';
const GOOGLE_URL = 'https://share.google/fvrsaGc6M80uW8hMI';

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }} />
      <header className="site" style={{ position: 'static' }}>
        <div className="wrap">
          <div className="hero">
            <div>
              <div className="eyebrow-lt">Full AV &amp; smart home integrator · Edmond · OKC</div>
              <h1>Wired. Mounted. Connected. <em>One crew does it all.</em></h1>
              <p className="sub">From one TV on the wall to a whole-home theater, camera and smart home system. We run the wire, mount the gear, set up the network and hand you one app that works.</p>
              <div className="hero-cta">
                <Link className="btn" href="/quote/">Start a project</Link>
                <Link className="btn btn-ghost" href="/book/">Book a TV install</Link>
              </div>
              <div className="creds">
                <span><b>★ 180+</b> five-star reviews</span>
                <span><b>300+</b> installs</span>
                <span><b>3×</b> Thumbtack Top Pro</span>
                <span><b>Background-checked</b> &amp; insured</span>
                <span><b>10+</b> years</span>
              </div>
            </div>
            <div className="hero-art" style={{ backgroundImage: 'linear-gradient(rgba(21,23,31,.45), rgba(21,23,31,.78)), url(' + photo('498519005501972486') + ')', backgroundSize: 'cover', backgroundPosition: 'center' }}>
              <span className="from-badge">ONE CREW · EVERY LAYER</span>
              <ul className="stack">
                <li><b>Wiring</b><span>Cat6, speaker, coax, prewire</span></li>
                <li><b>Mounting</b><span>TVs, projectors, cameras</span></li>
                <li><b>Network</b><span>Racks, WiFi, access points</span></li>
                <li><b>Systems</b><span>Theater, audio, security</span></li>
                <li><b>Control</b><span>Smart home, one app</span></li>
              </ul>
              <div className="note" style={{ color: '#e6e8ee' }}>Our photo: a theater we built in the OKC metro.</div>
            </div>
          </div>
        </div>
      </header>

      <Ticker />

      <main>
        <section id="services">
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">Everything We Install · Commercial &amp; Residential</div>
              <h2>Everything low-voltage, under one roof</h2>
              <p>Homes, new builds, offices and warehouses across the OKC metro. Pick one service or hand us the whole project.</p>
            </div>
            <div className="svc-grid">
              {SERVICES.map(([id, nm, nd, href]) => (
                <div className="svc-card" key={id}>
                  <span className="ic"><ServiceIcon id={id} /></span>
                  <h3>{nm}</h3>
                  <p>{nd}</p>
                  <div className="lk"><Link href={href}>Learn more</Link><Link href={'/quote/?service=' + id}>Request this →</Link></div>
                </div>
              ))}
            </div>
            <div className="process">
              <div><b>1 · Request</b><span>Tell us the job in 2 minutes, or call.</span></div>
              <div><b>2 · Walkthrough</b><span>Free site visit or video call for bigger jobs.</span></div>
              <div><b>3 · Written quote</b><span>Line by line. 50% deposit books the date.</span></div>
              <div><b>4 · Install</b><span>Labeled, tested, cleaned up, walked through.</span></div>
              <div><b>5 · Support</b><span>Workmanship warranty and a direct line to Amir.</span></div>
            </div>
            <div className="ctaband" style={{ textAlign: 'left', display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', justifyContent: 'space-between', marginBottom: 0 }}>
              <div style={{ flex: '1 1 320px' }}>
                <h2>Builders &amp; contractors</h2>
                <p style={{ marginBottom: 0 }}>Low-voltage prewire for new homes and buildouts — Cat6, coax, TV and media-wall boxes, on your schedule, labeled and tested.</p>
              </div>
              <Link className="btn" href="/builders/">See prewire services</Link>
            </div>
          </div>
        </section>

        <section id="pricing" style={{ background: 'var(--panel)' }}>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">TV Mounting Prices</div>
              <h2>Three ways to mount — pick your finish</h2>
              <p>TV mounting in Oklahoma City and Edmond costs <b>$125 to $299</b> depending on the finish. Every TV is hung level and secure — the difference is how the wires disappear.</p>
            </div>
            <div className="tiers">
              <div className="tier">
                <div className="body">
                  <h3 className="name">Basic</h3>
                  <div className="price">$125</div>
                  <div className="size">TVs up to 65&quot;</div>
                  <div className="illus"><BasicArt /></div>
                  <div className="desc"><strong>Install only — you provide the mount.</strong> Hung level and secure, cables tidied along the wall.</div>
                  <span className="cap">Cord tidied</span>
                </div>
              </div>
              <div className="tier pop">
                <div className="flag">★ Most Popular</div>
                <div className="body">
                  <h3 className="name">Standard</h3>
                  <div className="price">$200</div>
                  <div className="size">TVs up to 75&quot;</div>
                  <div className="illus"><StandardArt /></div>
                  <div className="desc"><strong>We supply the tilting mount</strong> and connect every device. Cords concealed in a clean cover.</div>
                  <span className="cap">Cord concealed</span>
                </div>
              </div>
              <div className="tier">
                <div className="body">
                  <h3 className="name">Premium</h3>
                  <div className="price">$299</div>
                  <div className="size">Any size</div>
                  <div className="illus"><PremiumArt /></div>
                  <div className="desc"><strong>Full-motion mount, wires fully in-wall</strong>, recessed outlet. Zero clutter, swivel &amp; extend.</div>
                  <span className="cap">Wires in-wall</span>
                </div>
              </div>
            </div>
            <div className="strip">
              <div className="cell">
                <div>
                  <div className="nm">Frame &amp; Art TV install</div>
                  <div className="sm">Flush, no-gap mount — wires hidden.</div>
                </div>
                <div className="pr">$250</div>
              </div>
              <div className="cell">
                <div>
                  <div className="nm">Full-motion mount + install</div>
                  <div className="sm">We supply the mount — swivel &amp; extend.</div>
                </div>
                <div className="pr">$225</div>
              </div>
            </div>
          </div>
        </section>


        <section>
          <div className="wrap">
            <div className="cols">
              <div className="card">
                <h3>Popular add-ons</h3>
                <div className="rate"><div className="rn">Cord-cover raceway</div><div className="rp">$50</div></div>
                <div className="rate"><div className="rn">In-wall wiring + recessed outlet <small>included in Premium</small></div><div className="rp">$120</div></div>
                <div className="rate"><div className="rn">Brick / stone / tile / fireplace</div><div className="rp">+$75</div></div>
                <div className="rate"><div className="rn">Old-TV haul-away</div><div className="rp">$25</div></div>
              </div>
              <div className="card">
                <h3>Device &amp; audio setup</h3>
                <div className="rate"><div className="rn">Device hookup</div><div className="rp">$40</div></div>
                <div className="rate"><div className="rn">Soundbar mount + setup</div><div className="rp">$79</div></div>
                <div className="rate"><div className="rn">WiFi / smart-TV apps</div><div className="rp">$49</div></div>
                <div className="rate"><div className="rn">Universal remote</div><div className="rp">$59</div></div>
              </div>
            </div>
          </div>
        </section>

        <section style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="surround">
              <div>
                <div className="eyebrow">Surround Sound</div>
                <h2>5.1 · 7.2 · Dolby Atmos</h2>
                <p>The premium upgrade to any mounting job. We design the layout to your room — $150–200 per speaker, wiring included. <Link href="/home-theater-installation-okc/" style={{ color: 'var(--amber)' }}>More on home theater →</Link></p>
                <a className="btn" href="#theater-sim">Estimate my theater price</a>
              </div>
              <div className="room"><RoomDiagram /></div>
            </div>
            <p className="also">Also custom quoted: <b>theater rooms · projector + screen · <Link href="/whole-home-audio-okc/" style={{ color: 'var(--amber-deep)' }}>whole-home &amp; outdoor audio (Sonos, Bose…)</Link> · <Link href="/low-voltage-wiring-okc/" style={{ color: 'var(--amber-deep)' }}>security cameras · Cat5/Cat6 &amp; structured wiring</Link> · smart-home automation</b>.</p>
          </div>
        </section>

        <section id="theater-sim" style={{ background: 'var(--panel)' }}>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">Home Theater Estimator</div>
              <h2>Simplest setup to full theater — see your range</h2>
              <p>Tap through your setup for a realistic install range — <b>$150–200 per speaker, wiring + speaker installation</b>. Equipment priced separately; exact quote at your free walkthrough.</p>
            </div>
            <TheaterSim />
          </div>
        </section>

        <section id="quote">
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">Build your quote</div>
              <h2>Price your install in 30 seconds</h2>
              <p>Tap to build your job and see the price instantly — the same upfront price you&apos;d pay, no lead fees, no middleman markup.</p>
            </div>
            <QuoteBuilder />
          </div>
        </section>

        <section id="work">
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">Recent Work</div>
              <h2>Our walls. Our wiring. Our photos.</h2>
              <p>Straight from real OKC-metro jobs — no stock photos anywhere on this site.</p>
            </div>
            <div className="gallery" style={{ margin: '0 0 22px' }}>
              <img src={photo("445544493443211267")} alt="Starfield-ceiling home theater installed by I Connect 4 U" loading="lazy" />
              <img src={photo("445544493704896520")} alt="LED-backlit TV mount with soundbar by I Connect 4 U" loading="lazy" />
              <img src={photo("445544493846822921")} alt="Clean structured wiring panel installed by I Connect 4 U" loading="lazy" />
            </div>
            <div style={{ textAlign: 'center' }}>
              <Link className="btn" href="/gallery/">See all job photos</Link>
            </div>
          </div>
        </section>

        <section id="reviews" style={{ background: 'var(--panel)' }}>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">Reviews</div>
              <h2>Rated Excellent — 4.9 across 180 reviews</h2>
              <p>94% five-star. Customers rate us highest for work quality, professionalism, and responsiveness.</p>
            </div>
            <div className="reviews">
              <div className="review">
                <div className="stars">★★★★★</div>
                <p>&quot;Great work! Able to troubleshoot a tricky mounting location with ease!&quot;</p>
                <div className="who">Toby J.<small>Hired on Thumbtack</small></div>
              </div>
              <div className="review">
                <div className="stars">★★★★★</div>
                <p>&quot;Amir did an amazing job mounting both of my TVs! He explained everything to us and also explained what would work best for us.&quot;</p>
                <div className="who">Tracy H.<small>Hired on Thumbtack</small></div>
              </div>
              <div className="review">
                <div className="stars">★★★★★</div>
                <p>&quot;Very professional and quick — took less than an hour. No hidden or additional charges, and taught us how to use the full-motion mount.&quot;</p>
                <div className="who">Alfonso R.<small>Hired on Thumbtack</small></div>
              </div>
              <div className="review">
                <div className="stars">★★★★★</div>
                <p>&quot;Did a great job mounting TVs on a brick wall over the fireplace and on our back porch — got them both done in about an hour.&quot;</p>
                <div className="who">Craig S.<small>Hired on Thumbtack</small></div>
              </div>
              <div className="review" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'center' }}>
                <div className="stars" style={{ margin: '0 auto' }}>★★★★★</div>
                <p>Real job photos — our trucks, our walls, our wiring. No stock photos.</p>
                <Link className="btn btn-ghost" style={{ borderColor: 'var(--amber)', color: 'var(--ink)' }} href="/gallery/">See job photos</Link>
              </div>
              <div className="review" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'center', background: 'var(--ink)', color: '#fff', border: 'none' }}>
                <div className="stars" style={{ margin: '0 auto' }}>★★★★★</div>
                <p style={{ color: '#c7cbd6' }}>180 reviews and counting — read them all for yourself.</p>
                <a className="btn" href={THUMBTACK_URL} target="_blank" rel="noopener">Read our Thumbtack reviews</a>
                <a className="btn btn-ghost" href={GOOGLE_URL} target="_blank" rel="noopener" style={{ marginTop: 10 }}>Find us on Google</a>
              </div>
            </div>
          </div>
        </section>

        <section id="areas">
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">Service Areas</div>
              <h2>Serving Edmond, OKC, Norman &amp; the whole metro</h2>
              <p>Based in Edmond — we come to you across the metro, usually within the week. If you&apos;re within about 45 minutes of Edmond, you&apos;re in our service area.</p>
            </div>
            <h3 style={{ fontFamily: 'var(--display, inherit)', fontSize: 15, margin: '18px 0 10px', color: 'var(--muted)' }}>Cities &amp; towns</h3>
            <div className="areas">
              <Link className="area link" href="/tv-mounting-edmond/">Edmond</Link>
              <Link className="area link" href="/tv-mounting-oklahoma-city/">Oklahoma City</Link>
              <Link className="area link" href="/tv-mounting-norman/">Norman</Link>
              <Link className="area link" href="/tv-mounting-moore/">Moore</Link>
              <Link className="area link" href="/tv-mounting-yukon/">Yukon</Link>
              <Link className="area link" href="/tv-mounting-midwest-city/">Midwest City</Link>
              <Link className="area link" href="/tv-mounting-mustang/">Mustang</Link>
              <Link className="area link" href="/tv-mounting-guthrie/">Guthrie</Link>
              <Link className="area link" href="/tv-mounting-piedmont/">Piedmont</Link>
              <Link className="area link" href="/tv-mounting-del-city/">Del City</Link>
              {['Arcadia','Nichols Hills','The Village','Warr Acres','Bethany','Choctaw','Harrah','Jones','Luther','Newcastle','Tuttle','Blanchard','El Reno','Shawnee'].map(c => <span className="area" key={c}>{c}</span>)}
            </div>
            <h3 style={{ fontFamily: 'var(--display, inherit)', fontSize: 15, margin: '18px 0 10px', color: 'var(--muted)' }}>OKC neighborhoods we&apos;re in every week</h3>
            <div className="areas">
              {['Deer Creek','Quail Creek','Gaillardia','Lake Hefner','Britton','Chisholm Creek','Classen Curve','Downtown OKC','Midtown','Bricktown','Plaza District','Paseo','Automobile Alley','Northwest OKC','South OKC'].map(c => <span className="area" key={c}>{c}</span>)}
            </div>
            <h3 style={{ fontFamily: 'var(--display, inherit)', fontSize: 15, margin: '18px 0 10px', color: 'var(--muted)' }}>Edmond neighborhoods</h3>
            <div className="areas">
              {['Oak Tree','Coffee Creek','Iron Horse Ranch','Fairfax','Twin Bridges','Cross Timbers','Huntwick','Valencia','Sorghum Mill','Olde Edmond','Covell Corridor','UCO area'].map(c => <span className="area" key={c}>{c}</span>)}
            </div>
            <h3 style={{ fontFamily: 'var(--display, inherit)', fontSize: 15, margin: '18px 0 10px', color: 'var(--muted)' }}>Norman neighborhoods</h3>
            <div className="areas">
              {['Brookhaven','Hall Park','Summit Lakes','OU campus area','East Norman','West Norman'].map(c => <span className="area" key={c}>{c}</span>)}
            </div>
            <p style={{ marginTop: 16, color: 'var(--muted)', fontSize: 14 }}>Don&apos;t see your neighborhood? If it&apos;s in the OKC metro, we cover it — <a href="tel:+14692887126" style={{ color: 'var(--amber-deep)' }}>call or text (469) 288-7126</a>.</p>
          </div>
        </section>

        <section id="faq" style={{ background: 'var(--panel)' }}>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">FAQ</div>
              <h2>TV mounting questions, answered</h2>
            </div>
            <div className="faq">
              {FAQ.map(([q, a], i) => (
                <details key={i}>
                  <summary>{q}</summary>
                  <div className="a">{a}</div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">How it works</div>
              <h2>From booking to binge-ready in three steps</h2>
            </div>
            <div className="steps">
              <div className="step"><div className="num">1</div><h4>Book</h4><p>Book online or call. Tell us your TV size and wall — pick a time that works.</p></div>
              <div className="step"><div className="num">2</div><h4>We install</h4><p>On time, clean, and tidy. Mounted level, wires handled, every device connected.</p></div>
              <div className="step"><div className="num">3</div><h4>Enjoy</h4><p>We walk you through it before we leave. Backed by 300+ happy installs.</p></div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
