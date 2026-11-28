// Local copy for each /tv-mounting-<city>/ page (rendered by CityPage.jsx).
// Paragraphs in `local` support [text](/path/) links.
// Keep claims plain and true: same flat prices everywhere, no license claims,
// no review-count schema. Add a city: new entry here + app/<slug>/page.jsx
// + sitemap.js + service-areas PAGES + Footer + llms.txt.

const NORMAN = ['/tv-mounting-norman/', 'Norman'];
const OKC = ['/tv-mounting-oklahoma-city/', 'Oklahoma City'];
const EDMOND = ['/tv-mounting-edmond/', 'Edmond'];
const MOORE = ['/tv-mounting-moore/', 'Moore'];
const YUKON = ['/tv-mounting-yukon/', 'Yukon'];
const MWC = ['/tv-mounting-midwest-city/', 'Midwest City'];
const MUSTANG = ['/tv-mounting-mustang/', 'Mustang'];
const GUTHRIE = ['/tv-mounting-guthrie/', 'Guthrie'];
const PIEDMONT = ['/tv-mounting-piedmont/', 'Piedmont'];
const DELCITY = ['/tv-mounting-del-city/', 'Del City'];

const noTrip = name => [`Do you charge a trip fee to ${name}?`, `No. ${name} is inside our standard OKC-metro service area, so the published price is the full price, 7 days a week, 8am to 8pm.`];
const cost = name => [`How much does TV mounting cost in ${name}, OK?`, `TV mounting in ${name} costs $125 to $299 flat. Basic is $125 with your own mount (TVs up to 65 inches), Standard is $200 with a tilting mount included and cords concealed, and Premium is $299 for any size with a full-motion mount and wires hidden in-wall. Brick, stone or above-fireplace mounts add $75.`];

