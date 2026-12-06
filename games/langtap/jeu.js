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
    partager: 'Partager', copie: 'Copié !', rejouer: 'Rejouer (bêta : nouveau joueur)',
    rang: (r, n) => `${r}${r === 1 ? 'er' : 'e'} sur ${n} joueurs du jour`, mieuxQue: p => `mieux que ${p} % d'entre eux`, premier: 'Premier à finir la partie du jour !',
    horsLigne: 'Impossible de joindre le serveur LangTap. Vérifie ta connexion et réessaie.', reessayer: 'Réessayer', oups: 'Oups',
    jourBeta: 'jour de la bêta', camPos: 'Caméra en haut ou en bas',
    tutoTitre: 'Tutoriel', tutoPasser: 'Passer le tutoriel', tutoSuivant: 'Suivant', tutoGo: 'C’est parti !', revoirTuto: 'Revoir le tutoriel',
    tuto1: 'Bienvenue dans LangTap ! Fais glisser la carte et zoome pour prendre tes repères.',
    tuto2: 'Voici une phrase mystère. Ton but : trouver où sa langue est parlée. Celle-ci, c’est du <strong>catalan</strong>.',
    tuto3: 'Touche la carte là où tu penses qu’on parle catalan.',
    tuto4: 'Appuie sur <strong>Valider</strong> pour confirmer.',
    tuto5: 'En <strong class="t-vert">vert</strong>, la zone où la langue est parlée : tape dedans et tu marques 100 % des points. Plus tu t’en éloignes, moins tu en marques.',
    tuto6: 'En <strong class="t-or">jaune</strong>, des pays où elle est aussi parlée, hors de sa zone exacte : y taper coûte moins de points qu’ailleurs. Partout ailleurs, c’est raté.',
    tuto7: 'Bloqué ? La traduction est gratuite, la famille de langues coûte 25 % des points, le nom de la langue 50 %. Les règles sont dans <strong>Infos</strong>. Prêt ?', bientotTitre: 'LangTap arrive le 1er janvier 2027', bientotTxt: 'La bêta est terminée, merci d’avoir joué ! Reviens le 1er janvier pour la première vraie partie.', plusQue: n => n > 1 ? `Plus que <strong>${n} jours</strong>.` : 'C’est pour <strong>demain</strong> !', sources: 'Source', phrase: 'phrase', dateHors: 'Pas de partie à cette date. Choisis un jour de 2027.', retourBeta: 'Revenir au jour de la bêta',
    quitter: 'Quitter le mode réseaux', camKo: 'Caméra indisponible ici. Autorise l’accès à la caméra, ou ajoute ta vidéo au montage.',
    test: 'Bêta : jouer un autre jour',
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
    partager: 'Share', copie: 'Copied!', rejouer: 'Replay (beta: new player)',
    rang: (r, n) => `${r}${[, 'st', 'nd', 'rd'][(r % 100 - 20) % 10] || [, 'st', 'nd', 'rd'][r % 100] || 'th'} of today's ${n} players`, mieuxQue: p => `better than ${p}% of them`, premier: 'First to finish today’s game!',
    horsLigne: 'Could not reach the LangTap server. Check your connection and try again.', reessayer: 'Retry', oups: 'Oops',
    jourBeta: 'beta day', camPos: 'Camera at the top or bottom',
    tutoTitre: 'Tutorial', tutoPasser: 'Skip tutorial', tutoSuivant: 'Next', tutoGo: 'Let’s go!', revoirTuto: 'Replay the tutorial',
    tuto1: 'Welcome to LangTap! Drag the map and zoom in to get your bearings.',
    tuto2: 'This is a mystery sentence. Your goal: find where its language is spoken. This one is <strong>Catalan</strong>.',
    tuto3: 'Tap the map where you think Catalan is spoken.',
    tuto4: 'Press <strong>Confirm</strong> to lock it in.',
    tuto5: '<strong class="t-vert">Green</strong> is where the language is spoken: tap inside for 100% of the points. The further away, the fewer points.',
    tuto6: '<strong class="t-or">Yellow</strong> marks countries where it’s also spoken, outside its exact area: tapping there costs fewer points. Anywhere else is a miss.',
    tuto7: 'Stuck? The translation is free, the language family costs 25% of the points, the language name 50%. Rules are in <strong>Info</strong>. Ready?', bientotTitre: 'LangTap launches on January 1st, 2027', bientotTxt: 'The beta is over, thanks for playing! Come back on January 1st for the first real game.', plusQue: n => n > 1 ? `Only <strong>${n} days</strong> to go.` : 'It’s <strong>tomorrow</strong>!', sources: 'Source', phrase: 'sentence', dateHors: 'No game on that date. Pick a day in 2027.', retourBeta: 'Back to the beta day',
    quitter: 'Leave social mode', camKo: 'Camera unavailable here. Allow camera access, or add your video when editing.',
    test: 'Beta: play another day',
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
<p>Phrases : <a href="https://tatoeba.org" target="_blank" rel="noopener">Tatoeba</a> (CC BY 2.0 FR), chaque phrase est liée à sa page en fin de manche. Zones des langues : <a href="https://glottography.clld.org" target="_blank" rel="noopener">Glottography</a> et <a href="https://glottolog.org" target="_blank" rel="noopener">Glottolog</a> (CC BY 4.0), <a href="https://cldr.unicode.org" target="_blank" rel="noopener">Unicode CLDR</a> (licence Unicode). Carte : <a href="https://www.naturalearthdata.com" target="_blank" rel="noopener">Natural Earth</a> (domaine public), <a href="https://d3js.org" target="_blank" rel="noopener">d3</a> et <a href="https://github.com/topojson/topojson-client" target="_blank" rel="noopener">topojson-client</a> (licence ISC). Un jeu du <a href="https://www.lebourbistan.com" target="_top">Bourbistan</a>.</p>`,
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
<p>Sentences: <a href="https://tatoeba.org" target="_blank" rel="noopener">Tatoeba</a> (CC BY 2.0 FR), each sentence is linked to its page at the end of the round. Language areas: <a href="https://glottography.clld.org" target="_blank" rel="noopener">Glottography</a> and <a href="https://glottolog.org" target="_blank" rel="noopener">Glottolog</a> (CC BY 4.0), <a href="https://cldr.unicode.org" target="_blank" rel="noopener">Unicode CLDR</a> (Unicode License). Map: <a href="https://www.naturalearthdata.com" target="_blank" rel="noopener">Natural Earth</a> (public domain), <a href="https://d3js.org" target="_blank" rel="noopener">d3</a> and <a href="https://github.com/topojson/topojson-client" target="_blank" rel="noopener">topojson-client</a> (ISC License). A game by <a href="https://www.lebourbistan.com" target="_top">Le Bourbistan</a>.</p>`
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
let CFG, JOURS, MONDE, FRONTIERES, COTES, LACS, PAYS = {}, LITE = {}, TERRE, REGIONS;
let jour, idx, etat, totalJour = 0, journal = [];
let svg, proj, path, zoom, W, H, kZoom = 1, kMin = 1, HAUT = 0;   // HAUT : haut de la zone de vue (0 sur desktop : la carte prend tout l'écran ; sous la carte des phrases sur mobile)
const ZOOM_MAX = 40, LARGEUR_REF = 1440, ZOOM_OMBRE = 6;   // zoom max ×40 sur un écran de 1440 px ; même finesse au km près sur les écrans plus étroits

