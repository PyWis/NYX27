# New York Xeno (NYX): tutte le funzioni del gioco

Guida completa alle regole e alle meccaniche. I valori sono quelli del codice (`js/`).

---

## 1. Obiettivo e fine partita

La notte parte alle **18:00** e scorre solo mentre giochi. L'alba arriva alle **06:00**.
Dopo la scelta del biker si sceglie la modalità:

| Modalità | Orologio | Durata della notte | Rinforzi Xeno |
|---|---|---|---|
| **Classica** | 1 minuto di gioco = 1 minuto di notte | 12 ore | 1 ogni minuto di gioco |
| **Veloce x4** | 1 minuto di gioco = 4 minuti di notte | 3 ore | 1 ogni minuto di gioco (non accelera) |
| **Tutorial** | fermo alle 18:00 | — | nessuno |
| **Rivincita x2** | come la notte vinta | come la notte vinta | come la notte vinta, ma Xeno con **vita x2** |

In modalità veloce accelera solo l'orologio: tutto ciò che dipende dall'ora (stadio alle 20:00, 00:00 e 05:00,
Xeno Rosso dopo 30 minuti di notte, Silver dopo 90, cielo, pioggia, alba) arriva prima. Gli altri tempi
(catture, tregua, BLOCK, missioni, "Xeno sotto quota 3 per 30 minuti") restano in minuti di gioco.
La modalità resta nel salvataggio; nell'HUD accanto all'ora compare **X4**.

Regole in più della modalità veloce:
- **Tempi di attesa dimezzati:** ricarica delle batterie (moto e auto nera), cure (farmaco, rimessa, ospedale),
  fuori gioco (ferito, arrestato, fuggito, Nyx esausta, ostaggio), sosta dei biker in strada prima di rientrare,
  pausa dei negozi tra una rapina e l'altra e calo della rabbia, negozi fuori uso, preghiera in chiesa,
  attesa della tregua di Nova, costruzione dell'auto nera. Scadenze e durate (catture, missioni, scudi,
  protezione della chiesa, rinforzi) restano come sono.
