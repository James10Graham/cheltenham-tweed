// One-off: fetch OpenStreetMap data around the shop and write src/data/map.json.
// Run with `npm run map`. The output is committed, so builds never touch the network.
// Data © OpenStreetMap contributors, ODbL (https://www.openstreetmap.org/copyright).
import { writeFile } from 'node:fs/promises';

const SHOP = { lat: 51.9008531, lon: -2.0753222 };
const VIEW = 450; // metres from the shop shown on the map
const KEEP = 520; // geometry kept a little beyond the view so edges are not cut short
const FETCH = 700; // metres fetched, so the three named places are surely inside
const M_PER_DEG = 111320;
const mPerLon = M_PER_DEG * Math.cos((SHOP.lat * Math.PI) / 180);

// The places the page talks about, by OSM id, with the name we show.
const PLACES = [
  {
    type: 'way',
    id: 893128167,
    kind: 'car-park',
    name: 'Regent Arcade car park',
  },
  {
    type: 'way',
    id: 166330734,
    kind: 'car-park',
    name: 'Rodney Road car park',
  },
  {
    type: 'node',
    id: 10633378690,
    kind: 'bus-station',
    name: 'Royal Well bus station',
  },
];

const dLat = FETCH / M_PER_DEG;
const dLon = FETCH / mPerLon;
const bbox = [
  SHOP.lat - dLat,
  SHOP.lon - dLon,
  SHOP.lat + dLat,
  SHOP.lon + dLon,
]
  .map((n) => n.toFixed(5))
  .join(',');

const query = `[out:json][timeout:60];
(
  way["highway"](${bbox});
  way["building"](${bbox});
  way["leisure"~"^(park|garden|pitch)$"](${bbox});
  way["landuse"~"^(grass|recreation_ground|village_green)$"](${bbox});
  way["natural"="water"](${bbox});
  ${PLACES.map((p) => `${p.type}(${p.id});`).join('\n  ')}
  node["shop"="clothes"]["name"~"Cheltenham Tweed"](${bbox});
);
out geom;`;

const ENDPOINTS = [
  'https://overpass-api.de/api/interpreter',
  'https://overpass.kumi.systems/api/interpreter',
  'https://overpass.private.coffee/api/interpreter',
];
const UA = 'cheltenham-tweed-map-build/1.0 (info@cheltenhamtweed.co.uk)';

async function fetchOverpass() {
  for (const url of ENDPOINTS) {
    try {
      console.log(`Trying ${url}`);
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'User-Agent': UA,
          'Content-Type': 'application/x-www-form-urlencoded',
          Accept: 'application/json',
        },
        body: 'data=' + encodeURIComponent(query),
        signal: AbortSignal.timeout(90_000),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      console.warn(`  failed: ${err.message}`);
    }
  }
  console.warn(
    'No Overpass endpoint answered. Falling back to the OSM map API.',
  );
  return fetchOsmApi();
}

// Fallback: the plain OSM map API returns every object in the box (about 10 MB),
// which we reshape into the elements Overpass would have given us.
async function fetchOsmApi() {
  const [s, w, n, e] = bbox.split(',');
  const res = await fetch(
    `https://api.openstreetmap.org/api/0.6/map.json?bbox=${w},${s},${e},${n}`,
    {
      headers: { 'User-Agent': UA },
      signal: AbortSignal.timeout(120_000),
    },
  );
  if (!res.ok) throw new Error(`OSM API HTTP ${res.status}`);
  const { elements } = await res.json();
  const nodes = new Map(
    elements.filter((x) => x.type === 'node').map((x) => [x.id, x]),
  );
  const shaped = [];
  for (const el of elements) {
    if (el.type === 'node') shaped.push(el);
    if (el.type === 'way') {
      const geometry = el.nodes
        .map((id) => nodes.get(id))
        .filter(Boolean)
        .map(({ lat, lon }) => ({ lat, lon }));
      shaped.push({ type: 'way', id: el.id, tags: el.tags ?? {}, geometry });
    }
  }
  return { elements: shaped };
}