let JOUEUR = null, INFO = null, REV = [], BILAN = null;   // REV[i] : réponse révélée de la manche i (zone, langue, famille)
const DATE_FORCEE = new URLSearchParams(location.search).get('date');   // bêta, avec la clé seulement : le serveur l'ignore sinon
// clé de bêta d'Ian : ouverte une fois via ?cle=..., gardée sur l'appareil puis retirée de l'adresse
const CLE_BETA = (() => {
  const u = new URL(location.href), c = u.searchParams.get('cle');
  try {
    if (c) { localStorage.setItem('langtap-cle', c); u.searchParams.delete('cle'); history.replaceState(null, '', u.pathname + u.search); }
    return localStorage.getItem('langtap-cle');
  } catch (e) { return c; }
})();
const SEUIL_POURCENT = 50;   // « mieux que X % » seulement à partir de 50 joueurs dans la journée

Promise.all(['config.json', 'data/monde.topo.json', 'data/lacs.topo.json', 'data/monde_lite.topo.json', 'data/regions.topo.json'].map(u => fetch(u + '?v=' + (window.LT_VERSION || '')).then(r => r.json())))
  .then(([c, topo, lacs, lite, reg]) => {
    CFG = c;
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
    chargerJour();
  });

// ---------- API ----------
async function api(chemin, corps) {
  const url = CFG.api + chemin + (DATE_FORCEE ? (chemin.includes('?') ? '&' : '?') + 'date=' + encodeURIComponent(DATE_FORCEE) : '');
  const h = CLE_BETA ? { 'X-LangTap-Cle': CLE_BETA } : {};
  const r = await fetch(url, corps ? { method: 'POST', headers: { 'Content-Type': 'application/json', ...h }, body: JSON.stringify(corps) } : { headers: h });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error(d.erreur || 'HTTP ' + r.status); e.status = r.status; throw e; }
  return d;
}
// identifiant anonyme, gardé sur l'appareil
const CLE_JOUEUR = 'langtap-joueur';
async function joueurId(neuf) {
  let id = null; try { if (!neuf) id = localStorage.getItem(CLE_JOUEUR); } catch (e) {}
  if (!id) { id = (await api('/joueur', {})).id; try { localStorage.setItem(CLE_JOUEUR, id); } catch (e) {} }
  return id;
}
const zoneDe = r => ({ code: r.code, fr: r.fr, en: r.en, famille: r.famille, bons_pays: r.bons_pays, geometry: r.zone, tatoeba: r.tatoeba });

