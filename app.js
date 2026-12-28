var _a, _b;
import { EXERCICES, ECHAUFFEMENT, PROGRAMMES, TEMPOS, REPOS, JOURS } from "./donnees.js?v=1.0.0";
import { MEDIAS, PROVISOIRES } from "./medias.js?v=1.0.0";
const VERSION = "1.0.0";
const VITE = location.hostname === "localhost" ? +(new URLSearchParams(location.search).get("vite") || 1) : 1;
const $ = (s, r = document) => r.querySelector(s);
const TOUT = { ...EXERCICES, r1: { nom: "Respiration" } };
ECHAUFFEMENT.forEach((e) => {
  TOUT[e.id] = e;
});
const video = (id) => MEDIAS[`video/${id}.mp4`] || "";
const image = (nom) => MEDIAS[`img/${nom}.webp`] || "";
const memo = {
  lire(k, defaut) {
    var _a2;
    try {
      return (_a2 = JSON.parse(localStorage.getItem("elan." + k))) != null ? _a2 : defaut;
    } catch {
      return defaut;
    }
  },
  ecrire(k, v) {
    try {
      localStorage.setItem("elan." + k, JSON.stringify(v));
    } catch {
    }
  }
};
let programme = memo.lire("programme", "complet");
if (!PROGRAMMES[programme]) programme = "complet";
let pompes = memo.lire("pompes", "");
if (!((_a = EXERCICES[pompes]) == null ? void 0 : _a.plus)) pompes = "";
const joursDe = () => {
  const o = {};
  for (const [j, l] of Object.entries(PROGRAMMES[programme].jours)) o[j] = pompes ? l.map((id) => id === "ex2" ? pompes : id) : l;
  return o;
};
let style = memo.lire("style", "guide") === "sifflet" ? "sifflet" : "guide";
let tempo = memo.lire("tempo", "doux");
if (!TEMPOS[tempo]) tempo = "doux";
let sonMode = memo.lire("son", "voix");
let histo = memo.lire("histo", []);
let ajust = memo.lire("ajust", {});
const cle = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const plus = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const jourFait = (d) => histo.some((h) => h.jour === cle(d) && h.complet);
function prochaine(depuis = /* @__PURE__ */ new Date(), inclus = true) {
  const jours = joursDe();
  const fatigue = (d) => programme === "complet" && jourFait(plus(d, -1));
  for (let n = inclus ? 0 : 1; n < 15; n++) {
    const d = plus(depuis, n);
    if (jours[d.getDay()] && !(n === 0 && jourFait(d)) && !fatigue(d)) return { d, n, ids: jours[d.getDay()] };
  }
}
const quand = (n) => n === 0 ? "aujourd’hui" : n === 1 ? "demain" : JOURS[plus(/* @__PURE__ */ new Date(), n).getDay()];
const repsDe = (id) => Math.max(4, EXERCICES[id].reps + (ajust[id] || 0));
function minutes(ids) {
  if (style === "sifflet") return Math.round((construit(ids, false).e.reduce((a, x) => a + (x.d || 0), 0) + 30) / 60);
  let s = ECHAUFFEMENT.reduce((a, e) => a + e.duree + 5, 0) + 60;
  for (const id of ids) {
    const e = EXERCICES[id], c = e.cotes ? 2 : 1;
    s += 35 + e.series * c * (repsDe(id) * 5 + 5) + (e.series - 1) * REPOS + (c - 1) * e.series * 15;
  }
  return Math.round(s / 60);
}
const trait = (d, w = 2.2) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I = {
  retour: trait('<path d="M15 5l-7 7 7 7"/>', 2.8),
  suite: trait('<path d="M9 5l7 7-7 7"/>', 2.6),
  fermer: trait('<path d="M6 6l12 12M18 6L6 18"/>', 2.8),
  ok: trait('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 3),
  jouer: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.6v14.8c0 .9 1 1.5 1.8 1l11.6-7.4c.7-.5.7-1.5 0-2L8.800 3.600C8 3.100 7 3.700 7 4.600z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="5.500" y="4" width="4.600" height="16" rx="1.600"/><rect x="13.900" y="4" width="4.600" height="16" rx="1.600"/></svg>',
  maison: trait('<path d="M4 11l8-7 8 7v8a1.500 1.500 0 01-1.500 1.500h-13A1.500 1.500 0 014 19z"/><path d="M9.500 20v-6h5v6"/>'),
  liste: trait('<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>'),
  maj: trait('<path d="M20 11a8 8 0 00-14.300-4L4 9M4 4v5h5M4 13a8 8 0 0014.300 4L20 15M20 20v-5h-5"/>'),
  voix: trait('<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M15.500 9a4.200 4.200 0 010 6M18.200 6.500a8 8 0 010 11"/>'),
  bip: trait('<path d="M9 17.500V6l10-2v11.500"/><circle cx="6.500" cy="17.500" r="2.500"/><circle cx="16.500" cy="15.500" r="2.500"/>'),
  muet: trait('<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5"/>'),
  feu: trait('<path d="M12 4a3 3 0 100 .1M6 21l2-7-1-4 5-1 5 1-1 4 2 7M8 14h8"/>'),
  souffle: trait('<path d="M3 9h11a3 3 0 10-3-3M3 13h16a3 3 0 11-3 3M3 17h8"/>')
};
let tInfo;
function info(txt, ms = 3200) {
  const b = $("#info");
  b.textContent = txt;
  b.classList.add("vu");
  clearTimeout(tInfo);
  tInfo = setTimeout(() => b.classList.remove("vu"), ms);
}
const joue = (v) => {
  var _a2;
  return (_a2 = v == null ? void 0 : v.play) == null ? void 0 : _a2.call(v).catch(() => {
  });
};
const bientot = (id) => PROVISOIRES.includes(id) ? '<span class="bientot">Vidéo bientôt</span>' : "";
const vid = (id, extra = "") => `<video ${extra} src="${video(id)}" poster="${image(id + "a")}" muted loop playsinline autoplay preload="auto" disablepictureinpicture aria-label="Démonstration : ${TOUT[id].nom}"></video>${bientot(id)}`;
function feuille(html, actions) {
  var _a2;
  const v = $("#voile"), avant = document.activeElement;
  v.innerHTML = `<div class="feuille" role="dialog" aria-modal="true">${html}</div>`;
  v.hidden = false;
  const ferme2 = () => {
    var _a3;
    v.hidden = true;
    v.innerHTML = "";
    v.onclick = null;
    (_a3 = avant == null ? void 0 : avant.focus) == null ? void 0 : _a3.call(avant, { preventScroll: true });
  };
  v.onclick = (e) => {
    var _a3, _b2, _c;
    const a = (_a3 = e.target.closest("[data-a]")) == null ? void 0 : _a3.dataset.a;
    if (a) {
      ferme2();
      (_b2 = actions[a]) == null ? void 0 : _b2.call(actions);
    } else if (e.target === v) {
      ferme2();
      (_c = actions.fermer) == null ? void 0 : _c.call(actions);
    }
  };
  (_a2 = $("button", v)) == null ? void 0 : _a2.focus({ preventScroll: true });
  return ferme2;
}
let audio;
function reveilleSon() {
  try {
    audio != null ? audio : audio = new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === "suspended") audio.resume();
    chargeSons();
  } catch {
  }
}
function bip(f, f2 = f, duree = 0.16, vol = 0.16, dans = 0) {
  if (sonMode === "muet" || !audio) return;
  const t = audio.currentTime + dans, o = audio.createOscillator(), g = audio.createGain();
  o.type = "sine";
  o.frequency.setValueAtTime(f, t);
  o.frequency.exponentialRampToValueAtTime(f2, t + duree);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.015);
  g.gain.exponentialRampToValueAtTime(8e-4, t + duree);
  o.connect(g).connect(audio.destination);
  o.start(t);
  o.stop(t + duree + 0.03);
}
const sons = {};
let parle = null;
function chargeSons() {
  if (!audio) return;
  for (const u of Object.keys(MEDIAS)) {
    if (!u.startsWith("son/")) continue;
    const k = u.slice(4, -4);
    if (k in sons) continue;
    sons[k] = null;
    fetch(MEDIAS[u]).then((r) => {
      if (!r.ok) throw 0;
      return r.arrayBuffer();
    }).then((b) => new Promise((ok, non) => audio.decodeAudioData(b, ok, non))).then((b) => {
      sons[k] = b;
      if (demande && demande.k === k && Date.now() - demande.t < 2500) dis(k);
    }).catch(() => {
      delete sons[k];
    });
  }
}
function sonne(k, vol = 1) {
  const s = audio.createBufferSource(), g = audio.createGain();
  s.buffer = sons[k];
  g.gain.value = vol;
  s.connect(g).connect(audio.destination);
  s.start();
  return s;
}
const siffle = (k) => {
  if (sonMode === "muet" || !audio) return;
  if (sons[k]) sonne(k);
  else bip(k === "depart" ? 2100 : 1270, k === "depart" ? 2100 : 1270, 0.5, 0.3);
};
const top321 = () => {
  if (sonMode === "muet" || !audio) return;
  if (sons.top) sonne("top");
  else bip(520, 520, 0.13, 0.2);
};
const vibre = (v) => {
  var _a2;
  try {
    (_a2 = navigator.vibrate) == null ? void 0 : _a2.call(navigator, v);
  } catch {
  }
};
const depart = () => {
  siffle("depart");
  vibre(500);
}, stop = (dernier2) => {
  siffle(dernier2 ? "fin" : "arret");
  vibre(dernier2 ? [200, 120, 200, 120, 700] : [150, 110, 300]);
};
let demande = null;
function dis(k) {
  tais();
  if (sonMode !== "voix" || !audio || !k) return;
  if (sons[k]) {
    demande = null;
    try {
      parle = sonne(k, 1);
    } catch {
    }
  } else demande = { k, t: Date.now() };
}
const tais = () => {
  demande = null;
  try {
    parle == null ? void 0 : parle.stop();
  } catch {
  }
  parle = null;
};
const SONS = { voix: ["Voix et bips", I.voix], bips: ["Bips seulement", I.bip], muet: ["Muet", I.muet] };
function changeSon() {
  const l = Object.keys(SONS);
  sonMode = l[(l.indexOf(sonMode) + 1) % l.length];
  memo.ecrire("son", sonMode);
  if (sonMode !== "voix") tais();
  reveilleSon();
  if (sonMode === "voix") dis("voix");
  else bip(660, 880);
  info(SONS[sonMode][0], 1600);
  majSon();
}
function majSon() {
  document.querySelectorAll("[data-son]").forEach((b) => {
    b.innerHTML = b.dataset.son === "ligne" ? `<span>Son</span><span>${SONS[sonMode][0]}</span>` : SONS[sonMode][1];
    b.setAttribute("aria-label", "Son : " + SONS[sonMode][0]);
  });
}
let veille;
async function garde(oui) {
  var _a2;
  try {
    if (oui) veille = await ((_a2 = navigator.wakeLock) == null ? void 0 : _a2.request("screen"));
    else {
      await (veille == null ? void 0 : veille.release());
      veille = null;
    }
  } catch {
  }
}
let vue = { p: "accueil" }, minuterieHeros;
const enSeance = () => !$("#seance").hidden;
function accueil() {
  const maj = /* @__PURE__ */ new Date(), pr = prochaine(maj), auj = (pr == null ? void 0 : pr.n) === 0, fini = jourFait(maj), jours = joursDe(), ids = style === "sifflet" ? pr.ids.slice(0, TEMPOS[tempo].max) : pr.ids;
  const lundi = plus(maj, -((maj.getDay() + 6) % 7));
  const titre = auj ? programme === "complet" ? "Séance complète" : "Séance courte" : fini ? "Bravo, c’est fait" : "Repos aujourd’hui";
  const sous = auj ? `${ids.length} exercices, environ ${minutes(ids)} minutes` : `Prochaine séance ${quand(pr.n)}`;
  const cours = seanceEnCours();
  const debut = plus(lundi, -21), total = histo.filter((h) => h.jour >= cle(debut)).reduce((a, h) => ({ s: a.s + 1, m: a.m + (h.min || 0), r: a.r + (h.reps || 0) }), { s: 0, m: 0, r: 0 });
  const ligne = (id, nom, detail, ouvrable = true) => `<li><button class="ligne ${ouvrable ? "" : "fixe"}" ${ouvrable ? `data-fiche="${id}"` : "disabled"}><span class="g"><span class="vignette"><img src="${image(id + "v")}" alt="" loading="lazy"></span><span><b>${nom}</b><span class="petit">${detail}</span></span>${I.suite}</span></button></li>`;
  return `
  <section class="heros"><div class="mots"><p class="date">${maj.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }).replace(/^./, (c) => c.toUpperCase())}</p><h1>${titre}</h1><p>${sous}</p></div>
    <div class="scene">${vid(vedettes(ids)[0], 'id="vheros"')}</div><span class="legende" id="lheros">${legende(vedettes(ids)[0])}</span></section>
  <section class="zone" id="installer" ${invite ? "" : "hidden"}><div class="conseil fermable"><button class="croix" data-a="plustard" aria-label="Ne plus proposer">${I.fermer}</button><b>Gardez l’appli sous la main</b>Elle s’ouvrira même sans réseau.<button class="gros clair" data-a="installer">Installer</button></div></section>
  ${cours ? `<section class="zone"><div class="conseil"><b>Séance en pause</b>Vous étiez à : ${cours.ou}. <button class="gros clair" style="margin-top:14px;background:#fff" data-a="oublier">Repartir de zéro</button></div></section>` : ""}
  <section class="zone"><h2>Cette semaine</h2><ul class="semaine">${[...Array(7)].map((_, i) => {
    const d = plus(lundi, i), f = jourFait(d);
    return `<li class="${f ? "fait" : jours[d.getDay()] ? "prevu" : ""} ${cle(d) === cle(maj) ? "jour" : ""}" aria-label="${JOURS[d.getDay()]}${f ? ", fait" : jours[d.getDay()] ? ", séance prévue" : ""}"><span>${JOURS[d.getDay()].slice(0, 3)}</span><i>${f ? I.ok : d.getDate()}</i></li>`;
  }).join("")}</ul></section>
  <section class="zone"><h2>Mon rythme</h2><div class="choix">${Object.entries(PROGRAMMES).map(([k, p]) => `<button data-prog="${k}" aria-pressed="${k === programme}"><b>${p.nom}</b><span>${p.resume}</span></button>`).join("")}</div></section>
  <section class="zone"><h2>Ajouter des pompes</h2><div class="choix trois">${[["", "Aucune", "Séance assise"], ["ex7", "Pompes", "Sur les pieds"], ["ex8", "Pompes", "Sur les genoux"]].map(([k, n, t]) => `<button data-pompes="${k}" aria-pressed="${k === pompes}"><b>${n}</b><span>${t}</span></button>`).join("")}</div><p class="petit" style="margin-top:12px">Avec l’élastique, au sol. Elles remplacent la poussée avant dans vos séances.</p></section>
  <section class="zone"><h2>Ma façon de faire</h2><div class="choix">${[["guide", "Guidée", "On compte les mouvements"], ["sifflet", "Au sifflet", "Effort et repos chronométrés"]].map(([k, n, t]) => `<button data-style="${k}" aria-pressed="${k === style}"><b>${n}</b><span>${t}</span></button>`).join("")}</div>
    ${style === "sifflet" ? `<div class="choix trois">${Object.entries(TEMPOS).map(([k, t]) => `<button data-tempo="${k}" aria-pressed="${k === tempo}"><b>${t.nom}</b><span class="temps" aria-label="${t.w} secondes d’effort, ${t.r} secondes de repos"><i class="e" style="flex:${t.w}">${t.w}</i><i style="flex:${t.r}">${t.r}</i></span></button>`).join("")}</div>
    <p class="petit" style="margin-top:12px">${TEMPOS[tempo].n} efforts par exercice. ${tempo === "tabata" ? "Repos très court : à garder pour les jours de forme. Le geste reste lent." : "Secondes d’effort en orange, de repos en bleu."}</p>` : ""}</section>
  <section class="zone"><h2>${auj ? "Au programme" : `Au programme ${quand(pr.n)}`}</h2><ul>
    ${ligne("e1", "Échauffement", "3 minutes, debout, sans élastique", false)}
    ${ids.map((id) => ligne(id, EXERCICES[id].nom, dose(id))).join("")}
    ${ligne("r1", "Respiration", "1 minute pour finir au calme", false)}</ul></section>
  <section class="zone"><h2>Mes 4 semaines</h2><div class="chiffres"><div><b>${total.s}</b>séance${total.s > 1 ? "s" : ""}</div><div><b>${total.m}</b>minute${total.m > 1 ? "s" : ""}</div><div><b>${total.r}</b>mouvement${total.r > 1 ? "s" : ""}</div></div>
    <div class="grille" aria-hidden="true">${[..."LMMJVSD"].map((l) => `<b>${l}</b>`).join("")}${[...Array(28)].map((_, i) => {
    const d = plus(debut, i);
    return `<i class="${jourFait(d) ? "fait" : jours[d.getDay()] ? "prevu" : ""} ${d > maj ? "futur" : ""} ${cle(d) === cle(maj) ? "auj" : ""}"></i>`;
  }).join("")}</div></section>
  <section class="zone"><h2>Réglages</h2>
    <button class="reglage" data-a="son" data-son="ligne"></button>
    <button class="reglage" data-a="securite"><span>Règles de sécurité</span><span>Lire</span></button>
    <div class="reglage"><span>Vidéos sans connexion</span><span id="hors">${etatHors}</span></div>
    <button class="version" id="version">${I.maj}Version ${VERSION}</button></section>`;
}
const efforts = (id, tp = tempo) => EXERCICES[id].cotes || EXERCICES[id].plus ? Math.max(2, Math.round(TEMPOS[tp].n / 2)) : TEMPOS[tp].n;
const vedettes = (ids) => {
  const pret = (id) => !PROVISOIRES.includes(id), l = ids.filter(pret);
  return l.length ? l : Object.keys(EXERCICES).filter(pret);
};
const affiches = (plus2) => `<div class="galerie">${Object.entries(EXERCICES).filter(([, e]) => !e.plus === !plus2).map(([id, e]) => `
  <button class="affiche ${e.plus ? "sol" : ""}" data-fiche="${id}"><img src="${image(id + "a")}" alt=""><video data-vue src="${video(id)}" muted loop playsinline preload="none" disablepictureinpicture aria-hidden="true"></video>${bientot(id)}<span class="bas"><b>${e.nom}</b><span>${e.zone}</span><em>${style === "sifflet" ? `${efforts(id)} × ${TEMPOS[tempo].w} s` : `${e.series} × ${repsDe(id)}`}</em></span></button>`).join("")}</div>`;
