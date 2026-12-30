var _a, _b, _c;
import { EXERCICES, ECHAUFFEMENT, PROGRAMMES, TEMPOS, JOURS } from "./donnees.js?v=1.6.1";
import { MEDIAS, PROVISOIRES } from "./medias.js?v=1.6.1";
const VERSION = "1.6.1";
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
let programme = memo.lire("programme", "debout");
if (!PROGRAMMES[programme]) programme = "debout";
let pompes = memo.lire("pompes", "");
if (!((_a = EXERCICES[pompes]) == null ? void 0 : _a.plus)) pompes = "";
const joursDe = () => {
  const o = {};
  for (const [j, tous] of Object.entries(PROGRAMMES[programme].jours)) {
    const l = tous.filter((id) => EXERCICES[id]);
    o[j] = !pompes ? l : programme === "debout" ? [...l.slice(0, 3), pompes, ...l.slice(3)] : l.map((id) => id === "ex2" ? pompes : id);
  }
  return o;
};
for (const id of PROVISOIRES) delete EXERCICES[id];
const CRANS = { w: [10, 60, 5], r: [10, 60, 5], n: [2, 10, 1] };
function regle(o) {
  const T = TEMPOS.perso;
  for (const k in CRANS) {
    const [a, b, pas] = CRANS[k];
    if ((o == null ? void 0 : o[k]) >= a && o[k] <= b && o[k] % pas === 0) T[k] = o[k];
  }
  T.max = T.n > 5 ? 4 : void 0;
}
regle(memo.lire("perso", null));
const temps = (tp) => `${TEMPOS[tp].w}/${TEMPOS[tp].r}/${TEMPOS[tp].n}`;
let tempo = memo.lire("tempo", "tabata");
if (!TEMPOS[tempo]) tempo = "tabata";
let sonMode = memo.lire("sons", "voix");
if (!["voix", "bips", "muet"].includes(sonMode)) sonMode = "voix";
let histo = memo.lire("histo", []);
if (!Array.isArray(histo)) histo = [];
histo = histo.filter((h) => h == null ? void 0 : h.jour);
const cle = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const plus = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const jourFait = (d) => histo.some((h) => h.jour === cle(d) && h.complet);
function prochaine(depuis = /* @__PURE__ */ new Date(), inclus = true) {
  const jours = joursDe();
  const fatigue = (d) => programme !== "doux" && jourFait(plus(d, -1));
  for (let n = inclus ? 0 : 1; n < 15; n++) {
    const d = plus(depuis, n);
    if (jours[d.getDay()] && !(n === 0 && jourFait(d)) && !fatigue(d)) return { d, n, ids: jours[d.getDay()] };
  }
}
const quand = (n) => n === 0 ? "aujourd’hui" : n === 1 ? "demain" : JOURS[plus(/* @__PURE__ */ new Date(), n).getDay()];
const minutes = (ids) => Math.round((construit(ids, false).e.reduce((a, x) => a + (x.d || 0), 0) + 30) / 60);
const trait = (d, w = 2.2) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I = {
  roue: trait('<circle cx="12" cy="12" r="3.200"/><path d="M10.300 3.500h3.400l.6 2.500 1.900 1.100 2.500-.8 1.700 3-1.900 1.700v2l1.900 1.700-1.700 3-2.500-.8-1.900 1.100-.6 2.500h-3.400l-.6-2.500-1.900-1.100-2.500.8-1.700-3L5.500 13v-2L3.600 9.300l1.700-3 2.500.8L9.700 6z"/>', 2),
  boucle: trait('<path d="M12 12C9.500 8 4 7.500 4 12s5.500 4 8 0 8-4.500 8 0-5.500 4-8 0"/>'),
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
let recul = 0;
const recule = () => {
  if (Date.now() - recul < 600) return;
  recul = Date.now();
  history.back();
};
let apresRetour = null;
const depile = (f) => {
  var _a2;
  if (!((_a2 = history.state) == null ? void 0 : _a2.f)) return f();
  apresRetour = f;
  history.back();
};
function feuille(html, actions) {
  var _a2, _b2;
  if (!enSeance() && !((_a2 = history.state) == null ? void 0 : _a2.f)) history.pushState({ ...history.state, f: 1 }, "");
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
    var _a3;
    const a = (_a3 = e.target.closest("[data-a]")) == null ? void 0 : _a3.dataset.a;
    if (a) {
      ferme2();
      depile(() => {
        var _a4;
        return (_a4 = actions[a]) == null ? void 0 : _a4.call(actions);
      });
    } else if (e.target === v) {
      ferme2();
      depile(() => {
        var _a4;
        return (_a4 = actions.fermer) == null ? void 0 : _a4.call(actions);
      });
    }
  };
  (_b2 = $("button", v)) == null ? void 0 : _b2.focus({ preventScroll: true });
  return ferme2;
}
let audio;
const dortSon = () => {
  try {
    audio == null ? void 0 : audio.suspend();
  } catch {
  }
};
function reveilleSon() {
  try {
    audio != null ? audio : audio = new (window.AudioContext || window.webkitAudioContext)();
    audio.resume();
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
  if (sons[k]) sonne(k, k === "depart" ? 0.6 : 1);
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
  memo.ecrire("sons", sonMode);
  if (sonMode !== "voix") tais();
  reveilleSon();
  if (sonMode === "voix") dis("voix");
  else top321();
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
    if (window.Appareil) return window.Appareil.veille(!!oui);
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
  const maj = /* @__PURE__ */ new Date(), pr = prochaine(maj), auj = (pr == null ? void 0 : pr.n) === 0, fini = jourFait(maj), jours = joursDe(), ids = pr.ids.slice(0, TEMPOS[tempo].max);
  const lundi = plus(maj, -((maj.getDay() + 6) % 7));
  const titre = auj ? PROGRAMMES[programme].titre : fini ? "Bravo, c’est fait" : "Repos aujourd’hui";
  const sous = auj ? `${ids.length} exercices, environ ${minutes(ids)} minutes` : `Prochaine séance ${quand(pr.n)}`;
  const cours = seanceEnCours();
  const debut = plus(lundi, -21), total = histo.filter((h) => h.jour >= cle(debut)).reduce((a, h) => ({ s: a.s + 1, m: a.m + (h.min || 0), t: a.t + (h.series || 0) }), { s: 0, m: 0, t: 0 });
  const ligne = (id, nom, detail, ouvrable = true) => `<li><button class="ligne ${ouvrable ? "" : "fixe"}" ${ouvrable ? `data-fiche="${id}"` : "disabled"}><span class="g"><span class="vignette"><img src="${image(id + "v")}" alt="" loading="lazy"></span><span><b>${nom}</b><span class="petit">${detail}</span></span>${I.suite}</span></button></li>`;
  return `
  <section class="heros"><div class="mots"><p class="date">${maj.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }).replace(/^./, (c) => c.toUpperCase())}</p><h1>${titre}</h1><p>${sous}</p></div>
    <div class="scene">${vid(vedettes(ids)[0], 'id="vheros"')}</div><span class="legende" id="lheros">${legende(vedettes(ids)[0])}</span></section>
  <section class="zone" id="installer" ${invite || APK && !memo.lire("sansApk", 0) ? "" : "hidden"}><div class="conseil fermable"><button class="croix" data-a="plustard" aria-label="Ne plus proposer">${I.fermer}</button><b>Gardez l’appli sous la main</b>Elle s’ouvrira même sans réseau${APK ? ", avec un rappel les jours de séance" : ""}.<button class="gros plein" data-a="installer">Installer l’appli</button></div></section>
  ${RAPPEL && !rappel && !memo.lire("sansRappel", 0) ? `<section class="zone" id="carte-rappel"><div class="conseil fermable"><button class="croix" data-a="sansrappel" aria-label="Ne plus proposer">${I.fermer}</button><b>Un rappel les jours de séance&nbsp;?</b>Choisissez l’heure qui vous arrange.<button class="gros plein" data-a="rappel">Choisir l’heure</button></div></section>` : ""}
  ${cours ? `<section class="zone"><div class="conseil"><b>Séance en pause</b>Vous étiez à : ${cours.ou}. <button class="gros clair" style="margin-top:14px" data-a="oublier">Repartir de zéro</button></div></section>` : ""}
  <section class="zone"><h2>Cette semaine</h2><ul class="semaine">${[...Array(7)].map((_, i) => {
    const d = plus(lundi, i), f = jourFait(d);
    return `<li class="${f ? "fait" : jours[d.getDay()] ? "prevu" : ""} ${cle(d) === cle(maj) ? "jour" : ""}" aria-label="${JOURS[d.getDay()]}${f ? ", fait" : jours[d.getDay()] ? ", séance prévue" : ""}"><span>${JOURS[d.getDay()].slice(0, 3)}</span><i>${f ? I.ok : d.getDate()}</i></li>`;
  }).join("")}</ul></section>
  <section class="zone"><h2>${auj ? "Au programme" : `Au programme ${quand(pr.n)}`}</h2><button class="resume" data-a="reglages">${I.roue}<span>${resume()}</span></button><ul>
    ${ligne("e1", "Échauffement", "3 minutes, debout, sans élastique", false)}
    ${ids.map((id) => ligne(id, EXERCICES[id].nom, dose(id))).join("")}
    ${ligne("r1", "Respiration", "1 minute pour finir au calme", false)}</ul></section>
  <section class="zone"><h2>Mes 4 semaines</h2><div class="chiffres"><div><b>${total.s}</b>séance${total.s > 1 ? "s" : ""}</div><div><b>${total.m}</b>minute${total.m > 1 ? "s" : ""}</div><div><b>${total.t}</b>tour${total.t > 1 ? "s" : ""}</div></div>
    <div class="grille" aria-hidden="true">${[..."LMMJVSD"].map((l) => `<b>${l}</b>`).join("")}${[...Array(28)].map((_, i) => {
    const d = plus(debut, i);
    return `<i class="${jourFait(d) ? "fait" : jours[d.getDay()] ? "prevu" : ""} ${d > maj ? "futur" : ""} ${cle(d) === cle(maj) ? "auj" : ""}"></i>`;
  }).join("")}</div></section>
  <section class="zone">
    <button class="version" id="version">${I.maj}Version ${VERSION}</button></section>`;
}
const POMPES = [["", "Sans", ""], ["ex7", "Sur les pieds", ", pompes"], ["ex8", "Sur les genoux", ", pompes sur les genoux"]];
const resume = () => `${PROGRAMMES[programme].nom}${POMPES.find((x) => x[0] === pompes)[2]}, ${TEMPOS[tempo].nom} ${TEMPOS[tempo].w}/${TEMPOS[tempo].r}`;
const ROUES = { w: ["Effort", "secondes"], r: ["Repos", "secondes"], n: ["Tours", "par exercice"] }, CRAN = 48;
function reglages() {
  const rang = (titre, attr, l, note = "") => `<h3>${titre}</h3><div class="seg" role="group" aria-label="${titre}">${l.map(([k, n]) => `<button ${attr}="${k}">${n}</button>`).join("")}</div>${note}`;
  const roue = (k, [nom, unite]) => {
    const [a, b, pas] = CRANS[k];
    return `<div class="col ${k}"><b>${nom}</b><div class="roue" data-roue="${k}" tabindex="0" role="spinbutton" aria-label="${nom}, ${unite}" aria-valuemin="${a}" aria-valuemax="${b}">${Array.from({ length: (b - a) / pas + 1 }, (_, i) => `<i data-cran="${i}">${a + i * pas}</i>`).join("")}</div><small>${unite}</small></div>`;
  };
  const fini = () => {
    const y = scrollY;
    rendu(false);
    scrollTo(0, y);
  }, puis = (f2) => () => {
    fini();
    f2();
  };
  feuille(`<h2>Réglages</h2>
    ${rang("Effort et repos", "data-tempo", Object.entries(TEMPOS).map(([k, t]) => [k, t.nom]))}
    <div class="roues">${Object.entries(ROUES).map(([k, x]) => roue(k, x)).join("")}</div><p class="petit" id="bilan" aria-live="polite"></p>
    ${rang("Rythme", "data-prog", Object.entries(PROGRAMMES).map(([k, p]) => [k, p.court]), '<p class="petit" id="note-prog"></p>')}
    ${rang("Pompes avec élastique", "data-pompes", POMPES, '<p class="petit" id="note-pompes"></p>')}
    <div class="autres"><button class="reglage" data-son="ligne"></button>
    ${RAPPEL ? `<button class="reglage" data-a="rappel"><span>Rappel les jours de séance</span><span id="rappel">${etatRappel()}</span></button>` : ""}
    <button class="reglage" data-a="securite"><span>Règles de sécurité</span><span>Lire</span></button>
    ${APK ? '<button class="reglage" data-a="installer"><span>Appli Android</span><span>Installer</span></button>' : ""}
    <div class="reglage"><span>Vidéos sans connexion</span><span id="hors">${etatHors}</span></div></div>
    <div class="pile bas"><button class="gros" data-a="ok">Terminé</button></div>`, { ok: fini, fermer: fini, rappel: puis(choixRappel), securite: puis(securite), installer: puis(installeApk) });
  const f = $(".feuille"), roues = [...f.querySelectorAll(".roue")], val = (e) => {
    const [a, b, pas] = CRANS[e.dataset.roue];
    return Math.min(b, Math.max(a, a + Math.round(e.scrollTop / CRAN) * pas));
  };
  const cale = (e, v, doux) => e.scrollTo({ top: (v - CRANS[e.dataset.roue][0]) / CRANS[e.dataset.roue][2] * CRAN, behavior: doux && !calme() ? "smooth" : "auto" });
  const place = () => roues.forEach((e) => cale(e, TEMPOS[tempo][e.dataset.roue]));
  const montre = () => {
    for (const [attr, v] of [["tempo", tempo], ["prog", programme], ["pompes", pompes]]) f.querySelectorAll(`[data-${attr}]`).forEach((b) => b.setAttribute("aria-pressed", b.dataset[attr] === v));
    roues.forEach((e) => {
      const v = TEMPOS[tempo][e.dataset.roue];
      e.setAttribute("aria-valuenow", v);
      [...e.children].forEach((i) => i.classList.toggle("choisi", +i.textContent === v));
    });
    const ids = prochaine().ids.slice(0, TEMPOS[tempo].max);
    $("#bilan").textContent = `${ids.length} exercices par séance, environ ${minutes(ids)} minutes.`;
    $("#note-prog").textContent = PROGRAMMES[programme].resume + ".";
    $("#note-pompes").textContent = !pompes ? "Pas de pompes dans vos séances." : programme === "debout" ? "Elles s’ajoutent à votre séance debout." : "Elles remplacent la poussée avant.";
  };
  const tourne = () => {
    if (!f.isConnected) return;
    const o = {};
    roues.forEach((e) => {
      o[e.dataset.roue] = val(e);
    });
    if (Object.keys(o).every((k) => o[k] === TEMPOS[tempo][k])) return;
    const connu = ["tabata", "moyen"].find((t) => Object.keys(o).every((k) => o[k] === TEMPOS[t][k]));
    if (!connu) {
      regle(o);
      memo.ecrire("perso", o);
    }
    memo.ecrire("tempo", tempo = connu || "perso");
    vibre(8);
    montre();
  };
  roues.forEach((e) => {
    e.addEventListener("scroll", tourne, { passive: true });
    e.onkeydown = (k) => {
      const d = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[k.key];
      if (!d) return;
      k.preventDefault();
      const [a, b, pas] = CRANS[e.dataset.roue];
      cale(e, Math.min(b, Math.max(a, val(e) + d * pas)));
    };
  });
  f.addEventListener("click", (e) => {
    const b = e.target.closest("button,[data-cran]");
    if (!b) return;
    if (b.dataset.cran) return cale(b.parentElement, +b.textContent, true);
    if (b.dataset.son) return changeSon();
    if (b.dataset.tempo) {
      memo.ecrire("tempo", tempo = b.dataset.tempo);
      place();
    } else if (b.dataset.prog) {
      memo.ecrire("programme", programme = b.dataset.prog);
      majRappel();
    } else if ("pompes" in b.dataset) memo.ecrire("pompes", pompes = b.dataset.pompes);
    else return;
    montre();
  });
  place();
  montre();
  majSon();
  f.scrollTop = 0;
}
const securite = () => feuille(`<h2>Règles de sécurité</h2><ul class="liste-check">${["Chaise stable, sans roulettes, contre un mur.", "Chaussures fermées, jamais pieds nus avec l’élastique.", "Élastique sans fissure. Au moindre doute, prenez le deuxième.", "Gestes lents. On souffle pendant l’effort.", "Une douleur, un vertige : on arrête tout de suite.", "Un souci de santé ou une opération récente : demandez d’abord à votre médecin."].map((l) => `<li>${I.ok}<span>${l}</span></li>`).join("")}</ul><div class="pile"><button class="gros" data-a="ok">Compris</button></div>`, {});
const efforts = (id, tp = tempo) => EXERCICES[id].cotes || EXERCICES[id].plus ? Math.max(2, Math.round(TEMPOS[tp].n / 2)) : TEMPOS[tp].n;
const vedettes = (ids) => {
  const pret = (id) => !PROVISOIRES.includes(id), l = ids.filter(pret);
  return l.length ? l : Object.keys(EXERCICES).filter(pret);
};
const affiches = (lieu) => `<div class="galerie">${Object.entries(EXERCICES).filter(([, e]) => e.lieu === lieu).map(([id, e]) => `
  <button class="affiche ${e.lieu || ""}" data-fiche="${id}"><img src="${image(id + "a")}" alt=""><video data-vue src="${video(id)}" poster="${image(id + "a")}" muted loop playsinline preload="none" disablepictureinpicture aria-hidden="true"></video>${bientot(id)}<span class="bas"><b>${e.nom}</b><span>${e.zone}</span><em>${efforts(id)} × ${TEMPOS[tempo].w} s</em></span></button>`).join("")}</div>`;
const dose = (id) => `${efforts(id)} fois ${TEMPOS[tempo].w} secondes${EXERCICES[id].cotes ? `, chaque ${EXERCICES[id].bras ? "bras" : "jambe"}` : ""}`;
const LIEUX = [["", "Assis", "Sur une chaise stable."], ["debout", "Debout", "Avec l’élastique sous les pieds ou dans le dos."], ["sol", "Au sol", "Sur un tapis. Pour les pompes, deux fois par semaine au plus."]];
const exos = () => `<div class="titre-page"><h1>Les exercices</h1><p class="petit">Touchez un exercice pour voir la fiche.</p><div class="sauts">${LIEUX.map(([k, n]) => `<button data-lieu="${k}">${n}</button>`).join("")}</div></div>${LIEUX.map(([k, n, t]) => `<div class="titre-page" id="lieu-${k}"><h2>${n}</h2><p class="petit">${t}</p></div>${affiches(k || void 0)}`).join("")}`;
function fiche(id) {
  const e = EXERCICES[id];
  return `<article class="fiche"><div class="scene">${vid(id)}<button class="coin" data-a="montage">${I.boucle}Installer l’élastique</button></div><div class="corps">
    <h1>${e.nom}</h1><p class="bienfait">${e.bienfait}.</p><div class="etiquettes"><span>${e.zone}</span><span>${dose(id)}</span><span>${e.poignees ? "Avec poignées" : "Sans poignées"}</span></div></div>
    <section class="zone"><h2>Le mouvement</h2><ul class="etapes points">${e.geste.map((m) => `<li>${m}</li>`).join("")}</ul><div class="conseil"><b>Astuce</b>${e.astuce}</div></section>
    <section class="zone"><h2>La bonne posture</h2><div class="duo"><figure class="oui"><div class="cadre"><img src="${image(id + "b")}" alt=""><span class="marque">${I.ok}</span></div>${e.bon || "Dos droit, geste lent."}</figure><figure class="non"><div class="cadre"><img src="${image(id + "c")}" alt=""><span class="marque">${I.fermer}</span></div>${e.erreur}</figure></div></section></article>`;
}
function montage(id, bouton, actions) {
  const e = EXERCICES[id];
  feuille(`<h2>Installer l’élastique</h2>${e.poignees ? `<div class="photo"><img src="${image("poignee")}" alt="L’élastique passe dans la fente et traverse toute la poignée"></div>` : ""}<ol class="etapes" style="margin-top:16px">${e.montage.map((m) => `<li>${m}</li>`).join("")}</ol>${e.sans ? `<div class="conseil">${e.sans}</div>` : ""}<div class="pile"><button class="gros" data-a="ok">${bouton}</button></div>`, actions);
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
  e.target.classList.add("vit");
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
  $("#titre").textContent = vue.p === "fiche" ? EXERCICES[vue.id].nom : vue.p === "exos" ? "Les exercices" : "Élastique";
  $("#retour").hidden = vue.p !== "fiche";
  $("#roue").hidden = vue.p === "fiche";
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
  const ids = vedettes(prochaine().ids.slice(0, TEMPOS[tempo].max));
  let n = 0;
  minuterieHeros = setInterval(() => {
    const v = $("#vheros");
    if (!v || document.hidden || dort || enSeance() || scrollY > 500) return;
    n = (n + 1) % ids.length;
    v.style.opacity = 0;
    setTimeout(() => {
      if (!v.isConnected) return;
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
let dort = false, tDort;
function eveil() {
  clearTimeout(tDort);
  tDort = setTimeout(() => {
    if (enSeance()) return eveil();
    dort = true;
    document.querySelectorAll("#page video").forEach((v) => v.pause());
  }, 12e4 / VITE);
  if (dort) {
    dort = false;
    document.querySelectorAll("#page video").forEach((v) => {
      const c = v.getBoundingClientRect();
      if (c.bottom > 0 && c.top < innerHeight) joue(v);
    });
  }
}
for (const e of ["pointerdown", "keydown", "scroll", "focus"]) addEventListener(e, eveil, { passive: true });
let S = null, boucle = 0, dernier = 0;
function construit(ids, solo, tp = tempo) {
  if (!solo && TEMPOS[tp].max) ids = ids.slice(0, TEMPOS[tp].max);
  const e = [];
  let g = 0, avant = null;
  if (!solo) {
    e.push({ t: "verif", g });
    ECHAUFFEMENT.forEach((w) => e.push({ t: "temps", id: w.id, d: w.duree, g }));
    g++;
  }
  for (const id of ids) {
    const x = EXERCICES[id], cotes = !x.cotes ? [null] : x.bras ? ["droit", "gauche"] : ["gauche", "droite"];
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
  return (c == null ? void 0 : c.st) === "sifflet" && TEMPOS[c.tp] && (c.te || temps(c.tp)) === temps(c.tp) && Array.isArray(c.ids) && c.ids.length && c.ids.every((id) => EXERCICES[id]) && Date.now() - c.quand < 3 * 36e5 && c.i > 0 ? c : null;
}
function ouvre(ids, { solo = false, i = 0, stats, tp = tempo } = {}) {
  var _a2;
  reveilleSon();
  if (!solo) ids = ids.slice(0, TEMPOS[tp].max);
  const c = construit(ids, solo, tp);
  if (i >= c.e.length) i = 0;
  while (c.e[i].t === "work" || c.e[i].t === "rest") i--;
  S = { ids, solo, tp, ...c, i, t: 0, pause: false, series: 0, exos: {}, debut: Date.now(), actif: 0, ...stats };
  const s = $("#seance");
  s.innerHTML = `<div class="scene"><video id="vs" muted loop playsinline preload="auto" disablepictureinpicture></video></div>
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
  majRappel();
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
  majRappel();
  dortSon();
  appliqueMaj();
}
const E = () => S.e[S.i];
function sauve() {
  if (S.solo) return;
  const x = E();
  if (x.t === "fin") return memo.ecrire("cours", null);
  memo.ecrire("cours", { ids: S.ids, i: S.i, st: "sifflet", tp: S.tp, te: temps(S.tp), quand: Date.now(), ou: x.id ? TOUT[x.id].nom.toLowerCase() : "le début", stats: { series: S.series, exos: S.exos, actif: S.actif, effort: S.effort } });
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
  var _a2;
  const x = E(), v = $("#vs"), pan = $("#pan"), ex = EXERCICES[x.id];
  S.pause = false;
  S.relance = 0;
  S.phase = null;
  S.bipS = null;
  sauve();
  const chr = CHRONO[x.t];
  $("#seance").classList.remove("en-pause");
  $("#seance").classList.toggle("sifflet", !!chr);
  pan.className = chr ? "chrono " + x.t : "panneau";
  document.querySelectorAll(".fil i").forEach((b, k) => b.style.setProperty("--v", k < x.g ? 1 : k > x.g ? 0 : part(x)));
  if (x.t === "fin") return fin();
  const membre = (ex == null ? void 0 : ex.bras) ? "bras" : "jambe", demo = x.t === "verif" ? "r1" : x.id;
  source(v, demo);
  v.classList.toggle("miroir", x.c === ((ex == null ? void 0 : ex.bras) ? "gauche" : "droite"));
  v.playbackRate = x.t === "calme" ? 0.5 : 1;
  if (FIXE[x.t]) {
    v.pause();
    try {
      v.currentTime = 0;
    } catch {
    }
  } else joue(v);
  if (x.t === "work" || x.t === "temps") {
    tais();
    depart();
    $("#info").classList.remove("vu");
  }
  const cmd = (g, d) => `<div class="commandes"><button data-s="saute">${g}</button><button class="pause" data-s="pause" aria-label="Pause">${I.pause}</button><button data-s="aide">${d}</button></div>`;
  const anneau = `<div class="anneau"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54"/><circle cx="60" cy="60" r="54"/></svg><b id="reste"></b></div>`;
  const qui = `<span class="nom">${ex == null ? void 0 : ex.nom}${x.c ? `<em>${ex.bras ? "Bras" : "Jambe"} ${x.c}</em>` : ""}</span>`;
  const cadran = () => `<button class="cadran" data-s="pause" aria-label="Pause ou reprise"><span id="mot">${x.t === "work" ? "Effort" : "Repos"}</span><b id="reste">${x.d}</b>${qui}</button>`;
  const cycles = () => `<div class="cycles" aria-hidden="true">${S.e.filter((y) => y.g === x.g && y.c === x.c && y.t !== "inst").map((y) => `<i class="${y.t}" style="flex:${y.d} 1 0%;--v:${S.e.indexOf(y) < S.i ? 1 : 0}" ${y === x ? 'id="part"' : ""}></i>`).join("")}</div>`;
  const P = {
    inst: () => `<div class="rang"><div><span id="mot">${x.change ? `Changez de ${membre}` : "Installez-vous"}</span><h2>${ex.nom}${x.c ? `<br><small>${ex.bras ? "Bras" : "Jambe"} ${x.c}</small>` : ""}</h2></div><b id="reste">${x.d}</b></div><ol class="etapes">${(x.change ? ex.montage.slice(1) : ex.montage).map((m, k) => `<li><span>${m}${ex.poignees && !x.change && !k ? ' <button class="voir" data-s="aide">Voir la photo</button>' : ""}</span></li>`).join("")}</ol><div class="commandes"><button data-s="plus">+ 15 s</button><button class="pause" data-s="pause" aria-label="Pause">${I.pause}</button><button data-s="vite">Je suis prêt</button></div>`,
    work: () => `${cadran()}${cycles()}<p class="tour">Tour ${x.s} sur ${x.tours}<span id="total"></span></p>${cmd("Passer", "Montage")}`,
    rest: () => `${cadran()}${cycles()}<p class="tour">Ensuite : tour ${x.s + 1} sur ${x.tours}<span id="total"></span></p>${cmd("Passer", "+ 15 s")}`,
    verif: () => `<h2>On vérifie, puis on y va</h2><ul class="liste-check">${["Chaise stable, sans roulettes, contre un mur", "Chaussures fermées aux pieds", "Un verre d’eau à portée de main", "Élastique en bon état, sans fissure"].map((l) => `<li>${I.ok}<span>${l}</span></li>`).join("")}</ul><div class="pile"><button class="gros" data-s="suite">Je suis prêt</button></div>`,
    temps: () => `<div class="rang"><div><p class="petit">Échauffement</p><h2>${TOUT[x.id].nom}</h2></div>${anneau}</div><p style="margin:8px 0 16px">${TOUT[x.id].consigne}</p>${cmd("Passer", "+ 15 s")}`,
    calme: () => `<div class="rang"><div><p class="petit">Pour finir</p><h2 id="ordre"></h2></div>${anneau}</div><p style="margin:8px 0 16px">Respirez lentement. Buvez un verre d’eau après.</p>${cmd("Passer", "+ 15 s")}`
  };
  pan.classList.remove("entre");
  pan.innerHTML = P[x.t]();
  pan.scrollTop = 0;
  void pan.offsetWidth;
  if (x.t !== "work" && x.t !== "rest") pan.classList.add("entre");
  pan.style.setProperty("--r", 1);
  const dit = {
    // noms des sons enregistrés
    verif: "verif",
    temps: x.id,
    calme: "calme",
    inst: x.change ? ex.bras ? "c-bras" : "c-" + x.c : "i-" + x.id,
    rest: x.s + 1 === x.tours ? "dernier-tour" : "repos-court"
  }[x.t];
  const delai = x.t === "temps" ? 1e3 : !S.stop ? 0 : x.t !== "rest" ? 1900 : 900;
  x.voix = dit ? { k: dit, a: delai / 1e3 } : null;
  x.presse = 0;
  if (dit) {
    if (delai) setTimeout(() => {
      if (S && E() === x && !S.pause) dis(dit);
    }, delai);
    else dis(dit);
  }
  S.stop = false;
  (_a2 = $(".gros:not(.clair),.pause", pan)) == null ? void 0 : _a2.focus({ preventScroll: true });
}
const CHRONO = { inst: 1, work: 1, rest: 1 }, FIXE = { rest: 1 };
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
    const k = Math.ceil(S.relance), r2 = $("#reste");
    if (k > 0) {
      if (S.bipR !== k) {
        S.bipR = k;
        r2.textContent = k;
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
  if (!x.d) return;
  const reste = Math.max(0, x.d - S.t), n = Math.ceil(reste);
  (_a2 = $(".anneau")) == null ? void 0 : _a2.style.setProperty("--r", reste / x.d);
  const r = $("#reste");
  if (r && r.textContent != n) r.textContent = n;
  if (n !== S.bipS) {
    S.bipS = n;
    if (x.t === "temps" && n <= 3 && n > 0) top321();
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
  if (reste <= 0) {
    if (x.t === "temps" && S.e[S.i + 1].t !== "temps") cloche(x);
    avance();
  }
}
function cloche(x) {
  const y = S.e[S.i + 1];
  S.stop = true;
  stop(y.g !== x.g || y.t === "fin");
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
      cloche(x);
    }
  }
  if (reste <= 0) avance();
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
        recule();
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
    histo.push({ jour: cle(/* @__PURE__ */ new Date()), complet, min, series: S.series, exos: Object.keys(S.exos) });
    histo = histo.slice(-400);
    memo.ecrire("histo", histo);
    majRappel();
  }
  const pr = prochaine(/* @__PURE__ */ new Date(), !complet);
  $("#seance").insertAdjacentHTML("beforeend", `<div class="final" role="dialog" aria-label="Séance terminée">${S.series ? `<div class="fete" aria-hidden="true">${[...Array(22)].map((_, k) => `<i style="--x:${k * 37 % 100}vw;--t:${k * 53 % 360}deg;--d:${k * 29 % 90 / 100}s"></i>`).join("")}</div>` : ""}<svg class="boucle" viewBox="0 0 320 170" aria-hidden="true"><path pathLength="1" d="M160 85C120 20 30 15 25 85s95 65 135 0 130-70 135 0-95 65-135 0"/>${S.series ? '<path class="coche" pathLength="1" d="M124 86l26 27 48-54"/>' : ""}</svg>
    <div><h1>${S.series ? "Bravo !" : "À bientôt"}</h1><p style="margin-top:8px">${complet ? "Séance terminée. " : S.series ? "C’est toujours ça de fait. " : ""}${S.solo ? "" : pr.n ? `Rendez-vous ${quand(pr.n)}.` : "La séance complète vous attend encore aujourd’hui."}</p></div>
    ${!S.series ? "" : `<div class="chiffres"><div><b>${min}</b>minute${min > 1 ? "s" : ""}</div><div><b>${S.series}</b>tour${S.series > 1 ? "s" : ""}</div><div><b>${Math.floor((S.effort || 0) / 60)}:${String((S.effort || 0) % 60).padStart(2, "0")}</b>d’effort</div></div>`}
    ${S.series ? "<p>Pensez à boire un verre d’eau.</p>" : ""}<button class="gros" data-s="terminer">Terminer</button></div>`);
  $(".final .gros").focus({ preventScroll: true });
  if (S.series && !S.stop) siffle("fin");
  setTimeout(() => {
    if (S) dis(S.series ? "bravo" : "bientot");
  }, S.series ? 2500 : 500);
}
let sortie = false;
$("#seance").addEventListener("click", (e) => {
  var _a2, _b2;
  const b = e.target.closest("[data-s]");
  if (!b || !S || E().t === "fin" && b.dataset.s !== "terminer") return;
  reveilleSon();
  const x = E();
  const plusT = () => {
    x.d += 15;
    $("#info").classList.remove("vu");
  };
  (_b2 = (_a2 = {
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
      recule();
    },
    aide() {
      if (x.t === "temps" || x.t === "calme" || x.t === "rest") return plusT();
      const avait = S.pause;
      pause(true);
      const ok = () => {
        if (!avait) pause(false);
      };
      montage(x.id, "Reprendre", { ok, fermer: ok });
    }
  })[b.dataset.s]) == null ? void 0 : _b2.call(_a2);
});
document.addEventListener("click", (e) => {
  var _a2, _b2, _c2;
  const b = e.target.closest("button");
  if (!b || b.closest("#voile")) return;
  if (b.dataset.fiche) return va({ p: "fiche", id: b.dataset.fiche }, { source: b.matches(".affiche") ? b : $(".vignette", b) });
  if (b.dataset.p) {
    if (b.dataset.p === vue.p) return scrollTo({ top: 0, behavior: "smooth" });
    return b.dataset.p === "accueil" && ((_a2 = history.state) == null ? void 0 : _a2.p) === "exos" ? recule() : va({ p: b.dataset.p });
  }
  if ("lieu" in b.dataset) {
    $("#lieu-" + b.dataset.lieu).scrollIntoView({ behavior: calme() ? "auto" : "smooth" });
    return;
  }
  if (b.id === "version") return forceMaj();
  if (b.id === "retour") return recule();
  if (b.id === "son") return changeSon();
  if (b.id === "roue") return reglages();
  (_c2 = (_b2 = {
    son: changeSon,
    montage: () => montage(vue.id, "Compris", {}),
    solo: () => ouvre([vue.id], { solo: true }),
    commencer() {
      const p = prochaine();
      if (p.n === 0) return ouvre(p.ids);
      feuille(`<h2>${jourFait(/* @__PURE__ */ new Date()) ? "Déjà fait aujourd’hui" : "Pas de séance prévue aujourd’hui"}</h2><p>Le repos compte aussi. Vous pouvez quand même faire celle de ${quand(p.n)}.</p><div class="pile"><button class="gros" data-a="oui">Faire la séance</button><button class="gros clair" data-a="non">Me reposer</button></div>`, { oui: () => ouvre(p.ids) });
    },
    reprendre() {
      const c = seanceEnCours();
      c ? ouvre(c.ids, { i: c.i, stats: c.stats, tp: c.tp }) : rendu();
    },
    oublier() {
      memo.ecrire("cours", null);
      rendu(false);
    },
    reglages,
    rappel: choixRappel,
    sansrappel() {
      memo.ecrire("sansRappel", 1);
      $("#carte-rappel").hidden = true;
    },
    plustard() {
      invite = null;
      memo.ecrire(APK ? "sansApk" : "sansInstaller", 1);
      $("#installer").hidden = true;
    },
    async installer() {
      var _a3;
      if (APK) return installeApk();
      if (!invite) return;
      invite.prompt();
      await invite.userChoice;
      invite = null;
      (_a3 = $("#installer")) == null ? void 0 : _a3.setAttribute("hidden", "");
    }
  })[b.dataset.a]) == null ? void 0 : _c2.call(_b2);
});
addEventListener("popstate", (e) => {
  var _a2, _b2, _c2;
  recul = 0;
  if (apresRetour) {
    const f = apresRetour;
    apresRetour = null;
    return f();
  }
  if (!$("#voile").hidden && !sortie) {
    if (enSeance()) history.pushState({ seance: 1 }, "");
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
  const n = ((_c2 = e.state) == null ? void 0 : _c2.p) ? e.state : { p: "accueil" };
  if (n.p !== vue.p || n.id !== vue.id) va(n, { pousse: false });
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    dortSon();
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
      eveil();
      majRappel();
      verifie();
    }
  }
});
let jourAffiche = cle(/* @__PURE__ */ new Date());
const APK = /Android/.test(navigator.userAgent) && !/ElastiqueApp/.test(navigator.userAgent) && !matchMedia("(display-mode: standalone)").matches;
function proposeApk() {
  var _a2;
  if (!APK || memo.lire("vuApk", 0) || vue.p !== "accueil" || enSeance() || !$("#voile").hidden) return;
  const vu = () => memo.ecrire("vuApk", 1);
  feuille(`<h2>Installer Élastique</h2><p>L’appli s’ouvrira en plein écran, même sans réseau, avec un rappel les jours de séance.</p><div class="pile"><button class="gros" data-a="oui">Installer l’appli</button><button class="gros clair" data-a="fermer">Continuer dans le navigateur</button></div>`, { oui() {
    vu();
    installeApk();
  }, fermer: vu });
  (_a2 = document.activeElement) == null ? void 0 : _a2.blur();
}
function installeApk() {
  const a = document.createElement("a");
  a.href = "elastique.apk";
  a.download = "elastique.apk";
  document.body.append(a);
  a.click();
  a.remove();
  feuille(`<h2>L’appli se télécharge</h2><ol class="etapes" style="margin:16px 0"><li><span>Ouvrez le fichier <b>elastique.apk</b> téléchargé.</span></li><li><span>Si Android le demande, autorisez votre navigateur à installer des applis.</span></li><li><span>Touchez <b>Installer</b>, puis ouvrez <b>Élastique</b>.</span></li></ol><div class="pile"><button class="gros" data-a="ok">Compris</button></div>`, {});
}
const RAPPEL = !!((_b = window.Appareil) == null ? void 0 : _b.rappel);
let rappel = memo.lire("rappel", null);
const heure = (r) => `${r.h} h${r.m ? " " + String(r.m).padStart(2, "0") : ""}`;
const etatRappel = () => !rappel ? "Non" : window.Appareil.notifs() ? heure(rappel) : "Bloqué";
function sansSonner() {
  const auj = /* @__PURE__ */ new Date(), jours = joursDe();
  for (const d of [auj, plus(auj, 1)]) if (jours[d.getDay()] && (jourFait(d) || programme !== "doux" && jourFait(plus(d, -1)) || d === auj && enSeance() && S && !S.solo)) return cle(d);
  return "";
}
function majRappel() {
  if (!RAPPEL) return;
  window.Appareil.rappel(JSON.stringify({ actif: !!rappel, h: (rappel == null ? void 0 : rappel.h) || 0, m: (rappel == null ? void 0 : rappel.m) || 0, jours: Object.keys(PROGRAMMES[programme].jours).map(Number), titre: PROGRAMMES[programme].titre, fait: sansSonner() }));
  const l = $("#rappel");
  if (l) l.textContent = etatRappel();
}
window.rappelAccord = (oui) => {
  var _a2;
  if (oui) {
    memo.ecrire("sansRappel", 1);
    (_a2 = $("#carte-rappel")) == null ? void 0 : _a2.setAttribute("hidden", "");
    info(`Rappel réglé à ${heure(rappel)}, les jours de séance.`);
  } else info("Android bloque les notifications. Autorisez-les pour Élastique dans les réglages du téléphone.", 6e3);
  majRappel();
};
function choixRappel() {
  let t = rappel ? rappel.h * 60 + rappel.m : 540;
  feuille(`<h2>Rappel des séances</h2><p>Une notification, seulement les jours de séance.</p>
    <div class="heure"><button class="rond" data-pas="-30" aria-label="Plus tôt">−</button><b aria-live="polite"></b><button class="rond" data-pas="30" aria-label="Plus tard">+</button></div>
    <div class="pile"><button class="gros" data-a="oui">${rappel ? "Garder cette heure" : "Activer le rappel"}</button>${rappel ? '<button class="gros clair" data-a="non">Ne plus me rappeler</button>' : '<button class="gros clair" data-a="fermer">Pas maintenant</button>'}</div>`, {
    oui() {
      rappel = { h: Math.floor(t / 60), m: t % 60 };
      memo.ecrire("rappel", rappel);
      window.Appareil.demandeNotifs();
    },
    non() {
      rappel = null;
      memo.ecrire("rappel", null);
      majRappel();
      info("Rappel désactivé.");
    }
  });
  const b = $(".heure b"), montre = () => {
    b.textContent = heure({ h: Math.floor(t / 60), m: t % 60 });
  };
  montre();
  document.querySelectorAll(".heure [data-pas]").forEach((x) => {
    x.onclick = () => {
      t = Math.min(1290, Math.max(360, t + +x.dataset.pas));
      montre();
    };
  });
}
let invite = null, etatHors = "En attente", reg = null, attente = null;
addEventListener("beforeinstallprompt", (e) => {
  var _a2;
  e.preventDefault();
  if (APK || memo.lire("sansInstaller", 0)) return;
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
let enregistre = false;
async function gardeVideos() {
  if (enregistre) return;
  enregistre = true;
  try {
    await gardeTout();
  } finally {
    enregistre = false;
  }
}
async function gardeTout() {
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
async function verifie() {
  if (force || Date.now() - verif < 6e4) return;
  verif = Date.now();
  try {
    const r = await fetch("version.json?t=" + Date.now(), { cache: "no-store" });
    if (!r.ok) throw 0;
    const { version } = await r.json();
    if (version === VERSION || force) return;
    if (sessionStorage.getItem("elan.maj") === version) return;
    attente = version;
    if (enSeance()) return;
    await appliqueMaj();
  } catch {
  }
}
let force = false;
async function forceMaj() {
  var _a2;
  if (force) return;
  force = true;
  const b = $("#version");
  b == null ? void 0 : b.classList.add("tourne");
  info("Mise à jour en cours…", 25e3);
  try {
    const v = await Promise.race([(async () => {
      const lit = async (u) => {
        const r2 = await fetch(u + (u.includes("?") ? "&" : "?") + "frais=" + Date.now(), { cache: "no-store" });
        if (!r2.ok) throw 0;
        return r2.text();
      };
      const { version } = JSON.parse(await lit("version.json"));
      if (!(await lit("index.html")).includes(`app.js?v=${version}"`)) throw 0;
      await Promise.all(["app.css", "app.js", "donnees.js", "medias.js"].map((f) => lit(`${f}?v=${version}`)));
      return version;
    })(), new Promise((_, non) => setTimeout(non, 2e4))]);
    if (enSeance()) {
      force = false;
      return;
    }
    sessionStorage.setItem("elan.maj", v);
    const r = await ((_a2 = navigator.serviceWorker) == null ? void 0 : _a2.getRegistration());
    if (r) await r.unregister();
    if ("caches" in window) {
      for (const k of await caches.keys()) if (k.startsWith("elan-") && k !== "elan-medias") await caches.delete(k);
    }
    await Promise.all(["./", "index.html", ...["app.css", "app.js", "donnees.js", "medias.js"].map((f) => `${f}?v=${v}`)].map((u) => fetch(u, { cache: "reload" }).catch(() => {
    })));
    location.reload();
  } catch {
    force = false;
    b == null ? void 0 : b.classList.remove("tourne");
    info(navigator.onLine ? "Mise à jour impossible pour l’instant. Réessayez plus tard." : "Pas de connexion. Réessayez plus tard.");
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
$("#roue").innerHTML = I.roue;
$("#son").dataset.son = "rond";
vue = ((_c = history.state) == null ? void 0 : _c.p) ? { ...history.state } : { p: "accueil" };
delete vue.f;
if (vue.p === "fiche" && !EXERCICES[vue.id]) vue = { p: "accueil" };
history.replaceState({ ...vue }, "");
rendu();
garde(false);
majRappel();
eveil();
setTimeout(proposeApk, 900);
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
