/* Proefexamen: vier onderdelen van zes vragen, zonder hulp tussendoor. Uitleg komt aan het eind. */
const EXDELEN = ['Luisteren', 'Reageren', 'Grammatica', 'Woorden'], EXKLEUR = ['var(--cyaan)', 'var(--roze)', 'var(--oranje)', 'var(--limoen)'], EXGRENS = 60;
Object.assign(DOE, {
  examenkeuze: () => vel(`<h2>Proefexamen</h2><p>24 vragen, ongeveer tien minuten. Onderweg zie je niet wat goed of fout is. Aan het eind krijg je per onderdeel je score, met uitleg bij je fouten.</p>${['A1', 'A2', 'B1'].map((n) => { const u = (S.ex || {})[n]; return `<button class="regel" data-a="examen" data-v="${n}"><span><b>Niveau ${n}</b><i>${u ? `Beste score ${u.best}%${u.best >= EXGRENS ? ', gehaald' : ''}` : 'Nog niet gedaan'}</i></span>${u && u.best >= EXGRENS ? ico('vink') : ''}</button>`; }).join('')}<p class="uitleg">Gehaald bij ${EXGRENS}%. Dit is oefenen in de stijl van een taalexamen, geen officieel DELE-examen.</p>`),
  examen: (niv) => {
    const w = WIJKEN.map((q, i) => (q.niveau === niv ? i : -1)), hier = ALLE.filter((x) => w.includes(x.w)), zes = (l) => schud(l).slice(0, 6), test = (d) => (o) => ({ ...o, test: true, d, deel: `Deel ${d + 1} van 4: ${EXDELEN[d]}` });
    const L = schud(hier.filter((x) => opname(x) && zinKaal(x).split(' ').length >= 3)), M = L.filter((x) => norm(zinKaal(x)).split(' ').filter((q) => q.length > 3).length >= 2).slice(0, 2), W = schud(hier.filter((x) => !L.slice(0, 8).includes(x)));
    sessie({ examen: niv, terug: 'woorden', items: [
      ...[...L.filter((x) => !M.includes(x)).slice(0, 4).map((x) => ({ s: 'zin', x })), ...M.map((x) => ({ s: 'meer', x }))].map(test(0)),
      ...zes(GESPREKKEN.filter((g) => w.includes(g.w)).flatMap((g) => g.s.filter((s) => s.k).map((st) => ({ s: 'gesprek', g, st })))).map(test(1)),
      ...zes(TRUCOS.filter((g) => w.includes(g.w)).flatMap((g) => g.o.map((o) => ({ s: 'vul', o })))).map(test(2)),
      ...[...W.slice(0, 3).map((x) => ({ s: 'kies', x })), ...W.slice(3, 6).map((x) => ({ s: 'gat', x }))].map(test(3))
    ], klaar: exUitslag });
  }
});
function exUitslag(z) {
  const per = EXDELEN.map((_, d) => z.items.filter((it) => it.d === d)), pct = Math.round(z.goed / z.items.length * 100), haalt = pct >= EXGRENS, oud = (S.ex || (S.ex = {}))[z.examen], eerst = haalt && !(oud && oud.best >= EXGRENS), mis = z.items.filter((it) => !it.uit), zwak = per.map((l, d) => [l.filter((it) => it.uit).length / l.length, d]).sort((a, b) => a[0] - b[0])[0];
  z.items.forEach((it) => tel(it.uit)); S.ex[z.examen] = { best: Math.max(pct, oud ? oud.best : 0), t: vandaag() }; if (eerst) S.pes += 150;
  mis.forEach((it) => { const q = it.x && stand(it.x); if (q) q.d = Math.min(q.d, vandaag() + 1); }); bewaar(); Z = null; document.body.className = 'les'; Geluid.sfx('klaar');
  const uitleg = (it) => (it.s === 'gesprek' ? [it.st.n[0], `Goed antwoord: ${it.st.k[0][0]}`] : it.o ? [it.o[0].replace('___', it.o[1]), it.o[4]] : it.s === 'kies' ? [it.x.es, it.x.nl] : it.s === 'gat' ? [zinKaal(it.x), `${zinDoel(it.x)}: ${it.x.nl}. ${it.x.vert}`] : [zinKaal(it.x), it.x.vert]);
  app.innerHTML = `<section class="exuit">${neon(haalt ? '¡Aprobado!' : '¡Casi!', { kleur: haalt ? K.limoen : K.oranje, tag: 'h1', klas: 'middel' })}<p class="cijfer">${pct}%</p><p>${haalt ? `Niveau ${z.examen} gehaald.` : `Voor niveau ${z.examen} heb je ${EXGRENS}% nodig.`} ${eerst ? 'Je krijgt 150 ptas.' : ''} ${mis.length ? `Oefen vooral ${EXDELEN[zwak[1]].toLowerCase()}.` : 'Alles goed.'}</p>
    ${per.map((l, d) => { const g = l.filter((it) => it.uit).length; return `<div class="exdeel"><span>${EXDELEN[d]}</span><span>${g} van ${l.length}</span><i style="--c:${EXKLEUR[d]};--p:${g / l.length * 100}%"></i></div>`; }).join('')}
    ${mis.length ? `<h2>Wat ging er mis?</h2><ul class="exfout">${mis.map((it) => { const [a, b] = uitleg(it); return `<li><b lang="es">${esc(a)} <button class="mini" data-a="zeg" data-t="${esc(a)}" aria-label="Luister">${ico('geluid')}</button></b><span>${esc(b)}</span></li>`; }).join('')}</ul>` : ''}
    <button class="knop vol" data-a="tab" data-v="woorden">Klaar</button></section>`; scrollTo(0, 0); return false;
}
