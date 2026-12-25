// ---------- Config ----------
// Label format: "Name, Category, Country <flag>"
const ROUTES = {
    // 2026
    'gpx/2026/LDT_85K.gpx': 'Lam Dong Trail, 100K, Vietnam 🇻🇳',
    'gpx/2026/BUTM_105K.gpx': 'Borneo Ultra Trail Marathon, 100K, Malaysia 🇲🇾',
    'gpx/2026/KAR_100Miler.gpx': 'Kadamaian Ultra, 100M, Malaysia 🇲🇾',
    'gpx/2026/MCC_100Miler.gpx': 'Mu Cang Chai Ultra Trail, 100M, Vietnam 🇻🇳',
    'gpx/2026/Merapoh_100Miler.gpx': 'Merapoh Rainforest Trail, 100M, Malaysia 🇲🇾',
    'gpx/2026/MY100K_by_UTBM.gpx': 'Malaysia Ultra-Trail by UTMB, 100K, Malaysia 🇲🇾',
    'gpx/2026/Route68_100K.gpx': 'Route 68 Ultra, 100K, Malaysia 🇲🇾',
    'gpx/2026/Semenyih_50K.gpx': 'Semenyih Ultra, 50K, Malaysia 🇲🇾',
    'gpx/2026/UTSG_80K.gpx': 'Ultra Trail Singapore, 100K, Singapore 🇸🇬',
    'gpx/2026/青城后山.gpx': '青城后山, NA, China 🇨🇳',
    'gpx/2026/天府绿道.gpx': '天府绿道, RIDE, China 🇨🇳',

    // 2025
    'gpx/2025/CULTRA_100K.gpx': 'Cameron Ultra, 100K, Malaysia 🇲🇾',
    'gpx/2025/Gunung_Arong.gpx': 'Gunung Arong, NA, Malaysia 🇲🇾',
    'gpx/2025/Lambak.gpx': 'Gunung Lambak, NA, Malaysia 🇲🇾',
    'gpx/2025/LPB_75K.gpx': 'Luang Prabang Ultra Trail, 100K, Laos 🇱🇦',
    'gpx/2025/MacRitchie.gpx': 'MacRitchie, NA, Singapore 🇸🇬',
    'gpx/2025/Punisher_80K.gpx': 'The Punisher Ultramarathon, 100K, Philippines 🇵🇭',
    'gpx/2025/SG60_Merlion.gpx': 'SG60 Merlion, NA, Singapore 🇸🇬',
    'gpx/2025/SirehPark.gpx': 'Sireh Park, NA, Malaysia 🇲🇾',
    'gpx/2025/5_peaks.gpx': 'Bukit Timah, NA, Singapore 🇸🇬',
    'gpx/2025/TDG_100K.gpx': 'Trail Des Gombak, 100K, Malaysia 🇲🇾',
    'gpx/2025/Trans_Jasper_Ruil.gpx': 'Trans Jasper Ruil, NA, Malaysia 🇲🇾',
    'gpx/2025/Trans_Payung.gpx': 'Trans Payung, NA, Malaysia 🇲🇾',
    'gpx/2025/VMM_100K.gpx': 'Vietnam Mountain Marathon, 100K, Vietnam 🇻🇳',
    'gpx/2025/Cát_Cát_Village.gpx': 'Bản Cát Cát, NA, Vietnam 🇻🇳',
    'gpx/2025/Cô_Tiên_Mountain.gpx': 'Núi Cô Tiên, NA, Vietnam 🇻🇳',
    'gpx/2025/Nha_Trang.gpx': 'Nha Trang, NA, Vietnam 🇻🇳',
    'gpx/2025/VTM_70K.gpx': 'Vietnam Trail Marathon, 100K, Vietnam 🇻🇳',

    // 2024
    'gpx/2024/Hanoi_Lakes.gpx': 'Hà Nội, NA, Vietnam 🇻🇳',
    'gpx/2024/Broder_50K.gpx': 'Bromo Desert Race, 50K, Indonesia 🇮🇩',
    'gpx/2024/Bukit_Tiz.gpx': 'Bukit Tiz, NA, Malaysia 🇲🇾',
    'gpx/2024/Gunung_Angsi.gpx': 'Gunung Angsi, NA, Malaysia 🇲🇾',
    'gpx/2024/Gunung_Bekok.gpx': 'Gunung Bekok, NA, Malaysia 🇲🇾',
    'gpx/2024/Gunung_Nuang.gpx': 'Gunung Nuang, NA, Malaysia 🇲🇾',
    'gpx/2024/Pulau_Ubin.gpx': 'Pulau Ubin, NA, Singapore 🇸🇬',
    'gpx/2024/Signal_Hill_Lion_s_Head.gpx': 'Signal Hill & Lion\'s Head, NA, South Africa 🇿🇦',
    'gpx/2024/Table_Mountain.gpx': 'Table Mountain, NA, South Africa 🇿🇦',
    'gpx/2024/Cape_Peninsula.gpx': 'Cape Peninsula, RIDE, South Africa 🇿🇦',
    'gpx/2024/CapeTown_Zone0_UpCycles.gpx': 'Cape Town, RIDE, South Africa 🇿🇦',
    'gpx/2024/HATTA_MTB.gpx': 'Hatta, RIDE, UAE 🇦🇪',
    'gpx/2024/Grouse_Grind_Manual.gpx': 'Grouse Grind, MANUAL, Canada 🇨🇦',

    // 2023
    'gpx/2023/Huế_Imperial_City.gpx': 'Cố Đô Huế, NA, Vietnam 🇻🇳',
    'gpx/2023/SCSM.gpx': 'Standard Charter Singapore Marathon, 100K, Singapore 🇸🇬',
    'gpx/2023/Stanford_Dish.gpx': 'Stanford Dish, NA, USA 🇺🇸',
    'gpx/2023/Vivid_Sydney.gpx': 'Vivid Sydney, NA, Australia 🇦🇺',
    'gpx/2023/GGBridge_CyclingGeng.gpx': 'Golden Gate Bridge, RIDE, USA 🇺🇸',
    'gpx/2023/SUTD_Manual.gpx': '🏔 SUTD, MANUAL, India 🇮🇳',
    'gpx/2023/GOW_Manual.gpx': 'Great Ocean Walk, MANUAL, Australia 🇦🇺',
    'gpx/2023/Putaleng_Manual.gpx': '🏔 Putaleng, MANUAL, Vietnam 🇻🇳',
    'gpx/2023/Kosciuszko_Manual.gpx': '🏔 Kosciuszko, MANUAL, Australia 🇦🇺',
    'gpx/2023/Thorsborne_Trail_Manual.gpx': 'Thorsborne Trail, MANUAL, Australia 🇦🇺',
    'gpx/2023/C2C_Manual.gpx': 'Cape to Cape Track, MANUAL, Australia 🇦🇺',
    'gpx/2023/Overland_Track_Manual.gpx': 'Overland Track, MANUAL, Australia 🇦🇺',
    'gpx/2023/Six_Foot_Track_Manual.gpx': 'Six Foot Track, MANUAL, Australia 🇦🇺',
    'gpx/2023/Wild_South_Coast_Way_Manual.gpx': 'Wild South Coast Way, MANUAL, Australia 🇦🇺',
    'gpx/2023/Tabletop_Track_Manual.gpx': 'Tabletop Track, MANUAL, Australia 🇦🇺',
    'gpx/2023/CrystalCrag_Manual.gpx': '🏔 Crystal Crag, MANUAL, USA 🇺🇸',
    'gpx/2023/BearCreekSpire_Manual.gpx': '🏔 Bear Creek Spire, MANUAL, USA 🇺🇸',
    'gpx/2023/MountWhitney_Manual.gpx': '🏔 Mount Whitney, MANUAL, USA 🇺🇸',
    'gpx/2023/ElCapitan_Manual.gpx': '🏔 El Capitan, MANUAL, USA 🇺🇸',
    'gpx/2023/MaunaKea_Manual.gpx': '🏔 Mauna Kea, MANUAL, USA 🇺🇸',
    'gpx/2023/Agung.gpx': '🏔 Mount Agung, MANUAL, Indonesia 🇮🇩',

    // 2022
    'gpx/2022/Fansipan_Manual.gpx': '🏔 Fansipan, MANUAL, Vietnam 🇻🇳',
    'gpx/2022/Ophir_Manual.gpx': '🏔 Ophir, MANUAL, Malaysia 🇲🇾'
};
const CAT_COLORS = { NA: '#a855f7', '50K': '#f97316', '100K': '#16a34a', '100M': '#dc2626', RIDE: '#2563eb', MANUAL: '#64748b' };
const DEFAULT_COLOR = '#64748b';
const PARSE_VERSION = 2;          // bump to invalidate cached parses
const FLAG_RE = /[\u{1F1E6}-\u{1F1FF}]{2}/u;

