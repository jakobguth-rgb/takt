{
/* ---------- Grundlagen ---------- */
const $ = i => document.getElementById(i);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const p2 = n => String(n).padStart(2, "0");
const ds = d => d.getFullYear() + "-" + p2(d.getMonth() + 1) + "-" + p2(d.getDate());
const pd = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const add = (s, n) => { const d = pd(s); d.setDate(d.getDate() + n); return ds(d); };
const today = () => ds(new Date());
const wd = s => (pd(s).getDay() + 6) % 7;
const mon = s => add(s, -wd(s));
const gap = (a, b) => Math.round((pd(b) - pd(a)) / 864e5);
const WD = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];
const WL = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];
const MO = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
const M3 = ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"];
const dm = s => { const d = pd(s); return d.getDate() + ". " + M3[d.getMonth()]; };
const dl = s => { const d = pd(s); return WL[wd(s)] + ", " + d.getDate() + ". " + MO[d.getMonth()]; };
const dk = s => WD[wd(s)] + ", " + dm(s);
const t2m = t => { const [h, m] = (t || "0:0").split(":").map(Number); return h * 60 + m; };
const m2t = m => p2(Math.floor(m / 60) % 24) + ":" + p2(m % 60);
const hm = m => { m = Math.round(m); const h = Math.floor(m / 60), r = m % 60; return h ? h + " h" + (r ? " " + r + " min" : "") : r + " min"; };
const big = m => { m = Math.round(m); const h = Math.floor(m / 60), r = m % 60; return (h ? h + "<i>h</i>" : "") + (r || !h ? r + "<i>min</i>" : ""); };
const kg = n => n.toLocaleString("de-DE", { maximumFractionDigits: 2 });
const nf = n => n.toLocaleString("de-DE", { maximumFractionDigits: 1 });

const ic = (p, c = "") => `<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${p.map(d => `<path d="${d}"/>`).join("")}</svg>`;
const I = {
  ath: ["M13 3 5 13.5h6L10.5 21 19 10.5h-6z"],
  kraft: ["M7 7v10M4 9.5v5M17 7v10M20 9.5v5M7 12h10"],
  abi: ["M12 5 2.5 9.5 12 14l9.5-4.5z", "M6.5 11.5V16c1.6 1.5 3.5 2.2 5.5 2.2s3.9-.7 5.5-2.2v-4.5", "M21.5 9.5V15"],
  tt: ["M15.4 14.5a6.6 6.6 0 1 0-1.4 1.3", "M9.3 15.9l7.4-7.4", "M13.4 15.4l4.6 4.6a1.4 1.4 0 0 0 2-2l-4.6-4.6", "M19.3 5a.9.9 0 1 0 1.8 0 .9.9 0 1 0-1.8 0"],
  sf: ["M4 10.5h16V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19z", "M4 10.3l-.6-3.4 15.4-3.4.6 3.2z", "M8.6 5.8l2.2 3M13.4 4.7l2.2 3"],
  home: ["M4 11l8-7 8 7v8a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19z", "M9.5 20.5v-6h5v6"],
  schlaf: ["M19.500 14.300A8 8 0 1 1 9.700 4.500a6.300 6.300 0 0 0 9.800 9.800z"], dehn: ["M5.800 6.300a1.800 1.800 0 1 0 3.600 0 1.800 1.800 0 1 0-3.600 0", "M4.500 18.500l3-7 9 2.800", "M4.500 18.500h15v-2.500"], sauna: ["M7.500 4c-2 2.500 2 4 0 6.500M12 4c-2 2.500 2 4 0 6.500M16.500 4c-2 2.500 2 4 0 6.500", "M4 14.500h16l-1.500 5h-13z"], kalt: ["M12 3.500v17M4.600 7.800l14.800 8.400M19.400 7.800L4.600 16.200", "M9.800 5l2.200 2 2.200-2M9.800 19l2.200-2 2.200 2"], roll: ["M7 7a3 5 0 1 0 0 10 3 5 0 1 0 0-10z", "M7 7h10a3 5 0 0 1 0 10H7"], walk: ["M11.400 4.800a1.600 1.600 0 1 0 3.200 0 1.600 1.600 0 1 0-3.200 0", "M12.500 9l-1.700 5.200 3.400 2.600.8 4M10.300 15.500l-1 2.700-2.300 2.600", "M8 13l1-3 3.500-1 2 2.800 2.700.7"], atem: ["M4 9.500h10a2.500 2.500 0 1 0-2.500-2.500", "M4 13.500h13a2.500 2.500 0 1 1-2.500 2.500", "M4 17.500h6"],
  back: ["M4.500 5.500v4.500H9", "M5 10a7.500 7.500 0 1 1-.5 4.500"], edit: ["M4.500 19.500l1-4.200L16 4.800a1.900 1.900 0 0 1 2.700 0l.5.5a1.900 1.900 0 0 1 0 2.700L8.700 18.500z", "M14 6.800l3.200 3.200"], vid: ["M5.5 5h13A1.5 1.5 0 0 1 20 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.500v-11A1.5 1.5 0 0 1 5.5 5z", "M10.300 9l4.700 3-4.700 3z"], inn: ["M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17z", "M12 8.300v7.400M8.300 12h7.400"], out: ["M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17z", "M8.300 12h7.400"],
  week: ["M5.5 5h13A1.5 1.5 0 0 1 20 6.5v12a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5v-12A1.5 1.5 0 0 1 5.5 5z", "M4 10h16M8.5 3v4M15.5 3v4"],
  stat: ["M4 18l5-6 4 3.5L20 7", "M15.5 7H20v4.5"],
  more: ["M4.2 12a1 1 0 1 0 2 0 1 1 0 1 0-2 0M11 12a1 1 0 1 0 2 0 1 1 0 1 0-2 0M17.8 12a1 1 0 1 0 2 0 1 1 0 1 0-2 0"],
  plus: ["M12 5v14M5 12h14"], right: ["M9 5l7 7-7 7"], left: ["M15 5l-7 7 7 7"], down: ["M5 9l7 7 7-7"], tick: ["M5 12.5l4.5 4.5L19 7.5"],
  play: ["M8 5.5v13l10.5-6.5z"], pause: ["M8.5 5.5v13M15.5 5.5v13"], share: ["M12 15V3.5M8 7l4-4 4 4", "M7 11H5.5v9.5h13V11H17"],
  target: ["M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17z", "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"], cal: ["M5 5h14v15H5zM5 10h14M9 3v4M15 3v4"], save: ["M12 4v11M8 11l4 4 4-4", "M5 19.5h14"], load: ["M12 15V4M8 8l4-4 4 4", "M5 19.5h14"], trash: ["M5 7h14M10 7V4.5h4V7M7 7l.8 13h8.4L17 7"], me: ["M12 20.2S4.3 15.6 4.3 10A4.2 4.2 0 0 1 12 7.6 4.2 4.2 0 0 1 19.7 10c0 5.6-7.7 10.2-7.7 10.2z"], star: ["M12 3.8l2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8z"]
};
const A = [
  { id: "ath", name: "Athletik", full: "Athletiktraining" },
  { id: "kraft", name: "Kraft", full: "Krafttraining" },
  { id: "abi", name: "Abi", full: "Abi lernen" },
  { id: "tt", name: "Tischtennis", full: "Tischtennis" },
  { id: "sf", name: "ScriptForge", full: "ScriptForge" }
];
const ar = id => A.find(a => a.id === id) || A[0];
const G = "#2FD27A"; /* Grün: erledigt und Fortschritt. Weiß: antippbar. Grau: geplant. */
const ico = id => `<span class="ico">${ic(I[ar(id).id])}</span>`;
const mark = (c = "") => `<svg class="mark ${c}" viewBox="116 122 280 268" aria-hidden="true">${["M150 356V300", "M256 356V226", "M362 356V156"].map(d => `<path pathLength="1" d="${d}"/>`).join("")}</svg>`;

/* ---------- Daten ---------- */
const DEMO = !!document.querySelector('meta[name="takt-demo"]');
const KEY = DEMO ? "takt-demo-8" : "takt-1";
const blank = () => ({ v: 1, ready: false, demo: false, plan: [], ov: {}, log: [], goals: {}, exams: [], tasks: [], lifts: [], metrics: [], trash: [], reg: [], sess: [], games: [], tt: { age: null, few: false, pause: false, own: "", draft: [] }, timer: null, sf: { weekly: [], wlog: [], videos: [], projects: [], wins: [], money: [] } });
let S = blank(), refs = new Map(), broken = false;
const index = () => { S.sf.money ||= []; S.trash = (S.trash || []).filter(x => x.at > Date.now() - 2592e6).slice(-150); refs = new Map(S.log.filter(l => l.ref).map(l => [l.ref, l])); };
const save = () => {
  index();
  try { localStorage.setItem(KEY, JSON.stringify(S)); }
  catch (e) { toast("Speichern klappt gerade nicht. Der Speicher ist gesperrt oder voll."); }
};
const load = () => {
  let raw = null;
  try { raw = localStorage.getItem(KEY); } catch (e) { return; }
  if (!raw) return;
  try { S = Object.assign(blank(), JSON.parse(raw)); }
  catch (e) { broken = true; try { localStorage.setItem(KEY + "-defekt", raw); } catch (e2) { } }
  index();
};

/* Was steht an einem Tag an: Serien und Einzeltermine, dazu frei Eingetragenes */
const occ = date => {
  const w = wd(date), out = [], used = new Set();
  for (const p of S.plan) {
    if (p.date ? p.date !== date : !(p.days.includes(w) && date >= p.from && (!p.to || date <= p.to))) continue;
    const key = p.id + "@" + date, o = S.ov[key];
    if (o && o.del) continue;
    used.add(key);
    out.push({ ...p, ...o, pid: p.id, key, date, log: refs.get(key) });
  }
  for (const l of S.log) if (l.date === date && !(l.ref && used.has(l.ref))) out.push({ area: l.area, title: l.title, start: l.start, dur: l.min, key: "L" + l.id, date, log: l, free: true });
  return out.sort((a, b) => A.indexOf(ar(a.area)) - A.indexOf(ar(b.area)));
};
const planned = date => occ(date).filter(o => !o.free);
const byKey = k => { if (k[0] === "L") { const l = S.log.find(x => "L" + x.id === k); return l && occ(l.date).find(o => o.key === k); } return occ(k.split("@")[1]).find(o => o.key === k); };
const sum = (a, b, area) => { let n = 0; for (const l of S.log) if (l.date >= a && l.date <= b && (!area || l.area === area)) n += l.min; return n; };
const planWeek = area => { const t = today(); return S.plan.reduce((n, p) => n + (!p.date && (!p.to || p.to >= t) && (!area || p.area === area) ? p.days.length * p.dur : 0), 0); };
const goal = a => S.goals[a] ?? planWeek(a);
const nameOf = o => o.title || ar(o.area).full;

const buckets = r => {
  const t = today(), out = [];
  if (r === "W") { const m = mon(t); for (let i = 0; i < 7; i++) { const d = add(m, i); out.push({ a: d, b: d, l: WD[i], t: "bis " + dk(d), fut: d > t }); } }
  if (r === "M") for (let i = 29; i >= 0; i--) { const d = add(t, -i); out.push({ a: d, b: d, l: i % 7 === 1 ? dm(d) : "", t: "bis " + dk(d) }); }
  const wk = { Q: 13, "8": 8, "12": 12, H: 26 }[r];
  if (wk) for (let i = wk - 1; i >= 0; i--) { const a = add(mon(t), -7 * i), b = add(a, 6), ev = r === "H" ? 5 : r === "8" ? 2 : 3; out.push({ a, b, l: i % ev === 0 && i !== wk - 1 ? dm(a) : "", t: r === "Q" ? "bis " + dk(b > t ? t : b) : dm(a) + " bis " + dm(b) }); }
  if (r === "J") { const n = pd(t); for (let i = 11; i >= 0; i--) { const a = new Date(n.getFullYear(), n.getMonth() - i, 1), b = new Date(n.getFullYear(), n.getMonth() - i + 1, 0); out.push({ a: ds(a), b: ds(b), l: M3[a.getMonth()][0], t: MO[a.getMonth()] + " " + a.getFullYear(), m: 1 }); } }
  return out;
};

/* ---------- Zustand der Ansicht ---------- */
let tab = "home", pushed = null, day = today(), hr = "W", sr = "8", sel = {}, F = {}, sheetFn = null, just = null, heatSel = null, filt = null, sfv = "w", obStep = 0;
const standalone = () => navigator.standalone === true || matchMedia("(display-mode: standalone)").matches;
const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent);

/* ---------- Bewegung ---------- */
const calm = () => matchMedia("(prefers-reduced-motion:reduce)").matches, EZ = "cubic-bezier(.2,.8,.2,1)";
const an = (e, k, o = {}) => e && e.animate && !calm() ? e.animate(k, { duration: 460, easing: EZ, ...o }) : null;
/* Spürbares Tippen: Android über vibrate, iPhone über den Systemschalter (wo iOS es zulässt) */
const hap = () => { try { if (navigator.vibrate) return navigator.vibrate(8); if (!isIOS) return; const l = document.createElement("label"), i = document.createElement("input"); l.style.display = "none"; i.type = "checkbox"; i.setAttribute("switch", ""); l.append(i); document.head.append(l); l.click(); l.remove(); } catch (e) { } };
let tap = null, dir = 0;
document.addEventListener("pointerdown", e => { tap = [e.clientX, e.clientY]; }, { capture: true, passive: true });
/* Auswahl in Umschaltern gleitet zur neuen Stelle */
const segs = new Map();
const slide = (r, go) => r.querySelectorAll(".seg [aria-pressed=true]").forEach(b => { const k = b.dataset.a, x = b.offsetLeft, o = segs.get(k); segs.set(k, x); if (go && o != null && o !== x) an(b, [{ transform: `translateX(${o - x}px)` }, { transform: "none" }], { duration: 380, pseudoElement: "::before" }); });
/* Listen, Balken und Teilschritte gleiten vom alten zum neuen Stand */
const rk = e => { const b = [...e.querySelectorAll("[data-a]")].pop() || e; return b.dataset.a && (b.dataset.k || b.dataset.id) ? b.dataset.a + (b.dataset.k || b.dataset.id) : null; };
const rows = r => { const m = new Map(); r.querySelectorAll(".card>.row").forEach(e => { const k = rk(e); if (k) m.set(k, m.has(k) ? null : e); }); return m; };
const snap = r => { const m = new Map(); rows(r).forEach((e, k) => m.set(k, e && e.getBoundingClientRect().top)); return { m, b: [...r.querySelectorAll(".bar i")].map(e => e.getBoundingClientRect().width), g: [...r.querySelectorAll(".rg")].map(e => +(e.children[1]?.style.getPropertyValue("--p") || 0)), p: [...r.querySelectorAll(".parts")].map(e => e.querySelectorAll(".on").length) }; };
const morph = (r, s) => {
  rows(r).forEach((e, k) => { if (!e) return; const o = s.m.get(k); if (o === undefined) an(e, [{ opacity: 0, transform: "translateY(-10px)" }, { opacity: 1, transform: "none" }]); else if (o !== null) { const d = o - e.getBoundingClientRect().top; if (Math.abs(d) > 1) an(e, [{ transform: `translateY(${d}px)` }, { transform: "none" }]); } });
  const b = [...r.querySelectorAll(".bar i")]; if (b.length === s.b.length) b.forEach((e, i) => { const w = e.getBoundingClientRect().width; if (Math.abs(w - s.b[i]) > 1) an(e, [{ width: s.b[i] + "px" }, { width: w + "px" }], { duration: 800 }); });
  const g = [...r.querySelectorAll(".rg")]; if (g.length === s.g.length) g.forEach((e, i) => { const c = e.children[1], n = +(c?.style.getPropertyValue("--p") || 0); if (c && n !== s.g[i]) an(c, [{ strokeDasharray: s.g[i] + " 2" }, { strokeDasharray: n + " 2" }], { duration: 800 }); });
  const p = [...r.querySelectorAll(".parts")]; if (p.length === s.p.length) p.forEach((e, i) => [...e.querySelectorAll(".on")].slice(s.p[i]).forEach(x => an(x, [{ transform: "scaleX(0)" }, { transform: "none" }], { duration: 500 })));
};

/* ---------- Effektivität: eigene Bewertung von 1 bis 5 je Einheit ---------- */
const EF = ["", "Wenig", "Geht so", "Solide", "Stark", "Top"], N5 = [1, 2, 3, 4, 5];
const rated = (a, b, area) => S.log.filter(l => l.eff && l.date >= a && l.date <= b && (!area || l.area === area));
const avgE = l => l.length ? l.reduce((n, x) => n + x.eff, 0) / l.length : null;
const n1 = n => n.toLocaleString("de-DE", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const eb = n => `<svg class="eb" viewBox="0 0 25 16" role="img" aria-label="Effektivität ${nf(n)} von 5">${N5.map(i => `<rect x="${(i - 1) * 5.3}" y="${12 - i * 2.4}" width="3.7" height="${4 + i * 2.4}" rx="1.4" ${i <= Math.round(n) ? 'class="on"' : ""}/>`).join("")}</svg>`;
const hist = l => {
  const p = S.log.filter(x => x.eff && x.area === l.area && x !== l).sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : 0).slice(-9);
  if (p.length < 3) return `<p class="mut sm">${l.eff ? "Gespeichert. Den Verlauf findest du unter Fortschritt." : "Tippe auf einen Balken oder wisch darüber."}</p>`;
  return `<div class="hist" aria-hidden="true">${p.map(x => `<i style="height:${x.eff * 20}%"></i>`).join("")}<i class="${l.eff ? "on" : "no"}" style="height:${(l.eff || 5) * 20}%"></i></div><p class="mut sm">Letzte ${p.length} Mal ${ar(l.area).name}: im Schnitt <b class="b" style="color:var(--ink)">${n1(avgE(p))}</b></p>`;
};
const rateBox = (l, q = "Wie effektiv war das?") => `<div class="rb" data-l="${esc(l.id)}"><p class="rq">${q}</p><div class="rate" role="group" aria-label="Effektivität von 1 bis 5">${N5.map(n => `<button data-a="eff" data-id="${esc(l.id)}" data-n="${n}" style="--n:${n}" class="${n <= (l.eff || 0) ? "on" : ""}" aria-pressed="${n === l.eff}" aria-label="${n} von 5, ${EF[n]}"><i></i></button>`).join("")}</div><div class="rl" aria-live="polite">${l.eff ? EF[l.eff] : ""}</div><div class="rh">${hist(l)}</div></div>`;
let rt = 0;
const flush = () => { if (rt) { clearTimeout(rt); rt = 0; render(); } };
const setEff = (id, n) => {
  const l = S.log.find(x => x.id === id); if (!l || l.eff === n) return; const neu = !l.eff; l.eff = n; save(); hap();
  document.querySelectorAll(".rb").forEach(b => {
    if (b.dataset.l !== id) return;
    b.querySelectorAll(".rate button").forEach((x, i) => { x.classList.toggle("on", i < n); x.setAttribute("aria-pressed", i + 1 === n); });
    an(b.querySelectorAll(".rate i")[n - 1], [{ transform: "scaleY(1)" }, { transform: "scaleY(1.1)", offset: .35 }, { transform: "scaleY(1)" }], { duration: 420 });
    const t = b.querySelector(".rl"); t.textContent = EF[n]; an(t, [{ opacity: 0, transform: "translateY(8px) scale(.94)" }, { opacity: 1, transform: "none" }], { duration: 300 });
    b.querySelector(".rh").innerHTML = hist(l); if (neu) an(b.querySelector(".hist .on"), [{ transform: "scaleY(0)" }, { transform: "none" }], { duration: 500 });
  });
  document.querySelectorAll(".rdone").forEach(b => { b.textContent = "Fertig"; b.classList.remove("q"); });
  clearTimeout(rt); rt = setTimeout(flush, 450);
};
/* Nach dem Abhaken fragt das Blatt von selbst; mehrere schnell hintereinander kommen der Reihe nach */
let rq = [], rqt = 0;
const nextRate = () => { clearTimeout(rqt); if (sheetFn || $("timer").classList.contains("on") || !$("ob").hidden) { rq = []; return; } let id; while ((id = rq.shift())) if (S.log.some(l => l.id === id && !l.eff)) { F = { rid: id }; return openSheet(shRate); } };
const askRate = id => { rq.push(id); clearTimeout(rqt); rqt = setTimeout(nextRate, 800); };
const shRate = () => { const l = S.log.find(x => x.id === F.rid); if (!l) return ""; return `<div style="display:flex;align-items:center;gap:14px">${ico(l.area)}<div style="flex:1"><h2 class="ell">${esc(nameOf(l))}</h2><p class="mut sm">${hm(l.min)} geschafft</p></div></div>${rateBox(l)}${l.area === "tt" ? noteRow(l) : ""}<button class="btn rdone ${l.eff ? "" : "q"}" style="margin-top:20px" data-a="rateDone">${l.eff ? "Fertig" : "Ohne Bewertung"}</button>`; };

/* ---------- Bausteine ---------- */
const row = o => {
  const d = !!o.log, a = ar(o.area), t = today(), k = esc(o.key), run = S.timer && S.timer.key === o.key;
  return `<div class="row ${d ? "done" : ""} ${just === o.key ? "just" : ""}"><button class="tap" data-a="open" data-k="${k}" style="display:flex;align-items:center;gap:13px;flex:1">${ico(o.area)}<span class="t"><b class="b ell">${esc(nameOf(o))}</b><span class="mut sm num ell">${hm(d ? o.log.min : o.dur)}${o.title && o.title !== a.full ? " · " + a.name : ""}</span></span>${d && o.log.eff ? eb(o.log.eff) : ""}</button>
  ${!d && o.date === t ? `<button class="pb ${run ? "on" : ""}" data-a="${run ? "timerOpen" : "start"}" data-k="${k}" aria-label="${esc(nameOf(o))} ${run ? "zum Timer" : "starten"}">${ic(run ? I.pause : I.play)}</button>` : ""}${!d && o.date > t ? "" : `<button class="chk" data-a="tick" data-k="${k}" aria-pressed="${d}" aria-label="${esc(nameOf(o))} erledigt"><span><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span></button>`}</div>`;
};
const link = (a, i, t, s, r = "") => `<button class="row tap" data-a="${a}"><span class="ico">${ic(I[i])}</span><span class="t"><b class="b">${t}</b><span class="mut sm">${s}</span></span>${r}${ic(I.right, "chev")}</button>`;
const seg = (a, cur, list, c = "") => `<div class="seg ${c}">${list.map(([v, l]) => `<button data-a="${a}" data-v="${v}" aria-pressed="${v === cur}">${l}</button>`).join("")}</div>`;
const step = (f, v, txt, d) => `<div class="st"><button type="button" data-a="step" data-f="${f}" data-d="${-d}" aria-label="weniger">−</button><output>${txt}</output><button type="button" data-a="step" data-f="${f}" data-d="${d}" aria-label="mehr">+</button></div>`;
const days = (a, on, x = "") => `<div class="wd">${WD.map((w, i) => `<button data-a="${a}" data-i="${i}" ${x} aria-pressed="${on.includes(i)}" aria-label="${WL[i]}">${w}</button>`).join("")}</div>`;
const brand = (x = "", a = "beat") => `<div class="brand"><button data-a="${a}" aria-label="${{ side: "Rise, Menü öffnen", sideOff: "Rise, Menü schließen" }[a] || "Rise"}" ${a === "side" ? 'aria-haspopup="dialog"' : ""}>${mark(just ? "beat" : "")}<b>Rise</b>${a === "beat" ? "" : ic(I.right, a === "sideOff" ? "bc on" : "bc")}</button>${x}</div>`;
const topB = t => brand(`<h1 class="pt">${t}</h1>`, "side");
const quick = l => `<div class="ars qk">${l.map(([a, i, t, x = ""]) => `<button data-a="${a}" ${x}><span class="ico">${ic(I[i])}</span>${t}</button>`).join("")}</div>`;
const moreB = t => F.more || F.id ? "" : `<button class="btn x" data-a="more">${t}</button>`;
const area5 = (act, cur, me) => `<div class="ars ${me ? "six" : ""}">${(me ? MA : A).map(x => `<button data-a="${act}" data-id="${x.id}" ${cur == null ? "" : `aria-pressed="${x.id === cur}"`}><span class="ico">${ic(I[x.id])}</span>${x.name === "ScriptForge" ? "Script&shy;Forge" : x.name === "Tischtennis" ? "Tisch&shy;tennis" : x.name}</button>`).join("")}</div>`;
const rg = p => `<svg class="rg" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="20"/>${p > 0 ? `<circle cx="22" cy="22" r="20" pathLength="1" style="--p:${Math.min(1, p).toFixed(3)}"/>` : ""}</svg>`;
const hs1 = m => m < 60 ? Math.round(m) + " min" : nf(m / 60) + " h";
const mb = v => { const t = Math.max(1, ...v); return `<span class="mb" aria-hidden="true">${v.map((x, i) => `<i class="${i === v.length - 1 ? "on" : ""}" style="height:${Math.max(4, x / t * 100)}%"></i>`).join("")}</span>`; };
const sl = v => { v = v.filter(x => x != null); if (v.length < 2) return `<span class="sl"></span>`; const a = Math.min(...v), b = Math.max(...v), P = v.map((x, i) => [i / (v.length - 1) * 100, 28 - (b > a ? (x - a) / (b - a) : .5) * 24]); return `<span class="sl" aria-hidden="true"><svg viewBox="0 0 100 32" preserveAspectRatio="none"><path pathLength="1" d="${curve(P)}"/></svg><i style="top:${P[P.length - 1][1] / 32 * 100}%"></i></span>`; };
const tile = (attr, l, v, sub, g, c = "") => `<button class="tile ${c}" ${attr}><span class="l">${l}</span><span class="v">${v}</span><span class="s">${sub}</span><span class="g">${g}</span></button>`;
const demoNote = () => S.demo ? `<div class="note"><span>Beispieldaten</span><button data-a="endDemo">Eigenen Plan anlegen</button></div>` : "";

/* ---------- Heute ---------- */
/* Grüntöne der Bereiche im Diagramm, Gesamt bleibt #2FD27A. heroA: angetippter Bereich */
const HG = { ath: "#7FA02A", kraft: "#1E7A2E", abi: "#D0F25E", tt: "#0F9B89", sf: "#95EBD9" };
let heroA = null;
const heroData = () => {
  const b = buckets(hr), t = today(); let c = 0;
  const pts = b.filter(x => !x.fut).map(x => (c += sum(x.a, x.b), { v: c, t: x.t }));
  let prev, lab;
  if (hr === "W") { prev = sum(add(mon(t), -7), add(t, -7)); lab = "zur Vorwoche"; }
  else { const a = b[0].a, n = gap(a, t) + 1; prev = sum(add(a, -n), add(a, -1)); lab = { M: "zu den 30 Tagen davor", Q: "zu den 13 Wochen davor", J: "zum Jahr davor" }[hr]; }
  let pc = 0; const plan = hr === "W" ? b.map(x => pc += planned(x.a).reduce((n, o) => n + o.dur, 0)) : null;
  const done = b.filter(x => !x.fut), by = {}; A.forEach(a => { let n = 0; by[a.id] = done.map(x => n += sum(x.a, x.b, a.id)); });
  const end = id => by[id][done.length - 1] || 0; if (heroA && !end(heroA)) heroA = null;
  return { b, pts, c, prev, lab, plan, by, end };
};
const HL = { W: "Diese Woche", M: "Letzte 30 Tage", Q: "Letzte 13 Wochen", J: "Letzte 12 Monate" };
const hTop = h => heroA ? [`${ar(heroA).name} · ${HL[hr]}`, h.end(heroA), `<span class="mut">${Math.round(h.end(heroA) / h.c * 100)} % von insgesamt ${hm(h.c)}</span>`] : [HL[hr], h.c, delta(h)];
const delta = h => { const d = h.c - h.prev; return !h.prev ? (h.plan ? `<span class="mut">von ${hm(h.plan[6])} geplant</span>` : `<span class="mut">insgesamt</span>`) : `<span class="${d >= 0 ? "up" : "b"}">${d >= 0 ? "+" : "−"}${hm(Math.abs(d))}</span> <span class="mut">${h.lab}</span>`; };
const dayName = d => ({ "-1": "Gestern", 0: "Heute", 1: "Morgen" })[gap(today(), d)] || dl(d);
const vHome = () => {
  const t = today(), m = mon(day), tm = mon(t), o = occ(day), h = heroData(), ex = S.exams.filter(e => e.date >= t).sort((a, b) => a.date < b.date ? -1 : 1)[0], w = WD.map((_, i) => add(m, i));
  const ask = S.metrics.filter(q => q.daily && !q.vals.some(v => v.date === t)), ev = o.map(x => x.log).filter(l => l && l.eff), all = o.length && o.every(x => x.log);
  return `${brand(`<span class="mut sm">${dl(t)}</span>`, "side")}${demoNote()}<h1 class="vh">Heute</h1>
  <div><div class="mut sm" id="hl">${hTop(h)[0]}</div><div class="big" id="hv">${big(hTop(h)[1])}</div><div class="sm" id="hd">${hTop(h)[2]}</div></div>
  <div><div class="plot" id="hero" role="img" aria-label="Kurve: ${HL[hr]}, insgesamt ${hm(h.c)}"></div><div class="hk" id="hk">${A.map(a => { const v = h.end(a.id); return `<button data-a="hsel" data-id="${a.id}" aria-pressed="${heroA === a.id}" ${v ? "" : "disabled"} style="--c:${HG[a.id]}"><i></i><b>${a.name}</b><span class="mut num">${v ? hs1(v) : "–"}</span></button>`; }).join("")}</div>${seg("hr", hr, [["W", "1W"], ["M", "1M"], ["Q", "3M"], ["J", "1J"]], "rng")}</div>
  <section><div class="sh"><h2>${dayName(day)}</h2><div class="wn">${day !== t ? `<button data-a="day" data-d="${t}" class="tx">Heute</button>` : ""}<button data-a="week" data-n="-7" aria-label="Woche zurück">${ic(I.left)}</button><button data-a="week" data-n="7" aria-label="Woche vor">${ic(I.right)}</button></div></div>
  <div class="days" id="days">${w.map((d, i) => { const q = occ(d), p = q.reduce((n, x) => n + (x.free ? 0 : x.dur), 0), n = q.reduce((n, x) => n + (x.log ? x.log.min : 0), 0); return `<button data-a="day" data-d="${d}" class="${d === t ? "now" : ""} ${p || n ? "" : "non"}" aria-pressed="${d === day}" aria-label="${dl(d)}, geplant ${hm(p)}, geschafft ${hm(n)}">${WD[i]}<em>${rg(q.length && q.every(x => x.log) ? 1 : p ? Math.min(.97, n / p) : 0)}<span>${pd(d).getDate()}</span></em></button>`; }).join("")}</div>
  <div class="card">${o.map(row).join("")}<button class="row addr" data-a="newAt"><span class="ico">${ic(I.plus)}</span><span class="t"><b>${o.length ? "Einheit hinzufügen" : day < t ? "Nichts eingetragen. Etwas nachtragen?" : "Nichts geplant. Einheit hinzufügen?"}</b></span></button></div>
  ${all ? `<p class="mut sm" style="margin:12px 4px 0"><span class="up">Alles erledigt</span> · ${hm(o.reduce((n, x) => n + x.log.min, 0))}${ev.length ? " · effektiv " + n1(avgE(ev)) : ""}</p>` : ""}
  ${ask.length && day === t ? `<p class="mut sm" style="margin:20px 4px 10px">Noch offen für heute</p><div class="chips">${ask.map(q => `<button data-a="${isSl(q) ? "slNew" : "metOpen"}" data-id="${q.id}">${ic(I.plus)}${esc(q.name)}</button>`).join("")}</div>` : ""}</section>
  <section><div class="sh"><h2>Bereiche</h2><span class="mut sm">diese Woche</span></div><div class="card five">${A.map(a => { const v = sum(tm, add(tm, 6), a.id), g = goal(a.id); return `<button data-a="area" data-id="${a.id}" aria-label="${a.name}, ${hm(v)}${g ? " von " + hm(g) : ""}"><span class="ri">${rg(g ? v / g : v ? 1 : 0)}${ic(I[a.id])}</span><b>${a.name}</b><span class="mut">${hs1(v)}</span></button>`; }).join("")}</div></section>
  <section><div class="card">${link("regOpen", "schlaf", "Regeneration", rgSub())}</div></section>
  ${ex ? `<section><div class="sh"><h2>Nächste Prüfung</h2></div><div class="card"><button class="row tap" data-a="area" data-id="abi">${ico("abi")}<span class="t"><b class="b ell">${esc(ex.name)}</b><span class="mut sm">${dl(ex.date)}</span></span><span class="r">${inDays(ex.date)}</span></button></div></section>` : ""}`;
};
const inDays = d => { const n = gap(today(), d); return n === 0 ? "heute" : n === 1 ? "morgen" : "in " + n + " Tagen"; };

