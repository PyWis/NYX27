# New York Xeno (NYX)

> **Sono le 18:00. Gli Xeno sono in città. Hai otto biker, una rimessa e dodici ore di buio.**

![Titolo di NYX](docs/titolo.png)

## La notte è tua. Se riesci a tenerla.

New York è caduta nel neon. Le insegne sfrigolano sotto la pioggia, le sirene tagliano gli incroci
e tra i palazzi corrono gli **Xeno**: motociclisti alieni in tuta acida che vogliono la città entro l'alba.

Tu guidi la **NYX**, l'ultima gang di biker rimasta. Non hai un esercito: hai otto piloti, una rimessa
che ricarica le batterie e una regola sola. **Arrivare vivi alle 06:00.**

![Mezzanotte sotto la pioggia: Akira carica la spada laser](docs/notte-pioggia.png)

### Perché ci perderai la notte

- **Una città nuova a ogni partita.** Isolati, parchi, negozi ed edifici speciali sono generati da zero:
  nessuna notte è uguale alla precedente.
- **Una notte vera, minuto per minuto.** Ogni minuto giocato è un minuto di notte. Il cielo passa dal
  crepuscolo viola al blu della mezzanotte fino al rosa dell'alba, e le strade si illuminano solo di
  fari, lampioni e neon.
- **Pioggia che cambia tutto.** Per metà della notte piove: gocce, spruzzi e insegne riflesse
  sull'asfalto bagnato.
- **Otto biker, otto modi di giocare.** Pistole, doppie spade, frusta, pugni nudi, una moto doppia velocità
  e una dea della notte nascosta. Più due nuovi arrivi (vedi sotto).
- **Batterie NYX, non benzina.** Di notte il sole non c'è: ogni moto si scarica guidando e si ricarica ferma con la carica NYX. Decidi tu quando
  correre, quando fermarti e quando passare il comando a un altro biker.
- **Una città che reagisce.** Rapina un negozio e il negoziante risponde. Esagera e arriva la polizia.
  Abbatti gli agenti, ruba la volante e portala in rimessa per incassare.
- **Mille modi di sopravvivere.** Farmacie, meccanici, ospedale, banca con obbligazioni, centro NASA con
  scudi anti-Xeno, chiesa che ferma i rinforzi, armeria, missioni di consegna ogni 15 minuti.
- **Se cadi, non è finita.** A zero vita uno Xeno ti cattura: hai 30 minuti per dargli la caccia
  e liberare il tuo biker.

![Duello al tramonto](docs/crepuscolo.png)

### I nuovi arrivati

**AKIRA** · *La lama che ferma il tempo.* Moto arancione e spada laser. Tieni premuto l'attacco:
la moto inchioda, la lama si carica per un secondo e poi niente, intorno a lui, resta in piedi.
Un colpo, una strage. Basta sopravvivere a quel secondo.

**MELANIE** · *Non la vedi arrivare. Non la vedi andare via.* Moto gialla, nessuna arma, nessuna paura.
Il suo scudo laser riduce ogni colpo a un graffio (1 di vita) finché resta in sella, la moto corre
una volta e mezza più veloce e le sue rapine passano inosservate 7 volte su 10.

### Pronto in un clic

Niente installazione, niente account, niente download da gigabyte: **un solo file HTML** che gira
offline in qualsiasi browser moderno. Si gioca con tastiera o **gamepad** (grilletti analogici, vibrazione,
simboli Xbox e PlayStation), tasti rimappabili, salvataggio automatico. Grafica pixel-art,
colonna sonora synth generata in tempo reale e opzioni per ridurre i lampeggi.

**Accendi il motore. La città non aspetta.**

---

## Come giocare

Scelto il biker, scegli la **modalità**:

- **Classica:** 1 minuto di gioco = 1 minuto di notte, dalle 18:00 alle 06:00 servono 12 ore.
- **Veloce x4:** l'orologio della notte corre quattro volte più in fretta (la notte dura 3 ore di gioco).
  I rinforzi Xeno restano **uno ogni minuto di gioco**, come in classica: arrivano quindi un quarto degli Xeno.
  I **tempi di attesa si dimezzano** (ricariche, cure, fuori gioco, soste, cooldown di negozi e chiesa...),
  se **Nova** non è disponibile torna dopo **2 ore di orologio** (o la NASA la libera subito per 2500$) e il termine per eliminare gli Xeno è alle **07:00**.
- **Rivincita x2:** dopo una vittoria, per 7 giorni reali, puoi rigiocare la stessa notte con la vita
  di tutti gli Xeno raddoppiata.
- **Tutorial:** una notte guidata in 10 passi (guida, mappa, radar, primo Xeno, scendere e risalire,
  farmacia, farmaco, rimessa, cambio biker). L'orologio è fermo, non si cade e non tocca il salvataggio.

- **File unico:** apri `NYX.html` nel browser (funziona offline, basta un doppio clic).
- **Versione a moduli:** apri `index.html` (carica i file in `js/`).

Il salvataggio e le impostazioni restano nel browser.

## Comandi

| Azione | Tastiera (predefinito) | Gamepad (Xbox / PlayStation) |
|---|---|---|
| Accelera / frena | ↑ ↓ oppure W S | RT / LT (R2 / L2), analogici |
| Sterza / cammina | ← → oppure A D | Stick sinistro |
| Attacco / pugno | Spazio | A (✕) |
| Scendi / sali | Z | B (○) |
| Interagisci | E | X (□) |
| Nitro | X | Y (△) |
| Cambia arma / cambia biker | Q / Tab | LB / RB (L1 / R1) |
| Farmaco / consegna farmaci | F / C | Croce ↑ / ↓ |
| Radar negozi / richiama | V / R | Croce ← / → |
| Mappa | G | Select (Share) |
| Pausa | P o Esc | Start (Options) |
| Opzioni e rimappatura | O | Select dalla pausa |
| Schermo intero | B o doppio clic | — |

Tutti i tasti si rimappano da **Opzioni → Rimappa i tasti** (due tasti per azione).
Nelle opzioni ci sono anche volumi, "riduci lampeggi", effetto CRT, effetti grafici (alti/bassi), scosse della camera e vibrazione.

## Biker

Zephyr, Atlas, Caspian, Vesper, Sel, Nova e due nuovi:

- **Akira** (moto arancione): spada laser. Tieni premuto l'attacco, la moto si ferma,
  carica per 1 secondo e colpisce tutto intorno con un colpo mortale.
- **Melanie** (moto gialla): nessuna arma. Scudo laser (in moto ogni colpo toglie 1 di vita),
  moto x1.5, rapina furtiva: 70% di possibilità che non ci siano conseguenze.

In armeria due biker qualsiasi che arrivano in coppia (anche Zephyr e Vesper) possono allenarsi insieme:
+2 danni ad armi e pugni. Il matrimonio di Zephyr e Vesper in chiesa porta **tutte** le moto a x1,2.