// ---------- State ----------
const routes = [];                // rendered routes
const filters = { cats: new Set(), countries: new Set() };
const closedYears = new Set();
let profileRoute = null;
let cursorDot = null;

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const flagOf = c => (c.match(FLAG_RE) || [c])[0];
const extent = arr => arr.reduce(([lo, hi], v) => [Math.min(lo, v), Math.max(hi, v)], [Infinity, -Infinity]);
const fmtDur = s => {
    const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), sec = Math.round(s % 60);
    return h ? `${h}h ${m}m` : `${m}m ${sec}s`;
};

// ---------- Map ----------
// OpenFreeMap vector style: free, no API key.
const map = new maplibregl.Map({
    container: 'map',
    center: [20, 25], zoom: 1.6,
    style: 'https://api.maptiler.com/maps/outdoor-v2/style.json?key=fd8hHRGKjJX5VkEbs9h2'
    // style: 'https://tiles.openfreemap.org/styles/liberty'
});
map.addControl(new maplibregl.NavigationControl(), 'top-right');
map.addControl(new maplibregl.ScaleControl(), 'bottom-right');

function fit(boxes) {
    if (!boxes.length) return;
    const [w, s, e, n] = [
    Math.min(...boxes.map(b => b[0])), Math.min(...boxes.map(b => b[1])),
    Math.max(...boxes.map(b => b[2])), Math.max(...boxes.map(b => b[3]))
    ];
    map.fitBounds([[w, s], [e, n]], {
    padding: { top: 60, left: 60, right: 60, bottom: profileRoute ? 230 : 60 },
    maxZoom: 15, duration: 1200
    });
}

