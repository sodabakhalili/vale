/* Alles wat getekend wordt: neonletters, personages, portretten, gebouwen. */
const K = { nacht: '#071A24', inkt: '#04121A', roze: '#FF3D8B', geel: '#FFE53B', limoen: '#B8FF3C', cyaan: '#2FF3E0', oranje: '#FF7A2F', wit: '#FFF8EC' };

/* ---------- Neonbuizen: eigen letters als lijnen ---------- */
const BUIS = {
  A: [60, 'M0 100V30A30 30 0 0 1 60 30V100M0 62H60'], B: [54, 'M0 0H28A24 24 0 0 1 28 48H0M28 48A26 26 0 0 1 28 100H0V0'],
  C: [56, 'M56 24A28 28 0 0 0 0 28V72A28 28 0 0 0 56 76'], D: [58, 'M0 0H26A32 32 0 0 1 58 32V68A32 32 0 0 1 26 100H0Z'],
  E: [48, 'M48 0H0V100H48M0 48H38'], F: [46, 'M46 0H0V100M0 48H36'], G: [58, 'M56 24A28 28 0 0 0 0 28V71A29 29 0 0 0 58 71V54H34'],
  H: [56, 'M0 0V100M56 0V100M0 48H56'], I: [0, 'M0 0V100'], J: [40, 'M40 0V80A20 20 0 0 1 0 80'], K: [54, 'M0 0V100M52 0L0 58M18 40L54 100'],
  L: [44, 'M0 0V100H44'], M: [70, 'M0 100V0L35 58L70 0V100'], N: [56, 'M0 100V0L56 100V0'], O: [60, 'M0 30A30 30 0 0 1 60 30V70A30 30 0 0 1 0 70Z'],
  P: [54, 'M0 100V0H27A27 27 0 0 1 27 56H0'], Q: [62, 'M0 30A30 30 0 0 1 60 30V70A30 30 0 0 1 0 70ZM38 76L64 106'], R: [55, 'M0 100V0H27A27 27 0 0 1 27 56H0M26 56L55 100'],
  S: [52, 'M51 20A25 22 0 0 0 26 0A25 24.5 0 0 0 26 49A25.5 25.5 0 0 1 26 100A26 22 0 0 1 0 80'], T: [56, 'M0 0H56M28 0V100'], U: [58, 'M0 0V71A29 29 0 0 0 58 71V0'],
  V: [60, 'M0 0L30 100L60 0'], W: [84, 'M0 0L21 100L42 30L63 100L84 0'], X: [56, 'M0 0L56 100M56 0L0 100'], Y: [56, 'M0 0L28 50L56 0M28 50V100'], Z: [52, 'M0 0H52L0 100H52'],
  0: [54, 'M0 27A27 27 0 0 1 54 27V73A27 27 0 0 1 0 73Z'], 1: [18, 'M0 20L18 0V100'], 2: [52, 'M0 27A26 26 0 0 1 52 27C52 50 14 74 0 100H52'],
  3: [54, 'M2 16A25 23 0 1 1 26 47A27 26.5 0 1 1 0 84'], 4: [54, 'M40 100V0L0 68H54'], 5: [54, 'M48 0H6L2 44A29 29 0 1 1 0 84'],
  6: [54, 'M42 2C14 20 0 44 0 72A27 27 0 1 0 27 45C12 45 0 58 0 72'], 7: [50, 'M0 0H50L16 100'], 8: [54, 'M27 47A22 23.5 0 1 1 27.1 47A27 26.5 0 1 1 27 47'], 9: [54, 'M12 98C40 80 54 56 54 28A27 27 0 1 0 27 55C42 55 54 42 54 28'],
  '¡': [0, 'M0 32V100M0 0V1'], '!': [0, 'M0 0V68M0 99V100'], '?': [48, 'M0 24A24 24 0 1 1 30 47Q24 50 24 70M24 99V100'], '¿': [48, 'M48 76A24 24 0 1 1 18 53Q24 50 24 30M24 0V1'],
  '.': [0, 'M0 99V100'], ',': [6, 'M6 96L0 112'], '-': [26, 'M0 54H26'], "'": [0, 'M0 0V16'], ':': [0, 'M0 36V37M0 86V87'], '/': [36, 'M36 0L0 100'], '×': [36, 'M0 40L36 76M36 40L0 76'], '%': [60, 'M56 0L4 100M4 14A10 10 0 1 0 24 14A10 10 0 1 0 4 14M36 86A10 10 0 1 0 56 86A10 10 0 1 0 36 86'], '+': [40, 'M0 54H40M20 34V74']
};
function letters(tekst) {
  let x = 0, d = '';
  for (const t of tekst.toUpperCase()) {
    const basis = t === 'Ñ' ? 'N' : t.normalize('NFD')[0], g = BUIS[basis];
    if (!g) { x += 34; continue; }
    d += verschuif(g[1], x);
    if (t === 'Ñ') d += `M${x + 10} -18q9 -12 18 -5t18 -5`;
    else if ('ÁÉÍÓÚ'.includes(t)) d += `M${x + g[0] / 2 - 5} -14l14 -16`;
    else if (t === 'Ü') d += `M${x + 18} -18v1M${x + 40} -18v1`;
    x += g[0] + 26;
  }
  return { d, w: x - 26 };
}
/* Schuif een pad op: alleen absolute M L H V A Q C Z. */
function verschuif(p, dx) {
  return p.replace(/([MLHVAQCZ])([^MLHVAQCZ]*)/g, (_, c, r) => {
    const n = (r.match(/-?\d+\.?\d*/g) || []).map(Number);
    if (c === 'Z' || c === 'V') return c + n.join(' ');
    if (c === 'H') return c + n.map((v) => v + dx).join(' ');
    if (c === 'A') return c + n.map((v, i) => (i % 7 === 5 ? v + dx : v)).join(' ');
    return c + n.map((v, i) => (i % 2 ? v : v + dx)).join(' ');
  });
}
/* Neontitel. o.kleur, o.vlak = zonder gloed (op gekleurde grond), o.klas */
function neon(tekst, o = {}) {
  const kleuren = [].concat(o.kleur || K.roze);
  const woorden = tekst.split(' ').map((w, i) => {
    const { d, w: b } = letters(w), k = kleuren[i % kleuren.length], v = `viewBox="-16 -38 ${b + 32} 162"`;
    return o.vlak
      ? `<svg ${v} aria-hidden="true"><path d="${d}" stroke="${k}" stroke-width="13"/></svg>`
      : `<svg ${v} aria-hidden="true"><path d="${d}" stroke="${k}" stroke-width="30" opacity=".13"/><path d="${d}" stroke="${k}" stroke-width="19" opacity=".2"/><path d="${d}" stroke="${k}" stroke-width="10"/><path d="${d}" stroke="#fff" stroke-width="3" opacity=".9"/></svg>`;
  }).join('');
  return `<${o.tag || 'span'} class="neon ${o.klas || ''}" role="${o.tag ? 'heading' : 'img'}" ${o.tag ? 'aria-level="1"' : ''} aria-label="${tekst}">${woorden}</${o.tag || 'span'}>`;
}

