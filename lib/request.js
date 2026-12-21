// Project request catalog. One list drives the public request form and the
// way each answer is labeled in the admin orders board.
// Question types: 'one' (pick one), 'many' (pick any), 'num' (number), 'text'.

export const SERVICES = [
  {
    id: 'tv', name: 'TV & projector mounting', short: 'TV mounting',
    blurb: 'TVs, Frame TVs, projectors and screens, wires hidden.',
    q: [
      { id: 'count', label: 'How many TVs or screens?', type: 'num', min: 1, max: 20, def: 1 },
      { id: 'size', label: 'Largest screen size', type: 'one', opts: ['Up to 55"', '56–65"', '66–75"', '76–85"', '86" or bigger', 'Projector + screen'] },
      { id: 'wall', label: 'What is it going on?', type: 'many', opts: ['Drywall', 'Over a fireplace', 'Brick / stone', 'Ceiling (projector)', 'Not sure'] },
      { id: 'mount', label: 'Mount', type: 'one', opts: ['I have one', 'Supply a tilting mount', 'Supply a full-motion mount', 'Frame / flush mount', 'Help me pick'] },
      { id: 'wires', label: 'Wires', type: 'one', opts: ['Hide in the wall', 'Cord cover is fine', 'Just tidy them'] },
      { id: 'extras', label: 'Add to the visit', type: 'many', opts: ['Soundbar', 'Device hookup', 'Remove old TV', 'Smart TV / apps setup'] },
    ],
  },
  {
    id: 'theater', name: 'Home theater & surround', short: 'Home theater',
    blurb: '5.1 to Dolby Atmos, media rooms, projectors.',
    q: [
      { id: 'layout', label: 'Speaker layout', type: 'one', opts: ['5.1', '7.1', '5.1.2 / 5.1.4 Atmos', '7.1.4 Atmos or bigger', 'Help me design it'] },
      { id: 'room', label: 'The room', type: 'one', opts: ['Living room', 'Dedicated theater room', 'Basement / bonus room', 'Outdoor'] },
      { id: 'gear', label: 'Equipment', type: 'one', opts: ['I have it all', 'I have some of it', 'Spec and supply it for me'] },
      { id: 'speakers', label: 'Speaker style', type: 'many', opts: ['In-wall / in-ceiling', 'Bookshelf / tower', 'Not sure'] },
    ],
  },
  {
    id: 'audio', name: 'Whole-home & outdoor audio', short: 'Audio',
    blurb: 'Sonos, in-ceiling speakers, patios, multi-zone.',
    q: [
      { id: 'zones', label: 'How many rooms or zones?', type: 'num', min: 1, max: 30, def: 2 },
      { id: 'where', label: 'Where', type: 'many', opts: ['Inside rooms', 'Patio / backyard', 'Pool area', 'Garage / gym', 'Office / store'] },
      { id: 'system', label: 'System', type: 'one', opts: ['Sonos', 'Bose', 'Wired amp / receiver', 'Help me pick'] },
      { id: 'gear', label: 'Equipment', type: 'one', opts: ['I have it', 'Supply it for me'] },
    ],
  },
  {
    id: 'cameras', name: 'Security cameras & doorbells', short: 'Cameras',
    blurb: 'Wired PoE cameras, recorders, video doorbells.',
    q: [
      { id: 'count', label: 'About how many cameras?', type: 'num', min: 1, max: 200, def: 4 },
      { id: 'where', label: 'Where', type: 'many', opts: ['Outside', 'Inside', 'Warehouse / high ceilings', 'Parking lot / gates'] },
      { id: 'gear', label: 'Equipment', type: 'one', opts: ['I have the cameras', 'Supply cameras + recorder', 'Wiring only, for now'] },
      { id: 'existing', label: 'Anything there now?', type: 'one', opts: ['Nothing yet', 'Replacing an old system', 'Adding to a system'] },
      { id: 'extras', label: 'Also need', type: 'many', opts: ['Video doorbell', 'Phone app setup', 'Remote viewing for staff'] },
    ],
  },
  {
    id: 'network', name: 'Network, WiFi & Cat6', short: 'Network',
    blurb: 'Ethernet drops, access points, racks, bridges.',
    q: [
      { id: 'drops', label: 'How many network drops?', type: 'num', min: 0, max: 500, def: 4 },
      { id: 'need', label: 'What do you need?', type: 'many', opts: ['Ethernet drops', 'WiFi access points', 'Mesh / dead-zone fix', 'Building-to-building bridge', 'Rack / patch panel cleanup'] },
      { id: 'problem', label: 'Main problem today', type: 'one', opts: ['WiFi does not reach', 'Slow / drops out', 'New space, nothing wired', 'Just adding more'] },
    ],
  },
  {
    id: 'smarthome', name: 'Smart home & automation', short: 'Smart home',
    blurb: 'Lights, locks, thermostats, shades, one app.',
    q: [
      { id: 'what', label: 'What should be smart?', type: 'many', opts: ['Lights & switches', 'Door locks', 'Thermostats', 'Shades', 'Garage door', 'Voice control', 'Scenes / one app for everything'] },
      { id: 'platform', label: 'Platform', type: 'one', opts: ['Google Home', 'Amazon Alexa', 'Apple Home', 'Control4 / pro system', 'Help me pick'] },
      { id: 'gear', label: 'Devices', type: 'one', opts: ['I have them', 'Supply them for me', 'Some of each'] },
    ],
  },
  {
    id: 'wiring', name: 'Low-voltage wiring & prewire', short: 'Wiring',
    blurb: 'Speaker, coax, Cat6, conduit, new-build prewire.',
    q: [
      { id: 'kind', label: 'What kind?', type: 'many', opts: ['New-build prewire', 'Speaker wire', 'Coax', 'Cat6', 'Conduit / smurf tube', 'Fishing wire in finished walls'] },
      { id: 'stage', label: 'Construction stage', type: 'one', opts: ['Open studs', 'Finished walls', 'Remodel', 'Not sure'] },
    ],
  },
  {
    id: 'commercial', name: 'Commercial AV', short: 'Commercial',
    blurb: 'Offices, restaurants, gyms, churches, warehouses.',
    q: [
      { id: 'type', label: 'Type of space', type: 'one', opts: ['Office', 'Restaurant / bar', 'Retail', 'Gym', 'Church', 'Warehouse', 'Other'] },
      { id: 'need', label: 'What is the job?', type: 'many', opts: ['TVs / menu boards', 'Conference room', 'Background music', 'Cameras', 'Network / WiFi', 'Labor only, gear on site'] },
      { id: 'sqft', label: 'Rough size (sq ft)', type: 'num', min: 0, max: 1000000, def: 0 },
    ],
  },
];

export const PROPERTY = ['House', 'Apartment / condo', 'New construction', 'Business'];
export const TIMELINE = ['ASAP', 'Within 2 weeks', 'This month', '1–3 months', 'Just planning'];
export const BUDGET = ['Under $500', '$500–1,500', '$1,500–5,000', '$5,000–15,000', '$15,000+', 'Not sure yet'];
export const CONTACT = ['Text', 'Call', 'Email'];

export const serviceById = id => SERVICES.find(s => s.id === id);

// Turn a request into readable lines, used by the email, the admin board and
// the confirmation screen so everyone reads the same thing.
export function describe(req) {
  const out = [];
  (req.services || []).forEach(id => {
    const s = serviceById(id);
    if (!s) return;
    const a = (req.answers || {})[id] || {};
    const parts = s.q.map(q => {
      const v = a[q.id];
      if (v == null || v === '' || (Array.isArray(v) && !v.length) || (q.type === 'num' && !Number(v))) return null;
      return q.label.replace(/\?$/, '') + ': ' + (Array.isArray(v) ? v.join(', ') : v);
    }).filter(Boolean);
    out.push({ service: s.name, lines: parts });
  });
  return out;
}
