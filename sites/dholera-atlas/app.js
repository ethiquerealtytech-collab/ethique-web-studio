let lang = "en";
const $ = (s) => document.querySelector(s);
const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
const t = (o) => o[lang];

const UI = {
  h1: T("Dholera and the land around it, on one map", "धोलेरा और आसपास का इलाक़ा, एक नक्शे पर"),
  lead: T(`Roads, railway, airport, the Gulf and the big projects. Each one says if it is open or still a plan. Facts checked on ${AS_OF}.`, `सड़क, रेल, एयरपोर्ट, खाड़ी और बड़ी परियोजनाएँ। हर एक पर लिखा है कि चालू है या अभी योजना। तथ्य ${AS_OF} को जाँचे गए।`),
  layers: T("Show on map", "नक्शे पर दिखाएँ"),
  jump: T("Go to a place", "किसी जगह पर जाएँ"),
  mapnote: T("Roads, existing rail, airport ground and water come from OpenStreetMap and may lag behind work on site. Dashed planned lines only join the end points. They are not the surveyed route. Town points are approximate. The SIR boundary is not drawn.", "सड़क, मौजूदा रेल, एयरपोर्ट ज़मीन और पानी OpenStreetMap से हैं और ज़मीनी काम से पीछे हो सकते हैं। योजना वाली टूटी लाइनें सिर्फ़ दोनों सिरों को जोड़ती हैं, सर्वे किया रास्ता नहीं हैं। शहरों के बिंदु अनुमानित हैं। SIR की सीमा नहीं बनाई गई।"),
  risks: T("Check before you buy land", "ज़मीन ख़रीदने से पहले जाँचें"),
  sources: T("Sources", "स्रोत"),
  foot: T("This is not a government website and not investment advice. No returns are promised. Confirm every fact with official offices before acting. Private sites in the sources may have a sales interest.", "यह सरकारी वेबसाइट नहीं है और निवेश की सलाह नहीं है। किसी मुनाफ़े का वादा नहीं है। कोई भी कदम उठाने से पहले हर तथ्य सरकारी दफ़्तर से पक्का करें। स्रोतों की निजी साइटों का बिक्री में हित हो सकता है।"),
  dist: T("In a straight line from Dholera town:", "धोलेरा कस्बे से सीधी दूरी:"),
  fail: T("The map could not load. Check the internet connection. The details below still work.", "नक्शा नहीं खुल सका। इंटरनेट जाँचें। नीचे की जानकारी पढ़ सकते हैं।")
};

Object.assign(UI, {
  about: T("What is Dholera", "धोलेरा क्या है"), who: T("Who is behind it", "इसके पीछे कौन है"),
  timeline: T("Since when", "कब से चल रहा है"), concerns: T("Farmers and concerns", "किसान और चिंताएँ"), photos: T("Photos", "तस्वीरें")
});

const srcLink = (keys) => { const p = el("p", "src"); [].concat(keys).forEach((k, i) => { const a = el("a", "", SOURCES[k][0]); a.href = SOURCES[k][1]; a.target = "_blank"; a.rel = "noopener"; if (i) p.append(" · "); p.append(a); }); return p; };

const commonsCache = {};
function commonsInfo(title) {
  return commonsCache[title] ||= fetch("https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=800&titles=" + encodeURIComponent(title))
    .then((r) => r.json()).then((d) => Object.values(d.query.pages)[0].imageinfo[0]);
}
/* A figure is added only when the picture really loads, so there are no broken boxes. */
function photo(spec) {
  const fig = el("figure"), img = el("img"), cap = el("figcaption");
  fig.hidden = true; img.alt = spec.caption ? t(spec.caption) : ""; img.loading = "eager";
  img.addEventListener("load", () => { fig.hidden = false; });
  if (spec.caption) cap.append(t(spec.caption) + " ");
  if (spec.local) img.src = `images/${spec.local}.jpg`;
  else commonsInfo(spec.commons).then((info) => {
    const m = info.extmetadata || {};
    const author = new DOMParser().parseFromString(m.Artist?.value || "", "text/html").body.textContent.trim();
    const a = el("a", "", [author, m.LicenseShortName?.value, "Wikimedia Commons"].filter(Boolean).join(", "));
    a.href = info.descriptionurl; a.target = "_blank"; a.rel = "noopener";
    cap.append(a); img.src = info.thumburl || info.url;
  }).catch((e) => console.warn("photo", spec.commons, e));
  fig.append(img, cap);
  return fig;
}

