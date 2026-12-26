/* Muziek (ter plekke gemaakt, zonder zang), geluidjes, Spaanse stem en opnemen. */
const Geluid = (() => {
  let ac, uit, muz, bus, klok, tel = 0, volgend = 0, spoor = null, stil = false, snaren = {};
  const hz = (m) => 440 * 2 ** ((m - 69) / 12);
  function maak() {
    if (ac) { if (ac.state === 'suspended') ac.resume(); return true; }
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return false;
    ac = new A(); ac.onstatechange = () => { if (ac.state !== 'running' && !document.hidden && spoor) ac.resume().catch(() => {}); };
    uit = ac.createDynamicsCompressor(); uit.connect(ac.destination);
    muz = ac.createGain(); muz.gain.value = 0; muz.connect(uit);
    bus = ac.createBiquadFilter(); bus.type = 'lowpass'; bus.frequency.value = 11000;
    /* Telefoonspeakers laten de bas vallen: midden en hoog krijgen daarom extra kracht. */
    const helder = ac.createBiquadFilter(); helder.type = 'highshelf'; helder.frequency.value = 450; helder.gain.value = 8; helder.connect(muz); bus.connect(helder);
    const echo = ac.createDelay(1), terug = ac.createGain(); echo.delayTime.value = 0.31; terug.gain.value = 0.16; bus.connect(echo); echo.connect(terug); terug.connect(echo); terug.connect(helder);
    return true;
  }
  /* Gitaarsnaar (Karplus-Strong) */
  function snaar(m) {
    if (snaren[m]) return snaren[m];
    const sr = ac.sampleRate, n = Math.round(sr / hz(m)), len = Math.round(sr * 1.4), b = ac.createBuffer(1, len, sr), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    for (let i = n; i < len; i++) d[i] = 0.4975 * (d[i - n] + d[i - n + 1]);
    for (let i = 0; i < len; i++) d[i] *= 1 - i / len;
    return (snaren[m] = b);
  }
  const pluk = (m, t, v) => { const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = snaar(m); g.gain.value = v; s.connect(g); g.connect(bus); s.start(t); };
  function toon(f, t, duur, v, type = 'sine', doel = bus) { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0008, t + duur); o.connect(g); g.connect(doel); o.start(t); o.stop(t + duur + 0.05); return o; }
  let ruis; function klap(t, v, f = 1500, d = 0.07) {
    if (!ruis) { ruis = ac.createBuffer(1, ac.sampleRate * 0.2, ac.sampleRate); const r = ruis.getChannelData(0); for (let i = 0; i < r.length; i++) r[i] = Math.random() * 2 - 1; }
    const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = ruis; b.type = 'bandpass'; b.frequency.value = f; b.Q.value = 1.1; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + d); s.connect(b); b.connect(g); g.connect(bus); s.start(t); s.stop(t + d);
  }
  /* Zaagtand door een filter: bas, akkoordstoten en melodie. */
  function synth1(m, t, duur, v, open, type = 'sawtooth') {
    const o = ac.createOscillator(), o2 = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain();
    o.type = o2.type = type; o.frequency.value = hz(m); o2.frequency.value = hz(m); o2.detune.value = 11; f.type = 'lowpass'; f.Q.value = 5; f.frequency.setValueAtTime(open, t); f.frequency.exponentialRampToValueAtTime(Math.max(120, open * 0.18), t + duur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.006); g.gain.setValueAtTime(v, t + duur * 0.5); g.gain.exponentialRampToValueAtTime(0.0008, t + duur);
    o.connect(f); o2.connect(f); f.connect(g); g.connect(bus); [o, o2].forEach((x) => { x.start(t); x.stop(t + duur + 0.02); });
  }
  /* Patronen van 16 stappen. ak = akkoord per maat, bas = 1 grondtoon, 2 octaaf, 3 kwint. mel = noten uit het akkoord over 2 maten. */
  const P = (r) => [...r.replace(/ /g, '')].map((c) => (c === '.' ? 0 : +c));
  const SPOREN = {
    fiesta: { t: 'Fiesta: reggaetonbeat', bpm: 100, ak: [[45, 57, 60, 64, 69], [41, 57, 60, 65, 69], [48, 55, 60, 64, 67], [43, 55, 59, 62, 67]], bom: P('1... 1... 1... 1...'), klap: P('...1 ..1. ...1 ..1.'), hoed: P('1.2. 1.2. 1.2. 1.22'), bas: P('1..1 ..1. 1..1 ..2.'), stoot: P('..1. ..1. ..1. ..1.'), mel: P('4..3 ..4. 2... 3... 4..3 ..2. 1.2. 3...'), klank: 'square' },
    neon: { t: 'Neón: dansvloer', bpm: 124, ak: [[45, 57, 60, 64, 69], [41, 57, 60, 65, 69], [48, 55, 60, 64, 67], [40, 56, 59, 64, 68]], bom: P('1... 1... 1... 1...'), klap: P('.... 1... .... 1...'), hoed: P('..1. ..1. ..1. ..12'), bas: P('..1. ..12 ..1. ..13'), stoot: P('1..1 ..1. .... 1...'), mel: P('1234 3212 1234 3432 2343 2123 4321 2343'), klank: 'sawtooth' },
    rumba: { t: 'Rumba: gitaar en palmas', bpm: 116, ak: [[45, 57, 60, 64, 69], [43, 55, 59, 62, 67], [41, 57, 60, 65, 69], [40, 56, 59, 64, 68]], bom: P('1... ..1. 1... ..1.'), klap: P('..1. 1.2. ..1. 1.22'), hoed: P('2.2. 2.2. 2.2. 2.2.'), bas: P('1... ..3. 2... ..1.'), gitaar: P('1..1 ..1. 1.1. ..11'), mel: P('4.34 ..2. 3... 2.3. 4.32 ..1. 2.34 ....'), klank: 'snaar' }
  };
  const klok1 = (t, v) => { const o = toon(150, t, 0.26, v); o.frequency.exponentialRampToValueAtTime(42, t + 0.11); klap(t, 0.12, 3500, 0.015); };
  function plan() {
    const s = SPOREN[spoor]; if (!s || !ac || ac.state !== 'running') return;
    if (volgend < ac.currentTime) volgend = ac.currentTime + 0.05;
    while (volgend < ac.currentTime + 0.5) {
      const st = tel % 16, maat = Math.floor(tel / 16), a = s.ak[maat % 4], t = volgend, stap = 15 / s.bpm;
      /* Opbouw over 24 maten: inkomen, vol, rust, uitpakken. De melodie wisselt mee. */
      const d = maat % 24, vol = (d >= 4 && d < 14) || d >= 16, rust = d === 14 || d === 15, piek = d >= 16;
      if (s.bom[st] && !rust) klok1(t, 0.85);
      if (s.klap[st]) klap(t, s.klap[st] === 1 ? 0.6 : 0.3, s.klap[st] === 1 ? 1700 : 2500, 0.1);
      if (s.hoed[st] && (vol || d >= 2)) klap(t, s.hoed[st] === 1 ? 0.2 : 0.1, 8500, s.hoed[st] === 1 ? 0.06 : 0.03);
      if (s.bas[st] && !rust) synth1(a[0] - 12 + [0, 0, 12, 7][s.bas[st]], t, stap * 1.7, 0.2, 750);
      if (s.stoot && s.stoot[st]) a.slice(1, 4).forEach((m) => synth1(m + 12, t, stap * 1.2, 0.035, piek ? 5200 : 2600));
      if (s.gitaar && s.gitaar[st]) a.slice(1).forEach((m, i) => pluk(m, t + i * 0.009, 0.3));
      const n = s.mel[(maat % 2) * 16 + st]; if (n && (vol || rust)) { const m = a[n] + 12; if (s.klank === 'snaar') pluk(m, t, 0.6); else synth1(m + (piek && st % 8 > 3 ? 12 : 0), t, stap * 1.4, 0.055, 4200, s.klank); }
      if (d === 15 && st >= 8) klap(t, 0.12 + (st - 8) * 0.05, 2200, 0.07); /* roffel naar de piek */
      tel++; volgend += stap;
    }
  }
  const zet = () => { if (ac) muz.gain.setTargetAtTime(spoor && stil !== 'stil' ? (stil ? 0.17 : 0.43) * S.inst.vol / 100 : 0, ac.currentTime, 0.12); };
  function muziek(naam) { if (naam && !SPOREN[naam]) naam = S.inst.spoor = 'fiesta'; if (naam && !maak()) return; if (naam !== spoor) tel = 0; spoor = naam; clearInterval(klok); if (naam) { plan(); klok = setInterval(plan, 120); } zet(); }
  const demp = (aan) => { stil = aan; zet(); };
  document.addEventListener('visibilitychange', () => { if (!ac) return; if (document.hidden) ac.suspend(); else ac.resume(); });

  const fx = {
    goed: () => [76, 81, 88].forEach((m, i) => toon(hz(m), ac.currentTime + i * 0.07, 0.3, 0.16, 'triangle', uit)), fout: () => [52, 47].forEach((m, i) => toon(hz(m), ac.currentTime + i * 0.13, 0.28, 0.16, 'sawtooth', uit)),
    klaar: () => [69, 73, 76, 81, 85, 88].forEach((m, i) => toon(hz(m), ac.currentTime + i * 0.09, 0.6, 0.14, 'triangle', uit)), tik: () => toon(1100, ac.currentTime, 0.05, 0.06, 'square', uit)
  };
  const sfx = (n) => { if (S.inst.sfx && maak()) fx[n](); };

  /* ---------- Stem ---------- */
  let stemmen = []; const synth = window.speechSynthesis;
  const laad = () => { stemmen = synth ? synth.getVoices() : []; }; laad(); if (synth && synth.addEventListener) synth.addEventListener('voiceschanged', laad);
  const score = (v) => (/eloquence/i.test(v.voiceURI) ? -5 : 0) + (/premium|enhanced|natural|google|mejorad/i.test(v.name + v.voiceURI) ? 3 : 0) + (/m[oó]nica|jorge|marisol/i.test(v.name) ? 1 : 0);
  const spaans = () => stemmen.filter((v) => /^es[-_]ES/i.test(v.lang)).sort((a, b) => score(b) - score(a));
  const kanPraten = () => spaans().length > 0;
  let beurt = 0, vast;
  /* Echte opnames (arh, Tatoeba). Eén speler, zodat telefoons hem na de eerste tik blijven toestaan. */
  const speler = new Audio(), OPN = window.STEMMEN || {}, blobs = new Map();
  const heeft = (t) => !!OPN[t], pak = (n) => `stem-${n}.bin`, paks = new Map();
  const pakket = (n) => { if (!paks.has(n)) { const p = fetch(pak(n)).then((r) => { if (!r.ok) throw 0; return r.blob(); }); paks.set(n, p); p.catch(() => paks.delete(n)); } return paks.get(n); };
  async function haal(t) { if (blobs.has(t)) return blobs.get(t); const [n, van, lang] = OPN[t], u = URL.createObjectURL((await pakket(n)).slice(van, van + lang, 'audio/mpeg')); blobs.set(t, u); if (blobs.size > 60) { const k = blobs.keys().next().value; URL.revokeObjectURL(blobs.get(k)); blobs.delete(k); } return u; }
  function zeg(tekst, o = {}) {
    if (!heeft(tekst)) return praat(tekst, o);
    if (synth) synth.cancel(); speler.pause(); const b = ++beurt; demp(true); let af = false;
    const klaar = () => { if (af) return; af = true; if (b === beurt) { if (!o.houStil) demp(false); if (o.klaar) o.klaar(); } };
    haal(tekst).then((u) => { if (b !== beurt) return; speler.src = u; speler.volume = OPN[tekst][4]; speler.preservesPitch = true; speler.playbackRate = o.traag ? 0.7 : S.inst.tempo < 0.85 ? 0.85 : S.inst.tempo > 1 ? 1.12 : 1; speler.onended = klaar; speler.onerror = klaar; setTimeout(klaar, 9000); return speler.play(); })
      .catch((e) => { if (b !== beurt) return; if (e && e.name === 'NotAllowedError') klaar(); else praat(tekst, o); });
  }
  const vooraf = (lijst) => [...new Set(lijst.filter(heeft).map((t) => OPN[t][0]))].reduce((p, n) => p.then(() => pakket(n)).catch(() => {}), Promise.resolve());
  function praat(tekst, o = {}) {
    if (!synth) { if (o.klaar) o.klaar(); return; }
    laad(); synth.cancel(); speler.pause(); const b = ++beurt, taal = o.taal || 'es-ES';
    const u = new SpeechSynthesisUtterance(tekst.replace(/\*/g, '').replace(/ \+ gerundio/, '').replace(/\.{3}/g, '').replace(/—/g, ' ')); vast = u;
    u.lang = taal; const lijst = spaans(), v = taal === 'es-ES' ? lijst.find((x) => x.voiceURI === S.inst.stem) || lijst[0] : stemmen.find((x) => /^nl[-_]NL/i.test(x.lang)); if (v) u.voice = v;
    u.rate = o.traag ? 0.6 : S.inst.tempo; demp(true);
    let af = false; const klaar = () => { if (af) return; af = true; if (b === beurt) { if (!o.houStil) demp(false); if (o.klaar) o.klaar(); } }; u.onend = klaar; u.onerror = klaar; setTimeout(klaar, 2500 + tekst.length * 160);
    synth.speak(u);
  }
  const zwijg = () => { beurt++; speler.pause(); if (synth) synth.cancel(); demp(false); };

  /* ---------- Jezelf opnemen (blijft op het toestel, wordt niet bewaard) ---------- */
  async function neemOp(ms, melding) {
    if (!navigator.mediaDevices || !window.MediaRecorder) return melding('Opnemen werkt niet in deze browser. Zeg het gewoon hardop na.');
    let st; try { st = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { return melding('Geen toegang tot de microfoon. Zeg het gewoon hardop na.'); }
    demp('stil'); const r = new MediaRecorder(st), stuk = []; r.ondataavailable = (e) => stuk.push(e.data);
    r.onstop = () => { st.getTracks().forEach((t) => t.stop()); const url = URL.createObjectURL(new Blob(stuk, { type: r.mimeType })), a = new Audio(url); melding('Zo klonk jij', 'speel'); const eind = () => { URL.revokeObjectURL(url); demp(false); melding('', 'klaar'); }; a.onended = eind; a.onerror = eind; a.play().catch(eind); };
    r.start(); melding('Ik luister', 'op'); setTimeout(() => r.state !== 'inactive' && r.stop(), ms);
  }
  return { muziek, demp, zet, sfx, zeg, zwijg, spaans, kanPraten, heeft, pakket, vooraf, neemOp, SPOREN, wek: maak, get spoor() { return spoor; }, get speelt() { return !!spoor && !!ac && ac.state === 'running'; }, get ctx() { return ac; } };
})();