const project = ({ lat, lon }) => [
  Math.round((lon - SHOP.lon) * mPerLon),
  Math.round(-(lat - SHOP.lat) * M_PER_DEG),
];

function distToSegment(p, a, b) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len2 = dx * dx + dy * dy;
  const t = len2
    ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / len2))
    : 0;
  return Math.hypot(p[0] - (a[0] + t * dx), p[1] - (a[1] + t * dy));
}

// Douglas-Peucker, tolerance in metres.
function simplify(points, tol) {
  if (points.length <= 2) return points;
  const [a, b] = [points[0], points[points.length - 1]];
  let index = 0;
  let max = 0;
  for (let i = 1; i < points.length - 1; i++) {
    const d = distToSegment(points[i], a, b);
    if (d > max) {
      index = i;
      max = d;
    }
  }
  if (max <= tol) return [a, b];
  return [
    ...simplify(points.slice(0, index + 1), tol).slice(0, -1),
    ...simplify(points.slice(index), tol),
  ];
}

const pathLength = (pts) =>
  pts.reduce(
    (s, p, i) =>
      i ? s + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0,
    0,
  );
const centroid = (pts) => [
  Math.round(pts.reduce((s, p) => s + p[0], 0) / pts.length),
  Math.round(pts.reduce((s, p) => s + p[1], 0) / pts.length),
];
const near = (p, r) => Math.abs(p[0]) <= r && Math.abs(p[1]) <= r;
const area = (pts) =>
  Math.abs(
    pts.reduce(
      (s, p, i) =>
        s +
        (pts[(i + 1) % pts.length][0] - p[0]) *
          (pts[(i + 1) % pts.length][1] + p[1]),
      0,
    ),
  ) / 2;

// Footpaths, steps and cycleways are left out: inside a town centre they only add noise.
function roadClass(h) {
  if (['trunk', 'primary', 'secondary', 'tertiary'].includes(h)) return 'major';
  if (
    [
      'residential',
      'unclassified',
      'living_street',
      'service',
      'pedestrian',
    ].includes(h)
  )
    return 'minor';
  return null;
}

const data = await fetchOverpass();

const out = {
  attribution: '© OpenStreetMap contributors',
  licence: 'https://www.openstreetmap.org/copyright',
  view: VIEW,
  roads: { major: [], minor: [] },
  buildings: [],
  green: [],
  water: [],
  places: [],
  labels: [],
};

const named = new Map(); // road name -> { line, cls }

for (const el of data.elements) {
  const tags = el.tags ?? {};
  const geom = el.geometry ? el.geometry.map(project) : null;

  if (
    el.type === 'node' &&
    /Cheltenham Tweed/i.test(tags.name ?? '') &&
    tags.shop
  ) {
    out.places.push({
      kind: 'shop',
      name: 'Cheltenham Tweed Co',
      at: project(el),
    });
    continue;
  }
  const wanted = PLACES.find((p) => p.type === el.type && p.id === el.id);
  if (wanted) {
    out.places.push({
      kind: wanted.kind,
      name: wanted.name,
      at: el.type === 'node' ? project(el) : centroid(geom),
    });
    continue;
  }
  if (!geom || !geom.some((p) => near(p, KEEP))) continue;

  if (
    tags.highway &&
    !/^(proposed|construction|corridor|elevator|platform)$/.test(tags.highway)
  ) {
    const cls = roadClass(tags.highway);
    if (!cls) continue;
    const line = simplify(geom, 2);
    out.roads[cls].push(line);
    if (tags.name) {
      const prev = named.get(tags.name);
      if (!prev || pathLength(line) > pathLength(prev.line))
        named.set(tags.name, { line, cls });
    }
  } else if (tags.building) {
    if (geom.length > 3 && area(geom) > 90)
      out.buildings.push(simplify(geom, 2.5));
  } else if (tags.natural === 'water') {
    out.water.push(simplify(geom, 2));
  } else if (
    /^(park|garden|pitch)$/.test(tags.leisure ?? '') ||
    /^(grass|recreation_ground|village_green)$/.test(tags.landuse ?? '')
  ) {
    out.green.push(simplify(geom, 2));
  }
}