function renderStory() {
  $("#aboutText").replaceChildren(...ABOUT.map((p) => el("p", "", t(p))));
  $("#whoList").replaceChildren(...BACKERS.map(([name, role, k]) => {
    const card = el("article", "card"); card.append(el("h3", "", t(name)), el("p", "", t(role)), srcLink(k)); return card;
  }));
  $("#timeList").replaceChildren(...TIMELINE.map(([year, text, k]) => {
    const li = el("li"), body = el("div"); body.append(el("span", "", t(text)), srcLink(k)); li.append(el("strong", "", year), body); return li;
  }));
  $("#concernList").replaceChildren(...CONCERNS.map((c) => el("li", "", t(c))), srcLink("landwatch"), srcLink("wire"));
  $("#gallery").replaceChildren(...GALLERY.map(photo));
}

const LAYERS = [
  ["road", T("Expressway and highways", "एक्सप्रेसवे और हाईवे"), "#d9531e"],
  ["rail", T("Existing railway", "मौजूदा रेलवे"), "#13202b"],
  ["air", T("Airport ground", "एयरपोर्ट की ज़मीन"), "#7a3fa0"],
  ["sea", T("Sea and rivers", "समुद्र और नदियाँ"), "#3f8fbf"],
  ["plan", T("Planned rail (schematic)", "योजना वाली रेल (अनुमानित)"), "#1f4e63", true],
  ["kalpasar", T("Kalpasar dam (proposed)", "कल्पसर बाँध (प्रस्तावित)"), "#8a6d3b", true],
  ["pins", T("Place names", "जगहों के नाम"), "#e0a030"]
];
const visible = Object.fromEntries(LAYERS.map(([id]) => [id, true]));
let map, mapLayers = {}, markers = [], selected = null;

function km([lng1, lat1], [lng2, lat2]) {
  const r = Math.PI / 180, a = Math.sin((lat2 - lat1) * r / 2) ** 2 + Math.cos(lat1 * r) * Math.cos(lat2 * r) * Math.sin((lng2 - lng1) * r / 2) ** 2;
  return Math.round(12742 * Math.asin(Math.sqrt(a)));
}

function showInfo() {
  if (!selected) { $("#info").textContent = ""; return; }
  const [id, xy, name] = selected;
  $("#info").textContent = id === "sir" ? t(name) : `${t(name)}. ${t(UI.dist)} ${km(PLACES[0][1], xy)} km`;
}
function goTo(p) {
  selected = p; showInfo();
  if (map) map.flyTo({ center: p[1], zoom: p[0] === "ahd" ? 10 : 11.5, essential: false });
}

function render() {
  document.documentElement.lang = lang;
  $("#lang").textContent = lang === "en" ? "हिंदी" : "English";
  document.querySelectorAll("[data-t]").forEach((n) => { n.textContent = t(UI[n.dataset.t]); });

  $("#nav").replaceChildren(...[["about", UI.about], ["who", UI.who], ["timeline", UI.timeline], ...TOPICS.map((x) => [x.id, x.title]), ["concerns", UI.concerns], ["risks", UI.risks], ["photos", UI.photos]].map(([id, title]) => {
    const a = el("a", "", t(title)); a.href = "#" + id; return a;
  }));
  $("#legend").replaceChildren(...["open", "building", "approved", "announced", "proposed"].map((s) => {
    const li = el("li"); li.append(el("span", "tag " + s, t(STATUS[s]))); return li;
  }));
  $("#layers").replaceChildren(...LAYERS.map(([id, name, color, dash]) => {
    const label = el("label"), box = el("input"), sw = el("span", "swatch" + (dash ? " dash" : ""));
    box.type = "checkbox"; box.checked = visible[id];
    box.addEventListener("change", () => { visible[id] = box.checked; applyVisibility(); });
    if (dash) sw.style.borderColor = color; else sw.style.background = color;
    label.append(box, el("span", "", t(name)), sw); return label;
  }));
  $("#places").replaceChildren(...PLACES.map((p) => {
    const b = el("button", "chip", t(p[2])); b.type = "button"; b.addEventListener("click", () => goTo(p)); return b;
  }));
  $("#topics").replaceChildren(...TOPICS.map((topic) => {
    const sec = el("section", "topic"); sec.id = topic.id;
    const cards = el("div", "cards");
    topic.items.forEach((item) => {
      const card = el("article", "card"), ul = el("ul"), src = el("p", "src");
      item.facts.forEach((f) => ul.append(el("li", "", t(f))));
      item.src.forEach((k, i) => {
        const a = el("a", "", SOURCES[k][0]); a.href = SOURCES[k][1]; a.target = "_blank"; a.rel = "noopener";
        if (i) src.append(" · "); src.append(a);
      });
      const spec = PHOTOS[item.title.en];
      if (spec) card.append(photo(spec));
      card.append(el("span", "tag " + item.status, t(STATUS[item.status])), el("h3", "", t(item.title)), ul, src);
      cards.append(card);
    });
    sec.append(el("h2", "", t(topic.title)), cards); return sec;
  }));
  renderStory();
  $("#riskList").replaceChildren(...RISKS.map((r) => el("li", "", t(r))));
  $("#sourceList").replaceChildren(...Object.values(SOURCES).map(([name, url]) => {
    const li = el("li"), a = el("a", "", name); a.href = url; a.target = "_blank"; a.rel = "noopener"; li.append(a); return li;
  }));
  markers.forEach(({ node, place }) => { node.querySelector("span").textContent = t(place[2]); node.setAttribute("aria-label", t(place[2])); });
  showInfo();
}

