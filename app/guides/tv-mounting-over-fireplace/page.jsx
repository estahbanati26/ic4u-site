import Link from 'next/link';

export const metadata = {
  title: 'Mounting a TV Over a Fireplace: Cost, Heat & Height (OKC 2026) | I Connect 4 U',
  description: 'Mounting a TV above a fireplace in the OKC metro costs your package price plus $75 for brick, stone or tile ($200–$374 total for most homes). How to check heat, pick the right height, and hide wires on masonry.',
  alternates: { canonical: 'https://ic4u.us/guides/tv-mounting-over-fireplace/' },
  openGraph: { title: 'Mounting a TV Over a Fireplace: Cost, Heat & Height (OKC 2026)', description: 'What a fireplace TV mount costs in OKC, how to check heat, the right height, and how wires get hidden on brick and stone.', url: 'https://ic4u.us/guides/tv-mounting-over-fireplace/', type: 'article' }
};

const FAQ = [
  ['How much does it cost to mount a TV over a fireplace in Oklahoma City?', 'It costs your mounting package plus $75 for brick, stone, tile or above-fireplace work. That is $200 for Basic with your own mount, $275 for Standard with a tilting mount included, and $374 for Premium with a full-motion mount and in-wall wiring where the wall allows it.'],
  ['Is it safe to mount a TV above a fireplace?', 'Usually, if the wall above the mantel stays cool enough. Run the fireplace for 20 to 30 minutes, then hold your hand flat on the wall where the TV will go. If it is too hot to keep your hand there, it is too hot for the TV. A deep mantel or a heat-deflecting shelf often fixes it. Check your TV manual for its operating temperature range too.'],
  ['How high should a TV be over a fireplace?', 'As low as the mantel allows. Above a fireplace the TV usually ends up higher than ideal, so a tilting mount angled down 5 to 15 degrees makes a big difference. For tall fireplaces, a pull-down mantel mount brings the screen to eye level when you are watching.'],
  ['Can you hide the TV wires on a brick or stone fireplace?', 'Sometimes. If there is a drywall chase above the mantel, wires go inside the wall like any other install. Solid brick or stone usually cannot be fished, so we route cables through an adjacent stud wall when the layout allows, or use a paintable raceway that blends into the masonry for $50.'],
  ['Can you mount a Frame TV over a fireplace?', 'Yes. Samsung Frame and other art-style TVs install flush for $250, plus $75 for masonry. The One Connect box can go in a nearby cabinet so only one thin cable runs to the TV.']
];

const LD = [
  {
    '@context': 'https://schema.org', '@type': 'Article',
    headline: 'Mounting a TV Over a Fireplace: Cost, Heat and Height in Oklahoma City',
    author: { '@type': 'Organization', name: 'I Connect 4 U LLC', url: 'https://ic4u.us/' },
    publisher: { '@id': 'https://ic4u.us/#business' },
    datePublished: '2026-11-28', dateModified: '2026-11-28',
    mainEntityOfPage: 'https://ic4u.us/guides/tv-mounting-over-fireplace/'
  },
  {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))
  },
  {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://ic4u.us/' },
      { '@type': 'ListItem', position: 2, name: 'Guides', item: 'https://ic4u.us/guides/' },
      { '@type': 'ListItem', position: 3, name: 'TV Over a Fireplace', item: 'https://ic4u.us/guides/tv-mounting-over-fireplace/' }
    ]
  }
];

