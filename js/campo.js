'use strict';
// =====================================================================
//  CAMPO NYX (centro NASA)
//  - dalle 23:00, se Nova si e' trasformata in Nyx almeno una volta, Nova compra alla NASA
//    una trasmissione a "Campo Nyx" (2500$)
//  - poi deve caricarlo andando in moto per 10 minuti senza scendere: non si cambia biker
//    e la batteria della moto e' bloccata (non scende e non si ricarica); se scende o va fuori
//    gioco la missione fallisce e la trasmissione va ricomprata
//  - al rientro in rimessa Nova richiama tutti i biker (anche se bloccati fuori dal BLOCK
//    o con la batteria scarica); al loro arrivo il regalo: tutte le moto x1,2 e gli Xeno gia'
//    in citta' (non quelli che arrivano dopo) x1,2
//  SVEGLIA DEL CAMPO NYX (centro NASA)
//  - si entra nei 30 minuti con meno di 3 Xeno e se ne esce, senza vincere, dopo almeno 5 minuti:
//    una sveglia da comprare (1000$) ogni 5 minuti resistiti
//  - ogni sveglia porta avanti tutti i timer di 15 minuti, senza far nascere nuovi Xeno
//  - serve che in citta' ci siano almeno 5 Xeno: se sono meno, prima arrivano 5 nuovi Xeno,
//    poi parte la sveglia e per 5 minuti non arrivano rinforzi (niente vittoria facile)
// =====================================================================
const CAMPO_COST = 2500,
  CAMPO_FROM = 5 * 3600, // 23:00
  CAMPO_CHARGE = 10 * 60, // 10 minuti in moto
  CAMPO_MUL = 1.2,
  WAKE_COST = 1000,
  WAKE_STEP = 5 * 60, // una sveglia ogni 5 minuti resistiti sotto quota 3
  WAKE_SKIP = 15 * 60, // ogni sveglia: +15 minuti a tutti i timer
  WAKE_MIN_X = 5, // Xeno minimi in citta' per la sveglia
  WAKE_CALM = 5 * 60; // se sono stati evocati: 5 minuti senza rinforzi
// campo: {nyxOnce, phase: null|'charge'|'back'|'gather'|'done', t, calls:[i], chk}
let campo = null,
  wakes = 0; // sveglie che si possono comprare
function resetCampo() {
  campo = { nyxOnce: false, phase: null, t: 0, calls: [], chk: 0, deliv: [], delivDone: false };
  wakes = 0;
}
resetCampo();
const campoMul = () => (campo.phase === 'done' ? CAMPO_MUL : 1);
const campoCharging = () => campo.phase === 'charge';
// Nova in carica: niente cambio biker e batteria bloccata
const campoLocked = b => !!b && b.i === NOVA && campoCharging() && b.status === 'active';
const campoBatLock = b => campoLocked(b) && !b.onFoot && !b.inCar;
const campoTime = () => nightE() >= CAMPO_FROM;