/* Monotone Kurve ohne Überschwinger */
const curve = p => {
  if (p.length < 2) return "";
  const n = p.length, dx = [], m = [], t = [];
  for (let i = 0; i < n - 1; i++) { dx[i] = p[i + 1][0] - p[i][0]; m[i] = (p[i + 1][1] - p[i][1]) / dx[i]; }
  t[0] = m[0]; t[n - 1] = m[n - 2];
  for (let i = 1; i < n - 1; i++) t[i] = m[i - 1] * m[i] <= 0 ? 0 : 2 * m[i - 1] * m[i] / (m[i - 1] + m[i]);
  let d = "M" + p[0].map(v => v.toFixed(1));
  for (let i = 0; i < n - 1; i++) d += `C${(p[i][0] + dx[i] / 3).toFixed(1)},${(p[i][1] + t[i] * dx[i] / 3).toFixed(1)} ${(p[i + 1][0] - dx[i] / 3).toFixed(1)},${(p[i + 1][1] - t[i + 1] * dx[i] / 3).toFixed(1)} ${p[i + 1][0].toFixed(1)},${p[i + 1][1].toFixed(1)}`;
  return d;
};
let heroL = null, late = 0;
const drawHero = anim => {
  const el = $("hero"); if (!el) return;
  const h = heroData(), W = el.clientWidth, H = 208, T = 26, B = 170, n = h.b.length, L = 16, R = 16;
  /* Liegt der Plan weit über dem Stand, rückt die Skala in festen Stufen näher, der Plan läuft dann oben hinaus */
  const pt = h.plan ? h.plan[6] : 0, zo = !h.c || h.c >= pt * .5 ? 1 : h.c < pt * .22 ? .32 : .6, top = Math.max(60, h.c, pt * zo), cut = pt > top, x = i => L + i / n * (W - L - R), y = v => B - v / top * (B - T);
  const P = [[x(0), B], ...h.pts.map((p, i) => [x(i + 1), y(p.v)])], e = P[P.length - 1], line = curve(P), g = "#2FD27A";
  const pl = h.plan && h.plan[6] ? curve([[x(0), B], ...h.plan.map((v, i) => [x(i + 1), y(v)])]) : "";
  const ly = pl ? Math.max(T - 4, y(h.plan[6])) : 0;
  /* Bereichslinien beginnen erst dort, wo Zeit dazukommt */
  const AP = A.filter(a => h.end(a.id)).map(a => { const v = [0, ...h.by[a.id]], i0 = v.findIndex(q => q) - 1; return { id: a.id, i0, v, p: v.map((q, i) => [x(i), y(q)]) }; }), sh = a => a.p.slice(a.i0), dim = id => heroA && heroA !== id ? " dim" : "";
  const ae = heroA ? AP.find(a => a.id === heroA).p[P.length - 1] : e, ac = heroA ? HG[heroA] : g;
  el.innerHTML = `<svg height="${H}" viewBox="0 0 ${W} ${H}"><defs><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${g}" stop-opacity=".28"/><stop offset="1" stop-color="${g}" stop-opacity="0"/></linearGradient><clipPath id="hp"><rect x="0" y="${T - 5}" width="${W}" height="${B - T + 7}"/></clipPath></defs>
  <path d="M${L} ${B}H${W - R}" stroke="rgba(255,255,255,.12)"/>
  ${pl ? `<g clip-path="url(#hp)"><path class="${anim ? "fadein" : ""}" d="${pl}" fill="none" stroke="#6F6F77" stroke-width="1.5" stroke-dasharray="6 4"/></g>` : ""}
  ${AP.map(a => `<g class="ha${dim(a.id)}${heroA === a.id ? " on" : ""}" data-h="${a.id}"><path class="${anim ? "draw" : ""}" pathLength="1" d="${curve(sh(a))}" fill="none" stroke="${HG[a.id]}" stroke-linecap="round" stroke-linejoin="round"/></g>`).join("")}
  <g class="hg${heroA ? " dim" : ""}"><path class="${anim ? "fadein" : ""}" id="hf" d="${line}L${e[0]},${B}L${L},${B}Z" fill="url(#hg)"/><path id="hc" class="${anim ? "draw" : ""}" pathLength="1" d="${line}" fill="none" stroke="${g}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></g>
  <g class="${anim ? "fadein" : ""}" id="hend"><circle class="pulse" cx="${ae[0]}" cy="${ae[1]}" r="5" fill="${ac}"/><circle cx="${ae[0]}" cy="${ae[1]}" r="5" fill="${ac}" stroke="#000" stroke-width="2"/></g>
  ${pl ? `<text aria-hidden="true" class="halo ${anim ? "fadein" : ""}" x="${W - R}" y="${ly - 10}" text-anchor="end">Plan ${hm(h.plan[6])}${cut ? " ↑" : ""}</text><text class="${anim ? "fadein" : ""}" x="${W - R}" y="${ly - 10}" text-anchor="end">Plan ${hm(h.plan[6])}${cut ? " ↑" : ""}</text>` : ""}
  <g id="hx" visibility="hidden"><path d="M0 ${T - 14}V${B}" stroke="#9B9BA2"/><circle r="5.5" fill="#fff" stroke="#000" stroke-width="2"/></g>
  ${h.b.map((b, i) => b.l ? `<text x="${hr === "W" || hr === "J" ? x(i + .5) : Math.min(W - 40, Math.max(40, x(i + 1)))}" y="${H - 14}" text-anchor="middle" class="${(hr === "W" && b.a === today()) || (hr === "J" && i === 11) ? "on" : ""}">${b.l}</text>` : "").join("")}</svg>`;
  const keys = i => document.querySelectorAll("#hk button").forEach(k => { const v = (i == null ? h.end(k.dataset.id) : h.by[k.dataset.id][i]) || 0; k.lastChild.textContent = v ? hs1(v) : "–"; });
  const mv = e2 => { const r = el.getBoundingClientRect(), i = Math.max(1, Math.min(P.length - 1, Math.round((e2.clientX - r.left - L) / (W - L - R) * n))), q = h.pts[i - 1], hx = $("hx"); hx.setAttribute("visibility", "visible"); hx.children[0].setAttribute("transform", `translate(${P[i][0]} 0)`); hx.children[1].setAttribute("transform", `translate(${heroA ? AP.find(a => a.id === heroA).p[i] : P[i]})`); const at = j => j < 1 ? 0 : heroA ? h.by[heroA][j - 1] : h.pts[j - 1].v; $("hv").innerHTML = big(at(i)); $("hl").textContent = (heroA ? ar(heroA).name + " · " : "") + q.t; keys(i - 1); $("hd").innerHTML = `<span class="mut">davon ${hm(at(i) - at(i - 1))} ${{ W: "an diesem Tag", M: "an diesem Tag", Q: "in dieser Woche", J: "in diesem Monat" }[hr]}</span>`; };
  const out = () => { $("hx")?.setAttribute("visibility", "hidden"); if ($("hv")) { const q = hTop(h); $("hv").innerHTML = big(q[1]); $("hl").textContent = q[0]; $("hd").innerHTML = q[2]; keys(); } };
  el.onpointerdown = e2 => { cancelAnimationFrame(cu); mv(e2); }; el.onpointermove = e2 => { if (e2.pointerType === "mouse" || e2.buttons) { cancelAnimationFrame(cu); mv(e2); } };
  el.onpointerup = el.onpointerleave = el.onpointercancel = out;
  const o = heroL; heroL = { hr, P, c: h.c, W, AP, top, hv: hTop(h)[1], ha: heroA };
  if (anim) count($("hv"), hTop(h)[1]);
  else if (o && o.hr === hr && o.W === W && o.P.length === P.length && o.c !== h.c && !calm()) { /* Kurve und Zahl wachsen vom alten Stand aus */
    if (o.ha === heroA) count($("hv"), hTop(h)[1], o.hv); const re = v => B - (B - v) * o.top / top, ga = AP.map(a => [a, el.querySelector(`[data-h=${a.id}] path`), o.AP.find(q => q.id === a.id)]); const hc = $("hc"), hf = $("hf"), he = $("hend"), t0 = performance.now() + late;
    const f = t => { if (!hc.isConnected) return; const k = 1 - Math.pow(1 - Math.min(1, Math.max(0, (t - t0) / 900)), 4), mix = (p, i, w) => { const f0 = w ? re(w[i][1]) : B; return [p[0], f0 + (p[1] - f0) * k]; }, Q = P.map((p, i) => mix(p, i, o.P)), c = curve(Q), z = Q[Q.length - 1]; hc.setAttribute("d", c); hf.setAttribute("d", `${c}L${z[0]},${B}L${L},${B}Z`); ga.forEach(([a, n, w]) => { const q = a.p.map((p, i) => mix(p, i, w?.p)); n.setAttribute("d", curve(q.slice(a.i0))); if (a.id === heroA) he.setAttribute("transform", `translate(0 ${q[q.length - 1][1] - ae[1]})`); }); if (!heroA) he.setAttribute("transform", `translate(0 ${z[1] - e[1]})`); if (k < 1) requestAnimationFrame(f); };
    f(t0);
  }
};
let cu = 0;
const count = (el, v, a = 0, fmt = big) => {
  if (!el || Math.abs(v - a) < 2 || calm()) return;
  const t0 = performance.now() + (a || fmt !== big ? late : 0); cancelAnimationFrame(cu);
  const f = t => { if (!el.isConnected) return; const k = Math.min(1, Math.max(0, (t - t0) / 900)); el.innerHTML = fmt(a + (v - a) * (1 - Math.pow(1 - k, 4))); if (k < 1) cu = requestAnimationFrame(f); };
  f(t0);
};

/* ---------- Säulen (Wochen/Monate), Auswahl per Tipp oder Wischen ---------- */
const colL = {};
const cols = (el, { b, ids, vals, min = 60, say = hm, goal: g, k, onSel }) => {
  if (!el) return;
  const W = el.clientWidth, H = 176, B = 146, T = 22, n = b.length, bw = W / n, w = Math.min(24, Math.max(4, bw - (n > 20 ? 3 : 8)));
  const v = vals ? vals.map(x => [x]) : b.map(x => ids.map(i => sum(x.a, x.b, i))), tot = v.map(r => r.reduce((a, c) => a + c, 0)), top = Math.max(min, g || 0, ...tot), y = m => (B - T) * m / top;
  if (sel[k] == null || sel[k] >= n) sel[k] = n - 1;
  el.innerHTML = `<svg height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Säulen, letzte: ${say(tot[n - 1])}"><path d="M0 ${B + .5}H${W}" stroke="rgba(255,255,255,.12)"/>${b.map((x, i) => { let s = ""; const X = i * bw + (bw - w) / 2; const h = y(tot[i]); if (h) { const hh = Math.max(1, h), q = Math.min(4, hh, w / 2); s = `<path d="M${X} ${B}v${-(hh - q)}q0 ${-q} ${q} ${-q}h${w - 2 * q}q${q} 0 ${q} ${q}v${hh - q}z"/>`; } return `<g class="k" style="--n:${i};--by:${B}px">${s}</g>`; }).join("")}
  ${g ? `<path d="M0 ${B - y(g)}H${W}" stroke="#9B9BA2" stroke-width="1.5" stroke-dasharray="6 4"/><text x="${0}" y="${B - y(g) - 7}">Ziel ${hm(g)}</text>` : ""}
  ${b.map((x, i) => x.l ? `<text data-i="${i}" x="${Math.min(W - 22, Math.max(i ? 22 : 8, (i + .5) * bw))}" y="${H - 8}" text-anchor="middle">${x.l}</text>` : "").join("")}</svg>`;
  const ol = colL[k]; colL[k] = tot.map(y); if (ol && ol.length === n) el.querySelectorAll("g.k").forEach((q, i) => { const c = y(tot[i]); if (c && Math.abs(c - ol[i]) > 1) an(q, [{ transform: `scaleY(${ol[i] / c})` }, { transform: "none" }], { duration: 600 }); });
  const pick = () => { el.querySelectorAll("g.k").forEach((q, i) => q.classList.toggle("on", i === sel[k])); el.querySelectorAll("text[data-i]").forEach(q => q.classList.toggle("on", +q.dataset.i === sel[k])); onSel(b[sel[k]], v[sel[k]], tot[sel[k]]); };
  const at = e => { const r = el.getBoundingClientRect(), i = Math.max(0, Math.min(n - 1, Math.floor((e.clientX - r.left) / bw))); if (i !== sel[k]) { sel[k] = i; pick(); } };
  el.onpointerdown = at; el.onpointermove = e => { if (e.pointerType === "mouse" || e.buttons) at(e); }; el.tabIndex = 0;
  el.onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { sel[k] = Math.max(0, Math.min(n - 1, sel[k] + d)); pick(); } };
  pick();
};

/* ---------- Fortschritt ---------- */
const streak = () => { const t = today(), on = new Set(S.log.map(l => l.date)); if (!on.size) return 0; const first = [...on].sort()[0]; let n = 0; for (let d = t; d >= first; d = add(d, -1)) { if (on.has(d)) n++; else if (d !== t && planned(d).length) break; } return n; };
const HC = ["#1C1C1F", "#0f4a2c", "#15773f", "#20a55c", "#2FD27A"];
let stv = "o";
const rngS = () => seg("sr", sr, [["8", "8 Wochen"], ["H", "6 Monate"], ["J", "1 Jahr"]], "rng");
const vStat = () => {
  const t = today(), m = mon(t), perD = {}, top = `${topB("Fortschritt")}${seg("stv", stv, [["o", "Überblick"], ["z", "Zeit"], ["e", "Effektiv"], ["m", "Werte"]])}`;
  S.log.forEach(l => perD[l.date] = (perD[l.date] || 0) + l.min);
  const first = S.log.reduce((q, l) => l.date < q ? l.date : q, t), wks = Math.max(1, Math.min(8, Math.floor(gap(mon(first), m) / 7))), avg = first < m ? sum(add(m, -7 * wks), add(m, -1)) / wks : 0;
  if (stv === "o") {
    const b = buckets("8"), st = streak(), e1 = rated(add(t, -27), t), e0 = rated(add(t, -55), add(t, -28)), a1 = avgE(e1), a0 = avgE(e0), ins = insights();
    let pn = 0, dn = 0; for (let i = 1; i <= 28; i++) planned(add(t, -i)).forEach(o => { pn++; if (o.log) dn++; });
    return `${top}${S.demo ? `<p class="mut sm" style="margin:14px 4px -8px">Beispieldaten</p>` : ""}
    <div class="tiles" style="margin-top:20px">
    ${tile('data-a="stv" data-v="z"', "Diese Woche", big(sum(m, add(m, 6))), avg ? "sonst " + hs1(avg) + " pro Woche" : "Deine erste Woche", mb(b.map(x => sum(x.a, x.b))), "w")}
    ${tile('data-a="stv" data-v="e"', "Effektivität", a1 ? n1(a1) + "<i>von 5</i>" : "–", a1 ? a0 ? `<span class="${a1 > a0 ? "up" : ""}">${a1 >= a0 ? "+" : "−"}${n1(Math.abs(a1 - a0))}</span> in 4 Wochen` : "letzte 4 Wochen" : "Bewerte deine Einheiten", sl(b.map(x => avgE(rated(x.a, x.b)))))}
    ${tile('data-a="stv" data-v="z"', "Plan eingehalten", pn ? Math.round(dn / pn * 100) + "<i>%</i>" : "–", "letzte 4 Wochen", `<span class="pr" style="--w:${pn ? dn / pn * 100 : 0}%"><i></i></span>`)}
    ${tile('data-a="stv" data-v="z"', "Serie", st + `<i>${st === 1 ? "Tag" : "Tage"}</i>`, "ohne Ausfall", `<span class="dots">${Array.from({ length: 14 }, (_, i) => `<i class="${perD[add(t, i - 13)] ? "on" : ""}"></i>`).join("")}</span>`)}
    ${S.metrics.slice(0, 5).map(mTile).join("")}
    <button class="tile new" data-a="metNew">${ic(I.plus)}<span>Messwert hinzufügen</span></button></div>
    ${ins.length ? `<section><div class="sh"><h2>Das fällt auf</h2></div><div class="card">${ins.map(x => `<div class="row"><span class="ico">${ic(I[x.i])}</span><span class="t"><b class="b">${x.t}</b><span class="mut sm">${x.s}</span></span></div>`).join("")}</div></section>` : `<p class="mut sm" style="margin:22px 4px 0">Nach ein paar Wochen zeigt dir Rise hier, was auffällt, zum Beispiel deine stärksten Tage.</p>`}`;
  }
  if (stv === "e") return `${top}<section id="se" style="margin-top:24px"></section>`;
  if (stv === "m") {
    const g = MA.map(a => [a, S.metrics.filter(q => q.area === a.id)]).filter(x => x[1].length);
    return `${top}${g.length || S.lifts.length ? "" : `<div style="text-align:center;padding:44px 20px 6px"><h2>Was willst du messen?</h2><p class="mut sm" style="margin-top:6px">Trag Werte ein, wann immer du willst. Rise zeigt dir die Entwicklung.</p></div>`}
    ${g.map(([a, q]) => `<section style="margin-top:28px"><div class="sh"><h2>${a.name}</h2><button data-a="metNew" data-id="${a.id}">Neu</button></div><div class="tiles">${q.map(mTile).join("")}</div></section>`).join("")}
    ${S.lifts.length ? `<section style="margin-top:28px"><div class="sh"><h2>Kraftwerte</h2><button data-a="lift">Neue Übung</button></div><div class="tiles">${S.lifts.map(lTile).join("")}</div></section>` : ""}
    <section style="margin-top:28px"><div class="sh"><h2>${g.length ? "Weitere Ideen" : "Vorschläge"}</h2></div>${sugs(null, g.length ? 6 : 9)}</section>`;
  }
  const HW = 18, a = add(m, -7 * (HW - 1)), hs = heatSel || t, long = S.log.reduce((q, l) => l.min > (q ? q.min : 0) ? l : q, null), b = buckets(sr);
  const cell = d => { const v = perD[d] || 0; return HC[!v ? 0 : v < 45 ? 1 : v < 105 ? 2 : v < 180 ? 3 : 4]; };
  return `${top}<div style="margin-top:24px"><div class="mut sm" id="sl"></div><div class="big" id="sv"></div><div class="cols" id="sc"></div>${rngS()}</div>
  <div id="sg" class="card" style="margin-top:20px"></div>
  <section><div class="sh"><h2>Aktive Tage</h2><span class="mut sm" id="hs"><b class="b" style="color:var(--ink)">${hm(perD[hs] || 0)}</b> am ${dk(hs)}</span></div><div class="heat" style="grid-template-columns:repeat(${HW},minmax(0,1fr))">${Array.from({ length: HW * 7 }, (_, i) => { const d = add(a, i); return d > t ? "<span></span>" : `<button data-a="heat" data-d="${d}" aria-pressed="${d === hs}" aria-label="${dm(d)}: ${hm(perD[d] || 0)}" style="--h:${cell(d)}"></button>`; }).join("")}</div><div class="scale">wenig${HC.map(c => `<i style="--h:${c}"></i>`).join("")}viel</div></section>
  <section><div class="card">${[["Pro Woche", wks > 1 ? `Schnitt aus ${wks} Wochen` : "Letzte volle Woche", avg ? hm(avg) : "–"], ["Längste Einheit", long ? ar(long.area).name + ", " + dm(long.date) : "Noch keine", long ? hm(long.min) : "–"]].map(([l, q, v]) => `<div class="row flat"><span class="t"><b class="b">${l}</b><span class="mut sm">${q}</span></span><span class="r">${v}</span></div>`).join("")}<details><summary>Alle Werte als Tabelle</summary><div class="scroll"><table><tr><th>${sr === "J" ? "Monat" : "Woche ab"}</th>${A.map(x => `<th>${x.name}</th>`).join("")}<th>Summe</th></tr>${b.slice().reverse().map(x => `<tr><td>${x.m ? x.t : dm(x.a)}</td>${A.map(q => `<td>${nf(sum(x.a, x.b, q.id) / 60)}</td>`).join("")}<td>${nf(sum(x.a, x.b) / 60)}</td></tr>`).join("")}</table></div><p class="mut xs" style="padding:8px 0 14px">Angaben in Stunden</p></details></div></section>`;
};
/* Auffälligkeiten: nur mit genug Einträgen, nie geraten */
const insights = () => {
  const t = today(), m = mon(t), out = [], first = S.log.reduce((q, l) => l.date < q ? l.date : q, t), wk = Math.min(8, Math.floor(gap(mon(first), m) / 7));
  A.forEach(a => { const n = rated(add(t, -27), t, a.id), p = rated(add(t, -55), add(t, -28), a.id); if (n.length < 4 || p.length < 4) return; const x = avgE(n), y = avgE(p), d = x - y; if (Math.abs(d) >= .3) out.push({ w: 2 + Math.abs(d), i: a.id, t: `${a.name} ${d > 0 ? "wird effektiver" : "war weniger effektiv"}`, s: `${n1(x)} statt ${n1(y)} in den 4 Wochen davor` }); });
  if (wk >= 3) {
    const d = WD.map((_, i) => { let n = 0; for (let k = 1; k <= wk; k++) { const q = add(m, -7 * k + i); n += sum(q, q); } return n / wk; }), i = d.indexOf(Math.max(...d)); if (d[i]) out.push({ w: 1.8, i: "week", t: `${WL[i]}s schaffst du am meisten`, s: `im Schnitt ${hm(d[i])}` });
    A.forEach(a => { const g = goal(a.id), v = sum(add(m, -7 * Math.min(4, wk)), add(m, -1), a.id) / Math.min(4, wk); if (g && v < g * .6) out.push({ w: 2.2 - v / g, i: a.id, t: `${a.name} kommt zu kurz`, s: `zuletzt ${hm(v)} von ${hm(g)} pro Woche` }); });
  }
  const e = rated(add(t, -83), t), z = DZ.map(q => [q, e.filter(l => { if (!l.real) return false; const h = t2m(l.start) / 60; return h >= q[1] && h < q[2]; })]).filter(q => q[1].length > 4).sort((p, q) => avgE(q[1]) - avgE(p[1]));
  if (z.length > 1 && avgE(z[0][1]) - avgE(z[z.length - 1][1]) >= .3) out.push({ w: 2.1, i: "stat", t: `${z[0][0][0]} bist du am stärksten`, s: `${n1(avgE(z[0][1]))} statt ${n1(avgE(z[z.length - 1][1]))} ${z[z.length - 1][0][0].toLowerCase()}` });
  S.metrics.filter(q => q.area === "me" && q.vals.length > 9).forEach(q => { const v = q.vals.map(x => x.v).sort((a, b) => a - b), md = v[v.length >> 1], hi = [], lo = []; q.vals.forEach(x => rated(x.date, x.date).forEach(l => (x.v >= md ? hi : lo).push(l))); if (hi.length < 5 || lo.length < 5) return; const d = avgE(hi) - avgE(lo); if (Math.abs(d) >= .3) out.push({ w: 2.4 + Math.abs(d), i: "me", t: `${esc(q.name)} macht einen Unterschied`, s: `Ab ${val(q, md)}: effektiv ${n1(avgE(hi))}, darunter ${n1(avgE(lo))}` }); });
  return out.sort((a, b) => b.w - a.w).slice(0, 4);
};

