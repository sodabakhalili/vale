/* Muziek (ter plekke gemaakt, zonder zang), geluidjes, Spaanse stem en opnemen. */
const Geluid = (() => {
  let ac, uit, muz, bus, klok, tel = 0, volgend = 0, spoor = null, stil = false, snaren = {};
  const hz = (m) => 440 * 2 ** ((m - 69) / 12);
  function maak() {
    if (ac) { if (ac.state === 'suspended') ac.resume(); return true; }
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return false;
    ac = new A(); uit = ac.createDynamicsCompressor(); uit.connect(ac.destination);
    muz = ac.createGain(); muz.gain.value = 0; muz.connect(uit);
    bus = ac.createBiquadFilter(); bus.type = 'lowpass'; bus.frequency.value = 3200; bus.connect(muz);
    const echo = ac.createDelay(1), terug = ac.createGain(); echo.delayTime.value = 0.31; terug.gain.value = 0.28; bus.connect(echo); echo.connect(terug); terug.connect(echo); terug.connect(muz);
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
  const bom = (t, v) => { const o = toon(120, t, 0.22, v); o.frequency.exponentialRampToValueAtTime(45, t + 0.16); };
  /* 16 stappen per maat */
  const SPOREN = {
    noche: { t: 'Noche: rustig', bpm: 78, ak: [[45, 60, 64, 67, 71], [41, 60, 64, 65, 69], [38, 57, 60, 65, 69], [40, 56, 59, 62, 68]], pluk: [1, 0, 0, 3, 0, 0, 2, 0, 4, 0, 0, 2, 0, 3, 0, 0], klap: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0], bom: [1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0], pad: 1 },
    palmas: { t: 'Palmas: met handgeklap', bpm: 102, ak: [[45, 57, 60, 64, 69], [43, 55, 59, 62, 67], [41, 57, 60, 65, 69], [40, 56, 59, 64, 68]], pluk: [1, 2, 3, 4, 3, 2, 1, 0, 2, 3, 4, 3, 2, 3, 2, 0], klap: [0, 0, 1, 0, 0, 2, 0, 1, 0, 0, 1, 2, 0, 0, 1, 2], bom: [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0] },
    playa: { t: 'Playa: zomers', bpm: 94, ak: [[48, 64, 67, 71, 74], [45, 60, 64, 67, 72], [41, 60, 65, 69, 72], [43, 59, 62, 67, 71]], pluk: [0, 0, 2, 3, 0, 0, 4, 0, 0, 3, 2, 0, 0, 0, 3, 4], klap: [0, 0, 0, 0, 1, 0, 0, 2, 0, 0, 0, 0, 1, 0, 0, 0], bom: [1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 0, 1, 0, 0, 0], pad: 1 }
  };
  function plan() {
    const s = SPOREN[spoor]; if (!s || !ac || ac.state !== 'running') return;
    if (volgend < ac.currentTime) volgend = ac.currentTime + 0.05;
    while (volgend < ac.currentTime + 0.5) {
      const st = tel % 16, maat = Math.floor(tel / 16), a = s.ak[maat % 4], t = volgend, vol = maat % 8 >= 4;
      if (s.pluk[st]) pluk(a[s.pluk[st]] + (vol && st > 8 ? 12 : 0), t, 0.42);
      if (s.klap[st] && maat > 1) klap(t, s.klap[st] === 1 ? 0.5 : 0.22, s.klap[st] === 1 ? 1500 : 2300);
      if (s.bom[st]) { bom(t, 0.5); toon(hz(a[0] - 12), t, 0.5, 0.3, 'triangle'); }
      if (st % 2 === 0 && vol) klap(t, 0.05, 7000, 0.03);
      if (s.pad && st === 0) a.slice(1).forEach((m) => toon(hz(m), t, 60 / s.bpm * 4, 0.05, 'triangle'));
      tel++; volgend += 60 / s.bpm / 4 * (tel % 2 ? 1.1 : 0.9);
    }
  }
  const zet = () => { if (ac) muz.gain.setTargetAtTime(spoor && !stil ? 0.42 * S.inst.vol / 100 : 0, ac.currentTime, 0.12); };
  function muziek(naam) { if (naam && !maak()) return; spoor = naam; clearInterval(klok); if (naam) { plan(); klok = setInterval(plan, 120); } zet(); }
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
  function zeg(tekst, o = {}) {
    if (!synth) { if (o.klaar) o.klaar(); return; }
    laad(); synth.cancel(); const b = ++beurt, taal = o.taal || 'es-ES';
    const u = new SpeechSynthesisUtterance(tekst.replace(/\*/g, '').replace(/ \+ gerundio/, '').replace(/\.{3}/g, '').replace(/—/g, ' ')); vast = u;
    u.lang = taal; const lijst = spaans(), v = taal === 'es-ES' ? lijst.find((x) => x.voiceURI === S.inst.stem) || lijst[0] : stemmen.find((x) => /^nl[-_]NL/i.test(x.lang)); if (v) u.voice = v;
    u.rate = o.traag ? 0.6 : S.inst.tempo; demp(true);
    let af = false; const klaar = () => { if (af) return; af = true; if (b === beurt) { if (!o.houStil) demp(false); if (o.klaar) o.klaar(); } }; u.onend = klaar; u.onerror = klaar; setTimeout(klaar, 2500 + tekst.length * 160);
    synth.speak(u);
  }
  const zwijg = () => { beurt++; if (synth) synth.cancel(); demp(false); };

  /* ---------- Jezelf opnemen (blijft op het toestel, wordt niet bewaard) ---------- */
  async function neemOp(ms, melding) {
    if (!navigator.mediaDevices || !window.MediaRecorder) return melding('Opnemen werkt niet in deze browser. Zeg het gewoon hardop na.');
    let st; try { st = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { return melding('Geen toegang tot de microfoon. Zeg het gewoon hardop na.'); }
    demp(true); const r = new MediaRecorder(st), stuk = []; r.ondataavailable = (e) => stuk.push(e.data);
    r.onstop = () => { st.getTracks().forEach((t) => t.stop()); const url = URL.createObjectURL(new Blob(stuk, { type: r.mimeType })), a = new Audio(url); melding('Zo klonk jij', 'speel'); const eind = () => { URL.revokeObjectURL(url); demp(false); melding('', 'klaar'); }; a.onended = eind; a.onerror = eind; a.play().catch(eind); };
    r.start(); melding('Ik luister', 'op'); setTimeout(() => r.state !== 'inactive' && r.stop(), ms);
  }
  return { muziek, demp, zet, sfx, zeg, zwijg, spaans, kanPraten, neemOp, SPOREN, wek: maak, get spoor() { return spoor; }, get ctx() { return ac; } };
})();