/* ---------- Iconen ---------- */
const ICO = {
  terug: 'M4 12a8 8 0 1 1 2.5 5.8M4 19v-5h5', praat: 'M4 5h16v11H10l-5 4v-4H4zM8 9h8M8 12h5', ster: 'M12 3l2.7 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17.2 6.400 20.300 7.600 14 3 9.600l6.300-.800z',
  geluid: 'M4 9v6h4l5 4V5L8 9zM16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12', mic: 'M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM6 11a6 6 0 0 0 12 0M12 17v4', x: 'M5 5l14 14M19 5L5 19',
  noot: 'M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0a3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0a3 3 0 0 1 6 0z', maan: 'M20 14A8.5 8.5 0 1 1 10 4a7 7 0 0 0 10 10z', stad: 'M3 21V10h6v11M9 21V4h7v17M16 21V12h5v9M12 8h1M12 12h1M12 16h1M2 21h20',
  boek: 'M4 5h7v15H4zM13 5h7v15h-7zM6.5 9H9M15.5 9H18', ik: 'M12 12a4 4 0 1 0 0-8a4 4 0 0 0 0 8zM4 21c0-5 4-7 8-7s8 2 8 7', vink: 'M4 13l5 5L20 6', pijl: 'M5 12h14M13 6l6 6-6 6', speel: 'M7 4l13 8-13 8z', pauze: 'M8 5v14M16 5v14', volgende: 'M5 5l9 7-9 7zM18 5v14', slot: 'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3', zoek: 'M11 18a7 7 0 1 0 0-14a7 7 0 0 0 0 14zM16 16l5 5', lamp: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 11V16h7v-2A6 6 0 0 0 12 3z'
};
const ico = (n) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICO[n]}"/></svg>`;