/* ---------- Messwerte ---------- */
const MA = [{ id: "me", name: "Alltag" }, ...A];
/* Name, Einheit, Schritt, besser ist (1 mehr, -1 weniger, 0 egal), täglich */
const TM = {
  me: [["Schlaf", "h", .5, 1, 1], ["Energie", "von 10", 1, 1, 1], ["Körpergewicht", "kg", .1, 0]],
  ath: [["30-m-Sprint", "s", .01, -1], ["Standweitsprung", "cm", 1, 1], ["Sprunghöhe", "cm", 1, 1]],
  kraft: [["Klimmzüge am Stück", "Wdh.", 1, 1], ["Liegestütze am Stück", "Wdh.", 1, 1]],
  abi: [["Klausurpunkte", "Punkte", 1, 1], ["Gelöste Aufgaben", "Aufgaben", 1, 1]],
  tt: [["TTR-Wert", "Punkte", 1, 1], ["Aufschlagquote", "%", 1, 1], ["Gewonnene Spiele", "Spiele", 1, 1]],
  sf: [["Nutzer", "Nutzer", 1, 1], ["Follower", "Follower", 1, 1], ["Umsatz im Monat", "€", 1, 1]]
};
const val = (q, v) => `${kg(v)}${q.unit ? " " + esc(q.unit) : ""}`, sgn = d => (d > 0 ? "+" : d < 0 ? "−" : "±") + kg(Math.abs(d));
const diff = (q, d) => `<span class="${d && d * q.dir > 0 ? "up" : ""}">${sgn(Math.round(d * 100) / 100)}</span>`;
const mTile = q => { const v = q.vals, l = v[v.length - 1], w = v.filter(x => x.date > add(today(), -7)); return tile(`data-a="metOpen" data-id="${q.id}"`, esc(q.name), l ? `${kg(l.v)}<i>${esc(q.unit)}</i>` : "–", !l ? "Ersten Wert eintragen" : q.daily && w.length > 1 ? `Schnitt ${nf(w.reduce((n, x) => n + x.v, 0) / w.length)} in 7 Tagen` : v.length > 1 ? `${diff(q, l.v - v[v.length - 2].v)} zum letzten Mal` : dm(l.date), sl(v.slice(-20).map(x => x.v))); };
const lTile = l => { const d = liftDays(l), q = d[d.length - 1]; return tile(`data-a="liftOpen" data-id="${l.id}"`, esc(l.name), q ? `${nf(Math.round(q.e))}<i>kg</i>` : "–", q ? d.length > 1 ? `<span class="${q.e > d[0].e ? "up" : ""}">${sgn(Math.round(q.e - d[0].e))} kg</span> seit ${dm(d[0].date)}` : "geschätztes Maximum" : "Ersten Satz eintragen", sl(d.slice(-20).map(x => x.e))); };
const sugs = (area, n = 9) => { const has = new Set(S.metrics.map(q => q.name)), l = []; for (let i = 0; i < 3; i++) MA.forEach(a => { if ((!area || a.id === area) && TM[a.id][i] && !has.has(TM[a.id][i][0])) l.push([a.id, i]); }); return `<div class="chips">${l.slice(0, n).map(([a, i]) => `<button data-a="metSug" data-id="${a}" data-i="${i}">${ic(I.plus)}${TM[a][i][0]}</button>`).join("")}<button data-a="metOwn" data-id="${area || "me"}">${ic(I.plus)}Eigener Wert</button></div>`; };
const shMetNew = () => `<h2>Was willst du messen?</h2><div class="f">${area5("metArea", F.area, true)}</div><div class="f">${sugs(F.area)}</div>`;
const shMetPick = () => `<h2>Messwert eintragen</h2><div class="card" style="margin-top:20px">${S.metrics.map(q => { const l = q.vals[q.vals.length - 1]; return `<button class="row tap" data-a="metOpen" data-id="${q.id}"><span class="ico">${ic(I[q.area] || I.me)}</span><span class="t"><b class="b ell">${esc(q.name)}</b><span class="mut sm">${l ? `${val(q, l.v)}, ${l.date === today() ? "heute" : dm(l.date)}` : "Noch kein Wert"}</span></span>${ic(I.right, "chev")}</button>`; }).join("")}${S.lifts.map(l => `<button class="row tap" data-a="liftOpen" data-id="${l.id}"><span class="ico">${ic(I.kraft)}</span><span class="t"><b class="b ell">${esc(l.name)}</b><span class="mut sm">Gewicht und Wiederholungen</span></span>${ic(I.right, "chev")}</button>`).join("")}</div><button class="btn q" data-a="metNew">${ic(I.plus)}Neuer Messwert</button>`;
const shMet = () => {
  const q = S.metrics.find(x => x.id === F.mid); if (!q) return ""; const v = q.vals, n = v.length, g = q.goal, l = v[n - 1];
  const to = g != null && l ? (q.dir < 0 ? l.v <= g : l.v >= g) ? `<span class="up">Ziel erreicht</span>` : `Noch ${kg(Math.round(Math.abs(g - l.v) * 100) / 100)} ${esc(q.unit)} bis zum Ziel` : "";
  return `<div style="display:flex;gap:10px;align-items:center"><h2 style="flex:1;overflow-wrap:anywhere">${esc(q.name)}</h2><button class="mut sm" style="min-height:44px;padding:0 4px" data-a="metEdit">Bearbeiten</button></div>
  ${n ? `<div style="margin-top:8px"><div class="mut sm" id="ml"></div><div class="big" id="mv"></div><div class="sm mut">${to || (n > 1 ? `${diff(q, l.v - v[0].v)} seit ${dm(v[0].date)}` : "")}</div></div>` : ""}${n > 1 ? `<div class="plot" id="mc" style="margin-inline:-20px"></div>` : ""}
  <div class="f"><label for="mn">${q.unit ? "Neuer Wert in " + esc(q.unit) : "Neuer Wert"}</label><div class="st"><button data-a="metStep" data-d="-1" aria-label="weniger">−</button><input id="mn" data-f="v" inputmode="decimal" autocomplete="off" value="${esc(F.v)}" placeholder="0"><button data-a="metStep" data-d="1" aria-label="mehr">+</button></div></div>
  <div class="f"><label for="md">Tag</label><input class="in" id="md" type="date" data-f="date" value="${F.date}" max="${today()}"></div>${F.hint ? `<p class="mut sm" style="margin:16px 4px 0">${F.hint}</p>` : ""}<button class="btn" data-a="metAdd">Eintragen</button>${q === ttrM() ? `<button class="btn q" data-a="ttCalc">TTR-Rechner</button>` : ""}
  ${n ? `<div class="f"><span class="lb">Verlauf</span><div class="card">${v.slice(-(F.all ? 400 : 5)).reverse().map(x => `<div class="row flat"><span class="t num">${val(q, x.v)}</span><span class="mut sm">${dm(x.date)}</span><button class="mut" data-a="metValDel" data-id="${x.id}" aria-label="Wert löschen" style="width:40px;height:44px;display:grid;place-items:center">${ic(I.trash)}</button></div>`).join("")}</div>${n > 5 && !F.all ? `<button class="btn x" data-a="metAll">Alle ${n} anzeigen</button>` : ""}</div>` : ""}`;
};
const shMetEdit = () => `<h2>${F.id ? "Messwert" : "Eigener Messwert"}</h2><div class="f">${area5("metArea", F.area, true)}</div><div class="two f"><div><label class="lb" for="mx">Name</label><input class="in" id="mx" data-f="name" value="${esc(F.name)}" placeholder="Zum Beispiel: 5 km" maxlength="40" autocomplete="off"></div><div><label class="lb" for="mu">Einheit</label><input class="in" id="mu" data-f="unit" value="${esc(F.unit)}" placeholder="min, kg, %" maxlength="12" autocomplete="off"></div></div>
  <div class="f"><span class="lb">Besser ist</span>${seg("metDir", String(F.dir), [["1", "Mehr"], ["-1", "Weniger"], ["0", "Egal"]])}</div><div class="f"><span class="lb">Auf der Startseite danach fragen</span>${seg("metDay", F.daily ? "1" : "0", [["0", "Nein"], ["1", "Jeden Tag"]])}</div>
  <div class="f"><label for="mg">Ziel (freiwillig)</label><input class="in" id="mg" data-f="goal" inputmode="decimal" value="${esc(F.goal)}" autocomplete="off"></div><button class="btn" data-a="metSave">Speichern</button>${F.id ? `<button class="btn x" data-a="metDel">Messwert mit allen Einträgen löschen</button>` : ""}`;
const num = x => { const t = String(x ?? "").trim().replace(/\s/g, ""), n = t && /^-?\d*[.,]?\d+$/.test(t) ? parseFloat(t.replace(",", ".")) : NaN; return Number.isFinite(n) ? Math.round(n * 1000) / 1000 : null; };
const drawMet = () => {
  const q = S.metrics.find(x => x.id === F.mid), el = $("mc"); if (!q || !$("mv")) return; const s = q.vals.slice(-120), n = s.length;
  const show = i => { $("ml").textContent = s[i].date === today() ? "Heute" : dl(s[i].date); $("mv").innerHTML = `${kg(s[i].v)}<i>${esc(q.unit)}</i>`; }; if (!el) return show(n - 1);
  const W = el.clientWidth, H = 168, v = s.map(x => x.v).concat(q.goal ?? []), a = Math.min(...v), b = Math.max(...v), g0 = gap(s[0].date, s[n - 1].date) || 1, y = z => 128 - (b > a ? (z - a) / (b - a) : .5) * 100, P = spread(s.map(x => [22 + gap(s[0].date, x.date) / g0 * (W - 44), y(x.v)]), W - 22), e = P[n - 1], d = curve(P);
  el.innerHTML = `<svg height="${H}" viewBox="0 0 ${W} ${H}"><defs><linearGradient id="mg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${G}" stop-opacity=".2"/><stop offset="1" stop-color="${G}" stop-opacity="0"/></linearGradient></defs>${q.goal != null ? `<path d="M22 ${y(q.goal)}H${W - 22}" stroke="#9B9BA2" stroke-width="1.5" stroke-dasharray="6 4"/><text x="22" y="${y(q.goal) < 30 ? y(q.goal) + 17 : y(q.goal) - 7}">Ziel ${kg(q.goal)}</text>` : ""}<path d="${d}L${e[0]},140L${P[0][0]},140Z" fill="url(#mg1)"/><path d="${d}" fill="none" stroke="${G}" stroke-width="2.2" stroke-linecap="round"/><circle id="mk" cx="${e[0]}" cy="${e[1]}" r="5" fill="${G}" stroke="#131315" stroke-width="2"/><text x="20" y="160">${dm(s[0].date)}</text><text x="${W - 20}" y="160" text-anchor="end">${dm(s[n - 1].date)}</text></svg>`;
  const at = i => { $("mk").setAttribute("cx", P[i][0]); $("mk").setAttribute("cy", P[i][1]); show(i); }, mv = z => { const x = z.clientX - el.getBoundingClientRect().left; let i = 0; P.forEach((p, j) => { if (Math.abs(p[0] - x) < Math.abs(P[i][0] - x)) i = j; }); at(i); };
  el.onpointerdown = mv; el.onpointermove = z => { if (z.pointerType === "mouse" || z.buttons) mv(z); }; el.onpointerup = el.onpointerleave = el.onpointercancel = () => at(n - 1); show(n - 1);
};
const XM = {
  stv: d => { const q = "ozem"; dir = Math.sign(q.indexOf(d.v) - q.indexOf(stv)); stv = d.v; scrollTo(0, 0); render(true); },
  plan: () => { F = newF({ date: day >= today() ? day : today() }); openSheet(shEdit); }, logNew: () => { F = newF({ mode: "log", date: day <= today() ? day : today() }); openSheet(shEdit); },
  metPick: () => { if (!S.metrics.length && !S.lifts.length) return XM.metNew({}); F = {}; openSheet(shMetPick); },
  metNew: d => { F = { area: d.id || "me" }; openSheet(shMetNew); }, metArea: d => { F.area = d.id; reSheet(); },
  metSug: d => { const [name, unit, st, dr, daily] = TM[d.id][+d.i], id = uid(); act(null, () => S.metrics.push({ id, area: d.id, name, unit, step: st, dir: dr, daily: !!daily, goal: null, vals: [] })); XM.metOpen({ id }); },
  metOwn: d => { F = { area: d.id || "me", name: "", unit: "", dir: 1, daily: false, goal: "" }; openSheet(shMetEdit); },
  metOpen: d => { const q = S.metrics.find(x => x.id === d.id), l = q.vals[q.vals.length - 1]; F = { mid: q.id, v: l ? kg(l.v).replace(/\./g, "") : "", date: today() }; openSheet(shMet); },
  metStep: d => { const q = S.metrics.find(x => x.id === F.mid), v = (num(F.v) ?? 0) + d.d * (q.step || 1); F.v = kg(Math.max(0, Math.round(v * 100) / 100)).replace(/\./g, ""); $("mn").value = F.v; },
  metAdd: () => {
    const id = F.mid, dt = F.date, q0 = S.metrics.find(x => x.id === id), v = num(q0.step >= 1 && /^\s*\d{1,3}(\.\d{3})+\s*$/.test(F.v) ? F.v.replace(/\./g, "") : F.v); if (v == null) return toast("Trag noch eine Zahl ein."); if (!dt) return toast("Wähle noch einen Tag."); if (dt > today()) return toast("Dieser Tag liegt noch vor dir."); if (q0 === ttrM() && !(v >= 100 && v <= 4000)) return toast("Das sieht nicht nach einem TTR aus, zum Beispiel 1450."); hap(); F.hint = ""; document.activeElement?.blur?.();
    const q = S.metrics.find(x => x.id === id), o = q.vals.filter(x => x.date !== dt).map(x => x.v), rec = q.dir && o.length > 2 && (q.dir > 0 ? v > Math.max(...o) : v < Math.min(...o)), had = o.length !== q.vals.length;
    act(rec ? "Neuer Bestwert" : had ? "Wert für diesen Tag ersetzt" : "Eingetragen", () => { const q = S.metrics.find(x => x.id === id); if (q === ttrM()) { const l = q.vals.filter(x => x.date === dt).pop(); if (!l) ttPut({ id: uid(), date: dt, v }); else if (l.g) l.off = (l.off || 0) + v - l.v; else { l.v = v; delete l.r; } return ttFlow(); } q.vals = q.vals.filter(x => x.date !== dt).concat({ id: uid(), date: dt, v }).sort((a, b) => a.date < b.date ? -1 : 1); });
  },
  metAll: () => { F.all = true; reSheet(); }, metValDel: d => { const id = F.mid; act("Wert gelöscht", () => { const q = S.metrics.find(x => x.id === id); q.vals = q.vals.filter(x => x.id !== d.id); if (q === ttrM()) ttFlow(); }); },
  metEdit: () => { const q = S.metrics.find(x => x.id === F.mid); F = { id: q.id, area: q.area, name: q.name, unit: q.unit, dir: q.dir, daily: q.daily, goal: q.goal == null ? "" : kg(q.goal).replace(/\./g, "") }; openSheet(shMetEdit); },
  metDir: d => { F.dir = +d.v; reSheet(); }, metDay: d => { F.daily = d.v === "1"; reSheet(); },
  metSave: () => { const name = F.name.trim(), g = num(F.goal), { id, area, dir: dr, daily } = F, unit = F.unit.trim(), nid = id || uid(); if (!name) return toast("Gib dem Messwert noch einen Namen."); if (F.goal.trim() && g == null) return toast("Das Ziel muss eine Zahl sein."); act(id ? "Gespeichert" : null, () => { const x = { area, name, unit, dir: dr, daily, goal: g }; if (id) Object.assign(S.metrics.find(q => q.id === id), x); else S.metrics.push({ id: nid, step: 1, vals: [], ...x }); }); XM.metOpen({ id: nid }); },
  metDel: () => { const id = F.id; closeSheet(); act("Messwert gelöscht", () => { S.metrics = S.metrics.filter(x => x.id !== id); }); }
};
/* ---------- Regeneration ---------- */
/* Zählt nicht zur Trainingszeit. Schlaf liegt im Messwert "Schlaf" (Stunden), alles andere in S.reg {id,k,name?,min,date} */
const RK = [["dehn", "Dehnen", [5, 10, 15, 20, 30, 45]], ["sauna", "Sauna", [10, 15, 20, 30, 45, 60]], ["roll", "Faszienrolle", [5, 10, 15, 20, 25, 30]], ["kalt", "Eisbad", [1, 2, 3, 5, 8, 10]], ["me", "Massage", [10, 20, 30, 45, 60, 90]], ["walk", "Spaziergang", [15, 20, 30, 45, 60, 90]], ["atem", "Atmen, Meditation", [3, 5, 10, 15, 20, 30]], ["star", "Anderes", [5, 10, 15, 20, 30, 60]]];
const SN = [300, 360, 390, 420, 450, 480, 510, 540, 600];
const rgK = k => RK.find(x => x[0] === k) || RK[7], rgN = x => x.name || rgK(x.k)[1];
const isSl = q => /schlaf/i.test(q.name) && /^(h|std\.?|stunden?)$/i.test(q.unit.trim()), slM = () => S.metrics.find(isSl);
const slV = () => slM()?.vals || [], slL = () => { const v = slV(); return v[v.length - 1]; };
const slAvg = (a, b) => { const v = slV().filter(x => x.date >= a && x.date <= b); return v.length ? v.reduce((n, x) => n + x.v, 0) / v.length * 60 : 0; };
const rgWeek = () => { const m = mon(today()); return S.reg.filter(x => x.date >= m); };
const rgSub = () => { const l = slL(), t = today(), n = rgWeek().length, a = []; if (l && l.date >= add(t, -1)) a.push(`${hm(l.v * 60)} Schlaf`); if (n) a.push(`${n}× diese Woche`); return a.join(" · ") || "Schlaf, Dehnen, Sauna und mehr"; };
const rgDay = d => d === today() ? "Heute" : dk(d);
const shRegPick = () => `<h2>Regeneration</h2><div class="rp">${[["schlaf", "Schlaf"], ...RK].map(([k, n]) => `<button data-a="${k === "schlaf" ? "slNew" : "rgNew"}" data-k="${k}"><span class="ico">${ic(I[k])}</span>${n}</button>`).join("")}</div>`;
const mins = (a, l, on) => `<div class="mg">${l.map(m => `<button data-a="${a}" data-m="${m}" ${m === on ? 'class="on"' : ""}>${hs2(m)}</button>`).join("")}</div>`;
const hs2 = m => m < 60 ? `${m}<small>min</small>` : m % 60 ? `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}<small>h</small>` : `${m / 60}<small>h</small>`;
const rgMore = (d, save) => `<div class="f"><span class="lb">Dauer</span><div class="st"><button type="button" data-a="rgStep" data-d="${-d}" aria-label="weniger">−</button><output id="rgo">${hm(F.min)}</output><button type="button" data-a="rgStep" data-d="${d}" aria-label="mehr">+</button></div></div><div class="f"><label for="rd">Tag</label><input class="in" id="rd" type="date" data-f="date" value="${F.date}" max="${today()}"></div><button class="btn" data-a="${save}">${F.id ? "Speichern" : "Eintragen"}</button>`;
const shReg = () => { const [, n, l] = rgK(F.k); return `<h2>${F.k === "star" && !F.id ? "Was hast du gemacht?" : esc(F.id ? rgN(F) : n)}</h2>${F.k === "star" ? `<div class="f"><input class="in" id="rn" data-f="name" value="${esc(F.name)}" placeholder="Zum Beispiel: Yoga" maxlength="30" autocomplete="off" aria-label="Name"></div>` : ""}
  ${F.more || F.id ? rgMore(F.k === "kalt" ? 1 : 5, "rgSave") : `<p class="mut sm" style="margin-top:4px">Wie lange? Ein Tipp trägt es für heute ein.</p>${mins("rgAdd", l)}`}${moreB("Andere Dauer oder anderer Tag")}${F.id ? `<button class="btn x" data-a="rgDel">Löschen</button>` : ""}`; };
const shSl = () => { const v = slV().find(x => x.date === F.date); return `<h2>Wie lange hast du geschlafen?</h2><p class="mut sm" style="margin-top:4px">${F.more ? "Der Tag ist der, an dem du aufgewacht bist." : v ? `Für heute eingetragen: ${hm(v.v * 60)}. Ein Tipp ändert es.` : "Letzte Nacht. Ein Tipp trägt es ein."}</p>${F.more ? rgMore(15, "slSave") : mins("slAdd", SN, v ? Math.round(v.v * 60) : 0)}${moreB("Genauer oder andere Nacht")}`; };
const shSlGoal = () => `<h2>Schlafziel</h2><p class="mut sm" style="margin-top:4px">Die gestrichelte Linie im Diagramm.</p>${mins("slGoal", [420, 450, 480, 510, 540, 600], slM()?.goal ? Math.round(slM().goal * 60) : 0)}${slM()?.goal ? `<button class="btn x" data-a="slGoal" data-m="0">Kein Ziel</button>` : ""}`;
const vReg = () => {
  const t = today(), m = mon(t), w = WD.map((_, i) => add(m, i)), has = slV().length, g = {}; ["dehn", "sauna"].forEach(k => g[rgK(k)[1]] = { k, d: {} });
  S.reg.filter(x => x.date >= add(m, -21)).forEach(x => { const q = g[rgN(x)] ||= { k: x.k, name: x.name, d: {} }; if (x.date >= m) q.d[x.date] = (q.d[x.date] || 0) + x.min; });
  const l = S.reg.slice().sort((a, b) => a.date < b.date ? 1 : a.date > b.date ? -1 : 0), sd = new Set(slV().map(x => x.date)), line = (k, n, attr, on, r) => `<button class="row tap rw" ${attr}><span class="ico">${ic(I[k])}</span><span class="t"><b class="b ell">${esc(n)}</b><span class="wd">${w.map((d, i) => `<i class="${on(d) ? "on" : d > t ? "fu" : ""} ${d === t ? "td" : ""}" aria-label="${WD[i]}${on(d) ? " erledigt" : ""}"></i>`).join("")}</span></span><span class="r">${r}</span></button>`;
  const a7 = slAvg(add(t, -6), t);
  return `<main><button class="back" data-a="pop">${ic(I.left)}Zurück</button><div class="head"><h1>Regeneration</h1></div>
  ${quick([["slNew", "schlaf", "Schlaf"], ["rgNew", "dehn", "Dehnen", 'data-k="dehn"'], ["rgNew", "sauna", "Sauna", 'data-k="sauna"'], ["rgPick", "plus", "Mehr"]])}
  <section><div class="sh"><h2>Schlaf</h2>${has ? `<button data-a="slGoalO">${slM().goal ? "Ziel " + hm(slM().goal * 60) : "Ziel setzen"}</button>` : ""}</div>${has ? `<div class="mut sm" id="rl"></div><div class="big" id="rv"></div><div class="mut sm">${a7 ? `Im Schnitt ${hm(a7)} in den letzten 7 Tagen` : "In den letzten 7 Tagen nichts eingetragen"}</div><div class="cols" id="rs"></div>` : `<div class="card"><div class="empty"><b>Noch kein Schlaf</b>Tippe oben auf „Schlaf“ und wähl, wie lange du geschlafen hast.</div></div>`}</section>
  <section><div class="sh"><h2>Diese Woche</h2><span class="mut sm">Mo bis So</span></div><div class="card">${line("schlaf", "Schlaf", 'data-a="slNew"', d => sd.has(d), has && slAvg(m, t) ? `${hm(slAvg(m, t))}<small>im Schnitt</small>` : "–")}${Object.entries(g).map(([n, q]) => { const c = Object.keys(q.d).length; return line(q.k, n, `data-a="rgNew" data-k="${q.k}" data-n="${esc(q.name || "")}"`, d => q.d[d], c ? `${c}×<small>${hm(Object.values(q.d).reduce((a, b) => a + b, 0))}</small>` : "–"); }).join("")}</div></section>
  ${l.length ? `<section><div class="sh"><h2>Zeit für Regeneration</h2><span class="mut sm">ohne Schlaf</span></div><div class="mut sm" id="rcl"></div><div class="big" id="rcv"></div><div class="cols" id="rc"></div></section>
  <section><div class="sh"><h2>Zuletzt</h2></div><div class="card">${l.slice(0, 6).map(x => `<button class="row tap" data-a="rgEdit" data-id="${x.id}"><span class="ico">${ic(I[x.k])}</span><span class="t"><b class="b ell">${esc(rgN(x))}</b><span class="mut sm">${rgDay(x.date)}</span></span><span class="r">${hm(x.min)}</span></button>`).join("")}</div></section>` : ""}
  <p class="mut sm" style="margin:22px 4px 0">Regeneration zählt nicht zu deiner Trainingszeit auf „Heute“.</p></main>`;
};
const drawReg = () => {
  const t = today(), q = slM();
  if (q) { const b = Array.from({ length: 14 }, (_, i) => { const d = add(t, i - 13); return { a: d, b: d, l: i % 2 ? WD[wd(d)] : "", t: d === t ? "Letzte Nacht" : "Nacht auf " + dk(d) }; }), m = new Map(q.vals.map(x => [x.date, x.v * 60])), v = b.map(x => m.get(x.a) || 0);
    if (sel.rs == null) { let i = 13; while (i > 0 && !v[i]) i--; sel.rs = v[i] ? i : 13; }
    cols($("rs"), { b, vals: v, min: 540, goal: q.goal ? q.goal * 60 : 0, k: "rs", onSel: (x, _, n) => { $("rl").textContent = x.t; $("rv").innerHTML = n ? big(n) : "–"; } }); }
  if ($("rc")) { const b = buckets("12"); cols($("rc"), { b, vals: b.map(x => S.reg.reduce((n, y) => n + (y.date >= x.a && y.date <= x.b ? y.min : 0), 0)), k: "rc", onSel: (x, _, n) => { $("rcl").textContent = x.a === mon(t) ? "Diese Woche" : x.t; $("rcv").innerHTML = big(n); } }); }
};
const slPut = (date, min) => { closeSheet(); sel.rs = null; act(`${hm(min)} Schlaf eingetragen`, () => { let q = slM(); if (!q) { const [name, unit, st, dr, daily] = TM.me[0]; S.metrics.push(q = { id: uid(), area: "me", name, unit, step: st, dir: dr, daily: !!daily, goal: null, vals: [] }); } q.vals = q.vals.filter(x => x.date !== date).concat({ id: uid(), date, v: Math.round(min / 60 * 100) / 100 }).sort((a, b) => a.date < b.date ? -1 : 1); }); };
const rgPut = min => { const { k, id, date } = F, name = k === "star" ? (F.name || "").trim() : ""; if (k === "star" && !name) return toast("Schreib noch kurz, was du gemacht hast."); closeSheet(); sel.rc = null; const x = { k, min, date, ...(name ? { name } : {}) }; act(id ? "Gespeichert" : `${hm(min)} ${rgN(x)} eingetragen`, () => { if (id) Object.assign(S.reg.find(y => y.id === id), x); else S.reg.push({ id: uid(), ...x }); }); };
const dOk = () => !F.date ? toast("Wähle noch einen Tag.") : F.date > today() ? toast("Dieser Tag liegt noch vor dir.") : true;
const XR = {
  regOpen: () => X.area({ id: "reg" }), rgPick: () => { F = {}; openSheet(shRegPick); },
  rgNew: d => { F = { k: d.k, name: d.n || "", min: rgK(d.k)[2][1], date: today() }; openSheet(shReg); },
  rgEdit: d => { F = { name: "", ...S.reg.find(x => x.id === d.id) }; openSheet(shReg); },
  rgAdd: d => { hap(); rgPut(+d.m); }, rgSave: () => { if (dOk() === true) { hap(); rgPut(F.min); } },
  rgDel: () => { const id = F.id; closeSheet(); act("Gelöscht", () => { S.reg = S.reg.filter(x => x.id !== id); }); },
  rgStep: d => { const s = Math.abs(+d.d); F.min = Math.min(960, Math.max(s, (d.d > 0 ? Math.floor(F.min / s) : Math.ceil(F.min / s)) * s + +d.d)); $("rgo").textContent = hm(F.min); },
  slNew: () => { const l = slL(); F = { min: l ? Math.round(l.v * 60) : 480, date: today() }; openSheet(shSl); },
  slAdd: d => { hap(); slPut(today(), +d.m); }, slSave: () => { if (dOk() === true) { hap(); slPut(F.date, F.min); } },
  slGoalO: () => { F = {}; openSheet(shSlGoal); }, slGoal: d => { closeSheet(); act("Gespeichert", () => { slM().goal = +d.m ? +d.m / 60 : null; }); }
};
/* ---------- Tischtennis ---------- */
/* Regeln: Beschreibung der andro-Rangliste, Stand 14.08.2025. Gerundet wird erst über alle Einzel einer Veranstaltung */
const TQ = ["Aufschlag", "Rückschlag", "Vorhand", "Rückhand", "Block", "Konter", "Schupf", "Beinarbeit", "Taktik", "Nerven"];
const AG = [["u16", "Unter 16"], ["u21", "Unter 21"], ["ab", "Ab 21"]];
const ttrM = () => S.metrics.find(q => q.area === "tt" && /ttr/i.test(q.name)), ttrL = () => { const q = ttrM(); return q && q.vals.length ? q.vals[q.vals.length - 1].v : null; };
const ttrMake = () => { let q = ttrM(); if (!q) { const [name, unit, st, dr] = TM.tt[0]; S.metrics.push(q = { id: uid(), area: "tt", name, unit, step: st, dir: dr, daily: false, goal: null, vals: [] }); } return q; };
const ttK = () => 16 + ({ u21: 4, u16: 8 }[S.tt.age] || 0) + (S.tt.few ? 4 : 0) + (S.tt.pause ? 4 : 0);
const chance = (a, b) => 1 / (1 + 10 ** ((b - a) / 150));
const tv = x => { const n = parseInt(String(x ?? "").replace(/\D/g, ""), 10); return n >= 100 && n <= 4000 ? n : null; };
const pt = d => sgn(Math.round(d * 10) / 10);
const ttC = () => {
  const own = S.tt.age ? tv(S.tt.own) : null, L = S.tt.draft.map(g => { const t = tv(g.t); if (!own || !t) return null; const p = chance(own, t); return { t, p, w: g.w, d: g.w == null ? 0 : ttK() * (g.w - p) }; }), f = L.filter(x => x && x.w != null), raw = f.reduce((n, x) => n + x.d, 0);
  return { own, L, f, won: f.filter(x => x.w).length, diff: Math.round(raw) };
};
const ttTop = c => `<div class="mut sm">${c.f.length ? `Neuer TTR nach ${c.f.length} ${c.f.length === 1 ? "Spiel" : "Spielen"}` : "Dein TTR"}</div><div class="big">${c.own ? nf(c.own + c.diff) : "–"}</div><div class="sm mut">${c.f.length ? `<span class="${c.diff > 0 ? "up" : ""}">${sgn(c.diff)}</span> bei ${c.won}:${c.f.length - c.won}` : c.own ? "Trag deine Gegner ein" : S.tt.age ? "Trag zuerst deinen TTR ein" : "Wähl zuerst dein Alter"}</div>`;
const ttRow = x => !x ? "" : `Chance ${Math.round(x.p * 100)} % · ${x.w == null ? `Sieg ${pt(ttK() * (1 - x.p))} · Niederlage ${pt(-ttK() * x.p)}` : `${pt(x.d)} Punkte`}`;
const ttOut = () => { const c = ttC(); if (!$("tr")) return; $("tr").innerHTML = ttTop(c); c.L.forEach((x, i) => { if ($("o" + i)) $("o" + i).textContent = ttRow(x); }); };
const shCalc = () => {
  const t = S.tt, c = ttC(), cfg = F.cfg || !t.age;
  return `<h2>TTR-Rechner</h2><div id="tr" style="margin-top:14px" aria-live="polite">${ttTop(c)}</div>
  ${cfg ? `<div class="f"><span class="lb">Dein Alter</span>${seg("ttAge", t.age, AG)}</div>${t.age ? `<div class="f"><span class="lb">Trifft das auf dich zu?</span><div class="chips"><button data-a="ttFlag" data-v="few" aria-pressed="${!!t.few}">Weniger als 30 Einzel insgesamt</button><button data-a="ttFlag" data-v="pause" aria-pressed="${!!t.pause}">Über ein Jahr nicht gespielt</button></div></div>` : ""}` : ""}
  <div class="f"><label for="to">Dein TTR vor dem Spieltag</label><input class="in" id="to" data-o="own" inputmode="numeric" autocomplete="off" maxlength="5" value="${esc(t.own)}" placeholder="Zum Beispiel: 1450"></div>
  <div class="f"><span class="lb">Gegner</span><div class="card">${t.draft.map((g, i) => `<div class="tg"><div><input class="in" data-o="${i}" inputmode="numeric" autocomplete="off" maxlength="5" value="${esc(g.t)}" placeholder="TTR" aria-label="TTR von Gegner ${i + 1}"><button data-a="ttWin" data-i="${i}" data-v="1" aria-pressed="${g.w === 1}">Sieg</button><button data-a="ttWin" data-i="${i}" data-v="0" aria-pressed="${g.w === 0}">Verloren</button><button class="mut" data-a="ttDel" data-i="${i}" aria-label="Spiel ${i + 1} entfernen">${ic(I.trash)}</button></div><p class="mut sm num" id="o${i}">${ttRow(c.L[i])}</p></div>`).join("")}<button class="row addr" data-a="ttAdd"><span class="ico">${ic(I.plus)}</span><span class="t"><b>Weiteres Spiel</b></span></button></div></div>
  <div class="f"><label for="td">Tag</label><input class="in" id="td" type="date" data-f="date" value="${F.date}" max="${today()}"></div>
  <button class="btn" data-a="ttSave">Speichern und einrechnen</button>
  ${cfg ? "" : `<button class="btn x" data-a="ttCfg">${AG.find(a => a[0] === t.age)[1]}, Konstante ${ttK()} ändern</button>`}
  <p class="mut xs" style="margin:10px 4px 0">Gerechnet wie in der andro-Rangliste, Stand August 2025. Alle Spiele eines Spieltags zählen zusammen. Quartalsbonus und Nachmeldungen sind nicht dabei, es gilt der Wert bei myTischtennis.</p>`;
};
const gRes = g => { const w = g.list.filter(x => x.w).length; return `${w}:${g.list.length - w}`; };
const gOwn = d => { const v = ttrM()?.vals || [], w = v.filter(x => x.date <= d); return w.length ? w[w.length - 1].v : v.length ? v[0].v : null; };
const gPt = (g, x) => g.own && g.k && x.t ? g.k * (x.w - chance(g.own, x.t)) : null, gSum = g => Math.round(g.list.reduce((n, x) => n + (gPt(g, x) ?? 0), 0)), gHas = g => g.list.some(x => gPt(g, x) != null);
/* Der TTR-Verlauf rechnet sich aus der Reihenfolge: feste Werte bleiben, Spieltage (g) und Punkte (r) bauen auf dem Wert davor auf. off: von Hand korrigierter Spieltag */
const ttFlow = () => { const q = ttrM(); if (!q) return; q.vals = q.vals.filter(x => !x.g || S.games.some(g => g.id === x.g)); q.vals.forEach((x, i) => { const p = i ? q.vals[i - 1].v : null; if (p == null) return; if (x.g) { const g = S.games.find(y => y.id === x.g); g.own = p; g.diff = gSum(g); x.v = p + g.diff + (x.off || 0); } else if (x.r) x.v = p + x.r; }); };
const ttPut = x => { const q = ttrM(); q.vals = q.vals.concat(x).map((y, i) => [y, i]).sort((a, b) => a[0].date < b[0].date ? -1 : a[0].date > b[0].date ? 1 : a[1] - b[1]).map(y => y[0]); };
/* Spiele eines Tages eintragen und sofort in den TTR einrechnen */
const ttPlay = (date, list, own) => {
  const q = ttrMake(); let g = S.games.find(x => x.date === date); const old = g && !q.vals.some(x => x.g === g.id) ? g.diff : 0;
  if (own && !(g && q.vals.some(x => x.g === g.id)) && gOwn(date) !== own) ttPut({ id: uid(), date, v: own });
  if (!g) S.games.push(g = { id: uid(), date, own: null, k: null, diff: 0, list: [] }); if (!g.own) g.own = gOwn(date); if (!g.k && S.tt.age) g.k = ttK(); g.list.push(...list); g.diff = gSum(g);
  if (gHas(g) && q.vals.some(x => x.date <= date) && !q.vals.some(x => x.g === g.id)) ttPut({ id: uid(), date, v: 0, g: g.id, ...(old && q.vals.some(x => x.date === date) ? { off: -old } : {}) });
  ttFlow(); return g;
};
/* Gleiche Tage im Diagramm nebeneinander statt übereinander */
const spread = (P, R) => { const n = P.length, m = Math.min(18, (R - P[0][0]) / Math.max(1, n - 1)); for (let i = 1; i < n; i++) if (P[i][0] < P[i - 1][0] + .5) P[i][0] = P[i - 1][0] + m; else if (P[i][0] <= P[i - 1][0]) P[i][0] = P[i - 1][0] + .5; if (P[n - 1][0] > R) { P[n - 1][0] = R; for (let i = n - 2; i > 0; i--) if (P[i][0] > P[i + 1][0] - .5) P[i][0] = P[i + 1][0] - m; } return P; };
const shGame = () => { const g = S.games.find(x => x.id === F.gid); if (!g) return ""; return `<h2>${gRes(g)}</h2><p class="mut sm">${dl(g.date)}</p><div class="card" style="margin-top:18px">${g.list.map((x, i) => { const p = gPt(g, x); return `<div class="row flat"><span class="t num"><b class="b">${x.w ? "Gewonnen" : "Verloren"}</b>${x.t ? `<span class="mut sm">Gegen ${nf(x.t)}${g.own ? `, Chance ${Math.round(chance(g.own, x.t) * 100)} %` : ""}</span>` : ""}</span>${p == null ? "" : `<span class="r num ${x.w ? "up" : ""}">${pt(p)}</span>`}<button class="mut" data-a="gmDel" data-i="${i}" aria-label="Spiel ${i + 1} löschen" style="width:40px;height:44px;display:grid;place-items:center">${ic(I.trash)}</button></div>`; }).join("")}</div>${gHas(g) ? `<p class="mut sm" style="margin:14px 4px 0">TTR ${nf(g.own)} → ${nf(g.own + g.diff)} (${sgn(g.diff)})</p>` : ""}<button class="btn" data-a="close">Fertig</button><button class="btn x" data-a="gameDel">Spieltag löschen</button>`; };
/* Ein Tipp pro Spiel. Mit dem TTR des Gegners ändern sich die Punkte sofort */
const gmD = w => { const t = tv(F.t), own = gOwn(F.date); if (!t || !own || !S.tt.age) return null; const g = S.games.find(x => x.date === F.date), h = { own: g?.own || own, k: g?.k || ttK(), list: [...(g ? g.list : []), { t, w }] }; return gSum(h) - (g ? gSum({ ...h, list: g.list }) : 0); };
const gmD0 = (t, w, date) => { const o = F; F = { t: String(t || ""), date }; const d = t ? gmD(w) : 0; F = o; return d; };
/* Nach dem Eintragen zur Kurve, sie wächst sichtbar weiter */
const ttGo = v => { ttSel = null; ttFrom = v; ttAn = true; if (tab === "tt") scrollTo({ top: 0, behavior: "smooth" }); };
const gmTxt = w => { const d = gmD(w); return (w ? "Gewonnen" : "Verloren") + (d == null ? "" : `<small>${sgn(d)} ${Math.abs(d) === 1 ? "Punkt" : "Punkte"}</small>`); };
const gmOut = () => { if ($("g1")) { $("g1").innerHTML = gmTxt(1); $("g0").innerHTML = gmTxt(0); } };
const shGm = () => {
  const g = S.games.find(x => x.date === F.date), v = ttrL();
  return `<h2>Spiel eintragen</h2><p class="mut sm">${g ? `${F.date === today() ? "Heute" : dl(F.date)} steht es <b class="b" style="color:var(--ink)">${gRes(g)}</b>${gHas(g) ? ` · <span class="${g.diff > 0 ? "up" : ""}">${sgn(g.diff)} Punkte</span>` : ""}` : v ? `Dein TTR: <b class="b" style="color:var(--ink)">${nf(v)}</b>` : "Trag zuerst deinen TTR ein, dann rechnet Rise die Punkte aus."}</p>
  ${v ? "" : `<button class="btn q" data-a="ttrNew">Meinen TTR eintragen</button>`}
  <div class="f"><label for="gt">TTR vom Gegner</label><input class="in bigin" id="gt" data-f="t" inputmode="numeric" autocomplete="off" maxlength="5" value="${esc(F.t)}" placeholder="1650"></div>
  ${!S.tt.age && v ? `<div class="f"><span class="lb">Dein Alter, nur beim ersten Mal</span>${seg("gmAge", "", AG)}</div>` : ""}
  ${F.more ? `<div class="f"><label for="gd">Tag</label><input class="in" id="gd" type="date" data-f="date" value="${F.date}" max="${today()}"></div>` : ""}
  <div class="gw"><button id="g0" data-a="gmAdd" data-v="0">${gmTxt(0)}</button><button class="w" id="g1" data-a="gmAdd" data-v="1">${gmTxt(1)}</button></div>
  <p class="mut sm" style="margin:12px 4px 0;text-align:center">Die Punkte kommen sofort in deinen TTR. Ohne Gegner-TTR zählt nur das Ergebnis.</p>
  ${F.more ? "" : `<button class="btn x" data-a="more">Anderer Tag</button>`}<button class="btn x" style="margin-top:0" data-a="ttCalc">Mehrere Spiele auf einmal</button>`;
};
/* Punkte dazu oder weg, ohne selbst zu rechnen */
const ptN = () => { const n = parseInt(String(F.p).replace(/\D/g, ""), 10); return n > 0 && n < 1000 ? n : null; };
const ptOut = () => { const n = ptN(), o = ttrL(); if ($("pa")) { $("pa").textContent = n ? `+${n} → ${nf(o + n)}` : "Dazu"; $("pm").textContent = n ? `−${n} → ${nf(o - n)}` : "Abziehen"; } };
const shPt = () => `<h2>TTR-Punkte</h2><div class="mut sm" style="margin-top:12px">Jetzt</div><div class="big">${nf(ttrL())}</div>
  <div class="f"><label for="pp">Wie viele Punkte?</label><input class="in bigin" id="pp" data-f="p" inputmode="numeric" autocomplete="off" maxlength="3" value="${esc(F.p)}" placeholder="12"></div>
  <div class="gw"><button id="pm" data-a="ptAdd" data-v="-1">Abziehen</button><button class="w" id="pa" data-a="ptAdd" data-v="1">Dazu</button></div>
  <button class="btn x" data-a="ttrNew">Ganzen Stand oder anderen Tag eintippen</button>`;
