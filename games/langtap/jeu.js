// LangTap : prototype. Chemins relatifs : fonctionne tel quel sous /games/langtap/
'use strict';

// ---------- textes ----------
const T = {
  fr: {
    difficulte: 'Difficulté', standard: 'normal', difficile: 'difficile', sauvage: 'sauvage',
    round: 'Round', pts: 'pts', indices: 'Indices',
    trad: 'Traduction', fam: 'Famille de la langue', nom: 'Nom de la langue', gratuit: 'gratuit',
    valider: 'Valider', suivant: 'Round suivant →', voirfin: 'Voir mon résultat →',
    vousCliquez: 'Vous cliquez sur', mer: 'la mer',
    dans: 'Dans la zone !', km: 'km de la zone', bon: 'bon pays', mauvais: 'mauvais pays', famille: 'Famille',
    stats: 'Stats', parties: 'parties', moyenne: 'moyenne', record: 'record', serie: 'série',
    repartition: 'Répartition des scores', aucune: 'Aucune partie terminée pour l’instant.',
    partager: 'Partager', copie: 'Copié !', rejouer: 'Rejouer ce jour (test)',
    quitter: 'Quitter le mode réseaux', camKo: 'Caméra indisponible ici. Autorise l’accès à la caméra, ou ajoute ta vidéo au montage.',
    test: 'Mode test : jour joué', exportTxt: 'Scores enregistrés sur cet appareil (JSON)',
    autreLangue: 'English', social: 'Mode réseaux sociaux', infos: 'Infos',
    niveaux: ['', 'Évident', 'Facile', 'Moyen', 'Compliqué', 'Difficile', 'Extrême', 'Abominable', 'Alien'],
  },
  en: {
    difficulte: 'Difficulty', standard: 'normal', difficile: 'hard', sauvage: 'savage',
    round: 'Round', pts: 'pts', indices: 'Hints',
    trad: 'Translation', fam: 'Language family', nom: 'Language name', gratuit: 'free',
    valider: 'Confirm', suivant: 'Next round →', voirfin: 'See my result →',
    vousCliquez: 'You are clicking on', mer: 'the sea',
    dans: 'Inside the area!', km: 'km from the area', bon: 'right country', mauvais: 'wrong country', famille: 'Family',
    stats: 'Stats', parties: 'games', moyenne: 'average', record: 'best', serie: 'streak',
    repartition: 'Score distribution', aucune: 'No finished game yet.',
    partager: 'Share', copie: 'Copied!', rejouer: 'Replay this day (test)',
    quitter: 'Leave social mode', camKo: 'Camera unavailable here. Allow camera access, or add your video when editing.',
    test: 'Test mode: day played', exportTxt: 'Scores recorded on this device (JSON)',
    autreLangue: 'Français', social: 'Social media mode', infos: 'Info',
    niveaux: ['', 'Obvious', 'Easy', 'Medium', 'Tricky', 'Hard', 'Extreme', 'Abominable', 'Alien'],
  }
};
const AIDE = {
  fr: `<h2>Comment jouer</h2>
<p>Chaque jour, 5 rounds. À chaque round, une ou plusieurs phrases dans une langue mystère. <b>Touchez la carte là où vous auriez le plus de chances de lire cette phrase</b>, puis validez.</p>
<h3>Les points</h3>
<p>Les rounds valent 100, 150, 200, 250 puis 300 points : 1000 au maximum. Dans la zone de la langue, vous marquez tout. En dehors, les points baissent avec la distance, moins vite si vous êtes dans un <b>bon pays</b> (un pays où se trouve une partie de la zone).</p>
<h3>Les indices</h3>
<p>La traduction est gratuite. La famille de la langue coûte 25 % des points du round, son nom 50 %. Ils se cumulent.</p>
<h3>Qu’est-ce qui est juste ?</h3>
<p>Une langue officielle ou parlée par tout un pays : le pays entier est juste. Sinon, la zone où elle est parlée par sa population locale. Si les frontières ont bougé, c’est juste ; si les gens ont bougé, c’est faux : les diasporas ne comptent pas. Le russe est juste dans toute l’ex-URSS. Les variétés de l’arabe partagent les mêmes bons pays.</p>
<h3>Difficulté</h3>
<p>Normal du lundi au samedi (sauf mercredi), difficile le mercredi, sauvage le dimanche.</p>
<h3>Crédits</h3>
<p>Phrases : <a href="https://tatoeba.org" target="_blank" rel="noopener">Tatoeba</a> (CC BY 2.0 FR). Zones : Glottography (CC BY 4.0), Glottolog, CLDR. Carte : Natural Earth. Un jeu du <a href="https://www.lebourbistan.com" target="_top">Bourbistan</a>.</p>`,
  en: `<h2>How to play</h2>
<p>Every day, 5 rounds. Each round shows one or more sentences in a mystery language. <b>Tap the map where you would be most likely to read that sentence</b>, then confirm.</p>
<h3>Points</h3>
<p>Rounds are worth 100, 150, 200, 250 and 300 points: 1000 max. Inside the language's area you score everything. Outside, points drop with distance, more slowly if you are in a <b>right country</b> (a country holding part of the area).</p>
<h3>Hints</h3>
<p>The translation is free. The language family costs 25% of the round's points, its name 50%. They add up.</p>
<h3>What counts as right?</h3>
<p>An official language, or one spoken across a whole country: the whole country counts. Otherwise, the area where its local population speaks it. If borders moved, it counts; if people moved, it does not: diasporas don't count. Russian counts across the former USSR. Arabic varieties share the same right countries.</p>
<h3>Difficulty</h3>
<p>Normal Monday to Saturday (except Wednesday), hard on Wednesday, savage on Sunday.</p>
<h3>Credits</h3>
<p>Sentences: <a href="https://tatoeba.org" target="_blank" rel="noopener">Tatoeba</a> (CC BY 2.0 FR). Areas: Glottography (CC BY 4.0), Glottolog, CLDR. Map: Natural Earth. A game by <a href="https://www.lebourbistan.com" target="_top">Le Bourbistan</a>.</p>`
};