// ---------- centro NASA ----------
function campoHint(p) {
  if (!p || p.i !== NOVA || campo.phase === 'done' || meta.tut) return null;
  if (campo.phase === 'charge') return '!CAMPO NYX: VAI IN MOTO ' + fmt(CAMPO_CHARGE - campo.t) + ' SENZA SCENDERE';
  if (campo.phase) return null;
  if (!campo.nyxOnce) return null;
  if (!campoTime()) return '!CAMPO NYX DALLE 23:00';
  return 'CAMPO NYX ' + CAMPO_COST + '$ (MOTO X1.2)';
}
function buyCampo(p) {
  if (campo.phase) return msg('LA TRASMISSIONE A CAMPO NYX E GIA PARTITA', '#ffe03c');
  if (!campo.nyxOnce) return msg('NOVA DEVE ESSERE DIVENTATA NYX ALMENO UNA VOLTA', '#b48cff');
  if (!campoTime()) return msg('IL CAMPO NYX SI APRE ALLE 23:00', '#b48cff');
  if (money < CAMPO_COST) return msg('SERVONO ' + CAMPO_COST + '$', '#ff4d6d');
  if (p.onFoot || p.inCar) return msg('NOVA DEVE ESSERE IN SELLA ALLA SUA MOTO', '#b48cff');
  money -= CAMPO_COST;
  campo.phase = 'charge';
  campo.t = 0;
  sfx('cash');
  sfx('nitro');
  msg('TRASMISSIONE A CAMPO NYX! NOVA, CARICALA IN MOTO PER 10 MIN', '#b48cff');
  msg('SENZA SCENDERE: BATTERIA BLOCCATA E NIENTE CAMBIO BIKER', '#c9c2e6');
}
const wakeOk = () => !stad && !meta.tut;
function buyWake() {
  if (wakes <= 0) return msg('NESSUNA SVEGLIA DISPONIBILE', '#ffe03c');
  if (!wakeOk()) return msg('NON DURANTE LA MISSIONE STADIO', '#ffe03c');
  if (money < WAKE_COST) return msg('SERVONO ' + WAKE_COST + '$', '#ff4d6d');
  money -= WAKE_COST;
  wakes--;
  sfx('cash');
  sfx('switch');
  // almeno 5 Xeno in citta': altrimenti il salto porterebbe alla vittoria sotto quota 3
  const called = cityXeno() < WAKE_MIN_X ? WAKE_MIN_X : 0;
  for (let k = 0; k < called; k++) spawnXeno();
  if (called) {
    sfx('alert');
    msg('MENO DI ' + WAKE_MIN_X + ' XENO: LA SVEGLIA NE RICHIAMA ' + called + ' IN CITTA', '#ff4d6d');
  }
  skipTimers(WAKE_SKIP);
  msg('SVEGLIA DEL CAMPO NYX: TUTTI I TIMER AVANTI DI 15 MIN - ORE ' + hhmm(meta.gameT), '#b48cff');
  if (called && state !== 'end') {
    if (noSpawnT < WAKE_CALM) {
      noSpawnT = WAKE_CALM;
      noSpawnBy = 'wake';
    }
    msg('NESSUN NUOVO XENO PER 5 MIN', '#e6e0ff');
  }
}
// voci del centro NASA che si aggiungono a quelle di sempre: se ce n'e' almeno una si apre un menu
function nasaExtras(p) {
  const items = [];
  const h = campoHint(p);
  if (h && h[0] !== '!')
    items.push({
      t: 'TRASMISSIONE CAMPO NYX ' + CAMPO_COST + '$ (MOTO X1.2)',
      c: '#b48cff',
      act: () => buyCampo(team[active]),
    });
  if (wakes > 0 && wakeOk())
    items.push({
      t: 'SVEGLIA DEL CAMPO NYX ' + WAKE_COST + '$ (+15 MIN) - ' + wakes + ' DISPONIBILI',
      c: '#ff3df2',
      act: buyWake,
    });
  return items;
}
function openNasaMenu(p, base) {
  const items = nasaExtras(p);
  items.push({ t: base.t, c: '#9fd4ff', act: base.act });
  items.push({ t: 'CHIUDI', c: '#7a6f99' });
  listMenu = { title: 'CENTRO NASA', sub: campoSub(p), items, sel: 0 };
  sfx('menu');
}
function campoSub(p) {
  if (campo.phase === 'charge') return 'CAMPO NYX IN CARICA ' + fmt(campo.t) + ' / ' + fmt(CAMPO_CHARGE);
  return wakes ? 'SVEGLIE: ' + wakes + ' (OGNI 5 MIN RESISTITI SOTTO QUOTA 3)' : 'TRASMISSIONI E SCUDI';
}

