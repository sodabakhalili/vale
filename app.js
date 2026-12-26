/* ¡Vale!: alle schermen en logica. Alles blijft op het toestel (localStorage). */
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const schud = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const kies = (a) => a[Math.floor(Math.random() * a.length)];
const mv = (n, een, meer) => `${n} ${n === 1 ? een : meer}`;

/* ---------- Woorden ---------- */
const ALLE = [];
WIJKEN.forEach((w, wi) => { w.ids = []; w.w.trim().split('\n').forEach((r) => { const [es, nl, zin, vert, noot] = r.split('|'), vormen = es.split(';'); w.ids.push(ALLE.length); ALLE.push({ i: ALLE.length, id: vormen[0], es: vormen[0], ook: vormen.slice(1), nl, zin, vert, noot, w: wi }); }); });
const OPID = Object.fromEntries(ALLE.map((x) => [x.id, x]));
const zinKaal = (x) => x.zin.replace(/\*/g, ''), zinHtml = (x) => esc(x.zin).replace(/\*([^*]+)\*/g, '<mark>$1</mark>');
/* Wat je hoort bij een woord: de ingesproken zin als die er is, anders het losse woord met de computerstem. */
const opname = (x) => Geluid.heeft(zinKaal(x)), klank = (x) => (opname(x) ? zinKaal(x) : x.es);
const zinDoel = (x) => [...x.zin.matchAll(/\*([^*]+)\*/g)].map((m) => m[1]).join(' ');

/* ---------- Opslag ---------- */
const SLEUTEL = 'vale1';
const LEEG = { v: 1, klaar: false, naam: '', dier: 'flamingo', wijk: 0, perDag: 12, w: {}, dag: null, reeks: 0, laatste: 0, siesta: 1, pes: 0, bezit: [], aan: [], truc: {}, gesp: {}, baas: {}, ex: {}, hist: {}, rec: { regen: 0, paren: 0 }, kopie: 0, inst: { muziek: true, spoor: 'fiesta', vol: 55, sfx: true, tempo: 0.9, stem: '', luister: true } };
let S = lees();
function lees() { try { const o = JSON.parse(localStorage.getItem(SLEUTEL)); if (o && o.v === 1) return { ...structuredClone(LEEG), ...o, inst: { ...LEEG.inst, ...o.inst }, rec: { ...LEEG.rec, ...o.rec } }; } catch {} return structuredClone(LEEG); }
let opslagFout = false;
function bewaar() { try { localStorage.setItem(SLEUTEL, JSON.stringify(S)); } catch { if (!opslagFout) { opslagFout = true; meld('Opslaan lukt niet. Sta opslag toe of verlaat het privévenster.'); } } }
let NU = null; /* alleen voor tests */
const vandaag = () => { const d = NU || new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };

/* ---------- Herhalen ---------- */
const PAUZE = [1, 1, 3, 7, 16, 35, 70, 140], LICHT = ['Net gezien', 'Vonkje', 'Lampje', 'Lantaarn', 'Schijnwerper', 'Neon', 'Neon', 'Neon'];
const stand = (x) => S.w[x.id], gezien = () => ALLE.filter(stand), gekend = () => ALLE.filter((x) => stand(x) && stand(x).b >= 5);
const lastig = () => gezien().filter((x) => stand(x).f >= 2 && stand(x).b < 5).sort((a, b) => stand(b).f / (stand(b).g + 1) - stand(a).f / (stand(a).g + 1));
const teDoen = () => { const t = vandaag(); return gezien().filter((x) => stand(x).d <= t).sort((a, b) => (t - stand(b).d + 1) / PAUZE[stand(b).b] - (t - stand(a).d + 1) / PAUZE[stand(a).b]); };
function beoordeel(x, goed, hulp, modus) {
  const t = vandaag(); let w = stand(x);
  if (!w) { w = S.w[x.id] = { b: 0, d: t, f: 0, g: 0, n: t }; if (modus === 'opfris' && goed && !hulp) { w.b = 4; w.d = t + 14 + Math.floor(Math.random() * 14); w.g = 1; return; } }
  if (goed) { w.g++; if (hulp) { w.d = Math.min(w.d, t + 1); if (w.d <= t) w.d = t + 1; if (!w.b) w.b = 1; } else if (w.d <= t || w.b === 0) { w.b = Math.min(7, w.b + 1); w.d = t + PAUZE[w.b]; } }
  else { w.f++; w.b = Math.max(1, w.b - 2); w.d = t + 1; }
}

let zinVanDeDag = null, klaargezet = 0;
/* ---------- De dag ---------- */
function plan() {
  const t = vandaag();
  if (!S.dag || S.dag.t !== t) {
    if (S.laatste && t - S.laatste > 1) { const mis = t - S.laatste - 1; if (mis <= S.siesta) { S.siesta -= mis; S.laatste = t - 1; S.siestaMeld = mis; } else S.reeks = 0; }
    const druk = teDoen().length, aantal = druk > 120 ? 0 : druk > 60 ? Math.ceil(S.perDag / 2) : S.perDag;
    S.dag = { t, nieuw: volgende(aantal), minder: aantal < S.perDag, scene: kiesScene(t), opfris: opfris(), klaar: { herhaal: druk === 0 && !opfris().length, nieuw: aantal === 0 }, n: 0 }; zinVanDeDag = null;
    bewaar();
  }
  return S.dag;
}
function volgende(n, niet = []) { const rij = [...WIJKEN.slice(S.wijk).flatMap((w) => w.ids), ...(S.oud ? [] : WIJKEN.slice(0, S.wijk).flatMap((w) => w.ids))]; return rij.map((i) => ALLE[i]).filter((x) => !stand(x) && !niet.includes(x.id)).slice(0, n).map((x) => x.id); }
/* Woorden uit wijken die je oversloeg: elke dag een paar controleren. */
const opfris = () => WIJKEN.slice(0, S.wijk).flatMap((w) => w.ids).map((i) => ALLE[i]).filter((x) => !stand(x)).slice(0, 6).map((x) => x.id);
function kiesScene(t) {
  const G = GESPREKKEN.map((g) => ({ s: 'gesprek', id: g.id, w: g.w, x: S.gesp[g.id] || 0 })), T = TRUCOS.map((g) => ({ s: 'truco', id: g.id, w: g.w, x: S.truc[g.id] || 0 }));
  const orde = (l) => l.sort((a, b) => (a.x ? 1 : 0) - (b.x ? 1 : 0) || a.x - b.x || (a.w < S.wijk) - (b.w < S.wijk) || a.w - b.w)[0];
  const g = orde(G), r = orde(T); return t % 2 ? (r.x && !g.x ? g : r) : (g.x && !r.x ? r : g);
}
const DELEN = ['herhaal', 'nieuw', 'scene', 'toets'], DEELNAAM = { herhaal: 'Herhalen', nieuw: 'Nieuwe woorden', scene: 'Oefenen', toets: 'Overhoring' }, DEELICO = { herhaal: 'terug', nieuw: 'boek', scene: 'praat', toets: 'ster' };
const dagKlaar = () => DELEN.every((d) => plan().klaar[d]);
const LAMP = 20, MAXHER = 60; /* na een lange pauze: niet alles op één dag */
function tel(goed) {
  const d = plan(), h = S.hist[d.t] || (S.hist[d.t] = { n: 0, g: 0 }); h.n++; if (goed) { h.g++; S.pes++; } d.n++;
  if (d.n >= LAMP && S.laatste !== d.t) { S.reeks++; S.laatste = d.t; if (S.reeks % 7 === 0) S.siesta = Math.min(2, S.siesta + 1); return true; }
  return false;
}

/* ---------- Antwoorden nakijken ---------- */
const norm = (t) => t.toLowerCase().normalize('NFC').replace(/[¿?¡!.,;:—–\-"“”«»()]/g, ' ').replace(/[’‘´`]/g, "'").replace(/ \+ gerundio/, '').replace(/\s+/g, ' ').trim();
const kaal = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const zonderLid = (t) => t.replace(/^(el|la|los|las|un|una|unos|unas) /, '');
function afstand(a, b) { const m = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) m[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] !== b[j - 1])); return m[a.length][b.length]; }
function kijkNa(inv, doelen) {
  const a = norm(inv); if (!a) return { r: 'leeg' };
  const D = doelen.map(norm); if (D.includes(a)) return { r: 'goed' };
  for (const d of D) if (kaal(d) === kaal(a)) return { r: 'goed', t: 'Let op het accent' };
  for (const d of D) if (zonderLid(d) !== d && kaal(zonderLid(d)) === kaal(a)) return { r: 'goed', t: 'Onthoud het lidwoord erbij' };
  for (const d of D) { const x = kaal(d).split(' '), y = kaal(a).split(' '); if (x.length === y.length && x.every((p, i) => p === y[i] || (p.length > 3 && p.slice(0, -1) === y[i].slice(0, -1) && /[oa]$/.test(p) && /[oa]$/.test(y[i])))) { if (zonderLid(d) !== d) continue; return { r: 'goed', t: 'Man of vrouw maakt hier uit voor de o of a' }; } }
  for (const d of D) if (zonderLid(d) !== d && kaal(zonderLid(d)) === kaal(zonderLid(a))) return { r: 'bijna', t: 'Het woord klopt, het lidwoord niet' };
  for (const d of D) if (d.length > 4 && afstand(kaal(d), kaal(a)) <= (d.length > 11 ? 2 : 1)) return { r: 'bijna', t: 'Bijna, er zit een klein foutje in' };
  return { r: 'fout' };
}

/* ---------- Wat je personage zegt ---------- */
const PRAAT = {
  flamingo: { goed: ['¡Bravo! Ik huil. Echt.', '¡Qué arte!', 'Dit verdient een standbeeld.', '¡Olé, olé!'], fout: ['Mijn hart. Het is gebroken. Nog een keer.', '¡Ay, qué drama!', 'We doen alsof niemand dit zag.'], hallo: ['Eindelijk. Ik stond hier al de héle nacht.', 'Heb je me gemist? Zeg ja.', 'Vandaag schitteren we. Ik iets meer.'], klaar: ['Wat een avond. Ik ga nu liggen en bewonderd worden.'] },
  kat: { goed: ['Mm. Prima.', '¡Toma ya! En nu slapen.', 'Goed. Ik had het ook geweten.', 'Vale, vale.'], fout: ['Kan gebeuren. Siesta?', 'Nee. Maar rustig aan.', 'Ik deed net ook niks goed.'], hallo: ['Ah, jij. Doen we de korte versie?', 'Ik was nét wakker. Bijna.', 'Buenas. Praat zacht.'], klaar: ['Klaar. Beste woord van vandaag: klaar.'] },
  stier: { goed: ['O! Goed! Ik schrok ervan.', '¡Vamos! Mag ik mijn ogen opendoen?', 'Jij bent zo dapper.', '¡Genial!'], fout: ['Het is niet erg. Het is niet erg. Toch?', 'O nee. O nee. Oké, nog een keer.', 'Ik hou je hand vast. Hoef.'], hallo: ['Is het veilig buiten? Dan gaan we.', 'Ik zag net een vlinder. Blijf bij me.', 'Samen kunnen we dit. Jij eerst.'], klaar: ['We leven nog! ¡Olé!'] }
};
const zegt = (wat) => kies(PRAAT[S.dier][wat]);