/* ---------- Personages ---------- */
const DIEREN = {
  flamingo: { naam: 'Lola', soort: 'Flamingo, heel dramatisch', kleur: K.roze, kop: [104, 34, 1], ogen: [112, 54, 0.72], nek: [70, 104, 0.8] },
  kat: { naam: 'Paco', soort: 'Kat, liever lui dan moe', kleur: K.cyaan, kop: [112, 64, 1.5], ogen: [112, 106, 1.25], nek: [112, 152, 1.3] },
  stier: { naam: 'Toño', soort: 'Stier, bang voor vlinders', kleur: K.oranje, kop: [120, 56, 1.4], ogen: [120, 98, 1.25], nek: [120, 168, 1.35] }
};
const SPULLEN = {
  zonnebril: { t: 'Zonnebril voor ’s nachts', p: 60, plek: 'ogen' }, bloem: { t: 'Feestbloem uit Sevilla', p: 150, plek: 'kop' }, das: { t: 'Das van je zwager', p: 250, plek: 'nek' },
  hoed: { t: 'Sombrero cordobés', p: 400, plek: 'kop' }, ketting: { t: 'Bling van de rommelmarkt', p: 600, plek: 'nek' }, koptelefoon: { t: 'Dj-koptelefoon', p: 900, plek: 'kop' },
  snorkel: { t: 'Snorkel (binnen gebruiken)', p: 1300, plek: 'ogen' }, fregona: { t: 'Dweil als pruik', p: 1800, plek: 'kop' }, kroon: { t: 'Kroon van de buurt', p: 2500, plek: 'kop' }
};
const oogpaar = (x1, x2, y, r, m, i = K.inkt) => m === 'slaap' ? `<path d="M${x1 - r} ${y}q${r} ${r} ${2 * r} 0M${x2 - r} ${y}q${r} ${r} ${2 * r} 0" class="lijn"/>`
  : m === 'blij' ? `<path d="M${x1 - r} ${y + 3}q${r} ${-r * 1.6} ${2 * r} 0M${x2 - r} ${y + 3}q${r} ${-r * 1.6} ${2 * r} 0" class="lijn"/>`
  : `<circle cx="${x1}" cy="${y}" r="${r}" fill="${K.wit}"/><circle cx="${x2}" cy="${y}" r="${r}" fill="${K.wit}"/><circle class="pupil" cx="${x1 + 1}" cy="${y + (m === 'sip' ? 3 : 0)}" r="${r * 0.48}" fill="${i}"/><circle class="pupil" cx="${x2 + 1}" cy="${y + (m === 'sip' ? 3 : 0)}" r="${r * 0.48}" fill="${i}"/>`;