let L = 'fr';
try { L = new URLSearchParams(location.search).get('lang') || localStorage.getItem('langtap-ui') || ((navigator.language || 'fr').startsWith('fr') ? 'fr' : 'en'); } catch (e) {}
if (!T[L]) L = 'fr';
const t = k => T[L][k];
const $ = id => document.getElementById(id);
const CLE_SCORES = 'langues-scores';
// couleur de chaque niveau : une seule progression continue, vert → jaune → orange → rouge → cramoisi → violet → noir
const COUL_NIV = ['', '#3ecf6e', '#a3d94a', '#ffd23f', '#ff9f1c', '#ff4d3a', '#c81d5a', '#7b3fe4', '#000000'];
// anneau de score : vermillon → orange → jaune → vert à mesure qu'on approche du maximum
const coulScore = f => d3.interpolateRgbBasis(['#ff5a36', '#ff9f1c', '#ffd23f', '#3ecf6e'])(Math.max(0, Math.min(1, f)));
const SEUIL_DETAIL = 1700; // largeur du monde à l'écran (px) au-delà de laquelle on passe en pleine précision
const DEBUT = Date.UTC(2027, 0, 1);
let CFG, JOURS, ZONES, MONDE, FRONTIERES, COTES, LACS, PAYS = {}, LITE = {}, TERRE, REGIONS;
let jour, idx, etat, totalJour = 0, journal = [];
let svg, proj, path, zoom, W, H, kZoom = 1, kMin = 1, HAUT = 0;   // HAUT : hauteur de carte recouverte par le bandeau (plein écran)

Promise.all(['config.json', 'data/jours.json', 'data/zones.json', 'data/monde.topo.json', 'data/lacs.topo.json', 'data/monde_lite.topo.json', 'data/regions.topo.json'].map(u => fetch(u + '?v=' + (window.LT_VERSION || '')).then(r => r.json())))
  .then(([c, j, z, topo, lacs, lite, reg]) => {
    CFG = c; JOURS = j.jours; ZONES = z;
    // TopoJSON : chaque frontière n'existe qu'une fois, les pays voisins s'emboîtent exactement
    MONDE = topojson.feature(topo, topo.objects.pays);
    FRONTIERES = topojson.mesh(topo, topo.objects.pays, (a, b) => a !== b);
    COTES = topojson.mesh(topo, topo.objects.pays, (a, b) => a === b);
    LACS = topojson.feature(lacs, lacs.objects.lacs);
    TERRE = topojson.merge(topo, topo.objects.pays.geometries);
    // carte allégée pour le faible zoom (affichage seulement : les calculs utilisent toujours la pleine précision)
    LITE = { pays: topojson.feature(lite, lite.objects.pays), front: topojson.mesh(lite, lite.objects.pays, (a, b) => a !== b),
      cotes: topojson.mesh(lite, lite.objects.pays, (a, b) => a === b), terre: topojson.merge(lite, lite.objects.pays.geometries) };
    REGIONS = topojson.mesh(reg, reg.objects.regions);
    MONDE.features.forEach(f => PAYS[f.properties.code] = f);
    initCarte(); initUI();
    const q = new URLSearchParams(location.search).get('jour');
    demarrerJour(q ? Math.max(0, Math.min(JOURS.length - 1, +q - 1)) : jourDuJour());
  });

function jourDuJour() {
  // en test : les 7 premiers jours du calendrier tournent en boucle
  const n = new Date(), d = Date.UTC(n.getFullYear(), n.getMonth(), n.getDate());
  const k = Math.floor((d - DEBUT) / 864e5);
  return ((k % CFG.boucle_test) + CFG.boucle_test) % CFG.boucle_test;
}
const numeroDuJour = i => Math.round((Date.UTC(...JOURS[i].date.split('-').map((v, k) => k === 1 ? v - 1 : +v)) - DEBUT) / 864e5) + 1;
function dateAffichee(iso) { const [a, m, d] = iso.split('-'); return L === 'fr' ? `${d}/${m}/${a}` : `${m}/${d}/${a}`; }
const drapeau = code => code && /^[A-Z]{2}$/.test(code) ? String.fromCodePoint(...[...code].map(c => 0x1F1E6 + c.charCodeAt(0) - 65)) : '';
const nomPays = f => f.properties[L] || f.properties.fr;
const maj = s => s ? s.charAt(0).toLocaleUpperCase(L) + s.slice(1) : s;   // majuscule initiale uniforme (familles, langues)
const nomLangue = z => maj(L === 'fr' ? z.fr : z.en);
const estMobile = () => window.matchMedia('(max-width: 899px)').matches;
let phIdx = 0;