// jour, manches et état de la partie : tout vient du serveur (les réponses n'arrivent qu'après le clic)
async function chargerJour(nouveauJoueur) {
  try {
    JOUEUR = await joueurId(nouveauJoueur);
    INFO = await api('/jour');
    if (INFO.ferme) return afficherBientot();
    if (tutoAFaire()) return lancerTuto(() => chargerJour(nouveauJoueur));
    const manches = await Promise.all(Array.from({ length: INFO.manches }, (_, i) => api('/manche?n=' + (i + 1))));
    JOURS = [{ date: INFO.date, type: INFO.difficulte === 'normal' ? 'standard' : INFO.difficulte, manches }];
    let p;
    try { p = await api('/partie?joueur=' + JOUEUR); }
    catch (e) { if (e.status !== 404) throw e; JOUEUR = await joueurId(true); p = await api('/partie?joueur=' + JOUEUR); }
    demarrerJour(p);
  } catch (e) {
    // date forcée hors du calendrier (le sélecteur de date d'iOS ignore min/max) : on propose de revenir au jour normal
    if (e.status === 404 && DATE_FORCEE) {
      ouvrir(`<h2>${t('oups')}</h2><p>${t('dateHors')}</p><button class="btn-plein" id="btRetour">${t('retourBeta')}</button>`, null);
      $('btRetour').onclick = () => { location.href = location.pathname; };
    } else horsLigne(() => chargerJour(nouveauJoueur));
  }
}
// ---------- tutoriel : première visite sur l'appareil (manche d'essai en catalan, jouée sans le serveur) ----------
const CLE_TUTO = 'langtap-tuto-vu';
let TUTO = null;
function tutoAFaire() {
  if (document.body.classList.contains('social')) return false;
  try { return !localStorage.getItem(CLE_TUTO); } catch (e) { return false; }
}
async function lancerTuto(suite) {
  let d; try { d = await fetch('data/tuto.json?v=' + (window.LT_VERSION || '')).then(r => r.json()); } catch (e) { return finTuto(suite); }
  TUTO = { etape: 0, zone: d.zone, cible: d.cible, suite, infoReel: INFO, mvt: 0 };
  INFO = { numero: '', date: '', manches: 1, beta: false, cle: false, tuto: true };
  JOURS = [{ date: '', type: 'standard', manches: [{ manche: 1, points: 100, niveau: 1, phrases: d.phrases }] }];
  jour = 0; idx = 0; REV = []; journal = []; totalJour = 0; BILAN = null; termine = false;
  fermer(); document.body.classList.remove('attente'); document.body.classList.add('tuto');
  enteteJour(); majScore(true); afficherManche();
  etapeTuto(1);
}
const FOCUS_TUTO = { 2: () => ['phrasesBloc'], 4: () => ['btValider'], 5: () => ['resultat'],
  7: () => estMobile() ? ['lblindicesM', 'btmenu'] : ['indices', 'btinfo'] };
function etapeTuto(n, sansCadrage) {
  if (!TUTO) return;
  TUTO.etape = n;
  document.querySelectorAll('.tuto-focus').forEach(e => e.classList.remove('tuto-focus'));
  (FOCUS_TUTO[n] ? FOCUS_TUTO[n]() : []).forEach(id => { if ($(id)) $(id).classList.add('tuto-focus'); });
  let b = $('tuto');
  if (!b) { b = document.createElement('div'); b.id = 'tuto'; $('bandeau').appendChild(b); }
  const bouton = [2, 5, 6].includes(n) ? t('tutoSuivant') : n === 7 ? t('tutoGo') : '';
  b.innerHTML = `<div class="tuto-txt">${t('tuto' + n)}</div><div class="tuto-bas"><span class="tuto-num">${n}/7</span>`
    + `<button class="tuto-passer" id="tutoPasser">${t('tutoPasser')}</button>${bouton ? `<button class="btn-plein tuto-bt" id="tutoBt">${bouton}</button>` : ''}</div>`;
  $('tutoPasser').onclick = () => finTuto();
  if ($('tutoBt')) $('tutoBt').onclick = () => n < 7 ? etapeTuto(n + 1) : finTuto();
  sonar(n === 3);
  if (n === 3 && !sansCadrage) requestAnimationFrame(cadrerTuto);
}
// amène l'Espagne dans la partie visible de la carte (sous le bandeau et la bulle, au-dessus des capsules)
function cadrerTuto() {
  const a = proj([-10, 45.5]), b = proj([6, 35.5]), top = hautVisible(), bas = estMobile() ? 100 : 120, Hv = H - top - bas;
  const k = Math.min(W / (b[0] - a[0]), Hv / (b[1] - a[1])) * .8, cx = versCopieProche((a[0] + b[0]) / 2, centreVue()), cy = (a[1] + b[1]) / 2;
  allerA(d3.zoomIdentity.translate(W / 2 - k * cx, top + Hv / 2 - k * cy).scale(k), 900);
}
function sonar(on) {
  let s = $('sonar');
  if (!on) { if (s) s.remove(); return; }
  if (!s) { s = document.createElement('div'); s.id = 'sonar'; $('scene').appendChild(s); }
  placerSonar();
}
function placerSonar() {
  const s = $('sonar'); if (!s || !TUTO) return;
  const p = proj(TUTO.cible), tz = d3.zoomTransform(svg.node());
  s.style.left = tz.applyX(versCopieProche(p[0], centreVue())) + 'px'; s.style.top = tz.applyY(p[1]) + 'px';
}
function finTuto(suiteDirecte) {
  try { localStorage.setItem(CLE_TUTO, '1'); } catch (e) {}
  const suite = suiteDirecte || (TUTO && TUTO.suite);
  if (TUTO) INFO = TUTO.infoReel;
  TUTO = null; sonar(false);
  document.querySelectorAll('.tuto-focus').forEach(e => e.classList.remove('tuto-focus'));
  if ($('tuto')) $('tuto').remove();
  document.body.classList.remove('tuto'); document.body.classList.add('attente');
  if (suite) suite();
}