const ttGames = () => {
  const g = S.games.slice().sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : 0), all = g.flatMap(x => x.list), w = all.filter(x => x.w).length, l = all.slice(-20), d = g.slice().reverse();
  return `<section><div class="sh"><h2>Spiele</h2></div>${all.length ? `<div class="big">${w}<i>gewonnen</i></div><div class="sm mut">von ${all.length} ${all.length === 1 ? "Spiel" : "Spielen"} · ${Math.round(w / all.length * 100)} %</div><div class="form" role="img" aria-label="Die letzten ${l.length} Spiele: ${l.filter(x => x.w).length} gewonnen">${Array.from({ length: Math.max(0, 10 - l.length) }, () => `<i class="no"></i>`).join("")}${l.map(x => `<i class="${x.w ? "on" : ""}"></i>`).join("")}</div><div class="card" style="margin-top:16px">${d.slice(0, ttAll ? 400 : 3).map(x => `<button class="row flat tap" data-a="gameOpen" data-id="${x.id}"><span class="t"><b class="b num">${gRes(x)}</b><span class="mut sm">${x.date === today() ? "Heute" : dk(x.date)}</span></span>${gHas(x) ? `<span class="r num ${x.diff > 0 ? "up" : ""}">${sgn(x.diff)}</span>` : ""}${ic(I.right, "chev")}</button>`).join("")}</div>` : `<div class="card"><div class="empty"><b>Noch kein Spiel</b>Tippe oben auf „Spiel“ und wähl Gewonnen oder Verloren.</div></div>`}</section>`;
};
/* Notizen: was klappte, was geübt werden soll */
const nChips = (k, l) => `<div class="chips">${[...TQ, ...l.filter(x => !TQ.includes(x))].map(x => `<button data-a="noteT" data-k="${k}" data-v="${esc(x)}" aria-pressed="${l.includes(x)}">${esc(x)}</button>`).join("")}</div>`;
const shNote = () => `<h2>Wie lief es?</h2><p class="mut sm">${F.date === today() ? "Heute" : dl(F.date)}</p>
  <div class="f"><span class="lb">Was hat gut geklappt?</span>${nChips("good", F.good)}${F.more || F.id ? `<input class="in" data-f="gx" value="${esc(F.gx)}" placeholder="Etwas anderes" aria-label="Was noch gut geklappt hat" maxlength="80" autocomplete="off" style="margin-top:10px">` : ""}</div>
  <div class="f"><span class="lb">Was willst du üben?</span>${nChips("work", F.work)}${F.more || F.id ? `<input class="in" data-f="wx" value="${esc(F.wx)}" placeholder="Zum Beispiel: kurzer Aufschlag in die Vorhand" aria-label="Was du noch üben willst" maxlength="80" autocomplete="off" style="margin-top:10px">` : ""}</div>
  ${F.more || F.id ? `<div class="f"><label for="nm">Sonst noch etwas?</label><textarea class="in" id="nm" data-f="memo" rows="3" maxlength="2000" placeholder="Gegner, Material, Gefühl">${esc(F.memo)}</textarea></div>${F.l ? "" : `<div class="f"><label for="nd">Tag</label><input class="in" id="nd" type="date" data-f="date" value="${F.date}" max="${today()}"></div>`}` : ""}
  <button class="btn" data-a="noteSave">Speichern</button>${moreB("Eigenes dazuschreiben")}${F.id ? `<button class="btn x" data-a="noteDel">Notiz löschen</button>` : ""}`;