const TEKEN = {
  flamingo: (m) => `<g class="wieg"><path d="M118 188V262h16" stroke="${K.oranje}" class="poot"/><path d="M146 184l22 34-38 12" stroke="${K.oranje}" class="poot"/>
    <path d="M176 134q44-20 50 6q-20 2-22 16q-14 4-34 2z" fill="${K.oranje}"/><path d="M62 146q8-44 70-44q62 0 62 44t-62 44q-62 0-70-44z" fill="${K.roze}"/>
    <path d="M84 150Q36 128 58 84Q70 58 100 58" fill="none" stroke="${K.roze}" stroke-width="22" stroke-linecap="round"/><circle cx="106" cy="56" r="23" fill="${K.roze}"/>
    <path d="M124 42q30 2 32 22q0 14-10 20q-2-16-24-14z" fill="${K.geel}"/><path d="M150 52q8 6 6 16q-2 12-10 16q0-12-6-14z" fill="${K.inkt}"/>
    <path d="M104 134q42-14 74 10q-14 30-44 28q-28-2-30-38z" fill="#C21560"/><path d="M116 140q30-6 50 8M118 152q22-2 38 8" stroke="${K.roze}" class="lijn"/>
    ${m === 'blij' ? `<path d="M98 56q8-12 16 0" class="lijn"/>` : m === 'slaap' ? `<path d="M98 54q8 8 16 0" class="lijn"/>` : `<circle cx="107" cy="54" r="8" fill="${K.wit}"/><circle class="pupil" cx="109" cy="${m === 'sip' ? 57 : 54}" r="4" fill="${K.inkt}"/><path d="M98 46l-6-6M103 44l-3-8M110 44l1-8" class="lijn dun"/>`}
    ${m === 'sip' ? `<path d="M100 68q-6 12 0 16q8-4 0-16z" fill="${K.cyaan}"/>` : ''}</g>`,
  kat: (m) => `<path d="M20 232q100 34 206 0l-10 28H30z" fill="${K.roze}"/><g class="wieg"><path d="M196 214q46 4 38-40q-4-18-16-10" fill="none" stroke="${K.cyaan}" stroke-width="16" stroke-linecap="round"/>
    <path d="M34 226q-4-84 84-84q92 0 92 84q-88 26-176 0z" fill="${K.cyaan}"/><path d="M150 152q14 10 12 30M172 162q14 12 10 32M190 178q8 12 4 28" stroke="#0A7F86" class="streep"/>
    <path d="M56 112L58 50L92 74Q112 68 132 74L166 50L168 112Q168 158 112 158Q56 158 56 112z" fill="${K.cyaan}"/><path d="M68 68v22l14-12zM156 68v22l-14-12z" fill="${K.roze}"/>
    <path d="M112 72v18M100 74v12M124 74v12" stroke="#0A7F86" class="streep"/>${oogpaar(90, 134, 106, 13, m)}
    ${m === 'oke' ? `<path d="M76 104q14-14 28 0zM120 104q14-14 28 0z" fill="${K.cyaan}"/><path d="M76 104h28M120 104h28" class="lijn dun"/>` : ''}
    <path d="M106 122h12l-6 8z" fill="${K.roze}"/><path d="${m === 'sip' ? 'M102 142q10-10 20 0' : 'M100 132q6 10 12 0q6 10 12 0'}" class="lijn"/><path d="M62 122l-28-4M62 130l-28 6M162 122l28-4M162 130l28 6" class="lijn dun"/>
    <path d="M70 226q-4-20 14-20t16 20M118 226q-2-20 16-20t16 20" fill="${K.cyaan}" stroke="#0A7F86" stroke-width="4"/></g>`,
  stier: (m) => `<g class="wieg"><path d="M66 206v50h26v-40M150 216v40h26v-50" fill="${K.oranje}"/><path d="M66 248h26v12H66zM150 248h26v12h-26z" fill="${K.inkt}"/><path d="M198 150q34 6 26 44" fill="none" stroke="${K.oranje}" stroke-width="9" stroke-linecap="round"/><path d="M216 190q18 4 10 24q-16-4-10-24z" fill="${K.geel}"/>
    <path d="M44 166q0-60 78-60t78 60q0 62-78 62t-78-62z" fill="${K.oranje}"/><path d="M150 128q34 4 38 34q-22 10-34-6q-10-14-4-28z" fill="${K.wit}"/>
    <path d="M72 72Q34 74 30 34Q52 54 84 52zM168 72Q206 74 210 34Q188 54 156 52z" fill="${K.geel}"/><path d="M70 82l-30 8q6 20 32 16zM170 82l30 8q-6 20-32 16z" fill="#C44A0C"/>
    <path d="M66 96q0-46 54-46t54 46v22q0 46-54 46t-54-46z" fill="${K.oranje}"/><path d="M104 54q16 24 32 0q-6 34-16 34t-16-34z" fill="#C44A0C"/>
    ${oogpaar(98, 142, 98, 15, m)}${m === 'oke' ? '<path d="M82 78l18-6M158 78l-18-6" class="lijn"/>' : ''}
    <path d="M78 138q0-22 42-22t42 22q0 28-42 28t-42-28z" fill="${K.roze}"/><ellipse cx="104" cy="134" rx="5" ry="7" fill="${K.inkt}"/><ellipse cx="136" cy="134" rx="5" ry="7" fill="${K.inkt}"/>
    <path d="${m === 'blij' ? 'M102 148q18 16 36 0' : 'M102 152q5-7 9 0t9 0t9 0t9 0'}" class="lijn"/>${m === 'sip' || m === 'oke' ? `<path d="M186 58q-8 14 0 18q9-5 0-18z" fill="${K.cyaan}"/>` : ''}</g>`
};
const SPUL = {
  zonnebril: '<path d="M-32-9h28v8a14 14 0 0 1-28 0zM4-9h28v8a14 14 0 0 1-28 0z" fill="#04121A"/><path d="M-34-9h68" stroke="#04121A" stroke-width="5"/><path d="M-26-4l8 0M10-4h8" stroke="#2FF3E0" stroke-width="3"/>',
  bloem: '<g transform="translate(-16 0)"><circle cx="0" cy="-10" r="9" fill="#FF3D8B"/><circle cx="9" cy="-3" r="9" fill="#FF3D8B"/><circle cx="6" cy="8" r="9" fill="#FF3D8B"/><circle cx="-6" cy="8" r="9" fill="#FF3D8B"/><circle cx="-9" cy="-3" r="9" fill="#FF3D8B"/><g fill="none" stroke="#04121A" stroke-width="2"><circle cx="0" cy="-10" r="9"/><circle cx="9" cy="-3" r="9"/><circle cx="6" cy="8" r="9"/><circle cx="-6" cy="8" r="9"/><circle cx="-9" cy="-3" r="9"/></g><circle r="7" fill="#FFE53B"/></g>',
  das: '<path d="M-9-6h18l-5 11H-4z" fill="#04121A"/><path d="M-4 5h8l9 42-13 12-13-12z" fill="#B8FF3C"/><path d="M-7 18l16 8M-9 32l20 10" stroke="#04121A" stroke-width="4"/>',
  hoed: '<path d="M-50 0h100v7h-100z" fill="#04121A"/><path d="M-24-28h48v28h-48z" fill="#04121A"/><path d="M-24-9h48v9h-48z" fill="#FF3D8B"/><path d="M-50 1h100" stroke="#FFF8EC" stroke-width="1.5"/>',
  ketting: '<path d="M-26-10q2 30 26 34q24-4 26-34" fill="none" stroke="#FFE53B" stroke-width="7" stroke-dasharray="1 9" stroke-linecap="round"/><circle cy="32" r="13" fill="#FFE53B"/><path d="M-5 27l5 11 5-11" fill="none" stroke="#04121A" stroke-width="3.5"/>',
  koptelefoon: '<path d="M-36 34V18a36 32 0 0 1 72 0v16" fill="none" stroke="#B8FF3C" stroke-width="8"/><rect x="-46" y="26" width="18" height="30" rx="8" fill="#04121A"/><rect x="28" y="26" width="18" height="30" rx="8" fill="#04121A"/>',
  snorkel: '<path d="M-34-15h68v18q-14 14-28 5l-6-5-6 5q-14 9-28-5z" fill="#2FF3E0" fill-opacity=".55" stroke="#04121A" stroke-width="5"/><path d="M42 26V-36" stroke="#FF7A2F" stroke-width="8" stroke-linecap="round"/>',
  fregona: '<path d="M0-64v44" stroke="#FFE53B" stroke-width="7"/><path d="M-10-22h20v10h-20z" fill="#FF3D8B"/><path d="M-6-12q-26 4-34 44M-2-12q-14 10-18 36M2-12q14 10 18 36M6-12q26 4 34 44M0-12v18" fill="none" stroke="#FFF8EC" stroke-width="8" stroke-linecap="round"/>',
  kroon: '<path d="M-30 6L-34-30L-15-12L0-36L15-12L34-30L30 6z" fill="#FFE53B"/><path d="M-30-1h60" stroke="#FF3D8B" stroke-width="5"/><circle cy="-36" r="5" fill="#2FF3E0"/>'
};
function dier(soort, stem = 'oke', aan = [], klas = '') {
  const D = DIEREN[soort], op = (plek) => aan.filter((a) => SPULLEN[a] && SPULLEN[a].plek === plek).map((a) => { const p = D[plek]; return `<g transform="translate(${p[0]} ${p[1]}) scale(${p[2]})">${SPUL[a]}</g>`; }).join('');
  return `<svg class="dier ${soort} ${stem} ${klas}" viewBox="0 -14 244 282" role="img" aria-label="${D.naam}">${TEKEN[soort](stem)}<g class="wieg">${op('nek')}${op('ogen')}${op('kop')}</g></svg>`;
}