// ---------- sveglie: si guadagnano uscendo dai 30 minuti senza vincere ----------
function lowBroken(t) {
  if (meta.tut || t < WAKE_STEP) return;
  const n = Math.floor(t / WAKE_STEP);
  wakes += n;
  sfx('charge');
  msg(
    'RESISTITO ' + fmtL(t) + ' SOTTO QUOTA 3: ' + n + (n > 1 ? ' SVEGLIE' : ' SVEGLIA') + ' DEL CAMPO NYX ALLA NASA',
    '#b48cff',
  );
}
// porta avanti di s secondi i timer del gioco senza far nascere Xeno (gli Xeno restano dove sono)
function skipTimers(s) {
  const r0 = respawnT;
  const p = state === 'play' ? team[active] : null;
  for (let k = 0; k < s && state !== 'end'; k++) {
    const dt = 1;
    meta.gameT += dt * (meta.clk ?? 1);
    meta.realT = (meta.realT || 0) + dt;
    for (const b of team) {
      if (b !== p) updateMate(b, dt);
      else {
        if (b.shield && b.shieldT !== null && (b.shieldT -= dt) <= 0) {
          b.shield = false;
          b.shieldT = null;
        }
        charge(b, dt, b.onFoot || Math.abs(b.v) < 4);
      }
      heal(b, dt);
    }
    garageAutoMed();
    for (const e of enemies) {
      if (e.kind === 'silver') {
        e.spT += dt;
        if (e.spT >= 15 * 60) becomeGold(e);
      } else if (e.kind === 'gold' && e.siegeT > 0 && shops[e.tgt]) {
        e.siegeT += dt;
        if (e.siegeT >= SIEGE_T) conquer(e, shops[e.tgt]);
      }
    }
    if (policeOp) policeOp.t = Math.max(0.01, policeOp.t - dt);
    for (const s2 of shops) {
      s2.cd -= waitDt(dt);
      if (s2.anger > 0) {
        s2.calm += waitDt(dt);
        if (s2.calm >= 900) {
          s2.anger--;
          s2.calm = 0;
        }
      } else s2.calm = 0;
    }
    updateSpecial(dt);
    updateDark(dt);
    updateAmb(dt);
    bondT -= dt;
    if (bondT <= 0) {
      bondT = 60;
      if (bonds.length) {
        money += 40 * bonds.length;
        bonds = bonds.map(x => x - 1).filter(x => x > 0);
      }
    }
    missionT -= dt;
    if (missionT <= 0) {
      missionT = 900;
      newMission();
    }
    churchCD = Math.max(0, churchCD - waitDt(dt));
    if (noSpawnT > 0) noSpawnT = Math.max(0, noSpawnT - dt);
    if (enemies.length < 3) lowT += dt;
    if (campo.phase === 'charge' && p && p.i === NOVA && !p.onFoot && !p.inCar)
      campo.t = Math.min(CAMPO_CHARGE, campo.t + dt);
    if (novaOff()) {
      if (meta.novaOffAt == null) meta.novaOffAt = meta.gameT;
      else if (meta.gameT - meta.novaOffAt >= NOVA_BACK_T) novaBack('SONO PASSATE 2 ORE: NOVA E DI NUOVO DISPONIBILE');
    }
    compact(enemies, e => !e.dead);
    checkEnd();
  }
  respawnT = r0; // nessun rinforzo durante il salto
  if (msgs.length > 6) msgs = msgs.slice(-6);
}

// ---------- aggiornamento (chiamato da update) ----------
function updateCampo(ap, dt) {
  if (ap && ap.nyx) campo.nyxOnce = true;
  if (campo.phase === 'charge') {
    const n = team[NOVA];
    if (n.status !== 'active' || n.onFoot || n.inCar) {
      // e' scesa (o e' andata fuori gioco): la missione fallisce, la trasmissione va ricomprata
      campo.phase = null;
      campo.t = 0;
      sfx('boom');
      msg((n.status !== 'active' ? 'NOVA FUORI GIOCO' : 'NOVA E SCESA DALLA MOTO') + ': CAMPO NYX FALLITO', '#ff4d6d');
      msg('LA TRASMISSIONE VA RICOMPRATA ALLA NASA', '#c9c2e6');
    } else if (n === ap && Math.abs(n.v) > 4) {
      campo.t += dt;
      if (campo.t >= CAMPO_CHARGE) {
        campo.phase = 'back';
        sfx('nitro');
        msg('CAMPO NYX CARICO! NOVA, TORNA IN RIMESSA', '#b48cff');
      }
    }
  } else if (campo.phase === 'back') {
    if (ap && ap.i === NOVA && inGarage(pBody.x, pBody.y)) campoRecall();
  } else if (campo.phase === 'gather') {
    campo.chk -= dt;
    if (campo.chk <= 0) {
      campo.chk = 1;
      campoGather();
    }
  }
}
const CALLED = ['idle', 'returning', 'fetch', 'car'];
function campoRecall() {
  campo.calls = [];
  campo.phase = 'gather';
  campo.chk = 0;
  for (const t of team) {
    if (t.i === NOVA || inMission(t) || !CALLED.includes(t.status)) continue;
    t.campoCall = true;
    campo.calls.push(t.i);
  }
  recallCrew(); // Atlas e Sel scendono dall'auto nera e vanno a piedi alle moto
  for (const i of campo.calls) {
    const t = team[i];
    if (t.status === 'fetch') t.homeAfter = true;
    else if (t.status === 'idle') sendHome(t);
  }
  sfx('switch');
  msg('NOVA RICHIAMA TUTTI I BIKER IN RIMESSA (' + campo.calls.length + ')', '#ff6ec7');
}
// i richiamati rientrano anche col BLOCK o la batteria scarica; al loro arrivo il regalo di Nova
function campoGather() {
  let left = 0;
  for (const i of campo.calls) {
    const t = team[i];
    if (!t.campoCall) continue;
    if (!CALLED.includes(t.status)) {
      t.campoCall = false;
      continue;
    }
    left++;
    if (t.status === 'fetch') t.homeAfter = true;
    else if (t.status === 'idle') {
      const pl = planReturn(t);
      if (pl) {
        t.path = pl.pts;
        t.pi = 0;
        t.status = 'returning';
        t.waitT = 0;
        t.waitCharge = false;
      }
    }
  }
  if (left) return;
  campo.phase = 'done';
  campo.calls = [];
  sfx('cash');
  sfx('nitro');
  msg('NOVA: HO UN REGALO PER I MIEI AMICI PIU FEDELI', '#ff3df2');
  msg('TRASMISSIONE A CAMPO NYX: TUTTE LE MOTO VANNO X1.2', '#b48cff');
  // anche gli Xeno gia' in citta' (non quelli che arriveranno dopo)
  let nx = 0;
  for (const e of enemies)
    if (!e.dead && !e.cz) {
      e.cz = true;
      nx++;
    }
  if (nx) msg('ATTENZIONE: ANCHE I ' + nx + ' XENO IN CITTA VANNO X1.2', '#ff4d6d');
}
// ---------- consegne di Nyx (una sola volta per partita) ----------
// durante la stessa trasformazione Nyx porta 3 fedeli all'ospedale, 3 alla NASA e 3 al centro alieni:
// premio 4 sveglie del Campo Nyx. Se torna Nova prima di finire, le consegne ripartono da zero.
const NYX_DELIV = ['hosp', 'nasa', 'alien'],
  NYX_DELIV_N = 3,
  NYX_DELIV_WAKES = 4;