const nTxt = n => [n.good.length ? `<span class="up">Gut</span> ${esc(n.good.join(", "))}` : "", n.work.length ? `<span style="color:var(--ink)">Üben</span> ${esc(n.work.join(", "))}` : "", n.memo ? esc(n.memo.length > 90 ? n.memo.slice(0, 88) + "…" : n.memo) : ""].filter(Boolean).map(x => `<span class="mut sm">${x}</span>`).join("");
const noteRow = l => { const n = S.sess.find(x => x.l === l.id); return `<div class="card" style="margin-top:22px"><button class="row tap" data-a="noteNew" data-id="${l.id}"><span class="ico">${ic(I.edit || I.plus)}</span><span class="t"><b class="b">${n ? "Notiz" : "Was lief gut, was willst du üben?"}</b>${n ? nTxt(n) : ""}</span>${ic(I.right, "chev")}</button></div>`; };
let ttFrom = null, ttAll = false, ttR = "A", ttSel = null, ttAn = false;
/* Werte im gewählten Zeitraum, mindestens die letzten zwei */
const ttV = () => { const v = ttrM()?.vals || [], n = { M: 92, J: 365 }[ttR]; if (!n) return v; const w = v.filter(x => x.date >= add(today(), -n)); return w.length > 1 ? w : v.slice(-2); };
const ttCard = () => {
  const q = ttrM(), v = q ? q.vals : [], l = v[v.length - 1];
  return `<section><div class="sh"><h2>TTR</h2>${l ? `<button data-a="${q.goal ? "metOpen" : "ttGoal"}" data-id="${q.id}">${q.goal ? "Alle Werte" : "Ziel setzen"}</button>` : ""}</div>${l ? `<div><div class="mut sm" id="tl"></div><div class="big" id="tv"></div><div class="sm mut" id="tu"></div><div class="cols" id="tp2"></div>${gap(v[0].date, today()) > 92 && v.length > 2 ? seg("ttRng", ttR, [["M", "3 Monate"], ["J", "1 Jahr"], ["A", "Alles"]], "rng") : ""}</div>` : `<div class="card"><div class="empty"><b>Wo stehst du gerade?</b>Trag deinen jetzigen TTR ein. Ab dann siehst du hier jeden Schritt nach oben.</div></div>`}${l ? "" : `<button class="btn" style="margin-top:10px" data-a="ttrNew">TTR eintragen</button>`}</section>`;
};
const drawTtr = () => {
  const el = $("tp2"), q = ttrM(); if (!el || !q || !q.vals.length) return;
  const v = ttV(), n = v.length, W = el.clientWidth, H = 196, T = 26, B = 160, R = W - 46, g = q.goal, t = today(), on = v.findIndex(x => x.id === ttSel), all = v.map(x => x.v).concat(g ?? []);
  let lo = Math.min(...all), hi = Math.max(...all); const pad = Math.max(10, (hi - lo) * .12); lo -= pad; hi += pad;
  const st = [10, 20, 25, 50, 100, 200, 250, 500, 1000].find(x => (hi - lo) / x <= 4) || 1000, tk = []; for (let k = Math.ceil(lo / st) * st; k <= hi; k += st) tk.push(k);
  const D = Math.max(gap(v[0].date, t), n > 1 ? 1 : 28), X0 = 6, x = d => X0 + gap(v[0].date, d) / D * (R - X0 - 6), y = z => B - (z - lo) / (hi - lo) * (B - T), same = n > 1 && v[0].date === v[n - 1].date, P = spread(v.map((o, i) => [same ? X0 + i / (n - 1) * (R - X0 - 6) : x(o.date), y(o.v)]), R - 6), e = P[n - 1], d = curve(P), end = !same && gap(v[0].date, t) === D;
  el.innerHTML = `<svg height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="TTR-Verlauf, zuletzt ${nf(v[n - 1].v)}"><defs><linearGradient id="tg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${G}" stop-opacity=".2"/><stop offset="1" stop-color="${G}" stop-opacity="0"/></linearGradient></defs>
  ${tk.map(k => `<path d="M0 ${y(k)}H${R}" stroke="rgba(255,255,255,.07)"/><text x="${W}" y="${y(k) + 4.5}" text-anchor="end">${nf(k)}</text>`).join("")}
  ${g != null ? `<path d="M0 ${y(g)}H${R}" stroke="#9B9BA2" stroke-width="1.5" stroke-dasharray="6 4"/><text x="0" y="${y(g) - 7}">Ziel ${nf(g)}</text>` : ""}
  ${end && x(t) - e[0] > 8 ? `<path d="M${e[0]} ${e[1]}H${x(t)}" stroke="#5A5A62" stroke-width="2.2" stroke-linecap="round"/>` : ""}
  <g id="tw">${n > 1 ? `<path d="${d}L${e[0]},${B}L${P[0][0]},${B}Z" fill="url(#tg1)"/><path d="${d}" fill="none" stroke="${G}" stroke-width="2.2" stroke-linecap="round"/>` : ""}${n < 25 ? P.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="${G}"/>`).join("") : ""}</g>
  <path id="th" stroke="rgba(255,255,255,.35)"/><circle id="tk" r="5.5" fill="#fff" stroke="#000" stroke-width="2"/>
  <text x="0" y="${H - 8}">${dm(v[0].date)}</text>${end && D > 1 ? `<text x="${R}" y="${H - 8}" text-anchor="end">Heute</text>` : ""}</svg>`;
  let c = on < 0 ? n - 1 : on;
  const show = () => { const o = v[c], k = q.vals.indexOf(o), pr = q.vals[k - 1], last = k === q.vals.length - 1; $("tk").setAttribute("cx", P[c][0]); $("tk").setAttribute("cy", P[c][1]); $("th").setAttribute("d", n > 1 ? `M${P[c][0]} ${T - 6}V${B}` : "");
    $("tl").textContent = o.date === t ? "Heute" : dl(o.date); $("tv").textContent = nf(o.v);
    const gm = o.g && S.games.find(z => z.id === o.g); $("tu").innerHTML = pr ? `${diff(q, o.v - pr.v)} ${gm ? "aus Spielen, " + gRes(gm) : "zum Stand davor"}${last && g != null ? o.v >= g ? ` · <span class="up">Ziel erreicht</span>` : ` · noch ${nf(g - o.v)} bis zum Ziel` : ""}` : q.vals.length > 1 ? "Dein Startwert" : g != null && o.v < g ? `Dein Startwert · noch ${nf(g - o.v)} bis zum Ziel` : "Dein Startwert. Mit dem nächsten Stand wächst hier die Kurve."; };
  const to = i => { c = Math.max(0, Math.min(n - 1, i)); ttSel = c === n - 1 ? null : v[c].id; show(); }, at = z => { const px = z.clientX - el.getBoundingClientRect().left; let i = 0; P.forEach((p, j) => { if (Math.abs(p[0] - px) < Math.abs(P[i][0] - px)) i = j; }); if (i !== c) to(i); };
  el.onpointerdown = at; el.onpointermove = z => { if (z.pointerType === "mouse" || z.buttons) at(z); }; el.tabIndex = 0; el.onkeydown = z => { const k = { ArrowLeft: -1, ArrowRight: 1 }[z.key]; if (k) to(c + k); };
  show(); if (ttAn && n > 1) an($("tw"), [{ clipPath: "inset(-10px 100% -10px -10px)" }, { clipPath: "inset(-10px -10px -10px -10px)" }], { duration: 900 }); if (ttAn && ttFrom != null && ttFrom !== v[n - 1].v) count($("tv"), v[n - 1].v, ttFrom, k => nf(Math.round(k))); ttAn = false; ttFrom = null;
};
const ttMore = k => {
  const m = {}, since = add(today(), -83), key = x => x.trim().toLowerCase(); S.sess.forEach(n => { if (n.date < since) return; [["good", 0], ["work", 1]].forEach(([k, i]) => n[k].forEach(x => { const q = m[key(x)] ||= { x, n: [0, 0] }; q.n[i]++; })); });
  const q = Object.values(m).sort((a, b) => b.n[0] + b.n[1] - a.n[0] - a.n[1]).slice(0, 6), top = Math.max(1, ...q.map(x => x.n[0] + x.n[1])), by = (a, b) => a.date < b.date ? 1 : -1, n = S.sess.slice().sort(by);
  if (k === "tech") return `${q.length > 2 ? `<div class="card tq" style="margin:10px 0 0"><div class="tl mut sm"><span><i class="on"></i>klappt</span><span><i></i>noch üben</span><span style="margin-left:auto">12 Wochen</span></div>${q.map(x => `<div class="tr" role="img" aria-label="${esc(x.x)}: ${x.n[0]} mal geklappt, ${x.n[1]} mal noch üben"><span class="ell">${esc(x.x)}</span><em>${x.n[0] ? `<i class="on" style="width:${x.n[0] / top * 100}%"></i>` : ""}${x.n[1] ? `<i style="width:${x.n[1] / top * 100}%"></i>` : ""}</em><span class="num mut">${x.n[0]} / ${x.n[1]}</span></div>`).join("")}</div>` : ""}`;
  return `<section><div class="sh"><h2>Notizen</h2></div>
  <div class="card">${n.length ? n.slice(0, F.allN ? 400 : 3).map(x => `<button class="row flat tap nt" data-a="noteNew" data-n="${x.id}"><span class="t"><b class="b">${x.date === today() ? "Heute" : dk(x.date)}</b>${nTxt(x)}</span>${ic(I.right, "chev")}</button>`).join("") : `<button class="row tap" data-a="noteNew"><span class="ico">${ic(I.plus)}</span><span class="t"><b class="b">Erste Notiz schreiben</b><span class="mut sm">Was klappt, was willst du üben?</span></span></button>`}</div>${n.length > 3 && !F.allN ? `<button class="btn x" data-a="noteAll">Alle ${n.length} anzeigen</button>` : ""}</section>`;
};
const XT = {
  binOpen: () => { F = {}; openSheet(shBin); },
  binBack: d => { const t = S.trash.find(x => x.id === d.id); if (!t) return; let ok = true; hap(); act(null, () => { ok = back(t); if (ok) S.trash = S.trash.filter(x => x.id !== t.id); }); toast(ok ? "Wieder da" : "Hol zuerst den Eintrag zurück, zu dem das gehört."); },
  more: () => { F.more = true; reSheet(); }, ttMehr: () => { ttAll = true; render(); },
  gmNew: () => { F = { date: today(), t: "" }; openSheet(shGm); }, gmAge: d => { S.tt.age = d.v; save(); reSheet(); },
  gmAdd: d => {
    const w = +d.v, date = F.date, t = String(F.t).trim() ? tv(F.t) : null; if (String(F.t).trim() && !t) return toast("Der TTR vom Gegner stimmt noch nicht, zum Beispiel 1450."); if (!date || date > today()) return toast("Wähl noch einen Tag bis heute."); hap(); document.activeElement?.blur?.(); F.t = "";
    if (t && !ttrL()) return toast("Trag zuerst deinen eigenen TTR ein."); if (t && !S.tt.age) return toast("Wähl noch dein Alter, dann stimmen die Punkte.");
    const v0 = ttrL(), d0 = gmD0(t, w, date), early = t && !(ttrM()?.vals || []).some(x => x.date <= date); closeSheet(); ttGo(v0);
    act(w ? "Gewonnen" : "Verloren", () => { if (ttrM()) ttPlay(date, [{ t, w }]); else { let g = S.games.find(x => x.date === date); if (!g) S.games.push(g = { id: uid(), date, own: null, k: null, diff: 0, list: [] }); g.list.push({ t, w }); } });
    if (t) toast(early ? `${w ? "Gewonnen" : "Verloren"}, aber vor deinem ersten TTR-Stand` : `${w ? "Gewonnen" : "Verloren"} ${sgn(d0)} · TTR ${nf(ttrL())}`, tu);
  },
  gmDel: d => { const id = F.gid, g = S.games.find(x => x.id === id); if (g.list.length < 2) return XT.gameDel(); act("Spiel gelöscht", () => { const g = S.games.find(x => x.id === id); bin("gm", { ...g.list[+d.i], date: g.date }); g.list.splice(+d.i, 1); g.diff = gSum(g); if (!gHas(g) && ttrM()) ttrM().vals = ttrM().vals.filter(x => x.g !== id); ttFlow(); }); },

  ptNew: () => { if (!ttrL()) return XT.ttrNew(); F = { p: "" }; openSheet(shPt); },
  ptAdd: d => { const n = ptN(), v = ttrL() + d.v * n, t = today(); if (!n) return toast("Trag noch ein, wie viele Punkte es sind."); if (v < 100 || v > 4000) return toast("Das ergibt keinen gültigen TTR."); hap(); closeSheet(); ttGo(ttrL()); act(`TTR jetzt ${nf(v)}`, () => { const q = ttrM(), l = q.vals[q.vals.length - 1]; if (l.date === t && l.r) { l.r += d.v * n; if (!l.r) q.vals.pop(); } else ttPut({ id: uid(), date: t, v, r: d.v * n }); ttFlow(); }); },
  ttRng: d => { ttR = d.v; ttSel = null; ttAn = true; render(); }, ttGoal: d => { F = { mid: d.id }; XM.metEdit(); },
  ttrNew: () => { let id; act(null, () => { id = ttrMake().id; }); XM.metOpen({ id }); },
  ttCalc: () => { const t = S.tt; if (!t.draft.some(g => g.t || g.w != null)) { t.draft = [{ t: "", w: null }]; t.own = ttrL() ? String(Math.round(ttrL())) : t.own; } F = { date: today() }; openSheet(shCalc); },
  ttAge: d => { S.tt.age = d.v; F.cfg = true; save(); reSheet(); }, ttFlag: d => { S.tt[d.v] = !S.tt[d.v]; save(); reSheet(); }, ttCfg: () => { F.cfg = true; reSheet(); $("sb").scrollTo({ top: 0, behavior: "smooth" }); },
  ttWin: d => { const g = S.tt.draft[d.i], v = +d.v; g.w = g.w === v ? null : v; hap(); save(); reSheet(); },
  ttAdd: () => { if (S.tt.draft.length > 29) return; S.tt.draft.push({ t: "", w: null }); save(); reSheet(); $("sb").querySelector(`[data-o="${S.tt.draft.length - 1}"]`)?.focus(); },
  ttDel: d => { S.tt.draft.splice(+d.i, 1); if (!S.tt.draft.length) S.tt.draft.push({ t: "", w: null }); save(); reSheet(); },
  ttSave: () => {
    const c = ttC(), date = F.date; if (!S.tt.age) return toast("Wähl noch dein Alter."); if (!c.own) return toast("Trag noch deinen TTR ein, zum Beispiel 1450."); if (!c.f.length) return toast("Trag mindestens ein Spiel mit Ergebnis ein."); if (S.tt.draft.some((g, i) => (g.t || g.w != null) && !(c.L[i] && g.w != null))) return toast("Bei einem Spiel fehlt noch TTR oder Ergebnis."); if (!date || date > today()) return toast("Wähl noch einen Tag bis heute.");
    const v0 = ttrL() || c.own; hap(); closeSheet(); ttGo(v0); act("Spieltag gespeichert", () => { ttPlay(date, c.f.map(({ t, w }) => ({ t, w })), c.own); S.tt.draft = []; S.tt.own = ""; });
    toast(`Spieltag ${c.won}:${c.f.length - c.won} gespeichert · TTR ${nf(ttrL())}`, tu);
  },
  gameOpen: d => { F = { gid: d.id }; openSheet(shGame); }, gameDel: () => { const id = F.gid; closeSheet(); act("Spieltag gelöscht", () => { S.games = S.games.filter(x => x.id !== id); ttFlow(); }); },
  noteNew: d => { const l = d.id && S.log.find(x => x.id === d.id), n = d.n ? S.sess.find(x => x.id === d.n) : l && S.sess.find(x => x.l === l.id); F = { good: [], work: [], memo: "", date: l ? l.date : today(), ...(l ? { l: l.id } : {}), ...(n ? JSON.parse(JSON.stringify(n)) : {}), gx: "", wx: "" }; openSheet(shNote); },
  noteT: d => { const l = F[d.k]; F[d.k] = l.includes(d.v) ? l.filter(x => x !== d.v) : [...l, d.v]; reSheet(); },
  noteAll: () => { F = { allN: true }; render(); },
  noteSave: () => {
    const plus = (l, x) => (x = x.trim()) && !l.includes(x) ? [...l, x] : l, n = { id: F.id || uid(), date: F.date, good: plus(F.good, F.gx), work: plus(F.work, F.wx), memo: F.memo.trim(), ...(F.l ? { l: F.l } : {}) }, o = S.sess.find(x => x.id === n.id), q = rq;
    if (!n.good.length && !n.work.length && !n.memo) return toast("Tipp an, was geklappt hat oder was du üben willst."); if (!n.date || n.date > today()) return toast("Wähl noch einen Tag bis heute.");
    const neu = n.work.filter(x => !(o && o.work.includes(x)) && !S.tasks.some(t => t.area === "tt" && !t.done && t.text.toLowerCase() === x.toLowerCase())); closeSheet(); rq = q; if (q.length) rqt = setTimeout(nextRate, 420);
    act("Notiert", () => { S.sess = S.sess.filter(x => x.id !== n.id).concat(n); neu.forEach(text => S.tasks.push({ id: uid(), area: "tt", text })); });
  },
  noteDel: () => { const id = F.id; closeSheet(); act("Notiz gelöscht", () => { S.sess = S.sess.filter(x => x.id !== id); }); }
};
const shPlus = () => `<h2>Jetzt starten</h2><div class="f" style="margin-top:16px">${area5("free", null)}</div><div class="card" style="margin-top:22px">${link("plan", "week", "Einheit planen", "Einmal oder jede Woche")}${link("logNew", "tick", "Nachtragen", "Was du schon gemacht hast")}${link("rgPick", "schlaf", "Regeneration", "Schlaf, Dehnen, Sauna und mehr")}${link("metPick", "stat", "Messwert eintragen", "Sprintzeit, TTR und mehr")}${link("gmNew", "tt", "Tischtennis-Spiel", "Gewonnen oder verloren")}</div>`;
const drawStat = anim => { drawMin(); drawEff(anim); };
const drawMin = () => cols($("sc"), { b: buckets(sr), ids: filt ? [filt] : A.map(a => a.id), k: "s" + sr, onSel: (x, v, t) => {
  $("sl").textContent = (filt ? ar(filt).name + ", " : "") + x.t; $("sv").innerHTML = big(t);
  const all = A.map(a => sum(x.a, x.b, a.id));
  $("sg").innerHTML = A.map((a, i) => `<button class="leg ${filt && filt !== a.id ? "off" : ""}" data-a="filt" data-id="${a.id}" aria-pressed="${filt === a.id}">${ic(I[a.id])}<span class="t"><span class="lr"><span>${a.name}</span><b>${hm(all[i])}</b></span></span></button>`).join("");
} });

const DZ = [["Vormittags", 0, 12, "vor 12 Uhr"], ["Nachmittags", 12, 17, "zwischen 12 und 17 Uhr"], ["Abends", 17, 24, "ab 17 Uhr"]];
const drawEff = anim => {
  const el = $("se"); if (!el) return; const b = buckets(sr), all = rated(b[0].a, today(), filt), k = "e" + sr;
  if (!S.log.some(l => l.eff)) { el.innerHTML = `<div class="sh"><h2>Effektivität</h2></div><div class="card"><div class="empty"><b>Noch keine Bewertung</b>Nach jeder Einheit fragt dich Rise, wie effektiv sie war. Hier siehst du dann den Verlauf.</div></div>`; return; }
  const g = b.map(x => rated(x.a, x.b, filt)), v = g.map(avgE), dz = DZ.map(z => [z, all.filter(l => { if (!l.real) return false; const h = t2m(l.start) / 60; return h >= z[1] && h < z[2]; })]).filter(z => z[1].length > 2).sort((p, q) => avgE(q[1]) - avgE(p[1]));
  if (sel[k] == null || v[sel[k]] == null) { sel[k] = b.length - 1; while (sel[k] > 0 && v[sel[k]] == null) sel[k]--; }
  el.innerHTML = `<div class="sh"><h2 class="vh">Effektivität</h2></div><div class="mut sm" id="el"></div><div class="big" id="ev"></div><div class="sm mut" id="en"></div><div class="trend" id="et"></div>${rngS()}
  <div class="card" style="margin-top:20px">${A.map(a => { const q = rated(b[0].a, today(), a.id), m = avgE(q); return `<button class="leg ${filt && filt !== a.id ? "off" : ""}" data-a="filt" data-id="${a.id}" aria-pressed="${filt === a.id}">${ic(I[a.id])}<span class="t">${a.name}</span>${m ? eb(m) + `<b style="width:32px;text-align:right">${n1(m)}</b>` : `<span class="mut sm">Noch keine</span>`}</button>`; }).join("")}
  ${dz.length > 1 ? `<div class="leg" style="cursor:default"><span class="t"><b class="b">Deine stärkste Zeit</b><span class="mut sm" style="display:block">${dz[0][0][0]}, ${dz[0][0][3]}</span></span><span class="r b">${n1(avgE(dz[0][1]))}</span></div>` : ""}</div>`;
  trend($("et"), { b, v, k, anim, onSel: (x, q, i) => { $("el").textContent = (filt ? ar(filt).name + ", " : "") + x.t; $("ev").innerHTML = q == null ? `–` : `${n1(q)}<i>von 5</i>`; $("en").textContent = q == null ? "Nichts bewertet" : `aus ${g[i].length} ${g[i].length === 1 ? "Einheit" : "Einheiten"}`; } });
};
/* Verlauf der Bewertung: Punkte je Zeitraum, Lücken bleiben Lücken */
const trend = (el, { b, v, k, anim, onSel }) => {
  const W = el.clientWidth, H = 178, T = 14, B = 134, L = 58, n = b.length, bw = (W - L) / n, x = i => L + (i + .5) * bw, y = q => B - (q - 1) / 4 * (B - T), sg = [[]];
  v.forEach((q, i) => q == null ? sg.push([]) : sg[sg.length - 1].push([x(i), y(q)]));
  el.innerHTML = `<svg height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Verlauf der Effektivität">${[5, 3, 1].map(q => `<path d="M${L} ${y(q)}H${W}" stroke="rgba(255,255,255,${q === 1 ? .12 : .07})"/><text x="0" y="${y(q) + 4.5}">${EF[q]}</text>`).join("")}<path id="tx" stroke="#9B9BA2" d="M0 ${T - 8}V${B}"/>
  ${sg.filter(p => p.length > 1).map(p => `<path class="${anim ? "draw" : ""}" pathLength="1" d="${curve(p)}" fill="none" stroke="${G}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`).join("")}<g class="${anim ? "fadein" : ""}">${v.map((q, i) => q == null ? "" : `<circle data-i="${i}" cx="${x(i)}" cy="${y(q)}" r="${n > 14 ? 3 : 4}" fill="${G}"/>`).join("")}<circle id="tp2" r="6" fill="#fff" stroke="#000" stroke-width="2.5"/></g>
  ${b.map((q, i) => q.l && (i === n - 1 || b[n - 1].l.length < 3 || Math.min(W - 22, x(n - 1)) - x(i) > 54) ? `<text data-i="${i}" x="${Math.min(W - 22, x(i))}" y="${H - 8}" text-anchor="middle">${q.l}</text>` : "").join("")}</svg>`;
  const pick = () => { const i = sel[k], q = v[i], d = $("tp2"); $("tx").setAttribute("transform", `translate(${x(i)} 0)`); d.style.display = q == null ? "none" : ""; if (q != null) { d.setAttribute("cx", x(i)); d.setAttribute("cy", y(q)); } el.querySelectorAll("text[data-i]").forEach(t => t.classList.toggle("on", +t.dataset.i === i)); onSel(b[i], q, i); };
  const at = e => { const i = Math.max(0, Math.min(n - 1, Math.floor((e.clientX - el.getBoundingClientRect().left - L) / bw))); if (i !== sel[k]) { sel[k] = i; pick(); } };
  el.onpointerdown = at; el.onpointermove = e => { if (e.pointerType === "mouse" || e.buttons) at(e); }; el.tabIndex = 0;
  el.onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { sel[k] = Math.max(0, Math.min(n - 1, sel[k] + d)); pick(); } };
  pick();
};

/* ---------- ScriptForge ---------- */
const STG = ["Idee", "Skript", "Schnitt", "Gepostet"], PLAT = ["Instagram", "TikTok", "YouTube"];
const posted = (a, b) => S.sf.videos.filter(v => v.stage === 3 && v.date >= a && v.date <= b).length;
const wCount = (w, m) => w.vid ? posted(m, add(m, 6)) : S.sf.wlog.filter(l => l.w === w.id && l.date >= m && l.date <= add(m, 6)).length;
const wActive = m => S.sf.weekly.filter(w => w.from <= m && (!w.to || w.to >= m));
const wSum = m => wActive(m).reduce((q, w) => ({ d: q.d + Math.min(w.n, wCount(w, m)), n: q.n + w.n }), { d: 0, n: 0 });
const wStreak = () => { let n = 0, m = mon(today()), q = wSum(m); if (q.n && q.d === q.n) n++; for (m = add(m, -7); (q = wSum(m)).n && q.d === q.n; m = add(m, -7)) n++; return n; };
const parts = (d, n) => `<span class="parts">${Array.from({ length: n }, (_, i) => `<i class="${i < d ? "on" : ""}"></i>`).join("")}</span>`;
const TIP = [["Video posten", 3, true], ["Auf Kommentare antworten", 3], ["Neue Videoideen sammeln", 1], ["Zahlen ansehen", 1], ["Nächste Woche planen", 1]];
/* ---------- Geld: Beträge in Cent, Monatliches wird bis heute ausgerechnet ---------- */
let moSel = {}, moAll = false;
const eur = c => (c / 100).toLocaleString("de-DE", c % 100 ? { minimumFractionDigits: 2, maximumFractionDigits: 2 } : { maximumFractionDigits: 0 }), eurS = c => (c > 0 ? "+" : c < 0 ? "−" : "") + eur(Math.abs(c));
const cent = x => { let t = String(x ?? "").replace(/[\s€]/g, ""); if (t.includes(",")) t = t.replace(/\./g, "").replace(",", "."); else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, ""); return /^\d{1,8}(\.\d{1,2})?$/.test(t) && +t > 0 ? Math.round(t * 100) : null; };
const moDays = e => {
  const t = today(); if (!e.rep) return e.date <= t ? [e.date] : []; const end = e.to && e.to < t ? e.to : t, [y, m, d] = e.date.split("-").map(Number), out = [];
  for (let i = 0; i < 600; i++) { const q = m - 1 + i, Y = y + Math.floor(q / 12), M = q % 12, D = Math.min(d, new Date(Y, M + 1, 0).getDate()), s = `${Y}-${String(M + 1).padStart(2, "0")}-${String(D).padStart(2, "0")}`; if (s > end) break; out.push(s); }
  return out;
};
const moL = type => S.sf.money.filter(e => e.type === type).flatMap(e => moDays(e).map(d => [d, e.amt])).sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0), moSum = (l, a = "", b = "9") => l.reduce((n, x) => n + (x[0] >= a && x[0] <= b ? x[1] : 0), 0);
const moV = () => {
  const a = moSum(moL("in")), b = moSum(moL("out")), l = S.sf.money.slice().sort((x, y) => x.date < y.date ? 1 : x.date > y.date ? -1 : 0);
  const box = (k, t) => `<section><h2 style="margin-bottom:10px">${t}</h2><div class="mut sm" id="${k}l"></div><div class="big" id="${k}v"></div><div class="mut sm" id="${k}u"></div><div class="cols" id="${k}c"></div></section>`;
  return `<div style="margin-top:26px">${l.length ? `<div class="mut sm">Bilanz bis heute</div><div class="big">${eurS(a - b)}<i>€</i></div><div class="sm mut">${a >= b ? `<span class="up">Deine Ausgaben sind wieder drin</span>` : `Noch ${eur(b - a)} € bis deine Ausgaben wieder drin sind`}</div>` : `<div class="card"><div class="empty"><b>Was kostet ScriptForge, was bringt es ein?</b>Tippe oben auf Einnahme oder Ausgabe. Rise zeigt dir beides als Kurve.</div></div>`}</div>
  ${l.length ? `${box("gi", "Verdient")}${box("go", "Ausgegeben")}<section><div class="sh"><h2>Einträge</h2></div><div class="card">${l.slice(0, moAll ? 999 : 6).map(e => { const n = moDays(e).length; return `<button class="row flat tap" data-a="moEdit" data-id="${e.id}"><span class="t"><b class="b ell">${esc(e.text || (e.type === "in" ? "Einnahme" : "Ausgabe"))}</b><span class="mut sm">${e.rep ? `Jeden Monat seit ${dm(e.date)} ${e.date.slice(0, 4)}${e.to ? ", beendet" : ""}` : dm(e.date) + " " + e.date.slice(0, 4)}</span></span><span class="r num ${e.type === "in" ? "up" : ""}">${e.type === "in" ? "+" : "−"}${eur(e.amt * (e.rep ? n : 1))} €${e.rep ? `<small>${n} × ${eur(e.amt)} €</small>` : ""}</span></button>`; }).join("")}</div>${l.length > 6 && !moAll ? `<button class="btn x" data-a="moAll">Alle ${l.length} anzeigen</button>` : ""}</section>` : ""}`;
};
const drawMo = () => {
  if (!$("gic")) return; const t = today(), L = { gi: moL("in"), go: moL("out") }, first = [...L.gi, ...L.go].reduce((q, x) => x[0] < q ? x[0] : q, t), x0 = [add(first, -1), add(t, -27)].sort()[0], D = gap(x0, t);
  for (const k of ["gi", "go"]) {
    const l = L[k], el = $(k + "c"), W = el.clientWidth, H = 176, T = 14, B = 144, R = W - 58, col = k === "gi" ? G : "#C4C4CB", tot = moSum(l), top = Math.max(1000, tot), st = [5, 10, 20, 25, 50, 100, 200, 250, 500, 1e3, 2e3, 2500, 5e3, 1e4, 2e4, 25e3, 5e4, 1e5, 1e6, 1e7].find(q => top / 100 / q <= 3.2) * 100;
    const x = d => gap(x0, d) / D * (R - 7), y = c => B - c / top * (B - T), at = d => moSum(l, "", d), P = [[x(x0), y(0)]], days = [...new Set(l.map(q => q[0]))];
    days.forEach(d => { const p = add(d, -1); if (x(p) > P[P.length - 1][0] + .01) P.push([x(p), y(at(p))]); P.push([x(d), y(at(d))]); }); if (P[P.length - 1][0] < x(t) - .01) P.push([x(t), y(tot)]);
    const line = "M" + P.map(p => p.map(v => v.toFixed(1)).join(" ")).join("L"), tk = []; for (let q = 0; q <= top; q += st) tk.push(q);
    el.innerHTML = `<svg height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${k === "gi" ? "Verdient" : "Ausgegeben"} bis heute: ${eur(tot)} Euro"><defs><linearGradient id="${k}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".2"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs>${tk.map(q => `<path d="M0 ${y(q)}H${R}" stroke="rgba(255,255,255,${q ? .07 : .12})"/><text x="${W}" y="${y(q) + 4.5}" text-anchor="end">${nf(q / 100)} €</text>`).join("")}<g id="${k}w"><path d="${line}L${x(t)} ${B}L0 ${B}Z" fill="url(#${k}g)"/><path d="${line}" fill="none" stroke="${col}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/></g><path id="${k}h" stroke="rgba(255,255,255,.35)"/><circle id="${k}k" r="5.5" fill="#fff" stroke="#000" stroke-width="2"/><text x="0" y="${H - 6}">${dm(x0)}${x0.slice(0, 4) !== t.slice(0, 4) ? " " + x0.slice(0, 4) : ""}</text><text x="${R}" y="${H - 6}" text-anchor="end">Heute</text></svg>`;
    const m = t.slice(0, 7), show = () => { const d = moSel[k] || t, mo = d.slice(0, 7), v = moSum(l, mo + "-00", mo + "-99"); $(k + "k").setAttribute("cx", x(d)); $(k + "k").setAttribute("cy", y(at(d))); $(k + "h").setAttribute("d", moSel[k] ? `M${x(d)} ${T - 6}V${B}` : ""); $(k + "l").textContent = d === t ? "Bis heute" : `Bis ${dm(d)} ${d.slice(0, 4)}`; $(k + "v").innerHTML = eur(at(d)) + "<i>€</i>"; $(k + "u").textContent = l.length ? `${eur(v)} € ${mo === m ? "diesen Monat" : "im " + MO[+mo.slice(5) - 1]}` : "Noch nichts eingetragen"; };
    const go = n => { n = Math.max(0, Math.min(D, n)); moSel[k] = n === D ? null : add(x0, n); show(); }, mv = e => go(Math.round((e.clientX - el.getBoundingClientRect().left) / (R - 7) * D));
    el.onpointerdown = mv; el.onpointermove = e => { if (e.pointerType === "mouse" || e.buttons) mv(e); }; el.onpointerleave = e => { if (e.pointerType === "mouse") go(D); }; el.tabIndex = 0; el.onkeydown = e => { const q = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (q) go(gap(x0, moSel[k] || t) + q); }; show();
    if ($("view").classList.contains("enter")) an($(k + "w"), [{ clipPath: "inset(-10px 100% -10px -10px)" }, { clipPath: "inset(-10px -10px -10px -10px)" }], { duration: 900 });
  }
};
const shMo = () => `<h2>${F.id ? "Eintrag" : F.type === "in" ? "Neue Einnahme" : "Neue Ausgabe"}</h2>${F.id ? `<div class="f">${seg("moType", F.type, [["in", "Einnahme"], ["out", "Ausgabe"]])}</div>` : ""}
  <div class="f"><label for="ma">Betrag in Euro</label><input class="in" id="ma" data-f="amt" inputmode="decimal" autocomplete="off" maxlength="14" value="${esc(F.amt)}" placeholder="0,00"></div>
  <div class="f"><label for="mt">Wofür?</label><input class="in" id="mt" data-f="text" autocomplete="off" maxlength="80" value="${esc(F.text)}" placeholder="${F.type === "in" ? "Zum Beispiel: Abo verkauft" : "Zum Beispiel: Server, Domain, Werbung"}"></div>
  <div class="f"><span class="lb">Wie oft?</span>${seg("moRep", F.rep ? "1" : "0", [["0", "Einmal"], ["1", "Jeden Monat"]])}</div>
  ${F.more || F.id || F.rep ? `<div class="f"><label for="mw">${F.rep ? "Zum ersten Mal am" : "Tag"}</label><input class="in" id="mw" type="date" data-f="date" value="${F.date}" max="${today()}"></div>` : ""}
  ${F.rep ? `<p class="mut sm" style="margin:12px 4px 0">${F.to ? `Beendet am ${dm(F.to)} ${F.to.slice(0, 4)}.` : F.id ? "Hat sich der Preis geändert? Beende den Eintrag und leg einen neuen an." : "Rise zählt den Betrag jeden Monat von selbst dazu."}</p>` : ""}
  <button class="btn" data-a="moSave">Speichern</button>${F.rep ? "" : moreB("Anderer Tag als heute")}${F.id && F.rep ? `<button class="btn q" data-a="moEnd">${F.to ? "Wieder fortsetzen" : "Ab heute beenden"}</button>` : ""}${F.id ? `<button class="btn x" data-a="moDel">Löschen</button>` : ""}`;