// ---------- GPX parsing ----------
function parseInfo(label) {
    const p = label.split(',').map(x => x.trim());
    if (p.length < 3) return { name: label, cat: '', country: '' };
    const country = p.pop();
    const cat = p.pop().toUpperCase().replace(/\s/g, '');
    return { name: p.join(', '), cat, country };
}

function elevationGain(coords) {
    let gain = 0;
    for (let i = 1; i < coords.length; i++) {
    const d = (coords[i][2] ?? 0) - (coords[i - 1][2] ?? 0);
    if (d > 0) gain += d;
    }
    return gain;
}

function parseGpx(text, url, label) {
    const gj = toGeoJSON.gpx(new DOMParser().parseFromString(text, 'text/xml'));
    const lines = gj.features.filter(f => /LineString/.test(f.geometry.type));
    if (!lines.length) return null;

    const info = parseInfo(label || lines[0].properties.name || url.replace(/\.gpx$/i, ''));
    const isManual = info.cat === 'MANUAL';
    const year = (url.match(/\/(\d{4})\//) || [])[1] || 'Other';
    const segments = lines.flatMap(f => f.geometry.type === 'LineString' ? [f.geometry.coordinates] : f.geometry.coordinates);

    const eles = segments.flat().map(c => c[2]).filter(v => v != null);
    const times = lines
    .flatMap(f => (f.properties.coordinateProperties?.times || []).flat())
    .map(t => new Date(t).getTime())
    .filter(t => !isNaN(t));
    const [t0, t1] = extent(times);

    const features = lines.map(f => ({ type: 'Feature', geometry: f.geometry, properties: {} }));
    return {
    v: PARSE_VERSION,
    ...info, year, segments, features,
    bbox: turf.bbox({ type: 'FeatureCollection', features }),
    stats: {
        km: lines.reduce((s, f) => s + turf.length(f, { units: 'kilometers' }), 0),
        gain: segments.reduce((s, c) => s + elevationGain(c), 0),
        max: eles.length ? extent(eles)[1] : null,
        date: times.length ? new Date(t0).toISOString().slice(0, 10) : '',
        elapsed: !isManual && times.length > 1 ? (t1 - t0) / 1000 : null,
        days: isManual && times.length > 1
            ? Math.ceil((t1 - t0) / 86400000) + 1
            : null,
        note: isManual ? 'No Strava record' : ''       
    }
    };
}

// Cached by URL in IndexedDB; revalidated with ETag / Last-Modified.
async function fetchTrack(url, label) {
    const key = 'gpx:' + url;
    let cached = null;
    try { cached = await idbKeyval.get(key); } catch { }
    if (cached?.d.v !== PARSE_VERSION) cached = null;

    const headers = {};
    if (cached?.etag) headers['If-None-Match'] = cached.etag;
    else if (cached?.lastMod) headers['If-Modified-Since'] = cached.lastMod;

    try {
    const res = await fetch(url, { headers });
    if (res.status === 304 && cached) return cached.d;
    if (res.ok) {
        const d = parseGpx(await res.text(), url, label);
        if (d) {
        idbKeyval.set(key, { d, etag: res.headers.get('ETag'), lastMod: res.headers.get('Last-Modified') }).catch(() => { });
        }
        return d;
    }
    } catch { }
    return cached?.d ?? null;         // server error or offline
}

// ---------- Rendering routes ----------
function renderTrack(d) {
    const id = routes.length;
    const source = 's' + id;
    const color = CAT_COLORS[d.cat] ?? DEFAULT_COLOR;

    map.addSource(source, {
        type: 'geojson', tolerance: 0.6,
        data: { type: 'FeatureCollection', features: d.features.map(f => ({ ...f, properties: { id, name: d.name } })) }
    });

    const addLine = (layerId, paint) => map.addLayer({
        id: layerId, type: 'line', source,
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint
    });
    const zoomWidth = (min, max) => ['interpolate', ['linear'], ['zoom'], 2, min, 14, max];

    // White casing, colored line, then an invisible wide hit area
    addLine('c' + id, { 'line-color': '#fff', 'line-width': zoomWidth(3, 8), 'line-opacity': .8 });
    addLine('l' + id, { 'line-color': color, 'line-width': zoomWidth(1.5, 4.5) });
    addLine('h' + id, { 'line-color': '#000', 'line-opacity': 0, 'line-width': 16 });

    const el = cloneTpl('markerTpl');
    el.addEventListener('click', e => {
        e.stopPropagation();
        selectRoute(route);
    });

    const [lng, lat] = d.segments[0][0];
    const marker = new maplibregl.Marker({ element: el, anchor: 'bottom' })
        .setLngLat([lng, lat])
        .addTo(map);

    const route = {
        id, color, marker, visible: true,
        name: d.name, cat: d.cat, country: d.country, year: d.year,
        bbox: d.bbox, stats: d.stats, coords: d.segments.flat()
    };
    routes.push(route);

    // Click anywhere on the route
    map.on('click', 'h' + id, e => {
        if (!route.visible) return;
        e.originalEvent.cancelBubble = true; // avoid triggering other handlers
        selectRoute(route);
    });
    map.on('mouseenter', 'h' + id, () => { if (route.visible) map.getCanvas().style.cursor = 'pointer'; });
    map.on('mouseleave', 'h' + id, () => { map.getCanvas().style.cursor = ''; });
}

function selectRoute(route) {
    showProfile(route);
    zoomToRoute(route);
}

function zoomToRoute(route) {
    const b = route.bbox; // assumed [minLng, minLat, maxLng, maxLat]
    if (!b) return;
    map.fitBounds([[b[0], b[1]], [b[2], b[3]]], {
        padding: { top: 60, bottom: 260, left: 60, right: 60 }, // leave room for the profile panel
        maxZoom: 15,
        duration: 800
    });
}

function setProgress(done, total) {
    const el = document.getElementById('progress');
    el.textContent = done < total ? `Loading routes ${done}/${total}…` : '';
    el.hidden = done >= total;
}

async function loadRoutes() {
    const entries = Object.entries(ROUTES);
    let done = 0;
    setProgress(0, entries.length);

    await Promise.all(entries.map(async ([url, label]) => {
        try {
            const d = await fetchTrack(url, label);
            if (d) renderTrack(d);
            else console.warn('No tracks loaded from', url);
        } catch (e) {
            console.error('Failed', url, e);
        } finally {
            setProgress(++done, entries.length);
        }
    }));

    renderList();
    fit(routes.map(r => r.bbox));
}

// ---------- Elevation profile ----------
function svgEl(tag, attrs, text = '') {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    el.textContent = text;
    return el;
}

function statItem(label, value) {
    const el = cloneTpl('statTpl');
    el.querySelector('.label').textContent = label;
    el.querySelector('.value').textContent = value;
    return el;
}

function renderInfo(s) {
    const items = [
        s.date && statItem('Date', s.date),
        s.km != 0 && statItem('Distance', `${s.km.toFixed(2)} km`),
        s.gain != 0 && statItem('Elevation gain', `${Math.round(s.gain)} m`),
        s.max != null && statItem('Max elevation', `${Math.round(s.max)} m`),
        s.elapsed != null && statItem('Elapsed time', fmtDur(s.elapsed)),
        s.days != null && statItem('Duration', `${s.days} day${s.days > 1 ? 's' : ''}`)
    ].filter(Boolean);

    if (s.note) {
        const note = document.createElement('i');
        note.textContent = s.note;
        items.push(note);
    }
    $('pInfo').replaceChildren(...items);
}

function renderChart(r) {
    const body = $('pBody');
    const pts = r.coords.filter(p => p[2] != null);
    if (pts.length < 2) { body.textContent = 'No elevation data in this GPX.'; return; }

    // Cumulative distance (km), downsampled to ~600 points
    const cum = [0];
    for (let i = 1; i < pts.length; i++)
        cum[i] = cum[i - 1] + turf.distance(pts[i - 1].slice(0, 2), pts[i].slice(0, 2), { units: 'kilometers' });
    const step = Math.max(1, Math.floor(pts.length / 600));
    const idx = [];
    for (let i = 0; i < pts.length; i += step) idx.push(i);
    if (idx.at(-1) !== pts.length - 1) idx.push(pts.length - 1);

    const total = cum.at(-1) || 1;
    const [lo, hi] = extent(idx.map(i => pts[i][2]));
    const span = hi - lo || 1;
    const W = body.clientWidth, H = 130, L = 48, R = 12, T = 8, B = 22;
    const px = d => L + d / total * (W - L - R);
    const py = e => T + (1 - (e - lo) / span) * (H - T - B);

    const svg = cloneTpl('chartTpl');
    const axes = svg.querySelector('.axes');
    const area = svg.querySelector('.area');
    const path = svg.querySelector('.line');
    const cursor = svg.querySelector('.cursor');

    svg.setAttribute('width', W);
    svg.setAttribute('height', H);

    for (let k = 0; k <= 3; k++) {
        const e = lo + span * k / 3, y = py(e);
        axes.append(
            svgEl('line', { x1: L, x2: W - R, y1: y, y2: y }),
            svgEl('text', { x: L - 6, y: y + 4, 'text-anchor': 'end' }, `${Math.round(e)} m`)
        );
    }
    for (let k = 0; k <= 4; k++) {
        const d = total * k / 4;
        const anchor = k === 0 ? 'start' : k === 4 ? 'end' : 'middle';
        axes.append(svgEl('text', { x: px(d), y: H - 6, 'text-anchor': anchor }, `${d.toFixed(1)} km`));
    }

    const line = idx.map((i, k) => `${k ? 'L' : 'M'}${px(cum[i]).toFixed(1)},${py(pts[i][2]).toFixed(1)}`).join('');
    path.setAttribute('d', line);
    path.setAttribute('stroke', r.color);
    area.setAttribute('d', `${line}L${px(total)},${H - B}L${px(0)},${H - B}Z`);
    area.setAttribute('fill', r.color);
    cursor.setAttribute('y1', T);
    cursor.setAttribute('y2', H - B);

    // Hover / touch: readout plus a moving marker on the map
    svg.onpointerdown = svg.onpointermove = ev => {
        const x = ev.clientX - svg.getBoundingClientRect().left;
        const d = Math.min(total, Math.max(0, (x - L) / (W - L - R) * total));
        let k = idx.findIndex(i => cum[i] >= d);
        if (k < 0) k = idx.length - 1;
        const p = pts[idx[k]], cx = px(cum[idx[k]]);

        cursor.setAttribute('x1', cx);
        cursor.setAttribute('x2', cx);
        cursor.classList.add('show');
        $('pReadout').textContent = `${cum[idx[k]].toFixed(2)} km · ${Math.round(p[2])} m`;

        cursorDot ??= new maplibregl.Marker({ element: cloneTpl('cursorTpl'), anchor: 'center' });
        cursorDot.setLngLat([p[0], p[1]]).addTo(map);
    };
    svg.onpointerleave = () => {
        cursor.classList.remove('show');
        $('pReadout').textContent = '';
        cursorDot?.remove();
    };

    body.replaceChildren(svg);
}

function showProfile(r) {
    profileRoute = r;
    cursorDot?.remove();
    $('app').classList.add('profile-open');
    $('pTitle').textContent = r.name;
    $('pReadout').textContent = '';
    renderInfo(r.stats);
    renderChart(r);
    map.resize();
}

function hideProfile() {
    profileRoute = null;
    cursorDot?.remove();
    $('app').classList.remove('profile-open');
    map.resize();
}

// ---------- Filters & sidebar ----------
const matches = r =>
    (!filters.cats.size || filters.cats.has(r.cat)) &&
    (!filters.countries.size || filters.countries.has(r.country));

function setRouteVisible(r, visible) {
    r.visible = visible;
    for (const p of ['c', 'l']) map.setLayoutProperty(p + r.id, 'visibility', visible ? 'visible' : 'none');
    r.marker.getElement().style.display = visible ? '' : 'none';
    if (!visible && profileRoute === r) hideProfile();
}

function toggleFilter(set, val) {
    set.has(val) ? set.delete(val) : set.add(val);
    routes.forEach(r => setRouteVisible(r, matches(r)));
    renderLegend();
    renderList();
}

function chip(label, active, onClick, swatchColor) {
    const b = document.createElement('button');
    b.className = 'chip' + (active ? ' on' : '');
    b.innerHTML = (swatchColor ? `<i class="sw" style="background:${swatchColor}"></i>` : '') + esc(label);
    b.onclick = onClick;
    return b;
}

const cloneTpl = id => $(id).content.firstElementChild.cloneNode(true);

function renderLegend() {
    $('catChips').replaceChildren(...Object.entries(CAT_COLORS).map(([cat, color]) =>
        chip(cat, filters.cats.has(cat), () => toggleFilter(filters.cats, cat), color)
    ));
}

function renderCountryChips() {
    const countries = [...new Set(routes.map(r => r.country).filter(Boolean))].sort();
    $('countryChips').replaceChildren(...countries.map(c => {
        const b = chip(flagOf(c), filters.countries.has(c), () => {
            toggleFilter(filters.countries, c);
            fit(routes.filter(r => r.visible).map(r => r.bbox));
        });
        b.title = c;
        b.setAttribute('aria-label', c);
        return b;
    }));
}

function createRow(r) {
    const row = cloneTpl('rowTpl');
    const input = row.querySelector('input');
    const name = row.querySelector('.nm');

    input.checked = r.visible;
    input.onchange = e => setRouteVisible(r, e.target.checked);
    row.querySelector('.sw').style.background = r.color;
    row.querySelector('.title').textContent = r.name;
    row.querySelector('.sub').textContent = r.country;
    name.title = r.name;
    name.onclick = () => { showProfile(r); fit([r.bbox]); };
    return row;
}

function createYearGroup(year, items) {
    const group = cloneTpl('yearTpl');
    group.querySelector('.year').textContent = year;
    group.querySelector('.count').textContent = `(${items.length})`;
    group.open = !closedYears.has(year);
    group.ontoggle = () => group.open ? closedYears.delete(year) : closedYears.add(year);
    group.append(...items.map(createRow));
    return group;
}

function renderList() {
    renderCountryChips();

    const byDateDesc = (a, b) => (b.stats?.date || '').localeCompare(a.stats?.date || '');
    const shown = routes.filter(matches);
    const years = [...new Set(shown.map(r => r.year))].sort().reverse();

    $('years').replaceChildren(...years.map(year =>
        createYearGroup(year, shown.filter(r => r.year === year).sort(byDateDesc))
    ));
}

// ---------- Init ----------
$('pClose').onclick = hideProfile;
$('fitAll').onclick = () => fit(routes.filter(r => r.visible).map(r => r.bbox));
$('pClose').onclick = hideProfile;
// Redraw the chart after rotating or resizing
window.addEventListener('resize', () => {
    if (profileRoute) showProfile(profileRoute);
});
window.addEventListener('resize', () => profileRoute && showProfile(profileRoute));
renderLegend();
map.on('load', loadRoutes);