// ---------- interface ----------
function initUI() {
  $('btValider').onclick = valider;
  $('btSuivant').onclick = () => { if (idx < 4) { idx++; afficherManche(); sauver(); } else finJour(); };
  $('btTrad').onclick = () => { etat.trad = !etat.trad; afficherManche(true); sauver(); };
  $('btFam').onclick = () => { etat.fam = true; afficherManche(true); sauver(); };
  $('btNom').onclick = () => { etat.nom = true; afficherManche(true); sauver(); };
  $('btlang').onclick = () => { L = L === 'fr' ? 'en' : 'fr'; try { localStorage.setItem('langtap-ui', L); } catch (e) {} textes(); afficherManche(true); if (etat.fini) majResultat(); };
  $('btinfo').onclick = () => ouvrir(AIDE[L] + zoneTest(), 'btinfo');
  $('btstats').onclick = () => ouvrir(statsHTML(), 'btstats');
  $('btFermer').onclick = fermer; $('voile').onclick = fermer;
  document.addEventListener('keydown', e => { if (e.key === 'Escape') fermer(); });
  $('btsocial').onclick = () => modeSocial(true);
  // menu mobile
  const ouvrirMenu = on => $('menuMobile').classList.toggle('cache', !on);
  $('btmenu').onclick = () => ouvrirMenu(true); $('btmenuFermer').onclick = () => ouvrirMenu(false);
  $('mInfo').onclick = () => { ouvrirMenu(false); $('btinfo').click(); };
  $('mStats').onclick = () => { ouvrirMenu(false); $('btstats').click(); };
  $('mLang').onclick = () => { ouvrirMenu(false); $('btlang').click(); };
  $('mSocial').onclick = () => { ouvrirMenu(false); modeSocial(true); };
  // le mode réseaux n'existe que sur téléphone et tablette (écran tactile), jamais sur ordinateur même en fenêtre étroite
  $('mSocial').classList.toggle('cache', !window.matchMedia('(pointer: coarse)').matches);
  // indices repliables sur mobile
  $('indices').classList.add('replie');
  $('lblindices').onclick = () => { if (estMobile()) { $('indices').classList.toggle('replie'); majLblIndices(); } };
  // sur mobile, le bouton Indices est en haut à gauche de la carte des phrases
  $('lblindicesM').onclick = () => { $('indices').classList.toggle('replie'); majLblIndices(); };
  // une seule phrase à la fois sur mobile
  $('phPrec').onclick = () => { phIdx = (phIdx + M().phrases.length - 1) % M().phrases.length; montrerPhrase(); };
  $('phSuiv').onclick = () => { phIdx = (phIdx + 1) % M().phrases.length; montrerPhrase(); };
  $('btquitterSocial').onclick = () => modeSocial(false);
  // la carte se redessine dès que la scène change de taille (polices chargées, phrases longues, rotation, mode réseaux)
  const ro = new ResizeObserver(() => { clearTimeout(window._rz); window._rz = setTimeout(redimensionner, 80); }); ro.observe($('scene')); ro.observe($('bandeau'));
  textes();
}

function majLblIndices() {
  const fl = $('indices').classList.contains('replie') ? ' ▾' : ' ▴';
  $('lblindices').textContent = t('indices') + (estMobile() ? fl : ''); $('lblindicesM').textContent = t('indices') + fl;
}
function montrerPhrase() {
  const n = M().phrases.length;
  document.querySelectorAll('#phrases .phrase').forEach((e, i) => e.classList.toggle('active', i === phIdx));
  $('phNav').style.visibility = n > 1 ? 'visible' : 'hidden'; $('phNum').textContent = `${phIdx + 1}/${n}`;
}
function textes() {
  document.documentElement.lang = L;
  $('drapeau').textContent = L === 'fr' ? '🇬🇧' : '🇫🇷'; $('btlang').title = t('autreLangue');
  $('btsocial').title = t('social');
  $('lblstats').textContent = t('stats'); $('lblinfo').textContent = t('infos'); majLblIndices();
  $('mInfo').textContent = t('infos'); $('mStats').textContent = t('stats'); $('mLang').textContent = L === 'fr' ? '🇬🇧' : '🇫🇷'; $('mLang').title = t('autreLangue'); $('mSocial').title = t('social');
  $('btValider').textContent = t('valider'); $('btquitterSocial').title = t('quitter');
  if (jour != null) enteteJour();
}

function enteteJour() {
  const j = JOURS[jour], n = numeroDuJour(jour);
  $('numero').textContent = '#' + n; $('mqNumero').textContent = '#' + n;
  $('date').textContent = dateAffichee(j.date); $('mqDate').textContent = dateAffichee(j.date);
  $('difficulte').textContent = `${t('difficulte')} : ${t(j.type)}`;
}

// ---------- sauvegarde de la partie (recharger la page reprend exactement où on en était) ----------
const clePartie = () => 'langtap-partie-' + JOURS[jour].date;
let termine = false;
function sauver() {
  try { localStorage.setItem(clePartie(), JSON.stringify({ idx, totalJour, journal, termine,
    etat: { trad: etat.trad, fam: etat.fam, nom: etat.nom, fini: etat.fini, clic: etat.fini ? etat.clic : null, res: etat.fini ? etat.res : null } })); } catch (e) {}
}
function lirePartie() { try { return JSON.parse(localStorage.getItem(clePartie()) || 'null'); } catch (e) { return null; } }