const XG = {
  moNew: d => { F = { type: d.v, amt: "", text: "", date: today(), rep: false, to: null }; openSheet(shMo); }, moEdit: d => { const e = S.sf.money.find(x => x.id === d.id); F = { ...e, amt: eur(e.amt).replace(/\./g, "") }; openSheet(shMo); },
  moType: d => { F.type = d.v; reSheet(); }, moRep: d => { F.rep = d.v === "1"; if (!F.rep) F.to = null; reSheet(); }, moAll: () => { moAll = true; render(); },
  moSave: () => { const amt = cent(F.amt), { type, date, rep, to } = F, id = F.id || uid(), neu = !F.id; if (!amt) return toast("Trag noch einen Betrag ein, zum Beispiel 12,50."); if (!date || date > today()) return toast("Wähl noch einen Tag bis heute."); hap(); moSel = {}; const e = { id, type, amt, text: F.text.trim(), date, rep: !!rep, to: rep && to && to >= date ? to : null }; closeSheet(); act(neu ? type === "in" ? "Einnahme eingetragen" : "Ausgabe eingetragen" : "Gespeichert", () => { S.sf.money = S.sf.money.filter(x => x.id !== id).concat(e); }); },
  moEnd: () => { const id = F.id, to = F.to ? null : today(); closeSheet(); act(to ? "Beendet" : "Läuft wieder", () => { S.sf.money.find(x => x.id === id).to = to; }); },
  moDel: () => { const id = F.id; closeSheet(); moSel = {}; act("Eintrag gelöscht", () => { S.sf.money = S.sf.money.filter(x => x.id !== id); }); }
};
const vSF = () => {
  const m = mon(today()), sf = S.sf; let h = "";
  if (sfv === "w") {
    const l = wActive(m), q = wSum(m), st = wStreak(), o = occ(today()).find(x => x.area === "sf" && !x.log), tips = TIP.filter(t => !l.some(w => w.text === t[0]));
    h = `${l.length ? `<div class="hero2"><div class="mut sm" id="fl"></div><div class="big" id="fv"></div><div class="sm">${q.d === q.n ? `<span class="up">Alles geschafft</span>` : `<span class="b">Noch ${q.n - q.d}</span> <span class="mut">bis Sonntag</span>`}${st > 1 ? ` <span class="mut">· ${st} Wochen in Folge komplett</span>` : ""}</div><div class="cols" id="fc"></div></div>` : ""}
    <section ${l.length ? "" : 'style="margin-top:26px"'}><div class="sh"><h2>Jede Woche</h2><button data-a="wk">Neu</button></div><div class="card">${l.map(w => { const c = wCount(w, m), d = c >= w.n; return `<div class="row ${d ? "done" : ""} ${just === w.id ? "just" : ""}"><button class="t" data-a="wk" data-id="${w.id}"><b class="b" style="overflow-wrap:anywhere">${esc(w.text)}</b>${w.n > 1 ? parts(c, w.n) : ""}<span class="mut sm">${w.n > 1 ? `${c} von ${w.n}` : d ? "Erledigt" : "Einmal pro Woche"}${w.vid ? " · zählt deine Videos" : ""}</span></button><button class="chk" data-a="wkTick" data-id="${w.id}" aria-pressed="${d}" aria-label="${esc(w.text)} abhaken"><span>${d ? "" : w.n > 1 ? ic(I.plus, "pl") : ""}<svg ${d ? "" : "hidden"} viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span></button></div>`; }).join("") || `<div class="empty"><b>Was muss jede Woche passieren?</b>Hake es hier ab. Montags beginnt die Liste von vorn.</div>`}</div>
    ${tips.length && l.length < 3 ? `<p class="mut sm" style="margin:18px 2px 10px">Vorschläge</p><div class="chips">${tips.map(t => `<button data-a="wkTip" data-t="${t[0]}">${ic(I.plus)}${t[0]}${t[1] > 1 ? " " + t[1] + "×" : ""}</button>`).join("")}</div>` : ""}</section>
    <section><div class="sh"><h2>Arbeitszeit</h2></div><div class="card"><button class="row tap" data-a="area" data-id="sf">${ico("sf")}<span class="t"><b class="b">Diese Woche</b><span class="mut sm">${goal("sf") ? "Ziel " + hm(goal("sf")) : "Kein Wochenziel"}</span></span><span class="r">${hm(sum(m, add(m, 6), "sf"))}</span>${ic(I.right, "chev")}</button></div>${S.timer ? "" : `<button class="pill" data-a="${o ? "start" : "free"}" data-id="sf" data-k="${esc(o ? o.key : "")}"><span class="go">${ic(I.play)}</span><span class="t"><b>Jetzt arbeiten</b><span class="num">${o ? hm(o.dur) + " heute geplant" : "Timer starten"}</span></span>${ic(I.right)}</button>`}</section>`;
  }
  if (sfv === "v") {
    const op = sf.videos.filter(v => v.stage < 3).sort((a, b) => b.stage - a.stage), dn = sf.videos.filter(v => v.stage === 3).sort((a, b) => a.date < b.date ? 1 : -1);
    h = `${dn.length ? `<div class="hero2"><div class="mut sm" id="fl"></div><div class="big" id="fv"></div><div class="sm"><span class="b">${dn.length}</span> <span class="mut">insgesamt gepostet</span></div><div class="cols" id="fc"></div></div>` : ""}
    <section ${dn.length ? "" : 'style="margin-top:26px"'}><div class="sh"><h2>In Arbeit</h2></div><div class="card">${op.map(v => `<div class="row"><button class="t" data-a="vid" data-id="${v.id}"><b class="b ell">${esc(v.title)}</b>${parts(v.stage + 1, 4)}<span class="mut sm ell">${STG[v.stage]}${v.plat.length ? " · " + v.plat.join(", ") : ""}</span></button><button class="nx" data-a="vidNext" data-id="${v.id}" aria-label="${esc(v.title)}: weiter zu ${STG[v.stage + 1]}">${STG[v.stage + 1]}${ic(I.right)}</button></div>`).join("") || `<div class="empty"><b>Kein Video in Arbeit</b>Halte die nächste Idee fest und schieb sie Schritt für Schritt bis „Gepostet“.</div>`}</div></section>
    ${dn.length ? `<section><div class="sh"><h2>Gepostet</h2></div><div class="card">${dn.slice(0, 20).map(v => `<button class="row flat tap" data-a="vid" data-id="${v.id}"><span class="t"><b class="b ell">${esc(v.title)}</b><span class="mut sm ell">${v.plat.join(", ") || "Ohne Plattform"}</span></span><span class="mut sm">${dm(v.date)}</span></button>`).join("")}</div>${dn.length > 20 ? `<p class="mut xs" style="margin-top:10px">Die letzten 20 von ${dn.length}</p>` : ""}</section>` : ""}`;
  }
  if (sfv === "p") {
    const op = sf.projects.filter(p => !p.done), dn = sf.projects.filter(p => p.done), tk = S.tasks.filter(x => x.area === "sf");
    h = `<section style="margin-top:26px"><div class="sh"><h2>Laufend</h2><button data-a="proj">Neu</button></div><div class="card">${op.map(p => { const d = p.steps.filter(x => x.done).length, n = p.steps.length, nx = p.steps.find(x => !x.done); return `<button class="row tap" data-a="projOpen" data-id="${p.id}"><span class="t"><span class="lr"><b class="b ell">${esc(p.name)}</b><span class="num sm"><b class="b">${n ? Math.round(d / n * 100) : 0} %</b></span></span><span class="bar" style="--w:${n ? d / n * 100 : 0}%"><i></i></span><span class="mut sm ell" style="margin-top:7px">${nx ? "Als Nächstes: " + esc(nx.text) : n ? "Alle Schritte fertig" : "Noch keine Schritte"}</span></span></button>`; }).join("") || `<div class="empty"><b>Noch kein Projekt</b>Zum Beispiel ein neues Feature oder der Launch, zerlegt in kleine Schritte.</div>`}</div></section>
    <section><div class="sh"><h2>Einzelne Aufgaben</h2></div><div class="card">${tk.filter(x => !x.done).concat(tk.filter(x => x.done).slice(-3).reverse()).map(taskRow).join("")}${addForm("task", "sf", "Zum Beispiel: Exportfehler beheben")}</div></section>
    ${dn.length ? `<section><div class="sh"><h2>Abgeschlossen</h2></div><div class="card">${dn.map(p => `<button class="row flat tap" data-a="projOpen" data-id="${p.id}"><span class="t"><b class="b ell mut">${esc(p.name)}</b></span><span class="mut sm">${dm(p.done)}</span></button>`).join("")}</div></section>` : ""}`;
  }
  if (sfv === "g") h = moV();
  if (sfv === "p") {
    const w = sf.wins.slice().sort((a, b) => a.date < b.date ? 1 : -1);
    h += `<section><div class="sh"><h2>${w.length ? w.length + (w.length === 1 ? " Erfolg" : " Erfolge") : "Erfolge"}</h2></div><div class="wins">${w.map(x => `<button data-a="win" data-id="${x.id}"><b class="b">${esc(x.text)}</b><span class="mut sm">${dm(x.date)} ${x.date.slice(0, 4)}</span></button>`).join("")}</div>${w.length ? "" : `<div class="card"><div class="empty"><b>Halte fest, was geklappt hat</b>Der erste Nutzer, ein starkes Video, ein fertiges Feature. Abgeschlossene Projekte landen von selbst hier.</div></div>`}</section>`;
  }
  return `${topB("ScriptForge")}${quick([["vid", "vid", "Video"], ["moNew", "inn", "Einnahme", 'data-v="in"'], ["moNew", "out", "Ausgabe", 'data-v="out"'], ["win", "star", "Erfolg"]])}${seg("sfv", sfv, [["w", "Woche"], ["v", "Videos"], ["p", "Projekte"], ["g", "Geld"]])}${h}`;
};
const drawSF = () => {
  drawMo(); if (!$("fc")) return; const b = buckets("8"), m = mon(today()), wk = x => x.a === m ? "Diese Woche" : x.t;
  if (sfv === "w") { const q = b.map(x => wSum(x.a)); cols($("fc"), { b, vals: q.map(x => x.n ? x.d / x.n * 100 : 0), min: 100, say: v => Math.round(v) + " Prozent", k: "fw", onSel: x => { const y = q[b.indexOf(x)]; $("fl").textContent = wk(x); $("fv").innerHTML = y.n ? `${y.d}<i>von ${y.n}</i>` : `0<i>geplant</i>`; } }); }
  if (sfv === "v") cols($("fc"), { b, vals: b.map(x => posted(x.a, x.b)), min: 3, say: v => v + " Videos", k: "fv", onSel: (x, v, t) => { $("fl").textContent = wk(x); $("fv").innerHTML = `${t}<i>${t === 1 ? "Video" : "Videos"}</i>`; } });
};
const addForm = (kind, id, ph) => `<form class="add" data-s="${kind}" data-id="${id}"><input aria-label="Hinzufügen" placeholder="${ph}" enterkeyhint="done" maxlength="140" autocomplete="off"><button aria-label="Hinzufügen">${ic(I.plus)}</button></form>`;
const vProj = id => {
  const p = S.sf.projects.find(x => x.id === id); if (!p) return "";
  const n = p.steps.length, d = p.steps.filter(x => x.done).length;
  return `<main><button class="back" data-a="pop">${ic(I.left)}Projekte</button><div class="head"><h1 style="overflow-wrap:anywhere">${esc(p.name)}</h1></div>
  <div><div class="big">${n ? Math.round(d / n * 100) : 0}<i>%</i></div><div class="mut sm">${p.done ? "Abgeschlossen am " + dm(p.done) : n ? `${d} von ${n} Schritten` : "Zerlege das Projekt in kleine Schritte"}</div><div class="bar" style="--w:${n ? d / n * 100 : 0}%;height:6px;border-radius:3px;margin-top:18px"><i></i></div></div>
  <section><div class="sh"><h2>Schritte</h2></div><div class="card">${p.steps.map(x => taskRow(x, p.id)).join("")}${p.done ? "" : addForm("step", p.id, "Nächster Schritt")}</div></section>
  ${p.done ? `<button class="btn q" data-a="projDone" data-id="${p.id}">Wieder öffnen</button>` : `<button class="btn ${n && d === n ? "" : "q"}" data-a="projDone" data-id="${p.id}">${ic(I.tick)}Projekt abschließen</button>`}<button class="btn x" data-a="proj" data-id="${p.id}">Umbenennen oder löschen</button></main>`;
};
const shWk = () => `<h2>${F.id ? "Bearbeiten" : "Jede Woche"}</h2><div class="f"><label for="wt">Was muss passieren?</label><input class="in" id="wt" data-f="text" value="${esc(F.text)}" placeholder="Zum Beispiel: Reel posten" maxlength="80" autocomplete="off"></div><div class="f"><span class="lb">Wie oft pro Woche</span>${step("n", 0, F.n + "×", 1)}</div><div class="f"><span class="lb">Was zählt</span>${seg("wkVid", F.vid ? "1" : "0", [["0", "Selbst abhaken"], ["1", "Gepostete Videos"]])}</div><button class="btn" data-a="wkSave">Speichern</button>${F.id ? `${!F.vid && F.cnt ? `<button class="btn q" data-a="wkMinus">Letzten Haken entfernen</button>` : ""}<button class="btn x" data-a="wkDel">Ab dieser Woche entfernen</button>` : ""}`;
const shVid = () => `<h2>${F.id ? "Video" : "Neues Video"}</h2><div class="f"><label for="vt">Titel</label><input class="in" id="vt" data-f="title" value="${esc(F.title)}" placeholder="Worum geht es?" maxlength="100" autocomplete="off"></div><div class="f"><span class="lb">Stand</span>${seg("vStage", String(F.stage), STG.map((t, i) => [String(i), t]))}</div>${F.more || F.id ? `${F.stage === 3 ? `<div class="f"><label for="vd">Gepostet am</label><input class="in" id="vd" type="date" data-f="date" value="${F.date || today()}" max="${today()}"></div>` : ""}<div class="f"><span class="lb">Plattform</span><div class="wd" style="grid-template-columns:repeat(3,1fr)">${PLAT.map(p => `<button data-a="vPlat" data-v="${p}" aria-pressed="${F.plat.includes(p)}">${p}</button>`).join("")}</div></div><div class="f"><label for="vn">Notiz</label><textarea class="in" id="vn" data-f="note" rows="3" maxlength="2000" placeholder="Hook, Szenen, Text">${esc(F.note)}</textarea></div>` : ""}<button class="btn" data-a="vidSave">Speichern</button>${moreB("Plattform, Tag oder Notiz dazu")}${F.id ? `<button class="btn x" data-a="vidDel">Löschen</button>` : ""}`;
const shProj = () => `<h2>${F.id ? "Projekt" : "Neues Projekt"}</h2><div class="f"><label for="pn">Name</label><input class="in" id="pn" data-f="name" value="${esc(F.name)}" placeholder="Zum Beispiel: Launch vorbereiten" maxlength="60" autocomplete="off"></div><button class="btn" data-a="projSave">${F.id ? "Speichern" : "Anlegen"}</button>${F.id ? `<button class="btn x" data-a="projDel">Projekt löschen</button>` : ""}`;
const shWin = () => `<h2>${F.id ? "Erfolg" : "Neuer Erfolg"}</h2><div class="f"><label for="et">Was hat geklappt?</label><input class="in" id="et" data-f="text" value="${esc(F.text)}" placeholder="Zum Beispiel: Erste zahlende Kundin" maxlength="120" autocomplete="off"></div><div class="f"><label for="ed">Datum</label><input class="in" id="ed" type="date" data-f="date" value="${F.date}" max="${today()}"></div><button class="btn" data-a="winSave">Speichern</button>${F.id ? `<button class="btn x" data-a="winDel">Löschen</button>` : ""}`;
const XS = {
  sfv: d => { moSel = {}; const q = "wvpg"; dir = Math.sign(q.indexOf(d.v) - q.indexOf(sfv)); sfv = d.v; render(true); },
  wk: d => { const w = S.sf.weekly.find(x => x.id === d.id); F = w ? { ...w, cnt: wCount(w, mon(today())) } : { text: "", n: 1, vid: false }; openSheet(shWk); },
  wkVid: d => { F.vid = d.v === "1"; reSheet(); },
  wkTip: d => { const t = TIP.find(x => x[0] === d.t); act("Hinzugefügt", () => S.sf.weekly.push({ id: uid(), text: t[0], n: t[1], vid: !!t[2], from: mon(today()) })); },
  wkSave: () => {
    const text = F.text.trim(), m = mon(today()), { id, n, vid } = F; if (!text) return toast("Schreib noch dazu, was passieren muss."); closeSheet();
    act("Gespeichert", () => {
      const w = S.sf.weekly.find(x => x.id === id);
      if (!w) return S.sf.weekly.push({ id: uid(), text, n, vid, from: m });
      if (w.from < m && (w.n !== n || !!w.vid !== vid)) { /* frühere Wochen behalten ihr altes Ziel */
        const k = uid(); S.sf.weekly.splice(S.sf.weekly.indexOf(w) + 1, 0, { id: k, text, n, vid, from: m }); w.to = add(m, -7); S.sf.wlog.forEach(l => { if (l.w === id && l.date >= m) l.w = k; });
      } else Object.assign(w, { text, n, vid });
    });
  },
  wkDel: () => { const id = F.id, m = mon(today()); closeSheet(); act("Entfernt", () => { const w = S.sf.weekly.find(x => x.id === id); bin("wk", { ...w }, { l: S.sf.wlog.filter(l => l.w === id && l.date >= m) }); S.sf.wlog = S.sf.wlog.filter(l => l.w !== id || l.date < m); if (w.from < m) w.to = add(m, -7); else S.sf.weekly = S.sf.weekly.filter(x => x !== w); }); },
  wkMinus: () => { const id = F.id; closeSheet(); act("Haken entfernt", () => dropTick(id)); },
  wkTick: d => {
    const w = S.sf.weekly.find(x => x.id === d.id), m = mon(today()), c = wCount(w, m);
    if (w.vid) { if (c >= w.n) { sfv = "v"; return render(true); } F = { title: "", stage: 3, date: today(), plat: [], note: "" }; return openSheet(shVid); }
    if (c >= w.n) return act("Wieder offen", () => dropTick(w.id));
    if (c + 1 >= w.n) just = w.id; const q = wSum(m);
    act(q.d + 1 === q.n ? "Woche komplett. Stark." : c + 1 >= w.n ? "Geschafft" : `${c + 1} von ${w.n}`, () => S.sf.wlog.push({ id: uid(), w: w.id, date: today() }));
  },
  vid: d => { const v = S.sf.videos.find(x => x.id === d.id); F = v ? { ...v, plat: [...v.plat] } : { title: "", stage: 0, date: "", plat: [], note: "" }; openSheet(shVid); },
  vStage: d => { F.stage = +d.v; if (F.stage === 3 && !F.date) F.date = today(); reSheet(); }, vPlat: d => { F.plat = F.plat.includes(d.v) ? F.plat.filter(x => x !== d.v) : [...F.plat, d.v]; reSheet(); },
  vidSave: () => { const v = { id: F.id || uid(), title: F.title.trim(), stage: F.stage, date: F.stage === 3 ? F.date || today() : "", plat: PLAT.filter(p => F.plat.includes(p)), note: F.note.trim() }; if (!v.title) return toast("Gib dem Video noch einen Titel."); if (v.date > today()) return toast("Dieser Tag liegt noch vor dir."); closeSheet(); act(v.stage === 3 ? "Gepostet. Weiter so." : "Gespeichert", () => { const i = S.sf.videos.findIndex(x => x.id === v.id); if (i < 0) S.sf.videos.push(v); else S.sf.videos[i] = v; }); },
  vidNext: d => { const v = S.sf.videos.find(x => x.id === d.id); act(v.stage === 2 ? "Gepostet. Weiter so." : "Jetzt bei: " + STG[v.stage + 1], () => { v.stage++; if (v.stage === 3) v.date = today(); }); },
  vidDel: () => { const id = F.id; closeSheet(); act("Video gelöscht", () => { S.sf.videos = S.sf.videos.filter(x => x.id !== id); }); },
  proj: d => { const p = S.sf.projects.find(x => x.id === d.id); F = p ? { id: p.id, name: p.name } : { name: "" }; openSheet(shProj); },
  projOpen: d => { pushed = "p:" + d.id; const p = $("push"); p.innerHTML = vProj(d.id); p.scrollTop = 0; p.classList.add("on"); lay(); },
  projSave: () => { const n = F.name.trim(), id = F.id || uid(), neu = !F.id; if (!n) return toast("Gib dem Projekt noch einen Namen."); closeSheet(); act(neu ? null : "Gespeichert", () => { if (neu) S.sf.projects.push({ id, name: n, steps: [] }); else S.sf.projects.find(x => x.id === id).name = n; }); if (neu) XS.projOpen({ id }); },
  projDel: () => { const id = F.id; closeSheet(); act("Projekt gelöscht", () => { S.sf.projects = S.sf.projects.filter(x => x.id !== id); }); },
  projDone: d => { const p = S.sf.projects.find(x => x.id === d.id); if (p.done) return act("Projekt wieder offen", () => { p.done = null; S.sf.wins = S.sf.wins.filter(w => w.p !== p.id); }); pushed = null; $("push").classList.remove("on"); lay(); act("Abgeschlossen und bei den Erfolgen", () => { p.done = today(); S.sf.wins.push({ id: uid(), p: p.id, text: p.name + " abgeschlossen", date: today() }); }); },
  stepTick: d => { const x = S.sf.projects.find(p => p.id === d.p).steps.find(q => q.id === d.id); if (!x.done) just = x.id; act(null, () => { x.done = x.done ? null : today(); }); },
  stepDel: d => act("Schritt gelöscht", () => { const p = S.sf.projects.find(q => q.id === d.p); p.steps = p.steps.filter(x => x.id !== d.id); }),
  win: d => { const w = S.sf.wins.find(x => x.id === d.id); F = w ? { ...w } : { text: "", date: today() }; openSheet(shWin); },
  winSave: () => { const w = { ...F, id: F.id || uid(), text: F.text.trim() }; if (!w.text) return toast("Schreib noch dazu, was geklappt hat."); if (!w.date) return toast("Wähle noch ein Datum."); closeSheet(); act("Festgehalten", () => { S.sf.wins = S.sf.wins.filter(x => x.id !== w.id).concat(w); }); },
  winDel: () => { const id = F.id; closeSheet(); act("Erfolg gelöscht", () => { S.sf.wins = S.sf.wins.filter(x => x.id !== id); }); }
};
const dropTick = id => { const m = mon(today()), l = S.sf.wlog.filter(x => x.w === id && x.date >= m).pop(); S.sf.wlog = S.sf.wlog.filter(x => x !== l); };

/* ---------- Mehr ---------- */
const vMore = () => {
  const ser = S.plan.filter(p => !p.date && (!p.to || p.to >= today()));
  return `${brand("", "sideOff")}${demoNote()}
  <section style="margin-top:0"><div class="sh"><h2>Wochenplan</h2><button data-a="newSer">Neu</button></div><div class="card">${ser.length ? ser.sort((a, b) => A.indexOf(ar(a.area)) - A.indexOf(ar(b.area))).map(p => `<button class="row tap" data-a="editSer" data-id="${p.id}">${ico(p.area)}<span class="t"><b class="b ell">${esc(nameOf(p))}</b><span class="mut sm num">${p.days.length === 7 ? "Täglich" : p.days.map(d => WD[d]).join(", ")} · ${hm(p.dur)}</span></span>${ic(I.right, "chev")}</button>`).join("") : `<div class="empty"><b>Noch kein fester Plan</b>Lege fest, was jede Woche wiederkommt.</div>`}</div></section>
  <section><div class="sh"><h2>Ziele</h2></div><div class="card">${link("goals", "target", "Wochenziele", hm(A.reduce((n, a) => n + goal(a.id), 0)) + " pro Woche")}${link("exam", "abi", "Prüfung eintragen", S.exams.length ? S.exams.length + (S.exams.length === 1 ? " eingetragen" : " eingetragen") : "Mit Countdown auf der Startseite")}</div></section>
  <section><div class="sh"><h2>Daten</h2></div><div class="card">${link("ics", "cal", "In den iPhone-Kalender", "Ganztägig, mit Erinnerung um 8 Uhr")}${link("binOpen", "back", "Zuletzt gelöscht", S.trash.length ? `${S.trash.length} ${S.trash.length === 1 ? "Eintrag" : "Einträge"} zum Zurückholen` : "30 Tage lang zurückholen")}${link("backup", "save", "Sicherung speichern", "Alles in einer Datei")}${link("restore", "load", "Sicherung laden", "Ersetzt die aktuellen Daten")}${link("wipe", "trash", "Alles löschen", "Plan, Einträge und ScriptForge")}</div><p class="mut xs" style="margin:12px 4px 0">Deine Daten liegen nur auf diesem Gerät. Sichere sie ab und zu, zum Beispiel in iCloud Drive.</p></section>`;
};

/* ---------- Bereich ---------- */
const vArea = id => {
  if (id === "reg") return vReg();
  const a = ar(id), t = today(), up = []; for (let i = 0; i < 14 && up.length < 4; i++) occ(add(t, i)).filter(o => o.area === id && !o.log).forEach(o => up.length < 4 && up.push(o));
  const td = occ(t).find(o => o.area === id && !o.log), ls = S.log.filter(l => l.area === id).sort((x, y) => x.date < y.date ? -1 : x.date > y.date ? 1 : 0).slice(-6).reverse(), ea = avgE(rated(add(t, -83), t, id));
  const tasks = S.tasks.filter(x => x.area === id), op = tasks.filter(x => !x.done), dn = tasks.filter(x => x.done).slice(-5).reverse(), ms = S.metrics.filter(q => q.area === id && !(id === "tt" && q === ttrM()));
  const todo = `<section><div class="sh"><h2>${id === "tt" ? "Das will ich üben" : "Aufgaben"}</h2><span class="mut sm">${op.length ? op.length + " offen" : ""}</span></div><div class="card">${op.concat(dn).map(taskRow).join("")}${addForm("task", id, { sf: "Zum Beispiel: Exportfehler beheben", abi: "Zum Beispiel: Analysis wiederholen", tt: "Zum Beispiel: kurzer Aufschlag" }[id] || "Neue Aufgabe")}</div></section>`;
  const last = `${ls.length ? `<section><div class="sh"><h2>Letzte Einheiten</h2><span class="mut sm">${ea ? "im Schnitt " + n1(ea) + " von 5" : ""}</span></div><div class="card">${ls.map(l => `<button class="row flat tap" data-a="open" data-k="${esc(l.ref && byKey(l.ref) ? l.ref : "L" + l.id)}"><span class="t"><b class="b ell">${esc(nameOf(l))}</b><span class="mut sm num">${l.date === t ? "Heute" : dk(l.date)} · ${hm(l.min)}</span></span>${l.eff ? eb(l.eff) : `<span class="mut sm">Bewerten</span>`}</button>`).join("")}</div></section>` : ""}`;
  const next = `<section><div class="sh"><h2>Als Nächstes</h2></div><div class="card">${up.length ? up.map(o => `<button class="row flat tap" data-a="open" data-k="${esc(o.key)}"><span class="t"><b class="b ell">${esc(nameOf(o))}</b><span class="mut sm num">${o.date === t ? "Heute" : o.date === add(t, 1) ? "Morgen" : dk(o.date)}</span></span><span class="r">${hm(o.dur)}</span></button>`).join("") : `<div class="empty">In den nächsten zwei Wochen ist nichts geplant.</div>`}</div></section>`;
  if (id === "tt") return `${topB("Tischtennis")}
  ${quick([["gmNew", "tt", "Spiel"], ["ptNew", "stat", "TTR"], ["noteNew", "edit", "Notiz"], S.timer ? ["timerOpen", "play", "Timer"] : ["free", "play", "Training", 'data-id="tt"']])}
  ${ttCard()}${ttGames()}
  ${todo.replace(/<\/section>$/, () => ttMore("tech") + "</section>")}
  <section><div class="sh"><h2>Trainingszeit</h2></div><div class="mut sm" id="al"></div><div class="big" id="av"></div><div class="cols" id="ac"></div></section>
  ${ttAll ? `${ttMore()}<section><div class="sh"><h2>Weitere Messwerte</h2></div>${ms.length ? `<div class="tiles">${ms.map(mTile).join("")}</div><div style="height:10px"></div>` : ""}${sugs(id)}</section>${last}${next}` : `<button class="btn q" style="margin-top:30px" data-a="ttMehr">Notizen und mehr anzeigen</button>`}`;
  return `<main><button class="back" data-a="pop">${ic(I.left)}Zurück</button><div class="head" style="display:flex;align-items:center;gap:14px">${ico(id)}<h1>${a.full}</h1></div>
  <div><div class="mut sm" id="al"></div><div class="big" id="av"></div><div class="cols" id="ac"></div></div>
  <div><button class="pill" data-a="free" data-id="${id}"><span class="go">${ic(I.play)}</span><span class="t"><b>Jetzt starten</b><span>${td ? esc(nameOf(td)) + ", " + hm(td.dur) + " geplant" : "Timer ohne Plan"}</span></span>${ic(I.right)}</button></div>
  ${id === "abi" ? `<section><div class="sh"><h2>Prüfungen</h2><button data-a="exam">Neu</button></div><div class="card">${S.exams.length ? S.exams.slice().sort((x, y) => x.date < y.date ? -1 : 1).map(e => `<button class="row flat tap" data-a="exam" data-id="${e.id}"><span class="t"><b class="b ell">${esc(e.name)}</b><span class="mut sm">${dl(e.date)}</span></span><span class="r">${e.date < t ? "vorbei" : inDays(e.date)}</span></button>`).join("") : `<div class="empty"><b>Noch keine Prüfung</b>Trag deine Termine ein, dann zählt Rise die Tage.</div>`}</div></section>` : ""}
  ${id === "kraft" ? `<section><div class="sh"><h2>Kraftwerte</h2><button data-a="lift">Neue Übung</button></div><div class="card">${S.lifts.length ? S.lifts.map(l => { const s = liftDays(l), q = s[s.length - 1], f = s[0]; return `<button class="row flat tap" data-a="liftOpen" data-id="${l.id}"><span class="t"><b class="b ell">${esc(l.name)}</b><span class="mut sm">${q ? kg(q.kg) + " kg × " + q.reps + ", " + dm(q.date) : "Noch kein Satz"}</span></span>${s.length > 1 ? spark(s.slice(-10).map(x => x.e), G) : ""}<span class="r">${q ? nf(Math.round(q.e)) + " kg" : ""}${s.length > 1 ? `<small>${q.e >= f.e ? "+" : "−"}${nf(Math.abs(Math.round(q.e - f.e)))} kg</small>` : ""}</span></button>`; }).join("") : `<div class="empty"><b>Noch keine Übung</b>Trag Gewicht und Wiederholungen ein und sieh deine Kurve.</div>`}</div>${S.lifts.length ? `<p class="mut xs" style="margin:10px 4px 0">Rechts: geschätztes Maximum für eine Wiederholung</p>` : ""}</section>` : ""}
  <section><div class="sh"><h2>Messwerte</h2>${ms.length ? `<button data-a="metNew" data-id="${id}">Neu</button>` : ""}</div>${ms.length ? `<div class="tiles">${ms.map(mTile).join("")}</div>` : sugs(id)}</section>
  ${last}
  ${todo}
  ${next}</main>`;
};
const taskRow = (x, p) => (p = typeof p === "string" ? p : "",  `<div class="row flat ${x.done ? "done" : ""} ${just === x.id ? "just" : ""}"><span class="t"><b style="font-weight:450;overflow-wrap:anywhere;${x.done ? "text-decoration:line-through" : ""}">${esc(x.text)}</b></span>${x.done ? `<button class="mut" data-a="${p ? "stepDel" : "taskDel"}" data-p="${p}" data-id="${x.id}" aria-label="Aufgabe löschen" style="width:40px;height:44px;display:grid;place-items:center">${ic(I.trash)}</button>` : ""}<button class="chk" data-a="${p ? "stepTick" : "task"}" data-p="${p}" data-id="${x.id}" aria-pressed="${!!x.done}" aria-label="Aufgabe erledigt"><span><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span></button></div>`);
const e1 = s => s.reps <= 1 ? s.kg : s.kg * (1 + s.reps / 30);
const liftDays = l => { const m = {}; l.sets.forEach(s => { const e = e1(s); if (!m[s.date] || e > m[s.date].e) m[s.date] = { ...s, e }; }); return Object.values(m).sort((a, b) => a.date < b.date ? -1 : 1); };
const spark = (v, c) => { const a = Math.min(...v), b = Math.max(...v), P = v.map((x, i) => [3 + i / (v.length - 1) * 58, 24 - (b > a ? (x - a) / (b - a) : .5) * 20]), e = P[P.length - 1]; return `<svg width="66" height="28" aria-hidden="true"><path d="${curve(P)}" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"/><circle cx="${e[0]}" cy="${e[1]}" r="3" fill="${c}"/></svg>`; };
const drawArea = (id = pushed) => { if (!id || id[0] === "p") return; if (id === "reg") return drawReg(); if (id === "tt") drawTtr(); cols($("ac"), { b: buckets("12"), ids: [id], goal: goal(id), k: "a" + id, onSel: (x, v, t) => { $("al").textContent = x.a === mon(today()) ? "Diese Woche" : x.t; $("av").innerHTML = big(t); } }); };

/* ---------- Zeichnen ---------- */
const T = [["home", "Heute", "home"], ["stat", "Fortschritt", "stat"], ["", "Neu", "plus"], ["sf", "ScriptForge", "sf"], ["tt", "Tischtennis", "tt"]];
const render = enter => {
  const y0 = scrollY, v = $("view"), s1 = enter ? null : snap(v), s2 = pushed ? snap($("push")) : null;
  v.innerHTML = { home: vHome, sf: vSF, stat: vStat, tt: () => vArea("tt") }[tab]();
  v.classList.toggle("enter", !!enter); if (enter) { v.style.setProperty("--ex", dir * 26 + "px"); v.style.setProperty("--ey", dir ? "0px" : "12px"); dir = 0; }
  $("tabs").innerHTML = T.map(([k, l, i]) => k ? `<button data-a="tab" data-v="${k}" ${k === tab ? 'aria-current="page"' : ""}>${ic(I[i])}${l}</button>` : `<button class="fab" data-a="new" aria-label="Neue Einheit"><span>${ic(I.plus)}</span></button>`).join("");
  $("tabs").classList.toggle("hop", !!enter);
  if (tab === "home") drawHero(enter);
  if (tab === "stat") drawStat(enter);
  if (tab === "sf") drawSF();
  if (tab === "tt") drawArea("tt");
  if (sideOn) { const y = $("side").scrollTop; $("side").innerHTML = vMore(); $("side").scrollTop = y; }
  if (!enter && scrollY !== y0) scrollTo({ top: y0, behavior: "instant" });
  slide(v, true); if (s1) morph(v, s1);
  if (pushed) { const h = pushed[0] === "p" ? vProj(pushed.slice(2)) : vArea(pushed); if (h) { const y = $("push").scrollTop; $("push").innerHTML = h; drawArea(); $("push").scrollTop = y; morph($("push"), s2); } else { pushed = null; $("push").classList.remove("on"); lay(); } }
  mini();
};
/* Spalte von links, geht über "Rise" auf. Blätter liegen darüber */
let sideOn = false;
{ const d = document.createElement("div"); d.innerHTML = `<div class="dim sd" id="sdim" data-a="sideOff"></div><div class="side" id="side" role="dialog" aria-modal="true" aria-label="Menü" inert></div>`; $("dim").before(...d.children); }
const side = on => { if (sideOn === on) return; sideOn = on; const p = $("side"); if (on) { p.innerHTML = vMore(); p.scrollTop = 0; } p.classList.toggle("on", on); $("sdim").classList.toggle("on", on); document.body.classList.toggle("so", on); lay(); (on ? p : $("view")).querySelector(".brand button")?.focus({ preventScroll: true }); };
const lay = () => { const s = $("sheet").classList.contains("on"), t = $("timer").classList.contains("on"), o = !$("ob").hidden; document.body.classList.toggle("lock", s || t || o || !!pushed || sideOn); document.body.classList.toggle("pu", !!pushed); $("root").inert = s || t || o || !!pushed || sideOn; $("side").inert = s || t || o || !sideOn; $("push").inert = s || t || !pushed; $("ob").inert = s; $("sheet").inert = !s || (t && !fin); $("timer").inert = !t || s; document.body.classList.toggle("ov", !!fin); };
/* Papierkorb: act() vergleicht vorher und nachher, so landet alles Gelöschte hier. 30 Tage */
const TL = ["reg", "log", "plan", "tasks", "exams", "lifts", "metrics", "sess", "games", "sf.videos", "sf.projects", "sf.wins", "sf.money"], TN = [["metrics", "vals"], ["lifts", "sets"], ["sf.projects", "steps"]];
const tl = (o, k) => k.split(".").reduce((q, n) => q?.[n], o) || [];
const bin = (k, x, e) => S.trash.push({ id: uid(), at: Date.now(), k, x, ...e });
const sweep = o => {
  TL.forEach(k => { const has = new Set(tl(S, k).map(x => x.id)); tl(o, k).forEach(x => { if (!has.has(x.id) && !(k === "sf.wins" && x.p)) bin(k, x); }); });
  TN.forEach(([k, n]) => tl(S, k).forEach(q => { const w = tl(o, k).find(x => x.id === q.id); if (!w || w[n].length < q[n].length) return; const has = new Set(q[n].map(x => x.id)); w[n].forEach(x => { if (!has.has(x.id) && !x.g && !x.r && !(n === "vals" && q[n].some(y => y.date === x.date))) bin(n, x, { p: q.id }); }); }));
};
const TD = {
  reg: x => [rgN(x), `${hm(x.min)} · ${dk(x.date)}`],
  log: x => [nameOf(x), `${hm(x.min)} · ${dk(x.date)}`], plan: x => [nameOf(x), x.date ? `Geplant für ${dk(x.date)}` : `Serie, ${hm(x.dur)}`], tasks: x => [x.text, "Aufgabe"], exams: x => [x.name, `Prüfung am ${dm(x.date)}`], lifts: x => [x.name, `Übung, ${x.sets.length} ${x.sets.length === 1 ? "Satz" : "Sätze"}`], metrics: x => [x.name, `Messwert, ${x.vals.length} ${x.vals.length === 1 ? "Wert" : "Werte"}`],
  sess: x => [[...x.good, ...x.work].join(", ") || x.memo || "Notiz", `Notiz vom ${dm(x.date)}`], games: x => [`Spieltag ${gRes(x)}`, dk(x.date)], gm: x => [x.w ? "Gewonnenes Spiel" : "Verlorenes Spiel", dk(x.date)], "sf.videos": x => [x.title, "Video"], "sf.projects": x => [x.name, "Projekt"], "sf.wins": x => [x.text, "Erfolg"], "sf.money": x => [x.text || (x.type === "in" ? "Einnahme" : "Ausgabe"), `${eur(x.amt)} € · ${dm(x.date)}`],
  vals: (x, t) => { const q = S.metrics.find(y => y.id === t.p); return [q ? q.name : "Messwert", `${kg(x.v)}${q?.unit ? " " + q.unit : ""} · ${dm(x.date)}`]; }, sets: (x, t) => [S.lifts.find(y => y.id === t.p)?.name || "Satz", `${kg(x.kg)} kg × ${x.reps} · ${dm(x.date)}`], steps: x => [x.text, "Projektschritt"], skip: x => [x.name, `Ausgefallen am ${dk(x.date)}`], ser: x => [x.name, "Beendete Serie"], wk: x => [x.text, "Jede Woche"]
};
const back = t => {
  const { k, x } = t, put = (l, y = x) => { if (!l.some(q => q.id === y.id)) l.push(y); };
  if (k === "log") { if (x.ref) { if (S.ov[x.ref]?.del) delete S.ov[x.ref]; S.log = S.log.filter(l => l.ref !== x.ref); } put(S.log); }
  else if (k === "games" || k === "gm") { const l = k === "gm" ? [{ t: x.t, w: x.w }] : x.list; if (k === "games" && !S.games.some(g => g.date === x.date)) { S.games.push({ ...x, list: [], diff: 0 }); } if (ttrM()) ttPlay(x.date, l); else { let g = S.games.find(y => y.date === x.date); if (!g) S.games.push(g = { id: uid(), date: x.date, own: null, k: null, diff: 0, list: [] }); g.list.push(...l); } }
  else if (TL.includes(k)) put(tl(S, k));
  else if (k === "skip") { if (x.o) S.ov[x.key] = x.o; else delete S.ov[x.key]; }
  else if (k === "ser") { const p = S.plan.find(q => q.id === x.id); if (!p) return false; p.to = x.to; }
  else if (k === "wk") { S.sf.weekly = S.sf.weekly.filter(w => w.id !== x.id).concat(x); t.l.forEach(l => put(S.sf.wlog, l)); }
  else {
    const q = tl(S, { vals: "metrics", sets: "lifts", steps: "sf.projects" }[k]).find(y => y.id === t.p); if (!q) return false;
    if (k === "vals") { if (q === ttrM()) { ttPut(x); ttFlow(); } else q.vals = q.vals.filter(y => y.date !== x.date).concat(x).sort((a, b) => a.date < b.date ? -1 : 1); } else { put(q[k]); if (k === "sets") q.sets.sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : 0); }
  }
  return true;
};
const shBin = () => { const l = S.trash.slice().reverse(); return `<h2>Zuletzt gelöscht</h2><p class="mut sm" style="margin-top:4px">Hier bleibt alles 30 Tage lang, dann verschwindet es.</p><div class="card" style="margin-top:18px">${l.length ? l.map(t => { const [a, b] = TD[t.k](t.x, t), n = gap(ds(new Date(t.at)), today()); return `<div class="row flat bn"><span class="t"><b class="b ell">${esc(a)}</b><span class="mut sm ell">${esc(b)}</span><span class="mut xs">${t.n ? t.n + ", " : ""}${n < 1 ? "heute" : n === 1 ? "gestern" : `vor ${n} Tagen`} gelöscht</span></span><button class="nx" data-a="binBack" data-id="${t.id}" aria-label="${esc(a)} zurückholen">Zurückholen</button></div>`; }).join("") : `<div class="empty"><b>Nichts gelöscht</b>Wenn du etwas löschst, kannst du es hier zurückholen.</div>`}</div><button class="btn q" data-a="close">Fertig</button>`; };
const act = (msg, fn, und = true) => { const prev = JSON.stringify(S); fn(); sweep(JSON.parse(prev)); save(); render(); if (sheetFn) reSheet(); if (msg) toast(msg, und && (() => { S = JSON.parse(prev); save(); render(); if (sheetFn) reSheet(); })); just = null; };
let tt = 0, tu = null;
const toast = (m, u) => { const e = $("toast"); tu = u; e.innerHTML = `<span>${esc(m)}</span>${u ? `<button data-a="undo">Rückgängig</button>` : `<span style="width:12px"></span>`}`; e.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => e.classList.remove("on"), u ? 4500 : 3200); };