/* ---------- Kubistische portretten ---------- */
const HAAR = {
  knot: '<circle cx="60" cy="12" r="13"/><path d="M26 56q-4-40 34-40t34 40q-12-24-34-24T26 56z"/>', kort: '<path d="M24 52Q22 14 62 14t34 40l-10-14-20 4-22-8-10 18z"/>', lang: '<path d="M22 104Q10 14 60 14t38 90H84V50L60 34 36 50v54z"/>',
  kaal: '<path d="M22 66q-4-14 4-22v26zM98 66q4-14-4-22v26z"/>', krul: '<circle cx="32" cy="38" r="15"/><circle cx="48" cy="22" r="15"/><circle cx="70" cy="20" r="15"/><circle cx="88" cy="36" r="15"/><circle cx="94" cy="56" r="11"/><circle cx="26" cy="56" r="11"/>', kuif: '<path d="M26 48Q24 6 84 12q18 6 6 14q8 8 4 24Q70 30 26 48z"/>'
};
const EXTRA = {
  oorbel: '<path d="M22 78v12M98 78v12" stroke="#FFE53B" stroke-width="4"/><circle cx="22" cy="95" r="6" fill="#FFE53B"/><circle cx="98" cy="95" r="6" fill="#FFE53B"/>', pet: '<path d="M22 42Q24 12 60 12t38 30z" fill="#FFE53B"/><path d="M60 42h54q-4-12-20-12z" fill="#FF7A2F"/>',
  snor: '<path d="M38 80q12-14 22-4q10-10 22 4q-12 6-22-2q-10 8-22 2z" fill="#04121A"/>', bril: '<g fill="none" stroke="#04121A" stroke-width="4"><circle cx="43" cy="56" r="13"/><circle cx="78" cy="54" r="13"/><path d="M56 55h9"/></g>',
  bloem: '<circle cx="90" cy="26" r="11" fill="#FF3D8B"/><circle cx="90" cy="26" r="4" fill="#FFE53B"/>', baard: '<path d="M28 72q4 40 32 40t32-40q-14 12-32 10T28 72z" fill="#04121A"/>', niets: ''
};
const KOPPEN = [[K.oranje, K.roze, K.geel, '#5B2A86', 'knot', 'oorbel'], [K.limoen, K.cyaan, K.wit, K.inkt, 'kort', 'pet'], [K.cyaan, K.geel, K.oranje, K.inkt, 'kort', 'snor'], [K.geel, K.cyaan, K.roze, '#C21560', 'lang', 'oorbel'], [K.roze, K.limoen, K.geel, K.oranje, 'krul', 'bloem'],
  [K.cyaan, K.roze, K.oranje, K.inkt, 'kuif', 'niets'], [K.oranje, K.wit, K.cyaan, '#0A7F86', 'kaal', 'bril'], [K.limoen, K.roze, K.wit, '#5B2A86', 'knot', 'bril'], [K.roze, K.geel, K.limoen, K.wit, 'kaal', 'snor'], [K.geel, K.oranje, K.cyaan, '#C21560', 'krul', 'niets'], [K.limoen, K.oranje, K.roze, K.inkt, 'kuif', 'baard'], [K.oranje, K.cyaan, K.limoen, K.roze, 'kort', 'niets']];