function demarrerJour(i, neuve) {
  jour = i; fermer();
  if (neuve) try { localStorage.removeItem(clePartie()); } catch (e) {}
  const s = lirePartie();
  idx = s ? s.idx : 0; totalJour = s ? s.totalJour : 0; journal = s ? s.journal : []; termine = s ? !!s.termine : false;
  enteteJour(); majScore(true);
  afficherManche();
  if (s && s.etat) {
    // indices déjà payés : impossible de se les faire « rembourser » en rechargeant
    Object.assign(etat, { trad: s.etat.trad, fam: s.etat.fam, nom: s.etat.nom });
    if (s.etat.fini) {
      Object.assign(etat, { fini: true, clic: s.etat.clic, res: s.etat.res });
      poserClic(etat.clic); $('actions').classList.add('cache'); $('resultat').classList.remove('cache');
      majResultat(); dessinerReponse(false);
    }
    afficherManche(true);
  }
  if (termine) finJour();
}
const M = () => JOURS[jour].manches[idx];

function afficherManche(garder) {
  const m = M(), z = ZONES[m.code];
  if (!garder) {
    etat = { trad: false, fam: false, nom: false, clic: null, fini: false }; phIdx = 0;
    C.rep = null; poserClic(null);
    $('resultat').classList.add('cache'); $('actions').classList.remove('cache'); $('paysClic').textContent = ''; placerEtiquette();
    allerA(vueInitiale(), 500);
  }
  const j = JOURS[jour];
  const cn = COUL_NIV[m.niveau] === '#000000' ? '#e8e4da' : COUL_NIV[m.niveau];
  $('scRound').textContent = `ROUND ${idx + 1}/5 · ${m.points} ${t('pts')}`; $('scNiv').textContent = t('niveaux')[m.niveau]; $('scNiv').style.color = cn;
  $('lmInfo').textContent = `${t('difficulte')} : ${t(j.type)} · ${dateAffichee(j.date)}`;
  // phrases
  const ph = $('phrases'); ph.innerHTML = '';
  m.phrases.forEach(p => {
    const b = document.createElement('div'); b.className = 'phrase';
    const add = (cl, txt) => { const e = document.createElement('div'); e.className = cl; e.textContent = txt; b.appendChild(e); };
    add('ph-t', p.t);
    if (p.rom) add('ph-rom', p.rom);
    if (etat.trad) add('ph-tr', L === 'fr' ? p.fr : p.en);
    ph.appendChild(b);
  });
  montrerPhrase();
  // indices : le bouton devient la réponse une fois payé
  const ind = (id, actif, nom, cout, revele) => {
    const b = $(id); b.disabled = actif || etat.fini; b.classList.toggle('revele', !!revele && (actif || etat.fini));
    b.querySelector('.i-nom').textContent = (actif || etat.fini) && revele ? (actif ? '✓ ' : '') + maj(revele) : nom;
    b.querySelector('.i-cout').textContent = cout;
  };
  const bt = $('btTrad'); bt.disabled = false; bt.classList.toggle('revele', etat.trad); bt.querySelector('.i-nom').textContent = (etat.trad ? '✓ ' : '') + t('trad');
  bt.querySelector('.i-cout').textContent = t('gratuit'); bt.querySelector('.i-cout').classList.add('gratuit');
  ind('btFam', etat.fam, t('fam'), '−25 %', z.famille[L]);
  ind('btNom', etat.nom, t('nom'), '−50 %', nomLangue(z));
  $('btValider').disabled = !etat.clic || etat.fini;
  majPoints();
}

// sur mobile, Valider se place à droite de la capsule de score, à la même hauteur
function placerValider() {
  const a = $('actions'), cap = $('scoreCapsule');
  // desktop : mêmes dimensions que la capsule de score, en bas à droite (symétrique)
  if (!estMobile()) { a.style.left = ''; a.style.width = cap.offsetWidth + 'px'; a.style.height = cap.offsetHeight + 'px'; return; }
  a.style.width = '';
  a.style.left = (cap.offsetLeft + cap.offsetWidth + 8) + 'px'; a.style.height = cap.offsetHeight + 'px';
}
function majPoints() {
  requestAnimationFrame(placerValider);
  $('points').innerHTML = JOURS[jour].manches.map((m, i) => `<i class="${i < idx || (i === idx && etat && etat.fini) ? 'fait' : i === idx ? 'encours' : ''}${m.niveau === 8 ? ' noir' : ''}" style="--c:${COUL_NIV[m.niveau]}"></i>`).join('');
}
function majScore(instant) {
  const max = JOURS[jour].manches.reduce((a, m) => a + m.points, 0);
  const el = $('anneauVal'); if (instant) el.style.transition = 'none';
  el.style.strokeDashoffset = 169.6 * (1 - totalJour / max); el.style.stroke = coulScore(totalJour / max);
  if (instant) requestAnimationFrame(() => el.style.transition = '');
  $('scoreNum').textContent = totalJour;
}