const dose = (id) => {
  const e = EXERCICES[id];
  if (style === "sifflet") return `${efforts(id)} fois ${TEMPOS[tempo].w} secondes${e.cotes ? ", chaque jambe" : ""}`;
  return `${e.series} séries de ${repsDe(id)}${e.cotes ? ", chaque jambe" : ""}`;
};
const exos = () => `<div class="titre-page"><h1>Les exercices</h1><p class="petit">Touchez un exercice pour voir la fiche.</p></div>${affiches(false)}<div class="titre-page"><h2>Pour aller plus loin</h2><p class="petit">Au sol, quand vous êtes en forme. Deux fois par semaine au plus.</p></div>${affiches(true)}`;
function fiche(id) {
  const e = EXERCICES[id];
  return `<article class="fiche"><div class="scene">${vid(id)}</div><div class="corps">
    <h1>${e.nom}</h1><p class="bienfait">${e.bienfait}.</p><div class="etiquettes"><span>${e.zone}</span><span>${dose(id)}</span><span>${e.poignees ? "Avec poignées" : "Sans poignées"}</span></div></div>
    <section class="zone"><h2>Installer l’élastique</h2>${e.poignees ? `<div class="photo"><img src="${image("poignee")}" alt="L’élastique passe dans la fente et traverse toute la poignée"></div>` : ""}<ol class="etapes">${e.montage.map((m) => `<li>${m}</li>`).join("")}</ol>${e.sans ? `<div class="conseil">${e.sans}</div>` : ""}</section>
    <section class="zone"><h2>Le mouvement</h2><ul class="etapes points">${e.geste.map((m) => `<li>${m}</li>`).join("")}</ul><div class="conseil"><b>Astuce</b>${e.astuce}</div></section>
    <section class="zone"><h2>La bonne posture</h2><div class="duo"><figure class="oui"><div class="cadre"><img src="${image(id + "b")}" alt=""><span class="marque">${I.ok}</span></div>${e.bon || "Dos droit, geste lent."}</figure><figure class="non"><div class="cadre"><img src="${image(id + "c")}" alt=""><span class="marque">${I.fermer}</span></div>${e.erreur}</figure></div></section></article>`;
}
function dock() {
  const d = $("#dock"), cours = seanceEnCours(), avant = d.dataset.p;
  d.className = "";
  d.dataset.p = vue.p;
  if (vue.p === "fiche") {
    d.classList.add("seul");
    d.innerHTML = `<button class="gros vif" data-a="solo">${I.jouer}Faire cet exercice</button>`;
    return;
  }
  if (!$(".pastille", d)) d.innerHTML = `<i class="pastille" aria-hidden="true"></i><button class="onglet" data-p="accueil">${I.maison}Accueil</button><button class="gros vif"></button><button class="onglet" data-p="exos">${I.liste}Exercices</button>`;
  else if (avant !== vue.p) d.classList.add("glisse");
  d.querySelectorAll(".onglet").forEach((b) => b.dataset.p === vue.p ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"));
  const g = $(".gros", d);
  g.dataset.a = cours ? "reprendre" : "commencer";
  g.innerHTML = I.jouer + (cours ? "Reprendre" : "Commencer");
}
document.addEventListener("error", (e) => {
  const v = e.target;
  if (v.tagName !== "VIDEO" || !v.getAttribute("src")) return;
  const n = v.essais = (v.essais || 0) + 1;
  setTimeout(() => {
    if (!v.isConnected || !v.getAttribute("src")) return;
    v.load();
    if (n < 5) joue(v);
    else v.autoplay = false;
  }, 700 * n);
}, true);
document.addEventListener("playing", (e) => {
  e.target.essais = 0;
}, true);
const calme = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
let entrees;
function compteur(b) {
  const n = +b.textContent;
  if (!n) return;
  const t0 = performance.now();
  const f = (t) => {
    const k = Math.min(1, Math.max(0, (t - t0) / 900));
    b.textContent = Math.round(n * (1 - (1 - k) ** 3));
    if (k < 1 && b.isConnected) requestAnimationFrame(f);
  };
  requestAnimationFrame(f);
}
function anime(pg) {
  entrees == null ? void 0 : entrees.disconnect();
  if (calme()) return;
  entrees = new IntersectionObserver((l2) => l2.forEach(({ target: e, isIntersecting: oui }) => {
    if (!oui) return;
    entrees.unobserve(e);
    e.classList.add("arrive");
    e.querySelectorAll(".chiffres b").forEach(compteur);
  }), { rootMargin: "0px 0px -7% 0px" });
  const l = [...pg.querySelectorAll(".zone>h2,.zone>div,.zone>p,.zone li,.semaine,.affiche,.reglage")].filter((e) => !e.closest(".semaine") || e.matches(".semaine")).filter((e) => e.getBoundingClientRect().top > innerHeight * 0.93);
  l.forEach((e) => {
    e.classList.add("attend");
    entrees.observe(e);
  });
}
let regard;
function rendu(haut = true) {
  clearInterval(minuterieHeros);
  regard == null ? void 0 : regard.disconnect();
  const pg = $("#page");
  pg.classList.toggle("large", vue.p === "exos");
  pg.innerHTML = vue.p === "fiche" ? fiche(vue.id) : vue.p === "exos" ? exos() : accueil();
  $("#titre").textContent = vue.p === "fiche" ? EXERCICES[vue.id].nom : vue.p === "exos" ? "Les exercices" : "Élan";
  $("#retour").hidden = vue.p !== "fiche";
  dock();
  majSon();
  if (haut) scrollTo(0, vue.y || 0);
  entete();
  pg.classList.toggle("entree", haut && !vue.y);
  if (haut) anime(pg);
  else entrees == null ? void 0 : entrees.disconnect();
  pg.querySelectorAll("video[autoplay]").forEach(joue);
  if (vue.p === "accueil") defile();
  regard = new IntersectionObserver((l) => l.forEach(({ target: v, isIntersecting: oui }) => oui ? joue(v) : v.pause()), { threshold: 0.45 });
  pg.querySelectorAll("[data-vue]").forEach((v) => regard.observe(v));
}
const legende = (id) => {
  const n = prochaine().n;
  return (n ? quand(n).replace(/^./, (c) => c.toUpperCase()) + " : " : "") + TOUT[id].nom;
};
function defile() {
  const ids = vedettes(prochaine().ids);
  let n = 0;
  minuterieHeros = setInterval(() => {
    const v = $("#vheros");
    if (!v || document.hidden || enSeance() || scrollY > 500) return;
    n = (n + 1) % ids.length;
    v.style.opacity = 0;
    setTimeout(() => {
      v.poster = image(ids[n] + "a");
      v.src = video(ids[n]);
      joue(v);
      const h = $("#lheros");
      h.textContent = legende(ids[n]);
      h.classList.remove("change");
      void h.offsetWidth;
      h.classList.add("change");
      v.style.opacity = 1;
    }, 350);
  }, 1e4);
}
function va(nv, { pousse = true, source: source2 } = {}) {
  vue.y = scrollY;
  if (pousse) {
    history.replaceState({ ...vue }, "");
    history.pushState({ ...nv }, "");
  }
  const fluide = document.startViewTransition && !calme(), sens = vue.p === "fiche" || nv.p === "fiche" ? "" : nv.p === "exos" ? "droite" : "gauche";
  const fait = () => {
    vue = nv;
    rendu();
    const s = $(".fiche .scene");
    if (source2 && s) s.style.viewTransitionName = "photo";
  };
  if (!fluide) return fait();
  document.documentElement.dataset.sens = sens;
  if (source2) source2.style.viewTransitionName = "photo";
  const t = document.startViewTransition(() => {
    if (source2) source2.style.viewTransitionName = "";
    fait();
  });
  t.ready.catch(() => {
  });
  t.finished.finally(() => {
    document.documentElement.dataset.sens = "";
    const s = $(".fiche .scene");
    if (s) s.style.viewTransitionName = "";
  });
}
function entete() {
  const f = $("#page .scene");
  if (f && scrollY < 900 && !calme()) f.style.setProperty("--y", `${(scrollY * 0.22).toFixed(1)}px`);
  const h = vue.p === "fiche" ? 260 : 90;
  $("#tete").style.setProperty("--p", Math.min(1, Math.max(0, (scrollY - 14) / h)).toFixed(3));
}
addEventListener("scroll", entete, { passive: true });
let S = null, boucle = 0, dernier = 0;
function construit(ids, solo, st = style, tp = tempo) {
  if (st === "sifflet" && !solo && TEMPOS[tp].max) ids = ids.slice(0, TEMPOS[tp].max);
  const e = [];
  let g = 0, avant = null;
  if (!solo) {
    e.push({ t: "verif", g });
    ECHAUFFEMENT.forEach((w) => e.push({ t: "temps", id: w.id, d: w.duree, g }));
    g++;
  }
  for (const id of ids) {
    const x = EXERCICES[id], cotes = x.cotes ? ["gauche", "droite"] : [null];
    if (st === "sifflet") {
      const { w, r } = TEMPOS[tp], tours = efforts(id, tp);
      cotes.forEach((c, k) => {
        e.push({ t: "inst", id, c, change: k > 0, d: k ? 35 : avant === x.poignees ? 45 : 60, g });
        for (let s = 1; s <= tours; s++) {
          e.push({ t: "work", id, s, c, tours, d: w, g });
          if (s < tours) e.push({ t: "rest", id, s, c, tours, d: r, g });
        }
      });
      avant = x.poignees;
      g++;
      continue;
    }
    e.push({ t: "montage", id, g });
    for (let s = 1; s <= x.series; s++) cotes.forEach((c, k) => {
      e.push({ t: "pret", id, s, c, d: 5, g }, { t: "serie", id, s, c, g });
      if (k < cotes.length - 1) e.push({ t: "change", id, s, c: cotes[k + 1], d: 15, g });
      else if (s < x.series) e.push({ t: "repos", id, s, c: cotes[0], d: REPOS, g });
    });
    g++;
  }
  if (!solo) {
    e.push({ t: "calme", id: "r1", d: 60, g });
    g++;
  }
  e.push({ t: "fin", g });
  return { e, groupes: g };
}
function seanceEnCours() {
  const c = memo.lire("cours", null);
  return c && Date.now() - c.quand < 3 * 36e5 && c.i > 0 ? c : null;
}
function ouvre(ids, { solo = false, i = 0, stats, st = style, tp = tempo } = {}) {
  var _a2;
  reveilleSon();
  const c = construit(ids, solo, st, tp);
  if (i >= c.e.length) i = 0;
  while (c.e[i].t === "work" || c.e[i].t === "rest") i--;
  S = { ids, solo, st, tp, ...c, i, t: 0, pause: false, reps: 0, series: 0, exos: {}, debut: Date.now(), actif: 0, ...stats };
  const s = $("#seance");
  s.innerHTML = `<div class="scene"><video id="vs" muted loop playsinline preload="auto" disablepictureinpicture></video><div id="gros"></div></div>
    <div class="hautbar"><button class="rond" data-s="quitter" aria-label="Arrêter la séance">${I.fermer}</button><div class="fil" aria-hidden="true">${"<i></i>".repeat(S.groupes)}</div><button class="rond" data-a="son" data-son="rond"></button></div>
    <div class="panneau" id="pan"></div>`;
  const cta = (_a2 = $("#dock .gros")) == null ? void 0 : _a2.getBoundingClientRect();
  s.hidden = false;
  $("#dock").classList.add("cache");
  if (cta && !calme()) {
    const c2 = `${cta.left + cta.width / 2}px ${cta.top + cta.height / 2}px`;
    s.animate([{ clipPath: `circle(34px at ${c2})` }, { clipPath: `circle(${Math.hypot(innerWidth, innerHeight)}px at ${c2})` }], { duration: 620, easing: "cubic-bezier(.5,0,.2,1)" });
  }
  document.documentElement.style.overflow = "hidden";
  $("#page").inert = $("#tete").inert = $("#dock").inert = true;
  $("#page").querySelectorAll("video").forEach((v) => {
    v.pause();
    v.removeAttribute("src");
    v.load();
  });
  history.pushState({ seance: 1 }, "");
  garde(true);
  majSon();
  etape();
  dernier = performance.now();
  cancelAnimationFrame(boucle);
  boucle = requestAnimationFrame(tic);
}
function ferme() {
  cancelAnimationFrame(boucle);
  S = null;
  tais();
  garde(false);
  $("#seance").hidden = true;
  $("#seance").innerHTML = "";
  $("#seance").className = "";
  document.documentElement.style.overflow = "";
  $("#page").inert = $("#tete").inert = $("#dock").inert = false;
  $("#voile").hidden = true;
  rendu(false);
  appliqueMaj();
}
const E = () => S.e[S.i];
function sauve() {
  if (S.solo) return;
  const x = E();
  if (x.t === "fin") return memo.ecrire("cours", null);
  memo.ecrire("cours", { ids: S.ids, i: S.i, st: S.st, tp: S.tp, quand: Date.now(), ou: x.id ? TOUT[x.id].nom.toLowerCase() : "le début", stats: { reps: S.reps, series: S.series, exos: S.exos, actif: S.actif, effort: S.effort } });
}
function avance() {
  S.i++;
  S.t = 0;
  etape();
}
function saute() {
  const x = E(), g = x.g;
  tais();
  if (x.t === "temps" || x.t === "calme") return avance();
  while (E().g === g && E().t !== "fin") S.i++;
  S.t = 0;
  etape();
  info("Exercice passé, pas de souci.", 1800);
}
function source(v, id) {
  const u = video(id);
  if (v.dataset.id !== id) {
    v.dataset.id = id;
    v.poster = image(id + "a");
    v.src = u;
  }
}
function etape() {
  var _a2, _b2;
  const x = E(), v = $("#vs"), pan = $("#pan"), ex = EXERCICES[x.id];
  S.pause = false;
  S.relance = 0;
  S.phase = null;
  S.n = 0;
  S.bipS = null;
  sauve();
  const chr = CHRONO[x.t];
  $("#seance").classList.remove("en-pause");
  $("#seance").classList.toggle("sifflet", !!chr);
  pan.className = chr ? "chrono " + x.t : "panneau";
  $("#gros").innerHTML = "";
  document.querySelectorAll(".fil i").forEach((b, k) => b.style.setProperty("--v", k < x.g ? 1 : k > x.g ? 0 : part(x)));
  if (x.t === "fin") return fin();
  const cote = x.c ? `, jambe ${x.c}` : "", demo = x.t === "verif" ? "r1" : x.id;
  source(v, demo);
  v.classList.toggle("miroir", x.c === "droite");
  v.playbackRate = x.t === "calme" ? 0.5 : 1;
  if (FIXE[x.t]) {
    v.pause();
    try {
      v.currentTime = 0;
    } catch {
    }
  } else if (x.t !== "serie") joue(v);
  if (x.t === "work") {
    tais();
    depart();
  }
  const cmd = (g, d) => `<div class="commandes"><button data-s="saute">${g}</button><button class="pause" data-s="pause" aria-label="Pause">${I.pause}</button><button data-s="aide">${d}</button></div>`;
  const anneau = `<div class="anneau"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54"/><circle cx="60" cy="60" r="54"/></svg><b id="reste"></b></div>`;
  const cadran = (sous) => `<button class="cadran" data-s="pause" aria-label="Pause ou reprise"><span id="mot">${x.t === "work" ? "Effort" : "Repos"}</span><b id="reste">${x.d}</b><span class="sous" id="ordre">${sous}</span></button>`;
  const cycles = () => `<div class="cycles" aria-hidden="true">${S.e.filter((y) => y.g === x.g && y.c === x.c && y.t !== "inst").map((y) => `<i class="${y.t}" style="flex:${y.d} 1 0%;--v:${S.e.indexOf(y) < S.i ? 1 : 0}" ${y === x ? 'id="part"' : ""}></i>`).join("")}</div>`;
  const P = {
    inst: () => `<div class="rang"><div><span id="mot">${x.change ? "Changez de jambe" : "Installez-vous"}</span><h2>${ex.nom}${x.c ? `<br><small>Jambe ${x.c}</small>` : ""}</h2></div><b id="reste">${x.d}</b></div><ol class="etapes">${(x.change ? ex.montage.slice(1) : ex.montage).map((m) => `<li>${m}</li>`).join("")}</ol><div class="commandes"><button data-s="plus">+ 15 s</button><button class="pause" data-s="pause" aria-label="Pause">${I.pause}</button><button data-s="vite">Je suis prêt</button></div>`,
    work: () => `${cadran(`${x.s} sur ${x.tours}`)}${cycles()}<p class="tour">${ex.nom}${cote}<span id="total"></span></p>${cmd("Passer", "Montage")}`,
    rest: () => `${cadran(`Ensuite : effort ${x.s + 1} sur ${x.tours}`)}${cycles()}<p class="tour">${ex.nom}${cote}<span id="total"></span></p>${cmd("Passer", "+ 15 s")}`,
    verif: () => `<h2>On vérifie, puis on y va</h2><ul class="liste-check">${["Chaise stable, sans roulettes, contre un mur", "Chaussures fermées aux pieds", "Un verre d’eau à portée de main", "Élastique en bon état, sans fissure"].map((l) => `<li>${I.ok}<span>${l}</span></li>`).join("")}</ul><div class="pile"><button class="gros" data-s="suite">Je suis prêt</button></div>`,
    temps: () => `<div class="rang"><div><p class="petit">Échauffement</p><h2>${TOUT[x.id].nom}</h2></div>${anneau}</div><p style="margin:8px 0 16px">${TOUT[x.id].consigne}</p>${cmd("Passer", "+ 15 s")}`,
    montage: () => `<p class="petit">${ex.zone}</p><h2>${ex.nom}</h2>${ex.poignees ? `<button class="mini" data-s="zoom"><span class="g"><img src="${image("poignee")}" alt=""><span><b>${ex.montage[0]}</b><br><span class="petit">Toucher pour agrandir</span></span></span></button>` : `<p style="margin-top:12px"><b>${ex.montage[0]}</b></p>`}<ol class="etapes" style="margin-top:14px">${ex.montage.slice(1).map((m) => `<li>${m}</li>`).join("")}</ol><div class="pile"><div class="cote un"><button class="gros clair" data-s="saute">Passer</button><button class="gros" data-s="suite">Je suis prêt</button></div></div>`,
    pret: () => `<p class="petit">Série ${x.s} sur ${ex.series}${cote}</p><h2>${ex.nom}</h2><p style="margin:8px 0 16px">${ex.geste[0]}</p>${cmd("Passer", "Montage")}`,
    serie: () => `<div class="rang"><div><p class="petit" style="margin-bottom:8px">Série ${x.s} sur ${ex.series}${x.c ? `<br>Jambe ${x.c}` : ""}</p><div class="compte" id="compte" aria-live="off">1<small> / ${repsDe(x.id)}</small></div></div><div class="ordre" id="ordre"></div></div><div class="elastique" aria-hidden="true"><i id="bande"></i></div>${cmd("Passer", "Montage")}`,
    change: () => `<div class="rang"><div><p class="petit">On change de jambe</p><h2>Placez l’élastique, jambe ${x.c}</h2></div>${anneau}</div><p style="margin-top:8px">${ex.montage[1]}</p><div class="pile"><div class="cote"><button class="gros clair" data-s="plus">+ 15 s</button><button class="gros" data-s="suite">Je suis prêt</button></div></div>`,
    repos: () => `<div class="rang"><div><p class="petit">Série ${x.s} terminée</p><h2>Repos</h2><p>Respirez, relâchez les épaules.</p></div>${anneau}</div><p style="margin-top:14px;font-weight:600">C’était comment ?</p><div class="ressenti">${[["dur", "Trop dur"], ["bien", "Bien"], ["facile", "Facile"]].map(([k, t]) => `<button class="puce" data-r="${k}" aria-pressed="false">${t}</button>`).join("")}</div><div class="pile" style="margin-top:14px"><div class="cote"><button class="gros clair" data-s="plus">+ 15 s</button><button class="gros" data-s="suite">Reprendre</button></div></div>`,
    calme: () => `<div class="rang"><div><p class="petit">Pour finir</p><h2 id="ordre"></h2></div>${anneau}</div><p style="margin:8px 0 16px">Respirez lentement. Buvez un verre d’eau après.</p>${cmd("Passer", "+ 15 s")}`
  };
  pan.classList.remove("entre");
  pan.innerHTML = P[x.t]();
  pan.scrollTop = 0;
  void pan.offsetWidth;
  if (x.t !== "serie" && x.t !== "work" && x.t !== "rest") pan.classList.add("entre");
  pan.style.setProperty("--r", 1);
  const dit = {
    // noms des sons enregistrés
    verif: "verif",
    temps: x.id,
    montage: "m-" + x.id,
    pret: `s${x.s}${x.c ? "-" + x.c : ""}`,
    change: "c-" + x.c,
    repos: "repos",
    calme: "calme",
    inst: x.change ? "c-" + x.c : "i-" + x.id,
    rest: x.s + 1 === x.tours ? "dernier-tour" : "repos-court"
  }[x.t];
  const delai = !S.stop ? 0 : ((_a2 = S.e[S.i - 1]) == null ? void 0 : _a2.t) === "work" && x.t !== "rest" ? 1900 : 900;
  x.voix = dit ? { k: dit, a: delai / 1e3 } : null;
  x.presse = 0;
  if (dit) {
    if (S.stop) setTimeout(() => {
      if (S && E() === x && !S.pause) dis(dit);
    }, delai);
    else dis(dit);
  }
  S.stop = false;
  (_b2 = $(".gros:not(.clair),.pause", pan)) == null ? void 0 : _b2.focus({ preventScroll: true });
}
const CHRONO = { inst: 1, work: 1, rest: 1 }, FIXE = { pret: 1, rest: 1 };
const part = (x) => {
  const l = S.e.filter((y) => y.g === x.g);
  return l.length > 1 ? l.indexOf(x) / l.length : 0;
};
function tic(t) {
  var _a2;
  boucle = requestAnimationFrame(tic);
  const dt = Math.min(1, (t - dernier) / 1e3) * VITE;
  dernier = t;
  if (!S || S.pause || E().t === "fin") return;
  const x = E(), v = $("#vs");
  if (S.relance > 0) {
    S.relance -= dt;
    const k = Math.ceil(S.relance), r = $("#reste");
    if (k > 0) {
      if (S.bipR !== k) {
        S.bipR = k;
        r.textContent = k;
        top321();
      }
      return;
    }
    S.relance = 0;
    S.bipS = null;
    $("#seance").classList.remove("en-pause");
    $("#mot").textContent = "Effort";
    depart();
    joue(v);
    return;
  }
  S.t += dt;
  S.actif += dt;
  if (CHRONO[x.t]) return chrono(x, v);
  if (x.t === "serie") return serie(x, v);
  if (!x.d) return;
  const reste = Math.max(0, x.d - S.t), n = Math.ceil(reste);
  if (x.t === "pret") {
    if (S.bipS !== n && n > 0) {
      S.bipS = n;
      $("#gros").innerHTML = `<div class="grandchiffre"><b>${n}</b></div>`;
      if (n < 4) bip(520, 520, 0.12, 0.13);
    }
  } else {
    (_a2 = $(".anneau")) == null ? void 0 : _a2.style.setProperty("--r", reste / x.d);
    const r = $("#reste");
    if (r && r.textContent != n) r.textContent = n;
    if (n !== S.bipS) {
      S.bipS = n;
      if (x.t !== "calme" && n <= 3 && n > 0) bip(520, 520, 0.12, 0.13);
      if (x.t === "repos" && n === 12) {
        dis("reprise");
        info("Reprenez l’élastique tranquillement");
      }
    }
    if (x.t === "calme") {
      const p = S.t % 10 < 4 ? "Inspirez" : "Soufflez";
      if (S.phase !== p) {
        S.phase = p;
        $("#ordre").textContent = p;
        bip(p === "Inspirez" ? 330 : 440, p === "Inspirez" ? 440 : 330, 0.7, 0.09);
        if (S.t % 10 < 0.5 && v.readyState) v.currentTime = 0;
      }
    }
  }
  if (reste <= 0) avance();
}
function chrono(x, v) {
  var _a2;
  const reste = Math.max(0, x.d - S.t), n = Math.ceil(reste), r = $("#reste");
  $("#pan").style.setProperty("--r", (reste / x.d).toFixed(4));
  (_a2 = $("#part")) == null ? void 0 : _a2.style.setProperty("--v", (1 - reste / x.d).toFixed(3));
  if (n !== S.bipS && n > 0) {
    S.bipS = n;
    r.textContent = n;
    const tt = $("#total");
    if (tt) {
      const s = n + S.e.reduce((a, y, k) => a + (k > S.i && y.g === x.g && y.c === x.c && y.t !== "inst" ? y.d : 0), 0);
      tt.textContent = `Reste ${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
    }
    if (n <= 3) {
      top321();
      r.classList.remove("bond");
      void r.offsetWidth;
      r.classList.add("bond");
    }
    if (x.t === "rest" && n === 10 && x.d >= 30) dis("reprise");
  }
  if (x.t === "work") {
    if (v.paused && v.readyState > 2) joue(v);
    if (reste <= 0) {
      S.effort = (S.effort || 0) + x.d;
      S.series++;
      S.exos[x.id] = 1;
      const y = S.e[S.i + 1];
      S.stop = true;
      stop(y.g !== x.g || y.t === "fin");
    }
  }
  if (reste <= 0) avance();
}
function serie(x, v) {
  const ex = EXERCICES[x.id], total = repsDe(x.id), n = Math.floor(S.t / 5), r = S.t % 5;
  if (n >= total) {
    S.reps += total;
    S.series++;
    S.exos[x.id] = 1;
    bip(660, 660, 0.15, 0.15);
    bip(880, 880, 0.3, 0.15, 0.16);
    return avance();
  }
  if (n + 1 !== S.n) {
    S.n = n + 1;
    const c = $("#compte");
    c.firstChild.textContent = S.n;
    c.classList.remove("bond");
    void c.offsetWidth;
    c.classList.add("bond");
    if (v.readyState && Math.abs(v.currentTime - r) > 0.09) v.currentTime = r;
    joue(v);
    const reste = total - n;
    if (total >= 8 && reste === Math.floor(total / 2)) dis("n" + reste);
    else if (reste === 1) dis("derniere");
  } else if (v.readyState > 2 && !v.seeking) {
    const ecart = Math.abs(v.currentTime - r);
    if (ecart > 0.35 && ecart < 4.65) v.currentTime = r;
    if (v.paused) joue(v);
  }
  const effort = ex.bas ? r >= 3 : r < 2, f = ex.bas ? effort ? (r - 3) / 2 : 1 - r / 3 : effort ? r / 2 : 1 - (r - 2) / 3;
  $("#bande").style.setProperty("--e", (f * f * (3 - 2 * f)).toFixed(3));
  if (S.phase !== effort) {
    S.phase = effort;
    const o = $("#ordre");
    o.className = "ordre " + (effort ? "effort" : "retour");
    o.innerHTML = effort ? `${ex.effort}<span>et soufflez</span>` : `${ex.retour}<span>en inspirant</span>`;
    effort ? bip(560, 760, 0.18, 0.15) : bip(420, 340, 0.22, 0.11);
  }
}
function pause(oui = !S.pause) {
  if (!S || E().t === "fin" || !$(".pause")) return;
  S.pause = oui;
  $("#seance").classList.toggle("en-pause", oui);
  const v = $("#vs"), b = $(".pause");
  if (CHRONO[E().t]) {
    if (S.motAvant == null || oui) S.motAvant = $("#mot").textContent === "En pause" || $("#mot").textContent === "Prêt ?" ? S.motAvant : $("#mot").textContent;
    $("#mot").textContent = oui ? "En pause" : S.motAvant;
    if (oui) {
      S.relance = 0;
      S.bipS = null;
    } else if (E().t === "work") {
      S.relance = 3;
      S.bipR = 0;
      $("#mot").textContent = "Prêt ?";
      $("#seance").classList.add("en-pause");
    }
  }
  b.innerHTML = oui ? I.jouer : I.pause;
  b.setAttribute("aria-label", oui ? "Reprendre" : "Pause");
  if (oui) {
    v.pause();
    tais();
    E().voix = null;
  } else {
    reveilleSon();
    if (!FIXE[E().t] && !S.relance) joue(v);
  }
}
function quitter() {
  const avait = S.pause;
  pause(true);
  S.pause = true;
  const reprend = () => {
    if (S) {
      S.pause = false;
      if (!avait) pause(false);
      else pause(true);
    }
  };
  feuille(`<h2>Arrêter la séance ?</h2><p>${S.series ? "Ce que vous avez fait sera enregistré." : S.solo ? "Vous pourrez recommencer quand vous voulez." : "Vous pourrez la reprendre plus tard."}</p><div class="pile"><button class="gros" data-a="non">Continuer</button><button class="gros clair" data-a="oui">Arrêter</button></div>`, {
    non: reprend,
    fermer: reprend,
    oui() {
      if (S.series) {
        S.i = S.e.length - 1;
        etape();
      } else {
        sortie = true;
        history.back();
      }
    }
  });
}
function fin() {
  const min = Math.max(1, Math.round(S.actif / 60)), prevus = S.ids.length, faits = Object.keys(S.exos).length, complet = !S.solo && faits >= Math.ceil(prevus / 2);
  memo.ecrire("cours", null);
  garde(false);
  $("#vs").pause();
  if (S.series) {
    histo.push({ jour: cle(/* @__PURE__ */ new Date()), complet, min, reps: S.reps, series: S.series, exos: Object.keys(S.exos) });
    histo = histo.slice(-400);
    memo.ecrire("histo", histo);
  }
  const pr = prochaine(/* @__PURE__ */ new Date(), !complet);
  $("#seance").insertAdjacentHTML("beforeend", `<div class="final" role="dialog" aria-label="Séance terminée">${S.series ? `<div class="fete" aria-hidden="true">${[...Array(22)].map((_, k) => `<i style="--x:${k * 37 % 100}vw;--t:${k * 53 % 360}deg;--d:${k * 29 % 90 / 100}s"></i>`).join("")}</div>` : ""}<svg class="boucle" viewBox="0 0 320 170" aria-hidden="true"><path pathLength="1" d="M160 85C120 20 30 15 25 85s95 65 135 0 130-70 135 0-95 65-135 0"/>${S.series ? '<path class="coche" pathLength="1" d="M124 86l26 27 48-54"/>' : ""}</svg>
    <div><h1>${S.series ? "Bravo !" : "À bientôt"}</h1><p style="margin-top:8px">${complet ? "Séance terminée. " : S.series ? "C’est toujours ça de fait. " : ""}${S.solo ? "" : `Rendez-vous ${quand(pr.n)}.`}</p></div>
    ${!S.series ? "" : `<div class="chiffres"><div><b>${min}</b>minute${min > 1 ? "s" : ""}</div><div><b>${S.series}</b>${S.st === "sifflet" ? "tour" : "série"}${S.series > 1 ? "s" : ""}</div>${S.st === "sifflet" ? `<div><b>${Math.floor((S.effort || 0) / 60)}:${String((S.effort || 0) % 60).padStart(2, "0")}</b>d’effort</div>` : `<div><b>${S.reps}</b>mouvement${S.reps > 1 ? "s" : ""}</div>`}</div>`}
    ${S.series ? "<p>Pensez à boire un verre d’eau.</p>" : ""}<button class="gros" data-s="terminer">Terminer</button></div>`);
  $(".final .gros").focus({ preventScroll: true });
  const apres = S.stop ? 2 : 0;
  [523, 659, 784, 1047].forEach((f, k) => bip(f, f, 0.4, 0.13, apres + k * 0.14));
  setTimeout(() => dis((S == null ? void 0 : S.series) ? "bravo" : "bientot"), (apres + 0.5) * 1e3);
}
let sortie = false;
$("#seance").addEventListener("click", (e) => {
  var _a2, _b2, _c, _d;
  const b = e.target.closest("[data-s],[data-r]");
  if (!b || !S) return;
  reveilleSon();
  const x = E();
  if (b.dataset.r) {
    b.parentNode.querySelectorAll("button").forEach((p) => p.setAttribute("aria-pressed", p === b));
    const base = (_a2 = S.ajustAvant) != null ? _a2 : S.ajustAvant = {}, k = x.id;
    (_b2 = base[k]) != null ? _b2 : base[k] = ajust[k] || 0;
    ajust[k] = Math.max(-4, Math.min(4, base[k] + { dur: -2, bien: 0, facile: 2 }[b.dataset.r]));
    memo.ecrire("ajust", ajust);
    return info({ dur: `On passe à ${repsDe(k)}. Laissez plus de mou.`, bien: "Parfait, on garde ce rythme.", facile: `On passe à ${repsDe(k)} mouvements.` }[b.dataset.r]);
  }
  const plusT = () => {
    x.d += 15;
    $("#info").classList.remove("vu");
  };
  (_d = (_c = {
    quitter,
    suite: avance,
    vite() {
      const son = x.voix && sonMode === "voix" && sons[x.voix.k], voix = son && !x.presse ? x.voix.a + son.duration - S.t : 0;
      if (x.presse) {
        tais();
        x.voix = null;
      } else if (voix > 1) info("On démarre après l’explication.", 2200);
      x.presse = 1;
      x.d = Math.min(x.d, S.t + Math.max(5, voix + 4));
      if (S.pause) pause(false);
    },
    pause: () => pause(),
    saute,
    plus: plusT,
    terminer() {
      sortie = true;
      history.back();
    },
    aide() {
      if (x.t === "temps" || x.t === "calme" || x.t === "rest") return plusT();
      const avait = S.pause;
      pause(true);
      const ex = EXERCICES[x.id], ok = () => {
        if (!avait) pause(false);
      };
      feuille(`<h2>Installer l’élastique</h2>${ex.poignees ? `<div class="photo"><img src="${image("poignee")}" alt=""></div>` : ""}<ol class="etapes" style="margin-top:16px">${ex.montage.map((m) => `<li>${m}</li>`).join("")}</ol><div class="pile"><button class="gros" data-a="ok">Reprendre</button></div>`, { ok, fermer: ok });
    },
    zoom() {
      feuille(`<h2>Monter une poignée</h2><div class="photo"><img style="aspect-ratio:1" src="${image("poignee")}" alt=""></div><p>Ouvrez la fente avec le pouce et poussez l’élastique dedans. Il traverse la poignée et ressort des deux côtés.</p><div class="pile"><button class="gros" data-a="ok">Compris</button></div>`, {});
    }
  })[b.dataset.s]) == null ? void 0 : _d.call(_c);
});
document.addEventListener("click", (e) => {
  var _a2, _b2, _c;
  const b = e.target.closest("button");
  if (!b || b.closest("#voile")) return;
  if (b.dataset.fiche) return va({ p: "fiche", id: b.dataset.fiche }, { source: b.matches(".affiche") ? b : $(".vignette", b) });
  if (b.dataset.p) {
    if (b.dataset.p === vue.p) return scrollTo({ top: 0, behavior: "smooth" });
    return b.dataset.p === "accueil" && ((_a2 = history.state) == null ? void 0 : _a2.p) === "exos" ? history.back() : va({ p: b.dataset.p });
  }
  if (b.dataset.prog) {
    programme = b.dataset.prog;
    memo.ecrire("programme", programme);
    const y = scrollY;
    rendu(false);
    scrollTo(0, y);
    $(`[data-prog=${programme}]`).focus({ preventScroll: true });
    return;
  }
  if ("pompes" in b.dataset) {
    memo.ecrire("pompes", pompes = b.dataset.pompes);
    const y = scrollY;
    rendu(false);
    scrollTo(0, y);
    $(`[data-pompes="${pompes}"]`).focus({ preventScroll: true });
    return;
  }
  if (b.dataset.style || b.dataset.tempo) {
    if (b.dataset.style) memo.ecrire("style", style = b.dataset.style);
    else memo.ecrire("tempo", tempo = b.dataset.tempo);
    const y = scrollY, s = b.dataset.style ? `[data-style=${style}]` : `[data-tempo=${tempo}]`;
    rendu(false);
    scrollTo(0, y);
    $(s).focus({ preventScroll: true });
    return;
  }
  if (b.id === "version") return verifie(true);
  if (b.id === "retour") return history.back();
  if (b.id === "son") return changeSon();
  (_c = (_b2 = {
    son: changeSon,
    solo: () => ouvre([vue.id], { solo: true }),
    commencer() {
      const p = prochaine();
      if (p.n === 0) return ouvre(p.ids);
      feuille(`<h2>${jourFait(/* @__PURE__ */ new Date()) ? "Déjà fait aujourd’hui" : "Pas de séance prévue aujourd’hui"}</h2><p>Le repos compte aussi. Vous pouvez quand même faire celle de ${quand(p.n)}.</p><div class="pile"><button class="gros" data-a="oui">Faire la séance</button><button class="gros clair" data-a="non">Me reposer</button></div>`, { oui: () => ouvre(p.ids) });
    },
    reprendre() {
      const c = seanceEnCours();
      c ? ouvre(c.ids, { i: c.i, stats: c.stats, st: c.st || "guide", tp: TEMPOS[c.tp] ? c.tp : "doux" }) : rendu();
    },
    oublier() {
      memo.ecrire("cours", null);
      rendu(false);
    },
    securite: () => feuille(`<h2>Règles de sécurité</h2><ul class="liste-check">${["Chaise stable, sans roulettes, contre un mur.", "Chaussures fermées, jamais pieds nus avec l’élastique.", "Élastique sans fissure. Au moindre doute, prenez le deuxième.", "Gestes lents. On souffle pendant l’effort.", "Une douleur, un vertige : on arrête tout de suite.", "Un souci de santé ou une opération récente : demandez d’abord à votre médecin."].map((l) => `<li>${I.ok}<span>${l}</span></li>`).join("")}</ul><div class="pile"><button class="gros" data-a="ok">Compris</button></div>`, {}),
    plustard() {
      invite = null;
      memo.ecrire("sansInstaller", 1);
      $("#installer").hidden = true;
    },
    async installer() {
      var _a3;
      if (!invite) return;
      invite.prompt();
      await invite.userChoice;
      invite = null;
      (_a3 = $("#installer")) == null ? void 0 : _a3.setAttribute("hidden", "");
    }
  })[b.dataset.a]) == null ? void 0 : _c.call(_b2);
});
addEventListener("popstate", (e) => {
  var _a2, _b2, _c;
  if (!$("#voile").hidden && !sortie) {
    history.pushState(enSeance() ? { seance: 1 } : { ...vue }, "");
    return $("#voile").click();
  }
  if (enSeance()) {
    if (sortie || ((_a2 = E()) == null ? void 0 : _a2.t) === "fin") {
      sortie = false;
      return ferme();
    }
    history.pushState({ seance: 1 }, "");
    return quitter();
  }
  if ((_b2 = e.state) == null ? void 0 : _b2.seance) return history.back();
  const n = ((_c = e.state) == null ? void 0 : _c.p) ? e.state : { p: "accueil" };
  if (n.p !== vue.p || n.id !== vue.id) va(n, { pousse: false });
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    if (enSeance() && S && !S.pause) {
      pause(true);
      sauve();
    }
  } else {
    if (enSeance()) {
      garde(true);
      if (S && !S.pause && !FIXE[E().t]) joue($("#vs"));
    } else {
      if (vue.p === "accueil" && $("#voile").hidden && jourAffiche !== cle(/* @__PURE__ */ new Date())) {
        jourAffiche = cle(/* @__PURE__ */ new Date());
        rendu(false);
      }
      verifie();
    }
  }
});
let jourAffiche = cle(/* @__PURE__ */ new Date());
let invite = null, etatHors = "En attente", reg = null, attente = null;
addEventListener("beforeinstallprompt", (e) => {
  var _a2;
  e.preventDefault();
  if (memo.lire("sansInstaller", 0)) return;
  invite = e;
  (_a2 = $("#installer")) == null ? void 0 : _a2.removeAttribute("hidden");
});
addEventListener("appinstalled", () => {
  var _a2;
  invite = null;
  (_a2 = $("#installer")) == null ? void 0 : _a2.setAttribute("hidden", "");
  info("L’appli est installée.");
});
const hors = (t) => {
  etatHors = t;
  const h = $("#hors");
  if (h) h.textContent = t;
};
async function gardeVideos() {
  var _a2, _b2;
  if (!("caches" in window)) return hors("Non disponible");
  const c = await caches.open("elan-medias"), l = Object.values(MEDIAS);
  let n = 0, rate = 0;
  for (const u of l) {
    try {
      if (!await c.match(u)) {
        let r = await fetch(u, { cache: "reload" });
        if (r.status === 206) r = await fetch(u + "&entier", { cache: "no-store" });
        if (r.status !== 200) throw 0;
        await c.put(u, r);
      }
      n++;
      hors(n < l.length ? `${Math.round(n / l.length * 100)} %` : "Enregistrées");
    } catch {
      rate++;
    }
  }
  if (rate) return hors(navigator.onLine ? "Incomplet" : "Pas de réseau");
  const bon = new Set(l.map((u) => new URL(u, location).href));
  for (const k of await c.keys()) if (!bon.has(k.url)) await c.delete(k);
  (_b2 = (_a2 = navigator.storage) == null ? void 0 : _a2.persist) == null ? void 0 : _b2.call(_a2).catch(() => {
  });
}
let verif = 0;
async function verifie(demande2 = false) {
  if (!demande2 && Date.now() - verif < 6e4) return;
  verif = Date.now();
  const b = $("#version");
  if (demande2) b == null ? void 0 : b.classList.add("tourne");
  try {
    const r = await fetch("version.json?t=" + Date.now(), { cache: "no-store" });
    if (!r.ok) throw 0;
    const { version } = await r.json();
    if (version === VERSION) {
      if (demande2) info("Vous avez la dernière version.");
      return;
    }
    if (!demande2 && sessionStorage.getItem("elan.maj") === version) return;
    attente = version;
    if (enSeance()) return;
    await appliqueMaj();
  } catch {
    if (demande2) info("Pas de connexion. Réessayez plus tard.");
  } finally {
    setTimeout(() => b == null ? void 0 : b.classList.remove("tourne"), 500);
  }
}
async function appliqueMaj() {
  if (!attente || enSeance()) return;
  const v = attente;
  attente = null;
  sessionStorage.setItem("elan.maj", v);
  info("Mise à jour en cours…", 12e3);
  if (!navigator.serviceWorker) return location.reload();
  const fini = new Promise((ok) => navigator.serviceWorker.addEventListener("controllerchange", ok, { once: true }));
  try {
    await navigator.serviceWorker.register(`sw.js?v=${v}`, { updateViaCache: "none" });
    await Promise.race([fini, new Promise((_, non) => setTimeout(non, 15e3))]);
    if (!enSeance()) location.reload();
    else attente = v;
  } catch {
    info("Mise à jour impossible pour l’instant.");
  }
}
window.elanPret = true;
$("#retour").innerHTML = I.retour;
$("#son").dataset.son = "rond";
vue = ((_b = history.state) == null ? void 0 : _b.p) ? history.state : { p: "accueil" };
if (vue.p === "fiche" && !EXERCICES[vue.id]) vue = { p: "accueil" };
history.replaceState({ ...vue }, "");
rendu();
if (sessionStorage.getItem("elan.maj") === VERSION) {
  sessionStorage.removeItem("elan.maj");
  info(`Appli à jour, version ${VERSION}.`);
}
(async () => {
  var _a2, _b2;
  const r = await ((_a2 = navigator.serviceWorker) == null ? void 0 : _a2.getRegistration());
  if (navigator.serviceWorker && !((_b2 = (r == null ? void 0 : r.active) || (r == null ? void 0 : r.waiting) || (r == null ? void 0 : r.installing)) == null ? void 0 : _b2.scriptURL.endsWith(`?v=${VERSION}`))) await navigator.serviceWorker.register(`sw.js?v=${VERSION}`, { updateViaCache: "none" }).catch(() => {
  });
  await verifie();
  gardeVideos();
})();
addEventListener("online", () => {
  verifie();
  gardeVideos();
});