/* ---------- Schermen ---------- */
let scherm = 'vandaag', Z = null, opruimen = null;
const app = $('#app'), laag = $('#laag'), tabs = $('#tabs');
function ga(n) { scherm = n; Z = null; teken(); scrollTo(0, 0); }
function teken() {
  document.body.className = '';
  if (!S.klaar) { tabs.hidden = true; return welkom(); }
  tabs.hidden = false;
  tabs.innerHTML = [['vandaag', 'Leren', 'maan'], ['stad', 'Stad', 'stad'], ['woorden', 'Woorden', 'boek'], ['ik', 'Ik', 'ik']].map(([k, t, i]) => `<button data-a="tab" data-v="${k}" ${k === scherm ? 'aria-current="page"' : ''}>${ico(i)}<span>${t}</span></button>`).join('');
  app.innerHTML = { vandaag: vVandaag, stad: vStad, woorden: vWoorden, ik: vIk }[scherm]();
}
const muziekKnop = () => `<button class="rond" data-a="muziek" aria-pressed="${S.inst.muziek}" aria-label="Muziek ${S.inst.muziek ? 'uit' : 'aan'}">${ico('noot')}</button>`;
function vVandaag() {
  const d = plan(), al = teDoen().length, over = d.klaar.herhaal ? al : Math.min(al, MAXHER - (d.her || 0)), due = over, uur = (NU || new Date()).getHours(), klaar = dagKlaar(), eerste = DELEN.find((k) => !d.klaar[k]);
  zinVanDeDag = zinVanDeDag || (S.siestaMeld ? `Je was er ${S.siestaMeld === 1 ? 'gisteren' : S.siestaMeld + ' dagen'} niet. Ik heb een siesta ingezet, je reeks leeft nog.` : klaar ? zegt('klaar') : zegt('hallo'));
  if (S.siestaMeld) { delete S.siestaMeld; bewaar(); }
  const sc = d.scene.s === 'gesprek' ? GESPREKKEN.find((g) => g.id === d.scene.id) : TRUCOS.find((g) => g.id === d.scene.id);
  const info = {
    herhaal: ['Herhalen', d.klaar.herhaal ? 'Genoeg herhaald voor vandaag' : due + d.opfris.length ? `${mv(due + d.opfris.length, 'woord dreigt', 'woorden dreigen')} uit te gaan${al > over ? '. De rest komt later' : ''}` : 'Niets te herhalen vandaag'],
    nieuw: ['Nieuwe woorden', d.nieuw.length ? `${d.nieuw.length} uit ${WIJKEN[OPID[d.nieuw[0]].w].naam}${d.minder ? ', iets minder omdat er veel te herhalen is' : ''}` : 'Vandaag alleen herhalen'],
    scene: [d.scene.s === 'gesprek' ? 'Gesprek' : 'Grammaticatruc', sc.t], toets: ['Overhoring', 'Alles van vandaag, uit je hoofd']
  };
  if (klaargezet !== d.t && S.inst.luister) { klaargezet = d.t; setTimeout(() => Geluid.vooraf([...d.nieuw.map((i) => OPID[i]), ...teDoen().slice(0, MAXHER)].map(zinKaal)), 1500); }
  const kl = { herhaal: 'cyaan', nieuw: 'roze', scene: 'geel', toets: 'limoen' }, D = DICHOS[d.t % DICHOS.length];
  return `<section class="nacht"><div class="kopregel"><span class="munt" title="Pesetas">${S.pes} ptas</span><span class="reeks ${S.laatste === d.t ? 'aan' : ''}">${ico('maan')} ${mv(S.reeks, 'nacht', 'nachten')}</span>${muziekKnop()}</div>
    <div class="toneel">${skyline(gezien().length / ALLE.length)}<p class="ballon">${esc(zinVanDeDag)}</p>${dier(S.dier, klaar ? 'blij' : 'oke', S.aan)}</div></section>
    <section class="avond"><h1>${klaar ? '¡Olé! Klaar voor vandaag' : `${uur >= 5 && uur < 14 ? '¡Buenos días' : uur >= 14 && uur < 20 ? '¡Buenas tardes' : '¡Buenas noches'}${S.naam ? `, ${esc(S.naam)}` : ''}!`}</h1>
    <div class="doel" role="progressbar" aria-label="Doel van vandaag" aria-valuemin="0" aria-valuemax="${LAMP}" aria-valuenow="${Math.min(d.n, LAMP)}"><span>${d.n >= LAMP ? 'Dagdoel gehaald' : 'Dagdoel'}</span><i><u style="width:${Math.min(100, d.n / LAMP * 100)}%"></u></i><b>${Math.min(d.n, LAMP)}/${LAMP}</b></div>
    <ol class="route pad">${DELEN.map((k) => { const af = d.klaar[k], nu = k === eerste, dicht = k === 'toets' && !d.klaar.nieuw && d.nieuw.length; return `<li class="${af ? 'af' : ''} ${nu ? 'nu ' : ''}${kl[k]}"><button data-a="deel" data-v="${k}" ${dicht ? 'disabled' : ''}><span class="bol">${ico(af ? 'vink' : dicht ? 'slot' : DEELICO[k])}</span><span class="wat"><b>${info[k][0]}</b><i>${esc(info[k][1])}</i></span></button></li>`; }).join('')}</ol>
    <div class="startbalk">${klaar ? '<button class="knop vol" data-a="extra">Nog 5 woorden</button>' : `<button class="knop vol" data-a="deel" data-v="${eerste}">${d.n ? 'Verder' : 'Start'}: ${info[eerste][0].toLowerCase()}</button>`}</div></section>
    <section class="dicho"><h2>Zo zeggen ze dat in Spanje</h2><p class="es">${D[0]}<button class="mini" data-a="zeg" data-t="${esc(D[0])}" aria-label="Luister">${ico('geluid')}</button></p><p><b>Letterlijk:</b> ${D[1]}.<br><b>Eigenlijk:</b> ${D[2]}.</p><p class="vb">${D[3]}</p></section>`;
}
function vStad() {
  const n = gezien().length;
  return `<section class="stadkop"><div class="kopregel">${neon('La ciudad', { kleur: [K.cyaan, K.geel], tag: 'h1', klas: 'middel' })}${muziekKnop()}</div><p>Elk raam is een woord. Er branden er <b>${n}</b> van de ${ALLE.length}. Hoe langer je een woord onthoudt, hoe feller het licht.</p>
    <div class="hal"><button data-a="regen">${neon('Neonregen', { kleur: K.inkt, vlak: 1 })}<span>Vang de woorden voor ze vallen</span></button><button data-a="paren">${neon('Parejas', { kleur: K.inkt, vlak: 1 })}<span>Zoek de paren, zo snel als je kunt</span></button></div></section>
    <div class="straat">${WIJKEN.map((w, i) => { const l = w.ids.map((q) => stand(ALLE[q])).map((s) => (s ? s.b : -1)), g = l.filter((b) => b >= 0).length;
      return `<button class="wijk ${i === S.wijk ? 'hier' : ''}" data-a="wijk" data-v="${i}" aria-label="${w.naam}, ${g} van ${w.ids.length} woorden">${neon(w.naam, { kleur: GEVEL[i][1] })}<span class="wijkinfo"><b>${w.niveau}</b> ${w.over}</span>${gebouw(i, l)}<span class="stoep"><b>${g}</b> van ${w.ids.length} aan${S.baas[i] ? ', baas verslagen' : ''}</span>${i === S.wijk ? `<span class="hierben">${dier(S.dier, 'oke', S.aan)}</span>` : ''}</button>`; }).join('')}</div>`;
}
let filter = 'alles', zoek = '', toonN = 40;
function vWoorden() {
  return `<section class="wkop"><div class="kopregel">${neon('Palabras', { kleur: K.limoen, tag: 'h1', klas: 'middel' })}${muziekKnop()}</div>
    <div class="twee"><button class="blok roze" data-a="overhoorkeuze"><b>Overhoor mij</b><span>Kies zelf wat en hoe</span></button><button class="blok cyaan" data-a="radio"><b>Radio</b><span>Luisteren met je handen vrij</span></button></div>
    <button class="blok geel breed" data-a="examenkeuze"><b>Proefexamen</b><span>Luisteren, reageren, grammatica en woorden, op A1, A2 of B1</span></button>
    <label class="zoek">${ico('zoek')}<input id="zoek" type="search" placeholder="Zoek in ${ALLE.length} woorden" value="${esc(zoek)}" autocomplete="off" autocapitalize="off"></label>
    <div class="chips">${[['alles', 'Alles'], ['gezien', 'Geleerd'], ['lastig', 'Lastig'], ['gekend', 'Gekend']].map(([k, t]) => `<button data-a="filter" data-v="${k}" aria-pressed="${filter === k}">${t}</button>`).join('')}</div></section><div id="lijst">${lijst()}</div>`;
}
function lijst() {
  const q = kaal(zoek.toLowerCase().trim()); let l = { alles: () => ALLE, gezien, lastig, gekend }[filter]();
  if (q) l = l.filter((x) => kaal(x.es.toLowerCase()).includes(q) || kaal(x.nl.toLowerCase()).includes(q) || x.ook.some((o) => kaal(o).includes(q)));
  if (!l.length) return `<p class="leeg">${q ? 'Niets gevonden. Probeer een ander woord.' : { gezien: 'Nog niets geleerd. Begin bij Vandaag.', lastig: 'Geen lastige woorden. Die komen vanzelf.', gekend: 'Een woord telt als gekend als je het na 16 dagen pauze nog weet. Dat duurt dus even.' }[filter]}</p>`;
  return `<ul class="wlijst">${l.slice(0, toonN).map((x) => `<li><button data-a="woord" data-v="${x.i}"><i class="licht l${stand(x) ? stand(x).b : 'x'}"></i><span lang="es">${esc(x.es)}</span><span>${esc(x.nl)}</span></button></li>`).join('')}</ul>${l.length > toonN ? `<button class="knop rand" data-a="meer">Toon meer (${l.length - toonN})</button>` : ''}`;
}
function vIk() {
  const D = DIEREN[S.dier], t = vandaag(), h = Object.values(S.hist), tot = h.reduce((a, x) => a + x.n, 0), g = h.reduce((a, x) => a + x.g, 0), st = Geluid.spaans(), i = S.inst;
  const per = [0, 1, 2, 3, 4].map((q) => gezien().filter((x) => { const b = stand(x).b; return q === 0 ? b <= 1 : q === 4 ? b >= 5 : b === q + 1; }).length);
  return `<section class="ikkop">${dier(S.dier, 'blij', S.aan)}<div>${neon(D.naam, { kleur: D.kleur, tag: 'h1', klas: 'middel' })}<p>${D.soort}</p><button class="knop rand klein" data-a="wissel">Ander personage</button></div></section>
    <section class="deel"><h2>Kledingkast <small>${S.pes} ptas</small></h2><div class="kast">${Object.entries(SPULLEN).map(([k, s]) => { const heeft = S.bezit.includes(k), aan = S.aan.includes(k); return `<button data-a="spul" data-v="${k}" aria-pressed="${aan}" class="${heeft ? 'heeft' : ''}"><svg viewBox="-54 -70 108 130" aria-hidden="true">${SPUL[k]}</svg><b>${s.t}</b><span>${aan ? 'Draag je nu' : heeft ? 'Aantrekken' : s.p + ' ptas'}</span></button>`; }).join('')}</div></section>
    <section class="deel"><h2>Hoe het gaat</h2><dl class="cijfers"><div><dt>Woorden geleerd</dt><dd>${gezien().length}</dd></div><div><dt>Echt gekend</dt><dd>${gekend().length}</dd></div><div><dt>Goed beantwoord</dt><dd>${tot ? Math.round(g / tot * 100) + '%' : '–'}</dd></div><div><dt>Siesta’s over</dt><dd>${S.siesta}</dd></div></dl>
      <p class="uitleg">Een siesta vangt een gemiste dag op. Je krijgt er een na elke zeven nachten.</p><h3>Hoe fel je woorden branden</h3><div class="balk">${per.map((n, q) => n ? `<i class="b${q}" style="flex:${n}">${n}</i>` : '').join('') || '<span>Nog geen woorden</span>'}</div><p class="uitleg">Van links naar rechts: net geleerd tot echt gekend.</p>
      <h3>Laatste vier weken</h3><div class="weken">${Array.from({ length: 28 }, (_, q) => { const n = (S.hist[t - 27 + q] || { n: 0 }).n; return `<i class="${n >= LAMP ? 'vol' : n ? 'half' : ''}" title="${n} antwoorden"></i>`; }).join('')}</div></section>
    <section class="deel inst"><h2>Instellingen</h2>
      <label>Je naam<input data-i="naam" value="${esc(S.naam)}" maxlength="20" autocomplete="off"></label>
      <label>Nieuwe woorden per dag<select data-i="perDag">${[5, 10, 12, 15].map((n) => `<option ${n === S.perDag ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
      <label>Muziek<select data-i="spoor">${Object.entries(Geluid.SPOREN).map(([k, v]) => `<option value="${k}" ${k === i.spoor ? 'selected' : ''}>${v.t}</option>`).join('')}</select></label>
      <label>Volume muziek<input type="range" min="5" max="100" data-i="vol" value="${i.vol}"></label>
      <label class="vink">Geluidjes bij antwoorden<input type="checkbox" data-i="sfx" ${i.sfx ? 'checked' : ''}></label><label class="vink">Luisteroefeningen<input type="checkbox" data-i="luister" ${i.luister ? 'checked' : ''}></label>
      <label>Snelheid van de stem<select data-i="tempo">${[[0.75, 'Rustig'], [0.9, 'Normaal'], [1.05, 'Zoals in de bar']].map(([v, n]) => `<option value="${v}" ${v === i.tempo ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
      ${st.length ? `<label>Spaanse stem<select data-i="stem">${st.map((v) => `<option value="${esc(v.voiceURI)}" ${v.voiceURI === (i.stem || st[0].voiceURI) ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}</select></label><button class="knop rand" data-a="zeg" data-t="Vale, vale. ¿Nos tomamos algo en la plaza?">${ico('geluid')} Hoor de stem</button>` : `<p class="waarsch">Er staat geen Spaanse stem (Spanje) op dit toestel. Luisteroefeningen worden overgeslagen. Je kunt een stem toevoegen in de instellingen van je telefoon, onder spraak of toegankelijkheid. Kies Spaans (Spanje).</p>`}</section>
    <section class="deel"><h2>De stem</h2><p>De meeste zinnen zijn ingesproken door <a href="https://tatoeba.org/en/user/profile/arh" target="_blank" rel="noopener">arh</a>, moedertaalspreker uit Spanje, via Tatoeba (<a href="https://creativecommons.org/licenses/by-nc-nd/3.0/deed.nl" target="_blank" rel="noopener">CC BY-NC-ND 3.0</a>, onbewerkt). Waar geen opname is, hoor je de stem van je toestel. Er staat dan “computerstem” bij.</p><button class="knop rand" data-a="offline">Alle opnames bewaren voor zonder internet (14 MB)</button></section>
    <section class="deel"><h2>Deel de app</h2><p>Leert iemand anders ook Spaans? Diegene begint met een eigen, lege stad.</p><button class="knop rand" data-a="deelapp">Link delen</button></section>
    <section class="deel"><h2>Je voortgang bewaren</h2><p>Alles staat alleen op dit toestel. Maak af en toe een kopie, zeker als je van telefoon wisselt.</p><div class="rij"><button class="knop rand" data-a="kopie">Kopie maken</button><button class="knop rand" data-a="terugzet">Kopie terugzetten</button></div><input type="file" id="bestand" accept=".json,application/json" hidden><button class="tekstknop" data-a="wis">Alles wissen en opnieuw beginnen</button></section>`;
}

/* ---------- Eerste keer ---------- */
let W = { stap: 0, niveau: 2 };
const NIVEAUS = [[0, 'Vanaf nul', 'Ik ken hooguit hola en cerveza', 'A1'], [2, 'De basis zit erin', 'Ik kan iets bestellen en me voorstellen', 'A1 af'], [4, 'Ik red me', 'Korte gesprekken lukken, vertellen is lastig', 'A2'], [6, 'Op weg naar B1', 'Ik wil vlotter vertellen en discussiëren', 'A2 af']];
function welkom() {
  document.body.className = 'welkom';
  const s = [
    () => `<div class="start">${neon('¡Vale!', { kleur: K.roze, tag: 'h1', klas: 'reus flikker' })}<div class="toneel">${skyline(0.45)}${dier('flamingo', 'blij', [], 'd1')}${dier('kat', 'oke', [], 'd2')}${dier('stier', 'oke', [], 'd3')}</div><p>Spaans zoals ze het in Spanje praten.<br>Zo geleerd dat je het over een maand nog weet.</p><button class="knop vol" data-a="wstap" data-v="1">Begin</button></div>`,
    () => `<h1>Met wie ga je op stap?</h1><div class="keuzedier">${Object.entries(DIEREN).map(([k, d]) => `<button data-a="kiesdier" data-v="${k}" aria-pressed="${S.dier === k}" style="--k:${d.kleur}">${dier(k, S.dier === k ? 'blij' : 'oke')}<b>${d.naam}</b><span>${d.soort}</span></button>`).join('')}</div><label class="veld">Hoe heet jij? (mag leeg)<input id="wnaam" maxlength="20" autocomplete="off" value="${esc(S.naam)}"></label><button class="knop vol" data-a="wstap" data-v="2">Verder met ${DIEREN[S.dier].naam}</button>`,
    () => `<h1>Hoeveel Spaans spreek je al?</h1><div class="niv">${NIVEAUS.map(([v, t, u, l]) => `<button data-a="kiesniv" data-v="${v}" aria-pressed="${W.niveau === v}"><b>${t}</b><span>${u}</span><em>${l}</em></button>`).join('')}</div><button class="knop vol" data-a="wstap" data-v="3">Verder</button>`,
    () => `<h1>Hoeveel nieuwe woorden per dag?</h1><div class="niv">${[[10, 'Rustig aan'], [12, 'Precies goed'], [15, 'Doorpakken']].map(([n, t]) => `<button data-a="kiesaantal" data-v="${n}" aria-pressed="${S.perDag === n}"><b>${n} woorden</b><span>${t}</span></button>`).join('')}</div><p class="uitleg">Reken op een kwartier in het begin en ongeveer 25 minuten als er meer te herhalen valt. Je kunt dit later altijd veranderen.</p>${W.niveau ? '<button class="knop vol" data-a="niveautest">Doe een korte niveautest</button><button class="knop rand" data-a="begin">Sla de test over</button>' : '<button class="knop vol" data-a="begin">Naar de stad</button>'}`
  ];
  app.innerHTML = `<section class="wstap s${W.stap}">${s[W.stap]()}</section>`;
}
function begin(wijk) { S.wijk = wijk; S.klaar = true; S.dag = null; plan(); bewaar(); zinVanDeDag = null; ga('vandaag'); if (S.inst.muziek) Geluid.muziek(S.inst.spoor); }
/* Niveautest: vier woorden per wijk. Drie goed = door naar de volgende wijk, anders terug. */
function niveautest() {
  let w = W.niveau, richting = 0; const vraag = (i) => schud(WIJKEN[i].ids.slice(0, 60)).slice(0, 4).map((q) => ({ s: 'kies', x: ALLE[q], test: true }));
  sessie({ titel: 'Niveautest', items: vraag(w), test: true, volgendBlok(goed) {
    const haalt = goed >= 3;
    if (haalt && richting >= 0 && w < 9) { richting = 1; w++; return vraag(w); }
    if (!haalt && richting <= 0 && w > 0) { richting = -1; w--; return vraag(w); }
    this.uitslag = haalt ? Math.min(9, richting < 0 ? w + 1 : w) : w; return null;
  }, klaar(z) { const u = z.uitslag; scherm = 'vandaag'; Z = null; document.body.className = 'welkom'; app.innerHTML = `<section class="wstap uitslag">${dier(S.dier, 'blij')}<h1>Jij begint in</h1>${neon(WIJKEN[u].naam, { kleur: GEVEL[u][1], klas: 'groot' })}<p>${WIJKEN[u].over}. Dat is niveau ${WIJKEN[u].niveau}.</p>${u ? '<p class="uitleg">Woorden uit eerdere wijken komen af en toe langs, zodat er geen gaten vallen.</p>' : ''}<button class="knop vol" data-a="beginwijk" data-v="${u}">Naar de stad</button></section>`; } });
}

/* ---------- Sessie: één oefening tegelijk ---------- */
function sessie(o) { Z = { i: 0, goed: 0, fout: 0, reeks: 0, blok: 0, ...o }; laag.innerHTML = ''; tabs.hidden = true; document.body.className = 'les' + (o.baas != null ? ' baas' : ''); scrollTo(0, 0); oef(); }
const luisterKan = (x) => S.inst.luister && (Geluid.kanPraten() || (x ? opname(x) : true));
const legKan = (x) => norm(x.es).replace(/ /g, '').length <= 14;
function vormVoor(b, x) { const v = ['kies', legKan(x) ? 'letters' : 'typ', 'dictee', 'gat', 'typ', 'dictee', 'gat', 'typ'][b]; return v === 'dictee' && !luisterKan(x) ? 'gat' : v; }
const enkel = (nl) => nl.replace(/ \([^)]*\)/g, '');
function oef() {
  const it = Z.items[Z.i]; Z.vast = false; Z.poging = 0; Z.hulp = false; Z.na = null; if (opruimen) { opruimen(); opruimen = null; }
  Geluid.zwijg();
  const pct = Math.round(Z.i / Z.items.length * 100), rest = Z.items.length - Z.i;
  app.innerHTML = `<header class="leskop"><button class="rond" data-a="stop" aria-label="Stoppen">${ico('x')}</button>${Z.baas != null ? '' : `<div class="voort" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div>`}${muziekKnop()}</header>
    ${Z.baas != null ? `<div class="baasbalk"><div class="bkop">${kop(BAZEN[Z.baas][1])}</div><div><b>${BAZEN[Z.baas][0]}</b><div class="hp">${Array.from({ length: Z.max }, (_, i) => `<i class="${i < rest ? 'aan' : ''}"></i>`).join('')}</div><p>${esc(Z.kreet || BAZEN[Z.baas][2])}</p></div></div>` : ''}
    <section class="oef o-${it.s} ${it.test ? 'ex' : ''}">${it.deel ? `<p class="her deelnaam">${it.deel}</p>` : ''}${it.her ? '<p class="her">Nog een keer</p>' : ''}${OEF[it.s](it)}</section><div id="voet"></div>`;
  const inp = $('#inv'); if (inp && matchMedia('(pointer:fine)').matches) inp.focus();
  if (it.s === 'kaart' || it.s === 'dictee' || it.s === 'hoor') Geluid.zeg(klank(it.x));
  if (['meer', 'zin'].includes(it.s)) Geluid.zeg(zinKaal(it.x));
  if (it.s === 'gesprek' && it.st.n && !it.test) Geluid.zeg(it.st.n[0]);
}
const hoor = (t, groot) => `<span class="hoor ${groot ? 'groot' : ''}"><button data-a="zeg" data-t="${esc(t)}" aria-label="Luister">${ico('geluid')}</button><button data-a="zeg" data-t="${esc(t)}" data-traag="1" class="traag">langzaam</button>${Geluid.heeft(t) ? '' : '<small>computerstem</small>'}</span>`;
const invoer = (ph, taal = 'es') => `<form data-f="typ"><input id="inv" lang="${taal}" placeholder="${ph}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done"><div class="tekens">${[...'áéíóúñü¿¡'].map((c) => `<button type="button" data-a="teken" data-v="${c}">${c}</button>`).join('')}</div><p class="bijna" aria-live="polite"></p><div class="rij"><button type="button" class="knop rand" data-a="hint">Hint</button><button class="knop vol">Kijk na</button></div></form>`;
/* Foute opties: zelfde soort woord, uit dezelfde wijk als het kan. */
function opties(x, sleutel, n = 3) {
  const lid = (y) => (/^(el|la|los|las) /.test(y.es) ? 1 : /(ar|er|ir|arse|erse|irse)$/.test(y.es) ? 2 : 3), uit = [], ik = new Set(enkel(x.nl).split(', '));
  const kan = [...schud(ALLE.filter((y) => y.w === x.w && lid(y) === lid(x))), ...schud(ALLE.filter((y) => lid(y) === lid(x))), ...schud(ALLE)];
  for (const y of kan) { if (uit.length === n) break; if (y === x || uit.includes(y) || (opname(x) && ` ${norm(zinKaal(x))} `.includes(` ${zonderLid(norm(y.es))} `)) || enkel(y.nl).split(', ').some((d) => ik.has(d)) || uit.some((u) => u[sleutel] === y[sleutel])) continue; uit.push(y); }
  return uit;
}
const bel = (h) => `<div class="praat">${dier(S.dier, 'oke', S.aan)}<div class="praatw">${h}</div></div>`;
const OEF = {
  kaart: ({ x }) => `<div class="kaart" style="--ac:${GEVEL[x.w][1]}">${x.es.length < 22 ? neon(x.es.replace(' + ', ' '), { kleur: GEVEL[x.w][1], klas: x.es.length > 11 ? 'middel' : 'groot' }) : `<p class="lang">${esc(x.es)}</p>`}<p class="escht" lang="es">${esc(x.es)}${x.ook.length ? ` <small>ook: ${esc(x.ook.join(', '))}</small>` : ''}</p><p class="nl">${esc(x.nl)}</p>${opname(x) ? '' : hoor(x.es, 1)}</div>
    <div class="voorb"><p lang="es">${zinHtml(x)}</p><p>${esc(x.vert)}</p>${opname(x) ? hoor(zinKaal(x), 1) : ''}</div>${x.noot ? `<p class="noot">${esc(x.noot)}</p>` : ''}
    <button class="knop rand klein" data-a="neemop" data-t="${esc(klank(x))}">${ico('mic')} <span>Zeg het na en hoor jezelf</span></button>
    <div class="onder"><button class="tekstknop" data-a="kenal">Ken ik al</button><button class="knop vol" data-a="kaartklaar">Verder</button></div>`,
  kies: (it) => { const { x } = it; it.op = it.op || schud([x, ...opties(x, 'nl')]); return `<h1 class="vraag">Wat betekent dit?</h1>${bel(`<p class="groot-es" lang="es">${esc(x.es)}</p>${it.test ? '' : hoor(klank(x))}`)}<div class="keuzes">${it.op.map((y, i) => `<button data-a="kies" data-v="${i}">${esc(y.nl)}</button>`).join('')}</div>${it.test ? '<button class="tekstknop" data-a="weetniet">Weet ik niet</button>' : ''}`; },
  hoor: (it) => { const { x } = it; it.op = it.op || schud([x, ...opties(x, 'nl')]); return `<h1 class="vraag">${opname(x) ? 'Welk woord zit in deze zin?' : 'Wat hoor je?'}</h1>${bel(hoor(klank(x), 1))}<div class="keuzes">${it.op.map((y, i) => `<button data-a="kies" data-v="${i}">${esc(y.nl)}</button>`).join('')}</div>`; },
  letters: (it) => { const doel = norm(it.x.es); it.let = it.let || schud([...doel.replace(/ /g, '')]); it.leg = []; return `<h1 class="vraag">Leg het Spaanse woord</h1>${bel(`<p class="groot-nl">${esc(it.x.nl)}</p>`)}<p class="leg" aria-live="polite">${doel.split(' ').map((w) => `<span>${'<b></b>'.repeat(w.length)}</span>`).join('')}</p><div class="letters">${it.let.map((c, i) => `<button data-a="letter" data-v="${i}">${c}</button>`).join('')}</div><button class="tekstknop" data-a="letterweg">Laatste letter terug</button>`; },
  typ: ({ x }) => `<h1 class="vraag">Hoe zeg je dit in het Spaans?</h1>${bel(`<p class="groot-nl">${esc(x.nl)}</p>`)}${invoer('Typ het Spaans')}${legKan(x) ? '<button class="tekstknop hulpk" data-a="metletters">Lastig? Leg het met letters</button>' : ''}`,
  dictee: ({ x }) => `<h1 class="vraag">${opname(x) ? 'Typ wat je op de streep hoort' : 'Typ wat je hoort'}</h1>${hoor(klank(x), 1)}${opname(x) ? `<p class="gatzin" lang="es">${esc(x.zin).replace(/\*[^*]+\*/g, '<u></u>')}</p>` : ''}${invoer('Typ het Spaans')}<button class="tekstknop" data-a="nietluister">Ik kan nu niet luisteren</button>`,
  gat: ({ x }) => `<h1 class="vraag">Maak de zin af</h1><p class="gatzin" lang="es">${esc(x.zin).replace(/\*[^*]+\*/g, '<u></u>')}</p><p class="vert">${esc(x.vert)}</p><p class="uitleg">Het gaat om: ${esc(x.nl)}</p>${invoer('Typ wat ontbreekt')}`,
  /* Meerdere antwoorden goed: woorden uit de zin herkennen. */
  meer: (it) => { if (!it.mop) { const w = (y) => [...new Set(norm(zinKaal(y)).split(' '))].filter((q) => q.length > 3), hier = w(it.x), al = new Set(norm(zinKaal(it.x)).split(' ').map(kaal)); it.mgoed = schud(hier).slice(0, 3); const nep = []; for (const y of schud(ALLE.filter((q) => q.w === it.x.w && q !== it.x))) { const n = schud(w(y)).find((q) => !al.has(kaal(q)) && !nep.includes(q)); if (n) nep.push(n); if (nep.length === 6 - it.mgoed.length) break; } it.mop = schud([...it.mgoed, ...nep]); } return `<h1 class="vraag">Welke woorden hoor je? Kies ze allemaal.</h1>${bel(hoor(zinKaal(it.x), 1))}<div class="keuzes meer">${it.mop.map((c, i) => `<button data-a="meerkies" data-v="${i}" aria-pressed="false" lang="es">${esc(c)}</button>`).join('')}</div><button class="knop vol" data-a="meerklaar">Kijk na</button>`; },
  zin: (it) => { it.op = it.op || schud([it.x, ...schud(ALLE.filter((y) => y !== it.x && WIJKEN[y.w].niveau === WIJKEN[it.x.w].niveau && opname(y) && Math.abs(y.vert.length - it.x.vert.length) < 14 && y.vert !== it.x.vert)).slice(0, 2)]); return `<h1 class="vraag">Wat hoor je?</h1>${bel(hoor(zinKaal(it.x), 1))}<div class="keuzes">${it.op.map((y, i) => `<button data-a="kies" data-v="${i}">${esc(y.vert)}</button>`).join('')}</div>`; },
  bouw: (it) => { const goed = it.es.replace(/[¿?¡!.,;:—]/g, '').split(/\s+/); it.doel = goed; it.let = it.let || schud([...goed, ...(it.extra || [])]); it.leg = []; return `${it.kopje || '<h1 class="vraag">Zeg dit in het Spaans</h1>'}${it.kopje ? `<p class="groot-nl zin">${esc(it.nl)}</p>` : bel(`<p class="groot-nl zin">${esc(it.nl)}</p>`)}<p class="leg woorden" aria-live="polite"></p><div class="letters woorden">${it.let.map((c, i) => `<button data-a="letter" data-v="${i}">${esc(c.toLowerCase())}</button>`).join('')}</div><button class="tekstknop" data-a="letterweg">Laatste woord terug</button>`; },
  truco: ({ g }) => `<h1>${esc(g.t)}</h1><p class="kern">${g.kern}</p><p class="tuitleg">${g.uitleg}</p>${g.vb.map((v) => `<div class="voorb"><p lang="es">${esc(v[0])} <button class="mini" data-a="zeg" data-t="${esc(v[0])}" aria-label="Luister">${ico('geluid')}</button></p><p>${esc(v[1])}</p></div>`).join('')}<div class="onder"><button class="knop vol" data-a="verder">Laat maar zien</button></div>`,
  vul: (it) => { it.op = it.op || schud(it.o.slice(1, 4)); return `<h1 class="vraag">Wat past hier?</h1><p class="gatzin" lang="es">${esc(it.o[0]).replace('___', '<u></u>')}</p><div class="keuzes">${it.op.map((y, i) => `<button data-a="kies" data-v="${i}" lang="es">${esc(y)}</button>`).join('')}</div>`; },
  plek: ({ g }) => `<div class="scene">${kop(g.kop)}<h1>${esc(g.t)}</h1><p class="kern">${esc(g.plek)}</p><p>Je praat met <b>${esc(g.wie)}</b>.</p><div class="onder"><button class="knop vol" data-a="verder">Stap erin</button></div></div>`,
  gesprek: (it) => { const { g, st } = it; let onder;
    if (st.k) { it.op = it.op || schud(st.k); onder = `<div class="keuzes">${it.op.map((y, i) => `<button data-a="kies" data-v="${i}" lang="es">${esc(y[0])}</button>`).join('')}</div>`; }
    else if (st.b) onder = OEF.bouw(Object.assign(it, { es: st.b[0], nl: st.b[1], kopje: '<h1 class="vraag">Antwoord met</h1>' }));
    else onder = `<h1 class="vraag">Antwoord met</h1><p class="groot-nl zin">${esc(st.t[1])}</p>${invoer('Typ je antwoord')}`;
    return `<div class="spreker">${kop(g.kop)}<div class="wolk"><b>${esc(g.wie)}</b><p lang="es">${esc(st.n[0])}</p>${hoor(st.n[0])}<button class="tekstknop vertaal" data-a="vertaal" data-t="${esc(st.n[1])}">Vertaal</button></div></div>${onder}`; },
  slot: ({ g }) => `<div class="scene">${kop(g.kop)}<h1>Gelukt</h1><p class="kern">${esc(g.slot)}</p><div class="onder"><button class="knop vol" data-a="verder">Klaar</button></div></div>`
};
const inZin = (it) => it.s === 'gat' || (it.s === 'dictee' && opname(it.x));
const doelen = (it) => (inZin(it) ? [zinDoel(it.x)] : it.s === 'gesprek' ? [it.st.t[0]] : [it.x.es, ...it.x.ook]);
/* Resultaat tonen; pas bij Verder telt het mee, zodat "toch goed" kan. */
function uitkomst(goed, o = {}) {
  if (Z.vast) return; Z.vast = true; const it = Z.items[Z.i], x = it.x; Z.na = { goed };
  if (it.test) { afronden(); return; }
  Geluid.sfx(goed ? 'goed' : 'fout'); $$('.oef button, .oef input').forEach((b) => { if (!b.closest('.hoor')) b.disabled = true; });
  const juist = it.o ? it.o[0].replace('___', it.o[1]) : it.s === 'gesprek' ? (it.st.k ? it.st.k[0][0] : (it.st.b || it.st.t)[0]) : it.s === 'bouw' ? it.es : it.s === 'meer' ? it.mgoed.join(', ') : x.es;
  const spreekt = it.s === 'gat' || it.s === 'meer' ? zinKaal(x) : x && it.s !== 'bouw' ? klank(x) : juist;
  $('#voet').innerHTML = `<div class="uitslagvak ${goed ? 'goed' : 'fout'}" role="status"><div class="udier">${dier(S.dier, goed ? 'blij' : 'sip', S.aan)}</div><div class="utekst"><b>${goed ? ((Z.reeks + 1) % 5 ? kies(['Goed!', 'Heel goed!', 'Klopt!', 'Perfect!']) : `${Z.reeks + 1} op rij!`) : kies(['Bijna!', 'Net niet.', 'Deze komt terug.'])}</b><p class="grap">${esc(zegt(goed ? 'goed' : 'fout'))}</p>${!goed || o.t ? `<p>${goed ? '' : inZin(it) ? `Hier hoort: <strong lang="es">${esc(zinDoel(x))}</strong>` : `<strong lang="es">${esc(juist)}</strong>`}${o.t ? `${goed ? '' : '<br>'}${esc(o.t)}${goed && x && !inZin(it) ? `: <strong lang="es">${esc(x.es)}</strong>` : '.'}` : ''}</p>` : ''}${x && !['bouw', 'gat'].includes(it.s) ? `<p class="uz" lang="es">${zinHtml(x)}</p><p class="uv">${goed ? '' : `${esc(x.nl)}. `}${esc(x.vert)}</p>` : it.s === 'gat' ? `<p class="uz" lang="es">${zinHtml(x)}</p>` : it.o ? `<p>${esc(it.o[4])}</p>` : ''}${!goed && x && x.noot && it.s !== 'meer' ? `<p class="uw">${esc(x.noot)}</p>` : ''}${hoor(spreekt)}</div>
    <div class="uk">${!goed && o.getypt && !o.leeg ? '<button class="tekstknop" data-a="tochgoed">Ik had het goed</button>' : ''}<button class="knop vol" data-a="verder">Verder</button></div></div>`;
  $('#voet .vol').focus({ preventScroll: true }); if (S.inst.luister && (Geluid.heeft(spreekt) || Geluid.kanPraten())) Geluid.zeg(spreekt);
}
function afronden() {
  const it = Z.items[Z.i];
  if (Z.na) {
    const { goed } = Z.na, her = it.her || 0; it.uit = goed; Z.na = null; goed ? (Z.goed++, Z.reeks++) : (Z.fout++, Z.reeks = 0);
    if (Z.baas != null) Z.kreet = goed ? kies(['Au!', '¡Ay!', 'Dat was mijn beste jas.', 'Geluk.']) : kies(['Ha! Die blijft van mij.', '¡Ja, ja, ja!', 'Nog een keer proberen?']);
    if (!it.test) {
      if (it.srs && !her && it.x) beoordeel(it.x, goed, Z.hulp, it.srs);
      const lamp = tel(goed); if (lamp) meld(`${ico('maan')} Deze nacht telt: ${mv(S.reeks, 'nacht', 'nachten')} op rij`);
      if (!goed && (Z.baas != null || her < 2)) Z.items.splice(Math.min(Z.items.length, Z.i + (Z.baas != null ? 4 : 5)), 0, { ...it, her: her + 1, op: null, let: null });
      bewaar();
    }
  }
  Z.i++;
  if (Z.volgendBlok && Z.i >= Z.items.length) { const n = Z.volgendBlok(Z.goed - Z.blok); Z.blok = Z.goed; if (n) Z.items.push(...n); }
  if (Z.i >= Z.items.length) return einde();
  scrollTo(0, 0); oef();
}
function einde() {
  Geluid.zwijg(); if (Z.klaar) { const z = Z; if (z.klaar(z) !== true) return; }
  Geluid.sfx('klaar'); const z = Z, tot = z.goed + z.fout; Z = null; document.body.className = 'les'; bewaar();
  app.innerHTML = `<section class="einde">${neon(z.kreetEind || kies(['¡Olé!', '¡Toma!', '¡Genial!', '¡Vamos!']), { kleur: [K.limoen], klas: 'groot flikker', tag: 'h1' })}${dier(S.dier, 'blij', S.aan, 'dans')}<p class="kern">${esc(z.eindtekst || zegt('klaar'))}</p>${tot ? `<p>${z.goed} van de ${tot} antwoorden goed${z.fout ? '. Wat fout ging, komt vanzelf terug' : ''}.</p>` : ''}${z.munten ? `<p class="munt groot">+ ${z.munten} ptas</p>` : ''}${(() => { const k = !z.terug && DELEN.find((q) => !plan().klaar[q]); return k ? `<button class="knop vol" data-a="deel" data-v="${k}">Door met ${DEELNAAM[k].toLowerCase()}</button><button class="knop rand" data-a="tab" data-v="vandaag">Even pauze</button>` : `<button class="knop vol" data-a="tab" data-v="${z.terug || 'vandaag'}">Klaar</button>`; })()}</section>`;
  zinVanDeDag = null;
}

/* ---------- Onderdelen van de dag ---------- */
function deel(k) {
  const d = plan();
  if (k === 'herhaal') {
    const L = teDoen().slice(0, Math.min(40, d.klaar.herhaal ? 40 : MAXHER - (d.her || 0))).map((x) => ({ s: vormVoor(stand(x).b, x), x, srs: 'herhaal' })), O = d.opfris.map((i) => OPID[i]).filter((x) => !stand(x)).map((x) => ({ s: 'typ', x, srs: 'opfris' }));
    if (!L.length && !O.length) return meld('Niets te herhalen. Je woorden branden nog.');
    return sessie({ titel: 'Herhalen', woorden: L.length, items: schud([...L, ...O]), klaar: (z) => klaarMet(k, z, !teDoen().length ? 'Al je lichten branden weer.' : (d.her || 0) + z.woorden >= MAXHER ? 'Genoeg voor vandaag. De rest komt de komende dagen.' : 'Er liggen er nog een paar. Dat mag nu of later.') });
  }
  if (k === 'nieuw') {
    const w = d.nieuw.map((i) => OPID[i]).filter((x) => !stand(x)); if (!w.length) { d.klaar.nieuw = true; bewaar(); return ga('vandaag'); }
    const items = []; for (let i = 0; i < w.length; i += 4) {
      const g = w.slice(i, i + 4); g.forEach((x) => items.push({ s: 'kaart', x })); schud(g).forEach((x, n) => items.push({ s: n % 2 && luisterKan(x) ? 'hoor' : 'kies', x })); schud(g).forEach((x) => { items.push(legKan(x) ? { s: 'letters', x } : /[+]|\.\.\./.test(x.es) ? { s: 'typ', x } : { s: 'bouw', x, es: x.es, nl: x.nl, extra: ['no', 'que'].filter((q) => !norm(x.es).split(' ').includes(q)).slice(0, 1) }); });
      schud(g).slice(0, 2).forEach((x) => { const n = zinKaal(x).split(' ').length; if (n >= 3 && n <= 8 && !zinKaal(x).includes('—')) items.push({ s: 'bouw', x, es: zinKaal(x), nl: x.vert }); });
      const m = g.find((x) => S.inst.luister && opname(x) && norm(zinKaal(x)).split(' ').filter((q) => q.length > 3).length >= 2); if (m) items.push({ s: 'meer', x: m });
    }
    return sessie({ titel: 'Nieuw', items, klaar: (z) => { w.forEach((x) => { if (!stand(x)) S.w[x.id] = { b: 0, d: vandaag() + 1, f: 0, g: 0, n: vandaag() }; }); return klaarMet(k, z, `${mv(w.length, 'nieuw raam brandt', 'nieuwe ramen branden')} in de stad.`); } });
  }
  if (k === 'scene') return speelScene(d.scene, (z) => klaarMet(k, z));
  const vandaagse = d.nieuw.map((i) => OPID[i]).filter(stand), moeilijk = lastig().filter((x) => !vandaagse.includes(x)).slice(0, Math.max(4, 8 - vandaagse.length)), aanvul = vandaagse.length + moeilijk.length < 6 ? schud(gezien().filter((x) => !vandaagse.includes(x) && !moeilijk.includes(x))).slice(0, 6) : [];
  const t = [...vandaagse, ...moeilijk, ...aanvul]; if (!t.length) return meld('Leer eerst een paar woorden, dan valt er iets te overhoren.');
  sessie({ titel: 'Overhoring', items: schud(t).map((x, n) => ({ s: n % 2 && stand(x).b < 2 && legKan(x) ? 'letters' : 'typ', x, srs: 'toets' })), klaar: (z) => klaarMet(k, z, z.fout ? '' : 'Foutloos. Uit je hoofd.') });
}
function klaarMet(k, z, tekst) {
  const d = plan(), al = d.klaar[k]; if (k === 'herhaal') d.her = (d.her || 0) + z.woorden; d.klaar[k] = k === 'herhaal' ? !teDoen().length || d.her >= MAXHER : true; z.munten = al ? 0 : 5; if (tekst) z.eindtekst = tekst;
  if (!al && dagKlaar() && !d.beloond) { d.beloond = true; z.munten += 25; z.kreetEind = '¡Hasta mañana!'; z.eindtekst = 'Je rondje is af. Morgen dreigen er weer een paar lichten uit te gaan.'; }
  S.pes += z.munten; bewaar(); return true;
}
function speelScene(sc, klaar) {
  if (sc.s === 'gesprek') { const g = GESPREKKEN.find((q) => q.id === sc.id); return sessie({ items: [{ s: 'plek', g }, ...g.s.map((st) => ({ s: 'gesprek', g, st })), { s: 'slot', g }], klaar: (z) => { S.gesp[g.id] = vandaag(); return klaar(z); } }); }
  const g = TRUCOS.find((q) => q.id === sc.id); sessie({ items: [{ s: 'truco', g }, ...schud(g.o).map((o) => ({ s: 'vul', o }))], klaar: (z) => { S.truc[g.id] = vandaag(); z.eindtekst = z.fout ? 'De truc zit erin. Een paar zinnen komen later vast weer langs.' : 'Foutloos. Deze truc is van jou.'; return klaar(z); } });
}

/* ---------- Wijk en eindbaas ---------- */
const BAZEN = [['La Vecina Cotilla', 8, 'Ik weet alles van jou. Jij niets van Spaans.'], ['El Camarero Sin Prisa', 3, 'Ik heb je gezien. Ik kom zo. Misschien.'], ['La Reina de la Cola', 5, 'Ik stond hier eerst. Altijd.'], ['El Revisor', 2, 'Kaartje? Of anders: werkwoord?'], ['El Casero', 9, 'De huur gaat omhoog. Tenzij jij dit weet.'], ['El Pesado de la Fiesta', 11, 'Ken je deze al? Nee? Mooi, ik begin.'], ['La Gripe', 7, 'Hatsjoe. Nu ben jij aan de beurt.'], ['La Paloma de Atocha', 6, 'Je broodje is al van mij.'], ['El Cuñado', 9, 'Ik weet het beter. Altijd.'], ['El Subjuntivo', 12, 'Ojalá pudieras conmigo.']];
const BAAS_VANAF = 40;
function wijkVel(i) {
  const w = WIJKEN[i], n = w.ids.filter((q) => stand(ALLE[q])).length, G = GESPREKKEN.filter((g) => g.w === i), T = TRUCOS.filter((g) => g.w === i);
  vel(`${neon(w.naam, { kleur: GEVEL[i][1], klas: 'middel' })}<p>${w.over}. Niveau ${w.niveau}. ${n} van de ${w.ids.length} ramen branden.</p>
    ${i === S.wijk ? '<p class="uitleg">Je nieuwe woorden komen nu hiervandaan.</p>' : `<button class="knop vol" data-a="spring" data-v="${i}">Leer hier nieuwe woorden</button>`}
    <h3>Gesprekken</h3>${G.map((g) => `<button class="regel" data-a="scene" data-s="gesprek" data-v="${g.id}">${kop(g.kop)}<span><b>${esc(g.t)}</b><i>met ${esc(g.wie)}</i></span>${S.gesp[g.id] ? ico('vink') : ''}</button>`).join('')}
    <h3>Grammaticatrucs</h3>${T.map((g) => `<button class="regel" data-a="scene" data-s="truco" data-v="${g.id}"><span><b>${esc(g.t)}</b></span>${S.truc[g.id] ? ico('vink') : ''}</button>`).join('')}
    <h3>Eindbaas</h3><button class="regel baasr" data-a="baas" data-v="${i}" ${n < BAAS_VANAF ? 'disabled' : ''}>${kop(BAZEN[i][1])}<span><b>${BAZEN[i][0]}</b><i>${n < BAAS_VANAF ? `Komt tevoorschijn bij ${BAAS_VANAF} ramen` : S.baas[i] ? 'Verslagen, wil revanche' : 'Vecht met je lastigste woorden'}</i></span>${n < BAAS_VANAF ? ico('slot') : ''}</button>`);
}
function baas(i) {
  const L = WIJKEN[i].ids.map((q) => ALLE[q]).filter(stand).sort((a, b) => stand(b).f - stand(a).f || stand(a).b - stand(b).b || Math.random() - 0.5).slice(0, 12);
  sessie({ baas: i, max: 12, terug: 'stad', items: schud(L).map((x, n) => ({ s: n % 3 === 2 ? 'gat' : 'typ', x, srs: 'toets' })), klaar: (z) => { const eerst = !S.baas[i]; S.baas[i] = vandaag(); z.munten = eerst ? 100 : 15; S.pes += z.munten; z.kreetEind = '¡Ganaste!'; z.eindtekst = `${BAZEN[i][0]} druipt af.`; return true; } });
}

/* ---------- Spelletjes ---------- */
function spelwoorden(n) { const g = schud(gezien()); return g.length >= n ? g : null; }
function regen() {
  const L = spelwoorden(8); if (!L) return meld('Leer eerst acht woorden. Dan gaat het regenen.');
  let punten = 0, tijd = 60, levend = null, vorig = performance.now(), af = false, raf; tabs.hidden = true; document.body.className = 'les spel';
  app.innerHTML = `<header class="leskop"><button class="rond" data-a="tab" data-v="stad" aria-label="Stoppen">${ico('x')}</button><b class="tijd">60</b><b class="punten">0</b></header><section class="regen"><div class="lucht"></div><div class="keuzes"></div></section>`;
  const lucht = $('.lucht'), keus = $('.regen .keuzes'); let n = 0;
  const nieuw = () => { const x = L[n++ % L.length], op = schud([x, ...opties(x, 'nl', 2)]); lucht.innerHTML = `<span class="druppel" style="--ac:${GEVEL[x.w][1]};left:${8 + Math.random() * 30}%" lang="es">${esc(x.es)}</span>`; levend = { x, y: 0, el: lucht.firstChild }; keus.innerHTML = op.map((y) => `<button data-r="${y === x ? 1 : 0}">${esc(enkel(y.nl))}</button>`).join(''); };
  keus.onclick = (e) => { const b = e.target.closest('button'); if (!b || !levend || af) return; if (b.dataset.r === '1') { punten++; $('.punten').textContent = punten; Geluid.sfx('goed'); nieuw(); } else { b.disabled = true; levend.y += 0.22; Geluid.sfx('fout'); } };
  const stap = (t) => { if (af) return; const dt = Math.min(0.1, (t - vorig) / 1000); vorig = t; tijd -= dt; $('.tijd').textContent = Math.max(0, Math.ceil(tijd)); levend.y += dt / Math.max(2.6, 7 - punten * 0.16); levend.el.style.transform = `translateY(${Math.min(1, levend.y) * (lucht.clientHeight - 54)}px)`;
    if (levend.y >= 1) { const x = levend.x; meld(`<b lang="es">${esc(x.es)}</b> is ${esc(enkel(x.nl))}`); nieuw(); } if (tijd <= 0) return stop(); raf = requestAnimationFrame(stap); };
  const stop = () => { af = true; cancelAnimationFrame(raf); opruimen = null; const rec = punten > S.rec.regen; S.rec.regen = Math.max(punten, S.rec.regen); Z = { goed: 0, fout: 0, terug: 'stad', munten: Math.ceil(punten / 2), eindtekst: `${punten} woorden gevangen. ${rec ? 'Een nieuw record.' : `Je record is ${S.rec.regen}.`}` }; S.pes += Z.munten; einde(); };
  opruimen = () => { af = true; cancelAnimationFrame(raf); }; nieuw(); raf = requestAnimationFrame(stap);
}
function paren() {
  const L = spelwoorden(15); if (!L) return meld('Leer eerst vijftien woorden, dan heb je iets om te paren.');
  let ronde = 0, sel = null, over = 0, mis = 0; const t0 = Date.now(); tabs.hidden = true; document.body.className = 'les spel';
  const uniek = []; for (const x of L) if (!uniek.some((y) => enkel(y.nl) === enkel(x.nl))) uniek.push(x);
  const bouw = () => { const g = uniek.slice(ronde * 5, ronde * 5 + 5); over = g.length; sel = null; app.innerHTML = `<header class="leskop"><button class="rond" data-a="tab" data-v="stad" aria-label="Stoppen">${ico('x')}</button><b>Ronde ${ronde + 1} van 3</b><span></span></header><section class="paren"><div>${schud(g).map((x) => `<button data-p="${x.i}" data-k="es" lang="es">${esc(x.es)}</button>`).join('')}</div><div>${schud(g).map((x) => `<button data-p="${x.i}" data-k="nl">${esc(enkel(x.nl))}</button>`).join('')}</div></section>`;
    $('.paren').onclick = (e) => { const b = e.target.closest('button'); if (!b || b.disabled) return; if (!sel || sel.dataset.k === b.dataset.k) { if (sel) sel.classList.remove('sel'); sel = b; b.classList.add('sel'); if (b.dataset.k === 'es' && luisterKan() && Geluid.kanPraten()) Geluid.zeg(ALLE[b.dataset.p].es); return; }
      if (sel.dataset.p === b.dataset.p) { [sel, b].forEach((q) => { q.disabled = true; q.classList.remove('sel'); q.classList.add('raak'); }); Geluid.sfx('goed'); sel = null; if (!--over) { ronde++; setTimeout(() => { if (scherm !== 'stad' || !$('.paren')) return; if (ronde < 3 && uniek.length >= ronde * 5 + 5) bouw(); else stop(); }, 350); } }
      else { mis++; const s = sel; [s, b].forEach((q) => { q.classList.remove('sel'); q.classList.add('mis'); setTimeout(() => q.classList.remove('mis'), 350); }); Geluid.sfx('fout'); sel = null; } }; };
  const stop = () => { const sec = Math.round((Date.now() - t0) / 1000) + mis * 2, rec = !S.rec.paren || sec < S.rec.paren; if (rec) S.rec.paren = sec; Z = { goed: 0, fout: 0, terug: 'stad', munten: 8, eindtekst: `${sec} seconden${mis ? `, met ${mis} keer mis (elk 2 seconden straf)` : ''}. ${rec ? 'Een nieuw record.' : `Je record is ${S.rec.paren}.`}` }; S.pes += 8; einde(); };
  bouw();
}

/* ---------- Overhoren en radio ---------- */
let O = { wat: 'gezien', hoe: 'typ', n: 15 };
function overhoorVel() {
  const L = bron(O.wat);
  const rij = (k, op) => `<div class="chips">${op.map(([v, t]) => `<button data-a="okies" data-k="${k}" data-v="${v}" aria-pressed="${String(O[k]) === String(v)}">${t}</button>`).join('')}</div>`;
  vel(`<h2>Overhoor mij</h2><h3>Welke woorden?</h3>${rij('wat', [['gezien', 'Alles geleerd'], ['vandaag', 'Van vandaag'], ['lastig', 'Lastig'], ['week', 'Deze week']])}<h3>Hoe?</h3>${rij('hoe', [['typ', 'Nederlands naar Spaans'], ['kies', 'Spaans naar Nederlands'], ...(luisterKan() ? [['dictee', 'Luisteren']] : []), ['gat', 'In een zin'], ['mix', 'Door elkaar']])}<h3>Hoeveel?</h3>${rij('n', [[10, '10'], [15, '15'], [30, '30']])}
    ${L.length ? `<button class="knop vol" data-a="overhoor">Begin met ${Math.min(O.n, L.length)}</button>` : '<p class="leeg">Hier zitten nog geen woorden in. Kies een andere groep of begin bij Vandaag.</p>'}`);
}
const bron = (w) => ({ gezien, lastig, vandaag: () => gezien().filter((x) => stand(x).n === vandaag()), week: () => gezien().filter((x) => stand(x).n > vandaag() - 7) }[w]());
function overhoor() { const v = ['typ', 'kies', 'gat', ...(luisterKan() ? ['dictee'] : [])], k = (x, s) => (s === 'dictee' && !luisterKan(x) ? 'gat' : s); sessie({ terug: 'woorden', items: schud(bron(O.wat)).slice(0, O.n).map((x, i) => ({ s: k(x, O.hoe === 'mix' ? v[i % v.length] : O.hoe), x, srs: 'vrij' })) }); }
function radio() {
  let L = [...teDoen(), ...schud(gezien())]; L = [...new Set(L)].slice(0, 40); if (!L.length) L = volgende(20).map((i) => OPID[i]); if (!Geluid.kanPraten()) L = L.filter(opname); if (!L.length) return meld('Van deze woorden is geen opname. Leer er eerst een paar bij.');
  let i = 0, speelt = true, t, ronde = 0; tabs.hidden = true; document.body.className = 'les radio';
  const wacht = (ms, r, f) => { clearTimeout(t); t = setTimeout(() => { if (r === ronde && speelt) f(); }, ms); };
  const speel = () => { const x = L[i % L.length], r = ++ronde; clearTimeout(t);
    app.innerHTML = `<header class="leskop"><button class="rond" data-a="tab" data-v="woorden" aria-label="Stoppen">${ico('x')}</button><b>Radio ¡Vale!</b><span></span></header><section class="rad"><div class="antenne"><i></i><i></i><i></i>${dier(S.dier, 'slaap', ['koptelefoon'])}</div>${x.es.length < 18 ? neon(x.es.replace(' + ', ' '), { kleur: GEVEL[x.w][1], klas: 'middel' }) : ''}<p class="groot-es" lang="es">${esc(x.es)}</p><p class="rz ${opname(x) ? '' : 'later'}" lang="es">${zinHtml(x)}</p><p class="groot-nl later">${esc(x.nl)}</p><div class="rij"><button class="rond xl" data-r="pauze" aria-label="${speelt ? 'Pauze' : 'Speel'}">${ico(speelt ? 'pauze' : 'speel')}</button><button class="rond xl" data-r="volgende" aria-label="Volgende">${ico('volgende')}</button></div><p class="uitleg">Je hoort het Spaans. Zeg in de stilte wat het betekent.</p></section>`;
    if (!speelt) return;
    Geluid.zeg(klank(x), { klaar: () => wacht(2600, r, () => { $$('.later').forEach((e) => e.classList.remove('later')); Geluid.zeg(enkel(x.nl), { taal: 'nl-NL', klaar: () => wacht(500, r, () => Geluid.zeg(zinKaal(x), { klaar: () => wacht(1800, r, () => { i++; speel(); }) })) }); }) }); };
  app.onclick = (e) => { const b = e.target.closest('[data-r]'); if (!b || !$('.rad')) return; if (b.dataset.r === 'pauze') { speelt = !speelt; if (!speelt) Geluid.zwijg(); } else i++; speel(); };
  opruimen = () => { speelt = false; ronde++; clearTimeout(t); app.onclick = null; Geluid.zwijg(); }; speel();
}

/* ---------- Vel, melding, woordkaart ---------- */
let terugFocus;
function vel(h) { const open = $('.vel'); if (!open) terugFocus = document.activeElement; laag.innerHTML = `<div class="doek" data-a="dicht"></div><div class="vel" role="dialog" aria-modal="true" tabindex="-1"><button class="rond dichtk" data-a="dicht" aria-label="Sluiten">${ico('x')}</button>${h}</div>`; document.body.classList.add('vast'); $('.vel').focus({ preventScroll: true }); }
function dicht() { laag.innerHTML = ''; document.body.classList.remove('vast'); if (terugFocus && terugFocus.isConnected) terugFocus.focus({ preventScroll: true }); }
let mt; function meld(h) { const m = $('#meld'); m.innerHTML = h; m.classList.add('aan'); clearTimeout(mt); mt = setTimeout(() => m.classList.remove('aan'), 3400); }
function woordVel(x) {
  const w = stand(x), t = vandaag();
  vel(`${x.es.length < 22 ? neon(x.es.replace(' + ', ' '), { kleur: GEVEL[x.w][1], klas: 'middel' }) : ''}<p class="groot-es" lang="es">${esc(x.es)}</p>${x.ook.length ? `<p class="uitleg">Ook goed: ${esc(x.ook.join(', '))}</p>` : ''}<p class="groot-nl">${esc(x.nl)}</p><div class="voorb"><p lang="es">${zinHtml(x)}</p><p>${esc(x.vert)}</p></div>${hoor(klank(x))}${x.noot ? `<p class="noot">${esc(x.noot)}</p>` : ''}
    <p class="uitleg">${w ? `${LICHT[w.b]}. ${w.g} keer goed, ${w.f} keer fout. Komt terug ${w.d <= t ? 'vandaag' : w.d === t + 1 ? 'morgen' : `over ${w.d - t} dagen`}.` : `Nog niet geleerd. Staat in ${WIJKEN[x.w].naam}.`}</p><div class="rij">${w ? `<button class="knop rand" data-a="vaker" data-v="${x.i}">Morgen weer oefenen</button>` : ''}<button class="knop rand" data-a="alkend" data-v="${x.i}">Deze ken ik al</button></div>`);
}

/* ---------- Bediening ---------- */
const DOE = {
  start: () => { laag.innerHTML = ''; Geluid.sfx('goed'); },
  metletters: () => { const it = Z.items[Z.i]; if (Z.vast) return; it.s = 'letters'; oef(); Z.hulp = 1; },
  tab: (v) => { if (opruimen) { opruimen(); opruimen = null; } Geluid.zwijg(); ga(v); },
  muziek: (v, b) => { S.inst.muziek = !Geluid.speelt; /* kijken naar wat er klinkt, niet naar de instelling */ bewaar(); Geluid.muziek(S.inst.muziek ? S.inst.spoor : null); $$('[data-a=muziek]').forEach((k) => k.setAttribute('aria-pressed', S.inst.muziek)); },
  zeg: (v, b) => { if (!Geluid.heeft(b.dataset.t) && !Geluid.kanPraten()) meld('Dit toestel heeft geen Spaanse stem uit Spanje. Het kan anders klinken.'); Geluid.zeg(b.dataset.t, { traag: !!b.dataset.traag }); },
  deel, extra: () => { const d = plan(), n = volgende(5, d.nieuw); if (!n.length) return meld('Je hebt alle woorden al geleerd.'); d.nieuw = n; d.klaar.nieuw = d.klaar.toets = false; bewaar(); deel('nieuw'); },
  wijk: (v) => wijkVel(+v), spring: (v) => { S.wijk = +v; const d = plan(); if (!d.klaar.nieuw) d.nieuw = volgende(d.nieuw.length || S.perDag); if (!d.klaar.scene) d.scene = kiesScene(d.t); d.opfris = opfris(); bewaar(); dicht(); teken(); meld(`Nieuwe woorden komen nu uit ${WIJKEN[S.wijk].naam}`); },
  scene: (v, b) => { const d = plan(), sc = { s: b.dataset.s, id: v }; speelScene(sc, (z) => { if (d.scene.id === v && !d.klaar.scene) klaarMet('scene', z); z.terug = 'stad'; return true; }); },
  baas: (v) => baas(+v), regen, paren, overhoorkeuze: overhoorVel, okies: (v, b) => { O[b.dataset.k] = b.dataset.k === 'n' ? +v : v; overhoorVel(); }, overhoor, radio,
  filter: (v) => { filter = v; toonN = 40; $('#lijst').innerHTML = lijst(); $$('.wkop .chips button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === v)); }, meer: () => { toonN += 80; $('#lijst').innerHTML = lijst(); },
  woord: (v) => woordVel(ALLE[v]), dicht, vaker: (v) => { const w = stand(ALLE[v]); w.b = Math.min(w.b, 1); w.d = vandaag() + 1; bewaar(); dicht(); meld('Morgen zie je hem weer.'); },
  alkend: (v) => { const x = ALLE[v], t = vandaag(); S.w[x.id] = { f: 0, g: 0, n: t, ...stand(x), b: 4, d: t + 16 }; bewaar(); dicht(); teken(); meld('Over zestien dagen controleer ik het even.'); },
  /* tijdens een les */
  stop: () => { if (Z.examen) return vel('<h2>Examen stoppen?</h2><p>Je antwoorden tellen dan niet mee. Je kunt het examen altijd opnieuw doen.</p><button class="knop vol" data-a="dicht">Doorgaan</button><button class="knop rand" data-a="stopecht">Stoppen</button>'); if (Z.test) { Z = null; S.klaar = false; return teken(); } if (Z.goed + Z.fout < 1 && !Z.na) return DOE.stopecht(); vel(`<h2>Stoppen?</h2><p>${Z.nieuwstop || 'Wat je al goed had, is bewaard. Dit onderdeel begint straks opnieuw.'}</p><button class="knop vol" data-a="dicht">Doorgaan</button><button class="knop rand" data-a="stopecht">Stoppen</button>`); },
  stopecht: () => { const t = Z.terug || scherm; if (Z.na) { const it = Z.items[Z.i]; if (it.srs && !it.her && it.x) beoordeel(it.x, Z.na.goed, Z.hulp, it.srs); tel(Z.na.goed); } bewaar(); dicht(); Geluid.zwijg(); ga(t === 'les' ? 'vandaag' : t); },
  kaartklaar: () => { Z.i++; scrollTo(0, 0); oef(); }, verder: () => { const it = Z.items[Z.i]; if (['truco', 'plek', 'slot'].includes(it.s) || Z.na) afronden(); },
  kenal: () => { const x = Z.items[Z.i].x; Z.items = Z.items.filter((q, n) => n <= Z.i || q.x !== x); Z.items.splice(Z.i + 1, 0, { s: 'typ', x, srs: 'opfris' }); Z.i++; oef(); },
  kies: (v, b) => { const it = Z.items[Z.i], k = it.op[v]; if (Z.vast) return; const goed = it.o ? k === it.o[1] : it.st ? k === it.st.k[0] : k === it.x; b.classList.add(goed ? 'raak' : 'mis'); if (!goed) $$('.keuzes button').forEach((q, i) => { const y = it.op[i]; if (it.o ? y === it.o[1] : it.st ? y === it.st.k[0] : y === it.x) q.classList.add('raak'); }); uitkomst(goed, it.st && !goed ? { t: k[2].replace(/\.$/, '') } : !goed && it.x && !it.test ? { t: `Jij koos de betekenis van ${k.es}` } : {}); },
  meerkies: (v, b) => { if (!Z.vast) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); },
  meerklaar: () => { const it = Z.items[Z.i]; if (Z.vast) return; const k = $$('.meer button'); if (!k.some((b) => b.getAttribute('aria-pressed') === 'true')) return meld('Kies minstens één woord.'); let goed = true; k.forEach((b, i) => { const j = it.mgoed.includes(it.mop[i]), a = b.getAttribute('aria-pressed') === 'true'; if (j !== a) goed = false; if (j) b.classList.add('raak'); else if (a) b.classList.add('mis'); }); uitkomst(goed); },
  weetniet: () => uitkomst(false),
  teken: (v) => { const i = $('#inv'), a = i.selectionStart ?? i.value.length; i.value = i.value.slice(0, a) + v + i.value.slice(i.selectionEnd ?? a); i.focus(); i.setSelectionRange(a + 1, a + 1); },
  hint: () => { const it = Z.items[Z.i], d = doelen(it)[0], i = $('#inv'); Z.hulp = (Z.hulp || 0) + 1; const n = Math.min(d.length, Z.hulp * 2 + (d.match(/^(el|la|los|las) /) || [''])[0].length); i.value = d.slice(0, n); i.focus(); $('.bijna').textContent = 'Met een hint telt het woord nog niet als onthouden.'; },
  nietluister: () => { const it = Z.items[Z.i]; it.s = 'typ'; oef(); },
  letter: (v, b) => { const it = Z.items[Z.i]; if (Z.vast) return; it.leg.push(+v); b.disabled = true; legUit(it); if (it.leg.length === legDoel(it).length) { const g = it.leg.map((q) => it.let[q].toLowerCase()).join(' ') === legDoel(it).join(' ').toLowerCase(); uitkomst(g); } },
  letterweg: () => { const it = Z.items[Z.i]; if (Z.vast || !it.leg.length) return; const q = it.leg.pop(); $$('.letters button')[q].disabled = false; legUit(it); },
  tochgoed: () => { Z.na.goed = true; afronden(); }, vertaal: (v, b) => { b.outerHTML = `<p class="vert">${esc(b.dataset.t)}</p>`; },
  neemop: (v, b) => { const s = $('span', b); if (b.dataset.bezig) return; b.dataset.bezig = 1; Geluid.zwijg(); Geluid.neemOp(1800 + b.dataset.t.length * 60, (t, st) => { s.textContent = t || 'Zeg het na en hoor jezelf'; b.classList.toggle('op', st === 'op'); if (!st || st === 'klaar') delete b.dataset.bezig; if (st === 'klaar' && b.isConnected) Geluid.zeg(b.dataset.t); }); },
  /* welkom */
  wstap: (v) => { if ($('#wnaam')) S.naam = $('#wnaam').value.trim(); W.stap = +v; welkom(); if (S.inst.muziek && !Geluid.spoor) Geluid.muziek(S.inst.spoor); scrollTo(0, 0); },
  kiesdier: (v) => { if ($('#wnaam')) S.naam = $('#wnaam').value.trim(); S.dier = v; bewaar(); dicht(); teken(); }, kiesniv: (v) => { W.niveau = +v; welkom(); }, kiesaantal: (v) => { S.perDag = +v; welkom(); }, begin: () => begin(W.niveau), beginwijk: (v) => begin(+v), niveautest,
  /* ik */
  offline: async (v, b) => { if (b.dataset.bezig) return; b.dataset.bezig = 1; let mis = 0; for (let i = 0; i < WIJKEN.length; i++) { b.textContent = `Pakket ${i + 1} van ${WIJKEN.length}`; try { await Geluid.pakket(i); } catch { mis++; } } delete b.dataset.bezig; b.textContent = mis ? 'Nog eens proberen' : 'Alle opnames staan op dit toestel'; if (mis) meld('Niet alles is gelukt. Kijk of je internet hebt.'); },
  deelapp: async () => { const url = new URL('./', location.href).href; if (navigator.share) { try { await navigator.share({ title: '¡Vale!', text: 'Leer Spaans zoals ze het in Spanje praten', url }); return; } catch (e) { if (e.name === 'AbortError') return; } } try { await navigator.clipboard.writeText(url); meld('Link gekopieerd.'); } catch { meld(esc(url)); } },
  wissel: () => vel(`<h2>Met wie ga je op stap?</h2><div class="keuzedier">${Object.entries(DIEREN).map(([k, d]) => `<button data-a="kiesdier" data-v="${k}" aria-pressed="${S.dier === k}" style="--k:${d.kleur}">${dier(k, 'oke')}<b>${d.naam}</b><span>${d.soort}</span></button>`).join('')}</div>`),
  spul: (v) => { const s = SPULLEN[v]; if (!S.bezit.includes(v)) { if (S.pes < s.p) return meld(`Nog ${s.p - S.pes} ptas sparen`); S.pes -= s.p; S.bezit.push(v); } if (S.aan.includes(v)) S.aan = S.aan.filter((a) => a !== v); else S.aan = [...S.aan.filter((a) => SPULLEN[a].plek !== s.plek), v]; bewaar(); const y = scrollY; teken(); scrollTo(0, y); meld(S.aan.includes(v) ? 'Staat je goed.' : 'Uitgetrokken.'); },
  kopie: async () => { S.kopie = vandaag(); bewaar(); const naam = `vale-kopie-${new Date().toISOString().slice(0, 10)}.json`, f = new File([JSON.stringify(S)], naam, { type: 'application/json' }); if (matchMedia('(pointer:coarse)').matches && navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f] }); return; } catch (e) { if (e.name === 'AbortError') return; } } const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = naam; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); meld('Kopie gemaakt. Bewaar het bestand goed.'); },
  terugzet: () => $('#bestand').click(), wis: () => vel('<h2>Alles wissen?</h2><p>Al je woorden, je reeks en je kleren verdwijnen. Dit kun je niet terugdraaien.</p><button class="knop vol" data-a="dicht">Nee, bewaren</button><button class="knop rand" data-a="wisecht">Ja, alles wissen</button>'),
  wisecht: () => { S = structuredClone(LEEG); bewaar(); dicht(); W = { stap: 0, niveau: 2 }; Geluid.muziek(null); teken(); }
};
const legDoel = (it) => (it.s === 'letters' ? [...norm(it.x.es).replace(/ /g, '')] : it.doel);
function legUit(it) { const l = it.leg.map((q) => it.let[q]); if (it.s === 'letters') $$('.leg b').forEach((b, i) => { b.textContent = l[i] || ''; b.classList.toggle('aan', !!l[i]); }); else $('.leg').innerHTML = l.map((w) => `<b class="aan">${esc(w.toLowerCase())}</b>`).join(' '); }
document.addEventListener('click', (e) => { const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; if (S.klaar && S.inst.muziek && !Geluid.spoor && b.dataset.a !== 'muziek') Geluid.muziek(S.inst.spoor); else if (S.inst.sfx || S.inst.muziek) Geluid.wek(); DOE[b.dataset.a](b.dataset.v, b); });
document.addEventListener('submit', (e) => {
  e.preventDefault(); if (!Z || Z.vast) return; const it = Z.items[Z.i], inp = $('#inv'), r = kijkNa(inp.value, doelen(it));
  if (r.r === 'leeg') { if (Z.leegTik === Z.i) return uitkomst(false, { leeg: true }); Z.leegTik = Z.i; $('.bijna').textContent = 'Typ iets, of tik nog eens op Kijk na als je het niet weet.'; return; }
  if (r.r === 'bijna' && !Z.poging) { Z.poging = 1; $('.bijna').textContent = r.t + '. Probeer het nog eens.'; Geluid.sfx('tik'); inp.focus(); return; }
  inp.blur(); uitkomst(r.r === 'goed', { getypt: true, t: r.t });
});
document.addEventListener('input', (e) => { if (e.target.id === 'zoek') { zoek = e.target.value; toonN = 40; $('#lijst').innerHTML = lijst(); } if (e.target.dataset.i === 'vol') { S.inst.vol = +e.target.value; Geluid.zet(); bewaar(); } });
document.addEventListener('change', async (e) => {
  const k = e.target.dataset.i, v = e.target;
  if (k) { if (k === 'naam') S.naam = v.value.trim(); else if (k === 'perDag') { S.perDag = +v.value; const d = plan(); if (!d.klaar.nieuw && !d.nieuw.some((i) => S.w[i])) d.nieuw = volgende(S.perDag); } else S.inst[k] = v.type === 'checkbox' ? v.checked : k === 'vol' || k === 'tempo' ? +v.value : v.value; bewaar(); if (k === 'spoor' && S.inst.muziek) Geluid.muziek(S.inst.spoor); }
  if (v.id === 'bestand' && v.files[0]) { try { const o = JSON.parse(await v.files[0].text()); if (o.v !== 1 || typeof o.w !== 'object' || !DIEREN[o.dier]) throw 0; localStorage.setItem(SLEUTEL, JSON.stringify(o)); S = lees(); teken(); meld('Je voortgang staat er weer.'); } catch { meld('Dit is geen kopie van ¡Vale!. Er is niets veranderd.'); } v.value = ''; }
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && $('.vel')) dicht(); if (Z && !Z.vast && /^[1-4]$/.test(e.key) && !e.target.matches('input')) { const b = $$('.keuzes button')[e.key - 1]; if (b) b.click(); } });
/* Nieuwe dag terwijl de app openstond */
document.addEventListener('visibilitychange', () => { if (!document.hidden && !Z && S.klaar && scherm === 'vandaag' && S.dag && S.dag.t !== vandaag()) { zinVanDeDag = null; teken(); } });
/* Muziek vanaf het openen. Een geïnstalleerde app mag meestal meteen geluid maken. Mag het niet, dan is de startknop de eerste tik. */
if (!S.mz) { S.mz = 1; S.inst.muziek = true; bewaar(); }
document.addEventListener('pointerup', () => { if (S.inst.muziek && Geluid.spoor && !Geluid.speelt) Geluid.wek(); }, true);
addEventListener('pageshow', () => { if (Geluid.spoor && !Geluid.speelt) Geluid.wek(); });
function opening() {
  if (!S.klaar || !S.inst.muziek) return;
  laag.innerHTML = `<div class="opening" role="dialog" aria-label="Start">${neon('¡Vale!', { kleur: K.roze, klas: 'groot flikker' })}${dier(S.dier, 'blij', S.aan, 'dans')}<p>${S.naam ? `¡Hola, ${esc(S.naam)}!` : '¡Hola!'} Klaar voor je rondje?</p><button class="knop vol" data-a="start">¡Vamos!</button></div>`;
  Geluid.muziek(S.inst.spoor); let n = 0;
  const kijk = setInterval(() => { const o = $('.opening'); if (!o) return clearInterval(kijk); if (Geluid.speelt) { clearInterval(kijk); setTimeout(() => { if (o.isConnected) laag.innerHTML = ''; }, 900); } else if (++n === 6) { clearInterval(kijk); o.classList.add('klaar'); } }, 100);
}
teken(); opening();
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
window.VALE = { get S() { return S; }, set S(v) { S = v; }, get Z() { return Z; }, ALLE, WIJKEN, kijkNa, beoordeel, plan, teDoen, volgende, DOE, zetDag: (d) => { NU = d; }, teken, OEF, opties, PAUZE, doelen, legDoel, klank, opname };