// ---------- carte (rendu canvas : bien plus fluide que le SVG pour une carte détaillée) ----------
// Les tracés sont projetés une seule fois (Path2D) ; à chaque image on ne fait qu'appliquer le zoom et redessiner.
const C = { ctx: null, dpr: 1, P: {}, lacs: [], motif: null, img: null, rep: null, clic: null, raf: 0, ombre: null };
function initCarte() {
  svg = d3.select('#carte');                      // (nom historique : c'est un <canvas>)
  C.ctx = svg.node().getContext('2d');
  C.img = new Image(); C.img.onload = () => { C.motif = C.ctx.createPattern(C.img, 'no-repeat'); peindre(); }; C.img.src = 'assets/parchemin.jpg';
  zoom = d3.zoom().scaleExtent([1, 24]).clickDistance(6).on('zoom', e => {
    kZoom = e.transform.k; placerEtiquette(); peindre();
  });
  svg.call(zoom).on('dblclick.zoom', null);
  svg.on('click', clicCarte);
  dessiner();
  allerA(vueInitiale(), 0);
}

function dessiner() {
  const box = $('scene').getBoundingClientRect(); W = Math.max(300, box.width); H = Math.max(200, box.height);
  C.dpr = Math.min(2, window.devicePixelRatio || 1);
  const cv = svg.node(); cv.width = Math.round(W * C.dpr); cv.height = Math.round(H * C.dpr);
  proj = d3.geoNaturalEarth1().fitExtent([[8, 8], [W - 8, H - 8]], { type: 'Sphere' });
  path = d3.geoPath(proj);
  const P2 = g => new Path2D(path(g) || '');
  // les lacs sont des trous dans la terre (règle evenodd) : on voit la mer animée au travers
  const dLacs = path(LACS) || '';
  C.P = {
    terreFull: new Path2D((path(TERRE) || '') + dLacs), terreLite: new Path2D((path(LITE.terre) || '') + dLacs),
    frontFull: P2(FRONTIERES), cotesFull: P2(COTES), frontLite: P2(LITE.front), cotesLite: P2(LITE.cotes), regions: P2(REGIONS),
  };
  C.lacs = LACS.features.map(f => ({ p: P2(f), aire: path.area(f) }));
  C.sphere = path.bounds({ type: 'Sphere' });
  calquerOmbre();
  if (C.rep) preparerReponse();
  if (etat && etat.clic) poserClic(etat.clic);
  // on ne peut jamais voir le bord du monde : la vue reste dans l'emprise des terres (Groenland → Terre de Feu) et le zoom minimal la remplit
  const tb = path.bounds(TERRE), mx = (tb[1][0] - tb[0][0]) * .015, my = (tb[1][1] - tb[0][1]) * .03;
  const ext = [[tb[0][0] - mx, tb[0][1] - my], [tb[1][0] + mx, tb[1][1] + my]];
  HAUT = Math.max(0, Math.min(H * .6, $('bandeau').getBoundingClientRect().bottom - $('scene').getBoundingClientRect().top));
  // la zone utile est sous le bandeau : on doit pouvoir amener n'importe quel pays dans la partie visible
  kMin = Math.max(W / (ext[1][0] - ext[0][0]), (H - HAUT) / (ext[1][1] - ext[0][1]));
  zoom.extent([[0, HAUT], [W, H]]).translateExtent(ext).scaleExtent([kMin, Math.max(24, kMin * 6)]);
  peindre();
}

// l'ombre portée est un calque image calculé UNE fois (silhouette des terres) puis simplement affiché :
// elle suit le zoom comme le reste de la carte, sans calcul ni saut pendant les mouvements
function calquerOmbre() {
  const b = C.sphere, w = b[1][0] - b[0][0], h = b[1][1] - b[0][1], s = Math.min(3, 4096 / w), flou = 0, marge = 40;   // ombre nette, effet papier découpé (choix d'Ian)
  const cv = document.createElement('canvas'); cv.width = Math.ceil((w + 2 * marge) * s); cv.height = Math.ceil((h + 2 * marge) * s);
  const c = cv.getContext('2d'), loin = 20000;
  // astuce compatible partout : on dessine la silhouette très loin hors champ et on ne garde que son ombre floutée, ramenée dans le cadre
  c.setTransform(s, 0, 0, s, (marge - b[0][0] - loin) * s, (marge - b[0][1]) * s);
  c.shadowColor = 'rgba(3, 18, 28, .6)'; c.shadowBlur = flou * s; c.shadowOffsetX = loin * s;
  c.fillStyle = '#000'; c.fill(new Path2D(path(LITE.terre) || ''));
  C.ombre = { cv, x: b[0][0] - marge, y: b[0][1] - marge, w: w + 2 * marge, h: h + 2 * marge };
}