// Street labels: one per named road at the middle of its longest way, text kept upright.
// Main roads first, then the longest others, skipping any that would crowd an earlier label.
const clearOfPlaces = (at) =>
  out.places.every((p) => Math.hypot(p.at[0] - at[0], p.at[1] - at[1]) >= 75);

// A point a fraction of the way along a line, with the direction of the segment there.
function along(line, fraction) {
  const target = pathLength(line) * fraction;
  let walked = 0;
  for (let i = 1; i < line.length; i++) {
    const seg = Math.hypot(
      line[i][0] - line[i - 1][0],
      line[i][1] - line[i - 1][1],
    );
    if (walked + seg >= target) {
      const t = seg ? (target - walked) / seg : 0;
      const at = [
        Math.round(line[i - 1][0] + t * (line[i][0] - line[i - 1][0])),
        Math.round(line[i - 1][1] + t * (line[i][1] - line[i - 1][1])),
      ];
      let angle =
        (Math.atan2(line[i][1] - line[i - 1][1], line[i][0] - line[i - 1][0]) *
          180) /
        Math.PI;
      if (angle > 90) angle -= 180;
      if (angle < -90) angle += 180;
      return { at, angle: Math.round(angle) };
    }
    walked += seg;
  }
  return null;
}

const candidates = [...named]
  .map(([text, { line, cls }]) => {
    const len = pathLength(line);
    // Start in the middle and move along the street until the label is clear of the pins.
    for (const f of [0.5, 0.35, 0.65, 0.25, 0.75, 0.15, 0.85]) {
      const spot = along(line, f);
      if (spot && clearOfPlaces(spot.at)) {
        return {
          text,
          ...spot,
          len,
          major: cls === 'major' || text === 'Promenade',
        };
      }
    }
    return null;
  })
  .filter((c) => c && c.len >= 110 && near(c.at, VIEW - 40))
  .sort((a, b) => Number(b.major) - Number(a.major) || b.len - a.len);

for (const c of candidates) {
  if (out.labels.length >= 14) break;
  if (
    out.labels.some(
      (l) => Math.hypot(l.at[0] - c.at[0], l.at[1] - c.at[1]) < 90,
    )
  )
    continue;
  out.labels.push({
    text: c.text === 'Promenade' ? 'The Promenade' : c.text,
    at: c.at,
    angle: c.angle,
  });
}

for (const p of PLACES) {
  if (!out.places.some((x) => x.name === p.name))
    console.warn(`Missing place: ${p.name}`);
}
if (!out.places.some((p) => p.kind === 'shop'))
  console.warn('Missing the shop node.');

// Pack each layer into one compact SVG path string (relative coordinates, whole metres).
const toPath = (lines, close) =>
  lines
    .filter((l) => l.length > 1)
    .map((l) => {
      const steps = l
        .slice(1)
        .map((p, i) => `${p[0] - l[i][0]} ${p[1] - l[i][1]}`);
      return `M${l[0][0]} ${l[0][1]}l${steps.join(' ')}${close ? 'z' : ''}`;
    })
    .join('');

const packed = {
  ...out,
  roads: Object.fromEntries(
    Object.entries(out.roads).map(([k, v]) => [k, toPath(v, false)]),
  ),
  buildings: toPath(out.buildings, true),
  green: toPath(out.green, true),
  water: toPath(out.water, true),
};

const json = JSON.stringify(packed);
await writeFile('src/data/map.json', json);
console.log(
  `Wrote src/data/map.json (${Math.round(json.length / 1024)} KB): ` +
    `${out.roads.major.length}/${out.roads.minor.length} roads, ` +
    `${out.buildings.length} buildings, ${out.green.length} green, ${out.water.length} water, ` +
    `${out.places.length} places, ${out.labels.length} labels.`,
);
console.log('Places:', out.places.map((p) => `${p.name} ${p.at}`).join('; '));
console.log('Labels:', out.labels.map((l) => l.text).join('; '));