function kop(n) {
  const [bg, a, b, h, haar, ex] = KOPPEN[(n - 1) % KOPPEN.length];
  return `<svg class="kop" viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" fill="${bg}"/><path d="M8 120q10-30 40-30h26q30 0 38 30z" fill="${h}"/><path d="M48 84h26v18q-13 10-26 0z" fill="${b}"/>
  ${haar === 'lang' ? `<g fill="${h}">${HAAR.lang}</g>` : ''}<path d="M26 54q0-32 36-32L54 100Q26 92 26 54z" fill="${a}"/><path d="M62 22q34 0 34 32q0 36-42 46l4-26-14-4z" fill="${b}"/><path d="M61 24l-15 46h12" fill="none" stroke="#04121A" stroke-width="4" stroke-linejoin="round"/>
  ${haar === 'lang' ? '' : `<g fill="${h}">${HAAR[haar]}</g>`}<path d="M32 56q10-12 20 0q-10 9-20 0z" fill="#FFF8EC" stroke="#04121A" stroke-width="3"/><circle cx="42" cy="55" r="4" fill="#04121A"/><circle cx="78" cy="54" r="9" fill="#FFF8EC" stroke="#04121A" stroke-width="3"/><circle cx="80" cy="54" r="4" fill="#04121A"/>
  <path d="M46 86q14 8 26-4" fill="none" stroke="#04121A" stroke-width="5" stroke-linecap="round"/>${EXTRA[ex]}</svg>`;
}