function applyVisibility() {
  for (const [group, ids] of Object.entries(mapLayers))
    ids.forEach((id) => map.setLayoutProperty(id, "visibility", visible[group] ? "visible" : "none"));
  markers.forEach(({ node }) => { node.style.display = visible.pins ? "" : "none"; });
}

function add(group, layer) {
  map.addLayer(layer);
  (mapLayers[group] ||= []).push(layer.id);
}

function startMap() {
  if (!window.maplibregl) throw new Error("map library missing");
  map = new maplibregl.Map({
    container: "map",
    style: "https://tiles.openfreemap.org/styles/liberty",
    center: [72.22, 22.36],
    zoom: window.innerWidth < 760 ? 8.3 : 9.2,
    cooperativeGestures: true
  });
  map.addControl(new maplibregl.NavigationControl(), "top-right");
  map.addControl(new maplibregl.ScaleControl(), "bottom-left");
  map.addControl(new maplibregl.FullscreenControl(), "top-right");

  map.on("load", () => {
    const base = { source: "openmaptiles" };
    const width = (a, b) => ["interpolate", ["linear"], ["zoom"], 7, a, 14, b];
    add("sea", { ...base, id: "x-water", type: "fill", "source-layer": "water", paint: { "fill-color": "#3f8fbf", "fill-opacity": 0.55 } });
    add("sea", { ...base, id: "x-river", type: "line", "source-layer": "waterway", paint: { "line-color": "#3f8fbf", "line-width": width(0.8, 3) } });
    add("road", { ...base, id: "x-highway", type: "line", "source-layer": "transportation", filter: ["==", ["get", "class"], "trunk"], paint: { "line-color": "#e8a066", "line-width": width(0.8, 4) } });
    add("road", { ...base, id: "x-primary", type: "line", "source-layer": "transportation", minzoom: 10.5, filter: ["==", ["get", "class"], "primary"], paint: { "line-color": "#e8b68c", "line-width": width(0.6, 3) } });
    add("road", { ...base, id: "x-express", type: "line", "source-layer": "transportation", filter: ["==", ["get", "class"], "motorway"], paint: { "line-color": "#d9531e", "line-width": width(3, 9) } });
    add("rail", { ...base, id: "x-rail", type: "line", "source-layer": "transportation", filter: ["==", ["get", "class"], "rail"], paint: { "line-color": "#13202b", "line-width": width(1.4, 4) } });
    add("rail", { ...base, id: "x-rail-tie", type: "line", "source-layer": "transportation", filter: ["==", ["get", "class"], "rail"], paint: { "line-color": "#fff", "line-width": width(0.6, 2), "line-dasharray": [3, 3] } });
    add("air", { ...base, id: "x-aero", type: "fill", "source-layer": "aeroway", filter: ["==", ["geometry-type"], "Polygon"], paint: { "fill-color": "#7a3fa0", "fill-opacity": 0.45 } });
    add("air", { ...base, id: "x-runway", type: "line", "source-layer": "aeroway", paint: { "line-color": "#7a3fa0", "line-width": width(2, 8) } });

    [["plan", "rail", "#1f4e63"], ["kalpasar", "kalpasar", "#8a6d3b"]].forEach(([group, kind, color]) => {
      map.addSource("s-" + group, { type: "geojson", data: { type: "FeatureCollection", features: SCHEMATIC.filter((s) => s.kind === kind).map((s) => ({ type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: s.path } })) } });
      add(group, { id: "x-" + group, type: "line", source: "s-" + group, paint: { "line-color": color, "line-width": 3, "line-dasharray": [2, 2] } });
    });
    applyVisibility();
  });

  markers = PLACES.map((place) => {
    const node = el("button", "pin" + (place[4] ? "" : " minor")); node.type = "button";
    node.append(el("i"), el("span", "", t(place[2])));
    node.addEventListener("click", () => goTo(place));
    new maplibregl.Marker({ element: node, anchor: "left", offset: [-6, 0] }).setLngLat(place[1]).addTo(map);
    return { node, place };
  });
  map.on("zoom", () => $("#map").classList.toggle("zoomed", map.getZoom() >= 9));
  $("#map").classList.toggle("zoomed", map.getZoom() >= 9);
}

$("#lang").addEventListener("click", () => { lang = lang === "en" ? "hi" : "en"; render(); });
render();
try { startMap(); render(); } catch (e) { console.error(e); $("#map").replaceChildren(el("p", "fail", t(UI.fail))); }