**Atlas e Sel** comprano in armeria le **doppie pistole** (5000$ a testa, si usano solo sull'auto) e, portando un'auto della polizia
rubata da un meccanico, dopo un'ora ricevono l'**auto nera**: ci salgono in due, sommano la vita e combattono
insieme (vedi `FUNZIONI.md`, §8).

## Poteri speciali

- **Tutti i biker:** **Shift + Tab** (gamepad: L3) cambia biker e fa rientrare in rimessa quello lasciato,
  invece di farlo restare fermo dov'è. Il viaggio consuma la batteria: se finisce, il biker si ferma a ricaricare.
  Attenzione: chi lo inseguiva entro 50 metri continua a combatterlo anche dopo il cambio (da 50 a 150 metri
  la probabilità che lasci l'inseguimento sale dell'1% al metro). Se uno Xeno passa entro 50 metri da un biker
  lasciato in città, il biker lampeggia sul radar per 3 secondi.
- **Akira al centro NASA:** può comprare solo il **radar avanzato** (10000$, vale per tutto il team).
  **V** ora ha tre stati: radar negozi → radar avanzato → spento. Il radar avanzato apre una lista e segue
  un solo obiettivo: uno Xeno, la missione pacco, un edificio comune (il più vicino) o un edificio unico.
- **Melanie al commissariato:** vede la **lista della rabbia** dei negozi e può avviare la missione automatica
  **RAPINALI TUTTI!**: visita da sola tutti i negozi (intanto non si può giocare con lei). Al rientro +2000$,
  rabbia +1 in tutti i negozi, Melanie a 1 di vita e arresto (1 ora) con probabilità 20% per ogni negozio con rabbia
  sopra 3 (100% = arresto sicuro).
- **Nova al centro alieni:** diventa Nyx e proclama una **tregua** di 15 minuti (5000$, una volta ogni ora):
  nessuno attacca nessuno. Intanto Nova torna Nova con 1 di vita, resta al centro alieni e non è giocabile;
  se gli Xeno sono 15 o più non ne arrivano altri. La tregua libera i biker rapiti, che però restano
  **prigionieri nello stadio per 1 ora**.
- **Caspian in rimessa:** **R** dà il comando **BLOCK**: per 30 minuti nessun biker rientra da solo in rimessa
  (vanno comunque a recuperare la loro moto).
- **Melanie dai meccanici:** a piedi ruba le batterie elettriche (-50 vita a furto). Se rapina tutti i meccanici
  entro 30 minuti le batterie di tutto il team durano 5 minuti e la ricarica in rimessa diventa x3.
- **Nova al centro NASA (Campo Nyx):** dalle 23:00, se Nova è già stata Nyx, compra la trasmissione a **Campo Nyx**
  (2500$) e la carica andando in moto 10 minuti senza scendere (batteria bloccata, niente cambio biker): se scende o va
  fuori gioco la missione fallisce e va ricomprata. Al rientro richiama tutti i biker, anche quelli bloccati fuori, e
  regala a tutte le moto **x1,2**; anche gli Xeno in gioco in quel momento (non i successivi) vanno x1,2.
- **Sveglia del Campo Nyx:** uscendo senza vittoria dai 30 minuti sotto quota 3 dopo almeno 5 minuti, si guadagna
  una sveglia ogni 5 minuti resistiti: al centro NASA (1000$) porta avanti tutti i timer di 15 minuti senza nuovi Xeno.
  Servono almeno 5 Xeno in città: se sono meno ne arrivano 5 e poi, dopo la sveglia, 5 minuti senza rinforzi.
- **Nyx e i farmaci:** Nyx non può avere farmaci: alla trasformazione ognuno diventa +10 di vita, e un farmaco in corso
  le dà il 10% della vita massima (mai oltre il massimo). Niente farmacia e niente ospedale per Nyx.
- **Consegne di Nyx:** una volta per partita, nella stessa trasformazione, Nyx porta 3 fedeli all'ospedale, 3 alla NASA
  e 3 al centro alieni: premio **4 sveglie del Campo Nyx**.
- **Caspian e l'auto nera:** salito in auto non è giocabile e si continua con un altro biker: Caspian la riporta da solo
  a Times Square, poi recupera a piedi la sua moto e rientra in rimessa.

## Ritratti artistici

Metti nella cartella `image/` (accanto a `NYX.html`) un file `<nome>.png` per biker, ad esempio `image/sel.png`
o `image/nyx.png` per Nyx: sostituisce il ritratto pixel nell'HUD e nella scelta del biker. Senza file resta quello pixel.

## Lo stadio di baseball

Ogni città ha uno stadio con 3 entrate. Con **3 biker dentro** (dalle 20:00, dalle 00:00 e dalle 05:00, al massimo
3 volte) **12 Xeno della città si radunano allo stadio** (se non ci sono, rinforzi uno ogni 5 secondi; per i primi
5 minuti in città non arriva nessun altro rinforzo) ed entrano
da tutte le entrate: si combatte quando sono dentro tutti e 12. Si gioca solo con quei 3 biker, chi cade è
rapito. Tutti i 12 abbattuti: l'auto medica del centro alieni li riporta in rimessa, rapporto alieni + 2000$.
Almeno 9 o almeno 6 abbattuti: Nova deve correre allo stadio (10 o 5 minuti) e restare in ostaggio (1 o 2 ore).
Meno di 6: tre Xeno escono con gli ostaggi (3 minuti per liberarli) e gli altri si fondono in due Xeno Rossi.
Dettagli in [FUNZIONI.md](FUNZIONI.md).

## La città

Accanto alla rimessa, sul lato ovest, ci sono **Times Square** (piazza pedonale tra grattacieli pieni di neon)
e **Central Park** (un parco grande con il lago).

## Xeno speciali

- **Xeno Rosso** (dopo 30 minuti, 1 rinforzo su 10): vita 40, va alla rimessa e non se ne allontana più di 200 m.
  Se 3 Xeno Rossi si riuniscono davanti alla rimessa si fondono in uno **Xeno Silver** che rapisce 2 biker in
  rimessa: 10 minuti per abbatterlo e liberarli.
- **Xeno Silver** (dopo 90 minuti, 1 rinforzo su 30): vita 90, velocità x1.5, libero di girare per la città.
- **Xeno Gold:** uno Silver che resta in città 15 minuti diventa Gold (velocità x2.5, ignora la tregua) e assedia
  l'edificio unico più vicino. Dopo 30 minuti di assedio l'edificio è fuori uso per 1 ora e il Gold passa al
  successivo; la chiesa è sempre l'ultima. Se cade anche la chiesa è game over.

## Struttura del codice

| File | Contenuto |
|---|---|
| `js/core.js` | costanti, utilità, font bitmap, testo, icone |
| `js/data.js` | roster dei biker, tipi di negozio |
| `js/city.js` | generazione della città, collisioni, percorsi |
| `js/art.js` | texture, sprite, edifici, rotazioni pre-calcolate |
| `js/audio.js` | effetti, musica, pioggia, volumi |
| `js/input.js` | tastiera rimappabile, gamepad, impostazioni |
| `js/game.js` | stato, salvataggio, squadra, negozi (tabella dati), aggiornamento |
| `js/ai.js` | Xeno e polizia |
| `js/special.js` | Xeno Rosso/Silver/Gold, tregua, RAPINALI TUTTI!, radar avanzato, BLOCK, colpo delle batterie |
| `js/stadium.js` | stadio di baseball: missione dell'assedio, ostaggi, auto medica |
| `js/tutorial.js` | tutorial passo passo |
| `js/render.js` | mondo, edifici 3D, luci notturne, meteo, segni a terra |
| `js/hud.js` | HUD, menu, titolo, opzioni |
| `js/main.js` | loop a timestep fisso |

Dopo una modifica ai file in `js/` rigenera il file unico:

```bash
node tools/build.js
```

## Test

Il test apre il gioco in Chromium con Playwright e controlla la scelta della modalità, l'orologio x1/x4,
i rinforzi, salvataggio e caricamento, l'alba, tutti i passi del tutorial, 5 minuti di simulazione
senza errori JavaScript e che `NYX.html` sia allineato ai file in `js/`.

```bash
npm install   # una volta sola (Playwright); poi: npx playwright install chromium
npm test      # rigenera NYX.html ed esegue tests/run.js
node tests/run.js --modules   # stesso test sulla versione a moduli (index.html)
```