- **Nova torna dopo 2 ore:** Nova si sceglie normalmente. Se non è disponibile (rapita, fuori gioco, arrestata,
  ostaggio nello stadio, in cura, in ospedale, sull'auto medica, a piedi verso la moto) dopo **2 ore di orologio**
  torna in rimessa con almeno 30 di vita. Da rapita non muore: allo scadere delle 2 ore viene liberata.
  Al **centro NASA** chiunque può liberarla subito per **2500$** ("LIBERA NOVA"). La tregua al centro alieni
  non conta, perché è una sua scelta; se muore resta morta.
- **Termine alle 07:00:** dall'alba (06:00) niente più rinforzi, ma si perde solo se alle **07:00**
  ci sono ancora Xeno in città (in classica resta alle 06:15).

**Rivincita x2:** vincere una partita (non già una rivincita) sblocca per **7 giorni reali** la voce
**RIVINCITA X2** nel menu delle modalità: si rigioca la stessa città, nella stessa modalità, con la vita di
tutti gli Xeno (normali, speciali, stadio) raddoppiata. Nell'HUD compare **X2**. Vincere la rivincita non
rinnova i 7 giorni; una nuova vittoria normale sì.

**Tutorial:** 10 passi guidati (guida, mappa G, radar V, abbattere uno Xeno, scendere e risalire con Z,
comprare un farmaco con i 100$ regalati, usarlo con F, tornare in rimessa, cambiare biker con Tab).
Non si va a 0 di vita, non c'è game over e non viene scritto il salvataggio.

**Vittoria**
- Alle 06:00 o dopo, in città non resta nessuno Xeno.
- Gli Xeno restano sotto quota 3 per 30 minuti di fila.

**Sconfitta**
- Tutti i biker sono morti.
- Alle 06:15 ci sono ancora Xeno in città.
- Gli Xeno arrivano a quota 20 e in 1 minuto non riesci ad abbatterne uno.
- Lo Xeno Gold abbatte tutti gli edifici unici (la chiesa è l'ultima).

Mentre Nyx è attiva non si va in game over per il tempo (il conto dei 20 Xeno si ferma a 1 secondo).

---

## 2. Comandi

Tutti i tasti si rimappano da **Opzioni → Rimappa i tasti** (due tasti per azione).

| Azione | Tastiera | Gamepad Xbox | Gamepad PlayStation |
|---|---|---|---|
| Accelera / frena | ↑ ↓ oppure W S | RT / LT (analogici) | R2 / L2 |
| Sterza / cammina | ← → oppure A D | Stick sinistro | Stick sinistro |
| Attacco / pugno | Spazio | A | ✕ |
| Scendi / sali | Z | B | ○ |
| Interagisci | E | X | □ |
| Nitro | X | Y | △ |
| Cambia arma | Q | LB | L1 |
| Cambia biker | Tab | RB | R1 |
| **Cambia biker e fai rientrare quello lasciato** | **Shift + Tab** | **L3** | **L3** |
| Usa farmaco | F | Croce ↑ | Croce ↑ |
| Consegna farmaci alla rimessa | C | Croce ↓ | Croce ↓ |
| Radar | V | Croce ← | Croce ← |
| Richiama in rimessa (leader) / BLOCK (Caspian) | R | Croce → | Croce → |
| Mappa | G | Select | Share |
| Pausa | P o Esc | Start | Options |
| Opzioni | O | Select dalla pausa | Share dalla pausa |
| Schermo intero | B o doppio clic | — | — |
| Musica on/off | M | — | — |
| Audio on/off | N | — | — |

I suggerimenti a schermo mostrano i tasti del dispositivo che stai usando (tastiera, Xbox o PlayStation).

---

## 3. I biker

Si parte scegliendo un biker. Gli altri aspettano in rimessa e prendono il comando quando cambi biker.

| Biker | Moto | Arma | Pugni | Particolarità |
|---|---|---|---|---|
| **Zephyr** (leader) | rossa | Pistola: 10 danni, ricarica 0,6 s, lunga gittata | 2 | Può richiamare tutti dalla rimessa; centro alieni |
| **Atlas** | verde | Doppia spada: 3 danni, raggio 26, ricarica 0,3 s | 2 | **Doppie pistole** (5000$); **auto nera** con Sel |
| **Caspian** | bianca | nessuna | 3 | Moto **x2**; notte veloce (vedi §11); **BLOCK** dalla rimessa; riporta l'auto nera a Times Square (intanto non è giocabile) |
| **Vesper** (leader) | blu | Pistola rapida: 8 danni, ricarica 0,3 s, gittata corta | 2 | Può richiamare tutti; centro alieni; matrimonio |
| **Sel** | nera e viola | Frusta: 4 danni, raggio 44, ricarica 0,5 s | 2 | **Doppie pistole** (5000$); **auto nera** con Atlas |
| **Nova** | rosa | nessuna | 1 | Diventa **Nyx** in chiesa; **tregua** al centro alieni; **Campo Nyx** al centro NASA |
| **Akira** | arancione | Spada laser: colpo mortale, raggio 36, carica 1 s | 2 | **Radar avanzato** al centro NASA |
| **Melanie** | gialla | nessuna | 2 | Scudo laser, moto x1,5, rapina furtiva, **RAPINALI TUTTI!**, **colpo delle batterie** |

**Spada laser (Akira):** tieni premuto l'attacco. La moto frena fino a fermarsi e la lama carica per 1 secondo,
poi colpisce a morte tutto quello che ha intorno (Xeno e agenti).

**Scudo laser (Melanie):** finché è in sella ogni colpo le toglie solo 1 di vita.
**Rapina furtiva:** 70% di probabilità che la rapina non abbia conseguenze.

---

## 4. Guida, batteria e vita

- **Batteria (carica NYX):** di notte le moto non si ricaricano col sole: la ricarica da fermo ha l'etichetta **NYX**. 3:00 di autonomia (5:00 dopo il colpo delle batterie di Melanie). Si scarica solo quando la moto si muove.
- **Ricarica da fermo:** +10 secondi ogni 30 secondi fermo in strada, ogni 15 secondi in rimessa (x2; ogni 10 secondi, x3, dopo il colpo delle batterie).
- Con la batteria a zero la moto non accelera: fermati per la carica NYX o scendi a piedi.
- **A piedi:** si cammina e si tira di pugni. Per risalire devi tornare vicino alla moto.
- **Vita:** 100 di base (si alza fino a 250 con le donazioni in ospedale). In rimessa si recuperano +2 di vita al minuto.

### Biker non attivi
- Un biker lasciato in strada resta **fermo** da 3 a 10 minuti, poi torna da solo in rimessa se la batteria basta
  (altrimenti aspetta di ricaricarsi).
- **Shift + Tab:** cambi biker e quello lasciato parte subito verso la rimessa. Il viaggio consuma batteria:
  se finisce, si ferma a ricaricare e poi riparte.
- **Tab a piedi:** se il biker lasciato è a piedi (o su un'auto della polizia rubata) non torna di colpo in sella:
  raggiunge **a piedi** la sua moto per recuperarla (nel roster "VA MOTO"). Con Shift + Tab, recuperata la moto,
  parte verso la rimessa.
- **Richiamo (R):** Zephyr o Vesper, dalla rimessa, richiamano tutti i biker fermi in strada.
- **Tab sotto attacco:** se cambi biker mentre Xeno o polizia **lo inseguono**, chi è entro **50 metri** continua a
  combattere il biker lasciato come se fosse giocante (spara, colpisce, lo cattura o lo arresta). Da **50 a 150 metri**
  la probabilità che lascino l'inseguimento sale dell'**1% per ogni metro** oltre i 50 (a 100 metri 50%, a 150 metri 100%);
  oltre i 150 metri lo lasciano. Smettono se il biker rientra in rimessa o si allontana oltre 150 metri; se riprendi
  quel biker tornano a inseguire te.
- **Segnale radar:** quando uno Xeno passa entro **50 metri** da un biker lasciato in città, il biker lampeggia in rosso
  sulla minimappa (e sulla mappa grande) per **3 secondi**.
- **BLOCK (R):** Caspian, dalla rimessa, dà il comando BLOCK: per **30 minuti** nessun biker rientra in rimessa
  per decisione propria (restano fermi dove li hai lasciati). Vanno comunque a recuperare la loro moto
  (dopo ospedale o cure). Shift + Tab e il richiamo dei leader funzionano ancora. R di nuovo annulla il BLOCK.

---

## 5. Cosa succede quando un biker va a 0 di vita

| Causa | Conseguenza |
|---|---|
| Xeno | **Catturato:** hai 30 minuti per abbattere lo Xeno che lo tiene, altrimenti muore. Il 20% delle volte scappa e torna in rimessa dopo 3 minuti con 1 di vita. Nella missione stadio è rapito sempre (100%). |
| Polizia | **Arrestato:** fuori gioco 1 ora (oppure paghi la cauzione). |
| Negoziante | **Ferito:** fuori gioco 30 minuti. |
| Nyx consumata | **Esausta:** fuori gioco 30 minuti. |

Il comando passa al biker disponibile successivo. Se non ce n'è nessuno si aspetta il primo pronto.

---

## 6. Oggetti

| Oggetto | Dove | Costo | Effetto |
|---|---|---|---|
| Farmaco | Farmacia | 100$ | +25 vita al minuto fino al pieno (max 3 a testa). Si possono consegnare alla rimessa (C), che li usa da sola sul biker più ferito. Nyx non li può comprare né usare. |
| Elettronitro | Meccanico | 50$ | Velocità x2 per 20 secondi (max 5). |
| Scudo NASA | Centro NASA | 500$ | Blocca le armi degli Xeno (non i pugni) per 20 minuti dal primo colpo. |
| Moto potenziata | Negozio moto | 5000$ | Velocità x1,6 per sempre (Caspian x1,2). |
| Seconda arma | Armeria | 10000$ | L'arma di un collega, si cambia con Q. |
| Doppie pistole | Armeria (solo Atlas e Sel) | 5000$ a testa | **Solo per l'auto nera**, non si usano in moto: a bordo il compagno spara 2 colpi da 5 danni ogni 0,4 s. Finché l'auto nera non è stata fatta Atlas e Sel in armeria comprano solo queste; dopo possono comprare una seconda arma qualsiasi (10000$) da usare in moto. |
| Obbligazione | Banca | 1000$ | +40$ al minuto per 30 minuti. |
| Trasmissione a Campo Nyx | Centro NASA (solo Nova, dalle 23:00) | 2500$ | Tutte le moto x1,2 (vedi §8). |
| Sveglia del Campo Nyx | Centro NASA | 1000$ | Tutti i timer avanti di 15 minuti, senza nuovi Xeno; servono almeno 5 Xeno in città (vedi §8). |
| Radar avanzato | Centro NASA (solo Akira) | 10000$ | Per tutto il team (vedi §8). |

---

## 7. Negozi ed edifici

La città ha 5 farmacie, 5 meccanici, 20 negozi e 8 edifici unici, generati a caso a ogni partita.
Ci si interagisce con **E**.

### Negozi comuni: rapina
- Si rapina **a piedi**. Il bottino va da 30 a 120$; il 10% delle volte è un **colpo grosso** (x4).
- Dopo una rapina il negoziante ti tiene d'occhio per 20 secondi.
- Il negoziante reagisce con 10 / 20 / 30 / 40 / 60 danni, in base alla sua **rabbia** (da 0 a 5).
- Ogni rapina alza la rabbia di 1. La rabbia scende di 1 ogni 15 minuti senza rapine.
- Melanie: 70% di rapine senza nessuna conseguenza.

### Polizia
- Le pattuglie dipendono dalla rabbia dei negozi:
  - somma della rabbia sopra 2: 1 auto;
  - negozi con rabbia 3 o più: 1 auto per negozio, fino a 5;
  - almeno un negozio con rabbia 4 o più: 6 auto.
- Gli agenti scendono, sparano (5 danni) e ti arrestano se restano a contatto per 1,2 secondi mentre sei a piedi o lento.
- Abbattuti i 2 agenti puoi **rubare l'auto** (E, a piedi):
  - portata in **rimessa**: da 200 a 400$ (l'auto resta lì 15 minuti);
  - portata al **commissariato**: 30% di probabilità che la polizia catturi 10 Xeno (uno ogni 12 secondi),
    altrimenti vieni arrestato per 5 minuti.

### Edifici unici

| Edificio | Funzioni |
|---|---|
| **Chiesa** | Nessun nuovo Xeno per 10 minuti (ogni ora). Zephyr presente e poi Vesper: **matrimonio** (10000$, **tutte le moto** del team vanno x1,2). Zephyr lasciato in chiesa (Tab) aspetta Vesper senza tornare in rimessa; il matrimonio si fa anche mentre la chiesa è in attesa della prossima preghiera. Nova che ci arriva diventa **Nyx**. |
| **Commissariato** | Cauzione 1000$ per liberare un arrestato. Auto della polizia rubata (vedi sopra). **Melanie:** lista della rabbia e RAPINALI TUTTI! |
| **Centro NASA** | Scudo anti-Xeno 500$. **Akira:** solo radar avanzato 10000$. **Caspian:** notte veloce. **Nova:** trasmissione a Campo Nyx. **Tutti:** sveglie del Campo Nyx. Se c'è un'offerta del Campo Nyx, E apre un menu. |
| **Ospedale** | Ricovero gratis, +10 vita al minuto, un biker alla volta. 3 farmaci donati da 2 biker diversi danno +25 vita massima a tutto il team (fino a 250). |
| **Negozio moto** | Moto x1,6 (Caspian x1,2) per 5000$. |
| **Armeria** | Seconda arma per 10000$ (Atlas e Sel: prima le **doppie pistole** per 5000$, solo per l'auto nera; fatta l'auto, una seconda arma qualsiasi). Due biker qualsiasi (anche Zephyr e Vesper) che arrivano **in coppia** si **allenano** insieme: +2 danni ad armi e pugni. Il primo resta fermo davanti all'armeria, il secondo arriva e preme E. |
| **Banca** | Obbligazioni. |
| **Centro alieni** | **Zephyr/Vesper:** 25$ per ogni Xeno abbattuto dall'ultima visita; con 10 o più arriva l'**auto medica** (3 farmaci alla rimessa e ricovero del biker più ferito). **Nova:** tregua. |
| **Meccanico** (Melanie a piedi) | **Colpo delle batterie** (vedi §8). In moto Melanie compra il nitro come tutti. |

Un edificio conquistato dallo Xeno Gold resta **fuori uso per 1 ora**.

### Missioni pacco
Ogni 15 minuti un negozio cerca un corriere. Prendi il pacco e consegnalo al negozio indicato entro 15 minuti:
100$, +50 se la distanza supera il 75% della mappa, altri +50 oltre il 100%.

---

## 8. Poteri speciali dei biker

### Nyx, la dea della notte (Nova in chiesa)
- Nova che arriva in chiesa (se è passata un'ora dall'ultimo uso della chiesa) diventa **Nyx**: moto x2,
  batteria infinita, -10 vita al minuto.
- Gli Xeno entro 50 metri diventano suoi **fedeli** e la seguono.
- Portala in **rimessa**: i fedeli si inginocchiano e **spariscono**, e ogni altro biker riceve +5 di vita per ogni Xeno sparito.
- Se Nyx si consuma prima di arrivare in rimessa resta fuori 30 minuti. Con Nyx attiva non si può cambiare biker.
- **Niente farmaci:** Nyx non può avere farmaci né essere sotto farmaci. Alla trasformazione ogni farmaco che Nova
  ha con sé diventa **+10 di vita**; se un farmaco era in corso Nyx riceve subito il **10% della vita massima**
  (senza mai superare la vita massima).
  Nyx non può comprare né usare farmaci e non può usare l'ospedale (ricovero e donazioni).
- **Consegne di Nyx (una sola volta per partita):** durante la **stessa trasformazione** Nyx porta **3 fedeli**
  all'**ospedale**, 3 al **centro NASA** e 3 al **centro alieni** (basta arrivare davanti all'edificio con almeno 3 fedeli:
  spariscono). Fatte tutte e tre: **4 sveglie del Campo Nyx** da comprare alla NASA. Se torna Nova prima di finire,
  le consegne ripartono da zero alla trasformazione successiva.

### Tregua di Nyx (Nova al centro alieni)
- Costa **5000$**, si può usare **una volta ogni ora**.
- Per **15 minuti** nessuno attacca nessuno: gli Xeno non inseguono e i tuoi colpi non li feriscono.
  Lo **Xeno Gold non rispetta la tregua**.
- Nova torna Nova con **1 di vita**, resta vicino al centro alieni e non è giocabile. Alla fine della tregua rientra da sola.
- Durante la tregua, se gli Xeno sono **15 o più** non ne arrivano altri.
- La tregua **libera gli ostaggi**: tutti i biker rapiti (anche quelli dello stadio o dello Xeno Silver) tornano liberi
  ma restano **prigionieri nello stadio per 1 ora**, poi rientrano in rimessa.

### Colpo delle batterie (Melanie dai meccanici)
- Melanie **a piedi** davanti a un meccanico (E) gli ruba le batterie elettriche. Ogni furto le toglie **50 di vita**
  (a 0 è ferita, fuori 30 minuti).
- Il primo furto fa partire il tempo: se rapina **tutti i meccanici entro 30 minuti**:
  - le batterie di **tutto il team** durano **5 minuti** (invece di 3);
  - la ricarica in rimessa diventa **x3** (+10 secondi ogni 10 secondi).
- Se i 30 minuti scadono il colpo fallisce e si riparte da zero. In moto Melanie compra il nitro come gli altri.

### Auto nera (Atlas e Sel)
- **Requisito:** Atlas e Sel hanno tutti e due le **doppie pistole** (armeria, 5000$ a testa). Le doppie pistole
  **non si usano in moto**, servono solo a bordo. Una volta fatta l'auto, Atlas e Sel possono comprare in armeria
  una seconda arma qualsiasi (10000$) da usare in moto.
- **Officina:** Atlas o Sel porta un'**auto della polizia rubata** da un **meccanico**. Il meccanico monta carrozzeria
  e motore elettrico: dopo **1 ora** l'auto nera è pronta, **parcheggiata a Times Square**. Se ne costruisce una sola.
- **Si sale a piedi e in due:** chi guida arriva a piedi all'auto e preme **E**; il compagno deve essere fermo vicino
  all'auto (lasciato con Tab) oppure in rimessa se l'auto è a Times Square. Le moto restano dove sono.
- **Vita in comune:** a bordo la vita di Atlas e Sel **si somma** (fino al doppio della vita massima).
  Quando scendono ognuno ha **metà della vita complessiva**.
- **Armi:** chi guida spara con l'auto (attacco): **2 colpi, 7 danni, ricarica 0,5 s, raggio 30**.
  Il compagno spara da solo con le doppie pistole allo Xeno più vicino.
- **Autonomia:** 8 minuti di guida. Da ferma si ricarica: **8 minuti a Times Square**, **1 ora** se lasciata altrove.
- **Z:** scendono tutti e due; chi guida torna a piedi alla sua moto, il compagno va a piedi alla sua.
  **Tab:** l'auto si ferma e restano a bordo (riprendendo Atlas o Sel si torna al volante).
  **Shift + Tab:** scendono e vanno a piedi alle moto.
- **Richiamo (R)** di Zephyr o Vesper: Atlas e Sel scendono dall'auto e vanno **a piedi alle loro moto**.
- **Caspian** può guidarla **solo per riportarla a Times Square**: arriva a piedi all'auto e preme **E**.
  Da quel momento **non è giocabile**: il comando passa a un altro biker e Caspian guida da solo fino a
  Times Square (senza consumare l'auto), la lascia lì, torna **a piedi** alla sua moto e la riporta in rimessa.
  Nel roster compare "AUTO NERA" finché non è a piedi ("VA MOTO").
- Se a bordo la vita arriva a 0, chi guida subisce la sorte normale e il compagno scende con 1 di vita.

### Trasmissione a Campo Nyx (Nova al centro NASA)
- Dalle **23:00**, se Nova si è trasformata in **Nyx almeno una volta**, Nova al centro NASA compra
  la trasmissione a **Campo Nyx** per **2500$** (una sola per partita).
- Va comprata **in sella**. Poi Nova deve **caricarla** andando in moto per **10 minuti** (il tempo conta solo in
  movimento) **senza scendere**: non si può cambiare biker e la **batteria della moto è bloccata** (non scende e non
  si ricarica). Se scende, sale su un'auto o va fuori gioco la **missione fallisce** e la trasmissione va
  **ricomprata** (altri 2500$).
- Carico il campo, **al rientro in rimessa** Nova **richiama tutti i biker** in strada, anche quelli bloccati fuori
  (BLOCK di Caspian, batteria scarica, Atlas e Sel sull'auto nera): rientrano senza consumare batteria.
- Quando sono arrivati tutti Nova dice che ha **un regalo per i suoi amici più fedeli**: la trasmissione a
  Campo Nyx velocizza **tutte le moto x1,2** (si somma al matrimonio). Ma la trasmissione arriva anche agli
  **Xeno in gioco in quel momento**: vanno anche loro **x1,2** (non quelli che arrivano dopo).

### Sveglia del Campo Nyx (centro NASA)
- Si guadagna resistendo nel periodo dei **30 minuti con meno di 3 Xeno**: se se ne esce **senza la vittoria**
  dopo almeno **5 minuti**, si ottiene **una sveglia ogni 5 minuti** resistiti (calcolate all'uscita).
- Ogni sveglia si compra al centro NASA per **1000$** (da qualsiasi biker, non durante la missione stadio).
- **Effetto:** tutti i timer vanno avanti di **15 minuti di gioco** (orologio della notte, ricariche, cure, fuori gioco,
  catture, cooldown, scudi, missioni, Xeno Silver e assedio del Gold...), **senza far nascere nuovi Xeno**
  (il prossimo rinforzo resta dov'era). Gli Xeno restano fermi dove sono.
- **Almeno 5 Xeno in città:** se all'acquisto sono meno di 5, prima arrivano **5 nuovi Xeno**,
  poi parte la sveglia e per **5 minuti non arrivano rinforzi** (così il salto non regala la vittoria sotto quota 3).

### Radar avanzato (Akira al centro NASA)
- Costa **10000$** e vale per **tutto il team**. Akira al centro NASA può comprare solo questo.
- **V** ha tre stati: **radar negozi** (farmacia, meccanico e negozio più vicini) → **radar avanzato** → **spento**.
- Il radar avanzato apre una lista da cui scegli **un solo obiettivo**:
  - i 3 Xeno più vicini e gli Xeno speciali in città;
  - la missione pacco;
  - la farmacia, il meccanico o il negozio più vicino;
  - uno qualsiasi degli edifici unici;
  - la rimessa.
- Una freccia arancione sulla bussola e sulla minimappa indica l'obiettivo, con la distanza.

### RAPINALI TUTTI! (Melanie al commissariato)
- Al commissariato Melanie vede la **lista della rabbia** di tutti i negozi e il rischio di arresto già calcolato.
- Avviata la missione, Melanie visita **da sola tutti i negozi** (sempre il più vicino) e poi torna in rimessa.
  Intanto non è giocabile.
- Al rientro:
  - **+2000$**;
  - la rabbia sale di **1** in tutti i negozi;
  - Melanie resta con **1 di vita**;
  - viene **arrestata** (1 ora) con probabilità del **20% per ogni negozio con rabbia sopra 3**: con 5 negozi o più è sicuro.

---

## 9. Lo stadio di baseball

Ogni città ha uno **stadio di baseball** (a nord o a sud della rimessa) con tribune e **3 entrate** (A ovest, B nord, C est).
I biker possono entrarci con la moto o a piedi.

### Come parte la missione
- Servono **3 biker dentro lo stadio**: quello che guidi più due lasciati fermi sul campo (Tab). Il BLOCK di Caspian aiuta:
  i biker lasciati lì non tornano da soli in rimessa.
- Si può fare **al massimo 3 volte**: la prima dalle **20:00**, la seconda dalle **00:00**, la terza dalle **05:00**.
- Per i **primi 5 minuti** della missione in città non arrivano **rinforzi** (il rinforzo di ogni minuto salta);
  arrivano solo gli Xeno che servono allo stadio.
- Parte la missione: **non nascono Xeno nuovi**, sono gli **Xeno già in città** (i 12 più vicini, non gli speciali)
  a radunarsi davanti alle 3 entrate. Se in città ce ne sono meno di 12 arrivano **rinforzi veloci, uno ogni 5 secondi**,
  che vanno anch'essi allo stadio.
- Quando sono arrivati tutti e 12 **entrano da tutte e tre le entrate**. I biker devono **aspettare**: finché i 12 Xeno
  non sono tutti dentro lo stadio non si combatte (i colpi non li feriscono e loro non attaccano).

### Regole durante la missione
- Si gioca **solo con i 3 biker dentro lo stadio**: Tab passa solo tra loro e non si può uscire dallo stadio.
- Gli Xeno dello stadio non contano per la quota 20 e restano nello stadio.
- Se un biker va a 0 di vita è **rapito al 100%** e lo Xeno resta nello stadio. Se abbatti il rapitore il biker
  torna a combattere dalla sua moto.

### Come finisce
| Esito | Cosa succede | Premio |
|---|---|---|
| **Tutti i 12 Xeno abbattuti** | L'auto medica del centro alieni riporta i biker (e le moto) in rimessa. | Rapporto del centro alieni (25$ per Xeno abbattuto dall'ultima visita) **+ 2000$** |
| **Almeno 9 abbattuti**, i 3 biker rapiti | **Nova deve arrivare allo stadio entro 10 minuti** e restare lei in ostaggio nello stadio per **1 ora**; altrimenti gli ostaggi muoiono. | Auto medica in rimessa + rapporto alieni **+ 1000$** |
| **Almeno 6 abbattuti**, i 3 biker rapiti | **Nova deve arrivare entro 5 minuti** e resta in ostaggio per **2 ore**; altrimenti gli ostaggi muoiono. | Auto medica in rimessa + rapporto alieni |
| **Meno di 6 abbattuti** | **3 Xeno escono dallo stadio con i 3 rapiti**: hai **3 minuti** per abbatterli e liberarli, altrimenti muoiono. Gli altri Xeno si fondono in **2 Xeno Rossi**. | — |

- Se **Nova è tra gli ostaggi** lo scambio parte da solo: gli altri tornano in rimessa con l'auto medica e lei resta in ostaggio.
- Con il rapporto, se gli Xeno abbattuti dall'ultima visita sono 10 o più arrivano anche 3 farmaci in rimessa.
- Anche la **tregua di Nova** libera gli ostaggi, ma restano prigionieri nello stadio per 1 ora.

---

## 10. Gli Xeno

- Si parte con 10 Xeno. Ne arriva uno nuovo ogni minuto, fino a quota 20 (non dopo le 06:00).
- Ogni Xeno ha 25 di vita e usa l'arma del biker di cui ha il colore: pistole, spade, frusta, spada laser
  (35 danni, non mortale) oppure scende a piedi e tira pugni.
- Ti inseguono quando ti vedono da vicino. In **rimessa sei al sicuro**.

### Xeno speciali

| Xeno | Quando appare | Vita | Velocità | Comportamento |
|---|---|---|---|---|
| **Rosso** | dopo 30 minuti, 1 rinforzo su 10 | 40 | x1 | Va alla rimessa e non se ne allontana più di 200 metri. |
| **Silver** | dopo 90 minuti, 1 rinforzo su 30, oppure dalla fusione di 3 Rossi | 90 | x1,5 | Libero di girare la città. Dopo 15 minuti diventa Gold. |
| **Gold** | da uno Silver rimasto 15 minuti | 90 | x2,5 | Assedia gli edifici unici. Ignora la tregua. |

- **Fusione:** quando ci sono 3 o più Xeno Rossi vicino alla rimessa si riuniscono davanti all'ingresso e
  si fondono in uno **Xeno Silver**, che **rapisce 2 biker parcheggiati in rimessa**. Hai **10 minuti** per
  abbatterlo e liberarli, altrimenti muoiono.
- **Assedio del Gold:** punta l'edificio unico più vicino (la **chiesa sempre per ultima**). Dopo **30 minuti** di assedio
  l'edificio è **fuori uso per 1 ora** e il Gold passa al successivo. Se conquista anche la chiesa è **game over**.
  Non insegue nessuno, ma colpisce (15 danni) chi gli si avvicina.
- Sulla bussola c'è una freccia dorata verso il Gold. Gli avvisi in alto mostrano l'assedio, il tempo che manca
  al Silver per diventare Gold e il numero di Rossi diretti alla rimessa.
- Gli Xeno speciali non diventano fedeli di Nyx. La polizia non può catturare il Gold.

---

## 11. Altre regole

- **Notte veloce:** Caspian che raggiunge il centro NASA entro le 18:05 fa ripartire la partita alle 05:00.
- **Pioggia:** per metà della notte piove, con riflessi sull'asfalto bagnato.
- **Rimessa:** zona sicura, ricarica doppia (tripla dopo il colpo delle batterie), +2 vita al minuto, usa da sola i farmaci consegnati.
- **La città:** accanto alla rimessa, sul lato ovest, ci sono **Times Square** (una grande piazza pedonale tra grattacieli
  pieni di neon, si attraversa in moto) e **Central Park** (un parco grande con il lago, che non si attraversa).

---

## 12. Interfaccia e opzioni

- **HUD:** ritratto, vita, batteria, carica NYX, farmaci, nitro, scudo, arma.
  Barra in alto: ora, Xeno in città, prossimo rinforzo, soldi, abbattimenti, polizia, farmaci in rimessa, obbligazioni.
- **Bussola:** Xeno più vicino, rapitore, missione, Xeno Gold, radar.
- **Minimappa** e **mappa grande (G)** con negozi, edifici unici, polizia, Xeno speciali, edifici fuori uso,
  stadio, Times Square e Central Park.
- **Roster** in basso con lo stato di tutti gli 8 biker.
- **Ritratti artistici:** se accanto al gioco c'è una cartella **`image`** con il file **`<nome>.png`** del biker
  (`zephyr.png`, `atlas.png`, `caspian.png`, `vesper.png`, `sel.png`, `nova.png`, `akira.png`, `melanie.png`;
  va bene anche l'iniziale maiuscola, es. `Sel.png`), il ritratto pixel nell'HUD e nella scelta del biker viene
  sostituito da quell'immagine (ritaglio quadrato, ridotto a 24×24). **`nyx.png`** è il ritratto di Nova trasformata
  in Nyx. Se il file non c'è resta il ritratto pixel.
- **Opzioni:** volume musica ed effetti, riduci lampeggi, effetto CRT, effetti grafici (bassi = senza bloom, vapore e pozzanghere), scosse della camera, vibrazione gamepad,
  schermo intero, rimappa tasti, ripristina tasti predefiniti.
- **Salvataggio automatico** nel browser ogni 5 secondi e quando chiudi o cambi scheda.
  Dal titolo, CANC due volte cancella il salvataggio.