/* ---------- Blatt ---------- */
let opener = null;
const openSheet = fn => { if (!sheetFn) opener = document.activeElement; sheetFn = fn; $("sb").classList.add("fresh"); $("sb").innerHTML = fn(); $("sb").scrollTop = 0; $("sheet").style.transform = ""; $("sheet").classList.add("on"); $("dim").classList.add("on"); lay(); slide($("sb")); after(); };
const reSheet = () => { const s = $("sb").scrollTop, h = sheetFn(); if (!h) return closeSheet(); const o = snap($("sb")); $("sb").classList.remove("fresh"); $("sb").innerHTML = h; $("sb").scrollTop = s; slide($("sb"), true); morph($("sb"), o); after(); };
const closeSheet = () => { flush(); rq = []; document.activeElement?.blur?.(); sheetFn = null; $("sheet").classList.remove("on"); $("sheet").style.transform = ""; $("dim").classList.remove("on"); lay(); opener?.isConnected && opener.focus({ preventScroll: true }); };
const after = () => { if (F.lift && $("lc1")) drawLift(); if (F.mid) drawMet(); };
{ let y0 = null, t0 = 0, dy = 0; const g = $("grab"), s = $("sheet");
  g.onpointerdown = e => { y0 = e.clientY; t0 = e.timeStamp; dy = 0; g.setPointerCapture(e.pointerId); s.classList.add("drag"); };
  g.onpointermove = e => { if (y0 == null) return; dy = Math.max(0, e.clientY - y0); s.style.transform = `translateY(${dy}px)`; };
  g.onpointerup = g.onpointercancel = e => { if (y0 == null) return; y0 = null; s.classList.remove("drag"); if (dy > 110 || dy / Math.max(1, e.timeStamp - t0) > .5) closeSheet(); else s.style.transform = ""; }; }

const shOpen = () => {
  const o = byKey(F.k); if (!o) return "";
  const a = ar(o.area), fut = o.date > today(), tk = S.tasks.filter(x => x.area === o.area && !x.done).slice(0, 4), run = S.timer && S.timer.key === o.key;
  return `<div style="display:flex;gap:14px;align-items:center">${ico(o.area)}<div style="flex:1"><h2 style="overflow-wrap:anywhere">${esc(nameOf(o))}</h2></div></div>
  <div class="card" style="margin-top:18px">${[["Tag", o.date === today() ? "Heute" : dk(o.date)], ...(o.log?.real ? [["Gestartet", o.log.start + " Uhr"]] : []), ...(o.free ? [] : [["Geplant", hm(o.dur)]])].map(([l, v]) => `<div class="row flat"><span class="t mut">${l}</span><span class="r num">${v}</span></div>`).join("")}</div>
  ${o.note ? `<p style="margin:16px 2px 0;white-space:pre-wrap;overflow-wrap:anywhere">${esc(o.note)}</p>` : ""}
  ${o.log ? `<div class="f"><span class="lb">Tatsächliche Dauer</span>${step("logmin", 0, hm(o.log.min), 5)}</div>${o.log.pz ? `<p class="mut sm" style="margin:10px 2px 0">Dazu ${hm(o.log.pz)} Pause</p>` : ""}${rateBox(o.log)}${o.area === "tt" ? noteRow(o.log) : ""}` : ""}
  ${tk.length && !o.log ? `<div class="f"><span class="lb">${o.area === "tt" ? "Das willst du üben" : "Offene Aufgaben"}</span><div class="card">${tk.map(taskRow).join("")}</div></div>` : ""}
  ${o.free ? `<button class="btn" data-a="close">Fertig</button><button class="btn x" data-a="logDel" data-id="${o.log.id}">Eintrag löschen</button>` : `
  ${o.log ? `<button class="btn q" style="margin-top:24px" data-a="tick" data-k="${esc(o.key)}">Doch nicht erledigt</button>` : `<div class="${o.date === today() ? "pair" : ""}">${o.date === today() ? `<button class="btn" data-a="${run ? "timerOpen" : "start"}" data-k="${esc(o.key)}">${ic(I.play)}${run ? "Zum Timer" : "Starten"}</button>` : ""}<button class="btn ${o.date === today() ? "q" : ""}" ${o.date === today() ? 'style="margin-top:24px"' : ""} data-a="${fut ? "edit" : "tick"}" data-k="${esc(o.key)}">${fut ? "Bearbeiten" : ic(I.tick) + "Erledigt"}</button></div>`}
  ${fut && !o.log ? "" : `<button class="btn q" data-a="edit" data-k="${esc(o.key)}">Bearbeiten</button>`}<button class="btn x" data-a="skip" data-k="${esc(o.key)}">${S.plan.find(p => p.id === o.pid)?.date ? "Löschen" : "An diesem Tag ausfallen lassen"}</button>`}`;
};

const newF = x => ({ mode: "plan", rep: "once", area: "ath", title: "", date: today(), dur: 60, days: [], note: "", scope: "one", ...x });
const shEdit = () => {
  const ed = !!F.pid, a = ar(F.area), ser = F.rep === "week", one = ed && F.series && F.scope === "one";
  return `<h2>${ed ? "Bearbeiten" : F.mode === "log" ? "Nachtragen" : "Neue Einheit"}</h2>
  ${!ed && !F.lockSer ? `<div class="f">${seg("fmode", F.mode, [["plan", "Planen"], ["log", "Schon gemacht"]])}</div>` : ""}
  ${ed && F.series && !F.lockSer ? `<div class="f"><span class="lb">Änderung gilt für</span>${seg("fscope", F.scope, [["one", "Nur " + dk(F.date0)], ["all", "Ab dann immer"]])}</div>` : ""}
  <div class="f">${area5("farea", F.area)}</div>
  <div class="f"><label for="ft">Titel</label><input class="in" id="ft" data-f="title" value="${esc(F.title)}" placeholder="${{ ath: "Sprints, Mobility", kraft: "Oberkörper", abi: "Fach oder Thema", tt: "Vereinstraining", sf: "Woran arbeitest du?" }[a.id]}" maxlength="80" autocomplete="off"></div>
  ${F.mode === "plan" && !one && !F.lockSer && !(ed && F.series) ? `<div class="f">${seg("frep", F.rep, [["once", "Einmal"], ["week", "Jede Woche"]])}</div>` : ""}
  ${F.mode === "plan" && ser && !one ? `<div class="f"><span class="lb">Tage</span>${days("fday", F.days)}</div>` : `<div class="f"><label for="fd">Datum</label><input class="in" id="fd" type="date" data-f="date" value="${F.date}" ${F.mode === "log" ? `max="${today()}"` : ""}></div>`}
  <div class="f"><span class="lb">Dauer</span>${step("dur", 0, hm(F.dur), 15)}</div>
  ${F.mode === "plan" ? `<div class="f"><label for="fn">Notiz</label><textarea class="in" id="fn" data-f="note" rows="2" maxlength="600">${esc(F.note)}</textarea></div>` : ""}
  <button class="btn" data-a="fsave">${ed ? "Speichern" : F.mode === "log" ? "Eintragen" : "Einplanen"}</button>
  ${ed && F.series && !one ? `<button class="btn x" data-a="serDel">Serie beenden</button>` : ""}`;
};
const saveF = () => {
  const f = { area: F.area, title: F.title.trim(), dur: F.dur, note: (F.note || "").trim() };
  if (!F.date) return toast("Wähle noch ein Datum.");
  if (F.mode === "log") { if (F.date > today()) return toast("Dieser Tag liegt noch vor dir."); closeSheet(); const id = uid(); askRate(id); return act("Eingetragen", () => S.log.push({ id, area: f.area, title: f.title, date: F.date, min: f.dur })); }
  const ser = F.rep === "week", one = F.pid && F.series && F.scope === "one";
  if (ser && !one && !F.days.length) return toast("Wähle mindestens einen Tag.");
  const dy = [...F.days].sort(), p = S.plan.find(x => x.id === F.pid);
  closeSheet();
  if (!one && !ser || one) day = F.date;
  act(F.pid ? "Gespeichert" : "Eingeplant", () => {
    const mv = (from, to, dt) => { const l = S.log.find(x => x.ref === from); if (l) { l.ref = to; l.date = dt; l.area = f.area; l.title = f.title; } if (S.timer && S.timer.key === from) S.timer.key = to; };
    if (!p) S.plan.push({ id: uid(), ...f, ...(ser ? { days: dy, from: today() } : { date: F.date }) });
    else if (one) {
      const k = p.id + "@" + F.date0;
      if (F.date === F.date0) { S.ov[k] = f; mv(k, k, F.date); }
      else { const id = uid(); S.plan.push({ id, ...f, date: F.date }); mv(k, id + "@" + F.date, F.date); S.ov[k] = { del: true }; }
    } else if (F.series) {
      const ok = p.id + "@" + F.date0; if (S.ov[ok] && !S.ov[ok].del) delete S.ov[ok];
      if (p.from >= F.date0) Object.assign(p, f, { days: dy });
      else { /* Vergangenes bleibt, wie es war: Serie teilen */
        const id = uid(); S.plan.push({ id, ...f, days: dy, from: F.date0, ...(p.to ? { to: p.to } : {}) }); p.to = add(F.date0, -1);
        for (const k of Object.keys(S.ov)) { const [q, dt] = k.split("@"); if (q === p.id && dt >= F.date0) { S.ov[id + "@" + dt] = S.ov[k]; delete S.ov[k]; } }
        S.log.forEach(l => { if (l.ref && l.ref.startsWith(p.id + "@") && l.date >= F.date0) l.ref = id + "@" + l.date; });
        if (S.timer && S.timer.key && S.timer.key.startsWith(p.id + "@")) S.timer.key = id + "@" + S.timer.key.split("@")[1];
      }
    } else {
      const k = p.id + "@" + p.date; Object.assign(p, f);
      if (ser) { p.from = F.date; p.days = dy; delete p.date; } else { p.date = F.date; mv(k, p.id + "@" + F.date, F.date); }
    }
  });
};

const shGoals = () => `<h2>Wochenziele</h2><p class="mut sm" style="margin-top:6px">Ohne eigenes Ziel zählt, was dein Wochenplan vorsieht.</p>${A.map(a => `<div class="f"><span class="lb" style="display:flex;justify-content:space-between"><span style="color:var(--ink)">${a.name}</span><span>${S.goals[a.id] == null ? "aus dem Plan" : "Plan: " + hm(planWeek(a.id))}</span></span>${step("goal:" + a.id, 0, hm(goal(a.id)), 30)}</div>`).join("")}<button class="btn" data-a="close">Fertig</button>${Object.keys(S.goals).length ? `<button class="btn q" data-a="goalsPlan">Alle aus dem Plan übernehmen</button>` : ""}`;
const shExam = () => `<h2>${F.id ? "Prüfung" : "Neue Prüfung"}</h2><div class="f"><label for="xn">Fach</label><input class="in" id="xn" data-f="name" value="${esc(F.name)}" placeholder="Zum Beispiel: Deutsch schriftlich" maxlength="60" autocomplete="off"></div><div class="f"><label for="xd">Datum</label><input class="in" id="xd" type="date" data-f="date" value="${F.date}"></div><button class="btn" data-a="examSave">Speichern</button>${F.id ? `<button class="btn x" data-a="examDel">Löschen</button>` : ""}`;
const shLift = () => `<h2>Neue Übung</h2><div class="f"><label for="ln">Name</label><input class="in" id="ln" data-f="name" value="${esc(F.name)}" placeholder="Zum Beispiel: Kniebeuge" maxlength="40" autocomplete="off"></div><button class="btn" data-a="liftSave">Anlegen</button>`;
const shLiftOpen = () => {
  const l = S.lifts.find(x => x.id === F.lift); if (!l) return "";
  const s = liftDays(l), q = s[s.length - 1];
  return `<h2 style="overflow-wrap:anywhere">${esc(l.name)}</h2>${q ? `<div style="margin-top:14px"><div class="mut sm" id="ll"></div><div class="big" id="lv" style="font-size:38px"></div></div>` : ""}${s.length > 1 ? `<div class="plot" id="lc1" style="margin-inline:-20px"></div>` : ""}
  <div class="two f"><div><span class="lb">Gewicht</span>${step("kg", 0, kg(F.kg) + " kg", 2.5)}</div><div><span class="lb">Wiederholungen</span>${step("reps", 0, F.reps, 1)}</div></div><button class="btn" style="margin-top:16px" data-a="setAdd">Satz eintragen</button>
  ${l.sets.length ? `<div class="f"><span class="lb">Letzte Sätze</span><div class="card">${l.sets.slice(-6).reverse().map(x => `<div class="row flat"><span class="t num">${kg(x.kg)} kg × ${x.reps}</span><span class="mut sm">${dm(x.date)}</span><button class="mut" data-a="setDel" data-id="${x.id}" aria-label="Satz löschen" style="width:40px;height:44px;display:grid;place-items:center">${ic(I.trash)}</button></div>`).join("")}</div></div>` : ""}
  <button class="btn x" data-a="liftDel">Übung löschen</button>`;
};
const drawLift = () => {
  const l = S.lifts.find(x => x.id === F.lift), el = $("lc1"); if (!l || !el) return;
  const s = liftDays(l).slice(-24), W = el.clientWidth, H = 170, v = s.map(x => x.e), a = Math.min(...v), b = Math.max(...v), g0 = gap(s[0].date, s[s.length - 1].date) || 1, c = G;
  const P = s.map(x => [22 + gap(s[0].date, x.date) / g0 * (W - 44), 132 - (b > a ? (x.e - a) / (b - a) : .5) * 104]), e = P[P.length - 1], d = curve(P);
  el.innerHTML = `<svg height="${H}" viewBox="0 0 ${W} ${H}"><defs><linearGradient id="lg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}" stop-opacity=".25"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient></defs><path d="${d}L${e[0]},142L${P[0][0]},142Z" fill="url(#lg1)"/><path d="${d}" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/><circle id="ld" cx="${e[0]}" cy="${e[1]}" r="5" fill="${c}" stroke="#161618" stroke-width="2"/><text x="20" y="162">${dm(s[0].date)}</text><text x="${W - 20}" y="162" text-anchor="end">${dm(s[s.length - 1].date)}</text></svg>`;
  const show = i => { $("ld").setAttribute("cx", P[i][0]); $("ld").setAttribute("cy", P[i][1]); $("ll").textContent = `Geschätztes Maximum, ${dm(s[i].date)}: ${kg(s[i].kg)} kg × ${s[i].reps}`; $("lv").innerHTML = nf(Math.round(s[i].e)) + "<i>kg</i>"; };
  const mv = q => { const x = q.clientX - el.getBoundingClientRect().left; let i = 0; P.forEach((p, j) => { if (Math.abs(p[0] - x) < Math.abs(P[i][0] - x)) i = j; }); show(i); };
  el.onpointerdown = mv; el.onpointermove = q => { if (q.pointerType === "mouse" || q.buttons) mv(q); }; el.onpointerup = el.onpointerleave = el.onpointercancel = () => show(P.length - 1); show(P.length - 1);
};
const shAsk = () => `<h2>${F.q}</h2><p class="mut" style="margin-top:8px">${F.s}</p><button class="btn" data-a="askYes">${F.y}</button><button class="btn q" data-a="close">Abbrechen</button>`;
const ask = (q, s, y, fn) => { F = { q, s, y, fn }; openSheet(shAsk); };

/* ---------- Timer ---------- */
const el = () => { const t = S.timer; return t ? Math.max(0, Math.floor(((t.pause || Date.now()) - t.t0 - t.off) / 1000)) : 0; };
const clock = s => { const h = Math.floor(s / 3600); return (h ? h + ":" + p2(Math.floor(s / 60) % 60) : Math.floor(s / 60)) + ":" + p2(s % 60); };
const mini = () => { const t = S.timer, m = $("mini"); m.hidden = !t; if (t) m.innerHTML = `${ico(t.area)}<span class="b ell">${esc(t.title || ar(t.area).full)}</span><span class="num" id="mt">${clock(el())}</span>`; };
const startT = x => { if (S.timer) { toast("Es läuft schon ein Timer."); return showT(); } S.timer = { ...x, t0: Date.now(), off: 0, pause: null, date: today(), start: m2t(new Date().getHours() * 60 + new Date().getMinutes()) }; save(); if (sheetFn) closeSheet(); render(); showT(); };
let fin = null;
const openT = () => {
  const e = $("timer"); if (e.classList.contains("on")) return lay();
  if (tap && !calm()) { const [x, y] = tap, R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)); e.style.transition = "none"; an(e, [{ clipPath: `circle(25px at ${x}px ${y}px)` }, { clipPath: `circle(${R}px at ${x}px ${y}px)` }], { duration: 560, easing: "cubic-bezier(.5,0,.1,1)" }); }
  e.classList.add("on"); lay();
};
const showT = () => { const t = S.timer; if (!t) return; if (sheetFn) closeSheet(); const a = ar(t.area); fin = null; $("timer").classList.remove("fn"); $("timer").innerHTML = `<div style="width:100%;display:flex;justify-content:space-between"><button data-a="timerHide" aria-label="Verkleinern" style="width:44px;height:44px;display:grid;place-items:center">${ic(I.down)}</button><button data-a="timerDrop" class="mut" style="min-height:44px">Verwerfen</button></div><div style="text-align:center"><p class="mut">${a.name}</p><h2 style="font-size:25px;overflow-wrap:anywhere">${esc(t.title || a.full)}</h2></div><div class="ring"><svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="94"/><circle id="rg" cx="100" cy="100" r="94" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></svg><div><b id="tc"></b><span class="mut" id="ts"></span></div></div><div class="tb"><button class="btn q" data-a="timerPause" id="tp"></button><button class="btn" data-a="timerDone">Beenden</button></div>`; openT(); tick(); wake(); };
const hideT = () => { const e = $("timer"); e.style.transition = ""; e.getBoundingClientRect(); e.classList.remove("on"); lay(); };
/* Abschluss: der Ring schließt sich, wird zum Haken, dann kommt die Bewertung */
const showFin = x => {
  const e = $("timer"), l = S.log.find(q => q.id === x.id), a = ar(l.area), r0 = e.querySelector(".ring")?.getBoundingClientRect(), off = parseFloat(getComputedStyle($("rg") || e).strokeDashoffset) || 0, all = l.date === today() && occ(l.date).every(o => o.log);
  fin = x; e.classList.remove("paused"); e.classList.add("fn"); e.scrollTop = 0;
  const mq = S.metrics.filter(q => q.area === l.area).map(q => `<button data-a="metOpen" data-id="${q.id}">${ic(I.plus)}${esc(q.name)}</button>`).concat(l.area === "kraft" ? S.lifts.map(q => `<button data-a="liftOpen" data-id="${q.id}">${ic(I.plus)}${esc(q.name)}</button>`) : []).slice(0, 3); if (l.area === "tt") mq.splice(0, 9, `<button data-a="noteNew" data-id="${l.id}">${ic(I.plus)}Was lief gut?</button>`, `<button data-a="gmNew">${ic(I.plus)}Spiel eintragen</button>`);
  const info = [x.plan ? "Geplant " + hm(x.plan) : "", x.pz ? hm(x.pz) + " Pause" : ""].filter(Boolean).join(" · ");
  e.innerHTML = `<div style="width:100%"><button data-a="finBack" class="mut" style="display:flex;align-items:center;gap:4px;min-height:44px;margin-left:-6px">${ic(I.left)}Timer fortsetzen</button></div>
  <div class="fh"><div class="ring fr"><svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="94"/><circle class="fc" cx="100" cy="100" r="94" pathLength="1" stroke-dasharray="1"/></svg><div><svg class="ft" viewBox="0 0 24 24"><path pathLength="1" d="M5.5 12.5l4.2 4.2L18.5 8"/></svg></div></div>
  <div class="big" id="fm">${big(x.m)}</div><p class="b">${esc(nameOf(l))}</p>${info || all ? `<p class="mut sm" style="margin-top:3px">${all ? "Damit ist heute alles erledigt" : info}</p>` : ""}</div>
  ${rateBox(l)}${mq.length ? `<div class="chips fq">${mq.join("")}</div>` : ""}<div style="width:100%;max-width:400px"><button class="btn rdone ${l.eff ? "" : "q"}" style="margin:0" data-a="finDone">${l.eff ? "Fertig" : "Ohne Bewertung"}</button></div>`;
  openT();
  const r = e.querySelector(".ring"), q = r.getBoundingClientRect();
  if (r0 && r0.width) an(r, [{ transform: `translate(${r0.left + r0.width / 2 - q.left - q.width / 2}px,${r0.top + r0.height / 2 - q.top - q.height / 2}px) scale(${r0.width / q.width})` }, { transform: "none" }], { duration: 760, easing: "cubic-bezier(.5,0,.1,1)" });
  an(e.querySelector(".fc"), [{ strokeDashoffset: off }, { strokeDashoffset: 0 }], { duration: 620, easing: "cubic-bezier(.4,0,.2,1)" });
  late = 500; count($("fm"), x.m, 0, n => big(Math.round(n))); late = 0;
};
const tick = () => {
  const t = S.timer; if (!t) return; const s = el();
  if ($("mt")) $("mt").textContent = clock(s);
  if ($("tc") && $("timer").classList.contains("on")) { $("tc").textContent = clock(s); const d = (t.dur || 0) * 60; $("ts").textContent = t.pause ? "Pause" : d ? (s < d ? "von " + hm(t.dur) : "Ziel erreicht") : "läuft"; $("rg").style.strokeDashoffset = d ? 1 - Math.min(1, s / d) : 1 - (s % 3600) / 3600; $("timer").classList.toggle("paused", !!t.pause); const w = t.pause ? "Weiter" : "Pause"; if ($("tp").dataset.w !== w) { $("tp").dataset.w = w; $("tp").innerHTML = ic(t.pause ? I.play : I.pause) + w; } }
};
let wl = null; const wake = async () => { try { if (S.timer && !document.hidden) wl = await navigator.wakeLock?.request("screen"); } catch (e) { } };

/* ---------- Dateien ---------- */
const give = async (name, type, text) => {
  if (DEMO) { toast("Geht erst in der echten App, nicht in der Vorschau."); return false; }
  const file = new File([text], name, { type });
  try { if (isIOS && navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file] }); return true; } } catch (e) { if (e.name === "AbortError") return false; }
  const u = URL.createObjectURL(file), a = document.createElement("a"); a.href = u; a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 3e4); return true;
};
const icsText = () => {
  const E = s => s.replace(/([\\;,])/g, "\\$1").replace(/\n/g, "\\n"), D = d => d.replace(/-/g, ""), BY = ["MO", "TU", "WE", "TH", "FR", "SA", "SU"], t = today(), st = new Date().toISOString().replace(/[-:]|\.\d+/g, "");
  const ev = (id, d, p, x = []) => ["BEGIN:VEVENT", "UID:" + id + "@takt", "DTSTAMP:" + st, "DTSTART;VALUE=DATE:" + D(d), "DTEND;VALUE=DATE:" + D(add(d, 1)), "TRANSP:TRANSPARENT", "SUMMARY:" + E(nameOf(p) + ", " + hm(p.dur)), ...(p.note ? ["DESCRIPTION:" + E(p.note)] : []), ...x, "BEGIN:VALARM", "ACTION:DISPLAY", "TRIGGER:PT8H", "DESCRIPTION:" + E(nameOf(p)), "END:VALARM", "END:VEVENT"], out = [];
  S.plan.forEach(p => {
    if (p.date) { if (p.date >= t) out.push(...ev(p.id, p.date, { ...p, ...S.ov[p.id + "@" + p.date] })); return; }
    if (p.to && p.to < t) return;
    let d = p.from > t ? p.from : t; while (!p.days.includes(wd(d))) d = add(d, 1);
    if (p.to && d > p.to) return;
    const o = Object.entries(S.ov).filter(([k]) => k.startsWith(p.id + "@") && k.split("@")[1] >= d).map(([k, v]) => [k.split("@")[1], v]);
    out.push(...ev(p.id, d, p, ["RRULE:FREQ=WEEKLY;BYDAY=" + p.days.map(i => BY[i]).join() + (p.to ? ";UNTIL=" + D(p.to) : ""), ...o.map(([x]) => "EXDATE;VALUE=DATE:" + D(x))]));
    o.forEach(([x, v]) => { if (!v.del) out.push(...ev(p.id + "-" + x, x, { ...p, ...v })); });
  });
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Rise//DE", "CALSCALE:GREGORIAN", ...out, "END:VCALENDAR"].join("\r\n");
};
$("file").onchange = async e => {
  const f = e.target.files[0]; e.target.value = ""; if (!f) return;
  try { const d = JSON.parse(await f.text()); if (d.v !== 1 || (d.sf && !Array.isArray(d.sf.weekly)) || (d.sf?.money && !Array.isArray(d.sf.money)) || ["metrics", "sess", "games", "trash", "reg"].some(k => d[k] && !Array.isArray(d[k])) || !Array.isArray(d.plan) || !Array.isArray(d.log)) throw 0; ask("Sicherung laden?", "Deine aktuellen Daten werden durch die Datei ersetzt.", "Ersetzen", () => { side(false); S = Object.assign(blank(), d, { ready: true }); $("ob").hidden = true; save(); render(true); lay(); toast("Sicherung geladen"); }); }
  catch (x) { toast("Das ist keine Rise-Sicherung."); }
};

/* ---------- Einrichtung ---------- */
let OB = null;
const obNew = () => [["ath", [2, 5], 45], ["kraft", [0, 4], 75], ["abi", [0, 1, 2, 3], 60], ["tt", [1, 3], 120], ["sf", [5, 6], 120]].map(([area, days, dur]) => ({ area, days, dur }));
const ob = () => {
  OB = OB || obNew(); const w = OB.reduce((n, x) => n + x.days.length * x.dur, 0), inst = isIOS && !standalone() && obStep === 0;
  $("ob").hidden = false;
  $("ob").innerHTML = inst ? `<main class="enter">${brand()}<div class="head"><h1>Erst auf den Home-Bildschirm</h1></div><p class="mut">Danach öffnest du Rise wie eine normale App. Richte sie erst dort ein, denn Safari und die App speichern getrennt.</p><ol class="steps">${[["share", "Tippe in Safari auf Teilen", "Je nach iOS-Version steckt es hinter den drei Punkten"], ["plus", "Wähle „Zum Home-Bildschirm“", "Eventuell etwas nach unten scrollen"], ["tick", "Tippe auf „Hinzufügen“", "Dann Rise vom Home-Bildschirm öffnen"]].map(([i, t, s]) => `<li><span class="ico">${ic(I[i])}</span><span><b class="b">${t}</b><br><span class="mut sm">${s}</span></span></li>`).join("")}</ol></main><div class="foot"><button class="btn q" data-a="obNext">Trotzdem in Safari nutzen</button></div>`
    : `<main class="${obStep < 2 ? "enter" : ""}">${brand()}<div class="head"><h1>Wie sieht deine Woche aus?</h1></div><p class="mut">Das hier ist nur ein Vorschlag. Tippe an, was passt. Später kannst du alles ändern.</p>${OB.map((x, i) => `<div class="card"><div style="display:flex;align-items:center;gap:13px">${ico(x.area)}<b class="b" style="flex:1">${ar(x.area).full}</b><span class="mut sm num">${x.days.length ? hm(x.days.length * x.dur) : "gar nicht"}</span></div>${days("obDay", x.days, `data-n="${i}"`)}${x.days.length ? `<div class="two">${step("ob:" + i, 0, hm(x.dur), 15)}</div>` : ""}</div>`).join("")}<button class="btn x" style="color:var(--mut)" data-a="demo">Erst mit Beispieldaten ansehen</button><button class="btn x" style="color:var(--mut);margin:0" data-a="restore">Sicherung laden</button></main><div class="foot"><button class="btn" data-a="obDone">Mit ${hm(w)} pro Woche starten</button></div>`;
  if (!inst) obStep = 2; lay();
};