// entre la fin de la bêta publique et la sortie : fenêtre « bientôt » qu'on ne peut pas fermer
let BIENTOT = false;
function afficherBientot() {
  BIENTOT = true; document.body.classList.add('bientot');
  const jours = Math.max(1, Math.ceil((Date.parse((INFO.ouverture || '2027-01-01') + 'T00:00:00+01:00') - Date.now()) / 86400000));
  ouvrir(`<h2>${t('bientotTitre')}</h2><p>${t('bientotTxt')}</p><p class="fin-pool">${t('plusQue')(jours)}</p>`, null);
}
function horsLigne(reessayer) {
  ouvrir(`<h2>${t('oups')}</h2><p>${t('horsLigne')}</p><button class="btn-plein" id="btReessayer">${t('reessayer')}</button>`, null);
  $('btReessayer').onclick = () => { fermer(); if (reessayer) reessayer(); };
}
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
  $('btSuivant').onclick = () => { if (idx < JOURS[0].manches.length - 1) { idx++; afficherManche(); } else finJour(); };
  $('btTrad').onclick = () => { etat.trad = !etat.trad; afficherManche(true); };
  $('btFam').onclick = () => acheterIndice('famille');
  $('btNom').onclick = () => acheterIndice('nom');
  $('btlang').onclick = () => { L = L === 'fr' ? 'en' : 'fr'; try { localStorage.setItem('langtap-ui', L); } catch (e) {} textes(); if (BIENTOT || !JOURS) { if (BIENTOT) afficherBientot(); return; } afficherManche(true); if (etat.fini) majResultat(); if (TUTO) etapeTuto(TUTO.etape, true); };
  $('btinfo').onclick = () => {
    ouvrir(AIDE[L] + `<p><a href="#" id="revoirTuto">${t('revoirTuto')}</a></p>` + zoneTest(), 'btinfo');
    $('revoirTuto').onclick = e => { e.preventDefault(); try { localStorage.removeItem(CLE_TUTO); } catch (x) {} location.reload(); };
  };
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
  // caméra en bas (défaut : la zone que la légende de l'appli recouvre de toute façon) ou en haut ; choix mémorisé
  $('btcamPos').onclick = () => {
    const bas = !document.body.classList.contains('cam-bas');
    document.body.classList.toggle('cam-bas', bas);
    try { localStorage.setItem('langtap-cam', bas ? 'bas' : 'haut'); } catch (e) {}
    setTimeout(redimensionner, 60);
  };
  // la carte se redessine dès que la scène change de taille (polices chargées, phrases longues, rotation, mode réseaux)
  if (document.fonts) document.fonts.ready.then(() => placerValider());   // largeur du libellé exacte une fois les polices chargées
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
  // libellé + coche : la coche remplace le libellé quand le bouton est trop étroit (petits écrans)
  $('btValider').innerHTML = `<span class="lbl">${t('valider')}</span><svg class="coche" viewBox="0 0 24 24" aria-hidden="true"><polyline points="4.5,12.5 9.5,17.5 19.5,6.5"/></svg>`;
  $('btValider').setAttribute('aria-label', t('valider')); requestAnimationFrame(placerValider); $('btquitterSocial').title = t('quitter'); $('btcamPos').title = t('camPos');
  if (jour != null) enteteJour();
}

function enteteJour() {
  if (INFO && INFO.tuto) { $('numero').textContent = ''; $('mqNumero').textContent = ''; $('date').textContent = t('tutoTitre'); $('mqDate').textContent = ''; $('difficulte').textContent = ''; return; }
  const j = JOURS[jour], n = INFO.numero;
  $('numero').textContent = '#' + n; $('mqNumero').textContent = '#' + n;
  $('date').textContent = dateAffichee(j.date); $('mqDate').textContent = dateAffichee(j.date);
  $('difficulte').textContent = `${t('difficulte')} : ${t(j.type)}`;
}

// ---------- reprise : l'état de la journée vient du serveur (recharger ne permet ni de rejouer ni d'annuler un indice) ----------
let termine = false;
function demarrerJour(p) {
  jour = 0; fermer(); document.body.classList.remove('attente');
  REV = []; journal = []; totalJour = 0; BILAN = p.bilan || null;
  const parManche = {}; p.manches.forEach(r => parManche[r.manche] = r);
  JOURS[0].manches.forEach(m => {
    const r = parManche[m.manche];
    if (r && r.reponse) { REV[m.manche - 1] = zoneDe(r.reponse); totalJour += r.points; journal.push({ manche: m.manche, points: r.points, max: m.points, code: r.reponse.code }); }
  });
  termine = journal.length === JOURS[0].manches.length;
  idx = termine ? journal.length - 1 : journal.length;
  enteteJour(); majScore(true);
  afficherManche();
  const r = parManche[idx + 1];
  if (r) {
    if (r.indices.famille) Object.assign(etat, { fam: true, famV: r.indices.famille });
    if (r.indices.nom) Object.assign(etat, { nom: true, nomV: r.indices.nom });
    if (r.reponse) {
      const z = REV[idx];
      Object.assign(etat, { fini: true, clic: r.clic, res: { d: r.d_km, bp: r.bon_pays, pts: r.points, proche: distanceZone(r.clic, z).proche } });
      poserClic(etat.clic); $('actions').classList.add('cache'); $('resultat').classList.remove('cache');
      majResultat(); dessinerReponse(false);
    }
    afficherManche(true);
  }
  if (termine) finJour();
}
async function acheterIndice(type) {
  if (!etat || etat.fini || etat[type === 'famille' ? 'fam' : 'nom']) return;
  if (INFO.tuto) { const z = TUTO.zone; if (type === 'famille') Object.assign(etat, { fam: true, famV: z.famille }); else Object.assign(etat, { nom: true, nomV: z }); return afficherManche(true); }
  $(type === 'famille' ? 'btFam' : 'btNom').disabled = true;
  try {
    const r = await api('/indice', { joueur: JOUEUR, manche: idx + 1, type });
    if (type === 'famille') Object.assign(etat, { fam: true, famV: r.valeur }); else Object.assign(etat, { nom: true, nomV: r.valeur });
  } catch (e) { horsLigne(); }
  afficherManche(true);
}
const M = () => JOURS[jour].manches[idx];