// une image : ombre, terre parchemin, bons pays, régions, frontières, côtes, lacs, zone juste, trait, clic
function peindre() {
  if (C.raf) return;
  C.raf = requestAnimationFrame(() => { C.raf = 0; peindreMaintenant(); });
}
function peindreMaintenant() {
  const ctx = C.ctx, t = d3.zoomTransform(svg.node()), k = t.k, d = C.dpr;
  ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, W, H);
  ctx.setTransform(d * k, 0, 0, d * k, d * t.x, d * t.y);
  const plein = k * (C.sphere[1][0] - C.sphere[0][0]) >= SEUIL_DETAIL;
  const terre = plein ? C.P.terreFull : C.P.terreLite;
  const lw = px => px / k;
  // ombre portée (calque précalculé, décalé vers le bas à droite) puis terre parchemin
  if (C.ombre) ctx.drawImage(C.ombre.cv, C.ombre.x + 1.5, C.ombre.y + 2.5, C.ombre.w, C.ombre.h);
  ctx.save();
  if (C.motif) {
    const b = C.sphere, sx = (b[1][0] - b[0][0]) / C.img.width, sy = (b[1][1] - b[0][1]) / C.img.height, s = Math.max(sx, sy);
    C.motif.setTransform(new DOMMatrix([s, 0, 0, s, b[0][0], b[0][1]]));
    ctx.fillStyle = C.motif;
  } else ctx.fillStyle = '#ece4d2';
  ctx.fill(terre, 'evenodd');
  ctx.restore();
  // bons pays (après validation)
  if (C.rep) {
    ctx.fillStyle = 'rgba(242, 193, 78, .38)'; ctx.strokeStyle = '#c99a1e'; ctx.lineWidth = lw(1.2);
    for (const p of C.rep.bons) { ctx.fill(p, 'evenodd'); ctx.stroke(p); }
  }
  ctx.lineJoin = 'round';
  if (k >= 1.6) { ctx.strokeStyle = 'rgba(168, 148, 109, .8)'; ctx.lineWidth = lw(.5); ctx.stroke(C.P.regions); }
  ctx.strokeStyle = '#7d6847'; ctx.lineWidth = lw(1.1); ctx.stroke(plein ? C.P.frontFull : C.P.frontLite);
  ctx.strokeStyle = '#4f3f25'; ctx.lineWidth = lw(1.5); ctx.stroke(plein ? C.P.cotesFull : C.P.cotesLite);
  // les petits lacs n'apparaissent qu'en zoomant (comme Farflung)
  ctx.strokeStyle = '#6b5a3c'; ctx.lineWidth = lw(.5);
  for (const l of C.lacs) if (l.aire * k * k > 40) ctx.stroke(l.p);
  if (C.rep) {
    ctx.fillStyle = 'rgba(62, 207, 110, .5)'; ctx.strokeStyle = '#1e9e52'; ctx.lineWidth = lw(2);
    ctx.fill(C.rep.zone, 'evenodd'); ctx.stroke(C.rep.zone);
    if (C.rep.trait) { ctx.setLineDash([lw(5), lw(4)]); ctx.strokeStyle = '#111'; ctx.lineWidth = lw(2); ctx.stroke(C.rep.trait); ctx.setLineDash([]); }
  }
  if (C.clic) {
    const [x, y] = C.clic;
    ctx.beginPath(); ctx.arc(x, y, 9 / k, 0, 2 * Math.PI); ctx.strokeStyle = '#fff'; ctx.lineWidth = lw(3); ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y, 4 / k, 0, 2 * Math.PI); ctx.fillStyle = '#ff5a36'; ctx.fill(); ctx.strokeStyle = '#111'; ctx.lineWidth = lw(1.5); ctx.stroke();
  }
}

function redimensionner() {
  if (!C.ctx) return;
  const box = $('scene').getBoundingClientRect();
  const haut = $('bandeau').getBoundingClientRect().bottom - box.top;
  if (Math.abs(box.width - W) < 1 && Math.abs(box.height - H) < 1 && Math.abs(Math.min(H * .6, Math.max(0, haut)) - HAUT) < 1) return;
  dessiner();
  if (etat && etat.fini) dessinerReponse(false);          // recadre sans animation sur la nouvelle taille
  else if (!etat || !etat.clic) allerA(vueInitiale(), 0);
  placerEtiquette(); placerValider();
}
// vue de départ : le monde entier en paysage ; en portrait (mobile), zoom pour que la carte occupe la hauteur, centré sur l'Ancien Monde
function vueInitiale() {
  const b = path.bounds({ type: 'Sphere' }), hs = b[1][1] - b[0][1];
  const k = Math.max(kMin, W / (H - HAUT) >= 1.2 ? kMin : Math.min(3.2, ((H - HAUT) * 0.78) / hs)), [cx, cy] = proj(W / H >= 1.2 ? [10, 20] : [18, 22]);
  return zoom.constrain()(d3.zoomIdentity.translate(W / 2 - k * cx, HAUT + (H - HAUT) / 2 - k * cy).scale(k), [[0, HAUT], [W, H]], zoom.translateExtent());
}

function clicCarte(e) {
  if (!etat || etat.fini) return;
  const [x, y] = d3.zoomTransform(svg.node()).invert(d3.pointer(e, svg.node())), ll = proj.invert([x, y]);
  if (!ll || !d3.geoContains({ type: 'Sphere' }, ll)) return;
  etat.clic = ll; poserClic(ll);
  const f = MONDE.features.find(f => d3.geoContains(f, ll));
  $('paysClic').textContent = f ? `${drapeau(f.properties.code)} ${nomPays(f)}` : t('mer'); placerEtiquette();
  $('btValider').disabled = false;
}
// l'étiquette du pays cliqué suit le point, avec un petit trait
function placerEtiquette() {
  const e = $('paysClic');
  if (!etat || !etat.clic || etat.fini) { e.classList.add('cache'); return; }
  const [x0, y0] = proj(etat.clic), tz = d3.zoomTransform(svg.node()), x = tz.applyX(x0), y = tz.applyY(y0);
  e.classList.remove('cache');
  e.classList.toggle('gauche', x >= W - 170);
  e.style.left = x + 'px'; e.style.top = y + 'px';
}
function poserClic(ll) { C.clic = ll ? proj(ll) : null; peindre(); }
function preparerReponse() {
  const z = ZONES[M().code];
  C.rep = {
    bons: z.bons_pays.filter(c => PAYS[c]).map(c => new Path2D(path(PAYS[c]))),
    zone: new Path2D(path({ type: 'Feature', geometry: z.geometry })),
    trait: etat.res.d > 0 ? new Path2D(path({ type: 'LineString', coordinates: [etat.clic, etat.res.proche] })) : null,
  };
}