/* ---------- Gebouwen: elk woord is een raam ---------- */
const GEVEL = [['#123B4A', K.geel], ['#4A1230', K.oranje], ['#1C4A2A', K.limoen], ['#163058', K.cyaan], ['#4E2412', K.geel], ['#40164A', K.roze], ['#0F4A3A', K.limoen], ['#4A3412', K.oranje], ['#1A2A5C', K.cyaan], ['#4A0F2A', K.roze]];
const DAK = [
  `<path d="M40 60h280M60 60V44h240v16" class="g"/><path d="M160 44q20-34 40 0" class="g"/><circle cx="180" cy="22" r="5" class="v"/>`,
  `<path d="M150 14h52l-7 46h-38zM202 24q20 0 16 18t-20 8" class="g"/><path d="M150 14q-6-14 10-12q12-10 22 0q22-4 20 12z" class="v"/>`,
  `<path d="M40 60L64 20H296l24 40z" class="g"/><path d="M96 20L84 60M136 20l-4 40M180 20v40M224 20l4 40M264 20l12 40" class="g"/>`,
  `<path d="M180 2l46 29-46 29-46-29z" class="g"/><path d="M118 31h124" class="g"/>`,
  `<path d="M40 24q70 22 140 0t140 0" class="g dun"/><path d="M70 30v26h22V34M124 34l-10 24h30l-8-26M206 22v18l-8 18M222 24l8 34M262 32v24h26V30" class="g"/>`,
  `<circle cx="180" cy="34" r="26" class="g"/><path d="M180 34V18M180 34l12 8" class="g"/>`,
  `<path d="M168 2h24v20h22v22h-22v18h-24V44h-22V22h22z" class="g"/>`,
  `<path d="M60 60Q70 6 180 6t120 54" class="g"/><path d="M100 60q8-30 80-30t80 30" class="g dun"/>`,
  `<path d="M40 14q70 34 140 0t140 0M40 60V8M180 60V8M320 60V8" class="g dun"/><g class="v"><circle cx="75" cy="28" r="6"/><circle cx="110" cy="31" r="6"/><circle cx="145" cy="26" r="6"/><circle cx="215" cy="28" r="6"/><circle cx="250" cy="31" r="6"/><circle cx="285" cy="26" r="6"/></g>`,
  `<path d="M206 8a26 26 0 1 0 22 40a22 22 0 0 1-22-40z" class="v"/><path d="M110 60l20-20 24 6M100 24l54 18" class="g"/>`
];
function gebouw(i, lampen) {
  const [muur, accent] = GEVEL[i], kol = 12, rijen = Math.ceil(lampen.length / kol), sx = 23.4, sy = 27, H = 92 + rijen * sy;
  const vorm = (x, y, s) => [`<path d="M${x} ${y + 24}V${y + 9}a9 9 0 0 1 18 0v15z" ${s}/>`, `<rect x="${x}" y="${y}" width="18" height="24" rx="1" ${s}/>`, `<circle cx="${x + 9}" cy="${y + 12}" r="10" ${s}/>`, `<path d="M${x + 9} ${y - 1}l11 13-11 13-11-13z" ${s}/>`, `<path d="M${x} ${y + 24}V${y}h18v24z" ${s}/>`][i % 5];
  const ramen = lampen.map((b, n) => {
    const x = 44 + (n % kol) * sx, y = 80 + Math.floor(n / kol) * sy;
    return `<g transform="translate(${x} ${y}) scale(.8)">` + vorm(0, 0, b < 0 ? 'class="uit"' : `fill="${b >= 5 ? '#FFFBD6' : accent}" opacity="${[0.35, 0.5, 0.62, 0.75, 0.9, 1, 1, 1][b]}" ${b >= 5 ? `stroke="${accent}" stroke-width="4"` : ''}`) + '</g>';
  }).join('');
  return `<svg class="gebouw" viewBox="0 0 360 ${H}" style="--ac:${accent}" aria-hidden="true"><g class="dak">${DAK[i]}</g><path d="M30 64h300v${H - 64}H30z" fill="${muur}"/><path d="M30 64h300" stroke="${accent}" stroke-width="5"/>${ramen}</svg>`;
}
/* Nachtgezicht boven aan Vandaag; deel = hoeveel ramen branden (0-1) */
function skyline(deel) {
  const huizen = [[0, 96, 120, 0], [54, 58, 158, 1], [106, 74, 104, 2], [262, 60, 128, 3], [316, 44, 170, 4], [352, 60, 110, 5]];
  let n = 0;
  return `<svg class="skyline" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="292" cy="70" r="40" fill="${K.geel}"/><circle cx="276" cy="60" r="7" fill="#E8C400"/><circle cx="302" cy="84" r="10" fill="#E8C400"/><circle cx="306" cy="54" r="5" fill="#E8C400"/>
  <path d="M0 214Q60 180 120 206T260 196T400 206V300H0z" fill="#0D3140"/>${huizen.map(([x, w, h, c]) => { const [m, a] = GEVEL[c + 1]; let r = ''; for (let y = 300 - h + 14; y < 286; y += 20) for (let q = x + 9; q < x + w - 10; q += 16) { n = (n * 73 + 41) % 101; r += `<rect x="${q}" y="${y}" width="8" height="11" fill="${n / 101 < Math.max(0.06, deel) ? a : K.nacht}"/>`; } return `<path d="M${x} ${300 - h}h${w}v${h}h-${w}z" fill="${m}"/>${r}`; }).join('')}
  <path d="M84 258h232v42H84z" fill="${K.inkt}"/><path d="M84 258h232" stroke="${K.roze}" stroke-width="5"/></svg>`;
}