let nyxDelWarnT = 0;
function nyxDelivery(p, dt) {
  nyxDelWarnT -= dt;
  if (!p || !p.nyx || campo.delivDone || meta.tut || ceremony) return;
  for (const t of NYX_DELIV) {
    if (campo.deliv.includes(t)) continue;
    const s = shops.find(x => x.type === t);
    if (!s || shopOff(s) || dist(pBody.x, pBody.y, s.x, s.y) > 40) continue;
    const fol = enemies
      .filter(e => e.follow && !e.dead && !e.kneel)
      .sort((a, b) => dist(a.x, a.y, s.x, s.y) - dist(b.x, b.y, s.x, s.y));
    if (fol.length < NYX_DELIV_N) {
      if (nyxDelWarnT <= 0) {
        nyxDelWarnT = 3;
        msg('NYX: SERVONO ' + NYX_DELIV_N + ' FEDELI DA CONSEGNARE (' + fol.length + ')', '#b48cff');
      }
      continue;
    }
    for (const e of fol.slice(0, NYX_DELIV_N)) {
      e.dead = true;
      dispersed++;
      freeCaptives(e);
      spark(e.x, e.y, '#b48cff', 14, 80);
      fx.push({ k: 'flash', x: e.x, y: e.y, t: 0, dur: 0.5, r: 30, c: '#b48cff' });
    }
    campo.deliv.push(t);
    sfx('cash');
    msg('NYX CONSEGNA 3 XENO: ' + s.name + ' (' + campo.deliv.length + '/' + NYX_DELIV.length + ')', '#ff3df2');
    if (campo.deliv.length >= NYX_DELIV.length) {
      campo.delivDone = true;
      wakes += NYX_DELIV_WAKES;
      sfx('nitro');
      msg('CONSEGNE DI NYX COMPLETATE: ' + NYX_DELIV_WAKES + ' SVEGLIE DEL CAMPO NYX ALLA NASA', '#ff3df2');
    }
  }
}
// Nyx torna Nova: se non le ha finite, le consegne ripartono da zero
function nyxDelivReset() {
  if (campo.delivDone || !campo.deliv.length) return;
  campo.deliv = [];
  msg('CONSEGNE DI NYX INTERROTTE: RIPARTONO DA ZERO', '#c9c2e6');
}
// velocita' degli Xeno toccati dalla trasmissione
const xenoCampo = e => (e.cz ? CAMPO_MUL : 1);

// ---------- salvataggio ----------
const campoSave = () => ({ ...campo, calls: campo.calls.slice(), deliv: campo.deliv.slice(), wakes });
function loadCampo(d) {
  resetCampo();
  if (!d) return;
  Object.assign(campo, d);
  campo.calls = Array.isArray(d.calls) ? d.calls.slice() : [];
  campo.deliv = Array.isArray(d.deliv) ? d.deliv.slice() : [];
  campo.delivDone = !!d.delivDone;
  wakes = d.wakes || 0;
  delete campo.wakes;
}