// ---------- score ----------
function sommets(geom) {
  const out = [], polys = geom.type === 'Polygon' ? [geom.coordinates] : geom.coordinates;
  polys.forEach(p => p.forEach(r => r.forEach(c => out.push(c))));
  return out;
}
function distanceZone(ll, z) {
  if (d3.geoContains({ type: 'Feature', geometry: z.geometry }, ll)) return { d: 0, proche: ll };
  let best = Infinity, proche = null;
  for (const c of sommets(z.geometry)) { const d = d3.geoDistance(ll, c); if (d < best) { best = d; proche = c; } }
  return { d: best * 6371, proche };
}
const dansBonPays = (ll, z) => z.bons_pays.find(c => PAYS[c] && d3.geoContains(PAYS[c], ll)) || null;

function valider() {
  if (!etat.clic || etat.fini) return;
  const m = M(), z = ZONES[m.code];
  const { d, proche } = distanceZone(etat.clic, z), bp = dansBonPays(etat.clic, z);
  const E = Object.assign({}, CFG.distance_km, z.echelle || {});   // échelle propre à la langue (variétés de l'arabe)
  const malus = (etat.fam ? CFG.indices.famille : 0) + (etat.nom ? CFG.indices.nom : 0);
  const pts = Math.round(m.points * Math.exp(-d / (bp ? E.bon_pays : E.hors_bons_pays)) * (1 - malus));
  etat.fini = true; etat.res = { d, bp, pts, proche };
  totalJour += pts;
  enregistrer({ ts: new Date().toISOString(), jour_test: jour + 1, numero: numeroDuJour(jour), date_cal: JOURS[jour].date, type: JOURS[jour].type, manche: idx + 1,
    code: m.code, niveau: m.niveau, clic: etat.clic.map(v => +v.toFixed(3)), d_km: Math.round(d), bon_pays: bp,
    indices: { traduction: etat.trad, famille: etat.fam, nom: etat.nom }, points: pts, max: m.points });
  $('actions').classList.add('cache'); $('resultat').classList.remove('cache');
  majResultat(); majScore(); afficherManche(true); placerEtiquette();
  dessinerReponse(true); sauver();
}
function dessinerReponse(cadrage) {
  const z = ZONES[M().code];
  preparerReponse(); peindre();
  cadrer(z, cadrage);
}
function majResultat() {
  const m = M(), z = ZONES[m.code], r = etat.res;
  $('rPts').innerHTML = `+${r.pts} <small>/ ${m.points}</small>`; $('rPts').style.color = coulScore(r.pts / m.points);
  $('rDist').textContent = r.d === 0 ? t('dans') : `${Math.round(r.d).toLocaleString(L)} ${t('km')} · ${r.bp ? t('bon') : t('mauvais')}`;
  $('rLangue').textContent = nomLangue(z);
  $('rFam').textContent = `${t('famille')} : ${maj(z.famille[L])}`;
  $('btSuivant').textContent = idx < 4 ? t('suivant') : t('voirfin');
}
// cadrage après validation : on centre sur le milieu du segment clic → centre de la zone, et on zoome pour voir les deux
function cadrer(z, anim = true) {
  const zone = { type: 'Feature', geometry: z.geometry };
  const pts = etat.res.d === 0 ? path.bounds(zone) : (() => { const a = proj(etat.clic), c = proj(d3.geoCentroid(zone)); return [[Math.min(a[0], c[0]), Math.min(a[1], c[1])], [Math.max(a[0], c[0]), Math.max(a[1], c[1])]]; })();
  // zone de la carte réellement visible : sans la carte de résultat (en bas sur mobile, à droite sur desktop)
  const res = $('resultat'), bas = W < 900 ? res.offsetHeight + 16 : 0, droite = W >= 900 ? res.offsetWidth + 24 : 0;
  const Wv = W - droite, Hv = H - bas - HAUT, marge = 0.62;
  const dx = Math.max(pts[1][0] - pts[0][0], 4), dy = Math.max(pts[1][1] - pts[0][1], 4);
  const k = Math.max(kMin, Math.min(12, marge * Math.min(Wv / dx, Hv / dy))), cx = (pts[0][0] + pts[1][0]) / 2, cy = (pts[0][1] + pts[1][1]) / 2;
  allerA(d3.zoomIdentity.translate(Wv / 2 - k * cx, HAUT + Hv / 2 - k * cy).scale(k), anim ? 800 : 0);
}
// un seul mouvement de caméra à la fois : chaque déplacement programmé interrompt le précédent
function allerA(tr, duree) {
  svg.interrupt('camera');
  if (duree) svg.transition('camera').duration(duree).call(zoom.transform, tr); else svg.call(zoom.transform, tr);
}