/* Beispieldaten: erfundene Einträge, damit die Graphen etwas zeigen */
const demo = () => {
  let q = 7; const R = () => (q = (q * 16807) % 2147483647) / 2147483647, t = today(), from = add(mon(t), -7 * 55); S = blank(); S.ready = S.demo = true;
  S.plan = [["ath", [2, 5], "16:15", 45, "Sprints und Mobility"], ["kraft", [0, 4], "17:00", 75, "Oberkörper"], ["kraft", [2], "17:15", 75, "Unterkörper"], ["abi", [0, 1, 2, 3], "15:00", 60, ""], ["abi", [6], "11:00", 120, "Klausuren üben"], ["tt", [1, 3], "18:30", 120, "Vereinstraining"], ["sf", [0, 2], "20:00", 90, ""], ["sf", [5], "14:00", 150, ""]].map(([area, d, start, dur, title], i) => ({ id: "d" + i, area, days: d, start, dur, title, note: "", from }));
  const nowM = new Date().getHours() * 60 + new Date().getMinutes();
  for (let d = from; d <= t; d = add(d, 1)) { const age = gap(d, t) / 7; S.plan.forEach(p => { if (!p.days.includes(wd(d)) || (d === t && t2m(p.start) + p.dur > Math.max(nowM, 16 * 60))) return; const wave = .1 * Math.sin(age / 3), base = p.area === "abi" ? .92 - age * .012 : p.area === "sf" ? .84 - age * .006 : .9 - age * .003; if (R() < base + wave) S.log.push({ id: "g" + S.log.length, ref: p.id + "@" + d, area: p.area, title: p.title, date: d, start: p.start, real: true, min: Math.max(20, Math.round(p.dur * (.8 + R() * .35) / 5) * 5) }); }); }
  S.log.forEach((l, i) => { const h = (i * 7919 + 13) % 100 / 100, w = gap(l.date, t) / 7; if (w < 30 && h > .07) l.eff = Math.max(1, Math.min(5, Math.round({ ath: 3.9, kraft: 4.1, abi: 3.3, tt: 4.2, sf: 3.6 }[l.area] - Math.min(1, w * .05) + ((i * 104729 + 7) % 97 / 97 - .5) * 2.2))); });
  S.lifts = [["Bankdrücken", 60, .85], ["Kniebeuge", 80, 1.3], ["Klimmzüge mit Gewicht", 5, .6]].map(([name, kg, up], i) => ({ id: "l" + i, name, sets: Array.from({ length: 14 }, (_, j) => ({ id: "s" + i + j, date: add(t, -(13 - j) * 7 - 2), kg: Math.round((kg + up * j + (R() - .5) * 2) / 1.25) * 1.25, reps: 5 + Math.round(R() * 1.4) })) }));
  const mk = (area, i, n, every, f, goal = null) => { const [name, unit, step, dr, daily] = TM[area][i]; S.metrics.push({ id: "m" + area + i, area, name, unit, step, dir: dr, daily: !!daily, goal, vals: Array.from({ length: n }, (_, j) => { const d = add(t, -(n - 1 - j) * every - (every > 1 ? 3 : 1)); return { id: "q" + area + i + j, date: d, v: Math.round(f(j / (n - 1), d) / step) * step }; }).map(x => ({ ...x, v: Math.round(x.v * 100) / 100 })) }); };
  mk("me", 0, 45, 1, (k, d) => 7.2 + ((avgE(rated(d, d)) ?? 3.7) - 3.7) * .7 + (R() - .5) * .9); mk("ath", 0, 9, 9, k => 4.62 - .2 * k + (R() - .5) * .04, 4.35); mk("tt", 0, 8, 12, k => 1410 + 62 * k + (R() - .5) * 16); mk("abi", 0, 6, 14, k => 8 + 3.4 * k + (R() - .5) * 1.5, 13); mk("sf", 0, 10, 7, k => 20 + 110 * k * k + R() * 4);
  S.tt.age = "u21"; [[-52, [[1395, 1], [1478, 0], [1420, 1]]], [-31, [[1510, 1], [1402, 1], [1466, 0], [1450, 1]]], [-17, [[1390, 1], [1535, 0]]], [-5, [[1488, 1], [1440, 1], [1560, 0]]]].forEach(([n, l], i) => { const own = [1428, 1441, 1452, 1463][i]; S.games.push({ id: "y" + i, date: add(t, n), own, k: 20, diff: Math.round(l.reduce((z, [a, w]) => z + 20 * (w - chance(own, a)), 0)), list: l.map(([a, w]) => ({ t: a, w })) }); });
  for (let i = 0; i < 80; i++) { const d = add(t, -i), w = wd(d); [[w % 2 === 0, "dehn", 10 + i % 3 * 5], [w === 6, "sauna", 30 + i % 2 * 15], [w === 3, "roll", 10], [w === 4 && i % 3 === 0, "kalt", 3]].forEach(([c, k, min]) => c && i && S.reg.push({ id: "r" + i + k, k, min, date: d })); }
  [[-50, [0, 4], [7], ""], [-41, [2], [1, 7], ""], [-34, [0, 2], [3], ""], [-27, [2, 7], [1], ""], [-20, [0, 8], [3, 1], ""], [-13, [0, 2, 7], [3], "Gegen lange Noppen ruhiger bleiben."], [-6, [0, 4], [3], ""]].forEach(([n, g, w, memo], i) => S.sess.push({ id: "z" + i, date: add(t, n), good: g.map(k => TQ[k]), work: w.map(k => TQ[k]), memo }));
  S.exams = [{ id: "x1", name: "Beispielprüfung", date: add(t, 62) }];
  const m0 = mon(t); S.sf.weekly = [["Video posten", 3, true], ["Auf Kommentare antworten", 3], ["Neue Videoideen sammeln", 1], ["Zahlen ansehen", 1]].map(([text, n, vid], i) => ({ id: "w" + i, text, n, vid: !!vid, from: add(m0, -70) }));
  for (let i = 10; i >= 1; i--) { const a = add(m0, -7 * i); [1, 3, 5].forEach((d, j) => { if (R() < .95 - i * .05) S.sf.videos.push({ id: "v" + i + j, title: "Beispielvideo " + (S.sf.videos.length + 1), stage: 3, date: add(a, d), plat: j ? ["Instagram", "TikTok"] : ["YouTube"], note: "" }); if (R() < .98 - i * .04) S.sf.wlog.push({ id: "k" + i + j, w: "w1", date: add(a, d) }); }); ["w2", "w3"].forEach(w => { if (R() < .98 - i * .05) S.sf.wlog.push({ id: "k" + i + w, w, date: add(a, 4) }); }); }
  S.sf.videos.push({ id: "va", title: "Beispielvideo der Woche", stage: 3, date: m0, plat: ["Instagram", "TikTok"], note: "" }, { id: "vb", title: "Vom Entwurf zur fertigen Szene", stage: 2, date: "", plat: ["Instagram"], note: "" }, { id: "vc", title: "Drei Tipps für Dialoge", stage: 1, date: "", plat: ["YouTube"], note: "" }, { id: "vd", title: "So plane ich ein Drehbuch", stage: 0, date: "", plat: [], note: "" });
  S.sf.wlog.push({ id: "ka", w: "w1", date: m0 }, { id: "kb", w: "w2", date: m0 });
  const stp = (a, n) => a.map((text, i) => ({ id: uid(), text, done: i < n ? t : null }));
  S.sf.projects = [{ id: "p1", name: "Launch vorbereiten", steps: stp(["Startseite überarbeiten", "Preise festlegen", "Trailer schneiden", "Testnutzer einladen", "Ankündigung schreiben"], 3) }, { id: "p2", name: "PDF-Export verbessern", steps: stp(["Seitenumbrüche prüfen", "Titelseite ergänzen", "Schriftgrößen angleichen"], 1) }];
  S.sf.money = [["out", 1490, "Domain", -118], ["out", 2000, "Server", -112, 1], ["out", 4900, "Schnittprogramm", -71], ["out", 3000, "Werbung", -24], ["in", 900, "Erstes Abo", -58, 1], ["in", 2900, "Jahresabo", -33], ["in", 900, "Zweites Abo", -20, 1], ["in", 2900, "Jahresabo", -6]].map(([type, amt, text, n, rep], i) => ({ id: "u" + i, type, amt, text, date: add(t, n), rep: !!rep, to: null }));
  S.sf.wins = [["Erstes Video online", -66], ["Zehn Videos gepostet", -38], ["Beispielerfolg: neues Feature fertig", -12]].map(([text, n], i) => ({ id: "e" + i, text, date: add(t, n) }));
  S.tasks = [["sf", "Exportfehler beim PDF beheben"], ["sf", "Neues Reel schneiden"], ["abi", "Vokabeln wiederholen"], ["tt", "Aufschlag kurz in die Vorhand"]].map(([area, text], i) => ({ id: "t" + i, area, text }));
};

/* ---------- Aktionen ---------- */
const doStep = (f, d) => {
  if (f === "dur") F.dur = Math.max(5, Math.min(600, d > 0 && F.dur < 15 ? 15 : F.dur + d));
  else if (f === "n") F.n = Math.max(1, Math.min(14, F.n + d)); else if (f === "kg") F.kg = Math.max(0, F.kg + d); else if (f === "reps") F.reps = Math.max(1, Math.min(50, F.reps + d));
  else if (f === "logmin") { const o = byKey(F.k); if (o?.log) { o.log.min = Math.max(5, o.log.min + d); save(); render(); } }
  else if (f.startsWith("goal:")) { const a = f.slice(5); S.goals[a] = Math.max(0, goal(a) + d); save(); render(); }
  else if (f.startsWith("ob:")) { const x = OB[+f.slice(3)]; x.dur = Math.max(15, Math.min(360, x.dur + d)); const s = $("ob").scrollTop; ob(); $("ob").scrollTop = s; return; }
  reSheet();
};
const X = {
  ...XS, ...XR, ...XM, ...XT, ...XG,
  side: () => { hap(); side(true); }, sideOff: () => side(false),
  beat: () => document.querySelectorAll("#view .mark,#ob .mark").forEach(m => { m.classList.remove("beat"); m.getBoundingClientRect(); m.classList.add("beat"); }),
  tab: d => { if (tab === d.v) { if (tab === "home" && day !== today()) { day = today(); render(); } return scrollTo({ top: 0, behavior: "smooth" }); } { const q = ["home", "stat", "sf", "tt"]; if (d.v === "tt") { ttAll = false; ttSel = null; ttAn = true; } dir = Math.sign(q.indexOf(d.v) - q.indexOf(tab)); } tab = d.v; day = today(); scrollTo(0, 0); render(true); },
  hr: d => { hr = d.v; render(); drawHero(true); },
  hsel: d => { heroA = heroA === d.id ? null : d.id; hap(); cancelAnimationFrame(cu); render(); an($("hv"), [{ opacity: .2 }, { opacity: 1 }], { duration: 260 }); const p = heroA && document.querySelector(`#hero [data-h=${heroA}] path`); if (p) p.classList.add("draw"); }, sr: d => { sr = d.v; render(); },
  filt: d => { filt = filt === d.id ? null : d.id; drawStat(); },
  heat: d => { heatSel = d.d; const y = scrollY; render(); scrollTo(0, y); },
  day: d => { day = d.d; render(); }, week: d => { day = add(day, +d.n); render(); an($("days"), [{ opacity: 0, transform: `translateX(${Math.sign(d.n) * 50}px)` }, { opacity: 1, transform: "none" }]); },
  open: d => { F = { k: d.k }; openSheet(shOpen); }, close: () => closeSheet(), undo: () => { $("toast").classList.remove("on"); tu && tu(); },
  tick: d => {
    const o = byKey(d.k); if (!o) return;
    if (o.free) { F = { k: d.k }; return openSheet(shOpen); }
    if (!o.log && o.date > today()) return toast("Dieser Tag liegt noch vor dir.");
    if (o.log) { const id = o.log.id; return ask("Haken wirklich entfernen?", `Bei „${esc(nameOf(o))}“ sind ${hm(o.log.min)}${o.log.eff ? " und deine Bewertung" : ""} eingetragen. Das fällt dann weg. 30 Tage lang kannst du es zurückholen: oben auf „Rise“ tippen, dann „Zuletzt gelöscht“.`, "Entfernen", () => act("Entfernt", () => { S.log = S.log.filter(l => l.id !== id); })); }
    if (sheetFn === shOpen) closeSheet();
    const id = uid(); just = o.key; const left = occ(o.date).filter(x => !x.log).length === 1 && o.date === today();
    act(left ? "Alles erledigt. Stark." : hm(o.dur) + " " + ar(o.area).name + " geschafft", () => S.log.push({ id, ref: o.key, area: o.area, title: o.title, date: o.date, min: o.dur })); askRate(id);
  },
  skip: d => { const o = byKey(d.k); if (!o) return; const p = S.plan.find(x => x.id === o.pid); closeSheet(); act(p.date ? "Gelöscht" : "Fällt an diesem Tag aus", () => { S.log = S.log.filter(l => l.ref !== o.key); if (p.date) S.plan = S.plan.filter(x => x !== p); else { bin("skip", { name: nameOf(o), date: o.date, key: o.key, o: S.ov[o.key] || null }); S.ov[o.key] = { del: true }; } }); },
  logDel: d => { closeSheet(); act("Eintrag gelöscht", () => { S.log = S.log.filter(l => l.id !== d.id); }); },
  new: () => { F = {}; openSheet(shPlus); }, newAt: () => { F = newF({ date: day, mode: day < today() ? "log" : "plan" }); openSheet(shEdit); },
  newSer: () => { F = newF({ rep: "week", lockSer: true }); openSheet(shEdit); },
  edit: d => { const o = byKey(d.k), p = S.plan.find(x => x.id === o.pid); F = newF({ ...o, title: o.title || "", pid: p.id, date0: o.date, series: !p.date, rep: p.date ? "once" : "week", days: [...(p.days || [wd(o.date)])] }); openSheet(shEdit); },
  editSer: d => { const p = S.plan.find(x => x.id === d.id); F = newF({ ...p, pid: p.id, date: today(), date0: today(), series: true, rep: "week", scope: "all", lockSer: true, days: [...p.days] }); openSheet(shEdit); },
  serDel: () => { const { pid, date0 } = F; closeSheet(); act("Serie beendet", () => { const p = S.plan.find(x => x.id === pid); if (p.from >= date0) S.plan = S.plan.filter(x => x !== p); else { bin("ser", { id: p.id, name: nameOf(p), to: p.to || null }); p.to = add(date0, -1); } }); },
  fmode: d => { F.mode = d.v; if (d.v === "log" && F.date > today()) F.date = today(); reSheet(); }, fscope: d => { F.scope = d.v; reSheet(); }, farea: d => { F.area = d.id; reSheet(); },
  frep: d => { F.rep = d.v; if (d.v === "week" && !F.days.length) F.days = [wd(F.date || today())]; reSheet(); }, fday: d => { const i = +d.i; F.days = F.days.includes(i) ? F.days.filter(x => x !== i) : [...F.days, i]; reSheet(); }, fsave: saveF,
  step: d => doStep(d.f, +d.d),
  area: d => { if (d.id === "tt") { if (pushed) X.pop(); return X.tab({ v: "tt" }); } pushed = d.id; sel.rs = sel.rc = null; ttAll = false; F = {}; ttSel = null; ttAn = true; const p = $("push"); p.innerHTML = vArea(pushed); p.scrollTop = 0; p.classList.add("on"); lay(); drawArea(); },
  pop: () => { pushed = null; $("push").classList.remove("on"); lay(); render(); },
  task: d => { const x = S.tasks.find(q => q.id === d.id); if (!x.done) just = x.id; act(null, () => { x.done = x.done ? null : today(); }); }, taskDel: d => act("Aufgabe gelöscht", () => { S.tasks = S.tasks.filter(x => x.id !== d.id); }),
  goals: () => openSheet(shGoals), goalsPlan: () => { S.goals = {}; save(); render(); reSheet(); },
  exam: d => { const e = S.exams.find(x => x.id === d.id); F = e ? { ...e } : { name: "", date: "" }; openSheet(shExam); },
  examSave: () => { const f = { id: F.id || uid(), name: F.name.trim(), date: F.date }; if (!f.name) return toast("Trag noch das Fach ein."); if (!f.date) return toast("Wähle noch ein Datum."); closeSheet(); act("Prüfung gespeichert", () => { S.exams = S.exams.filter(x => x.id !== f.id).concat(f); }); },
  examDel: () => { const id = F.id; closeSheet(); act("Prüfung gelöscht", () => { S.exams = S.exams.filter(x => x.id !== id); }); },
  lift: () => { F = { name: "" }; openSheet(shLift); }, liftOpen: d => { const l = S.lifts.find(x => x.id === d.id), s = l.sets[l.sets.length - 1]; F = { lift: l.id, kg: s ? s.kg : 40, reps: s ? s.reps : 8 }; openSheet(shLiftOpen); },
  liftSave: () => { const n = F.name.trim(); if (!n) return toast("Gib der Übung einen Namen."); const id = uid(); S.lifts.push({ id, name: n, sets: [] }); save(); render(); F = { lift: id, kg: 40, reps: 8 }; openSheet(shLiftOpen); },
  setAdd: () => { const l = S.lifts.find(x => x.id === F.lift), b = Math.max(0, ...l.sets.map(e1)), s = { id: uid(), date: today(), kg: F.kg, reps: F.reps }; act(b && e1(s) > b ? "Neuer Bestwert" : "Satz eingetragen", () => S.lifts.find(x => x.id === F.lift).sets.push(s)); },
  setDel: d => act("Satz gelöscht", () => { const l = S.lifts.find(x => x.id === F.lift); l.sets = l.sets.filter(s => s.id !== d.id); }), liftDel: () => { const id = F.lift; closeSheet(); act("Übung gelöscht", () => { S.lifts = S.lifts.filter(x => x.id !== id); }); },
  start: d => { const o = byKey(d.k); if (o) startT({ key: o.key, area: o.area, title: o.title, dur: o.dur }); }, free: d => { const o = occ(today()).find(x => x.area === d.id && !x.log); startT(o ? { key: o.key, area: o.area, title: o.title, dur: o.dur } : { area: d.id, title: "", dur: 0 }); },
  timerOpen: () => showT(), timerHide: hideT, timerPause: () => { const t = S.timer; if (t.pause) { t.off += Date.now() - t.pause; t.pause = null; } else t.pause = Date.now(); save(); tick(); },
  timerDone: () => {
    const t = S.timer; if (!t) return; const at = Date.now(), m = Math.max(1, Math.round(el() / 60)), pz = Math.round((t.off + (t.pause ? at - t.pause : 0)) / 6e4), o = t.key && byKey(t.key), prev = JSON.stringify(S), held = heroL;
    try { wl?.release(); } catch (e) { } let id = uid(); hap();
    act(null, () => { S.timer = null; if (o && o.log) { id = o.log.id; o.log.min += m; if (pz) o.log.pz = (o.log.pz || 0) + pz; } else S.log.push({ id, ...(o ? { ref: o.key } : {}), area: t.area, title: t.title, date: t.date, start: t.start, real: true, min: m, ...(pz ? { pz } : {}) }); });
    { const n = t.note && S.sess.find(x => x.id === t.note); if (n) { n.l = id; save(); } }
    showFin({ id, m, pz, at, prev, held, key: o && o.key, plan: t.dur });
  },
  finDone: () => { const f = fin; fin = null; clearTimeout(rt); rt = 0; hideT(); just = f.key; late = 260; if (f.held) heroL = f.held; render(); late = 0; just = null; },
  finBack: () => { const f = fin, { metrics, lifts, sess, games, tt, tasks, trash, reg } = S; clearTimeout(rt); rt = 0; S = Object.assign(JSON.parse(f.prev), { metrics, lifts, sess, games, tt, tasks, trash, reg }); { const n = sess.find(x => x.l === f.id); if (n) S.timer.note = n.id; } if (!S.timer.pause) S.timer.off += Date.now() - f.at; save(); render(); showT(); },
  eff: d => setEff(d.id, +d.n), rateDone: () => { const q = rq; closeSheet(); rq = q; if (q.length) rqt = setTimeout(nextRate, 420); },
  timerDrop: () => { hideT(); act("Timer verworfen", () => { const t = S.timer, m = Math.round(el() / 60); if (m > 0) bin("log", { id: uid(), ...(t.key ? { ref: t.key } : {}), area: t.area, title: t.title, date: t.date, start: t.start, real: true, min: m }, { n: "Verworfener Timer" }); S.timer = null; }); },
  ics: async () => { if (await give("rise.ics", "text/calendar", icsText())) toast("Kalenderdatei erstellt"); }, backup: async () => { if (await give("rise-" + today() + ".json", "application/json", JSON.stringify(S))) toast("Sicherung erstellt"); }, restore: () => $("file").click(),
  wipe: () => ask("Alles löschen?", "Plan, Einträge, Aufgaben, Messwerte, Kraftwerte, Tischtennis-Notizen, alles aus ScriptForge und „Zuletzt gelöscht“ sind danach endgültig weg. Speichere vorher eine Sicherung, wenn du sie noch brauchst.", "Alles löschen", () => { side(false); S = blank(); OB = null; obStep = 1; save(); tab = "home"; render(); ob(); }),
  askYes: () => { const f = F.fn; closeSheet(); f(); },
  endDemo: () => { side(false); S = blank(); OB = null; obStep = 1; save(); tab = "home"; render(); ob(); },
  demo: () => { demo(); save(); $("ob").hidden = true; lay(); render(true); }, obNext: () => { obStep = 1; ob(); $("ob").scrollTop = 0; },
  obDay: d => { const x = OB[+d.n], i = +d.i, s = $("ob").scrollTop; x.days = x.days.includes(i) ? x.days.filter(q => q !== i) : [...x.days, i].sort(); ob(); $("ob").scrollTop = s; },
  obDone: () => { S.plan = OB.filter(x => x.days.length).map(x => ({ id: uid(), title: "", note: "", from: today(), ...x })); S.ready = true; save(); $("ob").hidden = true; scrollTo(0, 0); lay(); render(true); navigator.storage?.persist?.().catch(() => { }); }
};
const HAP = new Set(["tick", "task", "stepTick", "wkTick", "vidNext", "start", "free", "timerPause"]);
/* Über die Balken wischen */
document.addEventListener("pointermove", e => { if (!e.buttons && e.pointerType === "mouse") return; const r = e.target.closest?.(".rate"); if (!r) return; const q = r.getBoundingClientRect(); setEff(r.parentNode.dataset.l, Math.max(1, Math.min(5, Math.ceil((e.clientX - q.left) / q.width * 5)))); }, { passive: true });
/* Vom linken Rand zurückwischen */
{ const p = $("push"), v = $("view"); let x0 = null, y0, t0, dx = 0, on = false;
  p.addEventListener("touchstart", e => { const t = e.touches[0]; x0 = pushed && e.touches.length === 1 && t.clientX < 30 ? t.clientX : null; y0 = t.clientY; t0 = e.timeStamp; dx = 0; on = false; }, { passive: true });
  p.addEventListener("touchmove", e => { if (x0 == null) return; const t = e.touches[0]; dx = Math.max(0, t.clientX - x0); if (!on) { if (Math.abs(t.clientY - y0) > 12 && dx < 12) { x0 = null; return; } if (dx < 8) return; on = true; p.style.transition = v.style.transition = "none"; } e.preventDefault(); p.style.transform = `translateX(${dx}px)`; v.style.transform = `translateX(${-22 * (1 - dx / innerWidth)}%)`; v.style.opacity = .45 + .55 * dx / innerWidth; }, { passive: false });
  const end = e => { if (x0 == null) return; x0 = null; if (!on) return; p.style.transition = v.style.transition = ""; p.getBoundingClientRect(); p.style.transform = v.style.transform = v.style.opacity = ""; if (e.type === "touchend" && (dx > innerWidth * .35 || dx / Math.max(1, e.timeStamp - t0) > .5)) X.pop(); };
  p.addEventListener("touchend", end); p.addEventListener("touchcancel", end); }
document.addEventListener("click", e => { const t = e.target.closest("[data-a]"); if (t && X[t.dataset.a]) { if (HAP.has(t.dataset.a)) hap(); X[t.dataset.a](t.dataset); } });
document.addEventListener("input", e => { const d = e.target.dataset; if (d.f) F[d.f] = e.target.value; if (d.f === "p") ptOut(); if (d.f === "t") gmOut(); if (d.o) { if (d.o === "own") S.tt.own = e.target.value; else S.tt.draft[+d.o].t = e.target.value; save(); ttOut(); } });
document.addEventListener("change", e => { if (e.target.id === "gd" && sheetFn) reSheet(); });
document.addEventListener("submit", e => { e.preventDefault(); const f = e.target, v = f.querySelector("input").value.trim(), id = f.dataset.id, box = f.closest("#push,#view").id; if (!v) return; act(null, () => { if (f.dataset.s === "step") S.sf.projects.find(p => p.id === id).steps.push({ id: uid(), text: v }); else S.tasks.push({ id: uid(), area: id, text: v }); }); $(box).querySelector("form.add input")?.focus(); });
document.addEventListener("keydown", e => { if (e.key !== "Escape") return; if ($("timer").classList.contains("on") && !(fin && sheetFn)) fin ? X.finDone() : hideT(); else if (sheetFn) closeSheet(); else if (sideOn) side(false); else if (pushed) X.pop(); });
document.addEventListener("touchstart", () => { }, { passive: true });
/* Spalte aufwischen vom linken Rand, zuwischen nach links */
{ let x0 = null, y0 = 0; const go = e => { const t = e.touches[0]; x0 = e.touches.length === 1 && !sheetFn && !pushed && (sideOn ? e.target.closest("#side,#sdim") : t.clientX < 24 && e.target.closest("#view")) ? t.clientX : null; y0 = t.clientY; };
  document.addEventListener("touchstart", go, { passive: true }); document.addEventListener("touchend", e => { if (x0 == null) return; const t = e.changedTouches[0], dx = t.clientX - x0; if (Math.abs(t.clientY - y0) < 50 && (sideOn ? dx < -50 : dx > 50)) side(!sideOn); x0 = null; }, { passive: true }); }
{ let x0 = null, y0 = 0; document.addEventListener("touchstart", e => { x0 = e.target.closest("#days") && e.touches[0].clientX >= 24 ? e.touches[0].clientX : null; y0 = e.touches[0].clientY; }, { passive: true }); document.addEventListener("touchend", e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 60 && Math.abs(e.changedTouches[0].clientY - y0) < 50) X.week({ n: dx < 0 ? 7 : -7 }); x0 = null; }, { passive: true }); }
let lastDay = today();
document.addEventListener("visibilitychange", () => { if (document.hidden) return; if (S.timer) wake(); if (today() !== lastDay) { lastDay = day = today(); if (!sheetFn) render(); } });
setInterval(tick, 1000);
let rw = innerWidth; addEventListener("resize", () => { if (innerWidth === rw) return; rw = innerWidth; drawHero(); if (tab === "stat") drawStat(); if (tab === "sf") drawSF(); if (tab === "tt") drawArea("tt"); drawArea(); });

/* ---------- Start ---------- */
$("splash").innerHTML = mark("intro");
load();
if (DEMO && !S.ready) { demo(); save(); }
render();
if (!S.ready) ob();
{
  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches, sp = $("splash");
  setTimeout(() => {
    if (S.ready) render(true);
    const m = sp.firstChild, to = document.querySelector("#ob:not([hidden]) .mark") || document.querySelector("#view .mark");
    if (calm || !to || !m.animate) return sp.remove();
    const a = m.getBoundingClientRect(), b = to.getBoundingClientRect(); to.style.visibility = "hidden"; sp.classList.add("off");
    const fly = m.animate([{ transform: "none" }, { transform: `translate(${b.left + b.width / 2 - a.left - a.width / 2}px,${b.top + b.height / 2 - a.top - a.height / 2}px) scale(${b.width / a.width})` }], { duration: 620, easing: "cubic-bezier(.6,0,.15,1)", fill: "forwards" });
    fly.onfinish = () => { document.querySelectorAll(".mark").forEach(x => x.style.visibility = ""); sp.remove(); };
  }, calm ? 200 : 1300);
}
if (broken) toast("Die gespeicherten Daten waren beschädigt. Lade bitte eine Sicherung.");
if (!DEMO && "serviceWorker" in navigator && location.protocol === "https:" || location.hostname === "localhost") navigator.serviceWorker?.register("sw.js").catch(() => { });
}