export default function Page() {
  return (
    <>
      {LD.map((o, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(o) }} />)}
      <div className="subhero">
        <div className="wrap">
          <div className="crumb"><Link href="/">Home</Link> › <Link href="/guides/">Guides</Link> › TV Over a Fireplace</div>
          <h1>Mounting a TV over a fireplace: <em>cost, heat and height</em>.</h1>
          <p>In the OKC metro, a fireplace TV mount costs your package price <b>plus $75</b> for brick, stone or tile. For most homes that is <b>$200 to $374</b> all in. Here is how to tell if your fireplace is a good spot, how high the TV should go, and what happens to the wires.</p>
          <Link className="btn" href="/quote/">Price my install in 30 seconds</Link>
        </div>
      </div>
      <main>
        <div className="prose">
          <h2>What it costs</h2>
          <div className="prices">
            <div className="prow"><span><b>Basic + fireplace</b><small>TVs up to 65&quot; · you provide the mount · masonry anchors</small></span><span className="p">$200</span></div>
            <div className="prow"><span><b>Standard + fireplace</b><small>TVs up to 75&quot; · tilting mount included · devices connected · cords concealed</small></span><span className="p">$275</span></div>
            <div className="prow"><span><b>Premium + fireplace</b><small>Any size · full-motion mount · in-wall wiring where the wall allows</small></span><span className="p">$374</span></div>
            <div className="prow"><span><b>Frame / Art TV + fireplace</b><small>Flush install · One Connect box placed nearby</small></span><span className="p">$325</span></div>
          </div>
          <p>The $75 covers masonry bits, sleeve anchors rated for the load, and the extra time brick and stone take. Drywall above the mantel with no masonry? Then it is just the normal package price. See the full <Link href="/guides/tv-mounting-cost-oklahoma-city/">TV mounting cost guide</Link>.</p>

          <h2>Step 1: The hand test for heat</h2>
          <p>Heat is the number one worry, and it is easy to check. Run the fireplace for 20 to 30 minutes, then put your palm flat on the wall where the TV will hang. <b>If you can&apos;t comfortably leave your hand there, it&apos;s too hot for a TV.</b> Gas inserts and fireplaces with a deep mantel usually pass. Wood-burning fireplaces with a shallow mantel are the ones that fail. A mantel shelf or a heat deflector often fixes it, and your TV manual lists its safe operating temperature.</p>

          <h2>Step 2: Get the height right</h2>
          <p>Over a fireplace, the TV almost always sits higher than the ideal eye-level spot. Three things keep it comfortable:</p>
          <ul>
            <li><b>Mount it as low as the mantel allows.</b> We leave just enough gap for heat and for the TV to tilt.</li>
            <li><b>Tilt it down.</b> A tilting mount angled 5 to 15 degrees toward the couch cuts glare and neck strain. Standard ($200) includes one.</li>
            <li><b>Tall fireplace? Consider a pull-down mount.</b> A mantel-style mount lowers the screen to eye level when you watch and lifts it back up after. Those are quoted per job because the mount itself costs more.</li>
          </ul>

          <h2>Step 3: Decide what happens to the wires</h2>
          <p>This depends on what is behind the wall above your mantel:</p>
          <ul>
            <li><b>Drywall chase above the mantel</b> (common in newer Edmond, Yukon and Mustang homes): wires go inside the wall with a recessed outlet behind the TV. $120 add-on, or included with Premium.</li>
            <li><b>Solid brick or stone</b> (common in older OKC, Del City and Midwest City homes): cable can&apos;t be fished through it. We route through a side stud wall when possible, or use a <b>$50 paintable raceway</b> that disappears into the grout lines.</li>
            <li><b>Soundbar or receiver?</b> We can put the components in a nearby cabinet so only one or two thin cables go up to the TV.</li>
          </ul>
          <p>More detail in <Link href="/guides/hide-tv-wires-in-wall/">how to hide TV wires in the wall</Link>, including why a TV power cord should never go inside a wall on its own.</p>

          <h2>Step 4: What we check before drilling</h2>
          <p>Is the masonry solid, or is the mortar crumbling? Is the fireplace a veneer over framing or full brick? Where is the outlet, and is there power above the mantel? Is there a gas line or flue close to where we&apos;d anchor? We look at all of that first, and if a fireplace isn&apos;t a good spot, we&apos;ll tell you before you pay for anything.</p>

          <h2>Fireplace questions</h2>
          <div className="faq">
            {FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><div className="a">{a}</div></details>)}
          </div>

          <p>Not sure what your fireplace is made of? Text a photo to <a href="tel:+14692887126">(469) 288-7126</a> and we&apos;ll tell you what it takes before you book. We mount over fireplaces all over the metro, including <Link href="/tv-mounting-edmond/">Edmond</Link>, <Link href="/tv-mounting-oklahoma-city/">Oklahoma City</Link>, <Link href="/tv-mounting-norman/">Norman</Link>, <Link href="/tv-mounting-moore/">Moore</Link>, <Link href="/tv-mounting-yukon/">Yukon</Link> and <Link href="/tv-mounting-mustang/">Mustang</Link>.</p>

          <div className="ctaband">
            <h2>Put the TV where it belongs</h2>
            <p>Book online — evenings and weekends, all over the OKC metro.</p>
            <Link className="btn" href="/book/">Book online</Link>
          </div>
        </div>
      </main>
    </>
  );
}