// ---------- enregistrement ----------
const lireScores = () => { try { return JSON.parse(localStorage.getItem(CLE_SCORES) || '[]'); } catch (e) { return []; } };
function enregistrer(r) {
  const a = lireScores(); a.push(r);
  try { localStorage.setItem(CLE_SCORES, JSON.stringify(a)); } catch (e) {}
  journal.push(r);
  if (CFG.endpoint_scores) fetch(CFG.endpoint_scores, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(r) }).catch(() => {});
}
// parties terminées : groupes de 5 manches consécutives d'un même jour
function parties() {
  const out = []; let cur = [];
  for (const r of lireScores()) {
    if (r.manche === 1) cur = [];
    cur.push(r);
    if (r.manche === 5 && cur.length === 5 && cur.every(x => x.jour_test === r.jour_test)) out.push({ jour: r.jour_test, date: r.ts.slice(0, 10), total: cur.reduce((a, x) => a + x.points, 0), manches: cur });
  }
  return out;
}

// ---------- fin de journée ----------
const carre = r => r.points >= 0.9 * r.max ? '🟩' : r.points >= 0.5 * r.max ? '🟨' : r.points >= 0.2 * r.max ? '🟧' : '🟥';
function finJour() {
  if (!termine) { termine = true; sauver(); }
  const s = journal, j = JOURS[jour], n = numeroDuJour(jour);
  const max = j.manches.reduce((a, m) => a + m.points, 0);
  const texte = `LangTap #${n} · ${totalJour}/${max}\n${s.map(carre).join('')}\nlebourbistan.com/games/langtap`;
  ouvrir(`<h2>LangTap #${n}</h2><div class="fin-total">${totalJour}<small> / ${max}</small></div><div class="fin-carres">${s.map(carre).join('')}</div>
    <table class="fin-liste">${s.map(r => `<tr><td>${t('round')} ${r.manche}</td><td>${nomLangue(ZONES[r.code])}</td><td>${r.points} / ${r.max}</td></tr>`).join('')}</table>
    <button class="btn-plein" id="btPartager">${t('partager')}</button><button class="btn-creux" id="btRejouer">${t('rejouer')}</button>`, null);
  $('btPartager').onclick = async () => {
    try { if (navigator.share) await navigator.share({ text: texte }); else { await navigator.clipboard.writeText(texte); $('btPartager').textContent = t('copie'); } }
    catch (e) { try { await navigator.clipboard.writeText(texte); $('btPartager').textContent = t('copie'); } catch (e2) {} }
  };
  $('btRejouer').onclick = () => demarrerJour(jour, true);
}

// ---------- fenêtres ----------
function ouvrir(html, bouton) {
  $('fenContenu').innerHTML = html; $('voile').classList.remove('cache'); $('fenetre').classList.remove('cache');
  document.querySelectorAll('.navbt').forEach(b => b.classList.toggle('actif', b.id === bouton));
  const s = $('choixJour'); if (s) s.onchange = () => demarrerJour(+s.value);
}
function fermer() { $('voile').classList.add('cache'); $('fenetre').classList.add('cache'); document.querySelectorAll('.navbt').forEach(b => b.classList.remove('actif')); }
function zoneTest() {
  return `<div class="test-zone">${t('test')} : <select id="choixJour">${JOURS.map((j, i) => `<option value="${i}"${i === jour ? ' selected' : ''}>#${numeroDuJour(i)} · ${dateAffichee(j.date)} · ${t(j.type)}</option>`).join('')}</select></div>`;
}
function statsHTML() {
  const p = parties();
  let h = `<h2>${t('stats')}</h2>`;
  if (!p.length) h += `<p>${t('aucune')}</p>`;
  else {
    const tot = p.map(x => x.total), moy = Math.round(tot.reduce((a, b) => a + b, 0) / tot.length);
    const jours = [...new Set(p.map(x => x.date))].sort(); let serie = 0;
    for (let d = new Date(); jours.includes(d.toISOString().slice(0, 10)); d.setDate(d.getDate() - 1)) serie++;
    h += `<div class="stats-grille"><div><b>${p.length}</b><span>${t('parties')}</span></div><div><b>${moy}</b><span>${t('moyenne')}</span></div><div><b>${Math.max(...tot)}</b><span>${t('record')}</span></div><div><b>${serie}</b><span>${t('serie')}</span></div></div>`;
    const tr = [0, 200, 400, 600, 800], c = tr.map((a, i) => tot.filter(x => x >= a && (i === 4 || x < tr[i + 1])).length), mx = Math.max(...c, 1);
    h += `<h3>${t('repartition')}</h3><div class="histo">${tr.map((a, i) => `<div><span>${a}–${i === 4 ? 1000 : tr[i + 1] - 1}</span><i style="width:${100 * c[i] / mx}%"></i></div>`).join('')}</div>`;
  }
  let all = '[]'; try { all = localStorage.getItem(CLE_SCORES) || '[]'; } catch (e) {}
  h += `<div class="test-zone">${t('exportTxt')}<textarea readonly>${all.replace(/</g, '&lt;')}</textarea></div>`;
  return h;
}

// ---------- mode réseaux sociaux ----------
let flux = null;
async function modeSocial(on) {
  document.body.classList.toggle('social', on);
  if (on) {
    $('webcamMsg').textContent = '';
    try { flux = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false }); $('video').srcObject = flux; }
    catch (e) { $('webcamMsg').textContent = t('camKo'); }
  } else if (flux) { flux.getTracks().forEach(tr => tr.stop()); flux = null; $('video').srcObject = null; }
  setTimeout(redimensionner, 60);
}
