// Test automatico di NYX: apre il gioco in Chromium (Playwright) e verifica
// modalita' classica/veloce, tutorial, salvataggio e build del file unico.
// Uso: node tests/run.js   (oppure npm test)
const path = require('path'),
  fs = require('fs');
const { chromium } = require('playwright');
const { bundle } = require('../tools/build.js');
const root = path.join(__dirname, '..');
let fails = 0,
  passes = 0;
function ok(cond, name, extra) {
  if (cond) {
    passes++;
    console.log('  ok   ' + name);
  } else {
    fails++;
    console.log('  FAIL ' + name + (extra !== undefined ? ' -> ' + JSON.stringify(extra) : ''));
  }
}
const wait = ms => new Promise(r => setTimeout(r, ms));

(async () => {
  console.log('build');
  ok(
    fs.readFileSync(path.join(root, 'NYX.html'), 'utf8') === bundle(),
    'NYX.html e allineato a js/ (node tools/build.js)',
  );

  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  // i ritratti artistici mancanti (image/<nome>.png) non sono errori: si usa quello pixel
  page.on(
    'console',
    m => m.type() === 'error' && !/\/image\/[^/]+\.png$/.test(m.location().url || '') && errors.push(m.text()),
  );
  const target = process.argv.includes('--modules') ? 'index.html' : 'NYX.html';
  await page.goto('file://' + path.join(root, target));
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await wait(800);
  const ev = (f, a) => page.evaluate(f, a);
  // simula n secondi di gioco a timestep fisso, senza aspettare il tempo reale
  const sim = secs =>
    ev(s => {
      for (let i = 0; i < s * 120 && (state === 'play' || state === 'wait'); i++) update(STEP);
    }, secs);
  const press = async k => {
    await page.keyboard.press(k);
    await wait(120);
  };

  console.log('titolo e scelta modalita');
  ok((await ev(() => state)) === 'title', 'si parte dal titolo');
  await press('Enter');
  ok(await ev(() => !!modeMenu), 'INVIO sul biker apre la scelta della modalita');
  await press('Escape');
  ok(await ev(() => !modeMenu && state === 'title'), 'ESC torna alla scelta del biker');

  // conta i rinforzi sostituendo spawnXeno
  const countSpawns = () =>
    ev(() => {
      window.__sp = 0;
      const o = (window.__spawn0 = window.__spawn0 || spawnXeno);
      window.spawnXeno = function () {
        __sp++;
        return o.apply(this, arguments);
      };
    });

  console.log('modalita classica');
  await press('Enter');
  await press('Enter'); // 1. CLASSICA
  ok(await ev(() => state === 'play' && meta.mode === 'classic' && meta.clk === 1), 'partita classica avviata');
  ok((await ev(() => enemies.length)) === 10, 'si parte con 10 Xeno');
  await countSpawns();
  await sim(125);
  let r = await ev(() => ({ g: meta.gameT, sp: __sp }));
  ok(Math.abs(r.g - 125) < 0.5, 'classica: 125 s di gioco = 125 s di notte', r);
  ok(r.sp === 2, 'classica: un rinforzo al minuto', r);

  console.log('modalita veloce');
  await ev(() => {
    newGame(0, 'fast');
    resetWeather();
  });
  await countSpawns();
  await sim(125);
  r = await ev(() => ({ g: meta.gameT, sp: __sp, rt: meta.realT, h: hhmm(meta.gameT) }));
  ok(Math.abs(r.g - 500) < 1, 'veloce: 125 s di gioco = 500 s di notte (x4)', r);
  ok(r.sp === 2, 'veloce: i rinforzi restano uno al minuto di gioco', r);
  await ev(() => saveGame());
  r = await ev(() => readSave().meta);
  ok(r.mode === 'fast' && r.clk === 4, 'veloce: la modalita resta nel salvataggio', r);
  await ev(() => {
    state = 'title';
    saved = readSave();
    loadGame(saved);
  });
  ok(
    await ev(() => meta.clk === 4 && Math.abs(meta.gameT - 500) < 1),
    'veloce: dopo il caricamento orologio ancora x4',
  );
  // fine della notte: 12 ore di notte in 3 ore di gioco
  await ev(() => {
    meta.gameT = 12 * 3600 - 8;
    enemies.length = 0;
    respawnT = 999;
  });
  await sim(3);
  r = await ev(() => ({ s: state, e: meta.ended }));
  ok(r.s === 'end' && r.e && r.e.win, "veloce: l'alba arriva e si vince senza Xeno", r);

  console.log('veloce: attese, Nova, termine 07:00');
  r = await ev(() => {
    newGame(5, 'fast');
    resetWeather();
    return { a: active, s: team[5].status };
  });
  ok(r.a === 5 && r.s === 'active', 'veloce: Nova si puo scegliere', r);
  const novaOutTest = st =>
    ev(st => {
      newGame(0, 'fast');
      resetWeather();
      respawnT = 1e9;
      const n = team[NOVA];
      n.status = st;
      n.hp = 10;
      if (st === 'out') {
        n.outR = 'ARRESTATO';
        n.outT = 1e6;
      }
      if (st === 'captured') {
        n.captor = enemies[0].id;
        n.capT = 1800;
      }
      if (st === 'hosp') n.hp = -1e6; // non guarisce mai da sola
      const t0 = meta.gameT;
      for (let i = 0; i < 1790 * 120 && state === 'play'; i++) update(STEP);
      const before = n.status;
      for (let i = 0; i < 20 * 120 && state === 'play'; i++) update(STEP);
      return { before, after: n.status, hp: n.hp, h: (meta.gameT - t0) / 3600, avail: nextAvail(4) === NOVA };
    }, st);
  for (const st of ['out', 'captured', 'hosp']) {
    r = await novaOutTest(st);
    ok(
      r.before === st && r.after === 'garage' && r.hp >= 30,
      'veloce: Nova ' + st + ' torna disponibile dopo 2 ore di orologio',
      r,
    );
  }
  r = await ev(() => {
    newGame(0, 'fast');
    resetWeather();
    const n = team[NOVA];
    n.status = 'out';
    n.outR = 'ARRESTATO';
    n.outT = 1e6;
    const s = shops.find(s => s.type === 'nasa');
    const p = team[active];
    const hint = SHOP_ACT.nasa.hint(p);
    money = 1000;
    SHOP_ACT.nasa.use(p);
    const poor = n.status;
    money = 3000;
    SHOP_ACT.nasa.use(p);
    return { hint, poor, st: n.status, money };
  });
  ok(/LIBERA NOVA 2500/.test(r.hint), 'veloce: la NASA offre di liberare Nova', r);
  ok(r.poor === 'out' && r.st === 'garage' && r.money === 500, 'veloce: la NASA libera Nova per 2500$', r);
  const outTest = mode =>
    ev(m => {
      newGame(0, m);
      resetWeather();
      const b = team[1];
      b.status = 'out';
      b.outR = 'FERITO';
      b.outT = 60;
      for (let i = 0; i < 31 * 120; i++) update(STEP);
      return b.status;
    }, mode);
  ok((await outTest('fast')) === 'garage', 'veloce: 60 s fuori gioco finiscono in 30 s (attese dimezzate)');
  ok((await outTest('classic')) === 'out', 'classica: le attese restano intere');
  r = await ev(() => {
    newGame(0, 'fast');
    resetWeather();
    respawnT = 1e9;
    lowT = 0;
    meta.gameT = 12 * 3600 + 20 * 60; // 06:20, Xeno ancora in citta'
    update(STEP);
    const at620 = state;
    meta.gameT = 13 * 3600 - 1;
    for (let i = 0; i < 120; i++) update(STEP);
    return { at620, s: state, e: meta.ended };
  });
  ok(r.at620 === 'play', 'veloce: alle 06:20 la partita continua', r);
  ok(r.s === 'end' && !r.e.win && /07:00/.test(r.e.reason), 'veloce: termine per gli Xeno alle 07:00', r);

  console.log('TAB a piedi: il biker torna alla moto');
  r = await ev(() => {
    newGame(0, 'classic');
    resetWeather();
    const p = team[active];
    dismount(p);
    const n = nodes.find(n => {
      const d = dist(n.x, n.y, p.x, p.y);
      return d > 60 && d < 200 && los(n.x, n.y, p.x, p.y);
    });
    p.fx = n.x;
    p.fy = n.y;
    const bx = p.x,
      by = p.y;
    switchBiker(false);
    const st = p.status,
      still = p.x === bx && p.y === by,
      dx = Math.hypot(p.px - n.x, p.py - n.y);
    for (let i = 0; i < 2 * 120; i++) update(STEP);
    const mid = p.status,
      moved = Math.hypot(p.px - n.x, p.py - n.y);
    for (let i = 0; i < 10 * 120; i++) update(STEP);
    return { st, still, dx, mid, moved, end: p.status, onFoot: p.onFoot };
  });
  ok(r.st === 'fetch' && r.still && r.dx < 1, 'TAB a piedi: il biker resta dove era e va verso la moto', r);
  ok(r.mid === 'fetch' && r.moved > 20, 'TAB a piedi: cammina verso la moto', r);
  ok(['garage', 'idle'].includes(r.end) && !r.onFoot, 'TAB a piedi: arrivato, ha recuperato la moto', r);

  console.log("Caspian e l'auto nera");
  r = await ev(() => {
    newGame(2, 'classic');
    resetWeather();
    respawnT = 1e9;
    enemies.length = 0;
    const p = team[active];
    const mx = p.x,
      my = p.y;
    dismount(p);
    dark = {
      phase: 'ready',
      x: p.fx,
      y: p.fy,
      a: 0,
      v: 0,
      bat: DARK_BAT,
      hp: 0,
      crew: null,
      driver: -1,
      cd: 0,
      gcd: 0,
    };
    useDark(p);
    const st = p.status,
      other = active !== 2,
      avail = nextAvail(active) !== 2;
    let arrived = -1;
    for (let i = 0; i < 300 * 120; i++) {
      update(STEP);
      if (arrived < 0 && p.status === 'fetch') arrived = inSquare(dark.x, dark.y) ? 1 : 0;
      if (p.status === 'garage' || p.status === 'idle') break;
    }
    return { st, other, avail, arrived, end: p.status, moto: Math.hypot(p.x - mx, p.y - my) };
  });
  ok(r.st === 'darkrun' && r.other && r.avail, "Caspian sull'auto nera non e giocabile: si gioca un altro biker", r);
  ok(r.arrived === 1, "Caspian porta da solo l'auto nera a Times Square", r);
  ok(['garage', 'idle'].includes(r.end), 'poi recupera a piedi la moto e rientra', r);

  console.log('carica NYX (niente sole di notte)');
  r = await ev(() => {
    newGame(0, 'classic');
    resetWeather();
    const p = team[active];
    p.bat = 10;
    p.chg = 29.99;
    p.v = 0;
    pops.length = 0;
    update(STEP);
    return { bat: p.bat, lab: pops.map(q => q.t) };
  });
  ok(r.bat === 20 && r.lab.includes('+10S NYX'), "la ricarica da fermo ha l'etichetta NYX", r);

  console.log('Campo Nyx');
  r = await ev(() => {
    newGame(5, 'classic');
    resetWeather();
    respawnT = 1e9;
    enemies.length = 0;
    const p = team[active];
    const early = nasaExtras(p).length;
    meta.gameT = 5 * 3600; // 23:00
    const noNyx = nasaExtras(p).length;
    campo.nyxOnce = true;
    const offer = nasaExtras(p).map(i => i.t);
    money = 3000;
    buyCampo(p);
    const ph = campo.phase,
      m = money;
    switchBiker(false);
    const locked = active === NOVA;
    p.bat = 50;
    for (let i = 0; i < 601 * 120 && campo.phase === 'charge'; i++) {
      p.v = 60;
      p.hp = maxHP;
      update(STEP);
    }
    return { early, noNyx, offer, ph, m, locked, after: campo.phase, bat: p.bat };
  });
  const fail = await ev(() => {
    const save = { ...campo };
    campo.phase = 'charge';
    campo.t = 100;
    const p = team[NOVA];
    p.onFoot = true;
    p.fx = p.x;
    p.fy = p.y;
    update(STEP);
    const r = { ph: campo.phase, offer: nasaExtras(p).length };
    p.onFoot = false;
    Object.assign(campo, save);
    return r;
  });
  ok(fail.ph === null, 'Campo Nyx: se Nova scende la missione fallisce e va ricomprata', fail);
  ok(r.early === 0 && r.noNyx === 0, 'Campo Nyx: solo dalle 23:00 e se Nova e gia stata Nyx', r);
  ok(
    r.offer.some(t => /CAMPO NYX 2500/.test(t)) && r.ph === 'charge' && r.m === 500,
    'Campo Nyx: Nova lo compra alla NASA per 2500$',
    r,
  );
  ok(r.locked, 'Campo Nyx: durante la carica non si cambia biker', r);
  ok(r.after === 'back' && r.bat === 50, 'Campo Nyx: 10 minuti in moto con la batteria bloccata', r);
  r = await ev(() => {
    const p = team[NOVA];
    const far = nodes.find(n => dist(n.x, n.y, garage.cx, garage.cy) > 500);
    for (const i of [1, 3]) {
      const b = team[i];
      b.status = 'idle';
      b.x = far.x;
      b.y = far.y;
      b.bat = 0;
      b.waitT = 1e6;
    }
    blockT = 1800; // BLOCK di Caspian: nessuno rientra da solo
    const v0 = speedOf(team[1]);
    for (let k = 0; k < 2; k++) addEnemy(0, far.x, far.y, 25, nextEid++);
    const e0 = enemies.slice(),
      x0 = e0.map(e => xenoSpd(e));
    p.x = garage.cx;
    p.y = garage.cy;
    p.v = 0;
    update(STEP);
    const calls = campo.calls.slice();
    for (let i = 0; i < 300 * 120 && campo.phase === 'gather'; i++) {
      p.hp = maxHP;
      update(STEP);
    }
    const late = addEnemy(0, far.x, far.y, 25, nextEid++);
    return {
      calls,
      ph: campo.phase,
      s1: team[1].status,
      s3: team[3].status,
      k: speedOf(team[1]) / v0,
      xk: e0.map((e, i) => xenoSpd(e) / x0[i]),
      late: xenoSpd(late) / x0[0],
    };
  });
  ok(r.calls.includes(1) && r.calls.includes(3), 'Campo Nyx: al rientro Nova richiama tutti, anche col BLOCK', r);
  ok(
    r.ph === 'done' && r.s1 === 'garage' && r.s3 === 'garage',
    'Campo Nyx: i biker rientrano anche con la batteria scarica',
    r,
  );
  ok(Math.abs(r.k - 1.2) < 1e-9, 'Campo Nyx: tutte le moto x1,2', r);
  ok(
    r.xk.length && r.xk.every(k => Math.abs(k - 1.2) < 1e-9) && Math.abs(r.late - 1) < 1e-9,
    'Campo Nyx: gli Xeno gia in gioco x1,2, non quelli dopo',
    r,
  );

  console.log('Sveglia del Campo Nyx');
  r = await ev(() => {
    newGame(0, 'classic');
    resetWeather();
    respawnT = 1e9;
    enemies.length = 3;
    lowT = 4 * 60;
    update(STEP);
    const few = wakes;
    lowT = 11 * 60 + 5;
    update(STEP);
    const got = wakes;
    while (enemies.length < 5) spawnXeno();
    const offer = nasaExtras(team[active]).some(i => /SVEGLIA/.test(i.t));
    money = 1000;
    respawnT = 37;
    churchCD = 1000;
    const b = team[1];
    b.status = 'out';
    b.outR = 'FERITO';
    b.outT = 1000;
    const g0 = meta.gameT,
      n0 = enemies.length;
    buyWake();
    return {
      few,
      got,
      offer,
      dg: meta.gameT - g0,
      n: enemies.length - n0,
      rt: respawnT,
      ch: churchCD,
      out: b.outT,
      w: wakes,
      money,
    };
  });
  ok(r.few === 0 && r.got === 2, 'Sveglia: una ogni 5 minuti resistiti, uscendo senza vittoria', r);
  ok(r.offer && r.money === 0 && r.w === 1, 'Sveglia: si compra alla NASA per 1000$', r);
  ok(
    Math.abs(r.dg - 900) < 1 && r.ch === 100 && Math.abs(r.out - 100) < 1,
    'Sveglia: tutti i timer avanti di 15 minuti',
    r,
  );
  ok(r.n === 0 && r.rt === 37, 'Sveglia: nessun nuovo Xeno', r);
  r = await ev(() => {
    newGame(0, 'classic');
    resetWeather();
    respawnT = 1e9;
    enemies.length = 1;
    wakes = 1;
    money = 1000;
    buyWake();
    return { n: cityXeno(), end: state, ns: noSpawnT, by: noSpawnBy, low: lowT, w: wakes };
  });
  ok(
    r.n === 5 && r.end !== 'end' && r.w === 0,
    'Sveglia: con meno di 5 Xeno ne arrivano fino a 5 e niente vittoria facile',
    r,
  );
  ok(Math.abs(r.ns - 300) < 1e-9 && r.by === 'wake', 'Sveglia: dopo gli Xeno evocati 5 minuti senza rinforzi', r);

  console.log('stadio: 5 minuti senza rinforzi');
  r = await ev(() => {
    newGame(0, 'classic');
    resetWeather();
    meta.gameT = 2 * 3600;
    const p = team[active],
      mates = [team[1], team[3]];
    for (const b of [p, ...mates]) {
      b.x = stadium.cx;
      b.y = stadium.cy;
    }
    for (const m of mates) m.status = 'idle';
    startStadium(p, mates);
    let sp = 0;
    const o = spawnXeno;
    window.spawnXeno = function () {
      sp++;
      return o.apply(this, arguments);
    };
    respawnT = 0.001;
    update(STEP);
    const calm = { sp, c: stadCalm() };
    stad.calm = 0;
    respawnT = 0.001;
    update(STEP);
    window.spawnXeno = o;
    return { calm, sp, after: stadCalm() };
  });
  ok(r.calm.c && r.calm.sp === 0, 'stadio: nei primi 5 minuti nessun rinforzo in citta', r);
  ok(!r.after && r.sp === 1, 'stadio: dopo 5 minuti i rinforzi riprendono', r);

  console.log('Tab con inseguitori vicini');
  r = await ev(() => {
    newGame(0, 'classic');
    resetWeather();
    respawnT = 1e9;
    enemies.length = 0;
    police.length = 0;
    const n = nodes.find(n => dist(n.x, n.y, garage.cx, garage.cy) > 900 && n.nb.length);
    const m = nodes[n.nb[0].to],
      l = dist(n.x, n.y, m.x, m.y),
      ux = (m.x - n.x) / l,
      uy = (m.y - n.y) / l;
    const p = team[active];
    p.x = n.x;
    p.y = n.y;
    p.v = 0;
    const near = addEnemy(0, n.x + ux * Math.min(30, l), n.y + uy * Math.min(30, l), 25, nextEid++);
    near.state = 'chase';
    const far = addEnemy(0, n.x + 2000, n.y, 25, nextEid++);
    far.state = 'chase';
    const car = newCar(n.x + ux * Math.min(20, l), n.y + uy * Math.min(20, l));
    car.state = 'chase';
    police.push(car);
    pBody = body(p);
    switchBiker(false);
    const res = { st: p.status, prey: near.prey, farPrey: far.prey, cop: car.prey, act: active };
    const hp0 = p.hp;
    for (let i = 0; i < 8 * 120 && p.status === 'idle'; i++) update(STEP);
    res.hurt = p.hp < hp0 || p.status !== 'idle';
    res.end = p.status;
    let left = 0;
    for (let k = 0; k < 4000; k++) if (!preyRoll(100 * 8)) left++;
    res.mid = left / 4000;
    res.in50 = preyRoll(49 * 8);
    res.out150 = preyRoll(150 * 8);
    return res;
  });
  ok(r.st === 'idle' && r.prey === 0 && r.cop === 0, 'Tab: Xeno e polizia entro 50 m continuano col biker lasciato', r);
  ok(r.farPrey == null, 'Tab: oltre 150 m nessuno continua col biker lasciato', r);
  ok(r.hurt, 'Tab: il biker lasciato viene colpito come se fosse giocante', r);
  ok(r.in50 && !r.out150 && Math.abs(r.mid - 0.5) < 0.05, 'Tab: da 50 a 150 m +1% di abbandono per metro', r);

  console.log('segnale radar dei biker lasciati');
  r = await ev(() => {
    newGame(0, 'classic');
    resetWeather();
    respawnT = 1e9;
    enemies.length = 0;
    const n = nodes.find(n => dist(n.x, n.y, garage.cx, garage.cy) > 900);
    const b = team[1];
    b.status = 'idle';
    b.x = n.x;
    b.y = n.y;
    b.waitT = 1e6;
    update(STEP);
    const before = b.sigT > 0;
    addEnemy(0, n.x + 20, n.y, 25, nextEid++).state = 'wander';
    update(STEP);
    const sig = b.sigT;
    for (let i = 0; i < 3.2 * 120; i++) update(STEP);
    return { before, sig, after: b.sigT };
  });
  ok(!r.before && r.sig > 2.9, 'radar: Xeno entro 50 m da un biker lasciato = segnale', r);
  ok(r.after <= 0, 'radar: il segnale dura 3 secondi', r);

  console.log('Nyx e i farmaci');
  const nyxAt = (meds, medOn, hp = 50) =>
    ev(
      ([meds, medOn, hp]) => {
        newGame(5, 'classic');
        resetWeather();
        respawnT = 1e9;
        enemies.length = 0;
        const p = team[active],
          ch = shops.find(s => s.type === 'church');
        p.x = ch.x;
        p.y = ch.y;
        p.v = 0;
        p.hp = hp;
        p.meds = meds;
        p.medOn = medOn;
        churchCD = 0;
        update(STEP);
        return { nyx: p.nyx, hp: p.hp, meds: p.meds, medOn: p.medOn, max: maxHP };
      },
      [meds, medOn, hp],
    );
  r = await nyxAt(2, false);
  ok(r.nyx && r.meds === 0 && !r.medOn && Math.abs(r.hp - 70) < 0.1, 'Nyx: ogni farmaco diventa +10 di vita', r);
  r = await nyxAt(1, true);
  ok(
    r.nyx && r.meds === 0 && !r.medOn && Math.abs(r.hp - (60 + r.max * 0.1)) < 0.1,
    'Nyx: farmaco in corso = +10% della vita massima',
    r,
  );
  r = await nyxAt(0, true, 95);
  ok(r.nyx && Math.abs(r.hp - r.max) < 0.1, 'Nyx: il farmaco in corso non supera la vita massima', r);
  r = await ev(() => {
    const p = team[active];
    money = 1000;
    const ph = shops.find(s => s.type === 'pharm'),
      ho = shops.find(s => s.type === 'hosp');
    SHOP_ACT.pharm.use(p, ph, body(p));
    p.hp = 20;
    SHOP_ACT.hosp.use(p, ho, body(p));
    return { meds: p.meds, money, st: p.status };
  });
  ok(r.meds === 0 && r.money === 1000 && r.st === 'active', 'Nyx: niente farmaci e niente ospedale', r);

  console.log('ritratti artistici (image/<nome>.png)');
  const imgDir = path.join(root, 'image'),
    hadDir = fs.existsSync(imgDir),
    probe = path.join(imgDir, 'Provaritratto.png');
  if (!hadDir) fs.mkdirSync(imgDir);
  // PNG 2x2 rosso
  fs.writeFileSync(
    probe,
    Buffer.from(
      'iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAYAAABytg0kAAAAEklEQVR4nGP4z8DwHwyBDAYGAEhKA/1nrFxTAAAAAElFTkSuQmCC',
      'base64',
    ),
  );
  await ev(() => [artPortrait('Provaritratto'), artPortrait('Nessunritrattoqui')]);
  await wait(600);
  r = await ev(() => {
    const a = artPortrait('Provaritratto'),
      n = artPortrait('Nessunritrattoqui');
    return { ok: !!a && a.width === 24 && a.height === 24, none: n === null };
  });
  fs.unlinkSync(probe);
  if (!hadDir) fs.rmdirSync(imgDir);
  ok(r.ok, 'ritratto: image/<nome>.png sostituisce il ritratto pixel (24x24)', r);
  ok(r.none, 'ritratto: senza file resta quello pixel', r);

  console.log('consegne di Nyx');
  r = await ev(() => {
    const p = team[active];
    const res = [];
    for (const t of ['hosp', 'nasa', 'alien']) {
      const s = shops.find(x => x.type === t);
      for (let k = 0; k < 3; k++) {
        const e = addEnemy(0, s.x + 60 + k * 14, s.y, 25, nextEid++);
        e.follow = true;
      }
      p.x = s.x;
      p.y = s.y;
      p.v = 0;
      p.hp = maxHP;
      const w0 = wakes;
      update(STEP);
      res.push({
        t,
        got: campo.deliv.includes(t),
        left: enemies.filter(e => e.follow && !e.dead).length,
        dw: wakes - w0,
      });
    }
    return { res, done: campo.delivDone, wakes };
  });
  ok(
    r.res.every(x => x.got && x.left === 0),
    'consegne di Nyx: 3 fedeli a ospedale, NASA e centro alieni',
    r,
  );
  ok(r.done && r.res[2].dw === 4 && r.res[0].dw === 0, 'consegne di Nyx: premio 4 sveglie del Campo Nyx', r);

  console.log('rivincita x2');
  r = await ev(() => readReplay());
  ok(r && r.mode === 'fast' && r.seed != null, 'dopo una vittoria la rivincita e disponibile', r);
  ok((await ev(() => modeList().length)) === 4, 'il menu modalita mostra RIVINCITA X2');
  r = await ev(() => {
    const rp = readReplay();
    newGame(0, rp.mode, { seed: rp.seed, xhp: 2 });
    resetWeather();
    return { seedOk: meta.seed === rp.seed, hp: enemies.map(e => e.hp), x: meta.xhp };
  });
  ok(r.seedOk && r.x === 2 && r.hp.every(h => h === 50), 'rivincita: stessa citta e Xeno con vita x2', r);
  r = await ev(() => {
    meta.gameT = 12 * 3600 - 2;
    enemies.length = 0;
    respawnT = 999;
    const at0 = readReplay().at;
    for (let i = 0; i < 4 * 120; i++) update(STEP);
    return { s: state, same: readReplay().at === at0 };
  });
  ok(r.s === 'end' && r.same, 'vincere la rivincita non rinnova i 7 giorni', r);
  r = await ev(() => {
    const rp = readReplay();
    rp.at = Date.now() - 8 * 24 * 3600 * 1000;
    writeReplay(rp);
    return { r: readReplay(), n: modeList().length };
  });
  ok(r.r === null && r.n === 3, 'dopo 7 giorni la rivincita scade', r);

  console.log('tutorial');
  await ev(() => {
    delSave();
    saved = null;
    state = 'title';
    sel = 0;
  });
  await press('Enter');
  await press('ArrowDown');
  await press('ArrowDown');
  await press('Enter'); // 3. TUTORIAL
  ok(await ev(() => state === 'play' && !!meta.tut && enemies.length === 0), 'tutorial avviato senza Xeno');
  const step = () => ev(() => meta.tut.step);
  // 1 guida
  await ev(() => {
    const p = team[active];
    const n = nodes.find(n => dist(n.x, n.y, p.x, p.y) > 300);
    p.x = n.x;
    p.y = n.y;
  });
  await sim(0.1);
  ok((await step()) === 1, 'passo 1: guida');
  // 2 mappa
  await press('g');
  await press('g');
  await sim(0.1);
  ok((await step()) === 2, 'passo 2: mappa (G)');
  // 3 radar
  await press('v');
  await sim(0.1);
  ok((await step()) === 3, 'passo 3: radar (V)');
  // 4 Xeno
  ok((await ev(() => enemies.length)) === 1, 'passo 4: compare uno Xeno');
  await ev(() => damageEnemy(enemies[0], 999));
  await sim(0.1);
  ok((await step()) === 4, 'passo 4: Xeno abbattuto');
  // 5-6 scendi e risali
  await press('z');
  await sim(0.2);
  ok((await step()) === 5, 'passo 5: scendi (Z)');
  await press('z');
  await sim(0.2);
  ok((await step()) === 6, 'passo 6: risali (Z)');
  // 7 farmacia
  ok((await ev(() => money)) >= 100, 'passo 7: 100$ regalati');
  await ev(() => {
    team[active].meds = 1;
    money -= 100;
  });
  await sim(0.1);
  ok((await step()) === 7, 'passo 7: farmaco comprato');
  // 8 usa farmaco
  await press('f');
  await sim(0.1);
  ok((await step()) === 8, 'passo 8: farmaco usato (F)');
  // 9 rimessa
  await ev(() => {
    const p = team[active];
    p.x = garage.cx;
    p.y = garage.cy;
    p.v = 0;
  });
  await sim(0.1);
  ok((await step()) === 9, 'passo 9: in rimessa');
  // 10 cambia biker
  await press('Tab');
  await sim(0.1);
  ok((await step()) === 10, 'passo 10: cambia biker (TAB)');
  await sim(4);
  r = await ev(() => ({ s: state, e: meta.ended }));
  ok(r.s === 'end' && r.e && /TUTORIAL/.test(r.e.reason), 'tutorial completato', r);
  ok((await ev(() => readSave())) === null, 'il tutorial non scrive il salvataggio');
  // nel tutorial l'orologio e' fermo
  ok((await ev(() => meta.gameT)) === 0, "nel tutorial l'orologio resta alle 18:00");

  console.log('stabilita');
  await ev(() => {
    newGame(4, 'classic');
    resetWeather();
  });
  await sim(300);
  ok(await ev(() => ['play', 'wait', 'end'].includes(state)), '5 minuti di simulazione senza blocchi');
  ok(errors.length === 0, 'nessun errore JavaScript in console', errors);

  await browser.close();
  console.log('\n' + passes + ' superati, ' + fails + ' falliti');
  process.exit(fails ? 1 : 0);
})().catch(e => {
  console.error(e);
  process.exit(1);
});