function afficherManche(garder) {
  const m = M(), z = REV[idx];
  if (!garder) {
    etat = { trad: false, fam: false, nom: false, famV: null, nomV: null, clic: null, fini: false, envoi: false }; phIdx = 0;
    C.rep = null; poserClic(null);
    $('resultat').classList.add('cache'); $('actions').classList.remove('cache'); $('paysClic').textContent = ''; placerEtiquette();
  }
  const j = JOURS[jour];
  const cn = COUL_NIV[m.niveau] === '#000000' ? '#e8e4da' : COUL_NIV[m.niveau];
  $('scRound').textContent = `ROUND ${idx + 1}/${j.manches.length} · ${m.points} ${t('pts')}`; $('scNiv').textContent = t('niveaux')[m.niveau]; $('scNiv').style.color = cn;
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
  const famV = etat.famV || (z && z.famille), nomV = etat.nomV || z;
  ind('btFam', etat.fam, t('fam'), '−25 %', famV ? famV[L] : null);
  ind('btNom', etat.nom, t('nom'), '−50 %', nomV ? nomLangue(nomV) : null);
  $('btValider').disabled = !etat.clic || etat.fini || etat.envoi;
  majPoints();
  if (!garder) { mesurerHaut(); allerA(vueInitiale(), 500); }   // une fois les phrases affichées (hauteur de la carte des phrases connue sur mobile)
}