export const CITIES = {
  moore: {
    slug: 'tv-mounting-moore', name: 'Moore',
    tagline: 'mounted solid, wires hidden, from $125.',
    description: 'TV mounting in Moore, OK from $125 with flat published prices. Fireplace and brick mounts, wires hidden in-wall, soundbars and full setup. 4.9★, 300+ installs, insured. Book online 7 days a week.',
    intro: 'From newer builds off 19th Street to established homes near Old Town, we hang it level, hide the wires, and connect every device.',
    localHeading: 'TV mounting in Moore homes',
    local: [
      'A lot of Moore living rooms were rebuilt or built new in the last decade, which usually means standard drywall over wood studs. That is the easiest wall there is for in-wall wiring, so most Moore installs can get the clean, no-cords-showing finish with the $120 in-wall add-on or the $299 Premium package.',
      'Brick and stone fireplaces are just as common here. We anchor into the masonry, set the height so you are not craning your neck, and run the cables through an adjacent wall or a paintable raceway when the brick will not take them.'
    ],
    faq: [
      cost('Moore'),
      noTrip('Moore'),
      ['Can you hide the wires on a new-build wall in Moore?', 'Usually, yes. Most newer Moore homes have drywall over wood studs, which takes in-wall wiring with a recessed outlet behind the TV. That is $120 as an add-on, or included with the $299 Premium mount.']
    ],
    nearby: [OKC, NORMAN, DELCITY, MWC]
  },

  yukon: {
    slug: 'tv-mounting-yukon', name: 'Yukon',
    tagline: 'new builds, clean walls, from $125.',
    description: 'TV mounting in Yukon, OK from $125 with flat published prices. In-wall wiring on new builds, fireplace mounts, soundbars and smart-TV setup. 4.9★, 300+ installs, insured. Book online 7 days a week.',
    intro: 'From the newer neighborhoods off Garth Brooks Boulevard to homes near downtown Yukon, we hang it level, hide the wires, and connect every device.',
    localHeading: 'TV mounting in Yukon homes',
    local: [
      'Yukon has grown fast on its west and north sides, and new-construction homes are some of the best walls to mount on. Drywall over studs means we can usually fish every cable inside the wall and add a recessed outlet, so nothing hangs below the TV.',
      'Building now? If your Yukon home is still under construction, it is the cheapest moment to run Cat6, speaker wire and a conduit to the TV spot before the drywall goes up. See our [prewire for builders](/builders/) page, or call and we will walk the framing with you.'
    ],
    faq: [
      cost('Yukon'),
      noTrip('Yukon'),
      ['Can you prewire a Yukon new build before drywall?', 'Yes. We run TV conduit, Cat6, speaker wire and camera cable during the framing stage for homeowners and builders. It is custom-quoted after a walkthrough and costs far less than adding it later.']
    ],
    nearby: [MUSTANG, OKC, PIEDMONT, EDMOND]
  },

  'midwest-city': {
    slug: 'tv-mounting-midwest-city', name: 'Midwest City',
    tagline: 'mounted right, moved easy, from $125.',
    description: 'TV mounting in Midwest City, OK from $125 with flat published prices. Fireplace and brick mounts, in-wall wiring, soundbars and full setup near Tinker AFB. 4.9★, 300+ installs, insured. Book online 7 days.',
    intro: 'From neighborhoods around Tinker Air Force Base to the homes near Town Center, we hang it level, hide the wires, and connect every device.',
    localHeading: 'TV mounting in Midwest City homes',
    local: [
      'Midwest City has a lot of military families moving in and out around Tinker. If you just moved in, we can mount every TV in one visit and set up the soundbar, streaming apps and WiFi so the house feels finished on day one.',
      'Many Midwest City homes are older ranch builds with brick fireplaces and plaster or thick drywall. We bring the right anchors for each wall, and when in-wall wiring is not practical we use a paintable raceway that blends in for $50.'
    ],
    faq: [
      cost('Midwest City'),
      noTrip('Midwest City'),
      ['Can you mount several TVs in one visit after a move?', 'Yes. Each TV is priced at the same flat package rate, and we can do the whole house in one trip, including soundbars, device hookup and smart-TV setup.']
    ],
    nearby: [DELCITY, OKC, MOORE, EDMOND]
  },

  mustang: {
    slug: 'tv-mounting-mustang', name: 'Mustang',
    tagline: 'in-wall clean, from $125.',
    description: 'TV mounting in Mustang, OK from $125 with flat published prices. In-wall wiring, fireplace and stone mounts, soundbars and outdoor patio TVs. 4.9★, 300+ installs, insured. Book online 7 days a week.',
    intro: 'From the newer subdivisions along SW 59th to homes near downtown Mustang, we hang it level, hide the wires, and connect every device.',
    localHeading: 'TV mounting in Mustang homes',
    local: [
      'Mustang homes tend to be newer, with open living rooms, tall walls and stone fireplaces. Big TVs on high walls need a mount rated for the weight and a height that is comfortable from the couch, which is what we set before we drill a single hole.',
      'Covered patios are popular here too. We mount outdoor-rated or covered-patio TVs on brick, stone and siding, and can add outdoor speakers through our [whole-home audio](/whole-home-audio-okc/) service.'
    ],
    faq: [
      cost('Mustang'),
      noTrip('Mustang'),
      ['Can you mount a TV on a covered patio in Mustang?', 'Yes, on brick, stone, siding or wood. Masonry adds $75. We will talk through weather exposure and power before we mount so the TV and cables are protected.']
    ],
    nearby: [YUKON, OKC, MOORE, NORMAN]
  },

  guthrie: {
    slug: 'tv-mounting-guthrie', name: 'Guthrie',
    tagline: 'careful work in older homes, from $125.',
    description: 'TV mounting in Guthrie, OK from $125 with flat published prices. Careful mounts on plaster, brick and historic walls, plus newer homes. Wires hidden, soundbars and setup. 4.9★, 300+ installs. Book online.',
    intro: 'From the historic homes near downtown Guthrie to newer houses on the edge of town, we hang it level, hide the wires, and connect every device. We are based in Edmond, a short drive away.',
    localHeading: 'Mounting TVs in Guthrie’s older homes',
    local: [
      'Guthrie has some of the oldest houses in the metro, and older walls are a different job. Plaster over lath cracks if you drill it wrong, studs are not always where a stud finder says, and brick can be soft. We take our time, find solid backing, and use anchors made for plaster and old brick so the wall stays intact.',
      'Running wires inside a plaster wall is not always possible, so we will tell you up front whether in-wall concealment will work or whether a paintable raceway is the better choice for your room.'
    ],
    faq: [
      cost('Guthrie'),
      noTrip('Guthrie'),
      ['Can you mount a TV on a plaster wall in an old Guthrie house?', 'Yes. We locate solid framing behind the plaster, pre-drill carefully to avoid cracking, and use anchors rated for plaster and lath. If the wall will not take in-wall wiring, a $50 paintable raceway keeps it tidy.']
    ],
    nearby: [EDMOND, PIEDMONT, OKC]
  },

  piedmont: {
    slug: 'tv-mounting-piedmont', name: 'Piedmont',
    tagline: 'acreage homes, big rooms, from $125.',
    description: 'TV mounting in Piedmont, OK from $125 with flat published prices. Large TVs, stone fireplaces, in-wall wiring, plus outdoor TVs, cameras and WiFi for acreage homes. 4.9★, 300+ installs. Book online.',
    intro: 'From newer neighborhoods in town to acreage homes out toward the county line, we hang it level, hide the wires, and connect every device.',
    localHeading: 'TV mounting and more for Piedmont homes',
    local: [
      'Piedmont homes are often bigger, with large living rooms, tall stone fireplaces and room for an 85-inch TV. Premium ($299) covers any size with a full-motion mount and in-wall wiring, and fireplace or stone mounts add $75.',
      'On acreage, the TV is often only part of the job. We also install wired security cameras, WiFi access points and building-to-building wireless bridges so the shop or barn gets internet too. See [network and low-voltage wiring](/low-voltage-wiring-okc/).'
    ],
    faq: [
      cost('Piedmont'),
      noTrip('Piedmont'),
      ['Can you get WiFi and cameras out to a shop or barn in Piedmont?', 'Yes. We install wired access points and point-to-point WiFi bridges between buildings, plus wired PoE cameras. Those are custom-quoted after a walkthrough.']
    ],
    nearby: [YUKON, EDMOND, GUTHRIE, OKC]
  },

  'del-city': {
    slug: 'tv-mounting-del-city', name: 'Del City',
    tagline: 'clean mounts in classic homes, from $125.',
    description: 'TV mounting in Del City, OK from $125 with flat published prices. Brick and fireplace mounts, cord covers, in-wall wiring, soundbars and setup. 4.9★, 300+ installs, insured. Book online 7 days a week.',
    intro: 'From the neighborhoods off Sunnylane to homes near Tinker, we hang it level, hide the wires, and connect every device.',
    localHeading: 'TV mounting in Del City homes',
    local: [
      'Many Del City homes are classic mid-century builds: cozy living rooms, brick fireplaces and walls that have been painted a few times. In a smaller room, the right TV height and a tilting mount make a bigger difference than screen size, so we set it for your seat, not a showroom.',
      'Older walls do not always take in-wall wiring, and that is fine. A paintable cord-cover raceway ($50) hides everything for less, and we will tell you which option fits before we start.'
    ],
    faq: [
      cost('Del City'),
      noTrip('Del City'),
      ['What is the cheapest clean option for a Del City living room?', 'Basic mounting at $125 (with your mount) plus a $50 paintable raceway hides the cords without opening the wall. Standard at $200 includes a tilting mount and cord concealment.']
    ],
    nearby: [MWC, MOORE, OKC, NORMAN]
  }
};