// sur mobile, Valider se place à droite de la capsule de score, à la même hauteur
function placerValider() {
  const a = $('actions'), cap = $('scoreCapsule');
  // desktop : mêmes dimensions que la capsule de score, en bas à droite (symétrique)
  if (!estMobile()) { a.style.left = ''; a.style.width = cap.offsetWidth + 'px'; a.style.height = cap.offsetHeight + 'px'; $('btValider').classList.remove('compact'); return; }
  a.style.width = '';
  a.style.left = (cap.offsetLeft + cap.offsetWidth + 8) + 'px'; a.style.height = cap.offsetHeight + 'px';
  // libellé trop large pour le bouton : on n'affiche que la coche
  const b = $('btValider'), lbl = b.querySelector('.lbl');
  b.classList.remove('compact');
  if (lbl && lbl.offsetWidth + 28 > b.clientWidth) b.classList.add('compact');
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
// Projection cylindrique de Patterson (bords droits) : la carte se raccorde à l'infini vers l'est et l'ouest
const PK1 = 1.0148, PK2 = 0.23185, PK3 = -0.14499, PK4 = 0.02406, PYMAX = 1.790857183;
function pattersonRaw(x, y) { const y2 = y * y; return [x, y * (PK1 + y2 * y2 * (PK2 + y2 * (PK3 + PK4 * y2)))]; }
pattersonRaw.invert = (x, y) => {
  y = Math.max(-PYMAX, Math.min(PYMAX, y));
  let yc = y, d, i = 25;
  do { const y2 = yc * yc; d = (yc * (PK1 + y2 * y2 * (PK2 + y2 * (PK3 + PK4 * y2))) - y) / (PK1 + y2 * y2 * (5 * PK2 + y2 * (7 * PK3 + 9 * PK4 * y2))); yc -= d; } while (Math.abs(d) > 1e-9 && --i > 0);
  return [x, yc];
};
// largeur d'un tour du monde dans les coordonnées de la carte, et outils pour choisir la copie la plus proche
const periode = () => C.sphere[1][0] - C.sphere[0][0];
const ramener = x => C.sphere[0][0] + ((((x - C.sphere[0][0]) % periode()) + periode()) % periode());   // x dans la copie de base
function versCopieProche(x, ref) { const P = periode(); return x + Math.round((ref - x) / P) * P; }      // x décalé d'un nombre de tours, au plus près de ref
const centreVue = () => { const t = d3.zoomTransform(svg.node()); return (W / 2 - t.x) / t.k; };
// projection d'un point en tenant compte d'une longitude au-delà de 180° (zone à cheval sur l'antiméridien)
function projU([lon, lat]) { const n = Math.round(lon / 360), p = proj([lon - n * 360, lat]); return [p[0] + n * periode(), p[1]]; }

const C = { ctx: null, dpr: 1, P: {}, lacs: [], motif: null, img: null, rep: null, clic: null, raf: 0, ombre: null };
function initCarte() {
  svg = d3.select('#carte');                      // (nom historique : c'est un <canvas>)
  C.ctx = svg.node().getContext('2d');
  C.img = new Image(); C.img.onload = () => { C.motif = C.ctx.createPattern(C.img, 'no-repeat'); peindre(); }; C.img.src = 'assets/parchemin.jpg';
  zoom = d3.zoom().scaleExtent([1, ZOOM_MAX]).clickDistance(6).on('zoom', e => {
    kZoom = e.transform.k; placerEtiquette(); placerSonar(); peindre();
    if (TUTO && TUTO.etape === 1 && e.sourceEvent && ++TUTO.mvt > 30) etapeTuto(2);   // le joueur a bougé la carte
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
  proj = d3.geoProjection(pattersonRaw).fitExtent([[8, 8], [W - 8, H - 8]], { type: 'Sphere' });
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
  C.ext = ext;
  mesurerHaut();
  peindre();
}

// zone de vue : tout l'écran sur desktop ; sur mobile, sous la carte des phrases (sans le tiroir des indices).
// Mesurée seulement au début d'une manche et quand l'écran change de taille : ouvrir les indices ou changer de phrase ne bouge pas la carte.
function mesurerHaut() {
  if (!C.ext) return;
  const ext = C.ext;
  HAUT = estMobile() ? Math.max(0, Math.min(H * .6, $('phrasesBloc').getBoundingClientRect().bottom - $('scene').getBoundingClientRect().top)) : 0;
  kMin = Math.max(W / periode(), (H - HAUT) / (ext[1][1] - ext[0][1]));   // jamais deux fois le même point à l'écran
  const kMax = Math.max(ZOOM_MAX * Math.max(1, LARGEUR_REF / W), kMin * 6);
  zoom.extent([[0, HAUT], [W, H]]).translateExtent([[-1e9, ext[0][1]], [1e9, ext[1][1]]]).scaleExtent([kMin, kMax]);
}
// partie de la carte réellement dégagée en haut (sous le bandeau tel qu'il est affiché) : sert au cadrage de la réponse
const hautVisible = () => Math.max(0, Math.min(H * .6, $('bandeau').getBoundingClientRect().bottom - $('scene').getBoundingClientRect().top));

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
  // copies visibles (une ou deux) : chaque copie est la même carte décalée d'un tour du monde
  const P = periode(), b0 = C.sphere[0][0], x0 = -t.x / k, x1 = (W - t.x) / k;
  for (let n = Math.floor((x0 - b0) / P); n <= Math.floor((x1 - b0) / P); n++) {
    ctx.setTransform(d * k, 0, 0, d * k, d * (t.x + n * P * k), d * t.y);
    peindreCopie(ctx, k);
  }
}
function peindreCopie(ctx, k) {
  const plein = k * (C.sphere[1][0] - C.sphere[0][0]) >= SEUIL_DETAIL;
  const terre = plein ? C.P.terreFull : C.P.terreLite;
  const lw = px => px / k;
  // ombre portée (calque précalculé, décalé vers le bas à droite) puis terre parchemin
  // au-delà de ×3 l'ombre est tracée en vectoriel (le calque deviendrait flou) ; au-delà de ×6 son décalage cesse de grandir à l'écran
  if (k <= 3) { if (C.ombre) ctx.drawImage(C.ombre.cv, C.ombre.x + 1.5, C.ombre.y + 2.5, C.ombre.w, C.ombre.h); }
  else {
    const f = Math.min(1, ZOOM_OMBRE / k);
    ctx.save(); ctx.translate(1.5 * f, 2.5 * f); ctx.fillStyle = 'rgba(3, 18, 28, .6)'; ctx.fill(terre, 'evenodd'); ctx.restore();
  }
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
  if (Math.abs(box.width - W) < 1 && Math.abs(box.height - H) < 1) return;   // seul un vrai changement de taille d'écran redessine la carte
  dessiner();
  if (etat && etat.fini) dessinerReponse(false);          // recadre sans animation sur la nouvelle taille
  else if (!etat || !etat.clic) allerA(vueInitiale(), 0);
  placerEtiquette(); placerValider();
}
// vue de départ : le monde entier en paysage ; en portrait (mobile), zoom pour que la carte occupe la hauteur, centré sur l'Ancien Monde
function vueInitiale() {
  const b = path.bounds({ type: 'Sphere' }), hs = b[1][1] - b[0][1];
  const k = Math.max(kMin, W / (H - HAUT) >= 1.2 ? kMin : Math.min(3.2, ((H - HAUT) * 0.78) / hs)), [cx0, cy] = proj(W / H >= 1.2 ? [10, 20] : [18, 22]);
  const cx = svg && d3.zoomTransform(svg.node()).k > 0 && C.sphere ? versCopieProche(cx0, centreVue()) : cx0;
  return zoom.constrain()(d3.zoomIdentity.translate(W / 2 - k * cx, HAUT + (H - HAUT) / 2 - k * cy).scale(k), [[0, HAUT], [W, H]], zoom.translateExtent());
}

function clicCarte(e) {
  if (!etat || etat.fini || (TUTO && TUTO.etape < 3)) return;
  const [x, y] = d3.zoomTransform(svg.node()).invert(d3.pointer(e, svg.node())), ll = proj.invert([ramener(x), y]);
  if (!ll || !d3.geoContains({ type: 'Sphere' }, ll)) return;
  etat.clic = ll; poserClic(ll);
  const f = MONDE.features.find(f => d3.geoContains(f, ll));
  $('paysClic').textContent = f ? `${drapeau(f.properties.code)} ${nomPays(f)}` : t('mer'); placerEtiquette();
  $('btValider').disabled = false;
  if (TUTO && TUTO.etape === 3) etapeTuto(4);
}
// l'étiquette du pays cliqué suit le point, avec un petit trait
function placerEtiquette() {
  const e = $('paysClic');
  if (!etat || !etat.clic || etat.fini) { e.classList.add('cache'); return; }
  const p = proj(etat.clic), tz = d3.zoomTransform(svg.node()), x = tz.applyX(versCopieProche(p[0], centreVue())), y = tz.applyY(p[1]);
  e.classList.remove('cache');
  e.classList.toggle('gauche', x >= W - 170);
  e.style.left = x + 'px'; e.style.top = y + 'px';
}
function poserClic(ll) { C.clic = ll ? proj(ll) : null; peindre(); }
function preparerReponse() {
  const z = REV[idx];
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
// le score est calculé par le serveur ; ici on envoie le clic et on affiche ce qu'il renvoie
async function valider() {
  if (!etat.clic || etat.fini || etat.envoi) return;
  const m = M();
  if (INFO.tuto) {   // tutoriel : score calculé ici, rien n'est envoyé au serveur
    const z = REV[idx] = TUTO.zone, ll = etat.clic, { d, proche } = distanceZone(ll, z);
    const bp = z.bons_pays.find(c => PAYS[c] && d3.geoContains(PAYS[c], ll)) || null;
    const pts = Math.round(m.points * Math.exp(-d / (bp ? CFG.distance_km.bon_pays : CFG.distance_km.hors_bons_pays)) * (1 - (etat.fam ? .25 : 0) - (etat.nom ? .5 : 0)));
    etat.fini = true; etat.res = { d: Math.round(d), bp, pts, proche }; totalJour += pts;
    $('actions').classList.add('cache'); $('resultat').classList.remove('cache');
    majResultat(); majScore(); afficherManche(true); placerEtiquette(); dessinerReponse(true);
    return etapeTuto(5);
  }
  etat.envoi = true; $('btValider').disabled = true;
  let r;
  try { r = await api('/reponse', { joueur: JOUEUR, manche: idx + 1, lon: +etat.clic[0].toFixed(4), lat: +etat.clic[1].toFixed(4) }); }
  catch (e) { etat.envoi = false; $('btValider').disabled = false; horsLigne(); return; }
  if (r.deja_jouee) return chargerJour();   // manche déjà jouée ailleurs (autre onglet) : on resynchronise
  etat.envoi = false;
  const z = REV[idx] = zoneDe(r.reponse);
  etat.fini = true; etat.res = { d: r.d_km, bp: r.bon_pays, pts: r.points, proche: r.proche };
  totalJour += r.points; BILAN = r.bilan || null;
  journal.push({ manche: idx + 1, points: r.points, max: m.points, code: z.code });
  enregistrer({ ts: new Date().toISOString(), jour_test: INFO.date, numero: INFO.numero, date_cal: INFO.date, type: JOURS[0].type, manche: idx + 1,
    code: z.code, niveau: m.niveau, clic: etat.clic.map(v => +v.toFixed(3)), d_km: r.d_km, bon_pays: r.bon_pays,
    indices: { traduction: etat.trad, famille: etat.fam, nom: etat.nom }, points: r.points, max: m.points });
  $('actions').classList.add('cache'); $('resultat').classList.remove('cache');
  majResultat(); majScore(); afficherManche(true); placerEtiquette();
  dessinerReponse(true);
}
function dessinerReponse(cadrage) {
  const z = REV[idx];
  preparerReponse(); peindre();
  cadrer(z, cadrage);
}
function majResultat() {
  const m = M(), z = REV[idx], r = etat.res;
  $('rPts').innerHTML = `+${r.pts} <small>/ ${m.points}</small>`; $('rPts').style.color = coulScore(r.pts / m.points);
  $('rDist').textContent = r.d === 0 ? t('dans') : `${Math.round(r.d).toLocaleString(L)} ${t('km')} · ${r.bp ? t('bon') : t('mauvais')}`;
  $('rLangue').textContent = nomLangue(z);
  $('rFam').textContent = `${t('famille')} : ${maj(z.famille[L])}`;
  // crédit Tatoeba : chaque phrase renvoie à sa page (CC BY 2.0 FR)
  const ids = z.tatoeba || [];
  $('rSources').innerHTML = ids.length ? t('sources') + (L === 'fr' ? ' : ' : ': ') + ids.map((id, i) => `<a href="https://tatoeba.org/sentences/show/${id}" target="_blank" rel="noopener">${ids.length > 1 ? t('phrase') + ' ' + (i + 1) : 'Tatoeba'}</a>`).join(', ') + (ids.length > 1 ? ' (Tatoeba)' : '') : '';
  $('btSuivant').textContent = idx < JOURS[0].manches.length - 1 ? t('suivant') : t('voirfin');
}
// cadrage après validation : on centre sur le milieu du segment clic → centre de la zone, et on zoome pour voir les deux
function cadrer(z, anim = true) {
  const zone = { type: 'Feature', geometry: z.geometry };
  let pts;
  if (etat.res.d === 0) {   // emprise de la zone, y compris à cheval sur l'antiméridien
    const gb = d3.geoBounds(zone), est = gb[1][0] < gb[0][0] ? gb[1][0] + 360 : gb[1][0];
    const a = projU([gb[0][0], gb[1][1]]), b = projU([est, gb[0][1]]);
    pts = [[a[0], a[1]], [b[0], b[1]]];
  } else {                  // le clic et le centre de la zone, par le chemin le plus court
    const a = proj(etat.clic), c0 = proj(d3.geoCentroid(zone)), c = [versCopieProche(c0[0], a[0]), c0[1]];
    pts = [[Math.min(a[0], c[0]), Math.min(a[1], c[1])], [Math.max(a[0], c[0]), Math.max(a[1], c[1])]];
  }
  // zone de la carte réellement visible : sans la carte de résultat (en bas sur mobile, à droite sur desktop)
  const res = $('resultat'), bas = W < 900 ? res.offsetHeight + 16 : 0, droite = W >= 900 ? res.offsetWidth + 24 : 0;
  const top = hautVisible(), Wv = W - droite, Hv = H - bas - top, marge = 0.62;
  const dx = Math.max(pts[1][0] - pts[0][0], 4), dy = Math.max(pts[1][1] - pts[0][1], 4);
  const k = Math.max(kMin, Math.min(12, marge * Math.min(Wv / dx, Hv / dy))), cx = versCopieProche((pts[0][0] + pts[1][0]) / 2, centreVue()), cy = (pts[0][1] + pts[1][1]) / 2;
  allerA(d3.zoomIdentity.translate(Wv / 2 - k * cx, top + Hv / 2 - k * cy).scale(k), anim ? 800 : 0);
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
  termine = true;
  const s = journal, j = JOURS[jour], n = INFO.numero;
  const max = j.manches.reduce((a, m) => a + m.points, 0);
  const texte = `LangTap #${n} · ${totalJour}/${max}\n${s.map(carre).join('')}\nlebourbistan.com/games/langtap`;
  ouvrir(`<h2>LangTap #${n}</h2><div class="fin-total">${totalJour}<small> / ${max}</small></div><div class="fin-carres">${s.map(carre).join('')}</div>${BILAN ? `<p class="fin-pool">${BILAN.joueurs <= 1 ? t('premier') : t('rang')(BILAN.rang, BILAN.joueurs) + (BILAN.joueurs >= SEUIL_POURCENT && BILAN.mieux_que !== null ? ', ' + t('mieuxQue')(BILAN.mieux_que) : '')}</p>` : ''}
    <table class="fin-liste">${s.map(r => `<tr><td>${t('round')} ${r.manche}</td><td>${nomLangue(REV[r.manche - 1])}</td><td>${r.points} / ${r.max}</td></tr>`).join('')}</table>
    <button class="btn-plein" id="btPartager">${t('partager')}</button>${INFO.cle ? `<button class="btn-creux" id="btRejouer">${t('rejouer')}</button>` : ''}`, null);
  $('btPartager').onclick = async () => {
    try { if (navigator.share) await navigator.share({ text: texte }); else { await navigator.clipboard.writeText(texte); $('btPartager').textContent = t('copie'); } }
    catch (e) { try { await navigator.clipboard.writeText(texte); $('btPartager').textContent = t('copie'); } catch (e2) {} }
  };
  if ($('btRejouer')) $('btRejouer').onclick = () => { fermer(); chargerJour(true); };
}

// ---------- fenêtres ----------
function ouvrir(html, bouton) {
  $('fenContenu').innerHTML = html; $('voile').classList.remove('cache'); $('fenetre').classList.remove('cache');
  document.querySelectorAll('.navbt').forEach(b => b.classList.toggle('actif', b.id === bouton));
  const s = $('choixDate');
  if (s) s.onchange = () => {
    if (/^2027-\d{2}-\d{2}$/.test(s.value)) location.search = '?date=' + s.value;
    else if (s.value) $('dateMsg').textContent = t('dateHors');
  };
}
function fermer() { if (BIENTOT) return afficherBientot(); $('voile').classList.add('cache'); $('fenetre').classList.add('cache'); document.querySelectorAll('.navbt').forEach(b => b.classList.remove('actif')); }
function zoneTest() {
  if (!INFO || !INFO.cle) return '';
  return `<div class="test-zone">${t('test')} : <input type="date" id="choixDate" min="2027-01-01" max="2027-12-31" value="${DATE_FORCEE || ''}">
    ${DATE_FORCEE ? ` · <a href="${location.pathname}">${t('jourBeta')}</a>` : ''}<div id="dateMsg" class="date-msg"></div></div>`;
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
  return h;
}

// ---------- mode réseaux sociaux ----------
let flux = null;
async function modeSocial(on) {
  document.body.classList.toggle('social', on);
  let pos = 'bas'; try { pos = localStorage.getItem('langtap-cam') || 'bas'; } catch (e) {}
  document.body.classList.toggle('cam-bas', on && pos === 'bas');
  if (on) {
    $('webcamMsg').textContent = '';
    try { flux = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false }); $('video').srcObject = flux; }
    catch (e) { $('webcamMsg').textContent = t('camKo'); }
  } else if (flux) { flux.getTracks().forEach(tr => tr.stop()); flux = null; $('video').srcObject = null; }
  setTimeout(redimensionner, 60);
}
