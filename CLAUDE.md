# Istruzioni per Claude — app "Report Ore mensile" (Dipendenti)

Report delle **ore mensili dei dipendenti**: griglia giorno per giorno, codici di assenza,
Banca ore, tetto annuo, contratti e export.

- **Unico file**: `index.html` (~477 KB), **React + Babel standalone** (JSX nel browser).
- **Dati**: Firebase progetto `spazio-ireos-foglio-ore`, documento `report-ore-mensile/{uid}`.
  Accesso mail+password, **solo l'admin** `spazioireos@gmail.com`.
- ⚠️ **TRAPPOLA GIÀ COSTATA UN ERRORE**: nel documento i campi (`dipendenti`, `dati`, …) stanno
  al **PRIMO LIVELLO**, NON dentro un campo `state`. Leggere `snap.data()`, non `snap.data().state`.
- **Struttura dati**: `dipendenti[]` = `{id, nome "COGNOME NOME", sigla "ROS1" (ver157),
  foUid "<uid dell'account di Fogli ore>" (ver158), …}`;
  `dati["YYYY-MM"][dipId].giorni` = mappa giorno → ore **oppure** STRINGA-codice
  (assenza, vale 0 ore; codici in `CODICI`/`CODE_SET`). Totale mese = `totOfRec(rec,y,m)`.
  ⚠️ **Le ore non sono sempre un numero** (verificato sul backup del 04/11 col collaudo del
  07/11/2026): nei dati veri convivono **1.862 interi, 1.006 decimali e 3.152 stringhe**, e fra
  le stringhe ci sono sia i codici (`FEST`, `AN`…) sia **numeri scritti all'italiana con la
  virgola** (`"4,5"`). Le celle scritte dall'app finiscono come stringa (`"7,25"`). Chi legge
  quel campo deve passare da **`parseHour`**, che fa `parseFloat(s.replace(",","."))` e torna 0
  sui codici: `Number(v)` secco darebbe **NaN** su metà dei dati.
- **Numero di revisione**: costanti `APP_VER` e `APP_DATA` in cima al codice, mostrate nella
  targhetta `.app-rev` della testata. **Attuale: ver265 · 02gen27 — portata su `main` il 02/01/2027 («Ok»)** (solo un commento: tolto un cognome vero; su `main` prima la ver264). Prima: **ver264 · 02gen27 — portata su `main` il 02/01/2027 («main»)** (residuo ferie: permessi ex festività in giorni, numeri delle ferie a 3 decimali; su `main` la ver263). Prima: **ver263 · 01gen27 — portata su `main` il 01/01/2027 («263 ok»)** (report paghe: tolta la riga dell'arrotondamento in fondo a «Totale giorno»; prima su `main` la ver262). Prima: **ver262 · 01gen27 — portata su `main` il 01/01/2027 («262 ok»)** (report paghe: «Totale giorno» solo con le ore lavorate, arrotondamento e TOTALE DEFINITIVO; prima su `main` la ver261). Prima: **ver261 · 01gen27 — portata su `main` il 01/01/2027 («261 ok»)** (colonna «Totale giorno» nei report paghe; prima su `main` la ver260). Prima: **ver260 · 30dic26 — portata su `main` il 30/12/2026 («Nu\*»)** (etichette leggibili del residuo ferie e del TFR nel registro; prima su `main` la ver259). Prima: **ver259 · 30dic26 — portata su `main` il 30/12/2026 («nu\*»)** (lettura giusta del prospetto ferie di Paghe Infinity e liquidazione delle ferie; prima su `main` la ver258). Prima: **ver258 · 30dic26 — portata su `main` il 30/12/2026 («nu\* quando sei pronto»)** (import del prospetto ferie in PDF, accanto al TFR). Prima: **ver257 · 30dic26 — portata su `main` il 30/12/2026 («Nu\*»)** (pulsante dei residui ferie di tutti accanto a quello del TFR). Prima: **ver256 · 30dic26 — portata su `main` il 30/12/2026 («Nu\*»)** (residuo ferie e permessi al 31/12, anno per anno). Prima: **ver255 · 27dic26 — portata su `main` il 27/12/2026 dopo la libreria comune v3 («Nu\*»)** (doppio clic sul 💾 e libreria comune v3). Prima: **ver254 · 26dic26 — portata su `main` il 26/12/2026 insieme a Collaboratori rev 45 e USOINT ver192 («nu\*»)** (registro delle modifiche e schede create da sole da Anagrafiche). Prima: **ver253 · 24dic26 — portata su `main` il 24/12/2026 («Nu\*» sull'anteprima)** (avviso quando l'aggancio a Fogli ore non coincide con Anagrafiche). Prima: **ver252 · 24dic26 — portata su `main` il 24/12/2026 insieme a USOINT ver191 e alla pagina integrata rev 21 («Main per tutte e tre»)** (libreria comune v1: raccolta degli errori). Prima: **ver251 · 22dic26 — portata su `main` il 22/12/2026 insieme alla ver250 («Sì, chiama i pulsanti in modo chiaro»)** (nomi chiari dei tre report paghe; prima su `main` la ver249). Prima: **ver250 · 22dic26 — su `main` con la ver251** (terzo report paghe con le supplementari a inizio settimana). Prima: **ver249 · 22dic26 — portata su `main` il 22/12/2026 («Nu\*»)** (secondo report paghe con le supplementari spalmate; prima su `main` la ver248). Prima: **ver248 · 21dic26 — portata su `main` il 21/12/2026 («fai tutto e porta su main»)** (scadenza «//» nella lettera di variazione; prima su `main` la ver247). Prima: **ver247 · 21dic26 — portata su `main` il 21/12/2026 insieme alla ver246** (segnaposto del modello di variazione; prima su `main` la ver245). Prima: **ver246 · 21dic26 — su `main` con la ver247** (suggerimenti sul nome del servizio). Prima: **ver245 · 19dic26 — portata su `main` il 19/12/2026 («Nu\* online e main»)** (icone sui pulsanti tortora; prima su `main` la ver244). Prima: **ver244 · 18dic26 — approvata da Christian e portata su `main` il 19/12/2026 («Porta, nu\*»)** (ogni «Annulla» morello con scritta gialla; prima su `main` la ver243). Prima: **ver243 · 18dic26 — approvata da Christian e portata su `main` il 18/12/2026 («ok, finisci Dipendenti e portala su main»)** (prima su `main` la ver242). Prima: **ver242 · 17dic26 — approvata da Christian e portata su `main` il 17/12/2026 («metti su main cio' che hai fatto»)** (su `main` la ver241). Prima: **ver241 · 16dic26 — approvata da Christian e portata su `main` il 16/12/2026 («Tutto su main»)** (prima su `main` la ver238; comprende ver239 e ver240). Prima: **ver240 · 16dic26 — sul ramo di lavoro**. Prima: **ver239 · 16dic26 — sul ramo di lavoro**. Prima: **ver238 · 13dic26 — approvata da Christian e portata su `main` il 14/12/2026 («Passa su main»)** (prima su `main` la ver237). Prima: **ver237 · 13dic26 — approvata da Christian e portata su `main` il 13/12/2026 («nu\* main tutte insieme»), da verificare da lui con Firebase vero e i suoi modelli Word** (su `main` la ver236). Prima: **ver236 · 11dic26 — approvata da Christian e portata su `main` l'11/12/2026 («Nu\*»)** (prima su `main` la ver235). Prima: **ver235 · 09dic26 — approvata da Christian e portata su `main` il 09/12/2026 («Nu\*»)** (prima su `main` la ver234). Prima: **ver234 · 08dic26 — approvata da Christian e portata su `main` l'08/12/2026 («Nu\*»)** (prima su `main` la ver233). Prima: **ver233 · 05dic26 — approvata da Christian e portata su `main` il 05/12/2026 («Nu\*»)** (prima su `main` la ver232). Prima: **ver232 · 05dic26 — approvata da Christian e portata su `main` il 05/12/2026 («Nu\*»)** (prima su `main` la ver231). Prima: **ver231 · 04dic26 — approvata da Christian e portata su `main` il 04/12/2026 («Nu\* il triangolo, non troppo grosso, non compaia nei mesi senza ore»)** (prima su `main` la ver230). Prima: **ver230 · 04dic26 — approvata da Christian e portata su `main` il 04/12/2026 insieme alla ver229 («Nu\* main»)** (prima su `main` la ver228). Prima: **ver228 · 04dic26 — approvata da Christian e portata su `main` il 04/12/2026 («Nu\* main»)** (prima su `main` la ver227). Prima: **ver227 · 04dic26 — approvata da Christian e portata su `main` il 04/12/2026 («Nu\* main»)** (prima su `main` la ver226). Prima: **ver226 · 04dic26 — approvata da Christian e portata su `main` il 04/12/2026 («Nu\* main»), insieme alla ver225** (prima su `main` la ver224). Prima: **ver224 · 03dic26 — approvata da Christian e portata su `main` il 03/12/2026 («Nu\*»)** (prima su `main` la ver223). Prima: **ver223 · 03dic26 — approvata da Christian e portata su `main` il 03/12/2026 («Nu\*»)** (prima su `main` la ver222). Prima: **Attuale: ver222 · 03dic26 — approvata da Christian e portata su `main` il 03/12/2026 («Nu\*»)** (prima su `main` la ver221). Prima: **ver221 · 02dic26 — approvata da Christian e portata su `main` il 02/12/2026 («NU\*»)** (prima su `main` la ver220). Prima: **ver220 · 02dic26 — approvata da Christian e portata su `main` il 02/12/2026 («Nu\*»)** (prima su `main` la ver219). Prima: **ver219 · 02dic26 — approvata da Christian e portata su `main` il 02/12/2026 («Nu\*»)** (prima su `main` la ver218). Prima: **ver218 · 02dic26 — approvata da Christian e portata su `main` il 02/12/2026 («Nu\*»)** (prima su `main` la ver217). Prima: **ver217 · 02dic26 — approvata da Christian e portata su `main` il 02/12/2026 insieme alla ver216 («Nu\*»)** (prima su `main` la ver215 · 02dic26, approvata lo stesso giorno: «Nu\* main»). Prima: **ver215 · 02dic26 — approvata da Christian e portata su `main` il 02/12/2026 («Nu\* main»)** (prima su `main` la ver214 · 02dic26, approvata lo stesso giorno: «Nu\*») (prima su `main` la ver213 · 02dic26, approvata lo stesso giorno: «Nu\*») (prima su `main` la ver212 · 01dic26, approvata il 01/12/2026: «Nu\* per portare su main Fogli ore rev 27 e Dipendenti ver212») (prima su `main` la ver211 · 29nov26, approvata il 29/11/2026: «Nu\*») (prima su `main` la ver210 · 23nov26, approvata da Christian il 23/11/2026: «main») (prima su `main` la ver209, approvata da Christian il 23/11/2026: «Main»; prima su `main` la ver208, approvata da Christian il 22/11/2026 («Main»); prima su `main` la ver207, approvata da Christian il 22/11/2026 («Main») insieme alla ver206; prima su `main` la ver205, approvata da Christian il 21/11/2026 («Main») insieme alla ver204; prima su `main` la ver203, approvata il 21/11/2026: «main»; prima la ver202, approvata lo stesso giorno insieme alle ver199, ver200 e ver201: «MAIN»). ⚠️ La **ver198** fu fatta e **annullata** il 21/11/2026 («stai fermo alla ver197»: Christian aveva solo fatto una domanda); i suoi tre totali E/F/G e la sigla «NON ER» sono poi stati **chiesti esplicitamente** e stanno nella ver199. `APP_VER` finisce anche nei
  nomi dei file esportati: incrementarla, non affiancarle un secondo numero.
- 🔒 **ver265 (02/01/2027, V Formule App versione 3; Christian: «Ok» alla proposta di togliere il cognome; su `main` dal 02/01/2027)**: in un commento del codice (ver259) c'era, dentro una frase di Christian, il cognome vero di una dipendente: sostituito con «una dipendente», anche in questo file, in `collaudo/ver259.cjs` e in `master.md`. ⚠️ Nella storia dei commit resta leggibile. Nient'altro cambia: pagina, dati e calcoli identici alla ver264. **Provato**: Babel e `node --check`; `ver264.cjs` 16/0; `vfa/v3.cjs` 34/1 (il fallito M10 è il caso delle chiavi «GEN26» e «2026-01» insieme, che nei dati veri non c'è).
- 🏖️ **ver264 (02/01/2027, Christian: «sii più chiaro e usa sempre almeno 3 decimali» sulla riga del residuo ferie; «metti in giorni e verifica che, al variare del monte ore
  contrattuale, tutti i calcoli si adeguino … se ho 18 ore contrattuali un giorno vale 3 ore, ma se me lo trasformano a 24, un giorno varrà da quel momento 4 ore»; su `main` dal
  02/01/2027: «main»)**: (1) ANAGRAFICA → «Residuo ferie e permessi al 31/12, anno per anno»: i **permessi ex festività si scrivono in giorni** (campo nuovo `permGG`, come nel
  prospetto di Paghe Infinity), la riga dice «al 31/12 del [anno] ferie residue [x] giorni + permessi ex festività residui [y] giorni = x,xxx gg di ferie + y,yyy gg di permessi =
  z,zzz gg in tutto». ⚠️ Le righe già scritte in ore (`permH`) valgono ancora e **non si riscrivono da sole**: l'app le porta in giorni con la quota del giorno di dicembre di quell'anno,
  come prima (stesso numero), la casella mostra i giorni e la riga dice «(i permessi erano scritti in ore: 2,000 h ÷ 3,000 h al giorno; riscrivendoli restano in giorni)»; scrivendo
  nella casella la riga passa in giorni (`permH` tolto). Anche la tabella «🏖️ Residui … (tutti)» / prospetto PDF: colonna «Permessi ex fest. residui (giorni)» (se il prospetto li dà
  in ore si portano in giorni), e si scrive `permGG`. Registro: etichetta «… — permessi ex festività (gg)». Excel dell'Anagrafica: «permessi ex festività N gg». (2) **3 decimali** nei
  numeri delle ferie: riga del residuo, liquidazione alla cessazione (voce J13 e caselle grigie; `ggPer`/`ggTot`/`ggPrec`/`ggPeriodo` a 3 decimali invece che ai centesimi, così i pezzi
  non si arrotondano prima di sommarli: 0,997 + 5,667 = 6,664 e non 1,00 + 5,67 = 6,67, pochi centesimi di euro), pastiglia «Disponibili a fine …» e fascia di aprile del Tabellone,
  tabella «🏖️ Ferie da smaltire». (3) **Verificato, nessun cambio**: col monte ore trasformato (18 → 24 h dal 01/07/2026) un giorno vale 3 h fino a giugno e 4 h da luglio
  (`quotaGiorno` mese per mese), e seguono ore mensili B, C, assenze, ex festività prese a ore (4 h = 1,333 gg a giugno, 1,000 gg ad agosto), ore a cedolino, periodo del Costo orario
  tagliato alla trasformazione e liquidazione col mensile a 24 h. ⚠️ Diciture nuove, scritte da Claude: le scritte della riga, la nota delle ore, l'intestazione della colonna. **Provato**:
  `collaudo/ver264.cjs` **16/0** (confronto con la ver263 in `.banco/ver263`: quote, ore mensili, assenze, godute, C identici; riga scritta in ore = 0,997 gg come la ver263; 390px; 0 errori);
  ricalcolo indipendente `vfa/ric.cjs` sulla persona trasformata e sul backup del 02/01 0 differenze, `vfa/report.cjs` e `vfa/ferie.cjs` superati; `a01`…`a08` a zero falliti, `ver263` 27/0.
  ⚠️ `ver256` V61/V65, `ver258` V11/V13/V16 e `ver259` V05/V10/V11 ora falliscono di proposito (scrivono o aspettano i permessi in ore). Non verificato con Firebase vero.
- ✂️ **ver263 (01/01/2027, Christian: «ho sbagliato a dirti di mettere l'arrotondamento in fondo ai totali giorno nel report paghe: va eliminato detto arrotondamento in fine colonna»;
  su `main` dal 01/01/2027: «263 ok»)**: nei tre «🖨️ Report paghe» tolta la riga di piede «arrotondamento delle ore mensili» della ver262. Restano la scritta dell'arrotondamento **in testa al foglio**
  (ver208) e le due righe di piede TOTALE (somma dei giorni verdini) e **TOTALE DEFINITIVO** (verde, = ordinarie a cedolino + supplementari). Nient'altro cambia. **Provato**: `collaudo/ver263.cjs`
  **27/0** (confronto con la ver262 in `.banco/ver262`); `a06` 23/0; dati veri ottobre-dicembre 2026 stessi fogli (6/6/3). ⚠️ `ver262.cjs` T08/T08b ora falliscono di proposito (aspettano la riga
  dell'arrotondamento). Non verificato con Firebase vero.
- 🟩 **ver262 (01/01/2027, Christian: «nel report togli gli azzurrini e il totale finale sia quindi solo relativo ai verdini; ed evidenziando l'arrotondamento di cui dici sopra,
  metti il totale definitivo»; su `main` dal 01/01/2027: «262 ok», che approva anche il permesso orario non sommato)**: nei tre «🖨️ Report paghe» la colonna «Totale giorno» ha **solo le ore lavorate** del giorno (ordinarie +
  supplementari, `x.tot`), sempre **verdino**; i giorni con sole assenze giustificate restano vuoti (niente più azzurrino) e un **permesso orario non si somma più** al giorno lavorato
  (scelta di Claude, dichiarata: così il totale torna col cedolino). Il TOTALE della colonna = somma dei giorni verdini (`tG`). Sotto, due righe di piede nuove (`colSpan` 5): **«arrotondamento
  delle ore mensili: ±N min»** (la stessa frase di `arrTxt`, in testa al foglio, che resta; fondo arancio chiaro `[255,243,223]`, scritta `[154,52,18]`, valore ±ore,minuti), solo se c'è, e
  **«TOTALE DEFINITIVO ore lavorate (ordinarie + supplementari)»** (fondo verde `[187,247,208]`) = ordinarie a cedolino + supplementari (`tDef` = `tO + tS`) = giorni verdini +
  arrotondamento. Altre colonne, primo TOTALE, schema, note e fogli identici alla ver261. ⚠️ Dicitura nuova, scritta da Claude: «TOTALE DEFINITIVO ore lavorate (ordinarie + supplementari)»
  («totale definitivo» è parola di Christian). **Provato**: `collaudo/ver262.cjs` **27/0** (confronto con la ver261: cinque colonne, TOTALE, schema e note identici cella per cella nei tre
  report; stessi fogli; giorni = ordinarie + supplementari; niente azzurrino; FERIE, MAL 0h, ASS.ING vuoti; giorno con permesso EXF senza permesso; TOTALE = giorni; definitivo = `tsMese`
  ordC + supp = giorni + arrotondamento; colori; 0 errori); `a01` 32 · `a02` 50 · `a06` 23; sui dati veri (scratchpad) ottobre-dicembre 2026 stessi fogli della ver261 (6/6/3), 82 tabelle su
  82 identiche nelle altre colonne, 320 tabelle col definitivo tutte coerenti. ⚠️ `ver261.cjs` T04-T08 ora fallisce di proposito (aspetta l'azzurrino e il permesso sommato). Non verificato
  con Firebase vero.
- 🟩 **ver261 (01/01/2027, Christian: «nei report paghe, mettimi una colonna con il totale giorno dato da ordinario + supplementari oppure dato dalle assenze giustificate (nel primo caso sfondo verdino, nel secondo sfondo azzurrino)»; su `main` dal 01/01/2027: «261 ok», che approva anche le due scelte)**: nei tre
  «🖨️ Report paghe» (`esportaPDFPaghe`: sui giorni con più ore, divisi in proporzione, a inizio settimana) sesta colonna **«Totale giorno»** = ordinarie + supplementari + assenze
  giustificate del giorno (`x.tot`, `x.totTipo`), in grassetto, sfondo **verdino** `[220,252,231]` se il giorno ha ore lavorate (anche insieme a un permesso orario, che si somma),
  **azzurrino** `[224,242,254]` se ha solo assenze giustificate; vuota nei giorni senza ore. La **MAL 0h** resta fuori (come la sua cella, ver217); le non retribuite (ASS.ING / ASP 0h /
  SCIOP) non entrano. TOTALE della colonna = ordinarie + supplementari + assenze giustificate − MAL 0h (`tG`): torna con la somma dei giorni salvo l'arrotondamento delle ore mensili
  scritto in testa. Colonne più strette per fare posto alla sesta (mezza pagina 16 · 22,5 · 22,5 · 30 · 24 · 23,5 mm, pagina intera 24 · 48 · 48 · 64 · 52 · 45); la prova di misura
  sceglie il carattere come prima (in qualche caso uno scalino più piccolo). Nessun numero delle altre colonne, dello schema e delle note cambia. ⚠️ Scelte di Claude, dichiarate: giorno
  misto verdino e sommato; MAL 0h esclusa; colonna in fondo. Dicitura «Totale giorno» (parole di Christian). **Provato**: `collaudo/ver261.cjs` **25/0** (confronto con la ver260: le cinque
  colonne di prima, totali, schema e note identici cella per cella nei tre report; stessi fogli; somma dei giorni; colori; MAL 0h, ASS.ING, FERIE, giorno con permesso EXF; 0 errori); sui
  dati veri (scratchpad) ottobre-dicembre 2026 stessi fogli della ver260 e 82 tabelle su 82 identiche nelle altre colonne. ⚠️ Falliscono di proposito, perché confrontano il testo del PDF
  con versioni vecchie: `ver251` J04-J06, `ver234` N06/N06b, `ver221` V09, `ver217` W05-W07, `ver216` V09 (`ver208`, `ver209`, `ver249`, `ver250` già non giravano: cercano i nomi vecchi dei pulsanti).
- 📜 **ver260 (30/12/2026, collaudo integrato del 30/12, B15-06; Christian: «Nu\*»; su `main` dal 30/12/2026: «Nu\*»)**: nel registro delle modifiche il residuo ferie (`dp.ana.ferieAnni`, ver256) e il
  TFR anno per anno (`dp.ana.tfrFondi`, ver161) si confrontano **anno per anno** (funzioni nuove `regAnniPerAnno`, `regPrepDip`, usate da `regRighe` per «modifica
  dipendente» e «dipendente eliminato»), non più per posizione nell'elenco e senza l'identificativo interno della riga. Etichette: «Residuo ferie al 31/12/2025 — ferie (gg)»,
  «Residuo ferie al 31/12/2025 — permessi ex festività (h)», «TFR accantonato al 31/12/2025 (€)» (prima «Anagrafica — ferieAnni[1].id / .anno / .ferieGG / .permH»).
  Togliendo un anno si vede solo quell'anno (prima cambiavano anche le righe dopo). Due righe dello stesso anno restano distinte («2025 (2)»). Dati, calcoli, pagina e righe
  di tutto il resto identici alla ver259. ⚠️ Diciture nuove, scritte da Claude: le tre etichette e «(anno non scritto)». **Provato**: `collaudo/ver260.cjs` **14/0** (banco
  comune 8340, confronto con la ver259 in `comune/.banco/dip259`); interconnessioni `ic-07-b15-ferie` B15-06 ora superato. ⚠️ Le righe già scritte nel registro restano come
  sono (etichette vecchie). Non verificato con Firebase vero.
- 🔧 **ver259 (30/12/2026, Christian col prospetto vero «Situazione ratei di ferie e permessi - Quantita» di dicembre 2025, Paghe Infinity: «io vedo una dipendente
  con 1 gg tra ferie e permessi e tu mi dici 0,55»; sul ramo di lavoro, su `main` dal 30/12/2026: «nu\*»)**: due errori della ver258 su quel formato, corretti in `ferieProspettoLeggi`:
  (1) le ex festività di Infinity sono in **giorni** (lettera «G» dopo la voce, funzione `unita`): venivano lette come ore (0,67 h invece di 0,67 gg → in tutto 0,55
  invece di 1,00); ora G = giorni (portati in ore con la quota del giorno, con l'avviso), O/ORE/H = ore; (2) il residuo si prendeva dall'**ultimo numero** della
  riga, che in quel prospetto può essere «Già assogg.» o «Quant.» (persona con ferie anni prima: 13,49 invece di 39,49); ora, se c'è l'intestazione con due
  «Residuo», si prende la colonna **TOTALI → Residuo** (`col`, `colVal`: numero fra la seconda «Residuo» e «Spett.»/«Da fruire»; casella vuota = 0). `pdfRighePagina`
  restituisce anche le posizioni dei pezzi (`out.pos`, il TFR non le usa); la riga «Totali ditta» chiude il blocco dell'ultima persona. Gli altri formati come prima.
  Sul PDF vero (solo nello scratchpad) tutte le 11 persone uguali alla colonna TOTALI Residuo. Nessuna dicitura nuova. **Provato**: `collaudo/ver259.cjs` **10/0**
  (PDF INVENTATO nello stesso impianto, `genera-prospetto-ferie.cjs` → `ferie-prova-infinity.pdf`; confronto con la ver258); `ver258` 22 · `ver256` 36 · `ver236` 44
  (TFR) · `a04` 30 · `a07` 64, zero falliti. ⚠️ Non verificato con Firebase vero.
  🔎 **Stessa ver259 — V Formule App su Dipendenti (30/12/2026, Christian: «/v-formule-app Dipendenti»)**: sul backup vero del 24/12 il ricalcolo indipendente
  `collaudo/vfa/ric.cjs` dà **0 differenze** su 231 schede-mese (B, C, E, F, G, H, Risultato del mese, TS, `cedOre`, massimali); il nuovo `collaudo/vfa/ferie.cjs`
  (residuo ferie della ver256 con righe «al 31/12» inventate, 264 confronti: 0 differenze) ha trovato **un difetto nella liquidazione alla cessazione** (`datiCosto`):
  con il residuo di partenza (riga del cedolino o residuo scritto a mano) il saldo si sommava a pezzi tagliati a zero, `max(0, maturate − godute) + residuo`, quindi
  chi smaltiva l'arretrato si vedeva liquidare tutto il residuo (caso inventato: 10 gg invece di 10 + 27,5 − 33 = 4,5; «Ferie da smaltire» diceva 4,5). Ora
  `max(0, residuo + maturate − godute)`, come `ferieSaldoAl`; senza residuo di partenza niente cambia; la nota della voce mostra il saldo del periodo col segno.
  Sui dati veri costo, €/h e giornate liquidate **identici alla ver258** (32 schede-periodo su 32). J13 = mensile fisso dell'ultimo pezzo ÷ 26 × giornate (verificato
  anche con due pezzi). **Provato**: `ver259` **11/0** (V20), `a05` 28 · `a02` 50 · `ver256` 36 · `ver258` 22, zero falliti.
- 📎 **ver258 (30/12/2026, Christian: «Non voglio inserirli io. Ti do il prospetto e metti tu!!! come per tfr» → «il prospetto te lo allego schiacciando il pulsante. è un import che voglio»;
  su `main` dal 30/12/2026: «nu\* quando sei pronto»)**: il pulsante a mano della ver257 diventa **«📎 Carica prospetto ferie (PDF)»**, sempre subito dopo «📎 Carica prospetto TFR (PDF)». Legge il PDF nel browser
  con lo stesso motore del TFR (`pdfLeggiRighe`, il file non si salva) e la funzione nuova **`ferieProspettoLeggi(pagine, dips)`** (con `ferNumeri`): riconosce le persone dal nome
  (`foChiave`, anche «NOME COGNOME»), prende il blocco di righe dopo il nome, la riga «Ferie» e la riga «Ex festività» (in mancanza «Permessi», mai ROL) e di ciascuna l'**ultimo
  numero** (residuo/saldo); ferie in giorni e permessi in ore, convertiti con la quota del giorno di dicembre se la riga dice GG/ORE al contrario; negativi non inseriti (avviso); più
  blocchi della stessa persona: vale l'ultimo; anno dal testo («31/12/AAAA», «12/AAAA», «dicembre AAAA»), altrimenti l'anno prima. I numeri riempiono la **tabella della ver257**, che
  diventa la tabella di controllo: colonna «Letto dal prospetto» con le righe lette e gli avvisi, «non trovato nel prospetto» per chi manca (restano i valori in scheda), caselle
  correggibili, «✔ Inserisci le righe cambiate» con conferma, poi 💾. File senza ratei: avviso, niente scritto, «Scrivili a mano» apre la tabella vuota. ⚠️ **Formato del prospetto vero
  non visto**: provato su PDF INVENTATI (`collaudo/genera-prospetto-ferie.cjs`: prospetto dei ratei e cedolini); se il file vero non si legge, l'avviso chiede di mandarlo a Claude per
  adattare la lettura. ⚠️ Diciture nuove, scritte da Claude: pulsante, titolo, spiegazione, colonna, avvisi. **Provato**: `collaudo/ver258.cjs` **22/0** (confronto con la ver257).
- 🏖️ **ver257 (30/12/2026, Christian: «ma dove l'hai messo il pulsante per import ferie?» → «mettilo vicino al pulsante dei tfr»; su `main` dal 30/12/2026: «Nu\*»)**: in ANAGRAFICA,
  «Azioni su tutti», subito dopo «📎 Carica prospetto TFR (PDF)», il pulsante **«🏖️ Residui ferie e permessi al 31/12 (tutti)»**: apre una tabella con tutti i dipendenti in forza al
  31/12 dell'anno scelto (di serie l'anno prima; «mostra anche chi non era in forza»), con le caselle **Ferie residue (giorni)** e **Permessi ex fest. residui (ore)** (giallino, bordo
  verde, il meno non entra), «In tutto» in giorni e «Adesso in scheda». **«✔ Inserisci le righe cambiate»** chiede conferma elencando chi cambia e scrive l'elenco «anno per anno»
  (`dp.ana.ferieAnni`, ver256) di ogni scheda in una sola copia dello stato (`onFerieTutti` in App): una riga per anno, svuotandola la si toglie; poi serve il 💾. «Annulla» chiude. Niente
  PDF: i numeri si copiano dal riquadro RATEI del cedolino di dicembre (una lettura dal PDF si può aggiungere avendo un cedolino vero). Calcoli invariati (sono quelli della ver256).
  ⚠️ Diciture nuove, scritte da Claude: il pulsante, titolo, spiegazione, intestazioni, conferma e messaggi. **Provato**: `collaudo/ver257.cjs` **20/0** (confronto con la ver256 in `.banco/ver256`).
- 🏖️ **ver256 (30/12/2026, Christian: «in DIPENDENTI vorrei poter caricare il residuo ferie e permessi al 31 12 dell'anno prima, come i tfr. Verifica se possibile e
  utile ai fini dei calcoli» → «1, il primo. 2, tutti e tre»; su `main` dal 30/12/2026: «Nu\*»)**: in ANAGRAFICA → Costo del lavoro, sotto «Giornate di ferie residue…», l'elenco
  **«Residuo ferie e permessi al 31/12, anno per anno»** (`dp.ana.ferieAnni` = `[{id, anno, ferieGG, permH}]`, come `tfrFondi` della ver161): per ogni riga anno, **ferie in giorni** e
  **permessi ex festività in ore**, copiati dal riquadro RATEI del cedolino di dicembre; caselle giallino col bordo verde (dato da aggiornare), il meno non entra, «= N gg in tutto»
  accanto (ore ÷ quota del giorno di dicembre di quell'anno, `ferieQuotaAnno`), ✕ con conferma, «+ Aggiungi anno». Funzioni nuove accanto a `ferieResiduo`: `ferieAnniList`,
  `ferieRigaVuota`, `ferieQuotaAnno`, `ferieRigaGG`, `ferieResBase` (riga più recente con anno ≤ N), **`ferieSaldoAl(state, dp, Y, fino)`** (residuo al 31/12/Y: la riga di Y se c'è;
  altrimenti riga più recente + maturate − godute degli anni dopo; senza righe come prima, maturate − godute del solo anno); `ferieGodute`, `mesiFerieAnno`, `ferieMaturato` hanno un
  parametro facoltativo `fino` (ultimo mese). Usato in tre punti (scelta «2, tutti e tre»):
  1. **Liquidazione alla cessazione** (Costo orario): se c'è una riga di un anno prima della cessazione (e la persona era già assunta), si parte da quel residuo e si contano solo i mesi
     da gennaio dopo alla cessazione (`fbase`, `fbOk`, `o.ferieLiq.dalCedolino`); nota della voce «+ N residuo al 31/12/AAAA dal cedolino (ferie … gg + permessi … h)» e casella grigia
     «Residuo ferie e permessi al 31/12/AAAA». Senza riga: come prima (casella unica «…al 31/12/2024» per chi è assunto prima dei dati).
  2. **«🏖️ Ferie da smaltire»** e **fascia di aprile**: con l'elenco il residuo porta il riporto degli anni prima (colonna nuova «Residuo al 31/12/‹anno prima› (GG)», solo se qualcuno ha
     l'elenco) oppure, se c'è proprio la riga dell'anno scelto, è quello del cedolino («dal cedolino»); Excel con le colonne «RESIDUO AL 31/12/…» e «NOTA». Senza elenco: identico.
  3. **Tabellone**: accanto a «+ Chiede ferie/permessi a completamento» la pastiglia **«🏖️ Disponibili a fine ‹mese›: N gg»** (azzurrina; rosso tenue «Niente disponibile…» se ≤ 0;
     classe `chiu-saldo`), solo se c'è una riga di un anno prima (`ferieSaldo` = `ferieSaldoAl(…, anno, mese)`); il suggerimento dice il conto.
  Nell'Excel dell'Anagrafica la colonna dell'elenco riporta le righe in testo. La casella vecchia dice, quando l'elenco c'è, «vale solo se nell'elenco per anno qui sotto manca un anno che
  serve». Costo orario del periodo, massimali, `cedOre`, report paghe **non toccati**. ⚠️ Diciture nuove, scritte da Claude: titolo dell'elenco, etichette, nota, conferma della ✕, testo
  della pastiglia e del suggerimento, colonna e frase di «Ferie da smaltire», testi della fascia e della liquidazione. ⚠️ Un residuo **negativo** del cedolino non si può scrivere (regola
  «niente negativi»). **Provato**: `collaudo/ver256.cjs` **36/0** (confronto con la ver255: elenco assente, Ferie da smaltire 9 → 22 con riporto 13, liquidazione 30 → 32,5; senza elenco
  identico; 1500 e 390px) e `collaudo/ver256b.cjs` **13/0** sul banco comune 8340 (pastiglia «Disponibili a fine ottobre: 11,50 gg», confronto con la ver255 in `comune/.banco/dip255`).
  ⚠️ Non verificato con Firebase vero né con un cedolino vero.
- 🛡️ **ver255 (27/12/2026, collaudo integrato del 27/12, proposta A; Christian: «Nu\*»; su `main` dal 27/12/2026, dopo la libreria comune v3)**: un **secondo clic sul 💾** mentre il primo
  salvataggio è ancora in corso **non fa niente** (`salvaInCorso`, `useRef`, in testa a `salvaDavvero`; il corpo di prima è ora `salvaDavvero0(salvaFine)`,
  identico salvo le tre chiamate a `salvaFine()` a fine salvataggio: cloud riuscito, cloud caduto, solo browser). Prima un doppio clic veloce scriveva **due
  righe uguali** nel registro (B14-C2, misurato anche con il doppio clic di Playwright; il dato era giusto). Il segno si toglie comunque dopo **12 s**, così
  una scrittura che non risponde non blocca il 💾. In più carica la **libreria comune v3** (riprova delle righe in attesa senza doppioni, B14-C7) al posto
  della v2. Pagina, dati, calcoli, scritte invariati; nessuna dicitura nuova. **Provato**: `collaudo/ver255.cjs` **10/0** (banco comune 8340, confronto con la
  ver254 in `comune/.banco/dip254`: là 2 righe; tre cicli di doppio clic: 1 riga ciascuno; clic singolo come prima; cloud caduto e poi tornato; scrittura
  che non risponde: secondo clic ignorato, dopo 12 s il 💾 salva). ⚠️ Visto durante la prova, **uguale nella ver254, non toccato**: col cloud caduto l'avviso
  «Cloud non raggiungibile — salvato in locale» viene coperto subito da «✓ Salvato. ⚠️ Registro delle modifiche non scritto…» (il registro rifiutato anche lui).
- 📜 **ver254 (26/12/2026, Fase 2, passo 2b; Christian: «La riga c'è, prepara il passo 2b»; su `main` dal 26/12/2026: «nu\*»)**: libreria comune **v2**. Dopo ogni 💾 riuscito
  (anche quando il cloud cade e si salva solo nel browser) righe nella collection `registro` del progetto `spazio-ireos-foglio-ore` (`regRighe`, `regScrivi`): «nuovo
  dipendente», «modifica dipendente» (campi con le etichette dell'ANAGRAFICA, proroghe/trasformazioni/massimali numerati), «dipendente eliminato» (con quanti mesi di
  Tabellone), «modifica Tabellone» (una riga per persona e mese: «Giorno N», «Giorno N — Senza ER», permessi, note, ore dichiarate), «valori comuni del Costo orario»,
  «tabelle CCNL», «blocco dei mesi», «altre impostazioni»; dopo un import da file una riga sola «import da file» col nome del file. Al più 150 righe per salvataggio
  (poi una riga «altre modifiche»). Base del confronto: lo stato aperto e poi quello dell'ultimo 💾 (`regBaseRef`). Se non si scrive, la riga resta in attesa nel
  browser e parte al 💾 dopo, con avviso arancio. Senza la libreria v2 l'app salva come prima. Escluse le parti calcolate (`cedOre`, `updatedAt`, `anaNonCreare`).
  🗂 **Stessa ver254** (Christian, 26/12/2026: «Se metto un nome in anagrafica lo voglio già inserito nella pagina propria; non farmi fare +cre scheda, che non si vede
  nemmeno dove sia il pulsante. crea tu e al più io modifico con cio' che serve»): dopo ogni lettura di Anagrafiche le persone segnate «Dipendente» senza scheda (e
  senza doppione per nome o codice fiscale) hanno la scheda **da sole** (`creaDaAnaMolti`, stessi valori di «+ Crea scheda» della ver233), in memoria: 💾 acceso,
  avviso in basso e riga nel riquadro verde dell'ANAGRAFICA «🗂 Creata da sola, da Anagrafiche, la scheda di …: completa contratto e orario, poi premi 💾 Salva.».
  Chi si elimina qui va in `state.anaNonCreare` e non torna da solo (per lui resta il «+ Crea scheda» di prima, che lo toglie dall'elenco). ⚠️ Diciture nuove, scritte
  da Claude: la riga del riquadro, l'avviso in basso, «(in Anagrafiche resta segnato «Dipendente»: qui non verrà ricreato da solo)». **Provato**: `collaudo/ver254.cjs`
  **23/0** (banco comune 8340, confronto con la ver253 in `comune/.banco/dip253`); batteria `a01` 32 · `a02` 50 · `a03` 27 · `a04` 30 · `a05` 28 · `a06` 23 · `a07` 64 ·
  `a08` 10 · `ver239` 41 · `ver242` 39 · `ver243` 24 · `ver245` 47 · `ver246` 17 · `ver251` 14, zero falliti; interconnessioni `ic-04-b12` 25/0 (attese aggiornate: schede
  create da sole). ⚠️ Non verificato con Firebase vero.
- 🔗 **ver253 (24/12/2026, Fase 1; Christian: «Ok, prepara l'anteprima di Dipendenti con l'avviso»)**: Anagrafiche (rev 16) tiene l'account di Fogli ore della
  persona in `legami.fo`; qui c'è il proprio aggancio `dp.foUid` (ver158). Se la scheda è collegata ad Anagrafiche (`dp.anaId`) e i due account ci sono e sono
  diversi (`foLegameDiverso`), nell'ANAGRAFICA, dentro il riquadro verde «I dati anagrafici … arrivano da Anagrafiche», compare l'avviso arancio (classe
  `ana-fo-diverso`, 13px) «⚠️ L'account di Fogli ore non coincide: qui la persona è agganciata a «‹nome›», in Anagrafiche è collegata a «‹nome›». Le ore e il residuo di
  Fogli ore, qui, seguono l'aggancio di Dipendenti. Controlla quale dei due è giusto: in Anagrafiche si cambia dalla tendina «Account di questa persona in Fogli ore».»;
  e in «✔ Verifica incongruenze» → Collegamenti la riga «l'account di Fogli ore agganciato qui non è quello collegato in Anagrafiche». I nomi degli account si leggono
  da `users` in sola lettura, una volta, solo se c'è un disaccordo (`foNomi`, `foNomeAcc`); se non si leggono: «un altro account». **Solo avviso**: niente si cambia
  da solo, `dp.foUid` resta quello (⚠️ da qui non si cambia: «🔗 Aggancia gli account di Fogli ore» aggancia solo chi non è agganciato). ⚠️ Diciture nuove, scritte
  da Claude: l'avviso e la riga della verifica. **Provato**: `collaudo/ver253.cjs` **13/0** (banco comune 8340, confronto con la ver252 in `comune/.banco/dip252`:
  avviso coi due nomi, resto della scheda identico, nessun avviso se uguali / senza collegamento in Anagrafiche / non collegata, riga nella verifica solo per chi
  non coincide, 0 scritture, documento identico, `users` negato, 390px, 0 errori). ⚠️ Non verificato con Firebase vero.
- 🧩 **ver252 (24/12/2026, Fase 1, P10; Christian: «Prosegui con la Fase 1»)**: usa la **libreria comune v1** come Anagrafiche rev 14, Titolari rev 13, Collaboratori
  rev 42 (`<script>` di `https://spazioireos.github.io/rendicontazione-usoint/comune/v1/gestionale.js` dopo Firebase): `GSI.errori.avvia("Dipendenti", APP_VER)` subito
  dopo `APP_DATA` e `gsiErr(tipo, e)`, chiamata in `saveLocal` non riuscito e nel 💾 con il cloud caduto («salvataggio»), nel rimando nel cloud di un salvataggio rimasto
  nel browser («salvataggio»), nella lettura del documento all'accesso, di Anagrafiche e del confronto con Fogli ore non riuscite («database»). Registro nel browser
  (`spazioireos_errori`, ultimi 50, senza dati delle persone), letto da «🩺» della pagina integrata (rev 21). Sempre con `if (window.GSI…)`: **senza libreria l'app funziona
  come prima**. Pagina, pulsanti, colori, calcoli e dati invariati; nessuna dicitura nuova. **Provato**: `rendicontazione-usoint/collaudo/int-rev21.cjs` (D01-D09, confronto con
  la ver251 in `comune/.banco/dip251`: stesso testo del Tabellone, stessi 85 pulsanti, registro vuoto in uso normale, cloud caduto e errore di pagina registrati senza mail
  e codice fiscale, senza libreria si apre e salva). ⚠️ Non verificato con Firebase vero.
- 🏷️ **ver251 (22/12/2026, Christian: «Sì, chiama i pulsanti in modo chiaro», approvando la ver250; su `main` dal 22/12/2026 insieme alla ver250)**: i tre pulsanti
  dei report per le paghe si chiamano ora **«🖨️ Report paghe: straordinari sui giorni con più ore»** (era «🖨️ Report PDF A4 per le paghe»), **«🖨️ Report paghe:
  straordinari divisi in proporzione»** (era «… (straordinari spalmati)») e **«🖨️ Report paghe: straordinari a inizio settimana»** (era «… (straordinari a inizio
  settimana)»); la finestra dice «Esporta ‹nome› — scegli il periodo». Solo le scritte: i tre PDF identici alla ver250 (testo intero), nomi dei file come prima.
  Il passo «Report PDF A4 per le paghe» di «🧭 Chiudi il mese» non è toccato. ⚠️ Diciture nuove, scritte da Claude su richiesta di Christian. **Provato**:
  `collaudo/ver251.cjs` **14/0** (confronto con la ver250, 390 · 1280 · 1500 · 1920 · 2400px, 💾 nella prima riga). ⚠️ Attese aggiornate, non aggirate: i pulsanti si cercano
  coi nomi nuovi in 15 script (`a01`, `a06`, `ver183`…`ver234`); `ver243`, `ver245` confrontano con nomi riportati ai vecchi. `ver249.cjs` e `ver250.cjs` restano come storia
  (cercano i nomi di allora).
- 📅 **ver250 (22/12/2026, Christian: «E se noi gli straordinari li mettessimo sino a raggiungere le 8 ore al giorno nei primi giorni della settimana?» → risposta: non
  spostando ore fra i giorni, ma col «metodo 3» → «Prova col metodo 3»; sul ramo di lavoro, da approvare)**: terzo pulsante **«🖨️ Report PDF A4 per le paghe (straordinari a
  inizio settimana)»** (`esportaPDFPaghe(state, pairs, { inizio:true })`, file «Ore da riportare a cedolino - straordinari a inizio settimana - ….pdf»). Stesso report, una
  sola differenza: le supplementari del mese (stesso totale, `TS.supp`) vanno **prima sui primi giorni della settimana** — tutti i lunedì del mese, poi i martedì, … fino al
  sabato, a parità il giorno prima del mese — ognuno **al massimo le ore oltre la quota**; solo se avanzano, sulle altre ore scritte, nello stesso ordine (`rows[].wd`).
  `distPassi` arrotonda come prima. Ogni giorno resta con le ore scritte nel Tabellone: **niente si sposta fra i giorni** (regola ver208; le 8 ore restano un tetto, mai un
  obiettivo). Gli altri due report identici alla ver249 (testo intero). Testata: con un pulsante in più sta su una riga solo da **2350px** (`max-width:2349px` mostra
  `.hdr-break`); sotto, due righe col 💾 nella prima (misurato a 1280 · 1500 · 1920). ⚠️ Dicitura nuova, scritta da Claude: «(straordinari a inizio settimana)».
  **Provato**: `collaudo/ver250.cjs` **33/0** (confronto con la ver249 in `/ver249/`: tutti i giorni da 5 h, giorni da 6 · 4 · 2 · 3 h, supplementari oltre le
  eccedenze, nessuna supplementare; ordine della settimana; 390 · 1280 · 1500 · 1920 · 2400px). ⚠️ Attese aggiornate, non aggirate: `ver243`, `ver245` tolgono anche il
  pulsante nuovo dal confronto. ⚠️ Da chiedere al consulente del lavoro quale dei tre modi vuole nel LUL.
- 🖨️ **ver249 (22/12/2026, Christian: «Riusciamo a distribuire diversamente gli straordinari nel report paghe …» → «Se spalmiamo in proporzione avremmo
  straordinari con minuti strani?» → «Crea un secondo pulsante report paghe con questo sistema»; su `main` dal 22/12/2026: «Nu\*»)**: accanto a «🖨️ Report PDF A4 per le paghe» il pulsante
  **«🖨️ Report PDF A4 per le paghe (straordinari spalmati)»** (stesso modulo del periodo). Stesso report (`esportaPDFPaghe(state, pairs, { spalma:true })`), una sola
  differenza: le supplementari del mese (stesso totale, `TS.supp`) si dividono **in proporzione all'eccedenza** di ogni giorno oltre la quota, invece di riempire per
  primi i giorni con l'eccedenza più alta (che a parità le ammassava sui primi giorni del mese); se il totale supera la somma delle eccedenze, ogni giorno prende la sua
  eccedenza e il resto va in proporzione alle ore rimaste. `distPassi` arrotonda come prima: celle e ordinarie coi minuti ammessi, ogni giorno = ore scritte, colonna
  = totale del cedolino. Schema del cedolino, totali, box, Costo orario, USOINT, massimale identici. File «Ore da riportare a cedolino - straordinari spalmati - ….pdf».
  Il report di prima è identico (testo intero, misurato). Testata: con un pulsante in più sta su una riga solo da **1900px** (prima 1500): da 1500 a 1899 il 💾 resta in
  fondo alla prima riga e la testata è alta come a 1280 (151px invece di 101). ⚠️ Dicitura nuova, scritta da Claude: «(straordinari spalmati)». ⚠️ Due soli modi,
  scelta di Christian: niente spostamento di ore fra i giorni (LUL). **Provato**: `collaudo/ver249.cjs` **30/0** (confronto con la ver248: 10 giorni uguali da 5 h →
  prima 2,00 ×6, 0,50, 0 ×3; ora 1,15 ×6 e 1,20 ×4; giorni da 6 h circa il triplo dei giorni da 4 h; supplementari oltre le eccedenze; 390 · 1280 · 1500px).
  ⚠️ Attese aggiornate, non aggirate: `ver239` S01 a 1500 e 1700 (testata su due righe sotto i 1900), `ver245` (un pulsante in più nella testata).
- ✂️ **ver248 (21/12/2026, Christian ha corretto a mano una lettera di variazione e l'ha messa nel Drive come «…19dic26 - ver2.docx», poi «fai tutto e porta su main»)**:
  nella lettera «📄 Trasformazione» **{{DATA_SCADENZA_ORIGINARIO}} vale «//»** quando prima della variazione il contratto era a tempo indeterminato (prima restava vuoto).
  Una riga in `trasformazioneValues`; `vuotiTrasf` resta (innocuo). Il resto come la ver247. Le altre due correzioni della sua lettera stanno nel **modello nuovo**
  «Modello variazione contratto dipendenti con segnaposto - 21dic26 - ver3 - 18.49.docx» (nel Drive, «Il mio Drive»), fatto da Claude dal ver1: la frase «Restano ferme e invariate …»
  diventa **«Fermo il resto.»** (parole sue) e tolto lo spazio prima della virgola dopo «“Cooperativa”)»; autore Christian; 15 segnaposto come prima. Va caricato da lui con
  «🔄 Aggiorna modello Trasformazione». ⚠️ La «ver2» del Drive è una lettera compilata, non un modello. **Provato**: `collaudo/ver248.cjs` **17/0** (confronto con la ver247;
  col modello ver3: nessun segnaposto rimasto, «//» in tutti e due i punti, «Fermo il resto.»); `ver237` 15/0 · `ver240` 11/0 · `ver241` 25/0 · `ver246` 17/0. ⚠️ `ver247.cjs` W09
  ora fallisce di proposito (aspetta la scadenza vuota). ⚠️ Non provato: Word vero e Firebase vero.
- 📝 **ver247 (21/12/2026, Christian: «l'attuale "Modello variazione contratto dipendenti con segnaposto - 19dic26 - ver1.docx" non aggancia i segnaposto» → «ok ver 247»)**:
  la lettera **«📄 Trasformazione»** conosce anche i nomi di quel modello (prima ne agganciava 2 su 15: LUOGO_NASCITA, CODICE_FISCALE). In `trasformazioneValues`:
  **NUMERO_MODIFICA** (= MOD_NR), **DATA_CONTRATTO_ORIGINARIO** (data del contratto), **DATA_SCADENZA_ORIGINARIO** (`dp.scadenza`, senza proroghe; vuota se prima della
  variazione era a tempo indeterminato, e allora non è un dato mancante: `vuotiTrasf`, quarto parametro di `compilaModello`), **NOME_COGNOME**, **RESIDENZA**,
  **DATA_NASCITA_CON_ARTICOLO** (come nel Contratto), **INDIRIZZO_VIA** e **INDIRIZZO_CAP_CITTA** (domicilio; se vuoto, residenza: `indirizzoLett`), **TIPO_RAPPORTO**
  (DETERMINATO/INDETERMINATO **prima** della variazione: `tipoPrimaVariazione` = tipo del mese prima della decorrenza dell'ultima trasformazione), **CORPO_MODIFICA**
  (= CONTENUTO_MODIFICA: testo della scheda o frase automatica), **LAVORATORE_QUALIFICA** («La Lavoratrice» / «Il Lavoratore» dal sesso, senza sesso «Il Lavoratore / La
  Lavoratrice»), **LUOGO_FIRMA** = «Milano», **DATA_FIRMA_ESTESA** (data dell'atto, «19 dicembre 2026»). I nomi di prima restano tutti; Contratto e Proroga non toccati.
  Scelte di Christian («ok ver 247» sulle tre proposte): domicilio poi residenza; «Il Lavoratore / La Lavoratrice»; scadenza vuota a tempo indeterminato.
  ⚠️ Le date «originarie» escono lunghe come gli altri segnaposto della lettera («11 settembre 2025», `dlong`). ⚠️ Dicitura nuova, scritta da Claude: «Il Lavoratore /
  La Lavoratrice». **Provato**: `collaudo/ver247.cjs` **17/0** (modello INVENTATO con gli stessi segnaposto, confronto con la ver246: là 13 nomi rimasti; e, con
  `MODVERO=`, il modello vero di Christian dallo scratchpad: nessun segnaposto rimasto). ⚠️ Non provato: Word vero e Firebase vero.
- 💡 **ver246 (21/12/2026, Christian: «In collaboratori, quando inserisco un servizio, proponimi servizi già registrati per facilitarmi. Inoltre il pulsante
  SALVA va ovunque in alto a destra» → «fai lo stesso in dipendenti e partita iva»)**: in ANAGRAFICA → «+ Aggiungi massimale» → «Oppure scrivilo servizio per
  servizio», la casella «nome del servizio» propone mentre si scrive i servizi già registrati (`<datalist id="dip-svc-nomi">`, funzione `svcNomiDip(state)`
  accanto a `tettoVoci`, prop `svcNomi` di `SchedaContratto`): le voci dei massimali di **tutti** i dipendenti e, in **sola lettura** dallo stesso browser, il
  Listino (`spazioireos_opoc_listino`) e i servizi delle schede di Collaboratori (`spazioireos_opoc`); senza doppioni (maiuscole e spazi ignorati; vince la
  prima scrittura: massimali, Listino, schede), in ordine alfabetico. Si può sempre scrivere un nome nuovo; si salva col 💾 come prima. ⚠️ Scelta di Claude,
  dichiarata: anche i servizi di Collaboratori. **Salva**: già in alto a destra (testata ver239, barre ver242, «✔ Aggiungi» dei riquadri ver242): niente da
  spostare (misurato: 14px dal bordo destro, 8px dall'alto). ⚠️ Dicitura nuova, scritta da Claude: il suggerimento «Scrivi o scegli un servizio già
  registrato». **Provato**: `collaudo/ver246.cjs` **17/0** (confronto con la ver245: là nessun suggerimento; stessi pulsanti, stessa larghezza, il servizio
  scelto si registra e arriva in archivio solo col 💾, nei dati di Collaboratori non si scrive niente, 390px, 0 errori).
- 🙂 **ver245 (19/12/2026, Christian: «Per i pulsanti tortora usa delle iconcine carine di fianco al nome, se possibile.» → «Nu\* online e main»)**: solo i pulsanti tortora
  (`data-col=alt`) fuori dalle griglie (`table`, `.grid-wrap`) prendono un'icona colorata accanto al nome, messa dallo script dei colori (funzione nuova `colIcona`, chiamata da
  `colGiro`; tabelle `ICO_G`/`ICO_T`, stesso codice di Collaboratori rev 40, Fogli ore rev 48, USOINT ver189): ⬇ → ⬇️, ⤢ → ↔️, «+ » → ➕, ⤵ → ⤵️, ✔ → ✅… Solo il testo del
  pulsante, una volta; colori, funzioni, larghezze della pagina invariati (i pulsanti con l'icona nuova sono di qualche pixel più larghi; il 💾 resta nella prima riga della
  testata: `ver239` 41/0). ⚠️ Icone scelte da Claude. **Provato**: `collaudo/ver245.cjs` **47/0** (confronto con la ver244, banco `bash collaudo/prepara-banco.sh ver244`: Tabellone,
  Riepiloghi, Anagrafica, Costo orario, Query a 1500 e 390px; stessi pulsanti salvo le icone, stessi colori e `data-col`, cambiano solo i tortora fuori dalle griglie, larghezza
  identica, nessuna icona doppia, «🗑 Svuota mese» chiede ancora conferma, 0 errori). Batteria a zero falliti: `a01` 32 · `a02` 50 · `a03` 27 · `a04` 30 · `a05` 28 · `a06` 23 ·
  `a07` 64 · `a08` 10 · `ver213` 28 · `ver218` 17 · `ver224` 22 · `ver227` 19 · `ver230` 17 · `ver231` 13 · `ver232` 16 · `ver234` 12 · `ver235` 24 · `ver236` 44 · `ver237` 15 · `ver238` 50 ·
  `ver239` 41 · `ver239b` 28 · `ver240` 11 · `ver241` 25 · `ver242` 39 · `ver243` 24 · `ver244` 15. ⚠️ Attese aggiornate, non aggirate: i pulsanti si cercano senza il simbolo davanti;
  `a07`, `ver243`, `ver244` tolgono le icone prima del confronto delle scritte; `ver243` C04 non confronta la larghezza dei pulsanti con l'icona nuova.
- 🟣 **ver244 (18/12/2026, Christian: «Annulla, se presente, sia sempre morello»; su `main` dal 19/12/2026: «Porta, nu\*»)**: solo colori. Nello script dei colori
  della ver243 una regola in più (`colTipo`): un pulsante con «Annulla» nella scritta prende **`data-col=ann`**: fondo morello `#5b2a6b`, scritta gialla `#ffe600`,
  bordo = ombra interna 2px `#3b1846`, peso 800; da non utilizzabile grigiolino. Cambiano gli «Annulla» grigi delle finestre (Excel / PDF, Compila veloce,
  conferme delle cancellazioni come «🗑 Svuota mese», Mensilizza tutti, prospetto TFR), «↩︎ Annulla import» e «↩︎ Annulla azzeramento»; gli «Annulla» già morello
  (`btn-annulla-main`, ver242) restano `keep`, esattamente come prima. Testi, funzioni, larghezze invariati. Contrasto giallo su morello 8,33:1.
  **Provato**: `collaudo/ver244.cjs` **15/0** (confronto con la ver243, banco `bash collaudo/prepara-banco.sh ver243`: scritte e colori di tutti gli altri pulsanti
  identici nel Tabellone e in Anagrafica, «Annulla» largo come prima e che chiude, «🗑 Svuota mese» chiede ancora conferma e annullando i dati restano, 390px, 0 errori).
- 🎨 **ver243 (18/12/2026, Christian: «in tutti i progetti ove ci sono report excel da caricare o scaricare il pulsante sia verde ral 6037, se vi sono word il
  pulsante sia blu ral 5005. Eventuali altri pulsanti già non segnalati, siano color tortora ral 1020 con scritta bianca o morello» → «restano come sono i pulsanti
  per i quali già ti ho chiesto specifiche modifiche, ad esempio SALVA» → «il colore del carattere nei pulsanti tortora è C. Elimina divenga rosso #960018 con
  scritta a tuo gusto» → «ok, finisci Dipendenti e portala su main»)**: solo colori dei pulsanti, testi e funzioni invariati; stesse regole di USOINT ver187.
  Uno `<script>` semplice prima di `</body>` (fuori da React) dà a ogni `<button>` l'attributo **`data-col`** (`colTipo`, `colGiro`, MutationObserver con un giro
  per fotogramma, che guarda anche il cambio di `class`; si ricalcola solo se cambiano scritta, titolo o classe) e un foglio di stile con `!important` lo colora:
  **`xls`** Excel («Excel»/«xlsx» e «⬆ Importa», che carica anche Excel) verde RAL 6037 `#008B29`, scritta bianca; **`doc`** Word («📄 Contratto / Proroga /
  Trasformazione», «🔄 Aggiorna modello …») blu RAL 5005 `#154889`, scritta bianca; **`del`** cancellare («Elimina», «🗑», «Svuota», «Togli», ✕ col titolo
  «Elimina…/Togli…/Rimuovi…») rosso `#960018`, scritta bianca; **`alt`** tutti gli altri tortora chiaro `#d8cdb0`, scritta morello `#5b2a6b` grassetto; non
  utilizzabili grigiolini `#e5e7eb`/`#9ca3af`/`#cbd5e1`. Il bordo è un'ombra interna di 2px e il peso 700, così i pulsanti non si allargano (con un bordo vero
  la testata andava a capo e il 💾 Salva scendeva nella seconda riga). **`keep`** (come prima): Salva rosso (`.btn-save`, `.btn-salva2`) e Annulla morello
  (`.btn-annulla-main`), «📤 Pubblica i residui» giallo (`.btn-yellow`), «⤢ Adatta larghezza» acceso (`.btn-fit.on`), linguette dei mesi, zoom, anni, ✎ / ✏️,
  il pallino del permesso, la pulsantiera dei nomi (`.pulsp`), e con `data-col-tieni` l'elenco dei nomi di Costo orario e Anagrafica e i tipi di Query.
  Contrasto: morello su tortora 6,68:1, bianco su #960018 9,09:1, bianco su blu 9,05:1, ⚠️ bianco sul verde RAL 6037 4,44:1 (scritta in grassetto; colore scelto
  da Christian). **Provato**: `collaudo/ver243.cjs` **24/0** (confronto con la ver242 in `.banco/ver242`: scritte dei pulsanti identiche, larghezze della testata
  identiche, Salva nella prima riga, colori misurati, Svuota mese chiede ancora conferma, Excel scarica ancora, 390px, 0 errori).
- 🟥 **ver242 (17/12/2026, Christian: «fai subito i Salva spostati in alto a destra del loro riquadro (usa il rosso acceso come colore pulsante) e «Annulla»
  lascialo in fondo con pulsante morello e scritta gialla. Se non utilizzabili siano grigiolini»; prima: «in tutte le app il pulsante SALVA stesse in alto a destra
  della pagina o del box o della tabella interessata, purché in posizione non nascosta e non nascondente»)**: solo posizione e colori dei pulsanti; testi,
  funzioni, calcoli e dati invariati.
  1. **«💾 Salva» delle barre di Anagrafica e Costo orario**: erano subito dopo il titolo, a sinistra; ora sono l'**ultimo pulsante a destra** della barra
     (dopo «📊 Esporta Excel»; classe `tb-salva`, `margin-left:auto`, così anche quando la barra va a capo restano a destra). Il 💾 della testata era già
     a destra dalla ver239: non toccato.
  2. **Moduli «+ Aggiungi …» in fondo all'Anagrafica** (proroga, trasformazione, periodo del monte ore, massimale): il modulo aperto sta in un riquadro suo
     (classe `form-agg`, bianco, bordo `#cbd5e1`); **«✔ Aggiungi»** (rosso della ver239, `btn-salva2`) in **alto a destra** del riquadro (`form-agg-top`),
     sopra le caselle; **«Annulla»** in **fondo** (`form-agg-fondo`). Prima stavano tutti e due in fondo (proroga: accanto alla casella).
  3. **Finestra del permesso orario**: «Salva» nella **riga del titolo, a destra** (classe `modal-top`); «Annulla» resta in fondo, a destra; «Rimuovi»
     (rosso, a sinistra) non toccato.
  4. **⚙ AGGIORNA TABELLE CCNL**: «✔ Aggiungi questa tabella» a destra del titolo «Carica una tabella nuova», sopra le caselle (era in fondo accanto a
     «Svuota», che resta in fondo grigio: non è un «Annulla»).
  5. **«Annulla» di quei cinque riquadri**: classe nuova **`btn-annulla-main`**: fondo morello `#5b2a6b`, scritta gialla `#ffe600`, bordo 2px `#3b1846`,
     peso 800, 15px, alto almeno 38px, angoli 8px; da non utilizzabile grigiolino `#e5e7eb` / `#9ca3af` / `#cbd5e1` (come il rosso).
  **Non toccati** (non sono salvataggi né «Annulla» di questi riquadri, come già detto nella ver239): i pulsanti rossi di conferma delle cancellazioni
  (`ConfirmModal`), «Chiudi»/«✕», i `window.confirm`, «Compila N giorni» e il suo «Annulla», «✔ Applica a chi è spuntato» (Mensilizza tutti), «✔ Inserisci
  le righe spuntate» (prospetto TFR) e i loro «Annulla», i «Genera …» dei report, Backup/Importa/Esporta. Nessuna dicitura nuova.
  **Provato**: `collaudo/ver242.cjs` **39/0** (confronto con la ver241 in `.banco/ver241`; posizione misurata dentro ogni riquadro a 1280 e 390px, colori
  calcolati e grigiolino da spenti, «Annulla» che chiude senza scrivere, permesso, proroga, trasformazione, periodo, massimale e tabella CCNL che si
  registrano ancora, 390px senza scorrimento laterale, 0 errori). Batteria in `collaudo/LEGGIMI.md`.
- 📝 **ver241 (16/12/2026, Christian, dopo la verifica del suo modello «Modello contratto dipendenti con segnaposto - 16dic26 - ver1.docx», scritto coi nomi
  dei segnaposto di Titolari P.IVA: «tipologia assunzione da aggiungere anche part time verticale con sospensione retributiva mesi di luglio e agosto; frase
  orario la scrivo io nelle celle apposite; milano è sempre il luogo, Procedi con a), e con b)»)**. Prima la lettera di prova lasciava **37 segnaposto**; ora 0.
  1. **a) graffe staccate da Word** (`unisciGraffe`, `RE_GRAFFE_A`/`RE_GRAFFE_C`, chiamata in testa a `normalizzaSegnaposto`): l'ultima graffa di chiusura (o la prima di apertura) di un segnaposto
     staccata in pezzi di testo diversi si riattaccano; mai a cavallo di paragrafi, righe, celle o tabelle. Stessa correzione in Titolari rev 9 e Collaboratori rev 36.
  2. **b) nomi di Titolari nella lettera del Contratto** (`contractValues`; i nomi di prima restano tutti): NOME_COGNOME («MARIO ROSSI», `nomeCognomeLett`),
     NOME_COGNOME_TITOLO, NATO_A, SIG (dal sesso, senza sesso «nato/a», «Sig./Sig.ra»), RESIDENZA («Comune – indirizzo»), RESIDENZA_MAIUSCOLO, DATA_*_ESTESA e
     DATA_*_CON_ARTICOLO di nascita, contratto, avvio, conclusione («il 5 marzo» / «l'8 marzo», «dal …», «al …»/«all'…»; funzioni `dParti`, `dataEstesa`,
     `conArticolo`, `titoloParole`), TIPO_RAPPORTO (DETERMINATO/INDETERMINATO), **TIPOLOGIA_ASSUNZIONE** = «Part / Full time» + «Orizzontale / Verticale /
     Misto» (con FULL TIME solo «FULL TIME»), STRUTTURA (come STRUTTURA_EO_LOCALITA_EO_INDIRIZZO), ORE_SETTIMANALI (alla stipula, «19» non «19,00»),
     **FRASE_ORARIO** = «Orario: lunedì 9.00-13.00; mercoledì …» dalle celle «Orari settimanali» (`fraseOrario`; vuote = frase vuota e l'app lo dice),
     PROVA_GIORNI, RETRIBUZIONE_ORARIA (= Importo orario base), GIORNO_LIQUIDAZIONE(_ESTESO) («l'8°»), GIORNO_FOGLI_ORE, **LUOGO_FIRMA = «Milano»** sempre,
     ACCESSO_TUTTI/ACCESSO_COMUNI («X» o spazio), CORSO_GDPR_NOTE (vuoto = riga da compilare a mano). Per un tempo indeterminato la data di conclusione è vuota
     senza domanda; le crocette vuote non contano come dati mancanti (`vuotiConsentiti`, quarto parametro facoltativo di `compilaModello`). Proroga e
     Trasformazione non toccate.
  3. **ANAGRAFICA**: sezione nuova **«Lettera del contratto»** (Paga: giorno del mese dopo · Foglio ore: consegna entro il giorno (del mese dopo) · Accesso ai
     dati (atto di nomina), tendina giallina · Corso GDPR: motivazione dell'esenzione o altra prova); vuoti valgono come in Titolari (8, 5, solo dati comuni).
     Nell'Excel dell'Anagrafica un foglio in più. In «Orizzontale / Verticale / Misto» la voce **«VERTICALE CON SOSPENSIONE RETRIBUTIVA MESI DI LUGLIO E
     AGOSTO»** (parole di Christian). Nessun calcolo toccato (`a.orizz` non entra in nessun conto).
  ⚠️ Diciture nuove, scritte da Claude: il titolo della sezione, le quattro etichette, le due voci della tendina, le note «vuoto = 8/5», «Orario:» davanti
  alla frase. ⚠️ Nel modello di Christian «è assunto» è scritto al maschile (testo suo, non un segnaposto). **Provato**: `collaudo/ver241.cjs` **25/0**
  (confronto con la ver240 in `.banco/ver240`; modello INVENTATO con le graffe staccate; tempo determinato, indeterminato, full time, verticale con
  sospensione, senza sesso; modello coi nomi di prima identico alla ver240); col modello vero di Christian (solo nello scratchpad) 0 segnaposto rimasti.
- 🗜️ **ver240 (16/12/2026, Christian ha incollato l'errore «Failed to execute 'setItem' on 'Storage': Setting the value of 'spazioireos_contratto_template_v1'
  exceeded the quota.» caricando un modello Word, poi «procedi»)**: tutte le app di spazioireos.github.io usano **una sola memoria del browser** (localStorage,
  circa 5 MB): dati e backup di Collaboratori, modelli di Collaboratori e Titolari P.IVA, Rendicontazione progetti, dati e modelli di Dipendenti. Dipendenti
  ricomprimeva il modello caricato **senza compressione** (JSZip di serie «STORE»), quasi il doppio del file Word.
  1. I tre modelli (Contratto, Proroga, Trasformazione) si salvano **compressi** (`MOD_ZIP_OPZ` = base64 + DEFLATE livello 6): misurato, il modello Titolari
     ver10 da 313.000 a 187.000 caratteri; un modello di prova di 1500 paragrafi da 283.200 a 6.800. Il contenuto non cambia (la lettera si genera uguale).
     ⚠️ I modelli già in memoria restano come erano finché non si ricaricano.
  2. Se la memoria è piena (`salvaModelloLS`), al posto del messaggio inglese: «Il modello del contratto NON è stato salvato: la memoria di questo browser, che
     tutte le app del gestionale usano insieme (circa 5 MB), è piena. Il modello pesa … MB. Adesso la memoria è occupata così: … (in tutto … MB). Il modello di
     prima e i dati sono rimasti com'erano: non ho cancellato niente.» (`memoriaPerApp`, `memAppDi`, `memMB`: chiavi raggruppate per app). Niente si cancella da solo.
  ⚠️ Diciture nuove, scritte da Claude: l'avviso e i nomi dei gruppi. Nessun calcolo, dato o lettera toccati. **Provato**: `collaudo/ver240.cjs` **11/0**
  (confronto con la ver239 in `.banco/ver239`: là senza compressione e messaggio inglese; memoria riempita fino in fondo con dati finti; avviso anche a video
  caricando il file dall'Anagrafica; 0 errori). Batteria: `ver237` 15 · `ver238` 50 · `ver239` 41 · `ver239b` 28 · `a01` 32 · `a04` 30 · `a06` 23 · `a07` 64, zero falliti.
- 🟥 **ver239 (16/12/2026, Christian: «d'ora in poi in tutte le app il pulsante salva sia in rosso vivo e scritta gialla in alto a dx, ben visibile e si
  schiarisca o diventi grigiolino se non utilizzabile»; «omogeneizza le app collaboratori-dipendenti-titolari: ad esempio dipendenti ha la tendina per scegliere il
  ruolo, ma titolari no»; «anche le etichette devono essere il più possibile uguali, salvo specificità»; «parti»)**. ⚠️ Il numero ver239 qui è
  un'altra cosa: la «Rettifica ore pagate a cedolino» della decisione «Nessuna ver239» (14/12) resta NON fatta.
  1. **«💾 Salva»** (i tre principali: testata, barra dell'Anagrafica, barra del Costo orario; classe `.btn-save`, blocco CSS ver239 in fondo al `<style>`):
     utilizzabile = sfondo **#e10600**, scritta **#ffe600**, bordo 2px #7f0000, 900, 15px, alto 40px, angoli 8px, ombra; il pulsare resta (solo l'ombra,
     `pulseSalva`); non utilizzabile = **#e5e7eb**, scritta #9ca3af, bordo #cbd5e1, senza ombra, cursore normale (prima malva #A18594 spento e rosso
     #dc2626 acceso). Testo invariato. **Nella testata è l'ultimo a destra della PRIMA riga** a ogni larghezza (misurato 390 · 768 · 1024 · 1280 · 1500 ·
     1700): spostato dopo «🖨️ Report PDF A4» con un a-capo `.hdr-break` (1240-1499px, come nell'anteprima approvata); ≥1500px la testata sta su una riga e
     il pulsante va in fondo (`order`); 761-1239px sale subito dopo l'anno (le altre azioni nella riga sotto); ≤760px sta accanto al titolo (classe
     `.hdr-tit`), che va a capo. Sotto i 1500px lo spazio fra le righe della testata è fatto coi margini (5+5) invece che col gap, così l'a-capo non
     aggiunge altezza: testata alta come prima (151px a 1280, 101px a 1500 e 1700, 201px a 768); a 390px +22px (titolo su due righe).
     ⚠️ Se una riga non basta (per esempio con «↩︎ Annulla import» acceso, o caratteri più larghi), il pulsante resta a destra ma nella seconda riga.
  2. **Etichette dell'Anagrafica** (solo le scritte: chiavi, dati e segnaposto delle lettere invariati): «Ruolo / qualifica» → **«Qualifica / ruolo»**,
     «Luogo di lavoro» → **«Ambito di lavoro»**, «Specifica struttura (nome istituto/centro…)» → **«Struttura (nome istituto / centro)»**, «Ubicazione /
     indirizzo» → **«Comune e indirizzo»**. Il titolo della sezione «Luogo di lavoro» resta. Seguono le intestazioni dell'Excel dell'Anagrafica (si fanno
     dalle etichette): «QUALIFICA / RUOLO», «AMBITO DI LAVORO»…; nessun import legge quelle intestazioni.
  3. **Tendine comuni** (stessi elenchi in Collaboratori e Titolari P.IVA): `QUALIFICHE` = 18 voci nell'ordine di Christian, `LUOGHI_LAVORO` = 7 voci; in
     fondo **«ALTRO…»** con una casella di testo (si salva il testo scritto; componente `AnaSceltaAltro`, classe `.ana-altro`). Un valore salvato che non è
     nell'elenco si mostra come «ALTRO…» col suo testo e non si perde. **Livello di inquadramento**: tendina `LIVELLI_CCNL` (i 13 livelli, le stesse
     chiavi di `MINIMI_CCNL`); un valore fuori elenco resta come voce in più. Anche «Nuovo livello» della trasformazione è una tendina («—» + 13 livelli),
     stesse regole di prima. Il dato salvato è la stessa stringa («D2»), quindi {{LIVELLO}} e i conti non cambiano.
  ⚠️ Diciture nuove, scritte da Claude: «ALTRO…» (già in Collaboratori), il segnaposto «scrivi qui», «—» come voce vuota del nuovo livello. **Nessun
  calcolo toccato**: Costo orario di ALFA, BETA, GAMMA identico alla ver238; con D2 scelto dalla tendina uguale alla ver238 con D2 scritto a mano.
  **Provato**: `collaudo/ver239.cjs` **41/0** (confronto con la ver238 in `.banco/ver238`); batteria in `collaudo/LEGGIMI.md`. ⚠️ Attese aggiornate, non
  aggirate: `a04` (etichetta «Struttura (nome istituto / centro)», «Nuovo livello» scelto dalla tendina). ⚠️ Non verificato: Firebase vero e i caratteri
  veri del computer di Christian (il punto in cui la testata va a capo dipende dalla larghezza dei caratteri).
  4. **Seconda parte, stessa ver239** (Christian, 16/12/2026: «adegua anche i vari box o pagine delle app» → «Tutti i Salva», «Stesse etichette ovunque»):
     - **Pulsanti che salvano dentro finestre e riquadri**, classe nuova **`.btn-salva2`** (stesso aspetto del 💾: #e10600, scritta #ffe600, bordo 2px
       #7f0000, 900, 15px, alto 40px; spento #e5e7eb/#9ca3af/#cbd5e1): «Salva» della finestra del **permesso orario**; i quattro «**✔ Aggiungi**» dei
       riquadri in fondo all'Anagrafica (proroga, trasformazione, periodo del monte ore, massimale); «**✔ Aggiungi questa tabella**» (⚙ AGGIORNA TABELLE
       CCNL). Erano malva/blu. Testi e funzioni invariati; «Annulla» accanto non toccato (dove va a capo, andava a capo anche prima: misurato).
     - **Non toccati** (non salvano, o sono azioni da decidere con Christian): «Compila N giorni» (Compila veloce), «✔ Applica a chi è spuntato»
       (Mensilizza tutti), «✔ Inserisci le righe spuntate» (prospetto TFR), i «Genera …» dei report, i pulsanti rossi di conferma (cancellazioni),
       «📤 Pubblica i residui», «🔖 Assegna i codici mancanti», «🔗 Aggancia gli account di Fogli ore», «+ Crea scheda …», i «+ Aggiungi …» che aprono i
       moduli o aggiungono righe (sostituzione, voce, servizio), Backup/Importa/Esporta, «🔄 Aggiorna modello …».
     - **Etichette comuni anche fuori dall'Anagrafica**: Costo orario, «Il contratto»: «Assunto il» → **«Data avvio / assunzione»**, «Ore settimanali» →
       **«Monte ore settimanali»** (anche nella tabellina «Da dove escono le ore teoriche»), «Livello» → **«Livello di inquadramento»**; Excel del Costo
       orario «ORE SETT.», «LIVELLO» → «MONTE ORE SETTIMANALI», «LIVELLO DI INQUADRAMENTO»; Query «📅 In forza alla data» (tabella ed Excel): «Livello»,
       «Data assunzione» → «Livello di inquadramento», «Data avvio / assunzione»; trasformazione: «Nuovo livello» → «Nuovo livello di inquadramento»,
       «Nuovo monte ore/sett» → «Nuovo monte ore settimanali». **Restano specifiche** (significato diverso o griglie strette): «A) ORE SETT» del
       Tabellone, «Liv.» e «h/sett» nella tabella dei pezzi del Costo orario, «Scade il» (scadenza effettiva con le proroghe), «Scadenza originale /
       effettiva» della Query, il titolo «Monte ore (anche temporaneo)», i segnaposto delle lettere. Chiavi e dati invariati.
     **Provato**: `collaudo/ver239b.cjs` **28/0** (confronto con la ver238: il «Salva» del permesso era malva; colori misurati da utilizzabile e da spento;
     permesso, proroga, trasformazione e tabella CCNL che si salvano ancora; etichette a video e negli Excel; 390px; 0 errori). ⚠️ Attese aggiornate, non
     aggirate: `a07` e `ver238` (le etichette nuove del Costo orario e della Query si riportano alle vecchie prima del confronto). Batteria in `collaudo/LEGGIMI.md`.
- 📊 **ver238 (13/12/2026, Christian: «Nu\* per quanto rimane da fare», cioè l'adeguamento degli Excel allo standard A4 del §10.9 deciso il 12/12)**:
  tutti gli Excel di Dipendenti passano da SheetJS a **ExcelJS 4.4.0** (caricata solo al clic, modulo `xa4` uguale a Fogli ore rev 38 e Collaboratori rev 33, con
  due aggiunte compatibili: `R.stili` = colore di una sola cella, `R.note` = commento della cella; un numero in una colonna di date o di testo resta un numero).
  Aiuti nuovi `xdRif`, `xdErr`, `xdData` («gg/mm/aaaa» → data vera), `xdFoglio` (tabella semplice → foglio A4, tipo delle colonne dai valori).
  Ogni file: A4 (orizzontale o verticale secondo la larghezza), una pagina in larghezza, intestazione ripetuta, «Pagina N di M», autore Christian,
  «C.F./P.IVA 06314390961 · Dati al gg/mm/aa», ore a tre decimali come nell'app, euro con due, date in gg/mm/aa. **Nessun numero cambia** e nomi dei file uguali.
  1. **Excel del mese** (`esportaExcel`): stesso foglio per mese (giorni × dipendenti, codici e giorni rossi colorati, permessi nel commento, TOT, note e
     permessi sotto), A4 orizzontale.
  2. **Costo orario**: stesse colonne, il periodo nel sottotitolo, in fondo la riga **TOTALE** di ore e costo.
  3. **Riepiloghi**: stessi otto fogli; in «Per mese» la riga **TOTALE** dei mesi.
  4. **Anagrafica**: prima un foglio solo di 70 colonne (illeggibile stampato), ora **un foglio per sezione** della scheda (Dati anagrafici, Residenza,
     Domicilio, Contratto, …), con COGNOME NOME davanti; stessi campi e valori, l'importo orario totale in «Economico».
  5. **Query** (`qExport`, cinque file): titolo, intestazioni, gruppi («ENTRATI», «USCITI») e TOTALE come prima, in A4.
  ⚠️ Diciture nuove, scritte da Claude: i titoli dei fogli («Report Ore mensile — Mese Anno», «Anagrafica dipendenti — ‹sezione›», «Riepiloghi — ‹periodo›»,
  «Periodo: …»), le righe TOTALE aggiunte. **Provato**: `collaudo/ver238.cjs` **50/0** (confronto con la ver237 in `.banco/ver237`: in tutti i nove file ci
  sono ancora tutti i numeri e tutte le scritte della ver237; impostazioni di stampa; LibreOffice → PDF in A4). Batteria: `a01`…`a08` a zero falliti, `ver234`
  12/0, `ver236` 44/0, `ver237` 15/0. ⚠️ Attese aggiornate, non aggirate: `a06` A06.14 (le colonne dell'Anagrafica si contano su tutti i fogli), `ver237` V01 e
  V06 (versione letta dal file). `rigenera.py` serve ora anche ExcelJS (dal banco comune).
- 📄 **ver237 (13/12/2026, audit del sistema contrattuale; Christian: «P1, p2, p3 nu\*», autorizzati M1-M11, niente merge su `main`)**: solo le tre lettere.
  1. **P3/M3**: la lettera **Contratto** riporta livello e ore **alla data di stipula** (`valoriStipula`: data contratto, se manca la data di avvio; livello e
     ore di assunzione più le sole trasformazioni già decorse a quel giorno; i monte ore temporanei non contano). Prima usava i valori di oggi (con una
     trasformazione successiva la lettera del 2025 diceva D3 e 25 ore invece di D2 e 19). Proroga e Trasformazione invariate.
  2. **M5**: i nomi dei segnaposto si riducono alla stessa forma di Collaboratori (`canonSegn`, `SEGN_COLLEG`, `SEGN_SINON`): maiuscole, niente parole di
     collegamento, sinonimi (CF = CODICE_FISCALE, IND_RESIDENZA = INDIRIZZO_RESIDENZA, IND_DOM = IND_DOMICILIO, INDIRIZZO_EMAIL = EMAIL…), quindi
     `{{DATA_nascita}}`, `{{DATA NASCITA}}` e `{{DATA_NASCITA}}` valgono uguale. In più **SESSO** e **CAP_RESIDENZA** nel Contratto, **SESSO**, **CAP_RESIDENZA**,
     **EMAIL** in Proroga e Trasformazione. I nomi vecchi funzionano tutti; i modelli caricati non si toccano.
  3. **M4** (`compilaModello`, `normalizzaSegnaposto`, `segnRimasti`, `lettereControllo`): segnaposto spezzati da Word ricomposti; se il modello usa dati vuoti
     della scheda o segnaposto che l'app non conosce, **domanda prima di scaricare** («OK = genera lo stesso · Annulla = non generare…»), come Collaboratori
     (avviso con scelta, non blocco). Annullando: «Lettera non generata (annullata da te)…». La Proroga fa ancora due giri di sostituzione, come prima.
  4. **M9** (`avvisoModello`, `_modelliFuoriCloud` riempita da `withTemplatesForCloud`): dopo la lettera, avviso se si è usato il **modello di serie** o se il
     modello personalizzato non è entrato nel cloud (troppo grande). Niente collection nuova e niente regole nuove.
  ⚠️ Diciture nuove, scritte da Claude: la domanda prima di scaricare, il messaggio dell'annullo, i due avvisi sul modello. **Provato**: `collaudo/ver237.cjs`
  **15/0** con modelli Word inventati (confronto con la ver236 in `.banco/ver236`); batteria in `collaudo/LEGGIMI.md`. `rigenera.py` serve ora anche JSZip.
  ⚠️ **Non provato**: i modelli Word veri di Christian e l'apertura dei .docx in Word.
- 🧭 **ver236 (11/12/2026, su `main` dall'11/12/2026: «Nu\*»; dopo l'analisi «RICERCA DI NUOVE FUNZIONALITÀ», Christian: «Solo A1, b3, b4»; per A1 «1a 2a»)**: tre strumenti, nessun
  calcolo toccato.
  1. **A1 · «📎 Carica prospetto TFR (PDF)»** (ANAGRAFICA → Azioni su tutti): legge nel browser il «Prospetto riassuntivo T.F.R.» di dicembre del
     programma paghe (formato «Paghe Infinity», pagine ruotate o dritte) con **pdf.js 3.11.174** caricato da cdnjs solo quando si preme
     (`caricaPdfJs`, `PDFJS_URL`, `PDFJS_WORKER`); il file non si salva. Funzioni `pdfRighePagina` (righe ricostruite dalla direzione del testo),
     `pdfLeggiRighe`, `tfrNum`, `tfrProspettoLeggi` (persona = «codice NOME data età SITUAZIONE al …», fondo = «T.F.R. al 12/AAAA», una persona può
     continuare nella pagina dopo; rifiuta i prospetti non di dicembre), `tfrAttuale` (fondo già in scheda: elenco per anno o caselle vecchie),
     `tfrProspettoRighe` (abbina col nome via `foChiave`, o un nome che contiene l'altro se uno solo; raggruppa le versioni), `tfrListaCon`.
     Tabella di controllo: nome nel prospetto → scheda, importo, «Adesso in scheda», tasso di rivalutazione del prospetto (rivalutazione ÷ fondo
     dell'anno prima, con l'ISTAT implicito: **solo mostrato, l'ISTAT dei valori comuni non si tocca** — 2a). **1a**: se la stessa persona ha
     importi diversi (due prospetti nello stesso PDF) si sceglie a mano; senza scelta «✔ Inserisci» si ferma e la nomina. Chi non ha scheda,
     chi ha fondo zero (liquidato) e chi ha già lo stesso importo non si scrivono. Conferma con l'elenco, poi `onTfrProspetto` (App) scrive
     `dp.ana.tfrFondi` in una sola copia dello stato (la riga dell'anno si sostituisce); se l'elenco era vuoto e le caselle vecchie avevano un altro
     anno, quella riga entra anche lei (altrimenti si perderebbe). Serve 💾. ⚠️ Sui dati veri (backup del 19/11) i fondi al 31/12/2025 erano già
     scritti nelle caselle vecchie, uguali al prospetto «non liquidati»: quest'anno non cambia niente.
  2. **B3 · «✔ Verifica incongruenze»** (ANAGRAFICA → Azioni su tutti): funzione `verificaIncongruenze(state, anaCen, oggi)`, **solo lettura**.
     Gruppi: Contratto (data di assunzione, livello, ore settimanali, tempo determinato senza scadenza), Collegamenti (per chi è in forza: codice
     operatore, aggancio a Fogli ore, collegamento ad Anagrafiche se si legge), Costo orario (in forza, assunti prima dell'anno, senza TFR al 31/12
     dell'anno prima), Tabellone (scritte non riconosciute, minuti fuori griglia, ore fuori dal periodo di contratto, ore dichiarate mancanti dai
     mesi da ottobre 2026 al mese prima di oggi), Doppioni (stesso nome, stesso codice). «Apri» porta alla scheda o al mese (`onVaiMese`).
  3. **B4 · «🧭 Chiudi il mese»** (barra del Tabellone): riquadro di 9 passi col semaforo — Fogli ore chiusi (stato di ogni persona, ➖ se Fogli ore
     non risponde), celle a posto, ore dichiarate inserite, dichiarate che tornano (stesso conto del verdetto ver218), modifiche salvate (💾),
     residui pubblicati (📤), report PDF A4 per le paghe del mese, backup JSON, mese bloccato (🔒). I pulsanti fanno le stesse cose di quelli in alto;
     report e backup risultano fatti solo se premuti da lì, nella sessione (`chmFatto`). Per leggere lo stato di Fogli ore le quattro letture della
     scheda (`foLeg`, `foOmon`, `foDiff`, `foStato`) sono state **spostate senza cambiarle** nella funzione `foInfoDi(dp, recDp)` di App.
  ⚠️ Diciture nuove, scritte da Claude: i tre pulsanti, titoli, spiegazioni, testi dei controlli e dei passi, avvisi e conferme. Classi `.tfr-*`,
  `.ver-*`, `.chm-*`. **Provato**: `collaudo/ver236.cjs` **44/0** (confronto con la ver235: nessuno dei tre pulsanti; prospetti INVENTATI da
  `collaudo/genera-prospetto-tfr.cjs`, pagine ruotate e dritte, persona su due pagine, novembre rifiutato, file rotto; Costo orario che usa il fondo
  nuovo; 390 e 1280px). Sul prospetto vero (solo nello scratchpad): 21 righe lette, i due importi di DI LECCE, CHIODI e FERRARI riconosciuti.
  Banco: `prepara-banco.sh` installa anche `pdfjs-dist@3.11.174`, `rigenera.py` lo serve in `lib/`.
- 🏖 **ver235 (09/12/2026, Christian: «nel riepilogo che mi fai preso dal Foglio ore compilato, non mi segni in tabellina che la persona ha chiesto ferie o
  permessi o quant'altro? Devi segnarlo. Inoltre la riga Totale ore mese da Fogli ore deve essere più evidente» → «Tutte e due», «un po' più grande e
  incorniciato; inoltre le assenze me le metti in evidenza con sfondo del colore del dipendente»)**: nel riquadro «📋 Totale ore mese da Fogli ore» (ver224)
  sotto le righe dei servizi la tabellina ha ora una riga per ogni **assenza** di Fogli ore («🏖 Assenza: FERIE» → «2 giorni: 5, 6 ottobre»; un'assenza
  scritta su più servizi conta una volta, come sopra), la riga **«⏱ Permessi orari»** (totale e giorno per giorno: «giorno 6 2,000 h · giorno 13 1,500 h»)
  e la riga **«🔒 Chiusura del mese»** con la risposta sul completamento («+ Chiede ferie/permessi a completamento», col «+» blu elettrico; «Lascia così (non
  chiede ferie/permessi a completamento)»; «mese chiuso, nessuna risposta sul completamento»; «mese non ancora chiuso: nessuna risposta sul completamento»).
  Queste righe hanno lo **sfondo nel colore del lavoratore** (`--tl-box`, classe `.fo-tot-ass`). Il titolo è a 16,5px dentro una **cornice** di 2px nel
  colore del lavoratore (`.fo-tot-cornice`). `foDettaglioMese` dà in più `assGiorni` e `permGiorni` (stessi dati, solo lettura); la chiusura è quella di
  `foChiusuraMese`. Nessun calcolo cambia, in Fogli ore non si scrive niente; pastiglie e righe dei servizi identiche. ⚠️ Diciture nuove, scritte da
  Claude: le etichette e i testi delle righe nuove. **Provato**: `collaudo/ver235.cjs` **24/0** sul banco comune 8340 (confronto con la ver234 in
  `/dip234/`, 1500 e 390px); `ver224` 22/0 e `ver228` 18/0 (attese aggiornate, non aggirate: contano solo le righe dei servizi / tolgono le righe nuove
  prima del confronto dei testi); `ver187` 32/0 · `ver227` 19/0 · `a01` 32/0 · `a02` 50/0 · `a06` 23/0 · `a07` 64/0 · `ver234` 12/0; interconnessioni `ic-01-b1` 16/0 (+1 parziale come
  sempre) · `b5` 12/0 · `b10` 26/0.
- 📝 **ver234 (08/12/2026, Christian: «Nel report paghe mancano, sotto ogni dipendente, le note che io metto a tabellone, es. Rimborso km»)**: nel
  «🖨️ Report PDF A4 per le paghe», sotto lo schema del cedolino di ogni persona, il riquadro ambra **«NOTE DEL MESE»** (stesso stile e stesso
  titolo del Report storico; poi, Christian: «Mettilo con sfondo giallino», sfondo giallino `#fff59d` con l'intestazione gialla `#fde047` e la cornice ambra, tutte le righe uguali) con le righe di `vociLines(rec)`: ogni voce della tendina col suo dettaglio («INSERIRE RIMBORSO KM: 120 €»; le voci
  senza dettaglio come «CHIUDERE ANCHE CON TFR» da sole) e la nota libera. Chi non ha note non ha il riquadro. Le note entrano nella prova della
  mezza pagina (`prova`, `optN`): se servono, il carattere della persona scende (es. 6 note → 6 pt) per restare a due persone per foglio; se non ci
  stanno nemmeno così la persona va a foglio intero come prima. **Nessun numero cambia** (giorni, schema, totali identici alla ver233); il Report
  storico non è toccato. ⚠️ Scelta di Claude: con molte note il carattere di quella persona è più piccolo. **Provato**: `collaudo/ver234.cjs` **12/0**
  (confronto con la ver233 in `/ver233/`, PDF vero); `ver208` 29/0 · `ver209` 17/0 · `ver216` 13/0 · `ver217` 10/0 · `ver221` 20/0 · `a06` 23/0 ·
  `a02` 50/0 · `a07` 64/0.
- 🗂 **ver233 (05/12/2026, Christian: «voglio la stessa cosa anche per Dipendenti, cioè una persona segnata «Dipendente» in Anagrafiche che compare in
  Dipendenti da creare»)**: in **ANAGRAFICA**, sotto «Azioni su tutti», il riquadro **«🗂 In Anagrafiche ci sono N persone segnate «Dipendente» che qui non
  hanno ancora una scheda»** (classe `.ana-crea-box`, funzione `anaDipDaCreare(state, anaCen)`): schede di Anagrafiche con `dip` vero, non archiviate, il cui
  `legami.dip` (dalla rev 6 di Anagrafiche = l'identificativo della scheda) non è l'id di nessun dipendente. Per ciascuna **«+ Crea scheda NOME»**
  (`creaDaAna` in `App`): crea il dipendente con **id = quel legame**, nome «COGNOME NOME», i 13 dati anagrafici copiati, `anaId`, la sigla = il codice di
  Anagrafiche se libero, e gli stessi valori di partenza di «+ Dipendente»; apre la sua scheda (dati anagrafici grigi, da Anagrafiche); si salva col 💾. Se c'è
  già un dipendente con lo **stesso codice fiscale o lo stesso nome** NON si propone di crearlo (doppione): «NOME: c’è già «…» qui — collegali in Anagrafiche
  con «⬅ Trasferisci da Dipendenti»» (il trasferimento li unisce e mette il legame vero). In Anagrafiche non si scrive niente. Nessun calcolo toccato.
  ⚠️ Diciture nuove, scritte da Claude: il riquadro, «+ Crea scheda …», l'avviso del doppione, l'avviso a comparsa dopo la creazione. **Provato**:
  `rendicontazione-usoint/collaudo/interconnessioni/ic-04-b12-da-creare.cjs` **25/0** (confronto con la ver232 in `/dip232/`).
- 👆 **ver232 (05/12/2026, Christian: «quando apro … il costo orario in Dipendenti [compare di default il primo in ordine alfabetico]. Forse anche
  altrove. Servirebbe che ciò non accada, ma ci sia un'eventuale pulsantiera subito, da cui agire»; su `main` dal 05/12/2026: «Nu\*»)**: **Costo orario**, **Anagrafica** e **Query →
  🎯 Massimali** si aprono **senza nessuno scelto**. Costo orario e Anagrafica: l'elenco delle persone a sinistra (sul telefono sopra) è la pulsantiera,
  nessun nome evidenziato, al posto della scheda il riquadro tratteggiato «Scegli una persona: tocca il suo nome nell'elenco.» (classe `.sceglip`);
  `selId` parte da `null`, `scelto` = la persona toccata, `dp` resta `scelto || dips[0]` solo per i conti (nessun calcolo toccato). L'Excel del Costo
  orario («📊 Esporta Excel», tutti i dipendenti) funziona come prima. ✎ nel Tabellone e «+ Dipendente» aprono ancora la loro scheda (`selInit`);
  ripremendo la linguetta «📇 Anagrafica» da un'altra vista si riparte senza nessuno scelto (`setAnaSel(null)`). Query → 🎯 Massimali: al posto
  della prima persona, «Scegli una persona: tocca il suo nome.» e una pulsantiera (classe `.pulsp`) con chi ha un massimale; toccando un nome la
  tabella è quella di prima. ⚠️ Diciture nuove, scritte da Claude: le due frasi «Scegli una persona…». **Provato**: `collaudo/ver232.cjs` **16/0**
  (confronto con la ver231 in `/ver231/`: Costo orario di BETA identico, 390 e 1280px, 0 errori). ⚠️ Attesa aggiornata, non aggirata: `a07` sceglie la
  prima persona prima di confrontare il testo di Anagrafica e Costo orario con la versione di riferimento.
- 🔷 **ver231 (04/12/2026, Christian: «nel tabellone, se non ho inserito le ore dichiarate dammi un alert con triangolo … di fianco alla cella» →
  «triangolo blu elettrico e punto esclamativo giallo»)**: sulla riga di E), subito a destra della casella «Ore dichiarate (uso interno)», un
  triangolo blu elettrico `#0033ff` col punto esclamativo giallo `#ffd400` (SVG, classe `.dich-manca`, 20px: Christian «non troppo grosso») quando la casella è vuota e il mese
  ha dati nel Tabellone (`recHasData`); suggerimento «Ore dichiarate non inserite: scrivile nella casella qui accanto». Scritte le dichiarate
  sparisce. **Solo vista**: nessun dato o calcolo cambia. ⚠️ Dicitura del suggerimento scritta da Claude. ⚠️ Nei mesi senza ore il triangolo non
  compare (scelta di Claude, dichiarata: altrimenti comparirebbe su tutti i mesi futuri). **Provato**: `collaudo/ver231.cjs` **13/0** (confronto con
  la ver230 in `/ver230/`, 1500 e 390px). Batteria sulla ver231 a zero falliti: `a01`…`a08`, `ver187`, `ver211`, `ver213`-`ver231` (tranne ver216/217, che falliscono di proposito come già detto).
- 🗓️ **ver230 (04/12/2026, Christian: «Come ci comportiamo con il 7/12? alcuni, essendo patronale, non ne hanno diritto» → «Scelta in anagrafica»)**:
  in ANAGRAFICA → Contratto la tendina **«7 dicembre (Sant'Ambrogio)»** (campo `dp.ana.festa712`, tipo `s712`): vuoto = «festivo (lavora a Milano)»,
  di serie, come prima; `"NO"` = «giorno normale (lavora fuori Milano)». Funzioni nuove `fuoriMilano(dp)` e **`festivitaDip(anno, dp)`** (= `festivitaSet`
  senza il «12-7» per chi è fuori Milano), usate dove i conti riguardano una persona: `festGoduteMese`, `contaFestivita`, `festGoduteErosiveGiorni`,
  `festOreNonEroseMese`, `cedolinoBox`, `meseTuttoAN`, il report PDF per le paghe, la scheda del Tabellone (`fset` per persona) e «Compila veloce».
  Per chi è fuori Milano il 7/12 si compila e non conta come festività goduta né non goduta: Risultato del mese, F/F2/G, massimale, box del cedolino e
  Costo orario lo seguono. ⚠️ **Non toccati**: Fogli ore (il 7/12 resta festivo per tutti, scelta di Christian), l'Excel del mese (la colonna dei
  giorni resta rossa: è una sola per tutti), i report non più richiamati. ⚠️ Sui dati veri nessuno è segnato: nessun numero cambia finché non lo si
  sceglie. ⚠️ L'Excel dell'Anagrafica ha una colonna in più. ⚠️ Diciture scritte da Claude: le due voci della tendina e la riga sotto.
  **Provato**: `collaudo/ver230.cjs` **17/0** (confronto con la ver229 in `/ver229/`: festività di BETA 4 → 3, Risultato −3,167, Costo orario 2026
  −51,35 € e 2025 −42,78 € solo per BETA, ALFA identico, 💾, 1280 e 390px). Batteria sulla ver230 a zero falliti: `a01`…`a08`, `ver187`, `ver211`, `ver213`-`ver229`, `ic-01-b10` (in `a07` la tendina nuova si toglie prima del confronto dei testi: attesa aggiornata, non aggirata).
- 🗒️ **ver229 (04/12/2026, Christian: «Nel tabellone, nella tendina delle note, inserisci anche HA DIRITTO AL 07/12 FESTIVO PERCHE' LAVORA IN MILANO
  e NON INSERIRE IL 07/12 FESTIVO PERCHE' LAVORA FUORI MILANO»)**: due voci nuove in fondo a `CAT_NOTE`, con le parole di Christian, senza dettaglio
  (`text:false`, come «CHIUDERE ANCHE CON TFR»). ⚠️ Conseguenza: nei Riepiloghi la tabella «Voci note utilizzate» e il suo Excel hanno due colonne in
  più, in fondo. **È solo una nota**: nessun calcolo cambia, il 7 dicembre resta festivo per tutti in `festivitaSet` (ver79). **Provato**:
  `collaudo/ver229.cjs` **12/0** (confronto con la ver228 in `/ver228/`, voci salvate col 💾, Riepiloghi a 1280 e 390px). ⚠️ Attese aggiornate, non aggirate:
  `ver215` N01 (la voce della ver215 non è più l'ultima), `a07` (le due voci tolte prima del confronto dei testi), `ver228` W01 (targhetta letta dal file) e
  W06 (le due voci tolte prima del confronto).
- 🎨 **ver228 (04/12/2026, Christian: «Non vedo nel tabellone di dipendenti i box con sfondo come richiesto»; su `main` dal 04/12/2026: «Nu\* main»)**: la tinta della
  ver227 (0,07) sembrava bianca e i riquadri azzurrini erano rimasti azzurrini. Ora lo sfondo della scheda è `tinta(colore, 0.15)` e i tre riquadri che
  erano `#eef5fc` fisso — «🧾 DA INSERIRE A CEDOLINO» (`.ced-box`), la casella «F)» (`.foot-noner`) e l'intestazione della tabella «📋 Totale ore mese da
  Fogli ore» (`.fo-tot-tab th`) — prendono il colore del lavoratore `tinta(colore, 0.30)` con bordo `tinta(colore, 0.80)` (variabili CSS `--tl-box` /
  `--tl-bordo` messe sulla `.emp-card`). I riquadri col colore proprio (guida «Ore che NON erodono», G) finanziatore, Risultato del mese, Note) e la riga
  «COSA DEVE RISULTARE IN E» (0,16, ver227) restano com'erano. **Solo colori**: testi, dati e calcoli identici. **Provato**: `collaudo/ver228.cjs` **18/0**
  (confronto con la ver227 in `/dip227/`, tre colori di lavoratore, testo delle schede identico, 390px). ⚠️ Attesa aggiornata, non aggirata: `ver227` V08
  (tinta della scheda 0,15).
- 🎨 **ver227 (04/12/2026, Christian: «evidenziami bene se il foglio ore è stato compilato e se è stato chiuso con colori visibili e vivi», «in fondo alla
  riga con le celle orari, ove c'è il totale, mettimi la lettera identificativa», «ogni box … deve richiamare il colore dell'etichetta e della cornice del
  lavoratore», «riduci le interlinee dove riducibili», «le risultanze da foglio ore mettimele con font nero», «C) … divenga C) ORE CHE DEVONO RISULTARE NEL
  TOT. TEORICO MENSILE SECONDO CONTRATTO»)**: nella testata della scheda la pastiglia dello stato del foglio ore (prop nuova `foStato`, calcolata in `App`):
  **verde** `#16a34a` «✔ Foglio ore compilato e chiuso» (più, se c'è, la risposta: «+ Chiede ferie/permessi a completamento» ambra o «Lascia così»),
  **arancio** `#ea580c` «✎ Foglio ore compilato · mese NON chiuso», **rosso** `#dc2626` «✗ Foglio ore NON compilato» (chi ha un account in Fogli ore, per uid
  agganciato o per nome, e nel mese non ha scritto niente: solo da novembre 2026, quando la chiusura è diventata obbligatoria, e non nei mesi futuri;
  `foLeggiMeseVero` tiene ora anche `__uidAcc` / `__chiaviAcc`). Senza account, con omonimi o senza lettura: nessuna pastiglia. Sostituiscono «Mese chiuso
  in Fogli ore» e «Mese non ancora chiuso in Fogli ore» (ver187). Nella cella del totale «**E)** 10,000» e sotto «**F2)**» (era «teor.»: stesso numero).
  Sfondo della scheda = colore del lavoratore molto schiarito (`tinta(colore, 0.07)`, era bianco; Christian: «in maniera sobria e tenue») e la riga «COSA DEVE RISULTARE IN E» nello stesso colore un po' più carico (`tinta(colore, 0.16)`, bordo `0.55`; era azzurrina fissa). Interlinee più strette (1,22-1,25) nei riquadri della scheda
  (guida «Ore che NON erodono», G, conguaglio, cedolino, Fogli ore, avvisi). Riquadro «📋 Totale ore mese da Fogli ore» con le scritte in **nero** (la
  pastiglia blu resta bianca sul blu). Dicitura di C) cambiata da Christian: «C) ORE CHE DEVONO RISULTARE NEL TOT. TEORICO MENSILE SECONDO CONTRATTO» (anche
  nel suggerimento e nel report ord/extra non più richiamato). **Nessun calcolo, dato o scrittura cambiano.** ⚠️ Diciture nuove, scritte da Claude: i tre
  testi delle pastiglie. **Provato**: `collaudo/ver227.cjs` **19/0** (confronto con la ver226 in `/dip226/`, data simulata 04/12/2026). ⚠️ Attese aggiornate,
  non aggirate: `a02` (il totale ora comincia con «E)»; la dicitura nuova di C), `a07` (novità tolte prima del confronto dei testi), `ver187` (testi delle pastiglie), `ver214` V03 (sfondo di «COSA DEVE RISULTARE IN E» nel colore del lavoratore), interconnessioni `ic-01-b10` (testi delle pastiglie).
- 🗂 **ver226 (04/12/2026, Christian: «M1 ok») — FASE 2 di ANAGRAFICHE**: Dipendenti legge l'archivio **Anagrafiche** (collection `anagrafiche`
  del progetto `spazio-ireos-foglio-ore`, **sola lettura**, all'accesso e aprendo ANAGRAFICA se l'ultima lettura ha più di 60 s: `leggiAnaCen`).
  La scheda di Anagrafiche con `legami.dip` = id del dipendente porta i suoi **13 campi** (`ANA_CEN_CAMPI`: cognome, nome, luogo e data di nascita,
  sesso, CF, email, residenza, domicilio) dentro `dp.ana` e il suo identificativo in **`dp.anaId`** (`anaCenApplica`, nell'effetto su `state`):
  è una **copia**, così lettere, Excel e il lavoro senza linea continuano a usare `dp.ana`; non accende il 💾 ed entra nel documento al primo
  salvataggio. Per chi ha `dp.anaId` quei campi in ANAGRAFICA sono **grigi** con «da Anagrafiche», la spunta «Domicilio uguale alla residenza» è
  spenta e `onAnaField` li ignora. Riquadro in cima alla scheda: verde «I dati anagrafici … arrivano da Anagrafiche — letti il … : si cambiano solo
  lì.» (+ «Adesso Anagrafiche non risponde: vedi la copia salvata qui.» se la lettura cade; + l'avviso se il nome in Anagrafiche è diverso da
  quello della scheda), grigio «Questa persona non è ancora in Anagrafiche: i dati anagrafici si scrivono qui come prima …» per chi non è
  collegato (campi scrivibili come prima), arancio «Non riesco a leggere Anagrafiche …». ⚠️ **`dp.nome` non cambia da solo** (serve agli
  abbinamenti con Fogli ore e USOINT): se in Anagrafiche il nome è diverso lo si dice e basta. Legame tolto in Anagrafiche → `anaId` sparisce e i
  campi tornano scrivibili. Schema del backup invariato (campo facoltativo in più). ⚠️ Diciture nuove, scritte da Claude: i tre riquadri, «da
  Anagrafiche». **Provato**: `collaudo/ver226.cjs` **18/0** sul banco comune (confronto con la ver225 in `comune/.banco/dip225`).
- 📤 **ver225 (04/12/2026, Christian: «5 automatico a chiusura mese» → alla domanda su quale momento: «A ogni 💾»)**: «📤 Pubblica i residui» si rifà
  **da solo** dopo ogni 💾 **riuscito nel cloud** (`salvaDavvero` → `pubblicaResidui({auto:true})`), **senza domanda**, solo se ciò che si
  scriverebbe è cambiato dall'ultima pubblicazione: la «firma» (uid, tetto, usate, restano, periodo, anno, segno dip; residui da togliere; segni
  da mettere o togliere) si tiene in `LS_RESPUB` (`respubScrivi(valori, saltati, firma)`, chiave fuori dai dati). In automatico il periodo è quello
  del **mese di oggi** (il pulsante a mano usa, come prima, il mese che stai guardando). Riuscito: avviso in basso «Salvato (cloud + locale) · 📤
  residui aggiornati da soli in Fogli ore: N»; operatori di Fogli ore non leggibili: avviso «Salvato. ⚠️ Residui NON aggiornati in Fogli ore (non
  riesco a leggerla): riprova col pulsante «📤 Pubblica i residui».»; scritture non riuscite: lo stesso avviso a comparsa di prima, preceduto dalla
  riga che dice che i dati di Dipendenti sono salvati. Cloud caduto al 💾 (salvato in locale) → nessuna pubblicazione. Una pubblicazione
  automatica alla volta (`pubAutoRef`). Il pulsante giallo resta e fa quello di prima (conferma ed esito). ⚠️ **Supera la scelta del 05/11/2026**
  (pubblicazione solo manuale). ⚠️ Diciture nuove, scritte da Claude: i due avvisi in basso e la riga in testa all'avviso degli errori.
  **Provato**: `collaudo/ver225.cjs` **16/0** sul banco comune 8340 (confronto con la ver224 in `comune/.banco/dip224`: lì il 💾 non pubblica; primo
  💾, 💾 senza cambi ai residui = nessuna scrittura, due cicli di modifica, cloud caduto, `users` non leggibile, pulsante a mano, 0 scritture in
  `users`/`timesheets`, 0 errori).
- 📋 **ver224 (03/12/2026, su `main` dal 03/12/2026: «Nu\*»)** (Christian: «nel tabellone, nel box del lavoratore X, mi dai un riepilogo "Totale ore mese" preso da Fogli ore con tutte le specifiche?» → «Al posto della riga», «Totale + servizi»): la riga «ℹ️ Confronto con "Fogli ore"» della scheda diventa il riquadro **«📋 Totale ore mese da Fogli ore — NOME»** (classe `fo-tot`, grigio se combacia col Tabellone, arancio `diff` se no, come prima): pastiglie Ordinarie · Indirette · **Ordinarie + indirette** (lo stesso numero di prima, `agg.tot`) · Giorni lavorati · Permessi (h) · Spole · Pause pranzo · Non imputabili · Assenze per tipo in giorni; sotto una tabella con **una riga per servizio** (n° servizio, mansione e dove: sede · via · comune · alunno) con le stesse colonne; poi, se ci sono, «⚠ totale mese: tu … · Fogli ore …» e «giorni discordanti» (testi di prima) e la frase di prima «È solo un avviso informativo e ignorabile…». Funzione nuova **`foDettaglioMese(tsList)`** (accanto a `foAggregaMese`), aggancio `ag.det` in `foLeggiMese` (per nome e per account) e `det` in `foConfronta`. Stesse regole di `foAggregaMese`: un giorno con assenza vale 0 ore e l'assenza si conta una volta; ordinarie = 4 fasce dirette, indirette = 2 indirette; formati storici con `foParseMin`. **Solo lettura**: in Fogli ore non si scrive niente, nessun calcolo del Tabellone cambia. ⚠️ Diciture nuove, scritte da Claude: titolo, etichette delle pastiglie e delle colonne. **Provato**: `collaudo/ver224.cjs` **22/0** sul banco comune 8340 (confronto con la ver223 in `/dip223/`; formati 900/1200, 14.30/16h30, FERIE su due servizi una volta sola; abbinamento per account e per nome; 1500 e 390px; 0 scritture in Fogli ore, 0 errori). ⚠️ Attese aggiornate, non aggirate: `ver187` V07, interconnessioni `ic-01-b1` (legge anche il riquadro nuovo) e `ic-01-b5` B5-06. Batteria sulla ver224 a zero falliti: `a01`…`a08`, `ver187` 32/0, `ver218`…`ver224`; collegamenti `ic-01-b1` 16/0 (+ B1-10 parziale, come sempre), `b2` 16/0 (+1 non verificabile, regole), `b5` 12/0, `b6` 8/0, `b8` 11/0, `b10` 26/0.
- 🚦 **ver223 (03/12/2026, su `main` dal 03/12/2026: «Nu\*»)** (Christian: «Sì, cambia i colori del Tetto annuo»): il semaforo del riquadro **«🎯 Tetto annuo»** (classe nuova `cong-tetto`) è **verde** ancora disponibili (come prima), **ambra** `#b45309` quasi finito (resta il 10% o meno; prima rosso pieno), **rosso** `#b91c1c` superato (prima verde acqua), con lo sfondo del riquadro intonato. Le ore che restano non sono un credito del lavoratore: la regola credito/debito della ver222 qui non vale. Nessun testo, numero o altro riquadro cambia. **Provato**: `collaudo/ver223.cjs` **15/0** (confronto con la ver222 congelata nei tre casi, 390px senza scorrimento laterale); `a01` 32/0 · `a02` 50/0 · `a07` 64/0 (attesa aggiornata: la spiegazione nuova di «COSA DEVE RISULTARE IN E» della ver222) · `ver206` 23/0 · `ver218` 17/0 · `ver222` 34/0.
- 🎨 **ver222 (03/12/2026, su `main` dal 03/12/2026: «Nu\*»)** (Christian: «nel box conguaglio tu lasci in verde le ore da pagare quando mi dici saldo azzerato. Rendilo grigiolino se azzerato, lascia l'etichetta in rosso tenue se il "da pagare" non è stato soddisfatto. Inoltre uniforma in grandezza tutte le etichette del box tenendo un po' più grande la dicitura Saldo azzerato o non azzerato»). Solo CSS e la classe nuova **`cong-cg`** sui tre riquadri «Conguaglio ore» (normale, senza dichiarate, azzerato a mano): «Da pagare» **grigiolino** (`#e5e7eb`, bordo `#9ca3af`) col saldo azzerato, **rosso tenue** (`#fde8e8`, bordo `#f19999`, scritta `#7f1d1d`) se mancano o avanzano ore (prima pieno verde / rosso / verde acqua, 19px con numero 26px); tutte le pastiglie del riquadro a **14px** col numero a 16px; il cartellino dell'esito («Saldo azzerato ✓» / «A credito operatore — aggiungi …» / «A debito operatore — togli …») a **16px** col numero a 19px (prima 14/17), colori invariati. Il Tetto annuo, che usa le stesse classi, **non cambia** (misurato). Nessun testo, dato o calcolo toccato.
  **Seconda parte, stesso giorno** (Christian: «Il font delle Ore dichiarate nella cella gialla va più grande (uniforma) e i numeri devono avere 2 decimali. Verifica inoltre che tutto ciò che e' a credito operatore, inclusi gli straordinari, va in rosso tenue, tutto ciò che è negativo per l'operatore va in viola morello, tutto ciò che e' in pari va in verde» → scelte: grandezza come il numero di E, 2 decimali **solo nella cella gialla**, colori su Conguaglio ore + Risultato del mese + verdetto «non torna» + Query Straordinario, il grigio di «Conguaglio: nessuno» e di «Da pagare» a saldo azzerato **resta**):
  (1) componente nuovo **`DichIn`** (accanto a `selTuttoFocus`): la cella delle ore dichiarate a **22px** come il numero di E (larghezza 104px come prima), fuori dal fuoco a **2 decimali** (76 → 76,00, `fmt2`), entrando si vede ciò che è scritto, tutto selezionato (`useLayoutEffect`); il dato salvato (`rec.dich`) resta quello scritto. Il resto (E, conguaglio, verdetto, riquadro) resta a **tre decimali** (regola della ver185).
  (2) **colori**: a credito operatore **rosso tenue** (`#fde8e8`, bordo `#f19999`, scritta `#7f1d1d`), negativo per l'operatore **viola morello** (`#5b2a6b`, scritta bianca), in pari **verde** (`#15803d`): nel riquadro Conguaglio ore (sfondo, cartellino dell'esito, «Da pagare»), nel riquadro «Ore in più / in meno» (classe nuova **`cong-ris`**: sfondo, «Risultato del mese», cartellino; **supera i colori della ver88**, rosso pieno / verde acqua / verde), nel verdetto «✗ non torna» (`badge nonTorna cr` = «mancano … nel Tabellone», `db` = «… in più») e nella Query → ⚡ Straordinario (totali e celle: ore in più rosso tenue, ore in meno viola morello; prima marrone e grigio). La pastiglia della ver218 era già così.
  **Terza parte, stesso giorno** (Christian, dopo l'analisi di usabilità: «Preferisco tenere la grafica attuale … Togli D e diventi come proponi tu»): tolta la casella **D) ORE LAVORATE DA INSERIRE** (ver199); il dato già scritto (`rec.oreLav`) **resta nei dati** e non si mostra più (`onOreLav` resta, non richiamata). **«COSA DEVE RISULTARE IN E» = ore dichiarate + conguaglio dei mesi prima** (lo stesso «Da pagare» del Conguaglio ore e lo stesso conto del verdetto della ver218; prima B + (D − C)); senza ore dichiarate «—» con «scrivi le ore dichiarate (sulla riga di E) per calcolarlo». ⚠️ Spiegazioni nuove, scritte da Claude. La **riorganizzazione grafica proposta** (esito del mese, dettagli espandibili, riepilogo in cima) **NON è stata fatta**: Christian preferisce la grafica attuale. 🚫 Non riproporla.
  **Provato**: `collaudo/ver222.cjs` **34/0** (confronto con la ver221 congelata: colori del Conguaglio nei tre casi, verdetto, Risultato del mese in più e in meno, Query Straordinario, cella a 22px e 76,00 → 75,50, Tetto annuo identico, niente D e «COSA DEVE RISULTARE IN E» con e senza conguaglio, 1280 e 390px, zero errori). Dati veri (backup del 28/11, 220 schede-mese): C, Risultato, Tetto, TS, «Da inserire a cedolino», costo orario e `cedOre` **identici alla ver221**. Batteria a zero falliti; ⚠️ attese aggiornate, non aggirate: `ver213` V04/V07 (rosso tenue, 22px), `ver204` T04 e `ver214` V04 (D tolta).
- 🟨 **ver221 (02/12/2026, su `main` dal 02/12/2026: «NU\*»)** (Christian: «Perché nel tabellone distingui tra giornata di permesso exf e permessi orari exf? Nel report paghe li identifichi diversamente» → proposta «A: una sola riga di cui EXF» → «A»). La giornata EXF (codice nella cella) e il permesso orario EXF (`rec.permessi`) nello schema del cedolino finivano in due righe diverse: «di cui EXF» e «di cui permessi retribuiti». Ora funzione nuova **`exfUnisci(T)`** (accanto a `cedolinoBox`) somma le ore dei permessi orari EXF alla voce EXF delle giornate (o la crea) e le toglie dai permessi retribuiti, che restano per gli altri tipi (LUTTO, ELEZ, ESAMI, SIND). **Report PDF A4 per le paghe**: riga «di cui EXF (2 gg + 3 h a ore)» (o «(1 h e 15 min a ore)» se ci sono solo ore; con sole giornate resta «di cui EXF» come prima). **Riquadro «Da inserire a cedolino»** (e il report LUL non più richiamato): fra le altre assenze retribuite «EXF 2 gg + 3,000 h a ore», permessi retribuiti senza l'EXF (funzione `exfQuanto`). **Nessun numero cambia**: i «di cui» sommano uguale, ORE DOVUTE e SUPPLEMENTARI identiche, celle dei giorni identiche (già «EXF h,mm» per tutti e due), `tsDaRiga`/`cedOre`/massimale non toccati. ⚠️ Dicitura nuova, scritta da Claude: «(… a ore)». **Provato**: `collaudo/ver221.cjs` **20/0** (confronto con la ver220 congelata: giornate + ore, sole ore, sole giornate; PDF vero e riquadro). Batteria: `a01` 32 · `a02` 50 · `a03` 27 · `a04` 30 · `a05` 28 · `a06` 23 · `a07` 64 · `a08` 10 · `ver208` 29 · `ver213` 28 · `ver214` 18 · `ver215` 21 · `ver217` 10 · `ver218` 17 · `ver219` 8 · `ver220` 22, zero falliti. ⚠️ `ver209` S06 (ottobre) ora fallisce **di proposito**: per la persona con EXF orario le ore dello schema sono le stesse della ver208 ma in un altro ordine (la riga «EXF 1,25» ora sta fra le assenze, prima di «MAL 11,33», non più in fondo come «permessi retribuiti»): misurato, stessi numeri. `ver216` V09 fallisce di proposito come dalla ver217.
- ⤢ **ver220 (02/12/2026, su `main` dal 02/12/2026: «Nu\*»)** (Christian: «la schermata su pc non si adatta come dovrebbe quando dico 'adatta in larghezza'» → diagnosi e proposta → «Inoltre, metti assieme le cose: non blu l'intestazione, ma bianco avorio con scritta verdona»). (1) **«⤢ Adatta larghezza» resta acceso nel Tabellone**: prima l'adattamento si faceva una volta sola sul mese aperto, misurando solo la prima scheda e senza la barra di scorrimento; cambiando mese restava tagliato (misurato sulla ver219: adattata su febbraio, a 1366 · 1536 · 1920px ottobre nascondeva 230 · 222 · 233px e novembre 109 · 101 · 112px). Ora `adattaTabellone` prova le misure direttamente sulla pagina (`sbordaA`: pagina e ogni `.grid-wrap`, ricerca per bisezione fra 40 e 110%) e tiene la più grande che non fa sbordare niente; con l'adattamento acceso (`adattaAuto`, ricordato in `<LS_ZOOM>__adatta`, fuori dai dati) si rifà da solo cambiando mese, anno, numero di schede o finestra, e restringe se una scheda si allarga. Il pulsante acceso è verde scuro (`.btn-fit.on`). Cursore, − / + e «100%» lo spengono (`zoomAMano`). Fuori dal Tabellone il pulsante fa quello di prima, una volta sola. (2) **Intestazione bianco avorio `#fbf8ec` con scritta verde scuro `#14532d`** (titolo, «locale/cloud», targhetta, anno); pulsanti e fascia del mese (blu notte) invariati. Nessun dato, calcolo o dicitura cambiati; ⚠️ scritto da Claude il suggerimento del pulsante acceso. **Provato**: `collaudo/ver220.cjs` **22/0** (confronto con la ver219: lì ottobre sborda di 177px dopo l'adattamento su febbraio; qui ottobre, novembre, finestra 1920 e 1280, scheda che si allarga, ricarica: niente sborda; +1% sborda; spegnimenti; Riepiloghi come prima; testo della scheda identico; colori; 390 e 1280px senza scorrimento laterale; zero errori). Batteria: `a01` 32 · `a02` 50 · `a03` 27 · `a04` 30 · `a05` 28 · `a06` 23 · `a07` 64 · `a08` 10 · `ver213` 28 (V00 aggiornato: la targhetta si legge dal file, non aggirato) · `ver214` 18 · `ver215` 21 · `ver217` 10 · `ver218` 17 · `ver219` 8, zero falliti.
- 📏 **ver219 (02/12/2026, su `main` dal 02/12/2026: «Nu\*»)** (Christian, sull'immagine di F, F1 e F2: «questa parte mettila su un unica riga e compatta»): in fondo alla scheda F), F1) e F2) stanno ora **in fila su una riga** (contenitore `.f-riga`, `flex-wrap:wrap`, spazio 5px) e le tre caselle sono più basse (imbottitura 1px 7px, alte 26px invece di 28): il blocco passa da 92 a 26px di altezza. Scritte invariate (12,5px e numeri 17px), testi, colori e calcoli identici. Sotto i 900px vanno a capo per restare dentro lo schermo. **Provato**: `collaudo/ver219.cjs` **8/0** (confronto con la ver218 congelata: stessi numeri, una riga a 1280 · 1500 · 1700px, 390px senza scorrimento laterale). Batteria: `a01` 32 · `a02` 50 · `a03` 27 · `a04` 30 · `a05` 28 · `a06` 23 · `a07` 64 · `a08` 10 · `ver213` 28 · `ver214` 18 (L01 aggiornato: F, F1 e F2 si leggono dentro `.f-riga`, non aggirato) · `ver215` 21 · `ver217` 10 · `ver218` 17, zero falliti.
- ⚖️ **ver218 (02/12/2026, su `main` dal 02/12/2026: «Nu\*»)** (Christian: «io compilo le celle sulla base delle ore dichiarate e tu poi mi dici se torna o non torna. Tuttavia, se l'operatore ha un credito o un debito dal mese precedente … questo tuo conto … non va bene. Prova a verificare» → misurato → «Metti tutto sulla stessa linea-riga sicché sia visibile. Il conguaglio, se c'è, lo metti con sfondo rosso tenue se positivo per il lavoratore, viola morello se negativo per il lavoratore e grigio se non esiste»). (1) Il verdetto «✓ torna / ✗ non torna» della ver213 confrontava E) solo con le ore dichiarate del mese, ignorando il credito/debito dei mesi prima (`saldoPrec`): misurato sulla ver217, credito di 5 h e celle 81 = 76 dichiarate + 5 → «non torna: 5 h in più» mentre il Conguaglio ore diceva «saldo azzerato»; e con le sole 81 dichiarate «✓ torna» mentre il Conguaglio diceva «aggiungi 5». Ora confronta con lo stesso «Da pagare» del Conguaglio ore = conguaglio dei mesi prima + dichiarate; il suggerimento al passaggio del mouse dice il conto. (2) Sulla riga di E), fra la casella delle ore dichiarate e il verdetto, la pastiglia **«Conguaglio: +X h a credito del lavoratore»** (rosso tenue `#fde8e8`), **«Conguaglio: −X h a debito del lavoratore»** (viola morello `#5b2a6b`, scritta bianca) o **«Conguaglio: nessuno»** (grigia); classi `.cong-pill.credito/.debito/.nessuno`. (3) Da 1260px in su E), dichiarate, conguaglio e verdetto stanno su una riga sola (`flex-wrap:nowrap`); sotto vanno a capo per restare dentro la scheda (misurato: a 1024px con la riga sola sarebbero usciti dalla scheda). Il riquadro grande «Conguaglio ore» resta com'era. **Nessun calcolo né dato cambia.** ⚠️ Diciture nuove, scritte da Claude: le tre scritte della pastiglia e i suggerimenti. **Provato**: `collaudo/ver218.cjs` **17/0** (confronto con la ver217 congelata: credito, debito, nessun conguaglio, senza dichiarate, colori, riga unica a 1280 · 1500 · 1700px, 390px senza scorrimento laterale). Batteria: `a01` 32 · `a02` 50 · `a03` 27 · `a04` 30 · `a05` 28 · `a06` 23 · `a07` 64 (attesa aggiornata: la pastiglia nuova tolta prima del confronto dei testi) · `a08` 10 · `ver213` 28 · `ver214` 18 · `ver215` 21 · `ver217` 10, zero falliti; `ver216` V09 fallisce di proposito come dalla ver217.
- 🤒 **ver217 (02/12/2026, su `main` dal 02/12/2026 insieme alla ver216: «Nu\*»)** (Christian: «Non mi è chiaro perché sulla malattia 0h hai messo un numero di ore casuali. In ogni caso non evidenzierei nel report le ore quando è la malattia 0H, pur restando retribuita» → alla domanda su dove toglierle: «Semplicemente non le evidenzi nella singola cella del report paghe»): solo `esportaPDFPaghe`, nella cella del giorno con MAL 0h si scrive «MAL 0h (non pagare)» **senza ore**. ⚠️ Le ore non erano casuali: è la quota del giorno (ore sett. ÷ giorni) scritta coi minuti ammessi, distribuita con `distPassi`. **Restano invariati**: la riga «di cui MAL 0h (non pagare)» dello schema con le sue ore, il TOTALE della colonna «Assenze giustificate» (le comprende), le ore della MAL pagata, tutti i conti. **Provato**: `collaudo/ver217.cjs` **10/0** (confronto con la ver216 congelata: mancano solo i tre numeri delle celle MAL 0h; schema, TOTALE e l'altra persona identici). ⚠️ `ver216.cjs` V09 ora fallisce di proposito (confronta i numeri con la ver215, e le celle MAL 0h non li hanno più).
- 🖨️ **ver216 (02/12/2026, su `main` dal 02/12/2026 insieme alla ver217: «Nu\*»)** (Christian: «nel report A4 paghe scrivi al posto di "di cui ore lavorate" la frase "di cui ore lavorate ordinarie"; in luogo di "maggiorate del 27%", scrivi "straordinarie/extra". In luogo di "assenze retribuite" scrivi "assenze giustificate" e qualora comparisse MAL 0H aggiungici "(non pagare)". AN grassettalo e inseriscilo in una pastiglia grigiolina»): solo `esportaPDFPaghe`. Schema: «di cui ore lavorate ordinarie»; «ORE SUPPLEMENTARI, straordinarie/extra» (sparisce anche «maggiorate del 15% sul minimo» dei 38 h/sett.); intestazione della colonna «Assenze giustificate»; `codP` scrive «MAL 0h (non pagare)» nelle celle dei giorni e nella riga «di cui MAL 0h (non pagare)» dello schema (la MAL pagata resta «MAL»); accanto ai giorni AN la sigla «AN» in grassetto dentro una pastiglia grigiolina (`roundedRect` 226,228,232 disegnato in `didDrawCell`; se jsPDF non ha `roundedRect` resta il testo di prima). Il Tabellone, il box «Da inserire a cedolino» e il Report PDF A4 storico non cambiano. **Nessun numero cambia** (misurato: numeri di ogni persona identici alla ver215). ⚠️ «MAL 0h (non pagare) 3,45 (3 h e 45 min)» va a capo nella colonna: le righe con MAL 0h sono un po' più alte. **Provato**: `collaudo/ver216.cjs` **13/0** (confronto con la ver215 congelata, PDF vero, pixel della pastiglia). Batteria a zero falliti: `a01` 32 · `a02` 50 · `a06` 23 · `a07` 64 · `ver208` 29 · `ver209` 17 · `ver214` 18 · `ver215` 21.
- 📑 **ver215 (02/12/2026, approvata da Christian e portata su `main` il 02/12/2026: «Nu\* main»)** (Christian: «Tutte le linguette stiano in fila senza andare a capo. Sotto ogni mese ripeti l'anno ( gen 2026, feb 2026 etc). Tra le note del mese aggiungi Trattenere acconto/anticipo netti»): (1) le 16 linguette stanno in **una riga sola** (`.tabs` `flex-wrap:nowrap; overflow-x:auto`): sul computer entrano tutte, sul telefono scorre la sola fila, non la pagina, e la fila si sposta da sola fino al mese aperto (`scrollLeft` in un `useEffect` di `App`); (2) sotto ogni mese l'**anno** («GEN» e sotto «2026», `.tab-mese`/`.tab-anno` 12,5px), che segue l'anno scelto; (3) nuova voce delle **Note del mese** «TRATTENERE ACCONTO/ANTICIPO NETTI» (in fondo a `CAT_NOTE`, col dettaglio da scrivere). ⚠️ Conseguenza: nei Riepiloghi la tabella delle note e il suo Excel hanno una colonna in più, in fondo. Nessun calcolo cambia. **Provato**: `collaudo/ver215.cjs` **21/0** (confronto con la ver214 congelata, 1280 · 768 · 390px, voce salvata col 💾). Batteria a zero falliti (`a01`…`a08`, `ver203`-`ver214`); attese aggiornate in `a07` (voce nuova tolta prima del confronto) e `ver214` (targhetta letta dal file). `ver211` non rieseguito (serve il banco comune 8340; il calendario non è toccato).
- 🔠 **ver214 (02/12/2026, approvata da Christian e portata su `main` il 02/12/2026: «Nu\*»)** (Christian: «il nome del dipendente deve essere molto più grande, subito sotto fai comparire il mese. La lingua Cosa deve comparire in E va ridotta di dimensioni e resa con colore più tenue»): nella testata della scheda il nome passa da 19 a **32px** (25px sotto i 900px) e il mese («Ottobre 2026», 17px) sta **subito sotto il nome** (`.nome-blocco`); il mese a destra della ver94 è **tolto** (resta una volta sola, sotto il nome). Il riquadro «COSA DEVE RISULTARE IN E» (`.cosa-e`) diventa azzurro tenue `#eaf2fb` con bordo `#b9d5f1` e scritte blu: etichetta 13px (era 18), numero 18px (era 30), alto 31px invece di 52. Testi e calcoli invariati. **Seconda parte** (Christian: «quel “chiuso” da flaggare mi confonde. Io flaggo solo se non erode … E, che sono le ore inserite a mano, F che diviene il Totale di tutto ciò che è stato inserito incluse assenze retribuite, F1 … Senza ER e F2 diviene il totale con erosioni»; per F1 scelta «Ore a mano + Senza ER», per H «H diventa G»): in fondo alla scheda **E** ore inserite a mano · **F** Totale di tutto ciò che è stato inserito, incluse le assenze retribuite (il vecchio F, «con NON ER») · **F1) Senza ER** = E + ore Senza ER (nuovo, verde acqua, `totSenzaEr`) · **F2) Totale con erosioni** (il vecchio G, stesso conto) · **G) Ore che paga il finanziatore** (il vecchio H). La riga sotto le celle si chiama «🚫 Senza ER (spunta solo se non erode)» con «Senza ER» accanto a ogni casella (via «chiuso?»/«NON ER»); la spunta del permesso orario dice «Senza ER: non erode il massimale». Lettere rinominate anche nella guida, nei suggerimenti, nel riquadro del Tetto annuo, nei Riepiloghi («riga G») e nella Query 🎯 Massimali («Totale (G)»). Il dato salvato è lo stesso (`rec.ero[d] = false`), nessun calcolo cambia. ⚠️ Diciture «F2) Totale con erosioni», «G) …», «Senza ER» di Christian; scritte da Claude la frase lunga di F (dalle sue parole), «(spunta solo se non erode)», la spunta del permesso, la guida e i suggerimenti. **Provato**: `collaudo/ver214.cjs` **18/0** (confronto con la ver213 congelata: F, F2 e G uguali al vecchio F, G e H prima e dopo la spunta, F1 = E + Senza ER, 1280 e 390px). ⚠️ Prove aggiornate, non aggirate: il selettore `.foot-teor:not(.foot-noner)` (che dava G) ora esclude anche `.foot-f1` in `a02`, `ver197`-`ver204`; `ver213` accetta le lettere nuove.
- 🔴 **ver213 (02/12/2026, approvata da Christian e portata su `main` il 02/12/2026: «Nu\*»)**: (1) tolta dalla scheda del mese la capsula
  «Devi riempire ancora per» della ver197 (Christian: «eliminala»); (2) accanto a «Ore dichiarate (uso interno)», se non tornano col «E) Tot ore
  inserite a mano», badge **rosso** (`.badge.nonTorna`) «✗ non torna: mancano X h nel Tabellone» oppure «✗ non torna: nel Tabellone ci sono X h in
  più» (prima «Δ … (mancano ore)/(ore in più)» in ambra); etichetta, casella e verdetto stanno insieme (`.dich-grp`); «✓ torna» grande come «non torna» (`.badge.torna`, bordo verde); la casella delle ore dichiarate a 19px (era 14px; Christian: «aumenta i pt del font della cella con le ore dichiarate»).; il riquadro delle ore dichiarate sta **sulla riga di E)** (Christian: «Metti quanto chiesto ben visibile a livello del punto E»,
  `.e-riga`, riquadro ambra, etichetta 15px); (3) al posto della riga «🎯 Erosione del massimale» della ver197 una **guida a passi** `.ero-guida`
  «🎯 Ore che NON erodono il massimale: dove si segnano» (le ore lavorate erodono sempre; non erodono solo assenze retribuite, festività godute e
  permessi orari dei giorni a servizio chiuso; 1 scrivi l'assenza, 2 spunta la casella nella riga «Servizio chiuso» → NON ER, 3 permesso: la stessa casella
  (o «Quel giorno il servizio era chiuso» nella sua finestra), 4 💾, si vede in F), **sempre visibile per chi ha un massimale** (per gli altri come prima, nei mesi con assenze o festività)
  (Christian: «non mi ricordo ancora dove io debba inserire le ore che non erodono»); (4) **riga «🚫 Servizio chiuso (non erode)»** sotto le
  celle (Christian: «la non erosione potrebbe essere una riga sotto le celle … da flaggare» → «A»): una casella solo sotto i giorni dove conta
  (assenze retribuite e SCIOP, festività godute, permessi orari); spuntata = `rec.ero[d] = false`, lo stesso dato della linguetta di prima (i mesi
  già segnati non cambiano); i numerini sotto le celle restano ma non si cliccano più; le ore lavorate erodono sempre; (5) **linguette dei mesi**
  («A»): 14px, bordo e scritta blu scuro, mese aperto in giallo `#fde047`, e sul computer ferme sotto la barra scura (`.tabs` sticky a
  `--hdrH`, misurata in `App` con un `ResizeObserver` sulla testata); sotto i 900px non sono ferme. Nessun calcolo cambia (misurato: spuntando
  la MAL del 6 ottobre G e H scendono di 6,333 come col clic sulla linguetta della ver212). ⚠️ Diciture della guida e della riga scritte da Claude.
  ⚠️ Diciture nuove, scritte da Claude: le due frasi del badge rosso.
  **Provato**: `collaudo/ver213.cjs` **28/0** (confronto con la ver212 congelata: capsula, badge, riga «Servizio chiuso» che dà gli stessi G e H
  del clic della ver212, dato salvato identico, festività dell'8 dicembre 2025, linguette ferme a 1280 e non a 390). Batteria: `a01` 32/0 ·
  `a02` 50/0 · `a03` 27/0 · `a04` 30/0 · `a05` 28/0 · `a06` 23/0 · `a07` 64/0 · `a08` 10/0 · `ver187` 32/0 · `ver203` 19/0 · `ver204` 24/0 ·
  `ver206` 23/0 · `ver208` 29/0 · `ver209` 17/0 · `ver210` 13/0 · `ver211` 7/0. ⚠️ **Attese aggiornate, non aggirate**: `a02` A02.24/25 (la
  casella al posto del clic sul numerino), `a07` (le novità dichiarate tolte prima del confronto dei testi), `ver204` T03/T09 (capsula tolta).
  ⚠️ `ver197` e `ver199` falliscono **di proposito** sulla capsula e sulla linguetta cliccabile, che la ver213 toglie.
- ➕ **ver212 (01/12/2026, Christian: «La busta icona non mi piace. Metti un + blu elettrico»; su `main` dal 01/12/2026: «Nu\*»)**: nella pastiglia della chiusura del mese (ver187)
  «📨 Chiede ferie/permessi a completamento» diventa «**+** Chiede ferie/permessi a completamento», col «+» blu elettrico `#0033ff` (classe `chiu-piu`,
  18px) sull'ambra di prima. Nient'altro cambia: testo, colori della pastiglia, suggerimento, calcoli. In Fogli ore (rev 27) il dipendente vede la sua
  risposta col «+» uguale. **Provato**: `ver187` **32/0** (V01 aggiornato al «+» e al colore, non aggirato).
- 🧾 **DECISIONE DI CHRISTIAN (14/12/2026: «Nessuna ver239»)**: quando un cedolino già emesso non segue il Report paghe (caso di novembre 2026: una dipendente con 8,65 h da trattenere, non trattenute dall'ufficio paghe e da recuperare a dicembre), **non** si aggiunge una casella di rettifica delle ore pagate a cedolino e **non** si cambiano le celle del Tabellone: le celle restano le ore vere; il singolo mese non coincide col cedolino, la somma dei due mesi sì. 🚫 Non riproporre la «Rettifica ore pagate a cedolino». Il controllo mensile cedolini/LUL contro il Report paghe lo fa Claude col comando «V bp\*» (vedi qui sotto).
- 🧾 **COMANDO «V bp\*» = Verifica cedolini con il Report paghe** (Christian, 14/12/2026: «Ogni mese faremo questo controllo», nome «V bp\*»; non c'è una knp, quindi il comando sta qui). Uso: «V bp\* ‹mese› ‹anno›» (senza anno = il mese appena chiuso).
  1. Dal Drive, cartella privata «Dati collaudo Spazio Ireos»: il PDF dei cedolini del mese (con le pagine presenze/LUL) e l'ultimo backup JSON di Dipendenti (💾 Backup di Dipendenti o «Backup di tutto - Dipendenti» della pagina integrata). Se manca un file o non è di quel mese, chiedere. I dati veri solo nello scratchpad, mai nei repository.
  2. Al banco, con quel backup e la versione su `main`: «🖨️ Report PDF A4 per le paghe» del mese e `cedolinoBox(state,dp,anno,mese)` per ogni persona (mese 1-12).
  3. Persona per persona, voce per voce (cedolino ↔ Report): ore dovute, ordinarie, ferie/malattia/altre assenze per codice, festività godute e non godute, ore trattenute (000050), supplementari (Z30027), netto ore retribuite.
  4. Giorno per giorno il LUL (pagina presenze) ↔ Report: ordinarie, straordinarie/supplementari, giustificativi.
  5. Non sono errori: ore in ore,minuti; nel LUL ST = supplementari, PF = EXF, FE = ferie, MA = malattia; «MAL 0h (non pagare)» senza ore nel Report e con le ore nel LUL se il totale della malattia torna; differenze di 1-3 minuti (arrotondamenti, da segnalare a parte); chi non ha dati nel mese non ha cedolino; festività non godute in GG nel cedolino e in ore nel Report (conta che tornino i giorni).
  6. Risposta solo in chat: tabella una riga per persona (✅ torna / ⚠️ minuti / ❌ non torna), poi per le ❌ voce, app, cedolino, differenza in ore e in € (ore × importo orario del cedolino), causa probabile; domande aperte. Niente modifiche ad app o dati senza Nu\*.
  7. Ricordare e ricontrollare le differenze rimaste aperte dei mesi prima (es. novembre 2026: 8,65 h di una dipendente da trattenere a dicembre; il nome sta nella chat, non qui).
- 📌 **PROMEMORIA PERMANENTE (Christian, 25/11/2026: «È perfetto così e ricordamelo ogni volta»)**: ogni volta che si parla
  delle ore di USOINT, del Riepilogo operatori, dei Riepiloghi o del cedolino, **ricordare a Christian** che per i **mensilizzati
  da ottobre 2026** USOINT legge le **ore pagate a cedolino** (ordinarie + supplementari, `cedOre`), calcolate da Dipendenti a
  ogni 💾 con lo **stesso conto** dello schema del «🖨️ Report PDF A4 per le paghe» (non legge il PDF); per gli altri e per i mesi
  prima di ottobre 2026 somma le celle del Tabellone. Dalla ver203 la differenza con le ore scritte è al più qualche minuto
  (esempio di ottobre 2026: 80,49 contro 80,50). Decisione del 15/11/2026 («in usoint devono andare le ore pagate come da cedolino»),
  **confermata il 25/11/2026: non cambiarla e non riproporla.**
- **Tutto il dipendente si gestisce dalla scheda ANAGRAFICA** (da ver62, 31/10/2026). La
  finestrella "Modifica dipendente" (`DipModal`) **è stata eliminata**: era un doppione per
  livello, ore settimanali, tipo di contratto e date, e l'unico posto per cinque cose che ora
  stanno in fondo alla scheda, nel componente **`SchedaContratto`**: *Trasformaz./proroghe*,
  *Monte ore (anche temporaneo)*, *Mensilizzazione*, *Massimali annui*, *Colore della scheda*.
  I dati restano **negli stessi campi di prima** (`dp.proroghe`, `dp.trasformazioni`,
  `dp.orariTemp`, `dp.mensilizzato`/`mensilizzatoDal`, `dp.tettiAnnui`/`tettoAnnuo`/
  `tettoPeriodo`, `dp.colore`): **nessun calcolo è stato toccato**.
  Scrivono tramite **`onDipPatch(dipId, campi)`**, che **unisce** i campi al dipendente invece di
  sostituirlo: il vecchio `saveDip` rimpiazzava l'intero oggetto, ed è il motivo per cui le
  modifiche fatte nella finestrella potevano non comparire nella scheda.
  La matita ✎ e "+ Dipendente" ora **aprono o creano la scheda in ANAGRAFICA** (`apriScheda`,
  `addDipDiretto`); `Anagrafica` accetta `selInit` e viene rimontata con `key`.
  Corretto anche un difetto **preesistente** che la nuova navigazione rendeva visibile: nella
  testata, in vista Anagrafica, compariva "📅 undefined 2026" (perché `mese` è `null` fuori dalle
  viste mensili); ora mostra "📇 Anagrafica".
- 🟨 **DECISIONE DI CHRISTIAN (29/11/2026: «Lasciale così»)**: nel Costo orario le caselle **«Scatti di anzianità €»** e **«Superminimo €»**
  restano **gialle e scrivibili** (forzature a mano, con l'avviso giallo che dice che il numero scritto vince sull'automatico), come le caselle
  della «🧪 Simulazione» e i valori comuni. **Non renderle grigie e non riproporlo.**
- 📅 **REGOLA DI CHRISTIAN (29/11/2026: «Il 4 ottobre e' festivo solo dal 2026, memorizza»)**: San Francesco (4 ottobre) è festività nazionale
  **solo dal 2026**; negli anni prima il 4 ottobre è un giorno normale. Vale per tutte le app con un calendario (Dipendenti, Fogli ore).
  **ver211 (29/11/2026, su `main` dal 29/11/2026: «Nu\*»)**: `festivitaSet(anno)` mette il 4/10 solo se `anno >= 2026`. Sui dati veri cambiano solo
  le schede di **ottobre 2025** di chi era in forza (il 4/10/2025 era sabato, prima contato come festività goduta): Risultato del mese, F, G e H
  scendono di una quota del giorno (7 schede); il Costo orario 2025 scende di poco (6 schede, da 34 a 79 €, €/h al più −0,18); il 2026, le ore a
  cedolino (`cedOre`) e i residui non cambiano. Due celle con ore scritte sul 4/10/2025 tornano a essere giorni normali. **Provato**:
  `collaudo/ver211.cjs` **7/0** (confronto con la ver210 in `/dip210/`).
- 🔁 **ver210 (23/11/2026, analisi delle interconnessioni chiesta da Christian; su `main` dal 23/11/2026: «main»)**: l'elenco degli operatori e i
  dati di un mese letti da Fogli ore (confronto, pastiglia della chiusura del mese, aggancio, 📤) restavano in memoria **fino al
  ricaricamento**: un mese chiuso in Fogli ore mentre Dipendenti era aperto non si vedeva (misurato sulla ver209: pastiglia
  «Mese non ancora chiuso» anche dopo la chiusura). Ora (`FO_SCADE_MS`, `foFresco`, `foSegna`, `foRileggi`; le funzioni vere si
  chiamano `foLeggiUtentiVero` / `foLeggiMeseVero`, invariate) ciò che si è letto vale **5 minuti**; dopo, tornando su quel mese si
  rilegge. Se la rilettura **non riesce** si tengono i dati di prima, senza messaggio d'errore (prima non c'era nessuna rilettura).
  **Nessun calcolo, nessuna dicitura toccati**; in Fogli ore non si scrive niente. **Provato**: `collaudo/ver210.cjs` **13/0** (3 cicli
  chiudi/rispondi/riapri in Fogli ore, confronto con la ver209 in `/dip209/`, rilettura caduta); interconnessioni b1 16/0 + B1-10
  parziale (il test non aspetta i 5 minuti), b2 16/0 + B2-15 non verificabile (regole), b6 8/0, b8 11/0, b8b 9/0, b9 6/0, b10 26/0;
  `ver187` 32/0.
- 🧹 **ver209 (23/11/2026, su `main` dal 23/11/2026: «Main») — LO SCHEMA DEL CEDOLINO SENZA NOTE E SENZA LE FESTIVITÀ NON GODUTE** (Christian: «Nel report
  paghe, in legenda, togli le note e togli l'ultima riga sulle festività», poi «Togli la scritta Schema del cedolino»). Solo
  `esportaPDFPaghe`: lo schema sotto la tabella dei giorni ha due colonne (intestazione vuota · «Ore», larghe 94,5 + 44 mm a mezza pagina,
  206 + 75 a pagina intera) invece di tre, senza la scritta «SCHEMA DEL CEDOLINO», e la riga «FESTIVITÀ NON GODUTE, a parte» non c'è più. ⚠️ **Nessun numero cambia** e le righe rimaste sono le stesse; si perdono solo le note (i
  giorni delle ferie/festività, «mese parziale…», i codici delle trattenute, «da pagare in più»). ⚠️ Con lo schema più corto il carattere
  scelto dalla prova di misura può essere più grande (ottobre dei dati di prova): le righe vanno a capo diversamente, i numeri sono identici.
  Le festività non godute restano nel box «Da inserire a cedolino» del Tabellone e in `tsMese`/`cedOre` (non toccati).
  **Provato**: `collaudo/ver209.cjs` **17/0** (confronto con la ver208 finale, ottobre e novembre), `ver208` **29/0** (V05 legge ora
  «ORE DOVUTE»; V10 accetta l'a-capo «65 h» / «e 8 min»: attese aggiornate, non aggirate), `a06` 23/0, batteria `a01`…`a08` a zero falliti,
  `ver203` 19/0, `ver204` 24/0; `ver194` 33/9: i falliti sono Q7/Q7b/Q8, già dichiarati superati dalla ver208 (Q5 legge ora «ORE DOVUTE»).
  Anteprima PNG mostrata a Christian.
- 🖨️ **ver208 (22/11/2026, su `main` dal 22/11/2026: «Main») — IL REPORT PER LE PAGHE MOSTRA LE ORE SCRITTE, E DUE PERSONE PER FOGLIO**
  (Christian: «perché se su [una dipendente] ti ho scritto 3 ore il 30 novembre tu scrivi 2,58?» → «30 resta 3,00 e i 2 minuti vanno
  su una riga a parte in testa al foglio … Ogni giorno mostra quello che hai scritto e il totale torna con B», «per le supplementari
  rispetta per quanto possibile il mio inserimento a tabellone … se c'è un surplus rispetto al dovuto mensile, questo stia in colonna
  supplementari», «su ogni A4 stiano per quanto possibile 3 persone» → con le parole in ogni cella: **«2 per pagina, parole per intero»**).
  - **Solo `esportaPDFPaghe`, nessun calcolo toccato** (TS, box, `cedOre`, Costo orario, massimale identici).
  - **Ogni giorno = le ore scritte nel Tabellone**: ordinarie del giorno = ore del giorno − supplementari del giorno. Tolti il
    riempimento dei giorni vuoti e il riproporzionamento (servivano quando il cedolino pagava più o meno delle ore fatte; dalla
    ver203/204 cedolino = ore fatte). Le supplementari di ogni giorno sono scelte in modo che anche le ordinarie del giorno
    restino coi minuti ammessi (4,45 → 3,15 + 1,30, non 3,05 + 1,40: `distPassi` ha un terzo parametro facoltativo, un vincolo per
    riga; senza, fa quello di prima). Le supplementari restano sui giorni andati più oltre la quota del giorno (ver183) e il loro
    totale è il surplus sulle ore mensili (ore lavorate + assenze retribuite + permessi + festività godute − B).
  - **Lo scarto di B** (le ore mensili non sono «al passo», es. 15 h/sett. = 65,132 = 65 h e 8 min) non va più sull'ultima riga delle
    ordinarie (era il «2,58» del 30): si scrive in testa al foglio, sotto il mese, in arancio, **«arrotondamento delle ore mensili: -2 min»**
    (dicitura di Christian; il segno «−» nei caratteri di jsPDF non c'è, si scrive «-»). Il **TOTALE** delle ordinarie resta quello del
    cedolino (giorni + arrotondamento). Se la differenza superasse 15 minuti la riga dice «differenza fra i giorni e le ordinarie a
    cedolino: …» (dicitura di Claude: non dovrebbe capitare).
  - **Due persone per foglio** A4 orizzontale, affiancate (138,5 mm ciascuna), ognuna con tabella dei giorni e schema del cedolino sotto;
    carattere provato da 8 a 6 pt su una pagina di prova (jsPDF vero) e tenuto il più grande che ci sta. Se una persona non ci sta
    nella mezza pagina va da sola a foglio intero, come nella ver203. Le parole («3,00 (3 h)») restano in ogni cella.
  - **Provato**: `collaudo/ver208.cjs` **29/0** (confronto con la ver207 congelata: lì 4 persone = 4 pagine e il 30 a 2,58; qui 2 pagine,
    il 30 a 3,00, la riga «-2 min», ogni giorno ordinarie + supplementari = ore scritte, TOTALE 65,13, surplus = supplementari; 19 h
    senza riga; MAL; mese sotto B con le ore non lavorate da trattenere; i casi delle prove vecchie PROVA SEI, CINQUE, COMPENSA e SOTTO: giorni = ore scritte,
    celle coi minuti ammessi, giorni + arrotondamento = ordinarie a cedolino). Batteria `a01`…`a08` a zero falliti (a06 aggiornato alle
    mezze pagine), `ver199`…`ver206` a zero. ⚠️ Le prove vecchie del report (ver183, ver184 M24-M30, ver194, ver195 V05, ver196 Z05-Z07/Z13)
    leggono il formato di prima e falliscono di proposito: vedi `collaudo/LEGGIMI.md`. ⚠️ `ver184` punto 5 (banco comune 8344) non
    rieseguito: tocca l'accesso, non il report. Anteprima PNG mostrata a Christian.
- 📶 **ver207 (22/11/2026, su `main` dal 22/11/2026: «Main») — LINEA CADUTA NON È «PERMESSI»** (Christian: «1,2,3 ok» alle questioni aperte del
  collaudo integrato del 21/11, B1-15). Il riquadrino del confronto con Fogli ore diceva sempre «confronto Fogli ore non disponibile
  (permessi)», anche con la linea caduta. Funzione nuova **`erroreTipo(e)`** (accanto a `consumoMassimaleMese`): `permission-denied`
  → «… (permessi)» (come prima); `unavailable` / `deadline-exceeded` / «offline» → **«confronto Fogli ore non disponibile: non c'è
  collegamento, riprova quando torna la linea.»**; il resto → «confronto Fogli ore non disponibile» senza causa. `foErr` ora è il tipo
  (o `false`). ⚠️ **Dicitura adattata, scritta da Claude** (la seconda frase è quella della rev 14 di Fogli ore). **Nessun calcolo
  toccato** (dati veri: C, Risultato, Tetto, TS, costo orario e `cedOre` identici alla ver206). **Provato**: interconnessioni `b1`
  16/0 (B1-15 ora superato, B1-15b nuovo: con i permessi negati resta «(permessi)»; B1-10 parziale come sempre), `b2` 16/0 · `b6`
  8/0 · `b8` 11/0 · `b10` 26/0 · `b5` 12/0; batteria `a01`…`a08` tutta a zero falliti, `ver206` 23/0.
  🧹 **Le 22 prove invecchiate riallineate** («2 ok»), **senza toccare l'app**: `ver184` 65/0 (formato del report per le paghe in
  ore,minuti senza «†», TOT al millesimo, box con «da trattenere 10,500», M33-M35 contro la versione di confronto `RIF`, di serie
  ver206), `a07` 64/0 (il confronto dei testi contro `RIF` invece della ver182; misure e testata restano contro la ver182), `ver187`
  32/0 (V29 contro la copia congelata `comune/.banco/dip206`; la differenza con la ver186 si stampa e basta).
- 🎯 **ver206 (21/11/2026, su `main` dal 22/11/2026: «Main») — IL CONSUMO DEI MASSIMALI MESE PER MESE** (Christian: «Esiste un riepilogativo con le
  ore erose suddivise di ogni mese da chi ha i massimali?» → no → proposta → «1b, 2a e 2b, 3b» → anteprima → «Nu\*»).
  - **Solo lettura, nessun calcolo nuovo**: `consumoMassimaleMese(state,dp,y,m)` (accanto a `consumoTetto`) dà `{ced, ero, h}`:
    `h` = `prodottoMese` (la riga H del Tabellone, quanto scende dal massimale); `ced` = ore a cedolino del TS (`tsMese().ced`,
    ordinarie + supplementari) nei mesi a busta mensilizzata (`meseCedolinoTetto`), le ore fatte (`totOfRec`) negli altri;
    `ero` = `h − ced`, così le due righe sommano esatte a H. `consumoMassimaleRighe(state,dp,pairs)` le somma sul periodo.
  - **Riepiloghi (2a)**: riquadro «🎯 Massimali — consumo mese per mese (periodo)» subito sotto «Riepilogo per mese», solo chi ha
    un massimale, **due righe per persona** («a cedolino», «erosive», 1b) sui mesi del periodo scelto, più «Nel periodo».
    ⚠️ Niente Massimo e Restano lì, di proposito: il periodo dei Riepiloghi può non coincidere con quello del massimale.
  - **Query personale (2b)**: pulsante nuovo «🎯 Massimali»: dipendente e periodo del massimale (a.s. o anno civile, dal suo
    `tettoPeriodo`), pastiglie Massimo · Già usate · Restano, una riga per mese (A cedolino · Erosive · Totale (H) · Usate fin
    qui · Restano), «Come è diviso» se ci sono le voci (assegnazione, non consumo per servizio). Periodo senza massimale →
    «nessun massimale», senza colonna Restano.
  - **Excel: no (3b)**, l'Excel dei Riepiloghi non cambia. ⚠️ **Diciture nuove, scritte da Claude** (titoli, spiegazioni,
    «Nessun dipendente ha un massimale.»), approvate con l'anteprima. Classi CSS nuove `.max-nota`, `.max-tab`, `.max-lbl`,
    `.max-ced`, `.max-ero`.
  - **Provato**: `collaudo/ver206.cjs` **23/0** (confronto con la ver205: riga H identica in 9 schede-mese; per ogni mese
    a cedolino + erosive = H; «Nel periodo» = somma; «Già usate» = riquadro 🎯; periodo civile; nessun massimale; 390 e 1280px
    senza scorrimento laterale; zero errori). **Sui dati veri (backup del 19/11)**: 217 schede-mese, C, Risultato, Tetto, TS,
    costo orario e `cedOre` **identici alla ver205**; per le 2 persone con massimale, 6 periodi e 42 mesi, ogni mese torna
    esatto a H e ogni totale a `consumoTetto`.
- 🔧 **ver205 (21/11/2026, su `main` dal 21/11/2026: «Main») — CORREZIONI DAL COLLAUDO INTEGRATO** (Christian: «3,4,5 sistema»; sulla
  pastiglia: «Cambia la scritta»).
  1. **B2-08** — dopo 📤 Pubblica i residui, il promemoria non chiama più «(nuovo)» chi è stato saltato perché **senza account in
     Fogli ore** o perché **omonimo** (non si può pubblicare): `respubScrivi(valori, saltati)` tiene da parte anche quelle chiavi
     (`omonimiK` nel piano della pubblicazione) e `residuiDaRifare` le salta. Provato: interconnessioni b2 16/0 (B2-08 superato). ⚠️ Se poi quella persona riceve un account, il promemoria non la ricorda finché non si ripubblica.
  2. **Il TOT al millesimo**: `totOfRec` arrotonda a **3** decimali (era 2: con le celle in sesti dava 75,990 invece di 75,993).
  3. **Le ORE MENSILI del box e del TS al millesimo** (`tsDaRiga`: `monte = R2(r.monteP, 3)`), come la pastiglia B (65,132 e non 65,130).
  4. La pastiglia verde sotto il €/h dice **«costo orario sulle ore pagate a cedolino»** (era «costo orario rispecchiante l'effettivo»).
  5. La riga «🎯 Erosione del massimale» nomina anche lo **sciopero (SCIOP, non pagato ma erosivo)** e compare anche nei mesi
     che hanno solo uno SCIOP. ⚠️ Frase adattata, scritta da Claude.
  - **Sui dati veri (backup del 19/11)**, contro la ver204: C identico in 217 schede-mese su 217; Risultato del mese diverso in
    **5** (al più 0,003 h), Tetto in **8** (al più 0,005 h), costo orario in **8** schede di qualche centesimo (gen→ott 2026
    151.094,99 → 151.095,03 €; 2025 144.683,42 → 144.683,47 €), nessun €/h cambia a due decimali, `cedOre` **identico**.
- 🟰 **ver204 (21/11/2026, su `main` dal 21/11/2026: «Main») — C = B NEI MESI MENSILIZZATI, E IL CODICE SCIOP** (Christian: alla domanda
  «le ore che devono risultare … con il nuovo sistema sono uguali alle ore mensili?» → «2, Mettere C uguale a B. Sarà la vecchia versione
  conservata a ragionare non in questo modo»; poi «aggiungiamo anche la voce SCIOP che equivale a zero ore lavorate», «Come ASS.ING» e
  «come ass ing, ma erode»).
  - **C = B**: `oreRetribuibili` nei mesi a busta mensilizzata (`meseCedolinoTetto`, da ottobre 2026) torna
    `R2(monteFissoMese × meseFrazione, 3)`, cioè lo stesso `monteP` del cedolino della ver203 (in proporzione ai giorni di calendario
    in forza se il mese è parziale). Fuori da quei mesi resta la regola della ver201 (B ÷ 26 × giorni non domenicali). **Supera la
    scelta «prova a lasciare» della ver203**: ora Risultato del mese, capsula «Devi riempire ancora per», «COSA DEVE RISULTARE IN E» e
    cedolino dicono lo stesso numero (es. ottobre 2026 a 19 h: C 85,673 → **82,500**, Risultato +1,994 → **+5,167** = supplementari a
    cedolino; novembre 79,327 → 82,500, +0,673 → **−2,500** = da trattenere). Adattate due frasi di Claude: il suggerimento della
    pastiglia C e la riga «Base = …» del riquadro. ⚠️ **Nessun altro numero cambia**: cedolino, H, massimale, `cedOre`, Costo orario,
    report per le paghe identici (misurato).
  - **SCIOP** («Sciopero», `pay:false, ero:true`, colore `#B0BEC5`): vale 0 ore, **non retribuito** e a cedolino **trattenuto sempre
    per intero** (ore sett. ÷ giorni) come ASS.ING, senza compensazione con le ore in più, ma **ERODE il massimale**: ha il numerino
    E/NE cliccabile (`isAbsCell` accetta `ero:true`), entra in G (e in F se spento), nel Tetto e in H (`tsDaRiga` → `nrEro` dentro
    `eroTot`). Spento col clic (servizio chiuso) resta trattenuto ma non erode. Nel box la riga delle trattenute dice «… / scioperi
    (ASS.ING / ASP 0h / SCIOP)», il rendiconto «(di cui scioperi SCIOP, non pagati ma erosivi, X)», la didascalia di H «+ scioperi
    (SCIOP, trattenuti ma erosivi) X»; nel report per le paghe la colonna «Non retribuite (ASS.ING / ASP 0h / SCIOP)» e la riga dello
    schema. ⚠️ Diciture nuove o adattate, scritte da Claude. Nei report non più richiamati la scritta «ASS.ING / ASP 0h» non è stata
    toccata. Sui dati veri non c'è nessun SCIOP (codice nuovo).
  - **Sui dati veri (backup del 19/11)**: C e Risultato del mese cambiano in **14 schede-mese** (ottobre e novembre 2026, fino a
    6,346 h); Tetto, Costo orario (gen→ott 2026 151.094,99 €, 2025 144.683,42 €), `cedOre` e numeri del TS **identici**.
  - 📌 La **ver202** resta il punto di ripristino (vedi sotto); la ver203 (C su B/26) sta su `main` finché la ver204 non ci va.
  - **Provato**: `collaudo/ver204.cjs` **24/0** (confronto con la ver203 congelata). Batteria sulla ver204: `a01` 32/0 · `a02` 50/0 ·
    `a03` 27/0 · `a04` 30/0 · `a05` 28/0 · `a06` 23/0 · `a07` 61/3 (i tre storici, confronto col testo della ver182) · `a08` 10/0 ·
    `ver186` 20/0 · `ver194` 42/0 · `ver195` 6/0 · `ver196` 17/0 · `ver197` 15/0 · `ver199` 29/0 · `ver201` 10/0 · `ver202` 13/0 ·
    `ver203` 19/0. ⚠️ **Attese aggiornate, non aggirate**, con i valori ricalcolati a mano su C = B: `a02` (A02.19, A02.23, A02.24,
    A02.29), `ver196` (Z11, Z12), `ver199` (W06, X01, X05-X07, X09, X14; X06 ora scrive D = 78,158), `ver203` (T04, T06, T12).
    Interconnessioni sulla ver204 (banco comune): b1 14/16 · b2 15/17 · b2b 16/16 · b3 20/21 · b6 8/8 · b8 11/11 · b10 26/26 ·
    b8b 9/9, identiche alla ver203. `ver187` 31/1 (V29 confronta i numeri con la ver186: invecchiato dalla ver201, come sulla ver203).
- 🧾 **ver203 (21/11/2026, su `main` dal 21/11/2026: «main») — IL CEDOLINO GUARDA SOLO LE ORE MENSILI (B), COME LE PAGHE** (Christian: «Il
  finanziatore prende in mano il cedolino, guarda la prima riga (retribuzione) e toglie le ore trattenute eventualmente presenti a
  cedolino, poi guarda le assenze retribuite escludendo le festività non godute e ciò che non è erosivo», poi «B, Sì SUPPLEMENTARI» e
  «Oltre B, come le paghe»; e a lavoro in corso: «ore dovute mensili contrattuali x, ore effettuate y (incluse le assenze retribuite),
  tutto ciò che è sopra x si paga come supplementare z e tutto ciò che è sotto si trattiene. Ferme restano le erosioni»).
  - **Supera la regola ver182** («ore sotto l'orario non trattenute») **per i mesi a busta mensilizzata** (`meseCedolinoTetto`): in
    `oreSuppPeriodo` coperte = rese + assenze pagate + festività godute; dovute = B (pro-rata) − ASS.ING/ASP 0h (sempre trattenute,
    ver196); sopra → `supp`, sotto → `tratt` (= `trattNR` ASS.ING/ASP 0h + ore non lavorate); `sotto` = 0. Quindi ordinarie +
    supplementari a cedolino = **ore rese** e **H = G** (salvo arrotondamenti ai minuti). In `tsDaRiga`, se ci sono ore non lavorate
    trattenute, le ordinarie sono le ore lavorate al passo e la trattenuta assorbe lo scarto di B (`trattNR`, `trattNL`).
  - **Seguono**: box «Da inserire a cedolino» (righe «di cui ore non fatte, da trattenere» con il dettaglio e «ORE SUPPLEMENTARI
    (oltre le ore mensili)», funzioni `cedTrattDesc`/`cedSuppDesc`), Report PDF per le paghe (colonna «Non retribuite» = solo
    ASS.ING/ASP 0h; le ore non lavorate trattenute scritte in testa alla pagina), `cedOre` per USOINT, Costo orario (supplementari e
    trattenute), massimale (H), pastiglia «a cedolino (soglia: ore mensili B …)» nel riquadro del Risultato, frase del riquadro,
    didascalia di H con le parole di Christian («prima riga del cedolino, ore mensili (B) − ore trattenute a cedolino + supplementari −
    assenze retribuite non erosive»). ⚠️ **Diciture nuove o adattate, scritte da Claude.**
  - 📋 **Schema del cedolino nel Report PDF per le paghe** (Christian: «dobbiamo dare però uno schema chiaro nel report per le
    dummies dell'ufficio paghe: ore dovute, di cui ore effettuate/lavorate, di cui ferie, di cui festivi etc, poi ore supplementari
    27%»): per ogni persona, sotto la tabella dei giorni o su una pagina sua se non c'è posto (con 31 righe va sulla seconda pagina),
    ORE DOVUTE → di cui lavorate · ferie · festività godute · ogni altra assenza per codice · permessi · da TRATTENERE (ASS.ING / ASP
    0h e ore non lavorate) → ORE SUPPLEMENTARI maggiorate del 27% (15% sul minimo a 38 h/sett., come il Costo orario: Christian
    «1 come costo orario») → FESTIVITÀ NON GODUTE a parte. I «di cui» sommano esatti alle ore dovute al centesimo (il centesimo va
    sulle ore non lavorate trattenute, altrimenti sulle lavorate). **Tabella dei giorni e schema nella stessa pagina** (Christian:
    «2 no, riduci»): si prova il carattere della tabella dei giorni da 9 a 6,5 pt su una pagina di prova (jsPDF vero) e si tiene il
    più grande con cui ci stanno tutti e due; solo se nessuno basta lo schema va su una pagina sua. Nei casi provati: 7,5 pt, una
    pagina. Supera la scelta della ver188 di togliere il riquadro. ⚠️ Diciture di Claude.
  - 📌 **PUNTO DI RIPRISTINO DA TENERE (Christian, 21/11/2026: «tieni comunque in memoria la precedente versione, che sfodereremo
    in caso di necessità. Ricordamelo»)**: la **ver202** = la regola della ver182 (le ore sotto l'orario **non** si trattengono, lo
    stipendio fisso resta intero; supplementari su C). Dal 21/11/2026 su `main` c'è la ver203; la ver202 resta nella
    storia di git (commit `278463e`, CLAUDE.md `cbacd5d`) e nel Drive («App Dipendenti - 21nov26 - ver202 - 10.28.html»). **Ricordarlo a Christian
    quando si parla di cedolini, trattenute o di tornare indietro.**
  - ⚠️ ~~**Il «Risultato del mese» del Tabellone, C, la capsula e «COSA DEVE RISULTARE IN E» NON cambiano**~~ — **superato dalla ver204** (C = B nei mesi mensilizzati, «2, Mettere C uguale a B»). Testo di allora: (restano su C): Christian,
    21/11/2026: «1, va bene ancorché non sia la vera mensilizzazione legittima; prova a lasciare». Accettata anche l'oscillazione fra
    mesi da 25 e 27 giorni (un giorno di supplementari o di trattenute a chi fa tutto il suo orario). Prima del criterio mensilizzato (non mensilizzati, prima di ottobre 2026) niente cambia.
  - **Provato**: `collaudo/ver203.cjs` **19/0** (confronto con la ver202 congelata: dicembre 29 h con ASS.ING 28-31 → H 106,587 →
    **94,333 = G**; novembre 25 gg con 80 h → trattenute 2,500, H 80,000). `ver202.cjs` ora fallisce **di proposito** in H03/H04/H06/H12
    (attese della regola vecchia). Batteria completa e numeri sui dati veri: **da fare prima della consegna**.
- 🟨 **ver202 (21/11/2026, su `main` dal 21/11/2026) — RIGA H «ORE CHE PAGA IL FINANZIATORE (CEDOLINO + EROSIVE)»** (Christian: «è GIUSTA LA VER 174, ma
  non capisco dove lo vedo nel tabellone quanto avrà scritto il cedolino + l'erosivo. me lo descrivi meglio in didascalia ben visibile?»,
  poi dopo l'anteprima: «va bene tutto, ma H deve comparire anche se uguale a G»). Sotto E/F/G, riquadro giallo con bordo ambra (`.foot-fin`,
  numero a 20px, scritte ≥13px): **H = `prodottoMese`**, cioè esattamente ciò che scende dal massimale (prop `oreFin` da `App`), **sempre
  visibile** quando il mese ha dati. Didascalia: per i mesi a busta mensilizzata «= ore scritte a cedolino, ordinarie e supplementari X + ore
  retribuite erosive Y. Il dettaglio è nel riquadro «🧾 DA INSERIRE A CEDOLINO» qui sotto.» più «Differisce da G di ±Z perché il cedolino
  paga le ore mensili fisse (B), non le ore fatte nel mese.» oppure «Questo mese coincide con G.»; negli altri mesi «Qui il cedolino paga le
  ore fatte (non è un mese a busta mensilizzata), quindi H = G.» ⚠️ **Diciture nuove, scritte da Claude**, approvate dopo l'anteprima.
  **Nessun calcolo cambia** (la regola ver174 resta). Esempi (19 h): gennaio 2027, 26 gg → H = G = 85,667; ottobre 2026, 27 gg, 84,5 h + 1 MAL →
  G 87,667, H 84,500 (un giorno intero in meno); gennaio 2027 con sole 70 h → G 73,167, H 79,333. **Provato**: `collaudo/ver202.cjs` 13/0.
- 📐 **ver201 (21/11/2026, su `main` dal 21/11/2026) — C = B ÷ 26 × GIORNI NON DOMENICALI** (Christian: «Il giorno valga B diviso 26», e alla
  domanda «solo per C o anche per assenze e festività?»: **«Solo per C»**). Funzione nuova **`quotaC(dp,y,m)` = `monteFissoMese ÷ 26`**;
  `oreRetribuibili` = `quotaC × giorniRetribuibiliInForza(…, 6)` (lun-sab in forza, qualunque sia il numero di giorni a settimana: il 26
  vale per tutti). ⚠️ **`quotaGiorno` NON cambia** (resta ore sett. ÷ giorni, ver182): assenze, festività godute e non godute valgono come
  prima, come nei cedolini veri (8 MAL a 19 h = 25,33). Torna, per la sola C, la regola della ver166 («82,5/26×27 = 85,67»).
  - **Esempio** (gennaio 2027, 26 giorni, 19 h, 82,5 h lavorate, 1/1 ER e 6/1 NON ER): C 82,333 → **82,500 = B**, Risultato +6,500 →
    **+6,333**, capsula −3,334 → **−3,167**, massimale 85,833 → **85,667 = G** (nei mesi da 26 giorni Tetto e G ora coincidono).
    Con 27 giorni C = B ÷ 26 × 27 (85,673 invece di 85,500); con 25 giorni 79,327 invece di 79,167.
  - **Seguono da sé**: Risultato del mese, supplementari e «sotto l'orario» del box e del TS/report per le paghe, `cedOre` per USOINT,
    massimale dei mensilizzati, Costo orario. Due frasi di Claude adattate: il suggerimento della pastiglia C e la riga «Base = …» del
    riquadro del Risultato. ⚠️ **Chi lavora 5 giorni**: C conta lo stesso lun-sab (scelta di Claude, dichiarata; nei dati veri sono tutti a 6).
  - **Sui dati veri (backup del 19/11)**: C e Risultato cambiano in **211 schede-mese su 217**, al massimo di **0,346 h**; Tetto in **5**
    (ottobre/novembre 2026, fino a −0,334); `cedOre` di ottobre/novembre in 5 (es. 98,50 → 98,33); Costo orario gen→ott 2026 151.195,22 →
    **150.950,51 €**, gen→dic 2025 144.893,75 → **144.683,42 €**, €/h al più +0,10. ⚠️ **I residui pubblicati vanno rifatti con 📤.**
  - **Provato**: `collaudo/ver201.cjs` **10/0** (confronto con la ver200 congelata); attese ricalcolate in `ver199`, `a02`, `a03`.
- 🎯 **ver200 (21/11/2026, su `main` dal 21/11/2026) — C NON È PIÙ ARROTONDATO AL CENTESIMO** (Christian: «Perché C è più basso di B?» →
  «Correggi» → alla domanda «solo la scritta o anche il conto?»: **«Anche il conto»**). `oreRetribuibili` (C, le ore che devono risultare)
  faceva `R2(…,2)`: a 19 h su 6 giorni in un mese da 26 giorni dava **82,330** invece di 82,333. Ora `R2(…,6)`. ⚠️ Perché C < B: B = 165/38 ×
  ore sett. = 4,342 settimane, C = ore sett./giorni a settimana × giorni non domenicali (26 gg = 4,333 settimane): coincidono solo a ~26,05 giorni.
  - **Che cosa segue da sé**: pastiglia C, riga «COSA DEVE RISULTARE IN E», Risultato del mese (`bancaMeseA`), capsula «Devi riempire ancora
    per», le ore lavorabili del Costo orario. Esempio (gen 2027, 19 h, 82,5 h lavorate, 1/1 ER e 6/1 NON ER): C 82,330 → **82,333**, Risultato
    +6,503 → **+6,500** (= le supplementari del box), capsula −3,337 → **−3,334** (resta un millesimo: G e le festività sono a 3 decimali).
  - **Non cambiano**: B, E, F, G, il Tetto / massimale (85,833), il riquadro «Da inserire a cedolino», il TS e il report per le paghe, `cedOre`.
    Con un giorno tondo (18 h o 15 h su 6 giorni) **nessun numero si muove**.
  - **Sui dati veri (backup del 19/11)**: su 217 schede-mese cambiano C e Risultato del mese in **57**, al massimo di **0,004 h**; Tetto **0**
    differenze, TS e report identici (cambiano solo due valori interni «vero» del TS), `cedOre` identico; Costo orario: 11 schede si muovono di
    centesimi di euro (gen→ott 2026 151.194,82 → 151.195,22 €, gen→dic 2025 +0,09 €), **nessun €/h cambia** a due decimali.
  - **Provato**: `collaudo/ver200.cjs` **9/0** (confronto con la ver199 congelata).
- 🔤 **ver199 (21/11/2026, su `main` dal 21/11/2026) — LETTERE A…G, LA CASELLA D E LA RIGA «COSA DEVE RISULTARE IN E»** (Christian: «Facciamo un
  renaming con lettera identificativa: A ore sett · B ore mensili · C ore che devono risultare etc. · D (nuova) ore lavorate da inserire,
  seguite da cella gialla compilabile. Poi, come prima annunciato, E Tot. ore inserite a mano · F Tot teorico con NON ER · G Tot teorico
  con ER. Sotto la riga con A, B, C, D serve una riga ben evidenziata con pt grandi … che chiamiamo COSA DEVE RISULTARE IN E»; alle due
  domande: D è **«un dato nuovo, separato»** e la linguetta diventa **«NON ER»**).
  - **Intestazione della scheda**: «A) ORE SETT», «B) ORE MENSILI», «C) ORE CHE DEVONO RISULTARE … CONTRATTUALI» (cambia solo la lettera
    davanti) e la pastiglia nuova **«D) ORE LAVORATE DA INSERIRE:»** con una casella gialla bordata ambra (`.orelav-in`, alta 34px).
    Il dato è nuovo: **`dati[mese][dipId].oreLav`** (testo, solo cifre, virgola e punto: meno e lettere non entrano; `onOreLav` in `App`).
    ⚠️ **NON è** «Ore dichiarate (uso interno)» (`rec.dich`, che alimenta il Conguaglio ore): quella casella resta dov'era, separata.
    Come ogni modifica, D si salva **solo col 💾**. Campo facoltativo in più: lo schema del backup non cambia.
  - **Riga «COSA DEVE RISULTARE IN E»** (`.cosa-e`, sotto l'intestazione, fondo blu `#1f4e82`, etichetta 18px, numero 30px su bianco):
    **B + (D − C)**, cioè D > C → B + (D − C); D = C → B; D < C → B − (C − D) (le tre formule sue, che coincidono). Sotto, quale dei tre
    casi e i numeri. D vuota → «—» e «scrivi D (ore lavorate da inserire) per calcolarlo». **Non entra in nessun altro calcolo.**
  - **I tre totali in fondo, uno sotto l'altro** (`.tot-righe`): **E) Tot ore inserite a mano** (il «TOT calcolato» di prima), **F) Tot
    teorico con NON ER** (= G + assenze, festività godute e permessi retribuiti dei giorni NON ER; in blu, `.foot-noner`; funzioni
    `oreNonEroseMese`, `permOreNonEroseMese`, `festOreNonEroseMese`, prop `festNonErose`), **G) Tot teorico con ER** (il «TOT teorico» di
    prima, identico). ⚠️ Restano come prima: il «teor.» nella cella TOT (= G), la capsula «Devi riempire ancora per» (C − G), il Tetto.
  - Linguetta del giorno non erosivo: **«NON ER»** sopra il numero (`.ero-tag.lungo`), tabella del mese non più larga (2253 px).
  - **Perché il TOT teorico (oggi G) conta solo le erosive**: nasce nella ver97 (05/11/2026) da una sua richiesta letterale («…comprendente
    le assenze retribuite erosive»), per leggerlo accanto al Tetto annuo; dalla ver174 i due non coincidono più per i mensilizzati.
  - ⚠️ Diciture: A…G, «D) ORE LAVORATE DA INSERIRE», «COSA DEVE RISULTARE IN E» sono di Christian; la frase sotto il risultato, i
    suggerimenti e «NON ER» nella riga di spiegazione sono di Claude.
  - **Provato**: `collaudo/ver199.cjs` **29/0** (confronto con la ver197 congelata: dicembre 2026, 18 h/sett., B 78,158 e C 81 → D 85 dà
    82,158, D 81 dà 78,158, D 70,5 dà 67,658; D vuota «—»; «-5x» entra come «5»; 💾 → `oreLav` «85» nei dati e ancora lì dopo il
    ricaricamento; E 60 · F 81 · G 75, capsula +6 e Tetto identici; 390px senza scorrimento laterale; zero errori).
- 🎯 **ver197 (20/11/2026, su `main` dal 21/11/2026) — LA CAPSULA «DEVI RIEMPIRE ANCORA PER» E L'EROSIONE BEN VISIBILE** (Christian:
  «L'erosione dove la segno? Rendi più visibile» e «aggiungi la capsula "Devi riempire ancora per" e ci scrivi il risultato positivo o
  negativo dato da ORE CHE DEVONO RISULTARE NEL TOTALE TEORICO MENSILE PER AVERE LE ORE CONTRATTUALI meno quel TOT teorico»).
  - **Capsula** `.foot-ancora` accanto al TOT teorico, nella riga in fondo alla scheda: `oreRetribuibili(dp,y,m,rec) − totTeor`, a 3
    decimali, col «+» se positivo; ambra se c'è ancora da riempire, verde (`.fatto`) se zero o negativo. Non compare se le ore che devono
    risultare sono 0 (mese fuori contratto). ⚠️ **Segue alla lettera la formula di Christian**: il TOT teorico conta solo le assenze e
    festività **erosive**, quindi una ferie o una festività segnata **NE** (servizio chiuso) resta «da riempire» anche se è pagata
    (misurato: dicembre 2026 con una ferie NE e una festività NE → «+6,000» mentre il Risultato del mese dice «in pari»). Segnalato.
  - **Erosione**: il numerino sotto le assenze retribuite e le festività godute (`.teor-abs`/`.teor-fest`, ver77/ver173) diventa una
    **linguetta**: «E» + ore, arancio pieno con bordo (blu per le festività) = erosiva; «NE» + ore, grigia tratteggiata = non erosiva.
    Stesso clic di prima, nessun calcolo toccato. Sotto la griglia, solo nei mesi con assenze retribuite o festività godute, la riga
    `.ero-legenda` («🎯 Erosione del massimale: … Cliccala se quel giorno il servizio era chiuso: diventa NE … Per un permesso orario:
    nella sua finestra, spunta «Quel giorno il servizio era chiuso». Serve 💾 per salvare.»).
  - ⚠️ Diciture nuove, scritte da Claude: «E»/«NE», la riga di spiegazione, il suggerimento della capsula («Devi riempire ancora per» è
    di Christian). La linguetta sta a 10px **dentro la griglia** (eccezione dichiarata); la tabella del mese non si allarga (2253 px,
    misurato), a 390px niente scorrimento laterale.
  - **Provato**: `collaudo/ver197.cjs` **15/0** (confronto con la ver196 congelata).
- ✂️ **ver196 (20/11/2026, su `main` dal 21/11/2026) — ASS.ING E ASP 0h VALGONO SEMPRE LA QUOTA DEL GIORNO, SENZA COMPENSAZIONE** (Christian:
  «Nel report le assenze ingiustificate o l'Asp 0h deve valere le ore contrattuali: se io ho 18 ore settimanali un Asp 0h o un Ass ing
  deve valere 3», e alla domanda: **«Sì, nessuna compensazione»**). Prima (ver182) si tratteneva `min(ore mancanti, ore ASS.ING/ASP)`:
  le ore fatte in più negli altri giorni coprivano l'assenza (misurato: 18 h/sett., ASS.ING il 12 e 6 h il 13 → nel report «0,00»;
  ASP 0h il 12 e 5 h il 13 → «1,00»). Ora, **solo nei mesi a busta mensilizzata** (`meseCedolinoTetto`), in `oreSuppPeriodo`:
  `tratt` = ore ASS.ING/ASP 0h **intere** (giorni × quota del giorno), la soglia delle supplementari scende di quelle ore
  (`supp = max(0, rese − (lav − nrOre))`) e `sotto = max(0, mancanti − nrOre)`. Esempi: ASS.ING + 6 h il giorno dopo → da trattenere
  3, supplementari 3; ASP 0h + 5 h → da trattenere 3, supplementari 2; solo ASS.ING → come prima. Seguono da soli il report per le
  paghe, il riquadro «Da inserire a cedolino», `cedOre` per USOINT, il Costo orario e il massimale. **Il «Risultato del mese» del
  Tabellone resta il vero** (`bancaMeseA` non toccata); nel suo riquadro la pastiglia «da trattenere» compare anche col mese in pari e
  dice «a cedolino supplementari X h (le ASS.ING / ASP 0h non si compensano con le ore in più)». Nel riquadro e nel box la riga delle
  supplementari aggiunge la stessa parentesi. ⚠️ Diciture nuove, scritte da Claude: quelle due parentesi. Fuori dai mesi mensilizzati
  (criterio orario) **niente cambia**. **Sui dati veri (backup del 19/11) nessuna cella ASS.ING/ASP 0h: nessun numero cambia oggi.**
  **Provato**: `collaudo/ver196.cjs` **17/0** (confronto con la ver195 congelata).
- 🚫 **ver195 (20/11/2026, su `main` dal 20/11/2026) — NEL REPORT PER LE PAGHE MAI ORE SUI GIORNI AN** (Christian: «Perché mi segni
  su AN le ore nel report? AN = giorno lavorativo a 0 ore», poi alla domanda: **«Mai su AN»**). In `esportaPDFPaghe`, quando il
  cedolino mensilizzato paga più ore ordinarie di quelle lavorate (ore sotto l'orario non trattenute), la differenza andava sui
  giorni vuoti dell'orario e **poi sui giorni AN** (regola ver183). Tolta la seconda condizione: ora va sui giorni vuoti e, se non
  bastano, **in proporzione sui giorni lavorati** (il ramo che c'era già). I giorni AN restano sempre vuoti. **Totali identici.**
  ⚠️ Scrivere «0» al posto di AN **non** serve: un giorno a 0 ore conta come vuoto e riceve le ore **per primo**; nel Tabellone AN
  e 0 contano uguale nelle ore che devono risultare, ma AN dice perché quel giorno è vuoto e serve alla regola del mese non pagato.
  **Provato**: `collaudo/ver195.cjs` **6/0** (confronto con la ver194 congelata: lì 3,25 h su ogni sabato AN, qui zero; totale
  ordinarie 82,50 identico; due martedì vuoti ricevono la differenza per primi), `ver194` 37/0, `a06` 23/0, `a02` 50/0.
- 🕐 **ver194 (20/11/2026, su `main` dal 20/11/2026) — NEI DUE REPORT A4 LE ORE SI SCRIVONO ANCHE A PAROLE** (Christian: «Nel report
  devi precisare che parli in sessantesimi: non 4,50 ma "4,50 (4 h e 50 min)"», e alla domanda sullo spazio: **«Per intero
  ovunque»**). Funzioni nuove accanto a `pdfHM`: **`pdfHMparole`** («4 h e 50 min»; con zero minuti «4 h», con zero ore
  «50 min», stesso arrotondamento di `pdfHM`) e **`pdfHMx`** («4,50 (4 h e 50 min)»).
  - **«🖨️ Report PDF A4 per le paghe»**: ogni cella di ore è «4,50 (4 h e 50 min)» (anche «MAL 3,10 (3 h e 10 min)» e
    «ASS.ING 3,00 (3 h)»); il TOTALE è «86,84 (86,50 = 86 h e 50 min)». Per farci stare le parole: **UNA persona per
    pagina** (era tre, ver188), colonne 28·55·55·77·66 mm, carattere 9 pt; nominativo 13 pt, mese 11 pt. Righe, colonne,
    intestazioni e numeri **identici**.
  - **«🖨️ Report PDF A4» (storico)**: sotto ogni numero, in piccolo (6,5 pt, si stringe fino a 4,6 pt se la colonna è
    stretta) e in grigio scuro, le parole «(2 h e 45 min)» (`scriviParole`, che rilegge il numero come ore,minuti — la prima
    stesura lo leggeva come decimale e scriveva «2,45 (2 h e 27 min)»: trovato dalla misura e corretto). Il «,00» sbiadito e
    i «***» del permesso restano; la cella col permesso porta anche le parole. Righe più alte (`minCellHeight` 7,4; 12,8 col
    permesso): il report **va su più pagine** e dalla seconda il titolo si ripete con **«(segue)»** (dicitura nuova, di
    Claude). TOT ORE RESE: «101,50» e sotto «(101,30 = 101 h e 30 min)».
  - In calce allo storico: «Aggiungere 1,30 ore (1 h e 30 min) di permesso (EXF)» e il blocco RECUPERO con le parole.
    ⚠️ Le parole di Christian «Aggiungere … ore di permesso» restano, si inserisce solo la parentesi.
  - ⚠️ Non toccati i report non più richiamati (`esportaPDFMens`, `esportaPDFConto`, `esportaPDFOrdExtra`, ramo LUL), il
    Tabellone, gli Excel. **Nessun numero cambia.**
  - **Provato** (jsPDF veri, `pdftotext`): `collaudo/ver194.cjs` **37/0** (nato da `ver189.cjs`, che resta come storia e ora
    fallisce di proposito sul formato vecchio: tre per pagina, totale senza parole), `a06` **23/0** (attese aggiornate:
    storico su più pagine con «(segue)», paghe una per pagina, totali con le parole).
- 🚫 **FERIE A ORE: SI USA SOLO EXF** (decisione di Christian del 20/11/2026: «Lasciamo solo exf»). Le ferie di qualche ora si
  segnano col **permesso orario di tipo EXF** (ferie ed ex festività sono un unico monte di 30 giorni): contano nel Risultato del
  mese, nel saldo ferie (ver129) e nel massimale. ⚠️ Nel riquadro «Da inserire a cedolino» finiscono sotto «di cui permessi
  retribuiti», non sotto «di cui ferie»: **accettato**. **Non aggiungere** «FERIE» ai tipi del permesso orario e **non riproporlo**.
- 🏷️ **ver193 (20/11/2026, su `main` dal 20/11/2026) — DUE DICITURE CAMBIATE DA CHRISTIAN** (testuale: «In dipendenti ore
  contrattuali diviene ore mensili e ORE DA FAR RISULTARE NEL TOTALE PER AVERE LE ORE CONTRATTUALI diviene ORE CHE DEVONO
  RISULTARE NEL TOTALE TEORICO MENSILE PER AVERE LE ORE CONTRATTUALI»). Cambiano **solo le scritte**, nei punti della ver185:
  «ORE CONTRATTUALI» → **«ORE MENSILI»** (pillola del Tabellone, riga del box «Da inserire a cedolino», sua spiegazione
  «ore mensili meno le assenze pagate», frase del Tetto annuo, e nei report non più richiamati — box del report LUL, la sua
  regola di colore, la colonna «Stipendio fisso (ore mensili)» del conto per le paghe) e la frase lunga →
  **«ORE CHE DEVONO RISULTARE NEL TOTALE TEORICO MENSILE PER AVERE LE ORE CONTRATTUALI»** (pillola gialla, suo suggerimento,
  due frasi del report ord/extra non più richiamato). ⚠️ Nella frase lunga «ORE CONTRATTUALI» **resta**, perché è scritta così
  da Christian. ⚠️ Nessun calcolo, nessun nome interno, nessun export Excel toccato. La frase lunga va a capo sul telefono
  (misurato a 390px, dentro lo schermo, niente scorrimento laterale). Attese aggiornate in `a02`, `a07` (normalizzazione delle
  diciture), `a08`, `ver182`, `ver185`.
- 🔑 **ver192 (20/11/2026, su `main` dal 20/11/2026) — UN OPERATORE CHE ENTRA IN FOGLI ORE NON VIENE PIÙ BUTTATO FUORI DA DIPENDENTI**
  (Christian: «Sì, correggi», collaudo B8-06). L'accesso Firebase è **uno per browser** ed è condiviso con Fogli ore (stessa origine,
  stessa apiKey). Prima, se in un'altra scheda un operatore entrava in Fogli ore, `onAuthStateChanged` di Dipendenti vedeva un non-admin
  e faceva `firebase.auth().signOut()`: chiudeva l'accesso anche a Fogli ore. Ora mostra solo «Accesso non consentito» (con
  `setAuthState("out")`, così non resta su «Caricamento…») e **non chiude niente**. Le modifiche non salvate dell'amministratore si
  tengono come per l'uscita da un'altra scheda (ver184, `pendenteRef`) e tornano quando rientra. Sotto l'avviso una frase nuova (scritta
  da Claude): «Questo browser è entrato con l'account di un operatore (per esempio in Fogli ore, in un'altra scheda): quella scheda resta
  aperta e funziona. Se qui accedi come amministratore, anche Fogli ore in questo browser passerà all'amministratore.»
  ⚠️ **Resta vero, ed è detto nell'avviso**: un browser ha un solo accesso; rientrando qui come amministratore anche Fogli ore passa
  all'amministratore. Fogli ore **non è stato toccato**. Provato: `ic-01-b8` 11/11 (B8-06 ora superato), nuovo
  `ic-02-b8b-sessione.cjs` 9/9 (cambio diretto di account, rientro dell'admin con la modifica non salvata, Dipendenti aperto dopo
  l'operatore), `b1` 14/16, `b2` 15/17, `b3` 20/21, `b5` 12/12, `b10` 26/26, `ver184` (punto 5) e `ver187` 32/0, `a01` 32/0, `ver189` 34/0.
- ➕ **ver191 (20/11/2026, su `main`)** — Christian: «Il totale va bene in centesimi ma aggiungi fra parentesi anche i sessantesimi».
  Nei due report A4 il **TOTALE** è ora «**101,50 (101,30)**»: centesimi e, fra parentesi, ore,minuti (`pdfHM`). Nella colonna stretta
  delle ordinarie del report paghe il totale va su due righe (misurato, leggibile). Prove: `ver189.cjs` 34/0 (Q7b, Q17), `a02` 50/0,
  `a04` 30/0, `a06` 22/0 (A06.07 aggiornato al formato nuovo), `a07` 64/0 (targhetta a tre cifre).
- 🕐 **ver190 (20/11/2026, su `main` dentro la ver191)** — Christian: «Intendo che in sessantesimi vanno i report a4 in dipendenti». Nel
  **Report PDF A4 storico** anche le due righe in calce che erano in decimali passano a **ore,minuti** (`pdfHM`): «Aggiungere 1,30 ore
  di permesso» (era 1,50) e il blocco RECUPERO / ORE NUOVE. Le celle lo erano già (ver87). **Restano in centesimi i TOTALI** dei due
  report A4, come chiesto nella ver87 («il totale finale deve essere però in centesimi»). I report non più richiamati dalla ver183
  (`esportaPDFMens`, `esportaPDFConto`, `esportaPDFOrdExtra`, ramo LUL) non sono stati toccati. Provato: `ver189.cjs` 28/0 (Q16).
- 🔧 **ver189 (20/11/2026, su `main` dentro la ver191; risposte di Christian al collaudo integrato)**, sopra la ver188 (mai pubblicata):
  1. **«1, ti ricordi che nei report le ore vanno in sessantesimi??»** — nel «🖨️ Report PDF A4 per le paghe» le **righe** sono ora in
     **ORE,MINUTI** con `pdfHM` (3,1731 h → «3,10»), come il Report storico dalla ver87; il **TOTALE** resta in **centesimi** (`fmt2`),
     come lì. Nessun numero cambia: cambia come si scrive (misurato: totali identici alla ver187/188 sui 5 casi inventati).
  2. **«2, Christian»** — autore nei metadati di tutti gli Excel, nei commenti delle celle e nei `meta` della pagina: «Christian»
     (era «Christian Canonica»).
  3. **«3, aggiungere conferma»** — le ✕ di **proroga, trasformazione, periodo del monte ore e massimale** in fondo alla scheda
     chiedono conferma nominando la voce (`delPro`, `delTrasf`, `delOt`, `delTetto`); finché non si preme 💾 si recupera ricaricando.
     ⚠️ Christian aveva nominato trasformazione e massimale: proroga e periodo sono lo stesso tipo di ✕ e il §10.1 la chiede per tutte.
  4. **«4, metti il tetto»** — il **permesso orario** rifiuta più di **13 ore** (`ORE_MAX_GIORNO`) con lo stesso avviso delle celle.
  ⚠️ **Diciture nuove, scritte da Claude**: le quattro conferme. Provato: `collaudo/ver189.cjs` (report), batteria `a01`…`a08`.
- 🖨️ **ver188 (20/11/2026, su `main` dentro la ver191): IL «🖨️ Report PDF A4 per le paghe» CON TRE DIPENDENTI PER PAGINA**
  (Christian: «Nel report a4 per le paghe, togli le legende e l'intestazione deve riportare solo nominativo e mese di
  riferimento. Ogni pagina contenga 3 dipendenti»; sue scelte: **A4 orizzontale**, riquadro «DA INSERIRE A CEDOLINO»
  **tolto**, segni † e * **tolti con le loro note**).
  - **Solo `esportaPDFPaghe`**: pagina A4 **orizzontale**, tre tabelle affiancate da 89 mm (`LARG`, `SPAZIO` 5,5, margine
    8), contatore `posto` per mese (ogni mese parte su una pagina nuova); sopra ogni tabella **solo** «NOMINATIVO» e
    «Mese Anno». Tolti: il titolo «Spazio Ireos — Ore da riportare a cedolino (mensilizzato)», la riga con ore settimanali,
    quota del giorno e legenda dei minuti, il riquadro «DA INSERIRE A CEDOLINO», il «†» sull'ultima riga delle ordinarie e
    il «*» sul TOTALE con le loro note. Carattere 7,5 pt (intestazione delle colonne 7 pt), colonne 16·14·20·20·19 mm.
  - ⚠️ **Nessun numero cambia**: righe, distribuzione sui giorni (`distPassi`), scarto delle ORE CONTRATTUALI sull'ultima
    riga delle ordinarie e totali sono quelli della ver187 (misurato sui 5 casi inventati di `ver183.cjs`: CINQUE 86,840 ·
    INGIUST 75,160 + 3,000 · MALATTIA 57,167 / 41,333 / 25,333 · QUINDICI 65,130 · SOTTO 73,820). Intestazioni delle
    colonne, messaggi di pagina vuota e nome del file **invariati**. Il Report PDF A4 storico **non è toccato**.
  - ⚠️ Prove: `ver183.cjs` legge una persona per pagina e la sua riga «ORE MESE» (ora tolta): le sue attese vanno
    **aggiornate** prima della consegna. Anteprima PNG mostrata a Christian.
- 📨 **ver187 (19/11/2026, su `main` dal 20/11/2026; «Nu\*» di Christian): FOGLI ORE SA CHI È DIPENDENTE, E IL TABELLONE
  MOSTRA LA CHIUSURA DEL MESE E LA RISPOSTA SUL COMPLETAMENTO.** Lavoro gemello di **Fogli ore rev 19** (altra persona): dal 1°
  del mese dopo ogni operatore chiude il mese, e ai DIPENDENTI viene chiesto «Se non avessi raggiunto con le ore dichiarate
  lavorate in questo mese il dovuto contrattuale, vuoi che ti siano assegnati ferie/permessi a completamento o lasci così?».
  Nomi dei campi **fissi, concordati con Fogli ore**: `dip`, `meseChiuso`, `meseChiusoAt`, `completamento` ("si"/"no").
  - 📤 **1 — `dip:true` in `residui/<uid>` (scelta B1 di Christian).** In `pubblicaResidui`, per ogni dipendente
    **AGGANCIATO** (`dp.foUid`, ver158, con l'account presente fra gli operatori di Fogli ore):
    | caso | prima (ver186) | ver187 |
    |---|---|---|
    | massimale in vigore nel mese | residuo scritto | residuo scritto **+ `dip:true`** |
    | **nessun** massimale in scheda | documento **cancellato** (ver149) | documento **riscritto** con soli `{dip:true, aggiornato}` (senza tetto: in Fogli ore il riquadro 🎯 resta nascosto, esce solo se tetto > 0) |
    | massimale che non vale per questo mese (parte più avanti) | non toccato | si **aggiunge** `dip:true` (merge), i numeri restano |
    - 🔑 **Scelta prudente sui CESSATI (di Claude, dichiarata)**: `dip:true` **solo se il rapporto non è finito PRIMA del
      mese guardato** (`effEndInt` vuota o ≥ 1° del mese). Chi ha finito prima: residuo scritto come prima ma con `dip`
      **tolto** (`FieldValue.delete()`); senza massimale il documento **si cancella come prima**; con un massimale fuori
      periodo e un `dip` vecchio, si toglie solo `dip`. ⚠️ Guardando un mese vecchio, chi ha finito dopo quel mese riceve
      ancora `dip:true` finché non si ripubblica da un mese recente.
    - ⚠️ **Chi NON è agganciato si comporta esattamente come prima** (abbinamento per nome, omonimi saltati, cancellazione
      senza massimale, nessun `dip`). ⚠️ I documenti degli agganciati non contano più fra i «residui che non corrispondono a
      nessun dipendente di oggi» (prima un agganciato con un massimale che parte più avanti finiva lì per sbaglio).
    - ⚠️ **Diciture nuove, scritte da Claude**: nella conferma «Ai N dipendenti agganciati a un account di Fogli ore viene
      anche segnalato che sono DIPENDENTI (chiudendo il mese in Fogli ore riceveranno la domanda su ferie/permessi a
      completamento): …» e «NON viene segnalato (rapporto finito prima di ‹mese anno›): …»; «‹nome› (resta solo il segno di
      dipendente)» nell'elenco di chi perde il residuo; «Nessun residuo da pubblicare. Vuoi aggiornare lo stesso Fogli ore?»
      quando c'è **solo** da segnare (se c'è solo da togliere resta la frase di prima, verificato); nell'esito
      «Segnalati a Fogli ore come dipendenti: N.» e «Nessun residuo da pubblicare.».
    - ⚠️ **Regole Firestore NON toccate**: lasciano all'admin scrivere `residui` senza vincoli di campi.
  - 📨 **2 — la pastiglia nel Tabellone, nella testata della scheda accanto al nome** (solo lettura). `foLeggiMese` tiene ora
    anche i documenti interi e **`foChiusuraMese(tsList)`** (con `foTempoMs`) dà `{chiuso, completamento, at}`: chiuso solo se
    **OGNI foglio del mese con dati** è chiuso (`meseChiuso:true`, oppure `workerConfirmed` con `completamento`: la stessa
    regola di Fogli ore rev 19); se i servizi discordano **«si» vince**. ⚠️ Prima stesura: «almeno un servizio» — la prova
    integrata `ic-01-b10-chiusura` (B10-18) ha mostrato che, riaprendo l'admin un solo servizio, Fogli ore ripresentava la
    domanda mentre qui restava la risposta vecchia: corretto prima della consegna, ora **26/0**. Passa da `foConfronta`
    (`chiusura`, `haDatiFo`), quindi usa **prima l'account agganciato (`__perUid`) poi il nome**, e con gli omonimi è
    **sospesa** come il confronto. Quattro casi (classe `.chiu-pill`, fuori dalla griglia, ≥12,5px):
    **«📨 Chiede ferie/permessi a completamento»** (ambra `#fbbf24`, bordo `#b45309`, 14px) · **«Lascia così»** (sobria) ·
    **«Mese chiuso in Fogli ore»** (chiuso senza risposta: caso in più, dichiarato) · **«Mese non ancora chiuso in Fogli
    ore»** (grigia, 12,5px, solo se in Fogli ore ci sono ore o assenze di quel mese). Il suggerimento dice la data di
    chiusura. ⚠️ **Diciture nuove, scritte da Claude.** ⚠️ **Nessun calcolo cambia e in Fogli ore non si scrive niente.**
  - **Provato** (`collaudo/ver187.cjs`, banco comune 8344 con la finta Firebase, **32/0**): le quattro pastiglie e nessuna
    per un documento vuoto; i sette casi di `residui` (agganciato con/senza/fuori massimale, cessati, non agganciati, un
    residuo estraneo non toccato); Fogli ore rev 18 (`buildResiduoAnnuoPanel`) mostra 🎯 ad ALFA e non a BETA (solo `dip`);
    **zero scritture** in `users`/`timesheets` (spia); ripubblicazione idempotente; costo orario gen→ott, Risultato, box e TOT
    **identici alla ver186** (8 schede su 8); 390 e 1280px senza scorrimento laterale; zero errori di pagina; confronto
    con la ver186 congelata (nessuna pastiglia, BETA cancellato, nessun `dip`). Batteria: `ver186` 20/0 · `ver185` 30/0 ·
    `a02` 49/1 (A02.35, identico alla ver186) · `a07` 64/0; interconnessioni (repo USOINT, non toccate): `ic-01-b2-residui`
    14/1 e `b1` 9/5, `b8` B8-04 KO — **identici sulla ver186** (B2-08 promemoria; B1 attese a 2 decimali invecchiate dalla
    ver185). ⚠️ **Non verificato con Firebase vero** né con la rev 19 vera di Fogli ore (i campi sono seminati a mano).
- ✏️ **ver186 (19/11/2026, approvata da Christian e portata su `main` il 19/11/2026: «main per le tre app»): ENTRANDO IN UNA CELLA DELLE ORE IL CONTENUTO SI SELEZIONA TUTTO**
  (Christian: «consenti, quando entro in una cella per compilare le ore, che la precedente scritta si selezioni tutta e io
  ci scriva sopra»). Sopra la ver185, che resta da approvare.
  - **Celle del Tabellone** (`CellInput`): entrando (clic, tocco o Tab) tutto il contenuto è selezionato e il primo tasto
    lo sostituisce. Tre funzioni nuove accanto a `CellInput`: `selTuttoFocus` (seleziona all'ingresso), `selTuttoMouseDown`
    / `selTuttoMouseUp` (solo il PRIMO rilascio del mouse dopo l'ingresso non può togliere la selezione: un secondo clic
    dentro la cella posiziona il cursore come sempre). In `CellInput` la selezione si rifà **dopo il ridisegno** con un
    `React.useLayoutEffect` sul focus (ref `elRef`, bandierina `daSel`), perché entrando il valore mostrato cambia (da
    «6,500» al dato grezzo «6,5») e il browser rimetterebbe il cursore in fondo.
    ⚠️ **Non con un `setTimeout`**: provato, i tasti già in coda arrivano prima del timer e la prima cifra battuta veniva
    selezionata e sostituita dalla seconda («4,75» diventava «,75»: lo hanno trovato `ver185.cjs` R11 e `a02` A02.10).
  - **Le guardie della cella NON sono cambiate**: `iniz` (entrare e uscire senza toccare non cambia niente e il 💾 resta
    spento), il filtro dei caratteri, la regola dei minuti, il tetto delle 13 ore, i codici. Il tasto battuto sulla
    selezione passa dal filtro come valore nuovo intero: «4» → 4; «F» → inizio di FERIE; «x» rifiutato e la cella resta com'era.
  - **Stesso comportamento** (stessi tre gestori, nessun'altra modifica) su **«Ore dichiarate (uso interno)»** e sulla
    casella **«Ore di permesso»** della finestra del permesso orario: sono caselle di ore che si riaprono già piene.
    **Non toccata** la casella del valore di **«Compila veloce»**: si apre sempre vuota, non c'è una scritta precedente.
    **Non toccate** caselle di testo libero (note, anagrafica) né il Costo orario.
  - ⚠️ **Nessuna dicitura, nessun calcolo, nessun dato cambiato.** ⚠️ Sul telefono il tocco seleziona il contenuto
    (provato con l'emulazione del tocco a 390px); come appare la selezione e la tastiera dipende dal telefono: **non
    verificato su un telefono vero**.
  - **Provato**: `collaudo/ver186.cjs` **20/0** (confronto con la ver185 congelata, dove il clic metteva il cursore in fondo);
    `ver185.cjs` **30/0** · `a02-tabellone` **49/1** · `a07-grafica-nonregr` **64/0** (il fallito di `a02`, A02.35 «permesso
    di 20 h», è identico sulla ver185: tetto delle 13 ore non applicato al permesso, già dichiarato nella ver184).
- 🔢 **ver185 (19/11/2026, approvata da Christian e portata su `main` il 19/11/2026: «main per le tre app»): LE ORE SEMPRE A TRE DECIMALI, E DUE DICITURE NUOVE**
  (Christian, dopo le anteprime della ver184: «Main, ma dammi **tre decimali sempre**, riducendo eventualmente al **90%
  la larghezza del font nelle celle**»; sulle 12 celle fuori griglia: «**lascia 3 decimali**»).
  - 🏷️ **DUE DICITURE SCELTE DA CHRISTIAN IL 19/11/2026**, valide in tutta l'app: «ORE CORRETTE DA DARE» →
    **«ORE DA FAR RISULTARE NEL TOTALE PER AVERE LE ORE CONTRATTUALI»** (frase intera sua) e «ORE MESE» →
    **«ORE CONTRATTUALI»**. Cambiano solo le scritte (pillole del Tabellone, suggerimento, box «Da inserire a
    cedolino», TS, Tetto annuo e i report rimasti nel file); i nomi interni (`oreRetribuibili`, `monteFissoMese`…) no.
    Punti sostituiti: «ore corrette da dare» **4** (pillola e suo suggerimento, due frasi del report ord/extra, che
    dalla ver183 non ha più pulsante); «ORE MESE / ore mese» **10** (pillola, due righe del box, due frasi del TS,
    la frase del Tetto annuo, e nei report non più richiamati — LUL e «conto per le paghe» — tre scritte più la regola
    che colora la riga). Non esistevano in Excel. ⚠️ La frase lunga va a capo sul telefono (accettato): pillola a
    12,5px, misurata dentro lo schermo a 390 e 1280px.
  - 🔢 **Tre decimali per ogni QUANTITÀ DI ORE** a video: funzione nuova **`fmtH`** (= `fmt3`) accanto a `fmt3`,
    messa in ~100 punti al posto di `fmt2` / `hoursDisp`: celle del Tabellone (a cella chiusa, lette con `parseHour`,
    quindi «3,17» si mostra **3,167**), TOT e TOT teorico, pillole (ORE SETT, ORE CONTRATTUALI, ore da far risultare),
    permessi, conguaglio, massimali, box, Riepiloghi, Query, Costo orario (le ore), confronto con Fogli ore, il **TS**
    (anche la legenda: «,167 = 10 · ,250 = 15 …»). **Restano a due** euro, percentuali, giorni, mesi, settimane.
    ⚠️ **Non toccati**: il **Report PDF A4 storico** (ore,minuti e totale in centesimi, come chiesto), i report non
    più richiamati dalla ver183, le **lettere .docx** (`hoursDisp` resta lì) e gli **export Excel** (scrivono i
    numeri grezzi senza formato: dare il formato a tre decimali vuol dire toccare ogni foglio — lasciato stare).
  - 📐 **90% dentro la griglia del mese** (autorizzato): ore nelle caselle 20 → **18px**, TOT 19 → **17,1px**, il
    «teor.» sotto il TOT 12,5 → **11,25px**. Senza, «12,833» usciva dai 66px della casella. **Misurato**: tabella del
    mese **2254px** contro i 2275-2298 della ver184 (non si allarga), nessuna ora tagliata, niente scorrimento laterale
    a 390 e 1280px. ⚠️ Fuori dalla griglia nessuna scritta scende sotto i 12,5px.
  - ⏱ **Regola dei minuti a tre cifre**: ammessi anche ,000 ,167 ,250 ,333 ,500 ,667 ,750 ,833 (a due e a una cifra
    come prima). `ORE_SESTI` e `parseHour` leggono ,167 ,333 ,667 ,833 come sesti esatti; mentre si scrive vale ogni
    **pezzo iniziale** di un decimale ammesso (`DEC_PEZZI`, al posto della «seconda cifra obbligata» della ver184:
    quindi «3,16» entra mentre si scrive e all'uscita si rifiuta). Avviso aggiornato (dicitura di Claude, autorizzata).
    Sui dati veri **nessuna cella** ha già tre decimali ammessi: nessuna lettura cambia.
  - 🟨 **Le 12 celle fuori griglia restano** come sono, contate come sono e segnalate: si mostrano 7,660 · 1,667.
  - 🧾 **Numeri identici alla ver184** (misurato, dati veri di ottobre 2026 e dati inventati): costo orario dei 16,
    TOT e Risultato del mese di tutte le schede-mese, `cedOre`, Tetto, totali del TS (11 pagine per 11 mensilizzati,
    una per persona). Per mostrare i millesimi giusti sono passati da 2 a 3 decimali **solo** gli arrotondamenti di
    VISUALIZZAZIONE del box (`cedolinoBox`) e dei totali del TS (7,67 → 7,667, che è il valore vero del TS).
  - ⚠️ **Limiti dichiarati**: (a) il **TOT** è tenuto al centesimo dal motore (`totOfRec`), quindi con celle in sesti si
    legge 75,990 e non 75,993; (b) le **ORE CONTRATTUALI** del TS e del box sono quelle a cedolino tenute al centesimo
    dalla ver184 (65,130), mentre la pillola mostra il valore del contratto (65,132). Cambiarli vorrebbe dire cambiare
    numeri: **da decidere con Christian**.
  - **Provato**: `collaudo/ver185.cjs` **30/0** (confronto diretto con la ver184 congelata); batteria nella tabella di
    `collaudo/LEGGIMI.md`.
- ⏱ **ver184 (19/11/2026, approvata da Christian e portata su `main` il 19/11/2026: «main per le tre app»): LA REGOLA DEI MINUTI, IL «TS» CON GLI STESSI NUMERI
  OVUNQUE, E CINQUE CORREZIONI DEL COLLAUDO** (Nu\* di Christian del 19/11/2026).
  - ⏱ **La regola (sua)**: le ore si scrivono e si mostrano solo coi decimali di 0, 10, 15, 20, 30, 40, 45, 50 minuti:
    **,00 ,17 ,25 ,33 ,50 ,67 ,75 ,83** (o ,0 / ,5). «sì a 3,75, no a 3,86». «Ovunque» = celle, Compila veloce, permesso
    orario, report per le paghe. Funzioni nuove accanto a `cellaValoreFinale`: `ORE_SESTI`, `DEC_AMMESSI`, `minutiAmmessi`
    (testo completo), `minutiAmmessiPezzo` (mentre si scrive: prima cifra dopo la virgola ∈ {0,1,2,3,5,6,7,8}, la seconda
    obbligata 0→0 1→7 2→5 3→3 5→0 6→7 7→5 8→3), `alPasso` (valore ammesso più vicino; a parità si va su, al decimo di
    minuto), `alPassoOk`, `distPassi` (distribuzione in dodicesimi d'ora con programmazione dinamica: ogni riga ammessa,
    somma esatta), `isCellaFuoriPasso`, `celleFuoriPassoMese`, `AVVISO_MINUTI`.
    - **Lettura**: `parseHour` legge ,17 ,33 ,67 ,83 come **sesti esatti** (31 × 0,17 = 5,1667, non 5,27). Nessun altro
      valore cambia lettura. **Misurato sui dati veri**: 4 celle così (2,83 · 7,83 · 1,33 · 2,33, tutte prima di ottobre
      2026): **zero** differenze su TOT, Risultato del mese e costo orario dei 16 (il TOT si arrotonda al centesimo).
    - **Celle**: il carattere che non può diventare un valore ammesso non entra; all'uscita «3,5» → 3,50, «3,3»/«3,86»
      si rifiutano con l'avviso dei decimali ammessi. Tetto 13 ore e niente negativi restano. ⚠️ Una cella **già nei
      dati** fuori griglia **non** si cancella entrandoci (guardia `iniz` della ver102), si conta **com'è** e si segnala:
      bordo ambra tratteggiato (`.cell-in.fuoripasso`, distinto dal rosso delle «ignote») e riquadro `.fuoripasso-box`
      che elenca i giorni. **Nei dati veri sono 12**: le 11 note (7,66 ×5 · 3,66 ×2 · 5,16 · 6,66 · 7,16 · 3,16) più la
      cella a 4 decimali 1,6666 (già nota dalla ver171).
    - **Compila veloce**: stessa regola (`valFuoriPasso`, pulsante spento col motivo). **Permesso orario**: casella di
      testo con la virgola (era `type="number"`: «1,5» diventava 15 h), letta con `parseHour`, regola dei minuti;
      1 h 10 si salva come 1,1666… esatto. Tetto delle 13 ore sul permesso **non** aggiunto (non richiesto).
  - 🧾 **Il TS e gli stessi numeri ovunque** («sì, ovunque gli stessi numeri del TS»): funzione unica **`tsDaRiga`**
    (prende la riga vera di `oreSuppPeriodo`) e **`tsMese(state,dp,y,m)`**. Per i mesi a cedolino mensilizzato
    (`meseCedolinoTetto`) porta al passo, **voce per voce**, le ore della persona: assenze per codice, festività godute,
    permessi per tipo, trattenute, supplementari, ore sotto l'orario, non godute, erosive. Le **ORE MESE** (contratto)
    **non** si arrotondano («Restano 65,13»): ordinarie a cedolino = ORE MESE − assenze − trattenute al passo.
    - La usano **il TS** (`esportaPDFPaghe`, ricostruito: ogni voce si distribuisce sui suoi giorni con `distPassi`, le
      ordinarie si distribuiscono **al passo** e lo **scarto delle ORE MESE va sull'ultima riga delle ordinarie**, segnata
      «†» con la nota), **il box** (`cedolinoBox` ora legge `tsMese`), **`cedOrePubblica`**, il **Costo orario**
      (`oreSuppPeriodo` sostituisce supplementari, trattenute e ordinarie dei mesi a cedolino coi numeri del TS e tiene
      i vecchi in `riga.vero`; `oreCedolinoPeriodo` li somma) e il **massimale** (`consumoCedolinoMese` = ced + erosive
      del TS).
    - ⚠️ Il **«Risultato del mese» del Tabellone resta il VERO a 3 decimali** (`bancaMeseA` non passa di qui). I mesi
      non a cedolino mensilizzato **non cambiano di un millesimo** (provato contro la ver183).
    - ⚠️ **Limite dichiarato**: ogni **voce** è al passo; la somma di voci miste (sesti + quarti, es. MAL 3,17 + permesso
      1,25) può non esserlo, e la colonna «Assenze retribuite» del TS ne porta la somma.
    - ⚠️ Nel box la riga «ORE SUPPLEMENTARI (Risultato del mese)» mostra ora il numero **al passo** del TS: può differire
      di qualche minuto dal Risultato vero del Tabellone. Dicitura (ver175, di Claude) **non** cambiata.
  - 🔧 **Le cinque correzioni del collaudo**: (1) monte ore temporaneo e «Nuovo monte ore/sett» della trasformazione:
    il segno meno non entra (e un negativo si rifiuta); (2) valori comuni del Costo orario: una casella **svuotata**
    restava piena del predefinito e riscrivendo «26,90» diventava «26,9027» — ora resta vuota col predefinito come
    segnaposto (`cMostraC`, `campoNum` accetta `{v, ph}`; nessun conto cambia); (3) «Compila veloce» → «Solo questi
    giorni» salta anche lì domeniche e festivi e dice quanti; (4) import: `DIP_SCHEMA = 4`, schema mancante → avviso e
    conferma, non numerico o più alto → rifiuto senza toccare niente, controllato **prima** di tutto; (5) **accesso
    condiviso con Fogli ore**: se un'altra scheda fa uscire (es. «Esci» in Fogli ore) con modifiche non salvate, queste
    restano **in memoria** (`pendenteRef`), la schermata di accesso lo dice e offre «⬇ Backup delle modifiche», e
    rientrando con lo **stesso account** tornano a video col 💾 acceso (niente si scrive da solo nel cloud). L'«Esci»
    premuto in Dipendenti non fa scattare l'avviso (`uscitaVolutaRef`).
  - ⚠️ **Diciture nuove, scritte da Claude**: gli avvisi dei minuti, il riquadro dei minuti fuori griglia, «saltati N
    giorni rossi», la frase d'aiuto di «Solo questi giorni» (adattata: diceva che i festivi non contano), l'avviso del
    permesso, «Il monte ore non può essere negativo.», i messaggi dello schema dell'import, l'avviso di disconnessione,
    «⬇ Backup delle modifiche», e nel TS la legenda dei minuti, le ore per voce e la nota «†».
  - **Provato**: `collaudo/ver184.cjs` **65/0** (banco 8300 + banco comune 8344 con finta Firebase per il punto 5);
    `ver183.cjs` **27/0** e `ver182.cjs` **44/0** con **attese invecchiate aggiornate** (versione scritta a mano nei nomi
    dei file; i quattro report tolti dalla ver183 si generano chiamando la funzione); batteria `a01`…`a08` senza
    falliti nuovi (attese aggiornate in `a02`: casella del permesso di testo e «Solo questi giorni» con zero giorni).
    **Dati veri di ottobre** (scratchpad): TS con **0 celle fuori griglia** su 290 (la ver183 ne aveva 195 su 268),
    totali delle 11 pagine identici alla ver183, costo orario dei 16 **identico**, `cedOre` identico, Tetto «Già usate»
    al più ±0,008 (ORE MESE ora a 2 decimali).
- 🧾 **ver183 (19/11/2026): UN SOLO REPORT PER LE PAGHE, «🖨️ Report PDF A4 per le paghe», CON LE ORE DA RIPORTARE A
  CEDOLINO** (Christian: «dobbiamo creare un report ore pdf che li obblighi a fare come vogliamo … per ogni mese un report
  per persona con colonna ordinaria, colonna straordinaria e colonna assenza giustificata e colonna assenza asp0h o ass
  ing», poi «Lascerei solo il primo … quello puro ore. Poi farei il secondo», sulle ore sotto l'orario «Nel tabellone voglio
  il vero. Per l'ufficio paghe quello che deve risultare a cedolino mensilizzato», supplementari «nei giorni con più ore»,
  il «conto per le paghe» «toglilo e basta», e infine «Main e Nu*»).
  - 🔘 **Restano DUE pulsanti**: «🖨️ Report PDF A4» (le ore vere, invariato) e il nuovo. **Tolti** i pulsanti
    «mensilizz.», «paghe e LUL», «ord/extra» e «conto per le paghe»: le loro funzioni (`esportaPDFMens`,
    `esportaPDFOrdExtra`, `esportaPDFConto`, `esportaPDF(…,{lul:true})`) **restano nel file, non più richiamate**.
  - 📄 **`esportaPDFPaghe(state,pairs)`** + `distCentesimi(pesi,totale)` (resti più grandi): un foglio A4 per ogni
    mensilizzato (`meseCedolinoTetto`) con dati nel mese, righe = giorni, colonne **Ordinarie · Supplementari · Assenze
    retribuite (codice e ore) · Non retribuite (ASS.ING / ASP 0h)**. 🔑 **Non sono le ore lavorate** (quelle restano nel
    Tabellone e nel Report PDF A4): sono le ore **del cedolino mensilizzato** distribuite sui giorni, e i **totali sono
    esattamente** `ordCed`, `supp`, `ass+fest`, `tratt` di `oreSuppPeriodo` (gli stessi del box, del Costo orario e di
    `cedOre` per USOINT). Riquadro «DA INSERIRE A CEDOLINO»: ORE MESE = ordinarie + assenze retribuite + da trattenere,
    supplementari, da trattenere, festività non godute a parte, voci delle assenze.
  - ⚙️ **Come si distribuisce**: supplementari sui giorni andati più oltre la quota; ordinarie = le ore vere meno le
    supplementari, poi la differenza col cedolino: se il cedolino paga **di più** (mese corto, ore sotto l'orario non
    trattenute) va sui giorni dell'orario rimasti vuoti (poi sugli AN), fino a una quota ciascuno; se paga **di meno**
    (mese lungo) si toglie in proporzione dai giorni lavorati. Assenze a quota del giorno, trattenute sui giorni ASS.ING/ASP.
  - ⚠️ **Diciture nuove, scritte da Claude** (pulsante, titolo, intestazioni, riquadro), approvate col «Nu*».
  - **Provato**: `collaudo/ver183.cjs` **27/0** (jsPDF veri: due soli pulsanti, nome del file, un foglio per mensilizzato,
    TOTALE = voci del cedolino per 5 casi, ORE MESE = somma, ordinarie + supplementari = `cedOre`, MAL a quota, ASS.ING fra
    le non retribuite, settembre senza fogli, Report PDF A4 ancora generato, zero errori); **dati veri di ottobre** (backup
    del 19/11, nel Drive): 11 mensilizzati, 11 pagine, **totali coerenti 11 su 11**, ordinaria giornaliera massima 6,69 h.
    ⚠️ `ver182.cjs` ora fallisce sui quattro report tolti: è voluto (attese invecchiate), non una regressione.
- 🧮 **ver182 (19/11/2026): QUOTA DEL GIORNO = ORE SETTIMANALI ÷ GIORNI A SETTIMANA, TRATTENUTE SOLO
  ASS.ING / ASP 0h, E IL «🖨️ Report PDF A4 conto per le paghe»** (Christian: «1, ok», «2a», «3, ok», «Nu\*
  legenda si» e, dopo aver visto le trattenute nei cedolini, «Io sceglierei 2a, ma le paghe applicheranno il
  principio per cui il calendario non conta. Staremo a vedere»).
  - 🔑 **`quotaGiorno(dp,y,m)` = `oreSettAt ÷ ggSettPersona(dp)`** (era `monteFissoMese/26`). `ggSettPersona`
    legge come il Costo orario: ANAGRAFICA «Giorni settimanali (per il costo orario)» → `dp.costo.ggSett` →
    valore comune (`GG_SETT_COMUNE`, aggiornato da **`ggComuneAggiorna(state)`** a ogni disegno di `App` e in
    testa a ogni export, a `datiCosto` e a `cedOrePubblica`) → 6; massimo 6. **`ggSettDi`** dà lo stesso numero.
    Vale per il valore di ogni giorno di assenza, per le **ore corrette da dare** (`oreRetribuibili` = quota ×
    giorni lavorativi in forza: 19 h → **85,50** a ottobre) e per le festività non godute. **ORE MESE** (82,50,
    lo stipendio fisso) **non cambia**. Confermato dai cedolini veri di ottobre: 8 MAL a 19 h = **25,33 h**
    (Retribuzione 57,16672), 1 giorno di ferie a 18 h = **3,00 h**. Esempio: 2 gg di ferie a 38 h = 12,67 (era 12,69).
  - 📅 `giorniRetribuibiliInForza`: con 6 giorni (tutti, nei dati veri) **da lunedì a sabato come prima**; con 5
    da lunedì a venerdì, così «quota × giorni» resta l'orario del mese (scelta di Claude, dichiarata).
  - ✂️ **Trattenute**: nei mesi a busta **mensilizzata** (`meseCedolinoTetto`) delle ore che mancano all'orario
    si trattengono **solo** quelle di **ASS.ING / ASP 0h** (`tratt = min(mancano, ore non retribuite)`); il resto
    è **`sotto`** («ore sotto l'orario, non trattenute») e lo stipendio fisso resta intero. Seguono da sé il box
    «Da inserire a cedolino», il report paghe e LUL, il Costo orario (`TR`), `cedOre` per USOINT e il massimale.
    ⚠️ **Prima di ottobre 2026 / non mensilizzati** resta la regola della ver176 (tutte le ore mancanti
    trattenute), perché allora la busta pagava le ore fatte. `AN` resta: conta nei giorni, non copre, mai trattenuto.
    🔴 **Da sapere**: nei cedolini di ottobre 2026 l'ufficio paghe ha fatto **il contrario**: ha trattenuto ogni
    ora sotto le ORE MESE fisse (voce **000050 «tratt. ore/gg. non lavorati»**: due persone a 15 h/sett. con 63 h
    su 65,13 → −2,13 h; una a 17 h → −1,32; una −0,13; una −0,16) e paga supplementari solo oltre le ORE MESE,
    senza guardare il calendario. Christian ha scelto lo stesso la 2a: l'app e il report dicono che cosa
    **dovrebbe** succedere; se le paghe continuano col loro principio, i numeri di cedolino e dell'app
    **non coincideranno** nei mesi con ore sotto l'orario. ⚠️ Un'anteprima precedente diceva per errore che a
    quelle persone non era stato trattenuto niente: era una lettura sbagliata dei cedolini (corretta in chat).
  - 🖨️ **`esportaPDFConto(state,pairs)`**, pulsante **«🖨️ Report PDF A4 conto per le paghe»**: una riga per
    mensilizzato (Ore settim. · Stipendio fisso · Ore previste · - Assenze pagate · = Ore da lavorare · Ore
    lavorate · SUPPLEMENTARI · Ore sotto l'orario (non trattenute) · Da trattenere (ASS.ING / ASP 0h) ·
    Festività non godute · Assenze), TOTALE e la legenda **«Come si legge»** approvata. ⚠️ Nel PDF il segno «−»
    non esiste nei caratteri standard di jsPDF (esce «"»): si scrive «-».
  - 👁️ A video: nel riquadro del Risultato la **base mostrata** è ora le ore previste (prima diceva il monte
    mentre il conto usava le ore corrette da dare) e, se il mese è in meno, una pastiglia «da trattenere ·
    sotto l'orario, non trattenute». Adattate (frasi scritte da Claude) quelle che sarebbero diventate false: la
    nota «Base = …», «le ore in meno si tolgono», la riga «Ordinarie a cedolino = …» del Costo orario e la quota
    nel report ord/extra. Box/LUL: riga nuova «ORE SOTTO L'ORARIO, non trattenute» e nota della trattenuta.
  - 🔢 **Sui dati veri (backup 04/11, misurato il 15/11)**: il Risultato del mese cambia di **al massimo 0,33 h**;
    Costo orario gen→ott 2026 **149.084,79 → 149.350,80 €** (11 schede su 16, €/h da −0,01 a −0,07), gen→dic 2025
    **134.731,81 → 134.902,61 €**; `cedOre` di ottobre 60,49 → **65,13** e 99,33 → **99,50**.
    ⚠️ **I residui pubblicati vanno rifatti con 📤.**
  - **Provato** (`ver182.cjs` **44/0**, jsPDF 2.5.1 e autotable 3.8.2 veri, `pdftotext`; confronto con la ver181
    congelata che dava 85,67 e +41,215; tutti e cinque i report si generano; 390 e 1280px senza scorrimento
    laterale e senza scritte sotto i 12,5px nel box e nel riquadro; Costo orario senza NaN ed errori).
    ⚠️ **Batteria storica NON rieseguita sulla versione salvata**: il 15/11 era girata (23 script su 38 a zero
    falliti; gli altri avevano attese invecchiate dalla nuova quota, in corso di riallineamento), ma il
    contenitore è stato poi ricreato e banchi, script e backup di prova sono andati persi. Da ricostruire.
- 🔺 **AGGIORNATO ver166 (15/11/2026): la soglia NON è più il monte fisso, ma le «ORE CORRETTE
  DA DARE» = `monte/26 × giorni non domenicali in forza` (`oreRetribuibili`).** Vedi la scheda
  🟨 in cima. La formula qui sotto resta vera **salvo l'ultimo termine**: ora
  `delta del mese = eff − oreRetribuibili(dp,y,m,rec)` (non `− monte`). Gli esempi 12,69 e 19,6666
  valgono **solo nei mesi da 26 giorni non domenicali**; negli altri lo straordinario scala coi
  giorni. Il resto della regola (cosa entra in `eff`) è invariato.
- **Straordinario / "Ore in più / in meno"** — **regola definitiva, confermata con un numero da
  Christian il 31/10/2026 e ampliata il 06/11/2026** (⚠️ soglia aggiornata in ver166, vedi sopra):
  `delta del mese = ore rese + ore di assenza
  retribuita + ore di PERMESSO retribuito (ver93) + ore delle FESTIVITÀ GODUTE (ver121) − monte
  del mese`. Le assenze retribuite **contano come ore lavorate** e concorrono a raggiungere il monte
  ore contrattuale; lo straordinario si paga su quanto eccede il contrattualizzato e le ore non
  dovute si trattengono, **tutto dentro lo stesso mese**: Spazio Ireos **non usa la Banca ore**.
  Esempio deciso da Christian: contratto 165 h, lavora 165 h e ha 2 giorni di ferie (12,69 h) →
  **+12,69 di straordinario**. Secondo esempio, del 06/11/2026: contratto 165 h, **172 rese** e
  **2 festività godute** → le ore da fare erano **152,333** e lo straordinario è **19,6666**.
  ⚠️ Le due quote giornaliere sono diverse di proposito: le **assenze** valgono `monte/26`
  (6,3462 a 38 h/sett., è il 12,69 del primo esempio), le **festività** `oreSett/ggSett`
  (6,3333, è il 152,333 del secondo). ⚠️ Le festività **non godute** (domeniche e 4 novembre)
  **non entrano**: «sono un'eccezione che non rientra nel calcolo».
  ⚠️ **Storia da non ripetere**: in ver64 questo conto era stato cambiato (le assenze coprivano
  solo le ore mancanti senza fare straordinario) ed è stato **rimesso com'era in ver65**, perché
  la regola era stata fraintesa. Non ricambiarlo senza che Christian lo chieda **con un numero
  davanti**, come in questo esempio.
- **"Ore dichiarate" e Conguaglio ore**: nel report mensile la casella *Ore dichiarate (uso
  interno)* si compila per **tutti** i dipendenti, **mensilizzati compresi** (da ver63,
  31/10/2026: prima era nascosta da `{!dp.mensilizzato ? … : null}`, e il meccanismo del
  conguaglio restava inutilizzabile proprio per loro, che sono quelli pagati "in via teorica"
  quando il lavoratore non consegna le ore in tempo). La differenza fra dichiarato e calcolato
  **si riporta da sola nei mesi successivi**: `saldoPrec()` somma `dichiarate − calcolate` dei
  mesi precedenti e riparte da zero dopo l'ultimo mese con `saldoAzzerato`. Il riquadro
  "Conguaglio ore" era già visibile a tutti: mancava solo il modo di scrivere il dato.
- **Compila veloce — scelta dei giorni** (da ver68, 01/11/2026). In `QuickFillModal` c'è un
  gruppo "Quali giorni del mese" con tre modi (`modo`): **`mese`** (tutto il mese, è il
  comportamento di sempre ed è il predefinito), **`intervallo`** (`dal`/`al`, numeri del giorno)
  e **`elenco`** (`elenco`, numeri separati da virgola o spazio). Nel modo *elenco* valgono
  **solo** i giorni scritti: i giorni della settimana e il salto dei festivi **non filtrano**,
  altrimenti scrivere "7" con la domenica deselezionata non riempirebbe nulla senza spiegazione;
  i numeri fuori dal mese vengono contati e segnalati, non applicati. Il resto della finestra
  (valore, giorni della settimana, salta festivi, sovrascrivi, conferma) è invariato.
- **Date di avvio automatiche** (da ver69, 02/11/2026). Nel modulo dell'anagrafica le caselle
  *Data di avvio proroga* e *Data di avvio trasformazione* erano **scritte, salvate e mai usate**:
  nessuna lettera le leggeva, nessun calcolo le guardava. Ora sono **di sola lettura e si
  calcolano da sole** (tipo `roauto:proroAvvio` / `roauto:trasfAvvio`, chiavi `__proroAvvio` /
  `__trasfAvvio`, funzioni `proroAvvioAuto` = giorno dopo la scadenza precedente, e
  `trasfAvvioAuto` = decorrenza dell'ultima trasformazione registrata). ⚠️ I vecchi valori
  `ana.proroAvvio` / `ana.trasfAvvio` **restano nel database e non vengono cancellati**:
  semplicemente non si leggono più. Nell'**export Excel** le due colonne **restano al loro posto**
  (43ª e 46ª su 50) con il valore automatico: cambia solo l'intestazione, da "(GG/MM/AAAA)" a
  "(AUTOMATICA)". Il contrario — dedurre il riquadro *Trasformaz./proroghe* dai dati della
  lettera — **non si fa**: quel riquadro muove i calcoli di tutti i mesi successivi e deve restare
  una scrittura voluta.
- **Mensilizza tutti dal mese…** (da ver69, 02/11/2026). In ANAGRAFICA, riga "Azioni su tutti":
  apre un pannello con mese + anno e l'elenco delle persone spuntate (si tolgono quelle che non
  devono esserlo), poi `onMensTutti(ids, mese, anno)` scrive `mensilizzato:true` e
  `mensilizzatoDal:"01/MM/AAAA"`. **Chiede conferma** elencando i nomi, **salta** chi è già
  mensilizzato da quella stessa data, avvisa se non è selezionato nessuno o se l'anno non è di 4
  cifre. Come tutto il resto, scrive solo in memoria: **serve 💾 per salvare**.
- **Spaziatura dell'anagrafica (ver69)**: la griglia dei campi ha classe **`.ana-grid`**; gap
  8→6px, margine delle sezioni 12→8px, margine sotto le etichette 4→2px (regola CSS in fondo al
  `<style>`). ⚠️ **L'altezza delle caselle non si tocca** (resta 38px): si stringono solo gli
  spazi, non i bersagli da toccare col dito. Misurato: modulo da 3298px a 3171px, stessi 53
  campi, zero caselle sotto i 32px.
- **I "+ Aggiungi …" aprono le caselle** (da ver70, 02/11/2026). Nei quattro riquadri in fondo
  alla scheda (proroghe, trasformazioni, monte ore temporaneo, massimali annui) le caselle non
  stanno più sempre a vista: si vede **solo il pulsante**, che le apre; poi **✔ Aggiungi** registra
  e **Annulla** richiude svuotando quello che era stato scritto. Stati `apPro`/`apTra`/`apOt`/
  `apTet`, funzioni di chiusura `chiudiPro`/`chiudiTra`/`chiudiOt`/`chiudiTet`.
  ⚠️ Gli `add…` ora **restituiscono `true`/`false`** (prima facevano `return` muto) e, quando non
  registrano, scrivono il motivo in `errPro`/`errTra`/`errOt`/`errTet`: senza quel messaggio il
  clic su ✔ non avrebbe spiegazione. **Le regole di validazione sono rimaste identiche**, è
  cambiato solo cosa succede dopo. Misurato: i riquadri in fondo passano da 976 a 922 px.
  *+ Aggiungi sostituzione* e *+ Aggiungi voce* (vista del mese) **non sono stati toccati**: lì il
  pulsante aggiunge subito una riga vuota, è un meccanismo diverso.
- **Mensilizzazione: normale dal 01/10/2026** (da ver70, decisione di Christian del 02/11/2026).
  Costante **`MENS_DAL_DEFAULT = "01/10/2026"`**. Un **dipendente nuovo** nasce con
  `mensilizzato:true` e `mensilizzatoDal:"01/10/2026"`; il pannello "Mensilizza tutti" e la casella
  *Dal mese/Anno* della scheda partono da quella data invece che dal mese corrente. ⚠️ **Nessun
  dipendente esistente è stato cambiato dal codice**: su quelli si usa il pulsante "Mensilizza
  tutti", che chiede conferma. La spunta resta un dato della persona (scelta **2a**): l'idea di
  considerare mensilizzati tutti per difetto, con una spunta "eccezione" al contrario (2b), è
  stata **scartata**, perché toglierebbe la traccia di chi è mensilizzato e da quando.
- 💶 **COSTO ORARIO** (nuova linguetta, da ver71, 03/11/2026). Ricostruisce il foglio
  *Criteri orari* del file Excel di Christian (*Costo orario dipendenti - 02nov26 - ver8*):
  costo totale del dipendente ÷ ore effettivamente rendicontate. **Verificata sui 5 casi del
  file**: 20,73 · 20,63 (TFR-supplementari NO) · 20,88 · 21,74 · 20,40 €/h, al centesimo.
  Funzioni: `calcCosto(o)` (il motore, specchio delle celle J5…J35/F38/H38 del foglio),
  `datiCosto(state,dp,pairs)` (mette insieme scheda + valori comuni + scostamenti),
  `mesiInPeriodo`, `oreRendPeriodo`, `addizTDAuto`, `oreSettPeriodo`, `indetAFine`,
  componente **`CostoOrario`**. Tabelle `MINIMI_CCNL` (dalla **ver128**: Feb24/Ott24/Ott25, **13
  livelli** A1→F2, scelte **per data**), `SCATTI_CCNL` e `COSTO_COMUNE_DEF`.
  ⚠️ **Dalla ver138 le tabelle si LEGGONO SEMPRE da `ccnlTranche(state)`**, non direttamente da
  `MINIMI_CCNL`: le tre dell'app restano il punto di partenza, ma Christian può aggiungerne altre
  dal pulsante **⚙ AGGIORNA TABELLE CCNL** e finiscono in `state.ccnlTab`. Usare `minimiDi` e
  `scattoDi`, mai gli oggetti nudi.
  - **Dati**: `state.costoComune` (valori uguali per tutti) e `dp.costo` (scostamenti della
    singola persona). **Nessun calcolo preesistente è stato toccato**: il costo orario legge e
    basta (ore dei mesi con lo stesso `totOfRec` dei Riepiloghi, contratto dalla scheda).
  - **Ore rendicontabili**: tre scelte — *dai Riepiloghi* (predefinita: somma delle ore vere del
    periodo, le assenze valgono 0), *a mano*, *teoriche* (formula del foglio).
  - **Regole decise da Christian il 02/11/2026**: addizionale tempo determinato **1,40% al primo
    contratto, +0,5 a ogni proroga, 0 se diventa indeterminato** (calcolata da sé dalle proroghe
    registrate, modificabile a mano); **assistenza sanitaria 132 € fissi, solo indeterminati**,
    non proporzionata ai mesi — ⚠️ nel foglio Excel era legata all'addizionale
    (`F30 = SE(E26=0;100;0)`), qui è legata **al tipo di contratto**: è l'unica differenza voluta
    rispetto all'xlsx; i **mesi** erano contati **INTERI** anche con un giorno solo di contratto
    (scelta «prudenziale» del 02/11) — ⚠️ **cambiato in ver103**: vedi la scheda sotto.
  - **Simulazione (da ver73, 03/11/2026)**: sotto le tre scelte c'è la tabellina del foglio Excel
    (`O5` → `O8`) con **due caselle scrivibili** — *Settimane del periodo* e *Settimane davvero
    lavorabili*. Scritte, prevalgono sul calcolo (`settPeriodoOv`/`settLavOv` in `calcCosto`,
    campi `dp.costo.settPeriodo` e `dp.costo.settLav`); vuote, l'app calcola come prima. Accanto
    a ciascuna si vede sempre il valore calcolato, e un pulsante **«↺ Rimetti i valori
    calcolati»** svuota entrambe. Serve a rispondere a «quanto costa questa persona per 6 mesi
    del 2027 se si lavorano davvero 18 settimane»: si sceglie il periodo, si scrivono i mesi e le
    settimane, e il costo orario si rifà da sé. **Finché non si preme 💾 non si salva nulla.**
  - **Rimborso km: il valore comune è 0** (da ver73, richiesta di Christian). Chi ha davvero il
    rimborso se lo scrive nella propria scheda.
  - ⚠️ **La «% di ore supplementari stimate» vale SOLO per le ore «Teoriche»** (chiarito in ver75,
    domanda di Christian del 03/11/2026: «se mettiamo le ore effettive prese dai TS, perché dare
    una percentuale convenzionale?»). Con le ore **dai Riepiloghi** o **a mano** (`G38>0`) le
    supplementari si ricavano dal dato vero — `E18 = max(0, (G38 − O8 + O11·H2))/H2`, cioè ore
    rese meno ore ordinarie attese (già al netto di ferie, permessi, festività e malattia
    presunta) — e `c.suppPct` **non entra in nessun conto**: `F38`, l'unico altro punto che la
    usa, viene scartato da `H38 = (G38>0)? G38 : F38`. Nessun doppio conteggio.
    In ver75 il campo lo **dice**: `suppAttiva` (in `CostoOrario`) è vero solo se almeno un
    dipendente ha `costo.fonteOre === "teoriche"`; quando è falso l'etichetta diventa grigia
    (`#64748b`) e compare la riga «non in uso: serve solo con le ore «Teoriche»». ⚠️ La casella
    **resta scrivibile e giallina**: è spenta nei conti, non bloccata — serve per impostarla
    prima di una simulazione. `campoNum` ha un **sesto parametro facoltativo `spento`**; le altre
    34 chiamate non lo passano e sono invariate. **Nessun calcolo è stato toccato.**
  - ⚠️ **Numeri all'italiana**: `cNum` capisce sia `1545.21` sia `1.545,21`; `cMostra` fa vedere
    il **grezzo** mentre scrivi (senza, digitando "20," la virgola sparirebbe) e il valore
    calcolato con i separatori italiani. Non sostituirle con `parseFloat` secco.
- 📐 **Costo orario più compatto e più leggibile** (ver76, 03/11/2026, richiesta di Christian:
  «riesci a compattare meglio la scheda costo orario e a ingrandire in pt le scritte?»). Due cose
  insieme, in direzioni opposte: **scritte più grandi** e **spazi più stretti**.
  - **Caratteri** (solo dentro `CostoOrario`): etichette 12→**13px**, aiutini sotto le caselle
    11,5→**12,5px**, tabelle del contratto e del dettaglio 13,5→**14,5px**, testi di spiegazione
    12,5→**13px**, titoli dei blocchi 15→**16px**, nome della persona 18→**19px**, caselle
    14→**15px**. Dentro la scheda **non resta niente sotto i 12,5px**. ⚠️ Restano a 11-12px
    **fuori** dalla scheda: targhetta della revisione, avviso «Modalità LOCALE» e barra «Zoom
    vista» — sono di altre parti dell'app, **non toccate**.
  - **Spazi**: imbottiture dei riquadri 9/11→**7/10px**, margini fra blocchi 8→**6px**, righe
    delle tabelle 2→**1px**, interlinea degli aiutini 1,5→**1,35**, griglia dei campi gap
    6→**5px**. ⚠️ **L'altezza delle caselle e dei pulsanti non è cambiata**: 10 comandi sotto i
    32px prima, 10 dopo.
  - **Due sotto-colonne sugli schermi larghi**: la colonna dei blocchi è diventata un contenitore
    `.co-wrap` con due `.co-sub` (*Il contratto* + *La retribuzione* | *Le ore da dichiarare*);
    il riquadro del risultato ha la classe `.co-det`. ⚠️ **Sotto i 1500px non cambia niente**:
    la regola CSS che le affianca sta in `@media (min-width:1500px)` e le `.co-sub` restano a
    tutta larghezza. Misurato: pagina da 1439 a **1299px** a 1680, da 1315 a **1279px** a 1920;
    a 1280 e 1440 resta com'era ma **con le scritte più grandi**.
  - **Telefono**: `.co-grid` (le due griglie dei campi) sotto i 900px passa a `minmax(150px)` →
    **due caselle per riga** invece di una, pagina da 3756 a **3368px**; e le etichette delle
    tabelle vanno a capo, così la tabellina delle settimane **non esce più di lato** (difetto
    **preesistente**: la ver75 a 390px scorreva in orizzontale).
  - ⚠️ **Nessuna dicitura cambiata, nessun calcolo toccato**: le prove di ver75 danno gli stessi
    numeri (20,65 / 20,46 / 20,73 €/h), zero errori in console.
- 🎯 **GIORNATE EROSIVE e tetto annuo** (ver77, 03/11/2026). Regola stabilita da Christian: un'ora
  di assenza **consuma il massimale solo se quel giorno il servizio era aperto** («se stai a casa
  durante l'anno scolastico io ti pago e le ore incidono; se stai in ferie a Natale no»).
  - **Dove si segna**: il numerino sotto le celle di assenza (`.teor-abs`, già presente, mostrava
    solo la quota del giorno) è diventato **cliccabile**. In chiaro = **erosiva**; barrato e
    grigio (`.no-ero`) = **non erosiva**. Predefinito **erosiva**: nei dati finisce **solo
    l'eccezione**, `dati[mese][dipId].ero[giorno] = false`. Gestore **`onEro(dipId, day, erosiva)`**,
    che cancella la chiave quando si torna a erosiva (niente spazzatura nel documento).
  - **Chi la usa**: solo **`prodottoMese`**, cioè il **Tetto annuo** (`dp.tettiAnnui`, riquadro
    «🎯 Tetto annuo» nella vista del mese), che ora somma `totOfRec + oreEroseMese`.
    ⚠️ **`coverAbsHours` NON è stato toccato**: lo **straordinario** (`bancaMeseA`) continua a
    contare **tutte** le assenze, come da regola del 31/10/2026. Verificato: il riquadro del
    conguaglio non si muove, il tetto cala di 5,010 h per ogni giornata spenta.
    ⚠️ **Aggiornamento ver151 (11/11/2026)**: «tutte» è ora «tutte quelle che COPRONO le ore
    dovute» — fuori **`ASP 0h`** (non retribuita) e **`FESTNG`** (si paga in più), per decisione
    di Christian. Vedi la scheda 🖨️ delle ver151/152/153.
  - **Decisione di Christian (03/11/2026)**: niente secondo tipo di massimale «per servizio».
    Si usa il **Tetto annuo che c'era già**, per anno scolastico; i servizi si mescolano e a lui
    va bene. Cade così la dipendenza da Fogli ore, la collection nuova e i mensilizzati.
  - Funzioni aggiunte sopra il Tetto annuo: `eroOn`, `isAbsCell`, `oreEroseMese` (+ `svcCapsList`,
    `svcCapLabel`, `svcCapMesi`, `svcCapAttivo`, **non ancora usate**: erano per l'ipotesi «per
    servizio», lasciate per il pezzo che il dipendente vedrà dentro Fogli ore).
- 💶 **COSTO ORARIO: SETTE CORREZIONI AI CRITERI** (ver79, 03/11/2026, tutte decise da Christian
  dopo aver visto un caso reale che dava **27,81 €/h** su un mese singolo invece di ~20).
  La causa di quel numero: **le festività erano due numeri fissi annui** (11 godute, 3 non godute)
  tolti **per intero** da qualunque periodo, anche da un mese solo. Su 1 mese restavano 1,76
  settimane lavorabili su 4,35, e quasi tutte le ore diventavano straordinario al +27%.
  1. **INPS 26,40 → 26,90%** (valore comune): i 26,40 non comprendevano lo 0,50%.
  2. **TFR meno lo 0,50%**: `J20 = imponibile II × 0,50%`, `J19 = base/13,5 − J20`. È una quota
     dei contributi dovuti all'INPS, quindi sulla **stessa base dei contributi**. Operazione
     **neutra sul totale**: quello che si aggiunge all'INPS si toglie dal TFR (provato: +6,38 e
     −6,38 sullo stesso caso). La **rivalutazione** si calcola sul TFR già al netto.
     A video due righe (*TFR maturato* lordo e *0,50% già nei contributi*), così le voci
     **continuano a sommare** al Costo totale: verificato, 29.456,05 contro 29.456,04.
  3. **Festività non godute FUORI dall'imponibile TFR**: `H19 = (L15 − J12) + …`.
  4. **Assistenza sanitaria proporzionata**: `(132/12) × mesi`, **solo indeterminati**.
     ⚠️ **Ribalta la decisione del 02/11/2026** («fissa a 132 indipendentemente dai mesi»):
     è stato Christian a cambiarla il 03/11. Su 12 mesi il risultato è identico (132).
  5. **Formazione: 250 € per ogni anno iniziato** (`250 × max(1, ceil(mesi/12))`, scelta **B**).
     Fino a 12 mesi è come la «secca»: 250. A 18 mesi diventa 500. Motivo di Christian: «sono
     250 annui, ma se uno lavora solo un mese lo devo formare lo stesso».
  6. **Festività contate dal calendario del periodo**, con **`contaFestivita(pairs)`**:
     **goduta** = cade in giorno lavorativo (lun-sab); **non goduta** = cade di **domenica**,
     **più il 4 novembre sempre** (`FEST_NON_GOD_FISSE`). I due valori comuni restano a video ma
     **non sono più usati**: etichetta grigia e nota «non in uso: ora si contano dal calendario»,
     con accanto quanti ne conta il periodo scelto. `campoNum` accetta ora come sesto parametro
     anche una **stringa**, che diventa il testo della nota.
     ⚠️ **Il 4 novembre NON sta in `festivitaSet`**: quel giorno si lavora, la cella resta
     compilabile e non è rossa.
     ⚠️ **Dalla ver124 la domenica di Pasqua NON sta più in `festivitaSet`** (vedi la scheda 🐣):
     ci sta solo il **Lunedì dell'Angelo**. Non rimetterla.
  7. **Sant'Ambrogio (7 dicembre) aggiunto a `festivitaSet`**. ⚠️ Da ver77 i giorni rossi **non
     si compilano**: dal 7/12 in poi quella casella è bloccata e le ore già scritte sui 7
     dicembre passati non sono più correggibili. Con Sant'Ambrogio dentro, il 2026 conta
     **11 godute**, cioè esattamente il valore che Christian aveva messo a mano: era quello il
     pezzo mancante.
  - **Numeri verificati in esecuzione** (persona a 15 h/sett., 64 h dichiarate):
    | Periodo | Godute / non godute | Costo orario prima | dopo |
    |---|---|---|---|
    | nov 2026 (1 mese) | 0 / 2 | 27,81 €/h | **23,49 €/h** |
    | anno 2026 (12 mesi) | 11 / 4 | 19,65 €/h | **19,68 €/h** |
    | a.s. 2026/27 | 9 / 6 | — | 19,66 €/h |
    ⚠️ **Le «non godute» di questa tabella sono quelle della ver79**: dalla **ver124** la domenica
    di Pasqua non è più nell'elenco, quindi il 2026 ne conta **3** e non 4 (vedi la scheda 🐣).
    Sull'**anno intero il risultato non si muove** (3 centesimi): le correzioni si vedono sui
    periodi corti, che prima erano sbagliati.
  - ⚠️ **I costi orari calcolati finora su periodi più corti dell'anno erano sovrastimati.**
- 🚗 **RIMBORSO KM: casella usabile e scelta secco/mensile** (ver80, 04/11/2026).
  - **Difetto corretto**: la casella *Rimborso km €/mese* mostrava uno **"0"** (il valore comune),
    così cliccando e scrivendo 50 dentro restava **"050"** — il conto era giusto ma sembrava
    rotto. Causa: `cMostra(raw, auto)` stampa l'`auto` anche quando vale 0. Ora le due caselle
    (comune e di persona) ricevono `c.kmMese || ""`: **vuoto = nessun rimborso**.
  - **Nuova tendina «Rimborso: come si conta»** nella scheda della persona: **al mese**
    (× i mesi del periodo, com'era) oppure **secco** (una volta sola). Campo `dp.costo.kmTipo`
    ("mese" | "secco"), usato in `J34`. Provato: 50 € → **600,00** al mese, **50,00** secco.
  - ⚠️ **Il rimborso non entra in nessun imponibile** (confermato da Christian il 04/11/2026:
    «è esente da imposte e contributi»): non tocca Imponibile I, Imponibile II, TFR, INPS,
    INAIL, FIS, IRAP. Finisce **solo** nel totale `J35`. Vale finché è un rimborso chilometrico
    per trasferte fuori dal Comune entro le tariffe ACI; se diventasse forfettario sarebbe
    imponibile e il calcolo andrebbe rivisto.
  - ⚠️ `kmMesiTolti` esiste nei dati ma **non ha una casella**: è sempre 0.
  - **Etichetta cambiata in «Rimborso km €»** (ver81, 04/11/2026): «€/mese» era falso quando la
    tendina sta su *secco*. ⚠️ Il cambio è stato **chiesto da Christian** («cambia pure la parola
    Rimborso»), non fatto di iniziativa: le diciture restano sue.
- 🎓 **IL LIVELLO SEGUE LE TRASFORMAZIONI** (ver82, 04/11/2026, difetto segnalato da Christian:
  «una dipendente fu assunta a livello D1, poi cambiò, ma nel costo orario lascia D1 come
  riferimento»). `datiCosto` ricavava il livello da **`dp.livello`**, cioè quello di
  **assunzione**: chi veniva promosso restava al livello vecchio, con il **minimo tabellare
  sbagliato**. Ora c'è **`livelloPeriodo(dp, pairs)`**, gemella di `oreSettPeriodo`: prende il
  livello dell'**ultimo mese in cui il contratto è in piedi** dentro il periodo, usando
  `livelloAt` → `valoriAt`, che legge le **trasformazioni** registrate nella scheda.
  Provato con una persona assunta D1 e promossa D2 dal 01/06/2026, periodo gen→dic 2026:
  | | Livello | Minimo | Costo orario |
  |---|---|---|---|
  | ver81 (prima) | D1 | 1.637,57 | 19,65 €/h |
  | **ver82** | **D2** | **1.727,83** | **20,71 €/h** |
  ⚠️ **Approssimazione dichiarata**: se il livello cambia **a metà periodo**, si applica il
  livello finale a **tutto** il periodo — esattamente come già faceva (e fa) `oreSettPeriodo`
  per le ore settimanali. Per un conto esatto si spezza il periodo in due tronconi.
  ⚠️ Se nella scheda del Costo orario il livello è stato **scritto a mano** (`dp.costo.livello`),
  quello continua a prevalere: il calcolo automatico non lo sovrascrive.
- 📈 **L'ADDIZIONALE TEMPO DETERMINATO SEGUE LE DATE DELLE PROROGHE** (ver83, 04/11/2026,
  stessa segnalazione del livello). `addizTDAuto` contava **tutte** le proroghe registrate,
  anche quelle che partivano **dopo** il periodo guardato: chi aveva già due proroghe scritte in
  scheda si vedeva 2,40% anche calcolando un periodo in cui ne era partita una sola.
  - **`prorogheAttiveA(dp, ymdFine)`**: una proroga decorre dal **giorno dopo la scadenza
    precedente**, quindi la catena è `[scadenza originale, proroga 1, proroga 2, …]` e si conta
    la proroga *i* solo se `chain[i-1] < fine del periodo`.
  - **`fineperiodoYmd(pairs)`** = ultimo giorno dell'ultimo mese del periodo.
  - L'**aiutino sotto la casella** mostra ora il numero davvero usato (`d.nProroghe`): prima
    scriveva `prorogheList(dp).length`, cioè mentiva.
  - Provato con scadenza 31/03/2026 e proroghe 30/06 e 31/12:
    | Periodo | ver82 (prima) | **ver83** |
    |---|---|---|
    | gen → dic 2026 | 2,40 % | **2,40 %** (giusto: entrambe partite) |
    | gen → mag 2026 | 2,40 % | **1,90 %** (la seconda parte il 1° luglio) |
  - ⚠️ Come per il livello: si guarda la situazione **alla fine del periodo**, non si fa la media
    pesata dentro il periodo — Christian l'ha **scartata** il 03/11/2026. Se una proroga cade a
    metà e si vuole il conto esatto, si spezza il periodo in due.
  - ⚠️ Una proroga la cui **scadenza precedente non è scritta o è illeggibile** non viene
    contata: il numero scende e si vede nell'aiutino. La casella resta scrivibile a mano.
- 🧩 **IL PERIODO SI TAGLIA DA SOLO IN BLOCCHI** (ver84, 04/11/2026, richiesta di Christian:
  «non puoi tu automaticamente dividere i periodi con trasformazioni in più blocchi se io ti do
  un blocco unico?»). Risolve alla radice le approssimazioni di ver82 e ver83, che applicavano a
  tutto il periodo il valore **di fine periodo**.
  - **`firmaMese(dp,y,m)`** = livello + ore settimanali + tipo + proroghe già partite in quel
    mese; **`blocchiPeriodo(dp,pairs)`** raggruppa i mesi contigui con la stessa firma.
  - Ogni blocco si calcola con i **suoi** parametri (minimo del suo livello, sue ore settimanali,
    suo addizionale, **sue festività** contate sui suoi mesi), poi si **sommano** le voci e
    **costo orario = Σcosti ÷ Σore**. Il `res` restituito è la **somma delle voci**, così il
    dettaglio a video continua a quadrare con il Costo totale.
  - ⚠️ **La formazione è una spesa dell'anno, non del blocco**: si toglie da ogni blocco e si
    rimette **una volta sola** sul periodo intero. Senza questo, due blocchi = 500 € invece di
    250. Paghe e assistenza sanitaria sono mensili, quindi si sommano da sé.
  - **Le ore**: *dai Riepiloghi* → ogni blocco prende i suoi mesi (esatto); *teoriche* → le
    calcola il blocco (esatto); *a mano* → il numero unico si **ripartisce in proporzione alle
    ore ordinarie teoriche** di ciascun blocco, ed è scritto a video che è una ripartizione.
  - 🚫 **Quando NON si taglia** (`o.noTaglio`): se l'utente ha scritto a mano un valore
    strutturale (**mesi, ore settimanali, livello, minimo, addizionale, settimane della
    simulazione**) oppure ci sono conteggi in mesi non ripartibili (**maternità, mesi tolti dal
    rimborso o dal premio**). In quei casi vale quello che ha scritto lui, su tutto il periodo,
    **come prima**, e compare un **avviso giallo** che dice in quanti pezzi si dividerebbe e
    perché non lo fa.
  - **A video**: riquadro «Come si divide il periodo» sotto il dettaglio, con una riga per
    blocco (periodo, livello, h/sett, addizionale, ore, costo).
  - **Verificato in esecuzione**, persona 30 h/sett. assunta D1, promossa D2 dal 01/06/2026,
    scadenza 31/03 con proroghe 30/06 e 31/12, periodo gen→dic 2026, ore *teoriche*:
    **4 blocchi** (gen-mar D1 1,40% · apr-mag D1 1,90% · giu D2 1,90% · lug-dic D2 2,40%),
    1.395,59 ore, **20,27 €/h** — contro i **20,76 €/h** della ver83 (tutto D2) e i 19,70 della
    ver81 (tutto D1).
  - ⚠️ **NON REGRESSIONE verificata**: su tre casi senza cambiamenti (indeterminato; determinato
    senza proroghe; ore scritte a mano) ver83 e ver84 danno numeri **identici al centesimo**
    (20,50 · 18,71 · 21,53 €/h).
- 🏷️ **COME SI CHIAMANO LE DUE COSE** (deciso da Christian il 05/11/2026). La pagina del mese
  con le celle di tutti si chiama **TABELLONE**; il PDF A4 si chiama **REPORT**. Usare queste
  due parole in chat, nei commit e qui dentro.
  In **ver92** il pulsante in testata è stato rinominato da «🖨️ PDF A4» a **«🖨️ Report PDF A4»**,
  dicitura **scelta da Christian**. ⚠️ La finestra che si apre resta «Esporta PDF — scegli il
  periodo»: quella dicitura non è stata toccata. Il titolo stampato dentro il Report è sempre
  «Spazio Ireos — Report Ore · <mese> <anno>», invariato.
- ⚖️ **IL COSTO ORARIO SUI PERIODI CORTI: COME STANNO LE COSE** (indagine del 05/11/2026, partita
  da una domanda di Christian su un caso vero: «perché ha ore aggiuntive?»).
  - **Il caso**: persona a 15 h/sett., **1 mese**, 65,00 h dichiarate dai Riepiloghi. L'app
    mostrava **11,07 ore aggiuntive = 139,56 €** e un costo orario di **22,40 €/h**.
  - **Da dove venivano**: `O8` (ore ordinarie attese) = settimane del mese **meno** la fetta
    presunta di ferie (30 annui ÷ 12 = 2,5 gg) e di malattia (2 gg/mese) → 3,60 settimane × 15 =
    **53,93 h**. Le 65 dichiarate superano le 53,93, e la differenza diventa **supplementare al
    +27%** (`E18` → `J18` → imponibile II → costo totale).
  - ⚠️ **Nella stessa app convivono due idee di «ore del mese»**, e non coincidono:
    | | come si calcola | esempio |
    |---|---|--:|
    | Tabellone, *ORE MESE* | `monteFissoMese` = 165 × oreSett ÷ 38, uguale ogni mese | 65,13 h |
    | Costo orario, *ore lavorabili* | settimane lavorabili × oreSett, al netto delle assenze presunte | 53,93 h |
    Sullo stesso mese il Tabellone dice «in pari» e il Costo orario dice «11 ore di supplementare».
  - **Misurato in esecuzione**, stessa persona e stesso contratto:
    | Periodo | Ore rese | Costo | €/h | Ore aggiuntive |
    |---|--:|--:|--:|--:|
    | **Anno intero** (si prende le ferie) | 620,00 | 12.601,06 | **20,32** | **0,03** |
    | Mese lavorato pieno | 65,00 | 1.456,32 | 22,40 | 11,07 |
    | Mese lavorato pieno, senza le aggiuntive | 65,00 | 1.268,07 | 19,51 | 0 |
    | **Mese con metà ferie** | 32,00 | 1.268,07 | **39,63** | 0 |
    **Sull'anno il modello funziona da solo** (le aggiuntive vengono zero). **Sui periodi corti no.**
  - ⚠️ **La compensazione va al CONTRARIO di come sembra**: nel mese di ferie lo stipendio si paga
    uguale ma le ore rese crollano, quindi il costo orario **sale** (39,63 €/h), non scende.
    L'anno intero è una **media pesata** fra mesi pieni e mesi con ferie: costo totale ÷ ore
    totali. **Non** è la media dei costi orari mensili.
  - 🚫 **DECISIONE DI CHRISTIAN (05/11/2026): si lascia com'è.** Gli erano state proposte due
    correzioni — (1) contare ferie/permessi/malattia **veri** dal Tabellone invece dei numeri
    presunti, (2) un avviso quando il periodo è più corto di 12 mesi — e ha risposto «il resto
    lascia come è». **Non riproporle.**
  - ⚠️ **Limite noto e accettato**: su **un mese solo** il costo orario **sovrastima di circa il
    10%** rispetto al valore annuo. **Per il numero vero si calcola sull'anno intero o su tutto
    il contratto.** Un periodo corto non può comprendere le ferie maturate e non ancora godute.
- 🐞 **«NON CALCOLABILE» QUANDO NON CI SONO ORE** (ver96, 05/11/2026, unico dei tre punti che
  Christian ha accettato). Se si sceglie **«dai Riepiloghi»** (o **«a mano»**) e in quel periodo
  **non c'è nessuna ora**, `H38 = (G38>0)? G38 : F38` ricadeva **in silenzio sulle ore TEORICHE**
  e mostrava un costo orario calcolato su ore che non esistono (nel caso provato: 22,81 €/h su
  60,44 ore inventate).
  - Nuova bandierina **`o.oreMancanti`** in `datiCosto`: vera quando la fonte **non** è
    «teoriche» e le ore sono 0.
  - **A video**: al posto delle ore un «—», e al posto del numero grande **«non calcolabile»** in
    arancione con sotto il motivo («in questo periodo non ci sono ore nei Riepiloghi» / «scritte
    a mano»). Il **Costo totale resta**, perché quello è vero.
  - **Nell'Excel del Costo orario**: *ORE RENDICONTATE* = 0 e *COSTO ORARIO €/h* = «non
    calcolabile». ⚠️ Prima scriveva le ore teoriche e un numero: era una bugia nel foglio.
  - Scegliendo **«Teoriche»** il numero torna: quella è una scelta voluta, non un vuoto.
  - **Provato in esecuzione**: persona con ore → 20,12 €/h come prima; persona senza ore →
    «— ore» e «non calcolabile»; la stessa persona su «Teoriche» → 18,67 €/h; e il **foglio Excel
    catturato davvero** scrive `GAMMA PROVA … 0 … "non calcolabile"` mentre le altre due righe
    restano coi loro numeri.

- 🏷️ **I NOMI DEI FILE ESPORTATI SEGUONO TUTTI LA CONVENZIONE** (ver181, 15/11/2026, Christian: «**1,
  sistema**» sul rilievo del secondo collaudo). Convenzione: «[descrizione] - ggmmmaa - verN - HH.MM.ext».
  - **Query personale** (`qExport`): da «Query - Movimenti 2026.xlsx» a «**Spazio Ireos Query - Movimenti 2026 -
    15nov26 - ver181 - 18.27.xlsx**»; il trattino basso dei due intervalli diventa « al » («01-01-2026 al
    31-10-2026»). Passa da `fileName(ext, desc)`, la stessa funzione dei report.
  - **Anagrafica**: ora porta anche la **versione** (`fileName("xlsx","Anagrafica dipendenti")`).
  - **Riepiloghi**: «Spazio Ireos **Riepiloghi** - …» invece di «Report Ore mensile», che resta il nome
    dell'Excel del mese: i due file non si chiamano più allo stesso modo.
  - **Contratto / Proroga / Trasformazione .docx**: alla data si aggiungono versione e ora («Contratto - ROSSI
    MARIO - 15nov26 - ver181 - 09.05.docx»). ⚠️ Cambia **solo il nome del file**: modello, segnaposti e
    contenuto delle lettere **non sono stati toccati**.
  - ⚠️ **Nessun contenuto degli export è cambiato**: titoli dei fogli, colonne, autore nei metadati identici.
  - **Provato**: `coll178/exp179.cjs` **27/0** (i cinque export Excel, nomi compresi), `coll178/qry179.cjs` **22/0**
    (i tre della Query, con « al »), `coll178/docx181.cjs` **4/0** (l'espressione vera del nome dei tre .docx
    estratta dal file e valutata: il modello Word vero non c'è, quindi il **.docx non è stato generato**).

- 🔎 **SECONDO COLLAUDO APPROFONDITO DI DIPENDENTI (15/11/2026, sulla ver179) E CORREZIONE ver180**
  (stessa richiesta di Christian del collaudo della ver177, ripetuta sulla ver179).
  - 🔴 **Il difetto trovato e corretto: l'ELENCO a sinistra del Costo orario inventava un €/h.** Dalla
    **ver71** ogni pulsante dell'elenco scrive `fmt2(dd.res.orario)` senza guardare `dd.oreMancanti`; la
    **ver96** aveva corretto il **dettaglio** e l'**Excel** («non calcolabile» quando nel periodo non ci sono
    ore) ma **non l'elenco**. **Misurato sulla ver179** (`coll178/lista179.cjs`, backup vero, 3 periodi): **25
    pulsanti su 48** non combaciavano col dettaglio — «0,00 €/h» e, guardando solo ottobre 2026, numeri come
    **21,72 · 23,83 · 19,34 €/h** calcolati su ore teoriche mentre il dettaglio dice «non calcolabile». Ora
    l'elenco scrive **«non calcolabile»** (la dicitura della ver96, nessuna parola nuova). **ver180: 48 su 48
    coerenti.** ⚠️ **Nessun calcolo toccato**: cambia solo che cosa si scrive nell'elenco.
  - 📐 **Due difetti di aspetto a 390px, corretti**: il riquadro «🧾 DA INSERIRE A CEDOLINO» (ver175)
    **sporgeva di 9-18px** oltre la cornice della scheda (la tabella non entra: «SUPPLEMENTARI», «FESTIVITÀ»
    in neretto non si spezzano) → sotto i 900px il riquadro ha `overflow-x:auto` e la tabella scorre dentro,
    come le altre tabelle dell'app; la targhetta gialla **«27 giorni (no domeniche)»** (ver165) **andava a
    capo a metà** → `whiteSpace:nowrap` + `inline-block`, ora passa intera alla riga sotto. **Misurato**: a 390
    riquadro a 14px da entrambi i lati, targhetta alta 21px; a 768 · 1280 · 1700px **identici** alla ver179.
  - ✅ **Che cosa il collaudo ha provato, oltre alla correzione**: batteria di **55 script** sulla ver179
    (44 a zero falliti); **i falliti di 11 script sono tutti attese invecchiate**, e lo dimostra la misura nuova
    `coll178/attrib.cjs`: il costo dei 16 veri cambia **solo** fra ver158→159 (TFR), 159→166 e 166→175
    (ore corrette da dare, AN, ASP) e 175→177 (trattenute ver176), e **zero schede fra ver177 e ver179**, su
    gen→ott 2026 e gen→dic 2025. Prove nuove: **export Excel** (`exp179`, 24/0: vero .xlsx, autore «Christian
    Canonica», nessun NaN, il totale di ogni persona di ottobre ritrovato nel foglio, il €/h del Costo orario
    uguale a video e nel file, «non calcolabile» nel file, archivio intatto); **Query personale** (`qry179`,
    20/0: Totale su intervallo di ORE e FERIE su tre intervalli **ricalcolato da zero dal backup, 16 su 16
    righe** e totale complessivo identico, data impossibile in rosso, intervallo rovesciato senza totali né
    export, lettere che non entrano, «In forza» con totale = determinati + indeterminati = righe e le 4 schede
    senza data segnalate a parte); **testi a video** delle 5 viste: **zero** accenti con l'apostrofo, valori
    tecnici o spazi prima della punteggiatura; **126 titoli su 126 in grassetto**.
  - 🔢 **Arrotondamenti rimasti alla vecchia maniera** (`Math.round(x*100)/100`, 5 punti: `totOfRec`,
    `saldoPrec`, `numTxt`, il permesso orario, `foAggregaMese`): **misurato sui dati veri, zero differenze**
    con `R2` su 206 schede-mese (le celle hanno al massimo 2 decimali, e la sola cella storica a 4 decimali non
    cade sul mezzo centesimo). **Non toccati**: teorici, e `totOfRec` passa per tutti i calcoli.
  - ✅ **Segnalati e poi CORRETTI dalla ver181** (Christian: «1, sistema»; prima non toccati perché gli
    export e i contratti sono fra le cose da non toccare senza richiesta): l'Excel dell'**Anagrafica** si chiama «… - 15nov26 - 18.07.xlsx», **senza la versione**; i tre
    Excel della **Query personale** si chiamano «Query - Movimenti 2026.xlsx», senza «Spazio Ireos», data,
    versione e ora, e uno ha un **trattino basso** («01-01-2026_31-10-2026»); il **Riepiloghi** e l'**Excel del
    mese** si chiamano tutti e due «Report Ore mensile»; i tre **.docx** dei contratti hanno la data ma non
    versione e ora. ⚠️ L'Excel dell'Anagrafica ha oggi **70 colonne**, non 50: nascono da `ANA_SECTIONS`, e le
    sezioni aggiunte dalla ver135 in poi le hanno allungate (la riga «le 50 colonne restano quelle» qui sotto è
    vecchia).

- ☁️ **UN SALVATAGGIO RIMASTO SOLO NEL BROWSER NON SI PERDE PIÙ AL RIENTRO, E TRE TESTI SISTEMATI**
  (ver179, 15/11/2026, risposte di Christian al collaudo: «**1 correggi, 2 ok, 3 porta**»).
  - 🔴 **1 — il cloud caduto al 💾.** Fino alla ver178, se la scrittura nel cloud falliva, l'app
    salvava solo nel browser («Cloud non raggiungibile — salvato in locale») e spegneva il 💾; al
    rientro però **leggeva il cloud**, che aveva il dato vecchio, e la modifica **spariva** senza
    avviso. **Misurato sulla ver178: 3 cicli su 3 persi.**
    - **Ora**: il salvataggio rimasto solo nel browser si **segna** nella chiave
      **`LS_CLOUD_SOSPESO`** (`<LS_KEY>__cloudSospeso`, `{uid, quando}`), funzioni
      **`cloudSospesoLeggi/Segna/Togli`**. Al rientro **dello stesso account** l'app **rimanda nel
      cloud il dato del browser PRIMA di leggerlo** e usa quello; riuscito, toglie il segno e lo
      dice («Le modifiche rimaste solo nel browser sono state mandate nel cloud»). Se il cloud
      **non risponde ancora**, l'app lavora sui dati del browser, **accende il 💾** e lo dice in
      **arancione** («Il cloud non risponde ancora: stai lavorando sui dati salvati in questo
      browser. Premi 💾 quando torna la linea»). Ogni 💾 riuscito toglie il segno.
    - ⚠️ La chiave sta **fuori dai dati**: il backup JSON e il documento **non cambiano**.
    - ⚠️ **Un segno di un altro account si ignora** (si legge il cloud come prima): su un browser
      usato da due account i dati dell'uno non finiscono nel cloud dell'altro.
    - ⚠️ **Conseguenza dichiarata**, la stessa di USOINT ver129: se nel frattempo **un altro
      computer** ha salvato nel cloud, al rientro il dato rimasto in questo browser **vince** su
      quello. ⚠️ Con Firestore vero una linea caduta di solito non fa fallire la scrittura (resta
      in attesa): il caso riguarda soprattutto permessi o quote. È lo stesso difetto chiuso in
      USOINT con la ver129.
    - ⚠️ **Diciture nuove, scritte da Claude** (i due avvisi del rientro).
  - 📝 **2 — testi**: gli accenti scritti con l'apostrofo nei suggerimenti e nelle scritte a video
    («e'», «piu'», «li'», «finche'», «gia'», «anzianita'», «FESTIVITA'») sono ora **è, più, lì,
    finché, già, anzianità, FESTIVITÀ** (15 punti, compresa una riga del Report mensilizzati e un
    avviso); la legenda dice «Festività nazionale e domeniche» **senza** «(crimson #B22222)»; il
    suggerimento di «ORE MESE» **non nomina più la Banca ore**. ⚠️ **NON toccati, di proposito**:
    i valori **salvati nei dati** «DA LUNEDI' A SABATO» / «DA LUNEDI' A VENERDI'» (cambiarli
    altererebbe le schede e le lettere), l'intestazione Excel «ORE IN PIU' (STRAORDINARIO)» e il
    campo «Company» dei metadati Excel.
  - 📐 **La fascia scura del titolo della vista arriva al bordo destro**: finiva 28px prima
    (difetto preesistente dalla ver134: i margini negativi non allargano una `flex-basis:100%`).
    Ora `flex-basis:calc(100% + 28px)`. Misurato a 390 · 1280 · 1700px: da bordo a bordo, nessuno
    scorrimento laterale.
  - **Provato in esecuzione**: `coll178/cloud179.cjs` **25/25** (confronto diretto con la ver178
    congelata: tre cicli persi là, tre salvati qui e rimandati nel cloud; cloud ancora giù al
    rientro → dati del browser, avviso arancione, 💾 acceso, e il 💾 successivo li manda; segno di
    un altro account ignorato; senza segno tutto come prima; salvataggio normale senza segno);
    `coll178/testi179.cjs` **9/9**; zero errori di pagina. **Batteria rieseguita sulla ver179, 40 script, ZERO
    falliti nuovi** (`cicli` passa ora **25/0**: il suo fallito era proprio il difetto chiuso qui); restano i soliti
    `sc-dip-A` 3 e `collaudo171-tab` 1 (lo 0,003 h).
  - 📤 **3 — «porta»**: ver175 → ver179 e USOINT ver138 portate su `main` il 15/11/2026.

- 🔎 **COLLAUDO APPROFONDITO DI DIPENDENTI DEL 15/11/2026 (sulla ver177) E CORREZIONE ver178**
  (richiesta di Christian: «collaudo approfondito della seguente parte del gestionale: Dipendenti»).
  - 🔴 **Il difetto trovato e corretto: il SEGNO MENO entrava in molte caselle numeriche**, contro la
    regola di Christian «vieta sempre i negativi nelle celle compilabili da me» (A4, già applicata a
    «Compila veloce» nella ver148). **Misurato sulla ver177**, senza nessun avviso a video:
    | casella | effetto sul costo (gen→ott 2026, una scheda vera) |
    |---|---|
    | Anagrafica → «Rimborso km €» a −100 | **−1.000,00 €** |
    | Anagrafica → «Premi (tempo pieno) €» a −100 | **−796,63 €** |
    | Anagrafica → «Monte ore settimanali» a −19 (incollato) | **−3.166,78 €** |
    | Costo orario → «Scatti di anzianità €» o «Superminimo €» a −50 | **−398,31 €** |
    | Costo orario → 🧪 «Mesi di contratto» a −7 | costo **−864,01 €**, **−1,22 €/h** |
    Accettavano il meno anche le altre caselle numeriche dell'Anagrafica (12 su 12), i **28 valori
    comuni** e le «Ore dichiarate (uso interno)».
  - **La correzione, in quattro punti e senza toccare nessun calcolo**: costante nuova
    **`ANA_NO_NEG`** (le 17 chiavi numeriche dell'anagrafica) letta in **`onAnaField`**; nel Costo
    orario **`senzaMeno`** dentro **`setPar`** (tranne `fonteOre`, che è una scelta) e dentro
    **`setComune`**; e **`onDich`**. Il meno si toglie sia battuto sia incollato (anche il «−»
    tipografico).
    - ⚠️ **L'ISTAT resta l'unica casella che accetta il meno**, di proposito: con la deflazione è
      negativo davvero, e il tasso del TFR resta 1,50% + 75% dell'ISTAT.
    - ⚠️ **I valori negativi già in archivio NON vengono toccati**: si impedisce solo di scriverne.
    - ⚠️ **Nessuna dicitura nuova** e nessun avviso: il carattere semplicemente non entra, come
      nella ver148.
  - **Provato in esecuzione** (`coll178/neg178.cjs` **8/0**, `negcom.cjs`): confronto diretto con
    la ver177 congelata (12 + 5 caselle con il meno, «-12» nelle ore dichiarate) contro la ver178
    (**zero**, e 1 su 28 nei valori comuni: l'ISTAT); «12,5» entra come prima; **costo e ore
    identici sui 16 dipendenti veri** su gen→ott 2026 e gen→dic 2025 (**0 differenze su 32**);
    zero errori di pagina.
  - **Che cosa il collaudo ha provato, oltre alla correzione**: tre cicli indipendenti di
    scrittura → 💾 → ricarica in **modalità cloud** (4,5 / 7 / FERIE: a video e nel database,
    e prima del 💾 il database non cambia) con **ripristino**; tre doppi clic sul 💾 (una sola
    scrittura, dato giusto); il **box «Da inserire a cedolino» uguale al `cedOre`** che legge
    USOINT nei tre cicli; titoli in **grassetto** in tutte e cinque le viste (126 su 126); nessuno
    scorrimento laterale a 390 e 1280px; scritte sotto i 12,5px fuori dalle griglie **identiche
    alla ver175** (solo «Modalità LOCALE», eccezione dichiarata); la data impossibile
    «31/02/2026» segnata in rosso con «Formato richiesto: gg/mm/aaaa»; le lettere che non entrano
    nelle date. **Batteria rieseguita sulla ver178: 43 script, ZERO falliti nuovi** (`box175` 20/0
    · `ced176` 17/0 · `lul177` 19/0 · `tetto174` 10/0 · `fest172` 11/0 · `fest173` 13/0 · `tab167`
    11/0 · `tab168` 13/0 · `tab169` 9/0 · `co170` 10/0 · `co171` 13/0 · `ordextra-test` 46/0 ·
    `verifica-ore` 10/10 · `graf171` 18/0 · `graf155` 15/0 · `collaudo171-co` 16/0 ·
    `collaudo171-pdf` 13/0 · `dip-backup` 13/0 · `sc-dip-B` **35/0** · `sc-dip-C` 107/0 ·
    `sc-dip-D` 11/0 · `ic-fodip-A` 20/0 · `ic-fodip-B` 21/0 · `ver144`…`ver162` ai numeri storici).
    ⚠️ I falliti rimasti sono **gli stessi di sempre, attese invecchiate**: `sc-dip-A` 3,
    `collaudo171-tab` 1 (lo 0,003 h), `ver146` 1, `ver147` 1, `ver161` 1, `ccnl138` 2, `ear141` 1
    (confrontano costi congelati prima delle ver159/166/167/176, che li hanno cambiati di
    proposito: misurato che i numeri si muovono **esattamente** in quelle versioni).
    ⚠️ **Script vecchi non più eseguibili** (`vm-A`…`vm-D`, `colori`, `azz140`, `super131`,
    `ferie129`, `pasqua124`, `liq127`, `dif136`, `ro137`): cercano porte o schermate di prima della
    ver146; le loro funzioni sono coperte dagli script nuovi. `scatti139` 27/2: uno è un'attesa
    invecchiata, l'altro legge male la tabella dei pezzi (ha una colonna in più) — **rifatto a
    mano: la somma dei pezzi più i 250 € di formazione torna esatta al costo totale**.
  - ✅ **CHIUSO dalla ver179** («1 correggi»). Era: 🟠 **trovato e non corretto**: se la scrittura nel **cloud
    fallisce**, l'app salva solo nel browser, dice «Cloud non raggiungibile — salvato in locale» e
    **spegne il 💾**; al rientro però **legge il cloud**, che ha il dato vecchio, e la modifica
    sparisce dalla pagina senza nessun avviso (dimostrato con la finta Firebase). ⚠️ Con Firestore
    vero una linea caduta di solito **non** fa fallire la scrittura (resta in attesa): il caso
    riguarda soprattutto permessi o quote. È lo stesso difetto chiuso in USOINT con la ver129.
  - ✅ **CHIUSI dalla ver179** («2 ok»). Erano: 🟡 **segnalati e non toccati (testi)**: otto suggerimenti al passaggio del mouse scrivono
    gli accenti con l'apostrofo («e'», «piu'», «li'», «finche'», «anzianita'», «FESTIVITA'»); la
    legenda dice «Festività nazionale e domeniche (crimson #B22222)», cioè un codice colore e una
    parola inglese; il suggerimento di «ORE MESE» nomina la «Banca ore», che Spazio Ireos non usa;
    la fascia scura del titolo della vista finisce 28px prima del bordo destro (identica dalla
    ver150).

- 🖨️ **«🖨️ REPORT PDF A4 PAGHE E LUL»** (ver177, 15/11/2026, Christian: «per l'ufficio paghe
  dobbiamo indicare le ore per giornata perché deve inserirle nel lul, ma dobbiamo facilitarlo» →
  «1, ok, come report storico»).
  - **Come è fatto**: è il **Report storico** con un terzo parametro facoltativo,
    `esportaPDF(state, pairs, { lul:true })`. ⚠️ **Senza `opz` il Report storico è identico**:
    misurato, il testo del PDF di ottobre è **lo stesso della ver155 congelata** (2.959 caratteri).
  - **Nella griglia** (giorni × persone, ore in *ore,minuti* come lo storico): le assenze che
    coprono le ore portano accanto al codice le loro ore («MAL 3,10» = 3,1731 h) e si colorano come
    il codice; la festività goduta (rosso non domenicale, in forza, cella vuota) si scrive
    «FEST 3,00» (quota `oreSett/ggSett`). Titolo «Spazio Ireos — Per le paghe e il LUL · ‹mese›».
  - **In fondo**, pagina «PER LE PAGHE — DA INSERIRE A CEDOLINO»: una tabellina per ogni persona
    con il box della ver175 (`cedolinoBox`) — ORE MESE, di cui ferie / altre assenze / festività
    godute / permessi / ordinarie lavorate / da trattenere, SUPPLEMENTARI, FESTIVITÀ NON GODUTE a
    sé, note — **senza le erosive** (sono affare del finanziatore, non delle paghe). Ore in
    centesimi, come il totale dello storico. Solo per chi ha il box (mensilizzati da ottobre 2026).
  - Pulsante nuovo accanto agli altri report; file «Spazio Ireos Report paghe e LUL - …pdf».
    ⚠️ **Diciture nuove, scritte da Claude** (il nome l'ha approvato Christian, «1, ok»).
  - **Provato con jsPDF vero** (`lul177`, **19/0**, `pdfinfo`/`pdftotext`): ottobre (19 h su 5 gg,
    8 MAL, 101,5 rese) → griglia con «MAL 3,10» e «10,30», riepilogo 82,50 · MAL 25,38 · ordinarie
    57,12 · +41,22 · non goduta il 4 = 3,17 · AN 5 gg, **2 pagine**, nessuna «erosiv», niente
    riepilogo per chi non è mensilizzato; dicembre con «FEST 3,00», ferie, festività, trattenuta e
    ASS.ING nelle note; zero errori. Non regressione: `ordextra-test` 46/0 · `graf171` 18/0 ·
    `box175` 20/0 · `ced176` 17/0 · `ver156` 18/1 (l'attesa invecchiata già nota dalla ver166).
    ⚠️ `ccnl138` 26/2 ed `ear141` 22/1: i falliti sono **attese invecchiate** (confrontano il costo
    dei 16 con una versione congelata di prima della ver159; un nome con lo spazio nello script).

- ✂️ **LE ORE TRATTENUTE ESCONO ANCHE DAL COSTO, E USOINT LEGGE LE ORE A CEDOLINO** (ver176,
  15/11/2026, tre risposte di Christian: «**deve essere 79,33 ovunque perché alle 82,5 ne togliamo
  3,17**», «**in usoint devono andare le ore pagate come da cedolino e quelle deve leggere. Lascia
  correre le retribuite erosive**» e, sulla regola dei mesi da 25/27 giorni, «la regola di oggi va
  bene se la normativa prevede così»).
  - ✂️ **Costo orario**: le ore NON fatte che il cedolino trattiene (Risultato del mese negativo) si
    tolgono dallo **stipendio** a paga oraria: `J5 = max(0, H5×(H2−I2) − TR×J2)`, con
    `TR` = Σ dei mesi di `tratt` (nuovo campo delle righe di `oreSuppPeriodo` = ordinarie dovute −
    ordinarie pagate) e `J2` = mensile fisso ÷ ore mese. Contributi e TFR seguono da soli; 13ª e 14ª
    **non** toccate. Vale solo con le ore «dai Riepiloghi» (`o.trattOre`, anche nei pezzi). La nota
    della voce dice «— meno X h non fatte, trattenute a paga oraria».
    🐞 **Un mio errore trovato dalla misura**: nei periodi a pezzi `TR` (ore) finiva sommato nel
    **costo totale** (+0,64 € su una scheda vera); escluso dalla somma di `J35`, rimisurato.
    - ⚠️ **Vale per tutti i mesi con dati**, anche prima di ottobre 2026, come il denominatore della
      ver171: allora la busta pagava le ore fatte (criterio orario), e togliere le ore non fatte
      porta lo stipendio del modello più vicino al vero.
    - 🔴 **Sui dati veri (backup del 04/11), misurato ver175 contro ver176 (`tratt176-veri`)**:
      gen→ott 2026 **9 schede su 16** cambiano, costo complessivo **154.557,77 → 149.084,79 €
      (−5.472,98)**; gen→dic 2025 **7 su 16**, **140.540,25 → 134.731,81 € (−5.808,44)**. Le ore
      **non cambiano** (erano già quelle a cedolino), scende il €/h: la punta è una scheda con
      **147 h** trattenute nel 2026 (mesi d'estate con poche ore) che passa da **26,90 a 22,39 €/h**.
      Zero errori di pagina.
  - 📤 **Ore a cedolino per USOINT**: a ogni 💾 `cedOrePubblica(state)` scrive nel documento
    `cedOre = { "AAAA-MM": { dipId: ore } }` (ordinarie a cedolino + supplementari, al centesimo come
    il box) per i mensilizzati dai mesi della base mensile (`meseCedolinoTetto`), più `cedOreAgg`
    (quando). Il conto sta in un `try`: se fallisse il 💾 salva lo stesso, senza. ⚠️ **Le erosive NON
    vanno a USOINT** (decisione sua). ⚠️ È un campo **facoltativo in più**: lo schema del backup
    non cambia e il backup JSON (`doBackup`) non lo porta, perché si rifà al 💾.
  - **Provato in esecuzione** (`ced176`, **17/0**): ottobre 2026, 82,50 h su 27 giorni, nessuna
    assenza → box «ordinarie 79,33 · da trattenere 3,17» e rendiconto 79,33; Costo orario ore
    **79,33** e retribuzione **−32,65 €** rispetto alla ver175 congelata (= 3,17 × 10,3003); col 💾
    `cedOre = {"2026-10":{"d1":79.33}}`, settembre escluso, dati del Tabellone intatti; USOINT
    (ver138) legge **79,33** invece di 82,50, settembre e chi non ha `cedOre` come prima, il
    riquadro lo dice. Batteria: `box175` 20/0 · `tetto174` 10/0 · `co171` 13/0 · `co170` 10/0 ·
    `fest173` 13/0 · `tab169` 9/0 · `graf171` 18/0 · `ver155` 18/0. Babel + `node --check`.
    ⚠️ `par114`, `vm-B` non rieseguiti: girano su banchi vecchi (porte 8120/8129) non più attivi.

- 🧾 **IL BOX «DA INSERIRE A CEDOLINO» NEL TABELLONE** (ver175, 15/11/2026, richiesta di Christian:
  «in tabellone, per ogni dip, in un box dedicato, voglio ben visibili: ore da far inserire a cedolino
  secondo mensilizzazione (le c.d. Ore mese), di cui ore ferie e ore altre assenze retribuite
  (suddivise per erosive e non erosive), nonché le festività non godute (che viaggiano a sé) e le ore
  supplementari, altre note» → «le parole del box vanno bene, più puoi dettagliare meglio è», e la
  frase del rendiconto **scritta da lui**).
  - **Dove**: in ogni scheda del Tabellone, **subito sotto il riquadro del Risultato del mese**,
    classe `.ced-box` (blu della palette, cornice `#5a9ce2`, scritte da 13 a 16px). Compare **solo
    per i mensilizzati da ottobre 2026** (`meseCedolinoTetto`) e solo se il mese ha dati.
  - **Righe**: ORE MESE (pro-rata se il mese è parziale) · di cui ferie · di cui altre assenze
    retribuite (codice per codice) · di cui festività godute (con i giorni) · di cui permessi
    retribuiti — ognuna **erosive / non erosive** — · di cui ore lavorate ordinarie · di cui ore non
    fatte da trattenere (solo se il Risultato è negativo) · ORE SUPPLEMENTARI (Risultato del mese) ·
    FESTIVITÀ NON GODUTE a sé (con i giorni, quota `monte/26` come il report paghe) · Note (AN,
    non retribuite, FESTNG, permessi scritti a mano, note del mese) · e in fondo la riga di
    Christian: «Per il rendiconto: ore a cedolino ordinarie e supplementari X + ore retribuite
    erosive Y = Z tolte dal massimale e per il finanziatore che paga le erosive.»
  - **Nessun calcolo nuovo**: `cedolinoBox(state,dp,y,m)` (accanto a `consumoCedolinoMese`) legge
    `oreSuppPeriodo` (ver171), `copreOre`, `eroOn`, `permOreMese`/`permOreEroseMese` e lo stesso
    perimetro di `festGoduteMese`; `App` lo passa a `EmployeeCard` come prop `cedBox`. Le ore si
    scrivono **al centesimo partendo dal valore pieno** (così 8 MAL = 25,38 e non 25,39), quindi
    possono differire di mezzo centesimo dai numeri a 3 decimali del Tetto (123,72 contro 123,715).
  - ⚠️ **Diciture nuove, scritte da Claude** e approvate da Christian («le parole del box vanno
    bene»); la riga del rendiconto è **sua, parola per parola**.
  - **Provato in esecuzione** (`box175`, **20/0**): ottobre anonimo (19 h su 5 gg, 8 MAL, 101,5 rese)
    → 82,50 · MAL 25,38 erosive · ordinarie 57,12 · supplementari +41,22 · non godute 1 gg il 4 =
    3,17 · AN 5 gg · rendiconto **98,34 + 25,38 = 123,72**; dicembre 18 h/6 gg con una ferie
    erosiva e una no, festività dell'8 spenta, EXF 1 h, ASS.ING e una nota → i «di cui» **sommano
    a 78,16**, da trattenere 5,14; nessun box per chi non è mensilizzato e prima di ottobre; zero
    scritte sotto i 12,5px nel box; a 390px la pagina resta larga 390 come la ver174; zero errori.
    Batteria: `tetto174` 10/0 · `fest173` 13/0 · `fest172` 11/0 · `tab169` 9/0 · `tab168` 13/0 ·
    `co170` 10/0 · `co171` 13/0 · `graf171` 18/0 · `ver155` 18/0 · `ver149` 29/0. Babel +
    `node --check`.

- 🧾 **IL MASSIMALE SCENDE DI QUELLO CHE PAGA IL FINANZIATORE** (ver174, 15/11/2026, decisione di
  Christian: «**il massimale deve scendere di quello che paga il finanziatore. Quando vado a
  rendicontare prendo in mano il cedolino e copio, da lì**»). Il finanziatore paga le ore a
  cedolino (lavorate retribuite + assenze retribuite + supplementari), e il finanziamento è anche
  sull'erosivo.
  - **Esempio suo, a numeri tondi**: monte 26 h, mese da 27 giorni, 29 h rese + 2 gg di ferie
    erosive → ore a cedolino ammesse 24 + 4 = **28**, più le 2 erosive = **30**. La ver173 toglieva
    29 + 2 = **31** (l'ora del 27° giorno è lavorata ma la busta non la paga a parte).
  - **Nel codice**: `prodottoMese` (unico motore del Tetto annuo e di 📤 Pubblica i residui) per i
    mesi in cui **`meseCedolinoTetto(dp,y,m)`** è vero — **mensilizzato a quella data e mese ≥
    `BM_DAL_YM` (ottobre 2026)** — usa **`consumoCedolinoMese`** = `ordCed + supp` della riga di
    `oreSuppPeriodo` (ver171) **+ le parti EROSIVE** di ciò che la busta paga senza lavoro: assenze
    che coprono le ore (`copreOre`, lo stesso perimetro che le toglie dalle ordinarie) non spente
    col clic, `permOreEroseMese`, `festOreEroseMese`. Un'assenza **non erosiva** resta fuori.
  - ⚠️ **Prima di ottobre 2026, o per chi non è mensilizzato, il conto è quello di prima** (rese +
    erosive): allora il cedolino pagava le ore fatte (criterio orario). È una scelta di Claude
    dichiarata a Christian.
  - ⚠️ **Il TOT teorico del Tabellone NON cambia** (resta rese + erosive): per i mensilizzati da
    ottobre 2026 non coincide più col Tetto, e il suo suggerimento lo dice. Il riquadro 🎯 dice
    «Si consuma con le **ore pagate a cedolino** (per i mensilizzati da ottobre 2026: ore mese meno
    le assenze pagate, più o meno il Risultato del mese; prima, le ore fatte dal foglio)…». Frasi
    **scritte da Claude** (ver97/ver98) adattate perché sarebbero diventate false.
  - ⚠️ **Il Risultato del mese, il Costo orario e i report NON cambiano.** `sottoSoglia` qui vale 0.
  - **Sui dati veri (backup del 04/11)** cambia **un solo massimale**: ottobre 2026 di una
    dipendente, «Già usate» **215,616 → 212,446** (−3,17 = la quota del 27° giorno). ⚠️ **I residui
    pubblicati vanno rifatti** con 📤.
  - **Provato in esecuzione** (`tetto174`, **10/0**): caso anonimo di ottobre 2026 (19 h su 5 gg,
    sabati AN, 8 MAL, 101,5 rese) → Tetto **123,715 = 57,115 + 41,215 + 25,385**, TOT teorico
    invariato 126,885, stessa scheda **non** mensilizzata ancora 126,885, Risultato +41,215
    invariato, una MAL spenta col clic toglie 3,173 da tutti e due, settembre col conto vecchio,
    zero errori di pagina, e la ver173 congelata che dava 193,231. Batteria: `fest173` 13/0 e
    `tab169` 9/0 **con attese aggiornate e ricalcolate a mano** (78,004 / 75,004 e 105,388: erano i
    numeri del conto vecchio), `fest172` 11/0 · `tab168` 13/0 · `co170` 10/0 · `co171` 13/0 ·
    `ordextra-test` 46/0 · `graf171` 18/0 · `ver155` 18/0. Babel + `node --check`.

- 🎯 **LE FESTIVITÀ GODUTE ERODONO IL TETTO ANNUO, SE EROSIVE** (ver173, 15/11/2026, decisione di
  Christian con parole sue: «**le festività godute erodono il massimale se erosive, come le ferie e i
  permessi se te lo segnalo**»). **Rovescia la sua decisione del 06/11/2026** («Lascia com'è», scheda
  ver121): da oggi vale questa. Gli era stato chiesto perché il Tetto (rese + assenze erosive +
  permessi erosi) e le ore a cedolino non coincidono; la risposta **1** è questa.
  - **Che cosa cambia**: `prodottoMese(rec,dp,y,m,state)` — il **solo** motore del Tetto annuo e di
    **📤 Pubblica i residui** (via `consumoTetto`) — somma ora anche **`festOreEroseMese`**: le
    festività godute del mese **non spente col clic**, a quota **`oreSett ÷ ggSett`** (la stessa del
    Risultato del mese, ver119; **non** monte/26). Il quinto parametro `state` è **facoltativo**:
    senza, la funzione fa esattamente quello di prima.
    - **Stesso perimetro di `festGoduteMese`** (`festGoduteErosiveGiorni`): festivo **non
      domenicale**, contratto **in piedi** (`inForceAt`), **senza un codice** che lo copra già
      (niente doppio con i `FEST`/`FERIE` storici, che hanno il numerino loro). **Stesso
      contrassegno del GIORNO** delle assenze: `rec.ero[d] === false` = servizio chiuso = non erode.
    - ⚠️ **Mese senza dati = 0** (come `prodottoMese`, che per quel mese non conta niente) e **mese
      tutto non retribuito** (`meseTuttoAN`, ver170: ASP 0h / ASS.ING / AN) **= 0**, perché senza
      busta la festività non è pagata. **Tutte e due trovate dalla misura sui dati veri**: senza
      la prima il TOT teorico di dicembre 2026 (mese vuoto) diceva 12,000 mentre il Tetto no; senza
      la seconda i **cinque mesi veri tutti AN** si prendevano il 15 agosto (3,167 h).
  - **A video**: il numerino `.teor-fest` della ver172 è **cliccabile** come `.teor-abs` (stesso
    `onEro`, stesso `no-ero` barrato e grigio, hover azzurro); il **TOT teorico** della scheda somma
    `festErose` (prop nuova da `App`, `festOreEroseMese`) e la riga in fondo dice «TOT teorico
    (assenze e festività godute erosive + permessi retribuiti)»; il riquadro 🎯 dice «con le
    **festività godute**» e che anche le festività **spente col clic** non consumano. ⚠️ Due frasi
    **scritte da Claude** (ver98 e ver172) aggiornate perché sarebbero diventate false; **nessuna
    dicitura di Christian toccata**.
  - ⚠️ **Il Risultato del mese NON cambia** (misurato, −0,154 prima e dopo il clic): la festività
    resta nelle ore dovute qualunque sia il contrassegno; il clic agisce **solo sul Tetto**.
  - 🔴 **Sui dati veri (backup del 04/11, 61 schede-mese con dati nel 2026) cambia UNA scheda-mese**
    (`fest173-veri`): agosto 2026 di una dipendente, TOT teorico **28,020 → 30,520** (il 15 agosto a
    2,5 h). Nessun Tetto si muove, perché nessuno dei due massimali in corso tocca quel mese. ⚠️
    **I residui pubblicati vanno rifatti** quando ci saranno festività nei mesi del tetto (dicembre).
  - **Provato in esecuzione** (`fest173`, **13/0**, banchi rigenerati): dicembre 2026 a 18 h/6 gg,
    22 gg × 3 h + 1 FERIE + 4 festività → TOT teorico **81,006** = Tetto «Già usate» **81,006**;
    clic sull'8 → barrato, **78,006** tutti e due, Risultato identico, **niente scritto in
    archivio** senza 💾; secondo clic → 81,006; zero errori di pagina; e la **ver172 congelata**
    che dà 69,006 con numerini non cliccabili. ⚠️ **Tre attese MIE erano sbagliate** (avevo
    contato 23 giorni invece di 22): corrette, non aggirate. Non regressione: `fest172` **11/0**
    (T3 aggiornata: ora pretende il cursore pointer), `tab169` 9/0 · `tab168` 13/0 · `co170` 10/0
    · `ordextra-test` 46/0 · `verifica-ore` 10/10 · `ver155` 18/0 · `graf171` 18/0 ·
    `collaudo171-tab` **226/1** (lo 0,003 noto) con `ric171` che ora conta anche le festività
    erosive **con le stesse due esclusioni**. Babel + `node --check`.

- 🎌 **LA QUOTA DELLA FESTIVITÀ GODUTA SI LEGGE SOTTO IL GIORNO ROSSO** (ver172, 15/11/2026,
  Christian: «**scrivi sempre le ore in piccolo sotto le assenze retribuite perché concorrono a
  formare le ore dovute mensili**», dopo aver notato che sotto l'8 dicembre non c'era niente).
  - **Com'era**: il numerino sotto la cella (`.teor-abs`, ver77) compare **solo** sotto una cella
    con un **codice** di assenza. Un **festivo rosso** non ha codice (dalla ver77 non si compila),
    quindi la festività goduta — che dalla ver121 **entra** nel Risultato del mese e nel Costo
    orario — a video **non si vedeva da nessuna parte sotto il giorno**: solo nella pastiglia
    «Festività godute: N gg = X h». Misurato prima di toccare: i numerini della ver171 erano
    **identici** a quelli della ver166 (nessuna regressione), mancava proprio quello dei festivi.
  - **Ora**: sotto il giorno **rosso non domenicale, col contratto in piedi, senza un codice che
    lo copra già**, compare in piccolo la sua quota (`.teor-fest`, 9px dentro la griglia, blu
    `#1f4e82`): **`oreSett ÷ ggSett`**, la **stessa** quota di `festGoduteMese` (ver119: 38/6 =
    6,333; **non** monte/26), passata da `App` come prop `festQuota`. Suggerimento: «Festività
    goduta: vale X h … e concorre alle ore dovute del mese. Non erode il Tetto annuo.»
  - ⚠️ ~~**NON è cliccabile, di proposito**~~ — **SUPERATO dalla ver173 lo stesso giorno**:
    Christian ha deciso che le festività godute **erodono** il Tetto se erosive, quindi il
    numerino ora **è cliccabile** come quello delle assenze. Vedi la scheda 🎯 qui sopra.
  - ⚠️ **Niente doppio**: se il festivo porta già un codice (dati storici con `FEST`/`FERIE`
    sull'8 dicembre 2025) resta il numerino erosivo di prima e la quota festiva **non** compare —
    stessa esclusione di `festGoduteMese` (ver122). Chi **non ha la data di assunzione** non la
    vede (`inForceAt` falso), come già non entra in `festGoduteMese`: coerente, e sono le 4
    schede già segnalate.
  - **Provato in esecuzione** (`fest172`, **11/0**, banchi rigenerati): dicembre 2026 a 18 h/6 gg →
    quota **3,000** sotto 7·8·25·26 e pastiglia «4 gg = 12,000 h»; la FERIE del 14 tiene il suo
    3,006 erosivo; a 19 h con `FEST` scritto sull'8 → erosivo sull'8 e quota festiva **solo** su
    7·25·26 (3 gg = 9,500, coerente); senza data di assunzione → niente; **tabella del mese 2283px
    identica** alla ver171 congelata; zero errori di pagina. Non regressione: `collaudo171-tab`
    226/1 (lo 0,003 h noto), `tab168` 13/0 · `tab169` 9/0 · `graf155` 15/0 · `graf171` 18/0 ·
    `ver155` 18/0 · `verifica-ore` 10/10. Babel + `node --check`.

- 🔎 **COLLAUDO APPROFONDITO DEL CONTEGGIO DELLE ORE — 15/11/2026, sulla ver171, DATI VERI (backup
  del 04/11): NESSUN ERRORE DI CONTEGGIO** (richiesta di Christian: «collaudo approfondito …
  riconteggio indipendente per ogni dipendente»). Script nello scratchpad della sessione:
  `ric171.cjs` (seconda implementazione del motore, scritta da zero, **non** riusa il codice
  dell'app), `collaudo171-tab.cjs`, `collaudo171-co.cjs`, `collaudo171-pdf.cjs`, `graf171.cjs`.
  - **Tabellone dal vivo, 16 dipendenti × tutti i mesi con dati (205 schede-mese, gen 2025 → ott
    2026)**: per ciascuna, somma delle celle a video = TOT calcolato = riconteggio; ORE MESE,
    ORE CORRETTE DA DARE e TOT teorico = riconteggio; badge dei giorni non domenicali giusto in
    tutti i 22 mesi; **Risultato del mese** (ottobre 2026, i 2 compilati) = riconteggio al
    millesimo. **226 controlli superati, 1 scostamento di 0,003 h**: una scheda di agosto 2026 con
    una cella storica a 4 decimali («1.6666»): il TOT calcolato arrotonda a 2 decimali e il TOT
    teorico parte da lì. **Preesistente, immateriale, non toccato.**
  - **Costo orario «dai Riepiloghi», gen→ott 2026, 16 su 16**: «ore retribuite a cedolino ammesse»
    = Σ mese per mese del riconteggio (ordinarie a cedolino + supplementari), al centesimo; le
    quattro schede senza contratto nel periodo dicono «non calcolabile» (giusto).
  - **I due report A4 di ottobre 2026 con jsPDF vero**: mensilizzati — «Ore dovute», «Ore rese» e
    **SUPPLEMENTARE** = riconteggio per tutti, griglia P/AN/MAL = celle (36/9/9), 2 pagine, nessuna
    legenda; ord/extra — ordinario, ore corrette da dare, extra e rese = riconteggio per tutti.
    **13/13.**
  - **Grafica** (`graf171`, 390·1280·1700, Tabellone e Costo orario contro la ver170 congelata):
    nessuno scorrimento laterale, scritte <12,5px fuori dalle griglie identiche (solo «Modalità
    LOCALE», eccezione dichiarata), comandi <32px identici. **18/18.**
  - **Batteria storica (30 script) rieseguita sulla ver171, banchi rigenerati**: tutto ai numeri
    storici (`sc-dip-C` **107/0** sul banco 8201 con la ver170 congelata, `ic-fodip-A` 20/0 ·
    `ic-fodip-B` 21/0, `dip-backup` 13/0, `ver136us` 17/0 e `ver137us` 12/0 per l'import di USOINT).
    ⚠️ **Attese invecchiate, NON regressioni, verificate una per una**: `ver156` (1: la colonna
    SUPPLEMENTARE del report paghe segue la soglia della ver166 — confrontati i due PDF riga per
    riga, cambiano **solo** i tre supplementari), `ver159` (3) e `ver161` (1) (confrontano col
    costo/€/h congelato delle ver158/160, cambiato di proposito da ver166 e ver171), `sc-dip-B`
    (2: ver170 contro ver171, **costo identico in 16 su 16**, cambia solo il €/h di 4 schede =
    il denominatore della ver171). `sc-dip-A` 38/3 storici. **Da riallineare, non aggirare.**
  - 🟠 **Tre cose trovate e NON toccate (servono decisioni o dati di Christian)**:
    1. nel report paghe la colonna **«Ore dovute» è il monte fisso** (82,50) mentre il
       **SUPPLEMENTARE** è calcolato sulle **ore corrette da dare** (85,67): chi rifà il conto
       «rese + assenze − dovute» non ritrova il supplementare. Dicitura sua: **da decidere** se
       aggiungere la colonna «Ore corrette da dare» o rinominare;
    2. **conseguenza della regola ver166 misurata sui dati veri**: nel **febbraio 2026 (24 giorni
       non domenicali)** una full-time a 38 h che ha reso le 165 ore risulta con **+12,71 h** di
       supplementare (soglia 152,31); è la regola che ha dato lui, ma va **confermata**;
    3. **dati**: una scheda assunta il 15/09/2025 ha **590,8 h scritte da gennaio a giugno 2025**
       (fuori contratto: la soglia lì è 0 e le ore a cedolino 0 — già segnalato in ver129); una
       scheda assunta il 22/09/2026 ha **64 h in 8 giorni** su 15 h/sett (+43,96 h di
       supplementare nel Costo orario): o la data o le celle sono da controllare.
  - **Non verificato da qui**: Firebase vero (le prove girano con la finta Firestore / modalità
    locale) e il cedolino vero dell'ufficio paghe (fuori dall'app).

- 📌 **PROMEMORIA APERTO (Christian, 15/11/2026, «ricordami»)**: ora **il problema è far costruire
  il cedolino all'ufficio paghe**, perché **è il cedolino che ha le ore che servono per il
  rendiconto** (le ore retribuite ammesse: ordinarie − assenze pagate + supplementari, come definite
  nella ver171). L'app oggi gli dà il **Report PDF A4 mensilizz.** (presenze + SUPPLEMENTARE per
  persona) e il **Report ord/extra giornaliero**; se l'ufficio paghe avrà bisogno di un altro
  tracciato o di altre voci, va deciso **con Christian**. **Da tirare fuori al momento giusto**, non
  prima.

- 🧾 **IL COSTO ORARIO SI DIVIDE PER LE ORE A CEDOLINO, MESE PER MESE** (ver171, 15/11/2026,
  richiesta di Christian con parole sue: «noi incassiamo le ore che risultano retribuite a
  cedolino, quindi il costo va definito in base a quelle, mese per mese … il cedolino uscito
  potrebbe non dire l'effettivo reso, vedi il caso di ottobre 2026 che ha 27 giorni, ma il cedolino
  riporta il lavoro di 26». E la definizione, sua: «**le ore retribuite a cedolino ammesse in
  rendicontazione sono solo quelle ordinarie e supplementari scritte a cedolino: ordinarie 82,50
  (i 26 giorni) MENO la malattia e le altre assenze pagate dentro quegli 82,5, PIÙ le supplementari
  (il Risultato del mese)**»).
  - 🔑 **Il DENOMINATORE del Costo orario «dai Riepiloghi» non è più le ore RESE ma le ore A
    CEDOLINO**, calcolate **mese per mese** e sommate:
    **ordinarie a cedolino** = ore da pagare fisse del mese (il monte, pro-rata se il mese è parziale)
    − assenze retribuite − permessi retribuiti − festività godute − le eventuali **ore in meno**
    trattenute; **a cedolino** = ordinarie a cedolino + **supplementari** (le «in più» del mese).
    Algebricamente = ore rese − (ore corrette da dare − monte): in un mese da **26** giorni coincide
    con le ore rese, in uno da **27** vale una quota di giorno **in meno**, in uno da **25** una quota
    **in più**. È esattamente lo scarto che Christian vede fra Tabellone e cedolino.
  - **Il NUMERATORE non cambia**: il costo del mese comprendeva già le supplementari al +27% e i
    contributi su tutto; `oreSuppPeriodo` e `calcCosto` sono **invariati** nel conto. **«A mano»** e
    **«Teoriche»** **non sono toccate**.
  - **Nel codice**: `oreSuppPeriodo` aggiunge a ogni riga `monteP`, `ordCed`, `ced`; funzione nuova
    **`oreCedolinoPeriodo(state,dp,pairs,escludi,sottoSoglia)`** → `{ore, ord, supp}`, usata in
    `datiCosto` (`o.oreCed`, `o.oreManuali = o.oreCed.ore`) e **nei pezzi** (ver84). `oreRendPeriodo`
    (le ore rese) resta e si vede ancora a video (`o.oreDaRiep`). L'**export Excel** del Costo orario
    scrive in «ORE RENDICONTATE» il nuovo denominatore (legge `H38`), senza toccare il codice.
    ⚠️ Un mese **senza dati** nel Tabellone vale **0** ore a cedolino (come valeva 0 di ore rese).
    ⚠️ **Arrotondamento coerente**: ordinarie e supplementari di ogni mese si arrotondano al
    centesimo **prima** di sommarle, così la riga del mese, il totale della tabella e la frase
    «ordinarie + supplementari» tornano fra loro (sul caso vero: 57,12 + 41,22 = **98,34**; il
    Tabellone dice 41,215 → è mezzo centesimo, dichiarato).
  - **A video** (dicitura presa dalle parole di Christian): nella riga «Dai Riepiloghi…» compare
    «**ore retribuite a cedolino ammesse in rendicontazione: 98,34 h** (ordinarie a cedolino 57,12 +
    supplementari 41,22): sono queste le ore che dividono il costo»; la tabella «Le ore in più, mese
    per mese» ha **due colonne nuove**, «Ordinarie a cedolino» e «A cedolino», con i totali, e una
    riga di spiegazione sotto. ⚠️ **La pastiglia «costo orario rispecchiante l'effettivo» NON è stata
    toccata** (è una dicitura di Christian): ora rispecchia le ore **a cedolino**, non più le ore
    rese — **da chiedergli** se tenerla, cambiarla o toglierla.
  - 🔴 **CONSEGUENZE SUI DATI VERI, misurate con `nr153` (16 dipendenti, ver150 contro oggi)**:
    il **costo** cambia **solo** nelle 10 schede della ver159 (TFR), come prima; le **ore** e il
    **€/h** cambiano quasi ovunque, **di proposito** e di poco nei casi normali (706,75 → 706,76 ·
    439,50 → 442,68 · 347,50 → 341,32). E **due cose storte si sono raddrizzate da sole**, perché le
    ore a cedolino si contano **solo nei mesi in cui il contratto è in piedi** (`meseFrazione`),
    mentre le ore rese contavano **qualunque cella** del periodo:
    1. la scheda con «dati su 10 mesi del 2025 ma assunta da 4» (incoerenza **già segnalata** nella
       ver129) passava da **891,33 h → 6,63 €/h** (un numero assurdo) a **296,91 h → 19,78 €/h**;
    2. quattro schede che nel 2025 **non erano in forza** ma avevano celle scritte davano
       «250 € / 1,40 €/h» (la sola formazione divisa per ore fuori contratto): ora dicono
       «**non calcolabile**» (ver96), che è la verità.
    ⚠️ Sono **dati da sistemare a mano** (date della scheda), già noti: il codice non li ha toccati.
  - **Provato in esecuzione** (banchi rigenerati DOPO la modifica): `co171` **13/0** dal vivo — caso
    vero di ottobre (19 h, 8 MAL, sabati AN, 101,5 rese): ore rese ancora **101,50** a video, ore a
    cedolino **98,34 = 57,12 + 41,22**, **€/h = costo ÷ 98,34** al centesimo (17.240,09 ÷ 98,34 =
    175,33), riga di ottobre «41,22 · 57,12 · 98,34», intestazioni e spiegazione presenti; caso a 6
    giorni (18 h, 3 h/gg): ottobre 27 gg → rese 81, a cedolino **78,00** (−3,01); novembre 25 gg →
    rese 75, a cedolino **78,01** (+3,01: 26 giorni pagati − 0,15 in meno), totale 156,01 contro
    156,00; zero errori di pagina; e la **ver170 congelata** che divideva per 101,5 (169,85 €/h <
    175,33). Batteria: `co170` 10/0 · `tab168` 13/0 · `tab169` 9/0 · `ordextra-test` 46/0 ·
    `verifica-ore` 10/10 · `ver160` 27/0 · `ver162` 11/0 · `graf155` 15/0 · `sc-dip-A` 38/3
    (storici) · `nr153` **7/0** dopo l'aggiornamento dell'attesa. Babel + `node --check`.
    ⚠️ **`nr153` aggiornato, non aggirato**: pretendeva ore e €/h identici fuori dalle 10 schede
    della ver159; ora pretende il **costo** identico fuori da quelle 10 e **ore diverse** in almeno
    10 schede (il cambio voluto). Tre attese del **mio** `co171` erano sbagliate (avevo contato 72 ore
    a novembre invece di 75, e la riga della tabella letta con `innerText` si spezzava): corrette.
  - ⚠️ **Limite da ricordare**: il €/h su un **mese solo** resta sovrastimato (ferie non godute,
    scheda ⚖️ del 05/11) e resta **non modellata** la trattenuta dei giorni singoli non retribuiti
    (ver170). La definizione di «ore a cedolino» è quella data da Christian: se il cedolino vero
    dovesse scrivere le ore in un altro modo, va corretta **con lui**.

- 🧊 **IL MESE NON PAGATO SI SCRIVE `ASP 0h`, E IL COSTO ORARIO LO RICONOSCE** (ver170, 15/11/2026,
  catena di Christian: «AN è il sabato o un giorno in cui non ha lavorato recuperando l'assenza
  altrove in settimana o nel mese. **Un mese non pagato è AN??**» → «Di fatto il mese non pagato è
  un'aspettativa» → «**Teniamo ASP 0h**»).
  - 🔑 **I due significati di `AN` si separano**: `AN` = **solo** il sabato / giorno non lavorato con
    le ore recuperate altrove (conta nelle ore corrette da dare, non copre, nessuna trattenuta: il
    mese compensa — ver167). Il **mese non pagato** (part-time verticale ciclico, luglio/agosto) si
    scrive **`ASP 0h`** («Aspettativa non pagata», già esistente, `pay:false`). Nel Tabellone un mese
    tutto `ASP 0h` dà Risultato **−tutte le ore corrette da dare** (misurato: ottobre 15 h/sett →
    **−67,64**), cioè «tutto da trattenere» = nessuna busta: **è la descrizione giusta**, non un
    difetto. ⚠️ Nei mesi **prima di ottobre 2026** il riquadro non compare (`BM_DAL_YM`, preesistente).
  - **La regola ver112 segue**: `meseTuttoAN` scatta ora se **tutti** i giorni compilabili sono
    **non retribuiti** (`pay:false`: `ASP 0h`, `ASS.ING`) **oppure `AN`**. Il nome della funzione e le
    sue **4 chiamate** (mesi pagati, mesi senza rapporto, due conteggi degli scatti) **non cambiano**.
    ⚠️ `AN` resta nella regola **di proposito**: i **5 mesi veri** già segnati tutto AN (luglio/agosto
    2026 di tre persone) continuano a valere «non pagati» finché Christian non li ricodifica in
    `ASP 0h` («Compila veloce» con `ASP 0h` su tutto il mese). **Nessun dato è stato toccato.**
  - 📝 **Una dicitura adattata**, nella riga «Mesi non pagati» della scheda Costo orario: «sono tutti
    «AN»» → «sono tutti **non retribuiti (ASP 0h / ASS.ING / AN)**». Era una frase **scritta da
    Claude nella ver112**, e con il mese in `ASP 0h` sarebbe diventata falsa. Il resto della frase
    («non sono pagati (nessuna busta paga), quindi sono fuori da stipendio, ratei, cedolini e
    festività. Il rapporto però resta in piedi…») è **identico**.
  - ⚠️ **Limite dichiarato, preesistente**: il Costo orario **non modella le trattenute dei giorni
    singoli** — un `ASP 0h` o `ASS.ING` isolato abbassa le ore rese ma lo stipendio del mese resta
    conteggiato pieno. Scala solo il **mese intero** non retribuito. Se Christian vorrà il pro-rata
    (stipendio − giorni non retribuiti × 1/26) è un'altra richiesta.
  - **Provato in esecuzione** (`co170`, **10/0**, banchi rigenerati): 15 h/sett, 12 mesi del 2026,
    **luglio tutto `ASP 0h`** e **agosto tutto `AN`** → «in forza per **10,00** mesi», **10 cedolini**,
    riga «Mesi non pagati: Luglio 2026, Agosto 2026 — sono tutti non retribuiti (ASP 0h / ASS.ING /
    AN)…»; luglio tutto `ASS.ING` → idem 10,00; luglio lavorato → **11,00** (la vecchia regola AN
    regge); Tabellone ottobre tutto `ASP 0h` → **−67,6xx**; zero errori di pagina; e la **ver169
    congelata** che contava luglio `ASP 0h` come **pagato** (11,00 mesi). Batteria: `tab168` 13/0 ·
    `tab169` 9/0 · `ordextra-test` 46/0 · `verifica-ore` 10/10 · `nr153` 6/0 · `ver160` 27/0 ·
    `ver162` 11/0 · `graf155` 15/0 · `sc-dip-A` 38/3 (storici). Babel + `node --check`.
    ⚠️ Un'attesa **mia** era sbagliata (cercavo il Risultato del mese a **luglio** 2026, che sta prima
    di `BM_DAL_YM`): spostata su ottobre, non aggirata.

- 🎯 **LE ASSENZE NON RETRIBUITE NON ERODONO PIÙ IL MASSIMALE** (ver169, 15/11/2026, decisione di
  Christian con parole sue: «**l'assenza non retribuita AN o ASS ING non deve erodere il massimale:
  la correzione tocca anche ASP 0h**»).
  - **Com'era**: `isAbsCell` (ver77) diceva «erosiva» per **ogni** codice tranne `--` e `AN`, quindi
    `ASP 0h` (dal 2026) e `ASS.ING` (ver168) consumavano il Tetto annuo e alzavano il TOT teorico,
    e sotto la cella c'era il numerino cliccabile erosiva/non erosiva.
  - **Ora**: `isAbsCell` esclude anche i codici **`pay:false`** (una condizione in più), e il
    numerino sotto la cella (`isCovAbs`) **usa la stessa funzione**: era una copia della condizione,
    ora c'è un **punto unico**. Erode **solo l'assenza retribuita** (ferie, malattia, permessi…).
    `AN` e `--` erano già fuori. **Nessun altro calcolo toccato**: `copreOre`, `assMese`,
    `bancaMeseA`, il Costo orario e i report non passano da `isAbsCell`.
  - ⚠️ **Sui dati veri non cambia niente oggi**: nel backup del 04/11 non c'è **nessuna** cella
    `ASP 0h` (già misurato in ver151) e `ASS.ING` è nato ieri.
  - **Provato in esecuzione** (`tab169`, **9/0**, banchi rigenerati): su un mese con `ASS.ING`,
    `ASP 0h`, `FERIE` e 8 `MAL` — **nessun numerino** sotto ASS.ING e ASP 0h, numerino **presente**
    sotto FERIE e MAL; TOT teorico **108,558** = 80 rese + 9 giornate retribuite × 3,1731; Tetto
    annuo «Già usate» **108,558**; zero errori di pagina; e la **ver168 congelata** che dava
    numerini su tutte e due e **114,904**. Batteria: `ordextra-test` 46/0 · `verifica-ore` 10/10 ·
    `tab167` 11/0 · `tab168` 13/0 · `ver153` 41/0 · `ver154` 41/0 · `graf155` 15/0 · `nr153` 6/0 ·
    `sc-dip-A` 38/3 (storici). Babel + `node --check`.
    ⚠️ In `tab168` il controllo T9 **documentava il comportamento chiuso oggi** (teorico 122,558):
    ora pretende **119,385**. E in `tab167`/`tab168` la targhetta era scritta a mano: ora si legge
    da `APP_VER`. **Aggiornate, non aggirate.**

- 🟧 **CODICE NUOVO `ASS.ING` — ASSENZA INGIUSTIFICATA, NON RETRIBUITA** (ver168, 15/11/2026,
  domanda di Christian: «se c'è veramente un giorno in cui non ha voluto lavorare e non ha chiesto
  ferie?» → sua risposta «**Ok Ass ing, Nu\***»).
  - **Perché serviva**: l'app non aveva un codice per l'assenza ingiustificata. Le due vie possibili
    erano la **cella vuota** (indistinguibile da «non ancora compilato», e invisibile nei report) e
    **`ASP 0h`** (che vuol dire un'altra cosa: aspettativa). Sigla e dicitura **scelte da Christian**.
  - **Che cos'è nel codice**: una riga in `CODICI`, `{ c:"ASS.ING", l:"Assenza ingiustificata",
    pay:false, bg:"#F4B183" }`, dopo `ASP 0h`. **Niente altro è stato toccato**: `CODE_SET`,
    `CODE_UP`, `CODE_PREFIX` (si batte anche «ass.ing» minuscolo), la tendina della cella, «Compila
    veloce», `copreOre` (`pay:false` → **non copre**), `assMese` (finisce fra le **Non retribuite**),
    le colonne in giorni del report paghe e la terza colonna del report ord/extra derivano **tutti**
    da `CODICI`. ⚠️ Il colore `#F4B183` (arancio chiaro) l'ha scelto Claude: è l'unica cosa non sua.
  - 🔑 **Come si comporta, e perché è la risposta alla domanda**: il giorno con `ASS.ING` è un giorno
    **dovuto e non coperto**. La soglia delle ore corrette da dare **non cambia** (85,67: il giorno
    era dovuto, a differenza del sabato AN), ma **niente copre la quota**: nel Tabellone il Risultato
    del mese scende delle ore che quel giorno avrebbe dato (**+41,215 → +33,715** sul caso vero con
    il lunedì 12 da 7,5 h), e se a fine mese si finisce sotto la soglia il Risultato diventa negativo
    = ore da **trattenere**. Nel report ord/extra: nessun ordinario quel giorno, «ASS.ING» nella
    terza colonna, ordinario del mese **82,50** e «**mancano 3,17 h (ha lavorato meno)**», in calce
    «ASS.ING 1 gg (non retrib.)». È la stessa trattenuta che l'app fa già per `ASP 0h`.
  - ✅ **CHIUSO dalla ver169** (era segnalato come preesistente): `isAbsCell` (ver77) considerava
    **erosiva** ogni cella con un codice tranne `--` e `AN`, quindi `ASS.ING` — come già `ASP 0h` —
    consumava il Tetto annuo (misurato: 122,558). Vedi la scheda 🎯 qui sotto.
  - **Provato in esecuzione** (banchi rigenerati DOPO la modifica): `tab168` **13/0** dal vivo
    (battendo «ass.ing» la cella diventa `ASS.ING` col colore `rgb(244,177,131)`; Risultato
    +41,215 → **+33,715**; soglia **85,67** invariata; «Non retribuite: ASS.ING 1 gg = 3,173 h»; TOT
    94,00; nessuna fascia «scritte non riconosciute»; «Compila veloce» lo accetta; zero errori di
    pagina; e nella **ver167 congelata** «ass.ing» **non entra**); `ordextra-test` **46/0** jsPDF
    vero (nuovo scenario **D**: lunedì 12 ASS.ING → «12 lun ASS.ING», ordinario 82,50, mancano 3,17,
    extra 49,58, rese 94,00, calce «ASS.ING 1 gg (non retrib.)»); `verifica-ore` **10/10 SUPERATO**
    (nuovo **S10**, al centesimo); `ver153` **41/0** · `ver154` **41/0** (report paghe) · `graf155`
    **15/0** · `ver160` **27/0** · `nr153` **6/0**. Babel + `node --check` superati.
  - 🔢 **Il numero di schema del backup NON cambia**: è un valore in più ammesso nelle celle, la
    forma dei dati è identica. Un backup vecchio letto da questa versione non ne ha; uno nuovo letto
    da una versione vecchia mostrerebbe quelle celle in **rosso** come «scritta non riconosciuta»
    (ver101), senza perderle.

- 🔵 **I SABATI «AN» CONTANO FRA I GIORNI NON DOMENICALI DELLE ORE CORRETTE DA DARE** (ver167,
  15/11/2026, decisione di Christian prima del «main», con parole sue: «**I sabati AN contano fra i
  "giorni non domenicali" delle ore corrette da dare. Il sabato è lavorativo anche se nell'effetto
  si fanno 0 ore**»).
  - 🔴 **Il difetto, trovato guardando il VERO di una dipendente a ottobre 2026** (part-time 19 h su
    **5 giorni**, sabati segnati `AN`, 8 MAL, 101,5 h rese): la ver166 **escludeva** dai giorni non
    domenicali le celle `AN` e `--`, quindi per lei contava **23-24 giorni** invece di 27 e la soglia
    scendeva a **72,98 / 76,15 h**, cioè **sotto il monte fisso (82,50)**: lo straordinario risultava
    **+53,90 h** solo perché i sabati liberi erano segnati come tali. Con la definizione di Christian
    («82,5/26×27») la soglia è **85,67** e lo straordinario **+41,21** (= 101,5 + 8 × 3,1731 − 85,67).
    ⚠️ Il difetto non toccava chi lavora su 6 giorni (nessun AN): per quelli ver166 e ver167 danno
    gli **stessi numeri** (verificato: scenari S1-S7 e A/B identici).
  - **La correzione, una riga**: `giorniRetribuibiliInForza` conta **tutti** i giorni non domenicali
    in forza, qualunque codice portino. ⚠️ Il parametro `rec` resta nella firma per non toccare le
    chiamate, ma **non viene più letto**: la soglia **non dipende più da cosa c'è scritto nel mese**
    (misurato: con il sabato 3 `MAL` o `AN` la soglia è identica, 85,67 — S8 e S9).
  - **Nel report ord/extra** il giorno `AN` (o un riposo `--` infrasettimanale) in forza è ora un
    giorno **lavorativo a 0 ore**: copre la sua quota come un'assenza retribuita (`ripAN`), così la
    colonna Ordinario somma esatta alle ore corrette da dare (**85,67**), senza scaricare nessun
    residuo sull'ultimo giorno e **senza** il falso «mancano 12,69 h (ha lavorato meno)» che la
    ver166 avrebbe scritto. A video: «3 sab · 3,17 · · AN».
  - **Provato in esecuzione, tutto sui banchi rigenerati DOPO la modifica**: `ordextra-test`
    **38/0** (jsPDF vero; nuovo scenario **C** coi sabati AN: soglia 85,67 su 27 giorni, sabato AN
    3,17 + «AN», ordinario 85,67, nessun «mancano», rese 101,50, nessun residuo scaricato);
    `verifica-ore` (riconteggio indipendente) **9/9 SUPERATO**, con i nuovi **S8** (sabati AN) e
    **S9** (sabato 3 MAL: soglia identica); `tab167` **11/0** dal vivo: badge 27, pillola **85,67**,
    Risultato del mese **+41,215**, TOT 101,50, MAL 8 gg = 25,385 h, Costo orario **41,22 h**
    aggiuntive (stessa soglia), pastiglia «rispecchiante» presente, e il **confronto diretto con la
    ver166 congelata** che dava 72,98 / +53,905. Grafica: pillola 12,5px, badge 15px, zero scritte
    sotto i 12,5px fuori dalle griglie. Babel + `node --check` superati.
    ⚠️ Nel report l'extra dello scenario C è **53,91** contro i 53,90 del riconteggio: è la somma
    per giorno arrotondata a **3 decimali** (ver163), mezzo centesimo, **preesistente** e dichiarato.
  - **Batteria**: `graf155` 15/0 · `ver160` 27/0 · `ver162` 11/0 · `nr153` 6/0 · `sc-dip-A` 38/3
    (i tre storici). ⚠️ **`ver161` passa a 27/1**: il controllo «con gli elenchi vuoti il costo è
    identico alla ver160» **non è più vero dalla ver166/167**, perché il Costo orario «dai
    Riepiloghi» usa la soglia delle ore corrette da dare e nei mesi da 25 o 27 giorni le
    supplementari cambiano di poco (es. 14.369,00 → 14.340,35 €): è il cambio **voluto**, da
    **riallineare, non aggirare**, insieme a `ver151`/`ver152`/`ver156`/`ver146`/`ver147`.
  - ⚠️ Il vero di quella dipendente **non è nel repository**: il backup del 04/11 sta solo nello
    scratchpad della sessione; lo scenario S8/C è **anonimizzato** («PROVA SABATIAN»).

- 🟨 **«ORE CORRETTE DA DARE» = LA SOGLIA DELLO STRAORDINARIO, APPLICATA OVUNQUE** (ver165 e
  ver166, 14-15/11/2026, catena di richieste di Christian). **È il cambio più importante del
  motore dopo mesi.**
  - 🔑 **La regola nuova, con parole sue**: le ore che un dipendente deve davvero rendere in un
    mese non sono il monte fisso, ma **monte ÷ 26 × (giorni del mese NON domenicali)**. Esempio
    suo: monte 82,5 h (inteso su 26 gg), mese da 27 gg → 82,5/26×27 = **85,67**. Le chiama
    **«ore corrette da dare»** (dicitura SUA, 15/11). Lo **straordinario** è **solo** ciò che
    supera questa soglia: «se faccio 84 ore a ottobre non c'è straordinario; se ne faccio 87 ce
    ne sono 1,33» (confermato da lui).
  - 🧮 **In pratica la quota giornaliera passa da `oreSett/ggSett` a `monte/26`** (cioè
    **`quotaGiorno`**, la stessa già usata per le assenze), così **quota × giorni non domenicali
    = ore corrette da dare** esatto, e sparisce lo "scarto" dei mesi lunghi.
  - **ver165 — a video, nel Tabellone** (richieste: «dammi i giorni del mese non domenicali, ott
    27 nov 25» e «indicami per ogni dipendente le ore corrette da dare»):
    - **badge giallo** nella fascia del Tabellone: **«N giorni (no domeniche)»** = giorni del
      mese tolte **solo** le domeniche (i festivi infrasettimanali SI contano). Funzione
      **`giorniNonDomenica(y,m)`**. Ott **27**, nov **25**. Misurato: 15px, nessuna sovrapposizione.
    - **pillola per dipendente** accanto a «ORE MESE»: **«ORE CORRETTE DA DARE: 85,67»** (gialla,
      12,5px). Funzioni **`giorniRetribuibiliInForza(dp,y,m,rec)`** (non domenica, in forza;
      ⚠️ in ver165/166 escludeva **AN e `--`**, **dalla ver167 li CONTA** — vedi la scheda 🔵 qui
      sotto) e **`oreRetribuibili(dp,y,m,rec)`** = quotaGiorno × quei giorni. ⚠️ Nel codice la funzione si chiama ancora `oreRetribuibili` (interno); la
      **dicitura a video** è «ore corrette da dare».
    - Così il Tabellone mostra per ognuno le **tre** cose: **ORE MESE** (ore da pagare fisse =
      monte), **ORE CORRETTE DA DARE** (la soglia), **Risultato del mese** (lo straordinario).
  - **ver166 — il motore, OVUNQUE** (sue risposte: «ovunque, anche Tabellone e Riepiloghi» e
    «correggi il costo orario»):
    - 🔴 **`bancaMeseA`** (il «Risultato del mese», e con lui Query→Straordinario, Riepiloghi,
      colonna SUPPLEMENTARE del report mensilizzati): la soglia **non è più `monteFissoMese` ma
      `oreRetribuibili`**. Una riga: `return R2(eff - oreRetribuibili(dp,y,m,rec),3)`.
      `eff = rese + coverAbsHours + festOreMese + permOreMese.pagate`, **invariato**.
    - 🔴 **Report ord/extra** (`esportaPDFOrdExtra`): quota = `quotaGiorno`, soglia dell'ordinario
      = `oreRetribuibili`; l'ordinario raggiunge le «ore corrette da dare», lo straordinario è solo
      l'eccedenza della quota del giorno (senza compensazione). Tolto il vecchio pro-rata a giorni
      di calendario.
    - 🔴 **Costo orario** (`oreLavorabiliMese`): `Math.max(0, oreRetribuibili(dp,y,m,rec) - ass -
      perm - fest)` invece di `monteFissoMese*fr - ...`. Così le **supplementari del Costo orario**
      usano la **stessa soglia** dello straordinario del Tabellone. ⚠️ Solo il percorso **dai
      Riepiloghi** (quello vero); «a mano» e «teoriche» restano sulla formula a settimane (stime),
      non toccati. ⚠️ Era nell'elenco delle cose da non toccare: fatto **solo** su sua richiesta
      esplicita del 15/11.
    - 🟢 **Pastiglia «costo orario rispecchiante l'effettivo»** (dicitura di Christian, 15/11) sotto
      il €/h nella scheda del Costo orario: compare **solo** con le ore «dai Riepiloghi» (dati veri
      del Tabellone), sparisce con «a mano»/«Teoriche». Christian ha confermato: con dati reali a
      Tabellone il Costo orario deve **rispecchiare** (soglia = ore corrette da dare), non il monte
      fisso — sul lungo periodo le due basi quasi coincidono, sul breve «rispecchiante» è più
      corretto. Misurato: presente con Riepiloghi, assente con Teoriche, zero errori.
  - 🔴 **CONSEGUENZA DICHIARATA, e misurata dal vivo**: lo straordinario di uno stesso lavoro
    **cambia col numero di giorni del mese**. Persona 19h/sett, **90 h rese, nessuna assenza**:
    | | VECCHIO (monte fisso 82,5) | NUOVO (ore corrette da dare) |
    |---|--:|--:|
    | Ottobre (27 gg) | +7,50 | **+4,33** (90 − 85,67) |
    | Novembre (25 gg) | +7,50 | **+10,67** (90 − 79,33) |
    ⚠️ L'esempio del 06/11 («165, 172 rese, 2 festività → **19,6666**») resta vero **solo nei mesi
    da 26 giorni non domenicali**; negli altri cambia. È voluto.
  - ⚠️ **Nei mesi lunghi (27 gg) chi è presente ogni giorno e scrive ore "tonde" (3,00) risulta
    0,16 h SOTTO** la soglia, perché la quota è `monte/26` (es. 3,006), non 3,00 tondo. È corretto,
    ma spiega i piccoli «mancano 0,16 h» in quei mesi.
  - 🐞 **Due difetti preesistenti chiusi nel report al passaggio**: senza data di assunzione il
    monte era creduto pieno (ora i giorni fuori contratto non contano); assunzione/cessazione a
    metà mese ora riproporziona (le ore scritte fuori dal periodo di contratto non contano).
  - **Provato in esecuzione**: report ord/extra **23/23 jsPDF vero**; **riconteggio indipendente
    7/7** al centesimo (seconda implementazione scritta da zero, confronto sul PDF vero) su casi
    pieno/parziale/ferie+malattia/festività/ASP/assunzione a metà/cessazione a metà; `bancaMeseA`
    misurato dal vivo (ott +4,33, nov +10,67); Costo orario supp **8,65 = 180 − 171,35**, identico
    allo straordinario del Tabellone per lo stesso caso; grafica badge/pillola **0 scritte sotto
    12,5px**.
  - ⚠️ **Batteria**: i falliti di `ver151` (9), `ver152` (1), `ver156` (1), `ver146`, `ver147`,
    `nr153` sono **tutti il cambio-straordinario/costo ATTESO** (confrontavano col monte fisso di
    ver150); **vanno aggiornati ai nuovi valori verificati, non aggirati**. `sc-dip-A` resta 3/3
    storici; `sc-dip-C` richiede il banco di confronto sulla **8201** (fragilità del banco).
  - ⚠️ **Il Costo orario resta su una soglia diversa SOLO nei percorsi "a mano" e "teoriche"**:
    se un giorno li vuoi allineati, serve rifare la formula a settimane (O8).

- 🧾 **TERZO REPORT A4 PER LE PAGHE: ORDINARIO / EXTRA GIORNALIERO** (ver163, 14/11/2026,
  richiesta di Christian: «un pdf a4 che ci dica **giornalmente** quanto è ordinario e quanto
  extra, due colonne per ogni dipendente. X deve fare 18 ore settimanali = 3 ore al giorno
  (6 giorni lavorativi): se nel giorno fa 4 ore, 3 ordinarie e 1 extra. Al termine il totale ore
  rese e le altre cose (gg ferie etc.)». Sue scelte: **nessuna compensazione**, **terza colonna
  per le assenze/permessi**, **tutti i dipendenti in forza**, **A4 verticale, più fogli se
  servono**).
  - **Nuova funzione `esportaPDFOrdExtra(state, pairs)`** (accanto a `esportaPDFMens`), nuovo
    pulsante **«🖨️ Report PDF A4 ord/extra»** e il ramo in `onGenera` dell'`ExportModal`. **Un
    foglio A4 verticale per ogni dipendente** in forza nel mese con dati.
  - **Quota giornaliera ordinaria = `oreSettAt(dp,y,m) / ggSettDi(state,dp)`** (18 ÷ 6 = 3, il
    suo esempio — NON `quotaGiorno`=monte/26, che è la quota delle assenze). Per ogni giorno
    **lavorato**: `ordinario = min(ore, quota)` · `extra = max(0, ore − quota)`.
  - 🔑 **NESSUNA COMPENSAZIONE** (scelta di Christian): l'extra è la **somma dei singoli giorni**,
    un giorno sotto quota non toglie extra agli altri. ⚠️ **Perciò il totale extra è DIVERSO (più
    alto) dal «Risultato del mese»/`bancaMeseA` del Tabellone**, che invece compensa (rese +
    assenze − monte, sul mese): sono **due numeri per due scopi diversi**. `bancaMeseA` NON è
    stata toccata.
  - **Tre colonne**: *Giorno · Ordinario (h) · Extra (h) · Assenze / permessi*. La terza porta il
    **codice del giorno pieno** (FERIE, MAL, FEST, R, AN, «festivo»…) **e i PERMESSI ORARI** a
    ore («perm 1,00 h EXF») — scelta di Christian: i permessi EXF a ore stanno **lì**, non in
    ordinario/extra, perché sono ore **pagate ma non lavorate**. «Ore effettivamente rese» =
    **solo** ordinario + extra. Domeniche/festivi: riga rosata con «R».
  - **In calce** (dai motori esistenti, non toccati): *Ore effettivamente rese = ordinario +
    extra*, *Assenze del mese* per voce (da `assMese().cop.perCod`/`nonRetr.perCod`/`festngCelle`),
    *Festività godute* (`festGoduteMese`), *non godute* (`contaFestivita().non`), *Riposi*
    (`assMese().riposi`), *Permessi orari retribuiti* (`permOreMese().pagate`).
  - ⚠️ **Nessun calcolo esistente è stato toccato**: il report **legge** (`parseHour`, `assMese`,
    `oreSettAt`, `ggSettDi`, `festGoduteMese`, `permOreMese`, `contaFestivita`) e disegna. I due
    report PDF che c'erano (`esportaPDF` storico, `esportaPDFMens`) sono **invariati**.
  - ⚠️ **Diciture nuove, scritte da Claude**, su autorizzazione esplicita di Christian: il nome del
    pulsante, l'intestazione «Assenze / permessi», la riga della quota e quelle in calce.
  - **Provato in esecuzione con jsPDF VERO** (`ordextra-test.cjs`, banco 8300, **14 controlli su
    14**, zero errori di pagina): caso quota 3 h — giorno 4h → **3,00 ordinario + 1,00 extra**,
    2h → 2,00 e niente extra, 6h → **3,00 + 3,00**; **FERIE** nella terza colonna, **permesso EXF
    1,00 h** nella terza colonna; **TOTALE 8,00 / 4,00**; **ore rese 12,00 (ord 8,00 + extra
    4,00)**; in calce FERIE 1 gg e Permessi orari 1,00 h; **una pagina per dipendente**.
    ✅ **Non regressione misurata**: i due PDF esistenti (mensilizzati e storico) si generano
    ancora, zero errori.

- 🎨 **CORNICI AI BOX, TITOLI EVIDENZIATI, BORDO VERDE E LA TENDINA DEL RIMBORSO** (ver162,
  13/11/2026, cinque richieste di Christian nella stessa giornata). **Intervento quasi tutto di
  aspetto; una sola cosa tocca un calcolo** (il rimborso), dichiarata qui sotto.
  - 🖼️ **Le sezioni dell'anagrafica hanno una CORNICE.** Prima erano separate solo da una riga
    sotto il titolo e sembravano attaccate. Ora ogni sezione è un **riquadro**: quelle «dati» in
    alto bianche con bordo grigio, i box azione in fondo (Trasformaz./proroghe, Monte ore,
    Mensilizzazione, Massimali, Colore) con la **loro** tinta, bordo 1,5px e un'ombra leggera.
    ⚠️ **I colori scelti da Christian NON sono stati cambiati**: cambia solo che adesso sono
    incorniciati.
  - 🔠 **I TITOLI dei box sono più grandi ed evidenziati** (richiesta: «aumenta pt carattere»):
    **15,5px in grassetto su una banda colorata** (ambra per le sezioni «dati», la tinta del box
    per quelli azione). I sotto-titoli interni (`etich` di `SchedaContratto`) passano da 11 a
    **12,5px** e gli aiutini da 11,5 a 12,5px, così titolo > sotto-titolo > testo si distinguono
    (gerarchia tipografica, e rientra nel minimo del §10.6).
  - 🟢 **IL BORDO FUCSIA DIVENTA VERDE ELETTRICO `#47b82a`** (richiesta: prima «sostituisci le
    cornici fucsia con il verde elettrico», poi il tono preciso «#47b82a»). Il bordo delle
    caselle «in itinere» (ver159) e la legenda passano dal fucsia `#c026d3` al verde.
    ⚠️ **La legenda ora dice «bordo verde»** (era «bordo fucsia»): è l'unica dicitura cambiata di
    conseguenza. ⚠️ **Il `#c026d3` del TABELLONE (numeri del weekend) NON è stato toccato**: è
    un'altra cosa. ⚠️ Nei test `ver159`, `ver160`, `ver161` l'attesa del colore fucsia e del
    testo «bordo fucsia» è stata **aggiornata al verde, non aggirata**.
  - 🔁 **LA TENDINA DEL RIMBORSO: Forfait / Mensile, e i mesi se Mensile** (richiesta:
    «tendinizza … due voci: forfait / mensile. Se mensile, chiedi i mesi» → «ok facoltativa»).
    «Rimborso: come si conta» non è più un campo a testo libero ma una **tendina vera** con due
    voci: **Forfait** (una volta sola) e **Mensile** (al mese). Scegliendo **Mensile** compare la
    casella nuova **«Rimborso — per quanti mesi»** (bordo verde, *facoltativa* per decisione di
    Christian): scritta, l'importo si moltiplica per quei mesi; **vuota, vale per i mesi del
    periodo** come faceva «al mese», così i dati già inseriti non cambiano.
    - 🧮 **È l'unica modifica a un CALCOLO**: `J34`. `secco` → una volta sola; mensile con mesi
      fissi → `importo × mesi` (una volta sola, non spalmato a blocchi); mensile vuoto →
      `importo × mesi del periodo` come prima. Nel conto a blocchi (ver84) il forfait e il
      mensile a mesi fissi si applicano **una volta sola** (`res.J34 = o.res.J34`).
    - 🔑 **Compatibilità**: i vecchi valori «al mese» → **Mensile**, «secco (una volta sola)» →
      **Forfait**; il mapping di `datiCosto` riconosce sia `forfait` sia il vecchio `secco`.
      Campo nuovo **`dp.ana.kmMesi`**, in ANA_ITINERE (verde). **Numero di schema invariato.**
    - **Misurato** (`ver162.cjs`, **11/11**): rimborso 100 €, periodo 10 mesi → Mensile vuoto
      **1.000,00**, Forfait **100,00**, Mensile × 3 **300,00**, Mensile × 24 **2.400,00** (oltre
      il periodo). Più il verde `rgb(71,184,42)`, le 13 cornici, il titolo 15,5px e la tendina
      che mostra/nasconde i mesi.
  - 📝 **Due didascalie più chiare** (richieste del 13/11): il box **«La retribuzione»** ora dice
    che le uniche caselle scrivibili sono gli **scatti di anzianità** e il **superminimo**
    (forzature a mano); e i **rimborsi** — «Rimborso km €» dice solo *cos'è*, e la tendina
    «Rimborso: come si conta», prima muta, ora ha la sua didascalia. ⚠️ **Diciture nuove,
    scritte da Claude**, su richiesta esplicita di Christian.
  - **Ispezione visiva (Dipendenti)**: 5 viste × 390 e 1280px, **nessuno scroll laterale**,
    nessuna nuova scritta sotto i 12,5px fuori dalle griglie (restano le eccezioni già dichiarate:
    targhetta, «Modalità LOCALE», barra «Zoom vista»). Il verde ha buon contrasto sul giallino.

- 💰 **IL TFR ACCANTONATO SI SCRIVE ANNO PER ANNO, E L'ISTAT CON LUI** (ver161,
  12/11/2026, idea di Christian: «e se io in dipendenti inserissi il tfr ogni anno (una cella per
  ogni anno dal 31/12/24) così non modifico ogni volta?» → poi «**ok il TFR per anno con la
  decisione sull'ISTAT**»).

  - 🔑 **Non era solo comodità, era un numero sbagliato.** La rivalutazione si calcola sul fondo
    accantonato al **31/12 dell'anno PRECEDENTE** al periodo. Con una casella sola, chiedendo il
    costo di un anno passato l'app usava comunque il numero scritto: dalla **ver114** avvisava che
    era «di un altro anno», ma **il risultato restava errato**. Ora l'anno giusto lo sceglie lei.
  - **Come è fatto**: elenco **`dp.ana.tfrFondi`** = `[{id, anno, eur}]`, in ANAGRAFICA → *Costo
    del lavoro*, con «**+ Aggiungi anno**» e la ✕ per riga (che **chiede conferma**, §10.1).
    Funzioni nuove accanto a `datiCosto`: **`annoNum`**, **`tfrFondiList`**, **`tfrFondoAl`**,
    **`istatAnniList`**, **`istatAl`**.
  - 🔒 **La garanzia che non rompe niente**: `tfrFondoAl` torna **`null`** quando l'elenco è
    vuoto, e allora vale **esattamente** la casella di prima. È lo stesso meccanismo della ver146
    e della ver135. ⚠️ **Le due caselle vecchie NON sono state tolte** e restano scrivibili, così
    nessun valore già inserito diventa irraggiungibile; quando l'elenco ha almeno una riga, sotto
    di esse compare «**non più in uso: vale l'elenco per anno qui sotto**».
  - ⚠️ **Se l'elenco c'è ma manca l'anno che serve**, `tfrFondoAl` torna **0** e il conto ricade
    sulla **stima**: compare un avviso nuovo che lo dice. I **due avvisi della ver114** («manca
    l'anno», «il fondo è di un altro anno») **non compaiono più** quando l'elenco è in uso:
    l'anno lo sceglie l'app, non c'è più niente da sbagliare.
  - 📉 **L'ISTAT ha preso la stessa strada**, e senza di essa il lavoro sarebbe stato a metà:
    il tasso è `1,50% + 75% dell'ISTAT`, e con un solo ISTAT si sarebbe usato **il fondo giusto
    con la percentuale sbagliata**. Elenco **`state.costoComune.istatAnni`** = `[{id, anno, pct}]`,
    fra i valori comuni, sotto la casella che c'era. Si usa quello di **dicembre dello stesso anno
    del fondo**; se quell'anno non c'è, vale il valore unico di prima.
    ⚠️ Vive dentro `costoComune`, quindi **entra da sé nel backup JSON e nel cloud**; `costoComune(state)`
    non lo vede (filtra per `COSTO_COMUNE_DEF`) ed è giusto così: si legge dallo stato grezzo.
  - 🐞 **UN DIFETTO MIO, TROVATO DALLA PROVA E NON DALLA RILETTURA**: col periodo tagliato in
    **pezzi** (ver84) — cioè quasi sempre, perché basta una proroga — la nota accanto alla voce
    *Rivalutazione TFR* scriveva «ISTAT **0,00%**» mentre il conto usava la percentuale giusta.
    La somma dei pezzi ricostruisce `res` dai soli **importi**, e una percentuale non è un importo:
    va portata avanti a parte (`res.istatUsato = o.res.istatUsato`). ⚠️ **È lo STESSO errore della
    ver136 con `divNonValidi`.** Da ricordare: *ogni valore che non è un importo si perde nella
    somma dei pezzi.*
  - ⚠️ **Il numero di schema del backup NON cambia** (resta `version: 4`): `tfrFondi` e `istatAnni`
    sono due campi **facoltativi in più**. Un backup vecchio semplicemente non li ha e si comporta
    come prima; uno nuovo letto da una versione vecchia li ignora.
  - ⚠️ **Diciture nuove, scritte da Claude**: il titolo dell'elenco, quello dell'ISTAT, le due
    righe di spiegazione, l'avviso dell'anno mancante e le due conferme di cancellazione.
  - **Provato in esecuzione** (`ver161.cjs`, **28 controlli su 28**, zero errori di pagina):
    | prova | esito |
    |---|---|
    | elenchi **vuoti** sui dipendenti veri | numeri **identici** alla ver160, al centesimo |
    | periodo **2026** con fondi 2024 e 2025 | usa il fondo al **31/12/2025** (10.000,00) |
    | periodo **2025** | usa il fondo al **31/12/2024** (8.000,00), rivalutazione **89,85** contro **225,83** |
    | periodo **2027**, anno non in elenco | **lo dice** e ricade sulla **stima** |
    | ISTAT di dicembre 2025 = 3,5% | il **2026** usa 3,50%, il **2025** il valore unico 1,011% |
    | anagrafica | elenco presente, caselle **fucsia**, pulsante «+ Aggiungi anno», le due vecchie dichiarano di non valere più |
    | grafica a **390 · 1280 · 1700px** | nessuno scorrimento laterale, **zero** scritte sotto i 12,5px, **zero** comandi sotto i 32px |
    🐞 **Due attese erano MIE e sbagliate**: una cadeva perché il seme conosce solo il 2025 e
    il 2026, quindi scegliere il 2027 non faceva niente; l'altra era la nota dell'ISTAT, che ha
    fatto emergere il difetto vero qui sopra. **Corrette, non aggirate.**
  - **Batteria rieseguita sulla ver161, ZERO falliti nuovi** (26 script, **659 controlli
    superati**, 5 falliti, tutti e cinque **attese sbagliate dei MIEI script**, le stesse di
    sempre): `sc-dip-A` **38/3** · `sc-dip-B` **35/0** · `sc-dip-C` **107/0** · `sc-dip-D`
    **11/0** · `ver144` **14/0** · `ver145` **7/0** · `ver146` **27/1** · `ver147` **26/1** ·
    `ver149` **29/0** · `ver150` **31/0** · `ver151` **27/0** · `ver152` **23/0** · `ver153`
    **41/0** · `ver154` **41/0** · `ver155` **18/0** · `ver156` **19/0** · `ver157` **28/0** ·
    `ver158` **24/0** · `ver159` **19/0** · `ver160` **27/0** · `ver161` **28/0** · `nr153`
    **6/0** · `graf155` **15/0** · `graf155b` **4/0** · `ic-fodip-A` **20/0** · `ic-fodip-B`
    **21/0** (1 non verificato, dichiarato).
    🐞 **E la trappola del banco si è ripresentata**: il banco della **finta Firebase** (8202) e
    quello dei **PDF veri** (8300) servivano ancora la **ver160**. Rigenerati **prima** che la
    batteria li raggiungesse, quindi `ver149`, `ver150`, `ver156`, `ver158`, `ic-fodip-A` e
    `ic-fodip-B` hanno misurato davvero la ver161. ⚠️ **I banchi vanno rigenerati dopo OGNI
    modifica al file**, non solo riaccesi.

- 📝 **LE CASELLE DELL'ANAGRAFICA ADESSO SI SPIEGANO** (ver160, 12/11/2026, tre testi
  approvati da Christian parola per parola).

  Fino alla ver159 le caselle dell'anagrafica avevano soltanto l'etichetta, mentre nella scheda
  del Costo orario ognuna ha sotto una riga che dice da dove arriva il numero. Il risultato era
  che tre voci che si comportano in tre modi diversi sembravano la stessa cosa, e il bordo fucsia
  della ver159 non era spiegato da nessuna parte.

  - 🌸 **La riga che spiega il fucsia**, sotto il titolo della sezione *Costo del lavoro*,
    in un riquadro rosa pallido della stessa famiglia del bordo (classe `.ana-legenda`): «⚠️ Le
    caselle col **bordo fucsia** non si firmano in contratto: vanno aggiornate quando cambiano,
    altrimenti il costo orario resta indietro.»
  - 📌 **Tre didascalie**, nella mappa `ANA_NOTA`, sotto *Premi (tempo pieno) €*, *Premio
    €/mese* e *Rimborso km €*; e una quarta, uguale per tutte e sei, sotto le caselle *dal mese*
    e *al mese* (`ANA_NOTA_PERIODO`, chiavi in `ANA_CHIAVI_PERIODO`). Dicono le tre cose che
    l'etichetta da sola non diceva: il **premio a tempo pieno** si riproporziona al part-time ed
    entra nelle componenti; il **premio al mese** no, paga i contributi ma non entra nel TFR né
    nell'importo orario; il **rimborso km** è esente e finisce solo nel costo totale.
  - 📅 **L'etichetta delle ferie residue porta ora la DATA**: «Giornate di ferie residue **al
    31/12/2024**», calcolata dall'app (il giorno prima del primo mese che ha in archivio), come
    già faceva la copia grigia nel Costo orario. ⚠️ È **l'unica etichetta cambiata**, e cambia
    perché era incompleta: la cella in cui il numero si scrive davvero non diceva a quando si
    riferisse. Si aggiorna da sé se un domani si caricano mesi più vecchi.
  - ⚠️ **Nessun'altra etichetta è stata toccata** (verificato in esecuzione sulle **72** della
    scheda) e **nessun calcolo è cambiato**: si aggiunge soltanto una riga sotto le caselle.
  - ⚠️ **Il posto dove scrivere una didascalia non esisteva**: i campi dell'anagrafica erano
    `<label>` + `<input>` e basta. È stato aggiunto nei due rami che servono (quello generico e
    quello `mm`), con la classe `.ana-nota` a **12,5px**, il minimo del §10.6.
  - **Provato in esecuzione** (`ver160.cjs`, **27 controlli su 27**, zero errori di pagina): il
    confronto diretto con la copia congelata della **ver159**, che non ha né le note né la riga
    del fucsia né la data; i quattro testi confrontati **carattere per carattere** con quelli
    approvati; le 15 celle fucsia ancora al loro posto; e la grafica a **390 · 1280 · 1700px**,
    dove la larghezza di pagina resta **identica**, non c'è scorrimento laterale, nessuna scritta
    scende sotto i 12,5px e nessuna casella sotto i 32px.

- 🧮 **LE ORE SUPPLEMENTARI NON ENTRANO PIÙ NEL TFR, E LE CELLE «IN ITINERE» HANNO UN BORDO
  LORO** (ver159, 12/11/2026, tre risposte di Christian nella stessa giornata).

  - 💰 **1 — «nel costo orario dipendenti le ore supplementari non incidono sul tfr»**, e poi,
    sulla domanda che la correzione obbligava a fargli: «**chi è a 38 h/sett. non si vede le
    supplementari (che vanno al 15%) dentro il TFR**».
    - 🔴 **Com'era, misurato prima di toccare niente**: la regola era **DOPPIA e incoerente**.
      Chi è a **38 h/sett.** si vedeva le supplementari **sempre** dentro la base TFR,
      **maggiorazione del 15% compresa**, e la sua tendina **«Supplementari nel TFR» non veniva
      nemmeno letta**; chi è **part-time** seguiva la tendina, che di fabbrica era su **SI**, e
      allora entravano **senza** maggiorazione (`E18*J2*H2`).
    - **Ora** la tendina vale **per tutti** ed è su **NO** di fabbrica:
      `H19 = (L15-J12) + ((c.tfrSupp==="SI")? ((O2>=38)? J18 : E18*J2*H2) : 0) + …`
    - ⚠️ **La tendina NON è stata tolta**: è una dicitura di Christian, e rimettendola su **SI**
      si torna **esattamente** al comportamento di prima, senza una versione nuova.
      **Verificato in esecuzione**, e vale anche per il full-time, che prima la ignorava.
    - ⚠️ **Nei dati veri `costoComune` è vuoto**, quindi il **NO** vale subito per tutti e 16
      (verificato prima di scegliere).
    - 🔴 **QUANTO PESA, misurato sui 16 dipendenti veri** (confronto diretto con la copia
      congelata della ver158, 16 schede su 16 lette, zero errori di pagina):
      | periodo | costo totale PRIMA → DOPO | differenza | schede che cambiano |
      |---|--:|--:|--:|
      | gen → ott 2026 | 154.906,45 → **154.348,48** | **−557,97 €** | 10 su 16 |
      | gen → dic 2026 | 192.649,00 → **192.091,02** | **−557,98 €** | 10 su 16 |
      | gen → dic 2025 | 140.697,40 → **140.015,18** | **−682,22 €** | 8 su 16 |
      Il costo **scende**, ed è il verso giusto: la base TFR si sgonfia di tutte le supplementari.
      La punta: una scheda passa da **14.286,15 a 14.142,20 €** (base TFR da 9.675,65 a
      **7.775,24**); sul 2025 un'altra fa **−279,98 €** e il suo €/h va da **18,28 a 17,97**.
      Il **full-time** a 38 h/sett. nel 2026 quasi non si muove (−0,62 €, non ha supplementari in
      quei mesi), nel **2025** fa **−92,51 €**.
    - ⚠️ **I costi orari calcolati finora erano quindi SOVRASTIMATI** di quella quota.
    - ⚠️ **Il resto del motore non è stato toccato**: `J18` (le ore aggiuntive, col 15% per i
      full-time e il 27% per i part-time) resta **dentro l'imponibile II**, quindi i contributi
      le pagano come prima. Cambia **solo** la base del **TFR**.
    - 🚫 **CHIUSA il 12/11/2026: «la scelta sulle supplementari è per tutti».** Nel
      **foglio Excel di Christian** quella leva era **per persona** (dei 5 casi con cui la
      **ver71** fu verificata, uno era «TFR-supplementari **NO**»), e gli era stato chiesto
      se qui dovesse diventare un dato della singola scheda. Ha risposto di no: resta
      **una sola scelta valida per tutti**, nei «valori comuni», dov'è adesso.
      **Non riproporre** lo spostamento in anagrafica.

  - 🌸 **2 — «bordami in fucsia le celle dell'anagrafica che devo compilare non a inizio
    contratto, ma in itinere … che possono subire modifiche, ma non sono oggetto di firma di un
    nuovo contratto o accordo, e che servono per avere il costo orario corretto»**, più la sua
    risposta sui due dubbi: «**7 E 8 non sono accordi, si concede e stop**».
    - Costante nuova **`ANA_ITINERE`** (15 chiavi) e una classe **`.itinere`** sul `div` del campo;
      una regola CSS sola: `.ana-grid .field.itinere input, … select { border-color:#c026d3 }`.
    - **Sono fucsia** tutte le caselle della sezione **«Costo del lavoro»**: *Premi (tempo pieno)*,
      *Premio €/mese*, *Rimborso km* con il suo «come si conta», i **sei dal/al**, *Ore/mese sotto
      soglia perse*, *TFR accantonato* e il suo anno, *Giornate di ferie residue*, *Mesi di
      maternità*.
    - ⚠️ **Restano AMBRA, di proposito e per sua decisione**: *Giorni settimanali (per il costo
      orario)* — è un dato del **contratto** — e *Scatti riconosciuti all'**assunzione***. E resta
      ambra tutta la sezione **«Economico»**, che dalla ver135/ver137 **non alimenta nessun
      calcolo**: serve solo alla lettera .docx.
    - ⚠️ **Il fondo resta GIALLINO**: cambia **solo il bordo**. Giallo continua a voler dire «qui
      si scrive» (§10.6) e il fucsia aggiunge «…e va tenuto aggiornato». **Misurato**: fondo
      `rgb(255,253,231)`, bordo `rgb(192,38,211)` sulle 15, `rgb(245,158,11)` su tutte le altre.
    - 🟠 **NON fatta, in attesa del suo via libera**: la **riga di spiegazione** sotto il titolo
      della sezione («le caselle col bordo fucsia non si firmano in contratto: vanno aggiornate
      quando cambiano»). È una **dicitura nuova** e il §10.6 non me la fa scrivere da solo.
      Finché non c'è, **il colore non si spiega da sé**.

  - 📅 **3 — la didascalia del «Monte ore (anche temporaneo)» diceva una cosa falsa**, e
    l'ha trovata lui: «No vale fino all'ultimo giorno del mese indicato, esempio 1 ottobre-30
    novembre 2026».
    - **Misurato prima di rispondergli** (`orartemp.cjs`, 5 controlli su 5, dati inventati): con
      20 ore dal **01/10/2026 al 30/11/2026** su una persona a 38 h/sett., il Tabellone dice
      **settembre 165 · ottobre 86,84 · novembre 86,84 · dicembre 165**. Quindi **il programma
      faceva già la cosa giusta**: era la **frase** a essere sbagliata (diceva «al 1° del mese di
      fine»), ed era una frase **scritta da Claude** nella ver62, non una dicitura di Christian.
    - 🐞 **E la frase taceva una seconda cosa, misurata**: il **giorno non conta affatto**.
      Scrivendo **15/10/2026 → 05/11/2026** si ottiene **lo stesso identico risultato**
      (`orartempB.cjs`, 5/5): ottobre e novembre **interi**. Chi scrive «dal 15 ottobre» crede di
      partire a metà mese, e invece parte dal 1°.
    - La frase nuova lo dice per esteso, **con l'esempio suo**. ⚠️ **Approvata da Christian**
      («ok la frase che proponi al posto di quella sbagliata») prima di scriverla nel file.
    - ⚠️ **Nessun calcolo è stato toccato**: `valoriAt` e `orarioTempAt` lavorano sul **mese**
      (`anno*100+mese`) e restano **identiche**.

  - **Provato in esecuzione** (`ver159.cjs`): il confronto diretto con la ver158 sui casi veri, la
    tendina rimessa su SI che riporta **esattamente** ai numeri di prima (part-time **e**
    full-time), le 15 celle fucsia contate una per una col colore misurato, le altre rimaste
    ambra, il fondo ancora giallino e la frase nuova a video.
    🐞 **Due attese erano MIE e sbagliate** nella prima stesura (avevo invertito la scheda
    full-time con quella senza supplementari): **corrette, non aggirate**.
  - ⚠️ **Babel e `node --check` superati.**
  - **BATTERIA STORICA RIESEGUITA SULLA ver160** (25 script, **658 controlli superati**, 5 falliti,
    tutti e cinque **attese sbagliate dei MIEI script**, verificate una per una):
    `sc-dip-A` **38/3** · `sc-dip-B` **35/0** · `sc-dip-C` **107/0** · `sc-dip-D` **11/0** ·
    `ver144` **14/0** · `ver145` **7/0** · `ver146` **27/1** · `ver147` **26/1** · `ver149`
    **29/0** · `ver150` **31/0** · `ver151` **27/0** · `ver152` **23/0** · `ver153` **41/0** ·
    `ver154` **41/0** · `ver155` **18/0** · `ver156` **19/0** · `ver157` **28/0** · `ver158`
    **24/0** · `ver159` **19/0** · `ver160` **27/0** · `nr153` **6/0** · `graf155` **15/0** ·
    `graf155b` **4/0** · `ic-fodip-A` **20/0** · `ic-fodip-B` **21/0**.
    - 🔑 **`sc-dip-B` passa ora 35/0 invece del 32/2 storico**: i suoi due «falliti» di sempre
      erano **due errori miei**, trovati e corretti qui. Il primo cercava il titolo di sezione
      «Costo del lavoro» così com'è scritto nel codice, mentre `innerText` lo restituisce in
      **MAIUSCOLO** per via del `text-transform`. Il secondo cercava la tendina «Educatore
      (E.A.R.)» **dentro** la sua `<label>`, mentre nell'anagrafica è un **fratello**: tornava
      sempre `null` e il controllo del colore leggeva «undefined / undefined».
    - ⚠️ **Due attese sono state AGGIORNATE, non aggirate** (`sc-dip-B` e `nr153`): pretendevano
      che il costo dei 16 dipendenti fosse **identico** a quello della ver140 e della ver150, e
      fino alla ver158 era giusto. La **ver159 lo cambia di proposito**, quindi ora pretendono il
      numero **preciso**: **10 schede su 16** che cambiano — quelle con ore supplementari in
      quei mesi — e le altre **6 identiche al centesimo**. Una regressione vera continuerebbe a
      farle cadere.
    - ⚠️ Altre due attese erano invecchiate per colpa della **ver160** (l'etichetta delle ferie
      residue, che ora porta la data, e la targhetta della versione): adesso leggono il valore
      **dal file dell'app** e non invecchiano più.
    - 🐞 **TRE SCRIPT NON ERANO PROPRIO PARTITI**, e non per colpa dell'app: i server del
      **finto database** (8202), dei **PDF veri** (8300) e della **versione precedente** (8203)
      erano spenti o fermi a una versione vecchia. ⚠️ **Da ricordare**: i banchi vanno riaccesi
      **e rigenerati** a ogni sessione e dopo ogni modifica al file, altrimenti si misura la
      versione di ieri o una pagina vuota — ed è la stessa trappola che il 11/11 aveva fatto
      sembrare `sc-dip-C` pieno di regressioni (63/44) quando non ce n'era nessuna.
    - ⚠️ **I cinque falliti che restano sono gli STESSI di sempre**: tre in `sc-dip-A` (una cella
      letta mentre la si sta ancora digitando, un avviso a comparsa che è transitorio, il 🗑 che
      sta nel Tabellone e non in Anagrafica), uno in `ver146` (il periodo era **già** diviso in 13
      pezzi, quindi il taglio in più non si poteva vedere dal conteggio) e uno in `ver147` (il
      valore di una casella letto da `innerText`, che non lo contiene).

- 🔗 **IL CODICE OPERATORE: LE APP NON SI PARLANO PIÙ SOLO COL NOME** (ver157 e ver158,
  11/11/2026, richiesta di Christian dopo la riconciliazione delle urgenze — **TR-03**: «ok
  codice condiviso che crei tu di max 4 caratteri 3 dei quali contengono le prime lettere del
  cognome», e alle due domande di progetto: **«cifra progressiva»** e **«resta solo in
  Dipendenti»**).
  - 🔴 **Il problema, vecchio quanto il gestionale**: l'unico identificativo che attraversava il
    confine fra le app era il **NOME**, scritto a mano in **due anagrafiche diverse**. Un accento,
    un apostrofo o due omonimi bastavano a far finire le ore e i residui alla persona sbagliata,
    o a non farli arrivare. Le ver149, ver150, ver130 e ver132 lo avevano reso **tollerante** e
    **non silenzioso**, mai **sicuro**.
  - 🔖 **ver157 — il CODICE.** Campo nuovo **`dp.sigla`**: **3 lettere del cognome + una cifra**
    (`ROS1`, `ROS2`, `BIA1`). Il cognome viene da **ANAGRAFICA → Cognome** e, se è vuoto, dalla
    prima parola di «COGNOME NOME»; accenti e apostrofi vengono tolti con **NFD**.
    - Funzioni nuove, accanto a `dipSorted`: **`siglaPulisci`**, **`siglaCognome`**,
      **`siglaBase`**, **`siglaDi`**, **`sigleProposte(state)`** e **`sigleDoppie(state)`**.
    - **Pulsante «🔖 Assegna i codici mancanti»** nella riga *Azioni su tutti* dell'ANAGRAFICA:
      elenca chi riceve che cosa, chiede conferma e **poi serve il 💾** (§10.1: niente si scrive
      da solo). ⚠️ **Dicitura nuova, scritta da Claude.**
    - **In scheda** la casella *Codice operatore (automatico)* è **grigia e di sola lettura**
      (`roauto:sigla`), come le date automatiche della ver69: il codice **non si scrive a mano**.
      ⚠️ Non entra nell'**export Excel**, come gli altri campi `roauto:` tranne i due storici: le
      50 colonne restano quelle.
    - 🔑 **Un codice già assegnato NON viene MAI ricalcolato**: è un identificativo. Cambiando
      cognome il codice resta quello, altrimenti si romperebbe il legame con le altre app.
      **Verificato**: con un `XYZ9` scritto nei dati, il pulsante non lo tocca.
    - ⚠️ **Chi non ha il cognome resta senza codice**, e la conferma lo dice per nome.
    - ⚠️ **`sigleDoppie(state)`** avvisa se due persone hanno lo **stesso** codice: da qui non può
      succedere, ma può arrivare da un backup rimesso o da una modifica a mano, e un codice
      doppio manderebbe le ore alla persona sbagliata nelle altre app.
    - ⚠️ L'ordine è **alfabetico**, così la cifra è sempre la stessa a parità di elenco, e i
      codici già usati non si ripetono: **ROSSETTI → ROS1, ROSSI → ROS2** (misurato).
  - 🔗 **ver158 — l'AGGANCIO all'account di Fogli ore.** Campo nuovo **`dp.foUid`**: l'account
    dell'operatore in Fogli ore, trovato **una volta** col nome — come si è sempre fatto — e poi
    **congelato**. Da lì in avanti il legame **non dipende più dal nome**.
    - **Pulsante «🔗 Aggancia gli account di Fogli ore»**, accanto all'altro: legge `users`,
      propone gli abbinamenti, elenca chi resta fuori e **perché** (nessun account con quel nome,
      oppure nome di due persone), chiede conferma, **poi serve il 💾**.
      ⚠️ **Dicitura nuova, scritta da Claude.**
    - 🔴 **In Fogli ore NON si scrive NIENTE**: è la scelta di Christian («resta solo in
      Dipendenti»). `users` e `timesheets` restano in **sola lettura**, e il divieto storico
      «non scrivere MAI lì» **resta in piedi**. **Verificato in esecuzione: zero scritture.**
    - **Dove si usa**: `foLeggiMese` tiene ora gli aggregati **anche per uid**
      (`perNome.__perUid`), e la scheda del mese usa **prima** l'account agganciato e **poi** il
      nome; `pubblicaResidui` scrive diritto sul documento di chi è agganciato, **saltando il
      controllo degli omonimi**, che per lui non ha più senso. ⚠️ **`perNome` non è cambiato**:
      chi non è agganciato si comporta esattamente come prima.
    - ⚠️ **Chi ha un nome ambiguo NON viene agganciato**: l'app non può indovinare quale dei due
      account sia il suo. Prima si distinguono i nomi, poi si riaggancia.
  - 🚦 **Che cosa risolve e che cosa no, detto chiaro**: su **Dipendenti ↔ Fogli ore** il problema
    è **chiuso** (il legame è un uid, unico per costruzione). Su **Dipendenti → USOINT** il
    codice rende stabile l'abbinamento anche se il nome cambia, ma **due omonimi dentro USOINT
    restano indistinguibili**, perché lì gli operatori non hanno un'anagrafica: sono i nomi
    scritti nelle righe del budget. Lì resta l'avviso della ver132.
  - **Provato in esecuzione** (`ver157.cjs` **28 su 28**, `ver158.cjs` **19 su 19**, zero errori
    di pagina): la casella grigia col suo segnaposto e il suo suggerimento; `BIA1` · `FER1`
    (l'accento tolto) · `ROS1`/`ROS2`; chi non ha cognome resta senza e la conferma lo dice;
    rispondendo **no** l'archivio non cambia; **prima del 💾 l'archivio non cambia**; ripremendo
    dice che ce l'hanno già tutti e i codici **non** si muovono; l'aggancio che elenca gli
    account, non scrive niente in Fogli ore e si congela col 💾; e la prova che conta:
    **rinominando l'operatore in Fogli ore** (tutti e tre i campi `cognome`, `nome` e `name`), il
    confronto del mese **sparisce senza il legame** e **regge con il legame**, con le ore vere
    (23,00 h).
  - 🔢 **Il numero di schema del backup NON è stato toccato** (resta `version: 4`): `sigla` e
    `foUid` sono **due campi facoltativi in più** dentro `dipendenti[]`. Un backup vecchio letto
    da questa versione semplicemente non ha i codici e si comporta come prima; un backup nuovo
    letto da una versione vecchia li ignora. Non c'è nessuna incompatibilità da segnalare.
  - **Batteria rieseguita sulle ver157/ver158, ZERO falliti nuovi**: `sc-dip-A` **38/3** ·
    `sc-dip-B` **32/2** · `sc-dip-C` **107/0** · `sc-dip-D` **11/0** · `ver144` **14/0** ·
    `ver145` **7/0** · `ver146` **27/1** · `ver147` **26/1** · `ver149` **29/0** · `ver150`
    **31/0** · `ver151` **27/0** · `ver152` **23/0** · `ver153` **41/0** · `ver154` **41/0** ·
    `ver155` **18/0** · `ver156` **19/0** · `ver157` **28/0** · `ver158` **24/0** · `nr153`
    **5/0** · `graf155` **15/0** · `graf155b` **4/0** · `ic-fodip-A` **20/0** · `ic-fodip-B`
    **21/0**.
    ⚠️ I «falliti» che restano sono gli **STESSI di sempre**, attese sbagliate dei MIEI script,
    verificate una per una.
    ⚠️ **`sc-dip-C` passa ora 107/0 invece di 106/1**: il suo unico fallito storico era un mio
    **errore di aritmetica** — l'attesa diceva «22 × 6,5 = 143,00», ma il seme **sovrascrive tre
    di quelle 22 celle** con FERIE, FERIE e MAL, che valgono 0 ore: le celle di ore sono **19**,
    quindi **19 × 6,5 = 123,50**. **Corretta, non aggirata.**
  - ⚠️ **Non verificato con Firebase vero**: le prove girano con una finta Firestore.
  - 🐞 **UNA TRAPPOLA DEL BANCO DI PROVA, non dell'app, che mi è costata un'ora** e che va
    ricordata: `sc-dip-B` e `sc-dip-C` confrontano la versione di oggi (porta **8200**) con una
    **copia congelata** di una versione vecchia (porta **8201**). Ricostruendo quella copia avevo
    dimenticato la riga che il banco mette sempre — **`const FB_READY = false`** — così la
    versione di confronto si fermava sulla **schermata di accesso** e misurava una pagina vuota:
    `sc-dip-C` dava **63/44**, con 44 «regressioni» che non esistevano («0 → 12 comandi sotto i
    32px»). **Misurato dopo averla ricostruita in modalità locale: ver140 e ver158 danno gli
    stessi identici numeri** (larghezza 1680, 6 scritte piccole, 12 comandi sotto i 32px).
    ⚠️ **Una copia di confronto che non entra nell'app fa sembrare regressione tutto quello che
    la versione nuova disegna.** Prima di credere a una regressione di aspetto, guardare che la
    pagina di confronto sia **davvero dentro l'app**.

- ✅ **COLLAUDO GENERALE DEL 11/11/2026 — DIPENDENTI NON HA ANOMALIE APERTE** (è l'unica delle
  quattro app). **898 controlli superati** fra batteria, interconnessioni, regole Firestore e PDF
  veri; gli **8 falliti sono gli STESSI di sempre** (attese sbagliate dei miei script:
  `sc-dip-A` 3, `sc-dip-B` 2, `sc-dip-C` 1, `ver146` 1, `ver147` 1), verificati uno per uno.
  - **Batteria**: `sc-dip-A` 38/3 · `sc-dip-B` 32/2 · `sc-dip-C` 106/1 · `sc-dip-D` 11/0 ·
    `ver144` 14 · `ver145` 7 · `ver146` 27/1 · `ver147` 26/1 · `ver149` 29 · `ver150` 31 ·
    `ver151` 27 · `ver152` 23 · `ver153` 41 · `ver154` 41 · `ver155` 18 · `ver156` 19 ·
    `nr153` 5 · `graf155` 15 · `graf155b` 4 — **tutti ai numeri storici**.
  - **Backup e import provati davvero** (`dip-backup.cjs`, **13/13**): il backup si scarica e
    porta **`version: 4`** (§10.1 rispettato, ed è l'unica app insieme a Collaboratori ad
    averlo); un file **corrotto** e un JSON **senza la struttura** vengono **rifiutati senza
    toccare l'archivio**; prima di un import valido l'app **scarica da sé un backup di
    sicurezza**; l'import entra **a video** ma **non in archivio finché non si preme 💾**; e
    «Annulla import» **riporta tutto a prima**.
  - **Integrità dei dati veri** (backup del 04/11, analisi statica): **6.020 celle piene**,
    **zero** scritte non riconosciute, **zero** oltre le 13 ore, **zero** negative, **zero**
    record orfani, **zero** nomi doppi. Restano **4 persone senza data di assunzione** e **5
    senza livello**: sono dati da sistemare a mano, non difetti del codice (già noto).
  - **Riservatezza**: cercati in **18 file** dei quattro repository i **31 pezzi di nome** dei
    dipendenti veri → **14 occorrenze, tutte false** (l'elenco dei nomi comuni per
    l'autocompletamento di Fogli ore, la tabella Belfiore dei comuni, una parola dentro
    «segretariali» e una citazione di Christian). **Nessun dato personale nei repository.**
  - **Prestazioni misurate** (banco locale, finta Firebase): Fogli ore 433 KB e **165 ms** per
    la schermata · **Dipendenti 734 KB e ~3,9 s** · USOINT 269 KB e ~4,5 s · Collaboratori
    226 KB · pagina integrata 8 KB. ⚠️ I ~4 secondi delle due app React sono il tempo che
    **Babel** impiega a compilare il JSX **nel browser**: è il prezzo dell'architettura a file
    unico, non un difetto, e sul computer di Christian il numero sarà diverso.
  - 🐞 **DUE PROVE DI INTERCONNESSIONE ERANO VIZIATE, E NESSUNO L'AVEVA VISTO**: in
    `ic-fodip-A` le prove sull'abbinamento per nome cambiavano **solo il campo `name`** di
    Fogli ore, mentre `foNomeUtente` usa **prima `cognome`+`nome`** e ripiega su `name` solo se
    mancano: il nome quindi **non cambiava mai**, e il «fallito storico» («ABBINATO A CASO»)
    nasceva da lì. Corretto (ora cambia tutti e tre i campi): **20/0**, e con un nome davvero
    diverso la riga **sparisce**, come deve. In `ic-fodip-B` il guasto in lettura era simulato
    con `__fakefsFail`, che nella finta Firestore fa cadere **solo le scritture**: la prova non
    provava niente. Corretto innestando il guasto sulla lettura: **21/0**.
    ⚠️ Le schede delle ver149/ver150 liquidavano questi due come «attese sbagliate dei miei
    script»: **era vero solo a metà** — gli script erano sbagliati, ma nessuno aveva verificato
    il perché, e fino a oggi quei due pezzi di interconnessione **non erano davvero collaudati**.

- 🖨️ **IL PDF ORA SI VEDE DAVVERO, E LE PRESENZE STANNO IN UNA PAGINA** (ver156, 11/11/2026,
  richiesta di Christian: «**i report pdf devono stare su una pagina il primo e va bene anche su
  due quello per l'ufficio paghe**»).
  - 🔬 **LA NOVITÀ PIÙ IMPORTANTE NON È IL CODICE: È CHE ORA SI PUÒ GUARDARE IL PDF.**
    Da sempre ogni scheda dei report finiva con «⚠️ NON verificabile da qui: l'impaginazione vera
    del PDF (jsPDF non è raggiungibile dal contenitore)». **Non è più vero**: `jspdf@2.5.1` e
    `jspdf-autotable@3.8.2` — le **stesse identiche versioni** che l'app carica dal CDN — si
    installano da **npm** (cdnjs è bloccato dal proxy, npm no) e si servono in locale. Il banco
    nuovo è **`scratchpad/sitopdf/`** (porta **8300**): `dip/` è l'app di oggi, `dip155/` è la
    versione precedente per il confronto. Il PDF viene **scaricato davvero** da Chromium e poi
    **contato con `pdfinfo`**, letto con `pdftotext` e **guardato** con `pdftoppm`.
    ⚠️ **Da qui in avanti un report PDF non va più consegnato senza averlo generato e contato.**
  - 🔴 **IL DIFETTO, MISURATO SUI DATI VERI**: la griglia delle presenze **si spezzava in due
    pagine**. Non era un caso di scuola: con il backup vero di **ottobre 2026** la **ver155**
    produceva **3 pagine** (presenze su 1 **e** 2, paghe sulla 3). Con **24 persone e 12 voci** di
    assenza ne produceva **4**.
  - **La correzione, in due pezzi.** (a) Una **misura calcolata**: `H_DISP = FONDO - 16`,
    `altRiga(fs,pad) = fs·0,3528·1,18 + 2·pad + 0,25`, e un ciclo che stringe **prima
    l'imbottitura, poi l'altezza delle righe col permesso, poi il carattere** finché l'altezza
    stimata di «31 giorni + le righe in calce + l'intestazione» entra nella pagina.
    (b) Una **verifica vera**: le opzioni della griglia sono diventate una funzione `optG(mis)`,
    la tabella si disegna su una **pagina di prova**, si conta con
    `doc.internal.getNumberOfPages()`, le pagine di prova si **cancellano** e, se non è bastato,
    si stringe ancora. ⚠️ Il giro di prova è protetto da **`puoMisurare`** (servono `addPage`,
    `deletePage`, `setPage`, `getNumberOfPages`): col **finto** jsPDF del vecchio banco quelle
    funzioni non ci sono tutte e vale la sola misura calcolata, così i test di contenuto
    continuano a girare come prima.
  - ⚠️ **La pagina per l'ufficio paghe NON è stata toccata**: può andare su due pagine, l'ha
    detto lui. Nel caso estremo infatti ci va, e va bene così.
  - 🐞 **UN MIO ERRORE, TROVATO DAL PDF VERO E NON DAL FINTO**: la prima stesura aveva infilato
    **`misura.fs`** e **`misura.hPerm`** anche in **`esportaPDF`**, cioè nel **Report storico**,
    dove quella variabile **non esiste**. Il Report storico andava in errore
    («misura is not defined») e **non produceva più niente**: una regressione grave su una
    funzione che non c'entrava nulla con la richiesta. Babel compilava e `node --check` passava.
    Corretto rimettendo i valori originali (`fontSize:6.5` e `minCellHeight = 10.5`), e
    **verificato che il testo del Report storico è identico, carattere per carattere, a quello
    della ver155** (5.907 caratteri in tutti e due).
  - **Misurato in esecuzione, PDF veri** (`ver156.cjs`, **19 controlli su 19**, zero errori di
    pagina):
    | caso | ver155 | **ver156** |
    |---|--:|--:|
    | Report storico, ottobre 2026 | 1 pagina | **1 pagina, testo identico** |
    | Report mensilizz., dati veri, ottobre 2026 | **3 pagine** (griglia spezzata) | **2 pagine** |
    | lo stesso, novembre 2026 (30 giorni) | — | **2 pagine** |
    | 24 persone · 12 voci · 14 righe in calce | **4 pagine** | **3 pagine** (1 presenze + 2 paghe) |
    ✅ **NON REGRESSIONE, misurata**: nel report mensilizzati i **dati sono gli stessi** della
    ver155 (confronto del testo estratto, riga per riga, a meno dell'intestazione che la ver155
    ripeteva sulla seconda pagina: nessun numero cambiato); `ver153` **41/41**, `ver154`
    **41/41**, `ver155` **18/18**.
    ⚠️ In `ver155.cjs` l'attesa della targhetta era scritta a mano: resa **dinamica** come nelle
    altre (si confronta con l'`APP_VER` della pagina), **aggiornata, non aggirata**.

- 🗑️ **UN VALORE RIMASTO SU UN GIORNO ROSSO SI PUÒ TOGLIERE, E IL GIORNO RESTA BLOCCATO**
  (ver155, 11/11/2026, punto **1** dell'elenco, risposta di Christian: «**1 togli**» e poi
  «**procedi con il punto 1 se però poi sarà nuovamente possibile bloccare i gg rossi**»).
  - 🔴 **Il problema, misurato**: le **7 celle `FESTNG`** dei dati veri stanno **tutte su
    domenica 7 dicembre 2025** (Sant'Ambrogio caduto di domenica), una per ciascuna di 7 persone.
    Dalla **ver77** i giorni rossi **non si compilano**, quindi quelle celle **non si potevano né
    correggere né svuotare dall'app**: erano irraggiungibili. E Christian ha detto che `FESTNG`
    **non lo scriverà mai**, perché le non godute le conta il **calendario**.
  - **La soluzione, alla sua condizione**: sotto la cella compare un **🗑 togli**. ⚠️ **NON
    sblocca niente**: la casella resta `disabled`, il giorno resta rosso e **scrivere resta
    impossibile, prima e dopo**. Il pulsante **toglie e basta**, e sparisce appena la cella è
    vuota. **Misurato**: 74 caselle del mese restano bloccate anche dopo.
  - 🔑 **Compare SOLO su `FESTNG`**, e questa è la parte importante. Prima di decidere sono state
    **contate le celle con un valore sui giorni rossi di TUTTO l'archivio: 922**, e sono quasi
    tutte **dati veri** — **695 `--`** (i riposi di domenica), **153 `FEST`**, 34 `MAT-OBB`,
    17 `MAT-ANT`, più qualche ora scritta prima della ver77. Un 🗑 su tutte sarebbe stato un
    **invito a cancellare dati buoni**. ⚠️ **Non allargarlo** senza che lo chieda lui.
  - **Conferma esplicita** (§10.1), che nomina persona, giorno e valore e dice che **il giorno
    RESTA rosso e NON compilabile**; la cancellazione va **solo in memoria**: serve il **💾**.
    ⚠️ **Dicitura nuova, scritta da Claude.**
  - **Funzione nuova `onSvuotaRosso(dipId, d, valore)`** in `App`, passata a `EmployeeCard`;
    classe CSS nuova `.svuota-rosso` (dentro la griglia densa, dove le misure piccole sono
    l'eccezione già dichiarata del §10.6).
  - **Provato in esecuzione** (`ver155.cjs` **18/18**, `graf155.cjs` **15/15**, `graf155b.cjs`
    **4/4**, zero errori di pagina): le 7 celle ci sono tutte su 2025-12 giorno 7; le caselle
    sono **disabilitate** e sotto ciascuna — e **solo** sotto quelle — c'è il 🗑; **annullando non
    cambia niente**; confermando la cella si svuota **a video** ma **l'archivio non cambia finché
    non si preme 💾**; col 💾 sparisce davvero (7 → 6); il giorno **resta non compilabile** e il
    🗑 sparisce; in un mese senza `FESTNG` **non c'è nessun 🗑** e le celle feriali restano
    scrivibili.
  - ✅ **Grafica misurata**: a 390 · 1280 · 1700px larghezza di pagina, scritte sotto i 12,5px
    fuori dalle griglie (133) e comandi sotto i 32px (79) **identici**; la **tabella del mese
    resta 2283px**. In dicembre 2025 la riga dei 7 pulsanti cresce di **17px**, e solo lì.
  - **Batteria rieseguita sulla ver155, ZERO falliti nuovi**: `sc-dip-A` **38/3** · `sc-dip-B`
    **32/2** · `sc-dip-C` **106/1** · `sc-dip-D` **11/0** · `ver144` **14/0** · `ver145` **7/0** ·
    `ver146` **27/1** · `ver147` **26/1** · `ver149` **29/0** · `ver150` **31/0** · `ic-fodip-A`
    **19/1** · `ic-fodip-B` **20/1/1** · `ver151` **27/0** · `ver152` **23/0** · `ver153` **41/0**
    · `ver154` **41/0** · `nr153` **5/0**.
    ⚠️ I «falliti» sono gli **STESSI di sempre**, attese sbagliate dei MIEI script.
    ⚠️ In `ver154` l'attesa della targhetta era scritta a mano: resa **dinamica** come nelle
    altre cinque (si confronta con l'`APP_VER` della pagina), così non invecchia più.

- 🧾 **IL REPORT DELLE PAGHE DIVENTA UNA TABELLA SOLA, CON LE ORE VOCE PER VOCE**
  (ver154, 11/11/2026, quattro risposte di Christian nello stesso giorno).

  - 🔢 **«serve più precisione: ore rese, di cui assenze retribuite ferie x ore, di cui assenze
    retribuite permessi exf y ore, di cui malattia z ore etc.; poi ok indicare festivi non goduti
    e supplementari a parte, nonché AN ed equiparabili (asp 0h) e riposi. Tutto in un'unica
    tabella.»** La pagina per l'ufficio paghe aveva **due** tabelle (gli importi e «I giorni,
    voce per voce», in giorni). Ora è **una sola**, e le assenze retribuite sono **colonne in
    ORE**, una per ogni codice **davvero usato in quel mese**:
    `Dipendente · Ore dovute · Ore rese · FERIE (h) · EXF (h) · MAL (h) · … · Permessi (h) ·
    Fest. godute (h) · **SUPPLEMENTARE** · Fest. non godute (gg / h) da pagare in più ·
    FESTNG (gg) · ASP 0h (gg) · AN (gg) · Riposi (gg · dom.)`, più la riga **TOTALE**.
    - Le **retribuite** sono in **ore** (`giorni × quota giornaliera`), le **non retribuite**, gli
      **AN** e i **riposi** in **giorni**: quelle ore non sono dovute, scriverle sarebbe un numero
      che non esiste.
    - L'intestazione di ogni voce porta **il colore del codice** come nel Tabellone.
    - ⚠️ Le colonne **compaiono solo se quella voce è usata nel mese**: un mese senza malattie non
      ha la colonna MAL. Serve a non allargare la tabella a vuoto.
  - 📋 **«nella tabella Presenze mensilizzati, in calce scrivi oltre ai giorni di P anche tutti i
    totali dei giorni di assenza retribuita e non retribuita, indicandoli dettagliatamente.
    Un'unica tabella anche qui in unica pagina.»** In calce alla griglia non c'è più solo
    «gg P»: c'è **una riga per ogni voce** — `gg P`, poi le retribuite, poi le non retribuite,
    poi `gg AN` e `gg R` — con l'etichetta ripetuta anche a destra, come i giorni.
    **MAXCOL da 14 a 24**, così i 16 mensilizzati stanno in **una pagina sola** invece di due.
    ⚠️ Oltre 24 persone i blocchi tornano: 269 mm non bastano.
  - 🧹 **«NON METTERLA»**: le **quattro righe di legenda** in calce (P / AN / R, «Ass. retrib.
    (h) = …», «SUPPLEMENTARE = …», «Fest. non godute = …») sono state **TOLTE**. È la stessa
    scelta della **ver95** sul Report storico: **non rimetterle.**
    ⚠️ **Restano**: l'avviso «Il supplementare non esiste per i mesi prima di ottobre 2026» (è un
    avviso, non una legenda) e l'elenco dei **permessi orari** (sono dati).
    ⚠️ Per questo l'intestazione dice **«da pagare in più»** per esteso: senza legenda, la
    colonna deve spiegarsi da sola.
  - 📅 **«2 uniforma su monte/26»**: la quota delle **festività NON GODUTE** nel report passa da
    `oreSett ÷ ggSett` a **`quotaGiorno` = ore dovute del mese ÷ 26**, la stessa che il Costo
    orario usa per la gemella `J12`. **Misurato**: su novembre 2026 la colonna passa da
    `2 / 6,000` a `2 / 6,012` (e 4,000 → 4,008, 9,667 → 9,686).
    ⚠️ **Le festività GODUTE restano a `oreSett/ggSett`** — è la regola della **ver119**,
    confermata da Christian con un numero: **le due quote sono diverse di proposito.**
    ⚠️ Il **supplementare non si muove di un millesimo** (verificato): la quota delle non godute
    non entra in `bancaMeseA`.
  - 🎨 **«10 togli»**: il **verde brillante `#CCFF66`** non è più nella palette. In seconda
    posizione c'è ora **`#8FA860`** (oliva spento) e **le altre 23 tinte non si sono mosse di
    posto**, quindi nessun altro cambia colore. Chi aveva il verde brillante — glielo aveva
    assegnato **l'app**, non Christian — ci passa alla normalizzazione del caricamento.
    ⚠️ **Cambia solo in memoria**: nel documento ci finisce quando si preme **💾**
    (verificato: senza 💾 l'archivio tiene ancora `#CCFF66`).
  - **Provato in esecuzione** (`ver154.cjs`, **41 controlli su 41**, zero errori di pagina): la
    tabella unica con le sue 14 colonne nell'ordine chiesto; `FERIE 2 gg = 2 × quota` in ore e
    `EXF 1 gg = 1 × quota`; `ASP 0h` e `FESTNG` fra le non retribuite in giorni; i riposi
    «4 · 4»; il TOTALE che somma anche le voci; **ogni SUPPLEMENTARE ancora identico a
    `bancaMeseA`**; le **otto righe in calce** alle presenze (`gg P · gg FERIE · gg EXF · gg MAL ·
    gg FESTNG · gg ASP 0h · gg AN · gg R`) coi numeri giusti; **nessuna delle quattro righe di
    legenda**; i permessi orari ancora in calce; la quota delle non godute; la palette senza
    verde brillante; e il **Report storico identico**.
  - ⚠️ **Allora NON era verificabile da qui**, e l'impaginazione era solo **calcolata**.
    ✅ **Dalla ver156 si vede davvero** (jsPDF vero servito in locale): e si è scoperto che la
    griglia **NON stava in una pagina**, nemmeno sui dati veri. Vedi la scheda 🖨️ della ver156.
  - **Batteria rieseguita sulla ver154, confrontata con lo storico, ZERO falliti nuovi**:
    `sc-dip-A` **38/3** · `sc-dip-B` **32/2** · `sc-dip-C` **106/1** · `sc-dip-D` **11/0** ·
    `ver144` **14/0** · `ver145` **7/0** · `ver146` **27/1** · `ver147` **26/1** · `ver149`
    **29/0** · `ver150` **31/0** · `ic-fodip-A` **19/1** · `ic-fodip-B` **20/1/1** · `ver151`
    **27/0** · `ver152` **23/0** · `ver153` **41/0** · `ver154` **41/0** · `nr153` **5/0**.
    ⚠️ I «falliti» sono gli **STESSI di sempre**, attese sbagliate dei MIEI script.
    ⚠️ In `ver153` tre attese erano invecchiate (le tre tabelle, la riga unica in calce, la
    tabella dei giorni): **aggiornate, non aggirate**. E l'attesa della **targhetta**, che
    invecchiava a ogni versione in cinque script, ora si confronta con l'`APP_VER` della pagina:
    non invecchia più.

- ✅ **GLI SCATTI CCNL: TABELLA UFFICIALE RICEVUTA, NESSUN VALORE DA CAMBIARE** (11/11/2026,
  Christian: «6 allego scatti ufficiali»). La tabella che ha mandato (importo singolo scatto e
  **valore massimo a 5 scatti**, per tutti e 13 i livelli) coincide **esattamente** con
  `SCATTI_CCNL` già nel codice: A1 11,62 · A2 13,43 · B1 16,27 · C1 18,59 · C2 19,63 · C3 20,66 ·
  D1 20,66 · D2 23,24 · D3 26,86 · E1 26,86 · E2 31,50 · F1 39,51 · F2 46,48. La colonna del
  massimo (D1 **103,30** = 5 × 20,66) conferma anche **`SCATTI_MAX = 5`**.
  🚫 **CHIUSA la questione dei 61,98 €**: quella fonte secondaria è **smentita** dalla tabella
  ufficiale (61,98 sarebbe 3 scatti, e il massimo è 5 = 103,30). **Non riproporla.**

- 🖨️ **IL REPORT PER L'UFFICIO PAGHE, E LE CINQUE COSE CHE MANCAVANO SUL TABELLONE**
  (ver151 · ver152 · ver153, 11/11/2026, richiesta di Christian: «un pdf a4 report in dipendenti
  che segnali giornalmente la presenza, AN oppure altra assenza retribuita indicando P … e a
  parte il totale supplementare da dare all'ufficio paghe che elabora i cedolini mensilizzati»,
  più «devo vedere per ognuno sul tabellone ore ordinarie effettivamente rese, ore di assenza
  retribuita (suddivise per voce), ore di assenza non retribuita, riposi domenicali,
  supplementari». Sue risposte: **«Il supplementare è quello che tu chiami nel tabellone
  Risultato del mese, che in realtà può essere anche negativo o pari. Ci vanno dentro i
  mensilizzati (da ottobre 26 sono tutti mensilizzati)»**, **«Mal 0h e cassa sono assenze
  retribuite, asp 0h non è retribuita, festng è retribuita ma non rientra nel calcolo»**,
  **«Mal 0h va tra i retribuiti, la dicitura lasciala perché mi ricorda che l'INPS non paga»**,
  **«2a»** sul totale dell'anno, e **«Nu\* e main»**.)

  - 🔑 **ver151 — CHI COPRE LE ORE DOVUTE E CHI NO.** Il campo `pay` dei `CODICI` esisteva dal
    primo giorno ma **era letto in UN SOLO punto** (il conteggio dei Riepiloghi): `coverAbsHours`
    contava **tutte** le celle con un codice, tranne `--` e `AN`. Quindi un `ASP 0h`
    (**non** retribuita) e un `FESTNG` (retribuita ma **da pagare in più**) coprivano le ore
    dovute come un giorno di ferie, e **il Risultato del mese risultava più alto del vero**.
    - **Funzione nuova `copreOre(cv)`**, il punto **unico** che decide: fuori `--` e `AN` (ore non
      dovute), fuori chi ha `pay:false` (**`ASP 0h`**), fuori **`FESTNG`** (si paga in più), dentro
      tutto il resto.
    - **Funzione nuova `assMese(rec,dp,y,m)`**, che in **una** passata torna tutto ciò che serve:
      `cop` (giorni e ore che coprono, **per voce**), `nonRetr` (idem per le non retribuite),
      `festngCelle`, `riposi` (`{gg, dom}`) e la `quota` del giorno.
    - ⚠️ **`coverAbsHours` NON è stata riscritta: ora DELEGA** (`assMese(...).cop.ore`), così il
      numero resta **lo stesso** per tutti i codici che coprivano già. È nell'elenco delle cose da
      non toccare: è stata toccata **solo** sotto la sua istruzione esplicita dell'11/11/2026.
    - 🏷️ **`MAL 0h` e `CASSA` passano a `pay:true`.** ⚠️ **La dicitura «Malattia non pagata»
      RESTA**, per sua richiesta: «mi ricorda che l'INPS non paga». Non correggerla.
    - ➕ **Punto 2a: anche il totale dell'ANNO conta i permessi orari.** `bancaMeseA` somma ora
      `permOreMese(rec).pagate`, quindi la **Query → ⚡ Straordinario** e il blocco
      **RECUPERO / ORE NUOVE** del Report dicono la stessa cosa del riquadro del Tabellone, che i
      permessi li contava dalla **ver93**. Prima il mese e l'anno si contraddicevano.
    - 🔴 **QUANTO CAMBIA, MISURATO SUI DATI VERI prima di toccare qualunque cosa**: `ASP 0h` **0
      celle**, `MAL 0h` **27 celle (tutte ≤ settembre 2026)**, `FESTNG` **7 celle (tutte dicembre
      2025)**, permessi orari **0**, mensilizzati **16 su 16 dal 01/10/2026**. Quindi:
      `bancaMeseA` cambia in **7 casi, TUTTI in dicembre 2025**, e in **NESSUNO** di ottobre 2026,
      cioè il mese che va in paga; il **totale dell'anno è identico per tutti e 16**; il riquadro
      del Tabellone dice le stesse cose. Nei **Riepiloghi** i 27 giorni di `MAL 0h` passano da
      **non retribuiti a retribuiti** (836 → 863 e 27 → 0): è esattamente ciò che ha chiesto.
    - ⚠️ **Conseguenza dichiarata sul COSTO ORARIO**: `coverAbsHours` è usata anche da
      `oreLavorabiliMese`/`oreSuppPeriodo`, quindi i periodi che **contengono dicembre 2025**
      cambiano di poco. **Misurato in esecuzione** (`nr153.cjs`, ver150 contro ver153, due
      periodi): gennaio → ottobre **2026** costo, ore e €/h **identici per tutti e 16**
      (0 differenze); gennaio → dicembre **2025** **4 schede su 16** cambiano, e cambia **solo il
      costo, non le ore**:
      | scheda | ver150 | **ver153** |
      |---|--:|--:|
      | n.1 | 8.288,89 € · 17,84 €/h | **8.237,86 € · 17,73** |
      | n.2 | 16.944,20 € · 18,32 €/h | **16.908,20 € · 18,28** |
      | n.8 | 5.909,03 € · 6,63 €/h | **5.905,62 € · 6,63** |
      | n.9 | 3.224,36 € · 21,35 €/h | **3.170,51 € · 21,00** |
      ⚠️ **Il costo SCENDE**, ed è il verso giusto: un `FESTNG` non copre le ore dovute, quindi
      le ore lavorabili salgono e le **ore aggiuntive al +27% scendono**. Sui periodi senza
      `FESTNG`/`ASP 0h` non si muove un centesimo.

  - 👁️ **ver152 — le cinque cose, sul Tabellone, sotto ogni scheda.** Di quelle che ha elencato
    ce n'erano già due (le **ore rese** sono il «TOT calcolato», il **supplementare** è il
    «Risultato del mese»); mancavano il **dettaglio per voce** delle assenze retribuite (c'era
    solo il totale), le **non retribuite** e i **riposi**. Riga nuova `.ass-line` con le
    pastiglie: «Assenze retribuite: FERIE **2 gg** = **6,012 h** · … · in tutto …»,
    «Non retribuite: …», la pastiglia **FESTNG … — si paga in più** e «Riposi: **N** (di cui
    domeniche **M**)».
    - ⚠️ **Nessun calcolo nuovo**: i giorni li conta `assMese`, la stessa funzione di
      `coverAbsHours`. ⚠️ **Diciture nuove, scritte da Claude.**
    - 🐞 **UN MIO ERRORE TROVATO DALLA MISURA**: la prima stesura metteva `.ass-lbl` a **12px** e
      le scritte sotto i 12,5px fuori dalle griglie passavano da **7 a 13**, contro il §10.6.
      Portata a **12,5px**: misurato **7 → 7** a 390 · 1280 · 1700px, larghezza di pagina
      identica, comandi sotto i 32px **140 → 140**.
    - 🧹 Il riquadro del Risultato del mese ora riceve il numero **già fatto** da `bancaMeseA`
      (prop `banca`) invece di ricalcolarlo per conto suo: era l'unico punto in cui lo stesso
      conto esisteva in due copie. **Verificato in esecuzione**: ogni numero a video **è**
      `bancaMeseA`.

  - 🧾 **ver153 — «🖨️ Report PDF A4 mensilizz.»** (dicitura del pulsante **scelta da
    Christian**), accanto al Report che c'era. Funzione nuova **`esportaPDFMens(state, pairs)`**;
    ⚠️ **`esportaPDF` NON è stata toccata** (verificato: continua a stampare le ore in
    *ore,minuti* e la riga «TOT ORE RESE»).
    - **Pagina delle presenze**, giorni in riga e persone in colonna come il Report storico:
      **`P`** dove ci sono ore scritte (verde, più grande), **`AN`**, **`R`** per riposi e
      domeniche, e **il codice** per ogni assenza, col suo colore del Tabellone; in fondo la riga
      **«gg P»**. I festivi restano la colonna rossa del giorno, e un permesso orario porta i
      **`***`** con «+ aggiunta / come sotto \*\*\*», come nel Report storico.
    - **Pagina per l'ufficio paghe**: una riga per persona con *Ore dovute · Ore rese · Ass.
      retrib. (h) · Fest. godute (h) · Permessi (h) · **SUPPLEMENTARE** · Fest. non godute
      (gg / h) da pagare in più*, più la riga **TOTALE**. Il supplementare porta **il segno**
      (rosso se in più, verde acqua se in meno, verde se in pari: gli stessi colori della
      **ver88**) perché «può essere anche negativo o pari».
    - **Terza tabella «I giorni, voce per voce»**: `gg P`, `gg AN`, `Riposi (di cui dom.)`, una
      colonna **per ogni voce usata in quel mese** (colorata come nel Tabellone) e `gg non
      retrib.`
      ⚠️ **SUPERATA dalla ver154**: non esiste più come tabella a sé — è stata fusa nella
      tabella delle paghe (le retribuite in ORE) e i conteggi in giorni sono finiti **in calce
      alla griglia delle presenze**. Vedi la scheda 🧾 della ver154.
    - 🚦 **Ci vanno SOLO i mensilizzati** (in forza **e** `mensilizzato` a quella data). Se in quel
      mese non ce n'è nessuno il foglio **lo dice** invece di restare muto; chi non ha il mese
      compilato porta «mese non compilato» al posto di uno zero; e nei mesi **prima di ottobre
      2026** il supplementare è «**—**» con una riga che spiega perché (la base mensile parte da
      `BM_DAL_YM`).
    - 🎌 **Le festività non godute arrivano dal CALENDARIO**, non dalle celle: sua decisione —
      «il 4 novembre per la legge «cade» la domenica dopo il primo novembre … Le festività non
      godute sostanzialmente quindi io non le segnerò mai nel tabellone». Sono **retribuite** ma
      **fuori** dal supplementare, e il foglio scrive «si pagano IN PIÙ del supplementare».
      ⚠️ In ver153 la quota era quella delle **godute** (`oreSett/ggSett`), diversa dal
      `monte/26` del Costo orario. ✅ **CHIUSO nella ver154** («2 uniforma su monte/26»): ora
      è `quotaGiorno`, la stessa del Costo orario.
    - ⚠️ **Diciture nuove, scritte da Claude**, tutte tranne il nome del pulsante.
      ⚠️ **Le quattro righe di legenda in calce sono state TOLTE dalla ver154** (Christian:
      «NON METTERLA»): non rimetterle.
    - **Provato in esecuzione** (`ver153.cjs`, **46 controlli su 46**, zero errori di pagina, con
      il finto jsPDF che esegue davvero `didParseCell`/`didDrawCell`): i due pulsanti; la finestra
      «Esporta PDF A4 mensilizz.»; su ottobre 2026 **36 P · 9 AN · 9 MAL · 44 R** e **nessun
      numero di ore** nella griglia; le 8 colonne delle paghe e il TOTALE; **ogni supplementare
      del PDF è esattamente `bancaMeseA`**; «mese non compilato»; la tabella dei giorni con le
      voci usate; un caso costruito con `FERIE`, `ASP 0h`, `FESTNG` e un permesso (i `***` e la
      riga «Aggiungere 2,00 ore di permesso (EXF)»); un mese **senza mensilizzati** che lo dice;
      un mese **prima di ottobre 2026** con «—» su tutte le righe, sul TOTALE e con la sua riga di
      spiegazione; e il **Report vecchio identico**.
    - ⚠️ Allora l'**impaginazione vera** non era verificabile da qui. ✅ **Dalla ver156 lo è**:
      vedi la scheda 🖨️ della ver156.

  - **Batteria rieseguita sulla ver153, confrontata con lo storico, ZERO falliti nuovi**:
    `sc-dip-A` **38/3** · `sc-dip-B` **32/2** · `sc-dip-C` **106/1** · `sc-dip-D` **11/0** ·
    `ver144` **14/0** · `ver145` **7/0** · `ver146` **27/1** · `ver147` **26/1** · `ver149`
    **29/0** · `ver150` **31/0** · `ic-fodip-A` **19/1** · `ic-fodip-B` **20/1/1** · `ver151`
    **27/0** · `ver152` **23/0** · `ver153` **46/0** · `nr153` **5/0**.
    ⚠️ **Tutti i «falliti» sono gli STESSI di prima e sono attese sbagliate dei MIEI script**,
    non difetti dell'app (verificato riga per riga contro le uscite salvate delle versioni
    precedenti: identiche, stesso messaggio).
    ⚠️ In **quattro** script l'attesa della targhetta era scritta a mano (`ver149`, `ver150`,
    `ver151`, `ver152`): **aggiornata, non aggirata**.

- 👥 **DUE PERSONE CON LO STESSO NOME NON SI FONDONO PIÙ IN SILENZIO** (ver150, 10/11/2026,
  punto **1** dell'elenco consegnato dopo il collaudo delle interconnessioni, risposta di
  Christian: «**avvisa**»).
  - 🔴 **Il difetto, misurato.** L'unico identificativo che attraversa il confine fra le app è il
    **nome**, scritto a mano in **due anagrafiche diverse**; e dalla **ver149** il confronto usa
    `foChiave`, che ignora accenti e apostrofo finale — quindi due nomi possono diventare
    omonimi **senza che si veda**. Due casi, tutti e due silenziosi:
    1. **due account in Fogli ore con lo stesso nome**: in `foLeggiMese` l'aggregato di uno
       sovrascriveva quello dell'altro, e la riga del confronto mostrava le ore **di una sola
       persona** come se fossero di questa;
    2. **due schede in QUESTA app con lo stesso nome**: entrambe venivano confrontate con lo
       stesso account, e **📤 Pubblica i residui** scriveva **due volte sullo stesso documento**
       `residui/<uid>`, così il residuo di una finiva addosso all'altra. **Misurato sulla
       ver149**: due schede che dicono **655** e **703** h di residuo, e nel database ne resta
       **703** — l'operatore vedrebbe il numero dell'altra persona, e nessun avviso lo diceva.
  - **Che cosa fa la ver150**:
    - **funzioni nuove** `foRaggruppaPerChiave`, **`foOmonimiUtenti`** (gli account di Fogli ore
      che condividono un nome) e **`dipOmonimi`** (le schede di qui che lo condividono), più
      `dipAmb` in `App`;
    - in **`foLeggiMese`** le chiavi ambigue vengono **togliere** da `perNome` (quel numero
      sarebbe una bugia) e finiscono in **`perNome.__ambigue`**;
    - nella **scheda del mese** un **riquadro rosso** dice «**Due persone con lo stesso nome**
      — NOME · in Fogli ore ci sono 2 account con questo nome / qui dentro ci sono 2 schede con
      questo nome · il confronto con Fogli ore è **sospeso** e il residuo **non viene
      pubblicato**… Per sbloccarlo distingui i nomi nelle due anagrafiche», e **il confronto non
      esce più** (`foDiff` torna `null`);
    - in **`pubblicaResidui`** gli omonimi vengono **saltati**: né pubblicati né tolti. La
      conferma li elenca sotto «**OMONIMI (saltati…)**» con quanti account e quante schede, e
      l'avviso compare **anche** quando sono l'unica cosa rimasta (altrimenti non ci sarebbe
      nessuna conferma in cui dirlo);
    - il **promemoria della ver149** («I residui pubblicati non sono più aggiornati») **non li
      nomina più**: non si possono pubblicare, quindi nominarli sarebbe un invito inutile.
  - ⚠️ **Christian ha scelto «avvisa», NON «somma»**: non sommare le ore di due omonimi, e non
    scegliere «la prima» o «l'ultima». ⚠️ **Diciture nuove, scritte da Claude.**
  - ⚠️ **Un residuo già pubblicato per un nome diventato ambiguo NON viene toccato**: né
    riscritto né cancellato (verificato in esecuzione). Resta quello di prima finché i nomi non
    vengono distinti.
  - ⚠️ **Nessun calcolo è stato toccato**, e `users`/`timesheets` di Fogli ore restano in
    **sola lettura**.
  - **Provato in esecuzione** (`ver150.cjs`, **31 controlli su 31**, zero errori di pagina): il
    confronto diretto con la **ver149** (la riga del confronto che usciva comunque, e il residuo
    703 scritto al posto del 655); il riquadro rosso nei **due** casi, col colore misurato
    (`#fef2f2` / `#dc2626`); il confronto **sospeso**; la conferma che elenca gli omonimi e dice
    come si sbloccano; nessun residuo scritto per l'omonimo e quello già pubblicato **intatto**.
  - ✅ **NON REGRESSIONE, misurata**: senza omonimi la riga del confronto è **identica** a quella
    della ver149, il riquadro rosso non compare, la pubblicazione scrive **gli stessi residui con
    gli stessi numeri** e la conferma non nomina nessun omonimo.
  - ⚠️ **Resta vero che l'abbinamento è sempre sul NOME**: non esiste nessun codice condiviso
    fra le app. Questa versione non lo rende più sicuro, lo rende **non silenzioso**.
  - **Batteria rieseguita, confrontata con lo storico, zero falliti nuovi**: `sc-dip-A` **38/3** ·
    `sc-dip-B` **32/2** (e dentro c'è **ver140 contro ver150: 0 differenze sui 16**) · `sc-dip-C`
    **106/1** · `sc-dip-D` **11/0** · `ver144` **14/0** · `ver145` **7/0** · `ver146` **27/1** ·
    `ver147` **26/1** · `ver149` **29/0** · `ic-fodip-A` **19/1** · `ic-fodip-B` **20/1/1** ·
    `nr149` **4/0**.
    ⚠️ **Tutti i «falliti» sono gli STESSI di prima e sono attese sbagliate dei MIEI script**,
    non difetti dell'app. Quello di `ic-fodip-A` è stato **riprovato sulla ver149** e dà lo
    stesso identico fallito con lo stesso messaggio: è **preesistente**.
    ⚠️ In `ver149` l'attesa della targhetta era scritta a mano: **aggiornata, non aggirata**.
    🐞 In `nr149` il mio stesso aggiornamento dell'etichetta aveva **rotto lo script** (il
    confronto leggeva ancora la chiave vecchia e andava in errore): corretto e **rieseguito**,
    perché senza quello la non regressione numerica non era dimostrata.
  - ✅ **NON REGRESSIONE NUMERICA, misurata**: **ver148 e ver150 danno costo, ore e €/h
    IDENTICI per tutti e 16 i dipendenti veri** (gen→ott 2026, **0 differenze**).

- 🔗 **TRE RISPOSTE DI CHRISTIAN SUL COLLEGAMENTO CON FOGLI ORE** (ver149, 10/11/2026, punti
  **5** «Ricorda», **6** «Se tolgo il tetto, non deve vedere più niente» e **8** «Ignorali e
  attenzione a accenti e apostrofi in fine di parola, perché si equivalgono», dall'elenco
  consegnato dopo il collaudo delle interconnessioni).
  - 🗑️ **6 — togliendo il massimale, il residuo si CANCELLA.** Prima il documento `residui`
    restava dov'era e l'operatore continuava a leggere «Ti restano 649,00 h» **per sempre**.
    Ora **📤 Pubblica i residui** legge la collection `residui` (l'admin può: le regole gli danno
    `read, write`), e **cancella** il documento di chi non ha **più nessun massimale**.
    - ⚠️ **La condizione è `tettiList(dp).length === 0`**, cioe' «nessun massimale scritto in
      scheda», **NON** «nessun massimale per il mese che sto guardando»: altrimenti, aprendo un
      mese fuori dal periodo del tetto, si cancellerebbe il residuo di chi ce l'ha ancora.
      **Misurato**: guardando gennaio 2026 (fuori dall'a.s. 2026/27) **nessun residuo viene
      toccato**. **Non cambiare questa condizione.**
    - ⚠️ I documenti `residui` che **non corrispondono a nessun dipendente di oggi NON si
      toccano**: vengono solo contati nella conferma, perché possono essere di qualcuno che non è
      più nell'elenco.
    - ⚠️ Se la **lettura dell'elenco** non riesce, la pubblicazione va avanti **senza cancellare
      niente** e la conferma lo dice.
    - La conferma elenca a chi viene **TOLTO** il residuo e l'esito lo ripete.
      ⚠️ **Diciture nuove, scritte da Claude.**
  - ⏰ **5 — il promemoria di ripubblicare.** Il residuo che l'operatore vede dentro Fogli ore è
    una **fotografia**: se non si premeva 📤 continuava a vedere il numero vecchio, e **niente lo
    diceva**. Ora, dopo una pubblicazione riuscita, quanto è stato pubblicato a ciascuno si tiene
    da parte in **`LS_RESPUB`** (`<LS_KEY>__residuipub`), e se i numeri di oggi sono diversi
    compare un riquadro giallo nella barra del Tabellone che **nomina le persone** e dice di
    premere 📤. ⚠️ La chiave sta **fuori dai dati**, come il timbro della ver144: il **formato
    del documento e del backup NON cambia** e **non serve premere 💾**. ⚠️ Vale per **questo
    browser**. ⚠️ **Dicitura nuova, scritta da Claude.**
  - 🔤 **8 — accenti e apostrofo finale si equivalgono.** L'unico identificativo che attraversa
    il confine fra le app è il **nome scritto a mano in due anagrafiche diverse**, e `foNorm`
    confrontava lettera per lettera: «NICOLO'» e «NICOLÒ» erano **due persone diverse** e le ore
    non si abbinavano. Funzione nuova **`foChiave(s)`**: toglie i segni con **NFD** e
    l'**apostrofo in fine di parola**. ⚠️ **`foNorm` NON è stata toccata**: serve a come il nome
    si **vede**; `foChiave` serve solo a **confrontare**, nei **quattro** punti del confronto
    (chiave del mese, riga del confronto, e le due mappe della pubblicazione).
    ⚠️ **L'apostrofo DENTRO la parola non si tocca**: «D'AMICO» resta «D'AMICO».
    **Misurato nel percorso vero**: «FERRARÈ» in Fogli ore e «FERRARE'» in Dipendenti **si
    abbinano** e il residuo viene scritto.
  - ✅ **NON REGRESSIONE, misurata**: **ver148 e ver149 danno costo, ore e €/h IDENTICI per tutti
    e 16 i dipendenti veri** (gen→ott 2026, **0 differenze**), zero errori di pagina su entrambe.
  - **Batteria rieseguita, confrontata con lo storico**: `sc-dip-A` **38/3** (uno **in più** di
    prima: il negativo in «Compila veloce» chiuso dalla ver148) · `sc-dip-B` **32/2** (identico,
    e dentro c'è **ver140 contro ver149: 0 differenze sui 16**) · `sc-dip-C` **106/1** (identico)
    · `sc-dip-D` **11/0** · `ver144` **14/0** · `ver145` **7/0** · `ver146` **27/1** · `ver147`
    **26/1** (uno in meno di prima) · `ic-fodip-A` **19/1** (identico) · `ic-fodip-B` **20/1/1**
    (identico) · `nr149` **4/4**.
    ⚠️ **Tutti i «falliti» sono gli STESSI di prima e sono attese sbagliate dei MIEI script**,
    non difetti dell'app: il valore «13,» durante la battitura, l'avviso a comparsa che è
    transitorio, il 🗑 che sta nel **Tabellone** e non in Anagrafica, la tendina E.A.R. il cui
    `<label>` è un **fratello** e non un padre, il titolo di sezione che `innerText` restituisce
    in **MAIUSCOLO**, il conteggio dei pezzi su un periodo già diviso in 13, il valore di una
    casella letto da `innerText`, e la finta Firestore che fa cadere **solo le scritture**.
  - **Provato in esecuzione** (`ver149.cjs`, **29 controlli su 29**, zero errori di pagina):
    la chiave che equipara accenti e apostrofo; il percorso vero dell'abbinamento; il residuo che
    **sparisce** dal database e il riquadro che **non compare più** dentro Fogli ore; la guardia
    del mese fuori periodo; il residuo di chi ha ancora il massimale che **resta**; e il
    promemoria che compare quando si cambiano le ore, nomina la persona, sparisce ripubblicando e
    dice «massimale tolto» quando il tetto viene tolto.

- 🚫 **«COMPILA VELOCE» NON ACCETTA PIÙ I NEGATIVI** (ver148, 09/11/2026, difetto **trovato dal
  SECONDO collaudo** e corretto applicando la regola che Christian aveva già dato ad **A4**:
  «vieta sempre i negativi nelle celle compilabili da me»).
  - 🔴 **Misurato prima di correggere**: battendo **`-3`** nella finestra «Compila veloce» la nota
    diceva «ore: -3», il pulsante restava **ACCESO** e premendolo scriveva **22 celle a −3**, con
    **TOT calcolato −66,00** e TOT teorico −66,000. Anche `-12` e `-0,5` passavano.
  - **Perché era rimasto aperto**: nella cella del Tabellone il meno non si può scrivere (ver102,
    il modello `^\d{0,2}([.,]\d{0,2})?$`), ma **«Compila veloce» NON passa da `CellInput`** — è
    la stessa ragione per cui servirono la **ver143** (il tetto delle 13 ore) e la **ver144** (il
    testo libero). Sul **segno** il buco era rimasto: `-3` è un numero valido e sta sotto le 13.
  - **La correzione**: bandierina **`valNegativo`** accanto a `valOltreIlTetto` e `valNonValido`;
    il pulsante **«Compila N giorni» si spegne** e la nota diventa rossa con
    «**Le ore non possono essere negative.**» ⚠️ **Dicitura nuova, scritta da Claude**, come
    quelle della ver142/143/144.
  - ⚠️ **I codici non sono toccati** (FERIE, MAL, EXF… passano come prima) e lo **zero** resta
    ammesso: serve per azzerare un mese.
  - **Provato in esecuzione** (`sc-dip-C.cjs`): `-3` · `-12` · `-0,5` e il solo `-` spengono il
    pulsante e la nota dice il motivo; `7` · `13` · `0` · `12,5` · `FERIE` passano; **forzando il
    clic nessuna cella viene scritta**; con `7` il mese si riempie ancora.

- 🧪 **IL RIQUADRO «SIMULAZIONE»: LE GIALLINE CHE RESTANO, TUTTE IN UN POSTO** (ver147,
  09/11/2026, Christian: «**Simulazione a1 provvedi**», cioè il pezzo che mancava di **A1** —
  sua frase: «Solo i dati per le simulazioni puoi tenerli nella scheda costo orario,
  eventualmente creando un box apposito con celle gialline per inserire i dati»).
  - **Dove sta**: un quarto riquadro in fondo alla scheda del Costo orario, dopo *Le ore da
    dichiarare*, con il filetto **ocra** invece di azzurro, titolo **«🧪 Simulazione»**.
  - **Che cosa ci è finito dentro**, spostato **senza toccare niente**: **Mesi di contratto** (con
    l'avviso giallo della ver108), **Settimane del periodo** e **Settimane davvero lavorabili**
    (con l'avviso della ver133) e il pulsante **«↺ Rimetti i valori calcolati»**, che ora svuota
    **tutte e tre** in una sola copia dello stato (ver107).
  - 🚦 **In cima il riquadro dice se stai simulando**: in verde «✅ **Non stai simulando niente**»
    oppure in giallo «⚠️ **Stai simulando.** L'app sta usando quello che hai scritto a mano per:
    …», che nomina **anche** gli **scatti**, il **superminimo** e le **ore scritte a mano** —
    quelli restano dove sono (accanto a ciò che forzano) e il riquadro dice dove svuotarli.
    Serviva perché una forzatura rimasta scritta cambia i numeri e prima bisognava andarla a
    cercare in giro per la scheda. ⚠️ **Diciture nuove, scritte da Claude.**
  - **Fuori dal riquadro**: «Mesi di contratto» resta visibile in *Il contratto* ma **grigia e di
    sola lettura**, e le due righe delle settimane nella tabellina delle teoriche diventano **di
    sola lettura**, con la nota «⚠️ scritte a mano in 🧪 Simulazione» quando lo sono.
  - 🐞 **DIFETTO PREESISTENTE TROVATO E CHIUSO QUI**: la casella «Mesi di contratto» era
    l'**ultima** con il difetto della **ver80** (il rimborso km): da vuota mostrava il valore
    calcolato (**12**), quindi battendo una cifra in fondo diventava **«125»** e il costo passava
    da **18.197,43 € a 164.566,02 €**. **Misurato in esecuzione, identico nella ver146.** Ora è
    vuota con il calcolato come **segnaposto**, come le due righe delle settimane.
    ⚠️ **Nessun calcolo è cambiato: cambia solo cosa si vede da vuota.**
  - ✅ **NON REGRESSIONE, misurata due volte**: **ver146 e ver147** danno costo e €/h **identici**
    per tutti e **16 i dipendenti veri** (gen→ott 2026, **0 differenze**); e — prova più forte —
    **ver140 e ver147**, cioè *prima e dopo tutta la catena ver141→ver147*, danno anch'esse
    **0 differenze sui 16**.
  - **Provato in esecuzione** (`ver147.cjs` **25/27** + `sc-dip-B.cjs`): il riquadro c'è col
    filetto ocra; le tre caselle partono **vuote** col segnaposto; senza niente scritto dice che
    non stai simulando e **non** mostra il ↺; scrivendo le settimane il costo cambia, l'elenco
    nomina la leva e la tabellina delle teoriche dice «scritte a mano»; scrivendo i mesi l'avviso
    della ver108 compare **dentro** il riquadro e **non più** in «Il contratto»; il ↺ svuota tutte
    e tre e **il costo torna esattamente quello di prima**.
    ⚠️ **I due «falliti» su 27 erano attese sbagliate del mio script** (leggevo il valore di una
    casella da `innerText`, che non lo contiene, e mi aspettavo vuota la casella dei mesi prima
    della correzione del difetto della ver80).

- 🏛️ **I DATI DEL COSTO SI SCRIVONO IN ANAGRAFICA, E POSSONO AVERE UN PERIODO** (ver146,
  09/11/2026, punto **A1** della ricognizione, risposta di Christian: «tutto ciò che può stare in
  anagrafica ci stia, **anche magari temporizzando**: ad esempio, se ti do un rimborso, può
  essere che non sia perpetuo, ma abbia un tempo proprio (ad esempio mensile da gen26 a giu26).
  Solo i dati per le simulazioni puoi tenerli nella scheda costo orario»).
  - **Sezione nuova in ANAGRAFICA: «Costo del lavoro»**, con le nove voci che prima si
    scrivevano nella scheda del Costo orario: *Premi (tempo pieno) €*, *Premio €/mese*,
    *Rimborso km €* + *come si conta*, *Ore/mese sotto soglia perse*, *TFR accantonato al 31/12 €*
    + *anno*, *Giornate di ferie residue*, *Mesi di maternità*, *Giorni settimanali*.
  - 🕐 **Il periodo**: le tre voci **ricorrenti** (premi, premio al mese, rimborso km) hanno un
    **dal** e un **al** facoltativi, scritti come `mm/aaaa`. Vuoti valgono sempre; scritti,
    **fuori da quei mesi la voce vale ZERO**. `firmaMese` li guarda, quindi **il periodo si
    taglia da solo** al mese in cui la voce parte o finisce, e ogni pezzo porta il suo.
  - **Funzioni nuove** (accanto a `superminimoAt`): `mmAnno`, **`anaVoceNum`**, `anaVoceTesto`,
    `anaDentroIlPeriodo`, **`voceAnaAt(dp,campo,y,m)`** e **`voceAnaPeriodo(dp,campo,pairs)`**.
  - 🔑 **REGOLA DI SICUREZZA, ed è la ragione per cui non si rompe niente**: se in Anagrafica la
    casella è **vuota**, la funzione torna **`null`** e il motore continua a leggere il **vecchio
    valore** della scheda del Costo orario, esattamente come prima — lo stesso meccanismo degli
    «scatti riconosciuti» della ver135. ⚠️ **Nessun dato già scritto smette di funzionare.**
  - **Nel Costo orario** quelle nove caselle sono ora **grigie e di sola lettura**, e la nota
    sotto dice da dove arriva il numero: «si scrive in ANAGRAFICA → Costo del lavoro» oppure
    «da scrivere in ANAGRAFICA → Costo del lavoro (qui c'è ancora il vecchio valore della
    scheda)». ⚠️ **Diciture nuove, scritte da Claude.**
  - 🔴 **L'esempio di Christian, misurato in esecuzione**: su una persona vera, periodo gennaio →
    dicembre 2026, un rimborso di **100 €/mese**:
    | | costo |
    |---|--:|
    | senza rimborso | 18.197,43 € |
    | 100 €/mese **sempre** | 19.397,43 € (**+1.200,00**) |
    | 100 €/mese **solo da gennaio a giugno** | 18.797,43 € (**+600,00**) |
    **Esattamente la metà**: la temporizzazione funziona mese per mese.
  - ✅ **NON REGRESSIONE, misurata**: con l'Anagrafica vuota **ver145 e ver146 danno costo e €/h
    identici per tutti e 16 i dipendenti veri** (gen→ott 2026, **0 differenze**).
  - **Provato in esecuzione** (`ver146.cjs`, **27 controlli su 28**, zero errori di pagina): la
    sezione c'è con tutte e nove le voci e le caselle del periodo; il rimborso entra nel costo e
    con il periodo costa la metà; le nove caselle del Costo orario sono **grigie e disabilitate**
    e mostrano il valore scritto in Anagrafica.
    ⚠️ **L'unico «fallito» era un'attesa sbagliata del mio script**: controllavo che il numero
    dei pezzi aumentasse, ma quel periodo era **già diviso in 13 pezzi** (uno per mese), quindi
    il taglio in più non si poteva vedere dal conteggio. Che la temporizzazione agisca è provato
    dal numero: +600,00 invece di +1.200,00.
  - ✅ **Il resto di A1 è stato fatto nella ver147**: vedi la scheda 🧪 qui sopra.

- 🧹 **VIA LA TENDINA MORTA, E LA FRASE CHE MENTIVA** (ver145, 09/11/2026, due risposte di
  Christian alla ricognizione delle questioni aperte: «a7: togli» e «a8: correggi»).
  - **A7 — tolta la tendina «Tabella CCNL» dai valori comuni.** Stava lì dalla ver128, ma dalla
    **ver137 non veniva più letta** (`tabScritta = ""`): il collaudo del 09/11/2026 ha
    **misurato** che forzandola il costo non cambiava di un centesimo. A video sembrava un
    comando vivo. ⚠️ **Il valore eventualmente salvato in `costoComune.tabella` NON è stato
    cancellato**: semplicemente non si legge e non si scrive più, come `ana.proroAvvio` dalla
    ver69 — **verificato** che un «Ott24» già nei dati resta innocuo. La tabella si sceglie
    sempre dalla data e si aggiorna da **⚙ AGGIORNA TABELLE CCNL**, che resta.
  - **A8 — corretta la frase in cima a *La retribuzione***. Diceva «**Scegli il livello e il
    minimo si compila da sé**», ma dalla ver137 il livello **non si sceglie più da lì**. Ora dice
    «**Il livello arriva da ANAGRAFICA → Contratto e il minimo dalla tabella CCNL in vigore.**»
    ⚠️ **Dicitura nuova, scritta da Claude su autorizzazione esplicita di Christian**: era stata
    segnalata e lasciata ferma dal 09/11 proprio per il §10.6.
  - **Provato in esecuzione** (`ver145.cjs`, **7 controlli su 7**, zero errori di pagina).

- 🔐 **DUE SCHEDE APERTE NON SI CANCELLANO PIÙ A VICENDA** (ver144, 09/11/2026, difetto trovato
  dal collaudo generale e corretto su richiesta di Christian: «1 fallito: correggi»).
  - 🔴 **Il difetto, misurato**: con **due schede aperte sullo stesso browser**, la scheda A
    scriveva 11,25 e salvava; poi la scheda B — aperta **prima** — scriveva 12,75 e salvava, e
    **l'11,25 spariva**, **senza nessun avviso**. Causa: `doSave` riscrive **l'intero stato**
    dalla memoria della propria scheda, quindi vince l'ultimo che preme 💾.
  - **La difesa è un TIMBRO**: a ogni salvataggio riuscito `saveLocal` scrive una chiave a parte
    **`LS_TIMBRO`** (`<LS_KEY>__timbro`) con un numero sempre diverso, e **torna quel timbro**
    invece di `true` (una stringa non vuota resta "vera", quindi i controlli esistenti non
    cambiano). Ogni scheda ricorda in **`timbroMio`** il timbro trovato all'avvio o scritto da
    lei. `doSave` confronta: se il timbro nella memoria è **diverso**, qualcun altro ha salvato
    nel frattempo e l'app **chiede** prima di sovrascrivere.
  - **La domanda** usa il `ConfirmModal` che c'era già: «**Un'altra scheda ha salvato dopo di
    te**» · «Se salvi adesso, QUELLE modifiche vengono sostituite… Per tenerle: annulla, fai un
    ⬇ Backup di sicurezza, poi ricarica la pagina (F5)» · pulsante «**Salva lo stesso**».
    ⚠️ **Dicitura nuova, scritta da Claude.**
  - ⚠️ **Il formato dei dati NON cambia**: il timbro sta in una chiave **sua**, fuori dallo
    stato, quindi il **backup JSON e il documento restano identici**.
  - ⚠️ **Vale per le schede dello STESSO browser.** Due computer diversi collegati al cloud non
    si vedono per questa strada: lì l'ultimo che salva vince, **come prima**. Non è stato
    toccato il percorso Firebase.
  - **Provato in esecuzione** (`ver144.cjs`, **14 controlli su 14**): A salva senza domande; B
    **avvisa** invece di sovrascrivere e intanto l'11,25 **è ancora lì**; **annullando** A resta
    e B non scrive; con «Salva lo stesso» B scrive davvero; e il **salvataggio successivo di B
    non richiede più conferma**. Zero errori di pagina.
- 🚫 **«COMPILA VELOCE» NON ACCETTA PIÙ TESTO LIBERO** (ver144, stessa richiesta: «2 fallito: ok
  fallo»). Scrivendo **`PIPPO`** la nota diceva «ore: PIPPO» e il pulsante riempiva **22 celle**
  (che la ver101 segnalava poi in rosso). Ora la bandierina **`valNonValido`** spegne il pulsante
  e la nota dice «**Qui va un numero di ore oppure un codice dell'elenco (FERIE, MAL, EXF…).**»
  ⚠️ **Dicitura nuova, scritta da Claude.** **Provato**: `PIPPO` e `ciao` spengono il pulsante,
  `7` · `12,5` · `FERIE` passano, `14` resta fermato dal tetto, e forzando il clic **nessuna
  cella viene scritta**.
  🟠 **NON corretto, per scelta di Christian** («3 fallito minore: pazienza»): un testo di **200
  caratteri** in un campo dell'anagrafica fa scorrere la pagina di lato (1.700 → 2.659 px; a 120
  caratteri ancora no).

- ⚡ **IL TETTO DELLE 13 ORE VALE ANCHE IN «COMPILA VELOCE»** (ver143, 09/11/2026, richiesta di
  Christian: «Estendi compila veloce»).
  - **Perché serviva**: `QuickFillModal` **non passa da `CellInput`** (è così dalla ver102),
    quindi il tetto della ver142 non lo toccava: di là un valore oltre le 13 ore sarebbe entrato
    lo stesso, e per di più **su decine di giorni in un colpo solo**.
  - **Come**: bandierina `valOltreIlTetto` (numero, non codice, oltre `ORE_MAX_GIORNO`); il
    pulsante **«Compila N giorni» si spegne** e la nota a lato diventa rossa con la stessa frase
    della ver142. ⚠️ **I codici non sono toccati**: FERIE, MAL, EXF… passano come prima.
  - **Provato in esecuzione** (`qf143.cjs`, **11 controlli su 11**): 7 · 13 · 12,5 passano;
    **14 · 20 · 99 · 13,5 spengono il pulsante** e mostrano il motivo; FERIE passa; premendo con
    7 il mese si riempie davvero (22 celle a 7,00). **Zero errori di pagina.**
  - 🔴 **BUCO ANCORA APERTO, TROVATO QUI E NON CHIUSO (serve il permesso di Christian)**:
    «Compila veloce» accetta anche **testo libero**. Scrivendo **`PIPPO`** la nota dice
    «ore: PIPPO», il pulsante resta acceso e **vengono scritte 22 celle**. L'app poi le segnala
    (tutte e 22 diventano **rosse** per la ver101 e compare la fascia di avviso), quindi il danno
    si vede e si può disfare, ma non dovrebbe essere possibile. **La correzione sarebbe la stessa
    riga**: rifiutare un valore che non è né un codice né un numero. **Chiesto a Christian il
    09/11/2026, in attesa.**

- ⏱️ **IN UN GIORNO NON SI SCRIVONO PIÙ DI 13 ORE** (ver142, 09/11/2026, scelta di Christian
  «ok 13» dopo che il collaudo generale aveva misurato che si potevano scrivere **99 ore in un
  giorno**).
  - **Com'era**: la ver102 limitava solo il **numero di cifre** (due), quindi `999` veniva
    rifiutato al terzo carattere ma restava `99`. Novantanove ore in un giorno entravano
    nel TOT, nel tetto annuo e nello straordinario **senza che niente lo segnalasse**.
  - **Ora**: costante **`ORE_MAX_GIORNO = 13`** e funzione **`oreEntroIlMassimo(t)`**, usate
    **sia** mentre si scrive (`cellaScritturaAmmessa`) **sia** all'uscita dalla cella
    (`cellaValoreFinale`). Il carattere che farebbe sforare **non entra**, esattamente come per
    gli altri rifiuti della ver102.
  - **L'avviso dice il motivo vero**: «**In un giorno non si possono scrivere più di 13 ore.**»
    (e, all'uscita, «… : la cella è stata lasciata vuota»), invece del messaggio generico «non è
    un codice né un numero», che sarebbe stato falso perché 14 **è** un numero.
    ⚠️ **Diciture nuove, scritte da Claude.**
  - ✅ **Verificato sui dati VERI prima di metterlo**: **nessuna cella supera le 13 ore** (il
    massimo mai scritto è **8,5**), quindi **nessun dato già presente diventa irraggiungibile**.
  - ⚠️ **NON toccato: «Compila veloce»**, che non passa da `CellInput` (è così dalla ver102):
    di là un valore oltre il tetto entrerebbe ancora. Da decidere con Christian se estenderlo.
  - ⚠️ **I codici non c'entrano**: FERIE, MAL, EXF… continuano a entrare come prima.
  - **Provato in esecuzione** (`ore142.cjs`): `13` → 13,00 e `12,5` → 12,50 **entrano**; `14`
    si ferma a `1`, `99` si ferma a `9`, `13,5` si ferma a `13`; incollare `20` non scrive
    nulla; l'avviso nomina il tetto. **Zero errori di pagina.**
  - 🔴 **UNA MODIFICA FATTA E SUBITO TOLTA, da non rifare**: nella **Query → Totale su
    intervallo** avevo creduto che con le date vuote comparisse la scritta **rossa** «Date non
    valide o intervallo rovesciato», e Christian aveva autorizzato a correggerla. **Era un mio
    errore di lettura**: l'app mostra già, in **grigio**, «**Inserisci le due date per calcolare
    il totale.**» (guardia `{(!bFrom||!bTo) ? … }`), e il rosso compare **solo** quando una data
    c'è davvero ed è sbagliata. La modifica è stata **rimossa**: il file è tornato identico.
    **Non riproporla.**

- 🎓 **L'E.A.R. DEGLI EDUCATORI D1 SI CALCOLA DA SOLO** (ver141, 09/11/2026, dato di Christian:
  «Vi sono stati due etar, ossia maggiorazioni per educatori con livello d1: dal 1° gennaio 2025
  € 41,00 mensili per il tempo pieno (= 0,248 euro orari); dal 1° settembre 2025 incremento a
  € 82,00 mensili (= 0,4969 euro orari); dal 1° gennaio 2026 transito al livello D2, con
  cessazione dell'E.A.R.» → sue scelte **1a** (tabella automatica) e **2** (finisce il
  31/12/2025 per tutti, qualunque livello)).
  - 🔑 **Perché non bastava scriverlo a mano**: l'unico posto dove un importo mensile con una
    decorrenza poteva stare era il **superminimo delle trasformazioni** (ver131). Sarebbero state
    **9 righe** da scrivere (3 persone × 3 gradini, l'ultimo con lo **0** per spegnerlo), e
    l'app lo avrebbe registrato come «superminimo»: la **lettera** di trasformazione avrebbe
    scritto «riconoscimento di un superminimo mensile di 41,00 euro», parola sbagliata.
  - **Modello dati**: costante **`EAR_TRANCHE`** = `[{dal:"01/01/2025",eur:41},
    {dal:"01/09/2025",eur:82},{dal:"01/01/2026",eur:0}]` e **`EAR_LIV = "D1"`**. Gli importi
    storici **non si sovrascrivono**: ogni mese usa la tranche in vigore allora.
  - **DUE condizioni, entrambe necessarie**: (a) la persona è segnata **educatore** in
    ANAGRAFICA → Contratto; (b) **in quel mese** il suo livello è **D1**. Così il passaggio a D2
    lo spegne **da sé**, senza nessuna data da scrivere, e la terza tranche a **0** lo spegne
    comunque dal 01/01/2026 anche a chi resta D1 — che è la risposta di Christian alla domanda
    sulla cessazione. ⚠️ **Non togliere nessuna delle due**: la (b) serve a non darlo ai D2, la
    terza tranche serve alla sua regola della data.
  - **Funzioni nuove** (accanto a `superminimoAt`): `earAl(y,m)`, **`eduOn(dp)`**,
    **`earMese(dp,y,m,liv)`** e **`earPeriodo(dp,pairs)`** (gemella di `superminimoPeriodo`).
  - **Dove entra**: in `calcCosto` il totale delle componenti diventa `K+L+M+N+EA`, quindi
    l'E.A.R. segue **importo orario, mensile fisso, 13ª, 14ª, festività, imponibili, contributi
    e TFR**, esattamente come il superminimo. ⚠️ **Scelta dichiarata**: piena incidenza su tutti
    gli istituti. Se la busta paga dicesse altro, va corretto.
  - **`firmaMese` lo guarda**, quindi **il periodo si taglia da solo** al 01/09/2025 e quando il
    livello non è più D1; ogni pezzo porta il suo (`ear: earMese(dp, pr0.y, pr0.m, vv.livello)`).
  - **A video**: in ANAGRAFICA → Contratto una tendina nuova **«Educatore (E.A.R.)»**
    (vuoto / SÌ / NO), **giallina** perché è un dato che scrive lui (tipo di campo nuovo
    `"sino"`); nel **Costo orario** la casella **«E.A.R. (educatore D1) €» è GRIGIA e di sola
    lettura**, come vuole il §10.6 e la direttiva «la scheda anagrafica è il motore»; e nella
    tabella «Come si divide il periodo» una **colonna E.A.R.**, che compare **solo** se in almeno
    un pezzo c'è davvero (`earCol`), per non allargare la tabella agli altri.
    ⚠️ **Diciture nuove, scritte da Claude**: «Educatore (E.A.R.)» e «E.A.R. (educatore D1) €».
  - 🔴 **Quanto mancava, misurato in esecuzione** su una persona vera (D1 19 h/sett., passata a D2
    dal 01/01/2026), periodo gennaio 2025 → dicembre 2026: costo **27.748,55 € → 28.211,54 €**,
    cioè **+462,99 €**, e €/h da 24,28 a **24,69**. Il periodo passa da **3 a 4 pezzi**:
    | periodo | liv | E.A.R. | costo |
    |---|---|--:|--:|
    | Gennaio → Agosto 2025 | D1 | **41,00 €** | 8.292,64 € |
    | Settembre 2025 | D1 | **82,00 €** | 1.316,87 € |
    | Ottobre → Dicembre 2025 | D1 | 82,00 € | 4.295,93 € |
    | Gennaio → Dicembre 2026 | **D2** | **—** | 13.806,09 € |
    ⚠️ Settembre sta da solo perché a **ottobre cambia anche la tabella CCNL**: i due tagli sono
    indipendenti e si vedono tutti e due.
  - ✅ **I dati gli danno ragione da soli**: il campo **«Ruolo / qualifica»** dell'Anagrafica dice
    già chi è chi — due persone sono «ANIMATORE / ASSISTENTE EDUCATIVO» **e D1** (sono due delle
    tre che ha nominato), due sono «EDUCATORE» ma **D2**, una è «ANIMATORE / ASSISTENTE
    EDUCATIVO» ma **D2**, e le altre D1 sono **«IMPIEGATO»**. Combacia esattamente con «gli altri
    erano già d2 oppure d1, ma non erano educatori». ⚠️ **La spunta NON viene dedotta da quel
    campo**: è testo libero, un refuso cambierebbe un costo in silenzio. Resta una scelta
    esplicita.
  - ⚠️ **Una persona ha la scheda vuota** (né livello né data di assunzione) e per lei l'E.A.R.
    **non è calcolabile** finché non li scrive. Un'altra è assunta a luglio 2025, quindi i 41 €
    le spettano solo da allora — **verificato**: il suo primo pezzo con E.A.R. parte da luglio.
  - ✅ **NON REGRESSIONE, misurata**: **ver140 e ver141 danno costo e €/h identici** per tutti e
    **16 i dipendenti veri** (gen→ott 2026, **0 differenze**), perché nessuno è segnato educatore.
    **Larghezza di pagina identica** a 390 · 768 · 1280 · 1680px, **scritte sotto i 12,5px
    identiche (7)** e **comandi sotto i 32px identici (10)**.
  - **Provato in esecuzione** (`ear141.cjs`, **23 controlli su 23**, zero errori di pagina): la
    tendina c'è ed è giallina con cornice ocra; scegliendo SÌ il dato finisce nella persona (dopo
    il 💾); la casella del Costo orario è grigia, disabilitata e mostra 82,00; i quattro pezzi con
    41 / 82 / 82 / —; la colonna E.A.R. c'è solo quando serve; **un D2 segnato educatore non lo
    prende** (costo identico al centesimo); **un D1 educatore lo prende nel 2025 e NON nel 2026**;
    e la non regressione sui 16.

- 🎨 **I TRE COLORI DELLE CELLE, FINITI** (ver140, 09/11/2026, richiesta di Christian: «per potere
  inserirti bene tutti i dati di tutti, predisponi celle giallline chiare ed incorniciate ocra.
  Le celle che sono frutto di formule siano azzurrine o grigioline (se frutto di copiature ed
  intoccabili)» → sue scelte **1b**, **2a**, **3 ok**, e **Nu\***).
  - 🔑 **La regola che ha dato era GIÀ quella in uso**: prima di toccare qualunque cosa sono state
    misurate in esecuzione **tutte e 90 le caselle** delle due schede, e il risultato è stato
    questo:
    | | Anagrafica | Costo orario |
    |---|--:|--:|
    | 🟡 giallline con cornice ocra (`#fffde7` / `#f59e0b` 2px) | 49 ✅ | 14 ✅ |
    | ⬜ grigioline di sola lettura (`#f1f5f9` / `#cbd5e1`) | 7 ✅ | 6 ✅ |
    | 🟦 azzurrine, frutto di formula (`#eef5fc` / `#b9d5f1`) | 1 ✅ | **0** 🔴 |
    | 🔴 **grigie del sistema operativo, mai vestite** (`#efefef`, bordo 1px) | **2** | **5** |
    | ⚠️ incoerente: fondo grigiolino **con cornice ocra** | — | **1** |
    Mancavano quindi **otto tendine** e **l'azzurrino nel Costo orario**.
  - 🔴 **Le otto caselle mai vestite erano tutte `<select>`**: il foglio di stile copre
    `.field input, .field select` (riga 196), ma quelle stanno **fuori** da `.field` — nella
    **barra del periodo** del Costo orario e nella **`SchedaContratto`** in fondo all'Anagrafica.
  - **Che cosa è stato fatto**, con tre stili condivisi (`gialloSel`, `azzurro`, `neutro`):
    - **tendine che sono un DATO → giallline con cornice ocra**: *Rimborso: come si conta* e
      *TFR supplementari* nel Costo orario; nella `SchedaContratto` il **mese della
      trasformazione**, i **due mesi del monte ore temporaneo**, il **mese della
      mensilizzazione** e il **periodo del massimale**;
    - **selettori del PERIODO → neutri** (bianco con cornice grigiolina 2px), **scelta 1b di
      Christian**: *Dal mese · Anno · Al mese* non sono un dato che si salva, sono «il periodo che
      stai guardando», e il giallino significa «qui dentro c'è un dato». ⚠️ Non riportarli a
      giallino senza che lo chieda lui.
    - **🟦 tre celle AZZURRINE nel blocco *La retribuzione*, scelta 2a**: *Totale delle
      componenti*, *Importo orario* (÷ 165) e *Mensile fisso di questa persona* — sono gli unici
      tre numeri **calcolati da una formula** che si leggono lì. Misurati in esecuzione:
      `rgb(238,245,252)` con cornice `rgb(185,213,241)`, tutte e tre.
    - **punto 3, l'incoerenza chiusa**: la casella delle ore *Scritte a mano*, quando il pallino
      è su un'altra fonte, aveva fondo grigiolino **ma cornice OCRA** — sembrava scrivibile e non
      lo era. Ora la cornice segue lo stato: ocra quando è attiva, grigiolina quando è spenta.
  - **Misurato dopo, in esecuzione**: Anagrafica da **49 a 51** giallline e **zero** grigie di
    sistema; Costo orario da **14 a 15** giallline, da **6 a 7** grigioline (la casella spenta ora
    è coerente) e **zero** grigie di sistema; i quattro selettori del periodo bianchi con cornice
    `rgb(203,213,225)`.
  - ⚠️ **NON toccati**: i **radio** delle tre fonti delle ore (non sono caselle), la tendina dei
    **mesi in testata** (è navigazione, fuori dalle due schede), e le celle delle ore del
    **TABELLONE**, già giallline e protette dal §10.6. ⚠️ La tendina **«Tabella CCNL»** dei valori
    comuni è stata **lasciata col grigio di sistema** di proposito: dalla ver137 non viene più
    letta, e vestirla di giallino l'avrebbe fatta sembrare un dato vivo. **Resta da decidere con
    Christian se togliere quella tendina.**
  - ✅ **NON REGRESSIONE, misurata**: **ver139 e ver140 danno costo e €/h identici** per tutti e
    **16 i dipendenti veri** (gen→ott 2026, **0 differenze**); **larghezza di pagina identica**
    (1700px); **comandi sotto i 32px: 10 prima, 10 dopo** — nessuno nuovo, come vuole il §10.6.
    ⚠️ Due tendine passano da **32 a 34px** (bordo 1px → 2px): **crescono**, non si abbassano,
    quindi la regola è rispettata.
  - **Provato in esecuzione** (`colori.cjs` per l'inventario prima e dopo, `azz140.cjs` **4/4**,
    `nr140.cjs` **5/5**): zero errori di pagina, e **tre anteprime PNG mostrate a Christian prima
    di committare** (§10.3).
- 🎖️ **LA DECORRENZA DELLO SCATTO SI LEGGE IN ANAGRAFICA** (ver139, 09/11/2026, **punto 13C**
  della direttiva di Christian: «La decorrenza dello scatto deve essere riportata automaticamente
  nella scheda anagrafica e recepita nel foglio di calcolo del costo orario»).
  - Nel Costo orario era **già recepita** dalla ver128 (il periodo si taglia al mese dello
    scatto); mancava il **farla vedere**. In **ANAGRAFICA → Contratto**, sotto *Scatti
    riconosciuti all'assunzione*, due righe nuove **grigie e di sola lettura**:
    **«Scatti maturati a oggi (automatico)»** e **«Prossimo scatto — decorrenza (automatica)»**,
    che mostra per esempio `01/02/2027  (il 2°)`.
  - **Funzione nuova `scattiStoria(state, dp, prec, ass0)`** (sopra `firmaMese`): ricostruisce le
    date **con la stessa regola di `scattiAl`**, cioè quella confermata da Christian il 09/11/2026
    scegliendo la **1a** — il «giorno 25» del suo punto 13B era **un refuso**. Mesi utili
    dall'assunzione (dal mese **successivo** se assunto dopo il giorno 1), un mese **tutto «AN»**
    non è utile e fa slittare, massimo 5. Torna `{righe, prossimo, nOggi, base, senzaAssunzione}`.
  - ⚠️ **Nessun calcolo è stato toccato**: si ricostruiscono date che il motore già usava.
    Verificato: **ver138 e ver139 danno costo identico sui 16 dipendenti veri** (0 differenze).
  - ⚠️ **Senza la data di assunzione le due caselle restano VUOTE**, di proposito: il conto
    partirebbe dal primo mese dei dati e darebbe una data inventata.
  - ⚠️ **Le due righe NON entrano nell'export Excel**: il filtro dell'export include solo i due
    campi `roauto:` storici (`proroAvvio`, `trasfAvvio`), quindi le 50 colonne restano quelle.
  - 🐞 **UN MIO ERRORE, trovato dalla prova in esecuzione e non da Babel**: avevo usato **`nTxt`**
    dentro il disegno dell'Anagrafica, ma `nTxt` è una funzione **locale di `CostoOrario`** →
    `ReferenceError` a tempo di esecuzione, che **rompeva tutta la vista Anagrafica**. Babel
    compilava senza una parola. Corretto con `String(...)`. ⚠️ **È la ragione per cui il §10.2
    chiede le prove in esecuzione**: «una compilazione riuscita non è prova che l'applicazione
    funzioni».
  - **COLLAUDO DEL PUNTO 13D — i cinque casi chiesti da Christian, attesi RICALCOLATI A MANO
    prima di scrivere lo script** (`scatti139.cjs`, oggi 09/11/2026, primo mese dei dati 2025-01):
    | caso | assunzione | maturati a oggi | prossimo |
    |---|---|--:|---|
    | assunto il **giorno 1** | 01/02/2023 | **1** | **01/02/2027** (il 2°) |
    | assunto **non** il giorno 1 | 07/01/2025 | **0** | **01/02/2027** (il 1°) |
    | **più bienni** | 01/01/2021 | **2** | **01/01/2027** (il 3°) |
    | con **2 mesi tutti «AN»** | 01/01/2024 | **1** | **01/03/2028** (il 2°) |
    | **senza** data di assunzione | — | *(vuoto)* | *(vuoto)* |
    Tutti e cinque **coincidono** col conto fatto a mano. ⚠️ Nel quarto caso i due mesi tutti AN
    (luglio e agosto 2025) fanno slittare il primo scatto **di due mesi**, da gennaio a **marzo
    2026**: è la regola di Christian, e si vede.
    **E il Costo orario dice lo stesso numero**: 1 scatto → 20,66 €, 2 → 41,32 €.
  - **COLLAUDO DEL PUNTO 9 — il caso completo** (`caso9.cjs`, **3 controlli su 3**): persona D1 a
    38 h/sett. assunta 01/01/2023, **promossa D2 dal 01/07/2026**, con **due tranche CCNL
    caricate** (Apr26 e Ott26), periodo gennaio→dicembre 2026. Il periodo si divide **da solo in
    quattro pezzi**, ognuno col suo:
    | periodo | liv | tabella | scatto | costo |
    |---|---|---|--:|--:|
    | Gennaio → Marzo 2026 | D1 | Ott25 | 1 = 20,66 € | 8.428,25 € |
    | Aprile → Giugno 2026 | D1 | **Apr26** | 1 = 20,66 € | 8.540,81 € |
    | Luglio → Settembre 2026 | **D2** | Apr26 | 1 = **23,24 €** | 9.005,25 € |
    | Ottobre → Dicembre 2026 | D2 | **Ott26** | 1 = 23,24 € | 9.472,38 € |
    Somma dei pezzi **35.446,69 €**, costo totale **35.696,69 €**: la differenza è **250,00 €
    esatti**, cioè la **formazione**, che per la ver84 si conta una volta sola sul periodo e non
    per pezzo. ✅ **Ogni variazione si applica dalla propria decorrenza, gli importi precedenti
    restano, ogni pezzo ha il suo costo, e il €/h del periodo è la media pesata.**
  - **Provato in esecuzione**: `scatti139.cjs` **28/29** + `caso9.cjs` **3/3** = **31 controlli**,
    zero errori di pagina. ⚠️ L'unico «fallito» era **un'attesa sbagliata del mio script** (la
    riga del pezzo finisce con « €» e la mia lettura voleva il numero in fondo), rifatta e
    superata.
- 📊 **⚙ AGGIORNA TABELLE CCNL: LO STORICO DEGLI IMPORTI, SENZA TOCCARE IL CODICE** (ver138,
  09/11/2026, **punto 6** della direttiva di Christian: «voglio poter caricare le nuove tabelle
  retributive in occasione di ogni rinnovo … conservare integralmente le tabelle precedenti e le
  rispettive decorrenze … aggiornare una sola volta e fare in modo che tutti i calcoli
  recepiscano automaticamente le nuove condizioni». Dicitura del pulsante **scelta da lui**).
  - ✅ **Verificato prima di costruire che non esistesse già** (lo chiedeva il suo punto 6): le
    tabelle stavano **solo** dentro `index.html` come costanti, e non c'era **nessun** modo di
    aggiungerne una senza che Claude modificasse il file. Non si duplica niente.
  - **Dove sta**: nella barra del **Costo orario**, accanto a *⚙ Aliquote e costi fissi validi per
    tutti*. Il pannello mostra **l'elenco delle tranche in vigore** (nome · vale dal · quanti
    livelli · il D1 · lo scatto D1 · se viene «nell'app» o «caricata da te») e sotto il modulo per
    caricarne una nuova.
  - **Modello dati nuovo: `state.ccnlTab`**, un elenco di `{dal:"01/07/2026", nome, minimi:{…},
    scatti:{…}}`. Vive nei **dati**, quindi finisce da sé nel **backup JSON** e nel sync. Come
    tutto il resto: **serve 💾** per salvare.
  - **Come si carica**: data di decorrenza, nome facoltativo, e i minimi **incollati** nel formato
    che Christian aveva chiesto — **una riga per livello, «D1 1.637,57»**. `ccLeggi` accetta
    `D1 1.690,00`, `D1  1690.00` e `D1 = 1.690,00`, salta le righe vuote e **conta quelle che non
    capisce**. Un'**anteprima** dice quanti livelli ha letto, quali mancano, e il D1 risultante,
    **prima** di premere il pulsante. Poi una **conferma** elenca tutto (nome, data, livelli
    letti, scatti letti, livelli senza importo, se prende il posto di un'altra) e ripete che *«Le
    tabelle precedenti NON vengono toccate»*.
  - **Funzioni nuove** (sopra `tabellaAl`): `ccnlDalN`, **`ccnlTranche(state)`** (le tre dell'app
    più le sue, ordinate per data), **`ccnlAl(state,y,m)`** (quella in vigore in quel mese),
    **`minimiDi(state,nome)`** e **`scattoDi(state,nome,liv)`**. In `App`: `onCCNLAdd` e
    `onCCNLDel`.
  - 🔑 **Gli importi storici non si sovrascrivono MAI** (suo punto 4): ogni tranche porta la sua
    decorrenza e ogni mese usa quella che era in vigore allora. **Misurato in esecuzione**:
    caricando una tranche dal **01/07/2026**, il **2026** passa da **18.197,43 € a 18.476,82 €**
    (minimo 1.727,83 → 1.778,00) e il periodo **si taglia a luglio**, mentre il **2025 resta
    8.288,89 €, identico al centesimo**.
  - **Le tre tabelle dell'app non si possono cancellare**: sono il punto di partenza e **non hanno
    la ✕** (verificato: zero pulsanti rossi finché non se ne carica una propria). Quelle caricate
    da lui si togliono con la **✕**, con conferma, e i calcoli tornano alla tabella di prima.
  - **Una sua tranche con la STESSA decorrenza di una dell'app prende il suo posto**: serve a
    correggere un importo. **Misurato**: con una tranche dal 01/10/2025 e D2 = 1.730,00, il
    minimo del periodo diventa **1.730,00** invece di 1.727,83, l'elenco mostra la sua al posto
    della «Ott25», e **Feb24 e Ott24 restano**. ⚠️ La riga originale resta **nel codice** e
    ricompare se lui cancella la sua.
  - **Gli SCATTI**: Christian ha detto che sono «**fissi**, nel senso che il loro importo non è
    mai stato alzato con i rinnovi» (09/11/2026), ma il suo punto 6.2 chiede di poterli
    aggiornare con la decorrenza. Perciò una tranche **può** portare anche i suoi scatti, e se non
    li porta **si eredita quello della tranche precedente** (in fondo, la tabella dell'app).
    Funziona sia se non cambiano mai, sia se un giorno cambiano. **Misurato**: senza scatti
    scritti la riga nuova mostra **20,66**; scrivendo 30 mostra **30,00**.
  - ⚠️ **Il terzo parametro di `tabellaAl(y, m, state)` è FACOLTATIVO**: senza `state` la funzione
    si comporta esattamente come prima (solo le tre tranche dell'app). Serve a non rompere
    nessuna chiamata.
  - ⚠️ **La tendina «Tabella CCNL» dei valori comuni è rimasta dov'era** ma, dalla **ver137**, non
    viene più letta (`tabScritta = ""`): la tabella è sempre quella della data. **Non è stata
    tolta** perché è una dicitura di Christian. **Da decidere con lui.**
  - **Provato in esecuzione** (`ccnl138.cjs` **27/28** + `ccnlE.cjs` **6/6** = **33 controlli**,
    zero errori di pagina): il pulsante c'è; l'elenco mostra le tre tranche dell'app col D1
    1.637,57 e lo scatto 20,66; nessuna ✕ sulle tabelle dell'app; il modulo legge 13 livelli su
    13 e lo dice; la conferma elenca tutto; la tranche nuova compare come «caricata da te» e le
    tre dell'app restano; il 2026 usa la tabella nuova, il minimo e il costo salgono, il periodo
    si taglia a luglio; **il 2025 non cambia di un centesimo**; gli scatti ereditati e quelli
    scritti; la sostituzione a pari decorrenza; e la **NON REGRESSIONE**: senza nessuna tabella
    caricata, **ver137 e ver138 danno costo e €/h identici per tutti e 16 i dipendenti**
    (gen→ott 2026, **0 differenze**).
    ⚠️ **L'unico «fallito» dei 28 era un'attesa sbagliata del mio script**, non un difetto
    dell'app: il nome di prova «Ott25 corretta» contiene uno spazio e la mia espressione di
    lettura ne prendeva solo il primo pezzo. Rifatto con un nome senza spazi: **6 su 6**.
- 🩶 **LA SCHEDA ANAGRAFICA COMANDA: CINQUE CASELLE DEL COSTO ORARIO SONO GRIGIE E DI SOLA
  LETTURA** (ver137, 09/11/2026, direttiva di Christian «**LA SCHEDA ANAGRAFICA È IL MOTORE DEL
  SISTEMA**» + sua scelta **«a»**: «la casella del Costo orario diventa grigia e di sola lettura,
  il dato si scrive solo in Anagrafica»; e **«6a»** sul part-time).
  - **Che cosa è diventato grigio** (`#f1f5f9`, bordo `#cbd5e1`, `disabled` — lo stesso grigio dei
    campi `roauto:` dell'Anagrafica e degli scatti riconosciuti della ver135), con sotto ciascuna
    la riga che dice **da dove arriva il dato**:
    | casella | fonte |
    |---|---|
    | **Livello** | ANAGRAFICA → Contratto + le trasformazioni registrate |
    | **Minimo tabellare €** | tabella CCNL in vigore × livello |
    | **Tabella** | la data (sempre «automatica (per data)») |
    | **Ore settimanali** | ANAGRAFICA → Orario + i periodi con orario diverso |
    | **Addizionale tempo determ. %** | 1,40 + 0,5 × proroghe già partite |
    | **Part-time %** (NUOVA) | ore settimanali ÷ 38 |
  - **Funzione nuova `campoRO(lbl, valore, nota, titolo)`**, gemella di `campoNum`: stessa
    struttura, ma grigia e non scrivibile. `campoNum` **non è stata toccata** e la usano ancora
    tutte le altre caselle.
  - 🔑 **Perché NON bastava renderle grigie**: una casella che non si può più né scrivere né
    **svuotare** terrebbe per sempre uno scavalcamento rimasto nei dati vecchi. Quindi
    `datiCosto` **non li legge più**: `minimo`, `oreSett` e `addizTD` prendono il valore
    automatico, `liv = livAuto`, `tabScritta = ""`. Di conseguenza `scrittoAMano` perde cinque
    dei sette casi e `fissoSplit.tab` è sempre falso: **il periodo torna a tagliarsi** al
    rinnovo, al passaggio di livello e al cambio di orario.
    ⚠️ **I valori restano nel database** (`dp.costo.livello`, `.minimo`, `.oreSett`, `.addizTD`,
    `.tabella`): non vengono cancellati, semplicemente non si leggono più — come
    `ana.proroAvvio` dalla ver69.
  - 🔴 **QUANTO ERA PERICOLOSO, misurato in esecuzione**: mettendo a mano livello **F2** e minimo
    **9999** su una persona vera (periodo gen→ott 2026), la **ver136 dava 158.381,47 €** e il
    periodo **non si tagliava**; la **ver137 dà 14.427,24 €** (il numero giusto) e **si taglia in
    pezzi**. Era una porta aperta su un costo dieci volte più alto, senza nessun avviso.
  - ✅ **E sui dati veri non si muove un centesimo**: prima di toccare qualunque cosa è stato
    contato quante persone avessero scritto una di quelle cinque caselle — **ZERO su 16** —
    e verificato in esecuzione che **ver136 e ver137 danno costo e €/h identici per tutti e 16 i
    dipendenti, su due periodi** (gen→ott e gen→dic 2026): **0 differenze**.
  - ⚠️ **Che cosa RESTA giallino e scrivibile, di proposito**: *Giorni settimanali* (non lo ricava
    né l'Anagrafica né il CCNL: è una scelta vera, 5 o 6 giorni), *Mesi di contratto* (ver108),
    le *Settimane* della simulazione (ver133), *Scatti di anzianità €* (ver135), *Superminimo €*
    (ver131). Quelle sono **forzature volute**, e continuano a prevalere con il loro avviso
    giallo. **Non trasformarle in grigie** senza che Christian lo chieda.
  - ⚠️ **Il part-time % NON entra in nessun calcolo**: il motore lavora sulle **ore settimanali**.
    È un numero che si legge, e per questo è grigio. La casella *Part / Full time* dell'ANAGRAFICA
    **non è stata toccata**: serve alla lettera di contratto.
  - 🔴 **UNA DICITURA ORA RIMANDA A QUALCOSA CHE NON SI PUÒ PIÙ FARE, e NON è stata corretta**
    (§10.6: segnalarla e aspettare). In cima al blocco *La retribuzione* c'è «**Scegli il livello
    e il minimo si compila da sé**»: il livello non si scegle più da lì, si scrive in Anagrafica.
    **Da decidere con Christian.**
  - ⚠️ **Le caselle dell'Anagrafica che Christian ha compilato NON sono state toccate**
    (sua istruzione del 09/11/2026: «lasciamo stare le cose che ho inserito io»). *Importo orario
    base*, *Superminimo*, *Scatti*, *Altro importo orario*, *Importo orario totale* restano dove
    sono e continuano a servire **solo** alla lettera .docx e all'export Excel. In particolare
    **l'ETAR** (scritto come *Altro importo orario*, 0,25 e 0,50 €/h su due persone = 41,25 e
    82,50 €/mese a tempo pieno) **continua a non entrare nel costo**: per entrarci va scritto nel
    *Superminimo* del Costo orario, che resta giallino.
  - **Provato in esecuzione** (`ro137.cjs`, **23 controlli su 23**, zero errori di pagina): le sei
    caselle grigie col loro sfondo misurato `rgb(241,245,249)` e `disabled=true`; le quattro che
    restano giallline `rgb(255,253,231)` e scrivibili; Part-time 18 h → **47,37 %**; lo
    scavalcamento vecchio che non prevale più e il periodo che torna a tagliarsi; la non
    regressione sui 16 dipendenti su due periodi.
- 🐞 **TRE DIFETTI PREESISTENTI CHIUSI, tutti e tre misurati** (ver136, 09/11/2026, trovati con la
  verifica del motore `calcCosto` chiesta da Christian nella direttiva «RICOGNIZIONE GENERALE»).
  Nessuno dei tre era stato introdotto da una versione recente.
  - 🚗 **a) Il rimborso km «secco» si moltiplicava per il numero di pezzi.** `J34` sta nell'elenco
    dei campi sommati fra i blocchi (ver84) e, con la tendina su *secco*, **ogni blocco tornava
    l'importo intero**. È lo stesso caso della **formazione**, che era già gestito una riga sopra:
    una spesa «una volta sola» non si somma fra i pezzi.
    **Misurato in esecuzione** su una persona vera con una trasformazione (periodo gen→dic 2026,
    **2 pezzi**, rimborso 50 € secco): costo **18.297,43 € → 18.247,43 €**, cioè **esattamente
    50,00 € in meno**. Controprova aritmetica: *al mese* dà 18.797,43 € (= 12 × 50), e
    18.797,43 − 550 = **18.247,43**, il numero del *secco*. ⚠️ Con la tendina su **«al mese» non
    cambia niente** (verificato: differenza 0,00 €), perché lì ogni blocco deve davvero portare
    i suoi mesi.
  - 🔴 **b) Un divisore scritto a ZERO rompeva il calcolo, e il risultato si vedeva come «0,00».**
    Due caselle dei valori comuni sono divisori: **Giorni settimanali** (`Q2`, in `O6calc`) e
    **Divisore TFR** (`c.tfrDiv`, in `J19`). `costoComune` le legge con `cNum(raw, def)`, e
    **`cNum` accetta lo zero come numero valido**, quindi lo zero arrivava davvero nel conto →
    `Infinity`/`NaN` → **`R2` riduce a 0** ogni valore non finito e **`fmt2` manda NaN a 0**: a
    video compariva `0,00 €` come se fosse un numero vero. Era una **bugia silenziosa**, vietata
    dal §10.1.
    Ora `Q2s` e `tfrDivS` usano il valore di riserva (`COSTO_COMUNE_DEF`), il risultato torna
    quello giusto, e `r.divNonValidi` fa comparire una **fascia rossa** che nomina la casella da
    rimettere a posto. ⚠️ **Dicitura nuova, scritta da Claude**: prima non c'era nessun avviso.
    - 🔴 **DUE TRAPPOLE NELLA MIA PRIMA STESURA, trovate in esecuzione e chiuse:**
      1. **`divNonValidi` si perdeva quando il periodo si taglia in pezzi.** La somma dei blocchi
         ricostruisce `res` dall'elenco `campi`, che contiene solo importi: la bandierina non c'era
         e **l'avviso non compariva mai** proprio nei casi più frequenti. Ora si porta avanti come
         `J32`.
      2. **La nota a lato scriveva «÷ 0»**, cioè un conto impossibile, mentre l'importo era già
         calcolato col valore di riserva. Ora la nota dice il divisore **davvero usato**.
  - 🧾 **c) Un superminimo scritto «1.500,00» veniva buttato in silenzio.** `addTrasf` leggeva il
    numero con `String(x).replace(",",".")`, che **non capisce il punto delle migliaia**:
    `"1.500,00"` → `"1.500.00"` → **NaN** → `rec.superminimo` non veniva messo, **ma la
    trasformazione si salvava comunque** se c'era almeno il livello. Nessun messaggio.
    Ora si usa **`cNum`**, la stessa funzione delle 35 caselle del Costo orario, e un numero
    illeggibile **ferma** il salvataggio dicendolo. Lo stesso vale per il monte ore.
    ⚠️ **Due diciture nuove, scritte da Claude** (prima non esistevano): «Il monte ore non è un
    numero…» e «Il superminimo non è un numero…», più il controllo sul negativo.
    **Misurato**: scrivendo 1.500,00 nel modulo, la ver135 arrivava al Costo orario con
    **niente**, la ver136 con **«dalle trasformazioni: 1.500,00 €»**.
  - **Provato in esecuzione** (`dif136.cjs` e `dif136b.cjs`, **28 controlli su 28**, zero errori
    di pagina): le tre prove sopra, l'avviso che compare solo col valore a zero e non col valore
    sano, il costo che resta quello del valore di riserva, la nota senza «÷ 0», e la
    **NON REGRESSIONE sui 16 dipendenti veri** (gen→ott 2026: costo e €/h **identici** fra ver135
    e ver136, 16 su 16, zero differenze).
    ⚠️ **La prima stesura della prova aveva 4 «falliti» che erano errori MIEI, non dell'app**: il
    lettore prendeva la riga sbagliata per il rimborso km (pescava l'aiutino del TFR) e i
    selettori del modulo cercavano un `<label>` dove l'etichetta è un `<div>` **fratello**
    dell'`input` — la stessa trappola già incontrata nella ver135 sull'Anagrafica. Corretti negli
    script; la prova del km è stata rifatta **in aritmetica sul costo totale**, che non dipende da
    nessun selettore.
- 🎖️ **GLI SCATTI ALL'ASSUNZIONE SI SCRIVONO IN ANAGRAFICA, E L'AVVISO CHE MANCAVA** (ver135,
  09/11/2026, due richieste di Christian: «è bene che compaia anche in anagrafica e qui si
  compili automaticamente e resti sfondo grigiolino, come per tutte le cose copiate in maniera
  automatica perchè scritte altrove» e, sul nome, «in questo punto fai ricomparire il nome della
  persona dipendente» → sua scelta **«a e b»** e **«sezione del contratto, ma se lo metto
  impediscimi di scriverlo altrove»**). **Nessun calcolo è stato toccato**, verificato in
  esecuzione: stesso costo al centesimo della ver134.
  - **a) La casella «Scatti riconosciuti all'assunzione» è passata in ANAGRAFICA → Contratto**
    (campo `ana.scattiAss`). Nella scheda del **Costo orario** la stessa casella è ora
    **grigia e di sola lettura** (`#f1f5f9`, bordo `#cbd5e1`) e dice «si scrive in **ANAGRAFICA
    → Contratto**»: è il «grigiolino» che Christian ha chiesto per tutto ciò che arriva da
    un'altra scheda. ⚠️ **Nessun dato va perso**: `datiCosto` legge **prima** l'Anagrafica e,
    **solo se è vuota**, continua a usare il vecchio `dp.costo.scattiAss` — e in quel caso la
    nota sotto la casella dice «questo è il vecchio valore della scheda: riscrivilo in
    Anagrafica». Dati nuovi: `d.scattiAssVal` e `d.scattiAssDaAna`.
  - **b) Il nome della persona si ripete dentro la scheda.** Scorrendo il Costo orario il nome in
    cima usciva dallo schermo e non si sapeva più di chi fossero i numeri. Ora compare in cima a
    **ciascuno dei tre blocchi** (*Il contratto*, *La retribuzione*, *Le ore da dichiarare*), in
    piccolo (14px), e in cima al **riquadro del risultato**, grande come l'originale (19px), con
    il quadratino del colore della persona. Funzione `nomeQui(grande)`, dichiarata accanto a
    `cella` e riempita nel render. ⚠️ **Il nome in cima alla scheda NON è stato toccato.**
  - 🟨 **L'avviso che mancava sugli scatti**: un importo scritto a mano nella casella
    *Scatti di anzianità €* **vince sul calcolo e ferma l'aggiornamento automatico** — a febbraio
    2027 non diventerà 103,30, resterà quello scritto — e **spegne il taglio del periodo**
    (`fissoSplit.scatti`). Prima l'aiutino mostrava il conteggio automatico **senza dire che non
    era quello in uso**: una bugia silenziosa. Ora, quando `d.scattiAMano` è vero, compare un
    riquadro giallo che nomina **entrambi** i numeri (quello in uso e quello automatico), dice che
    il valore non cambierà mai da solo e che per riaccendere l'automatico basta **svuotare la
    casella**. Stessa forma dell'avviso del superminimo (ver131). ⚠️ **Dicitura nuova, scritta da
    Claude.** ⚠️ La casella **resta scrivibile e giallina**: è l'avviso, non un blocco.
  - **Provato in esecuzione** (`ver135.cjs`, `ver135d.cjs`, `nome-co.cjs`): la casella in
    Anagrafica c'è ed è scrivibile; quella del Costo orario è grigia e disabilitata; scrivendo
    **4** in Anagrafica il Costo orario mostra 4 e l'aiutino dice «di cui 4 riconosciuti
    all'assunzione»; con l'Anagrafica vuota il vecchio valore della scheda continua a valere e la
    nota lo dice; il nome compare **4 volte** nella scheda; l'avviso giallo compare solo con gli
    scatti scritti a mano e nomina i due numeri. **Zero errori di pagina.**
  - ⚠️ **Resta aperto, e NON è stato toccato**: le altre caselle dell'Anagrafica che riguardano la
    paga — *Importo orario base €*, ***Superminimo €***, ***Scatti di anzianità €***, *Altro
    importo orario €*, *Importo orario totale €*, *Part / Full time*, *Giorni di lavoro nella
    settimana*, *Ruolo / qualifica* — **non sono lette da nessun calcolo**: finiscono in
    `dp.ana.*` e servono solo ai segnaposto della lettera .docx e all'export Excel. È la causa
    del «su [la scheda di una dipendente] ho messo 0,500 orarie di scatti, ma non ho capito
    se poi si aggiorna»:
    quel numero non alimenta niente. **Verificato contando le letture nel file: zero.**
    Christian lo ha chiesto come correzione strutturale il 09/11/2026 (direttiva «LA SCHEDA
    ANAGRAFICA È IL MOTORE DEL SISTEMA»): **da fare, con le sue risposte alle domande aperte.**
- 📐 **COMPATTAZIONE: PIU' ROBA A SCHERMO, STESSI COLORI E STESSE ALTEZZE** (ver134, 08/11/2026,
  richiesta di Christian: «REVISIONE GRAFICA COMPLESSIVA DEL GESTIONALE — l'interfaccia attuale
  presenta spaziature eccessive»). Intervento **di solo CSS**: un blocco nuovo in fondo al
  `<style>`, **nessuna riga di JavaScript, nessun attributo HTML, nessuna classe nuova**.
  - 🔑 **TRE SCELTE DI CHRISTIAN, prese con una domanda PRIMA di costruire**, perché la sua
    richiesta conteneva due contraddizioni interne:
    1. **niente verde**: la codifica a colori per provenienza del dato (giallo manuale / verde
       parametro / azzurro formula / bianco incerto) **non è ottenibile dal solo CSS**, perché
       «parametro preassegnato» e «compilazione manuale» nel DOM sono **la stessa casella**.
       Servirebbe un contrassegno nel JavaScript, che il suo stesso vincolo vietava. **Rimandata**
       (sua risposta: «Parte 2 hai fatto bene a non fare»);
    2. **i colori già scelti da lui vincono sempre**: qui **nessun colore è stato toccato**;
    3. **le altezze NON si riducono**: la sua richiesta chiedeva di abbassare anche caselle,
       tendine e pulsanti, ma il §10.6 dice il contrario; **vale il §10.6**, si stringono solo
       gli SPAZI.
  - ⚠️ **Perché il verde non si può fare senza toccare il codice**: non riproporlo come se bastasse
    il CSS. Se un giorno si vorrà davvero, serve il suo permesso per **un solo contrassegno** sulle
    caselle precompilate da un parametro.
  - **Che cosa si stringe**: imbottiture e distanze dei CONTENITORI — testata, linguette, barra
    dello zoom, `.content`, `.toolbar`, `.emp-card`, `.emp-head`, il padding esterno di
    `.grid-wrap`, i riquadri del conguaglio/sostituzioni/note, `.legend`/`.rep-box`, le celle di
    `table.rep`, le finestre — più le spaziature **scritte in riga da React**, agganciate con
    `[style*="..."]` e `!important` (React serializza **con** lo spazio dopo i due punti).
  - **Misurato in esecuzione** a 390 · 768 · 1280 · 1680px, confrontando la ver133 e la ver134
    sullo stesso backup vero:
    | vista | guadagno in altezza |
    |---|--:|
    | **Riepiloghi** | **da −13,2% a −20,4%** |
    | **Tabellone** | **da −7% a −12,1%** |
    | Anagrafica | da −4,3% a −6,8% |
    | Costo orario | da −2,1% a −4,2% |
  - ✅ **Che cosa NON è cambiato, in tutti e 20 i casi misurati**: la **larghezza della pagina**
    (identica, nessuno scorrimento laterale nuovo); la **tabella del mese** (**2282px → 2282px**);
    il numero di **scritte sotto i 12,5px** (identico: 334 nel Tabellone — sono dentro la griglia,
    eccezione dichiarata — e 7 altrove); i **pulsanti ≥40px** (9 su 9); l'**altezza della cella
    delle ore** (34px). **Zero errori di pagina.**
  - 🚫 **Esclusioni**: ogni regola porta `:not(table.cal *):not(.grid-wrap *):not(.co-scroll *)`.
    Dentro la griglia del mese e dentro «Come si divide il periodo» **non si tocca niente**.

- ⚠️ **LE «SETTIMANE DAVVERO LAVORABILI» DICONO CHE NON SERVONO** (ver133, 08/11/2026, domanda
  di Christian: «la questione settimane davvero lavorabili in realtà ci serve? Non calcoliamo
  tutto dalle ore reali da tabellone?» → **Nu\***). **Avviso e nulla più: NESSUN calcolo è stato
  toccato**, verificato in esecuzione (stesso costo al centesimo della ver132).
  - **Ha ragione lui, e il difetto era che l'app non lo diceva.** Le due caselle *Settimane del
    periodo* e *Settimane davvero lavorabili* (ver73) servono alle ore **«Teoriche»** e alle
    simulazioni. Con le ore **dai Riepiloghi** o **a mano** le ore del periodo arrivano da lì, non
    da quella tabellina: le settimane **non contano le ore**. Ma scriverle **spegne due cose**,
    perché sono «valori strutturali scritti a mano»: le **ore in più** tornano a contarsi sul
    **totale del periodo** invece che **mese per mese** (ver117) e il **periodo non si divide più
    in pezzi** (ver84). Quindi non sono innocue, e prima **non c'era nessun avviso**.
  - **A video**: sotto la tabellina delle settimane, **sopra** il pulsante ↺, un riquadro giallo
    che dice che quelle settimane qui non servono, che spengono il conto mese per mese e il
    taglio in pezzi, e che per tornare all'automatico basta premere **↺ Rimetti i valori
    calcolati**. Compare **solo** se almeno una delle due caselle è scritta **e** la fonte delle
    ore **non** è «Teoriche». ⚠️ **Dicitura nuova, scritta da Claude.**
  - ⚠️ **Le caselle restano scrivibili e giallline**, come la «% di ore supplementari» dalla
    ver75 e la «Anni per rivalutazione TFR» dalla ver115: sono **spente nei conti**, non bloccate.
    Non bloccarle senza che Christian lo chieda.
  - 🔴 **QUANTO PESA, misurato sui dati VERI** (backup del 04/11, una persona che ha
    `settLav` scritto a mano, periodo gen→ott 2026): con le settimane scritte il costo è
    **12.456,45 €** e il periodo si divide in **0 pezzi**; premendo ↺ diventa **13.108,55 €** e
    **12 pezzi**. **652,10 € di differenza** su dieci mesi, su una persona sola, per due caselle
    che l'utente credeva innocue. **È la cosa che l'avviso serve a far vedere.**
  - **Provato in esecuzione** (`avv133.cjs`, **18 controlli su 18**, zero errori di pagina):
    la ver132 non mostra l'avviso e la ver133 sì; **costo totale, ore e €/h identici** fra le due
    versioni nello stesso stato; premendo ↺ l'avviso sparisce, il pulsante sparisce, il periodo
    torna a 12 pezzi e **ver132 e ver133 danno lo stesso numero** (13.108,55 €); con le ore
    «Teoriche» l'avviso **non compare** anche se le caselle sono scritte; su una persona senza
    settimane scritte non c'è né avviso né pulsante.
  - **Registro cumulativo rieseguito sulla ver133**: vm-A 21 · vm-B 14 · vm-C 15 · vm-D 7 ·
    formule 9/9 · par 21/21 · ccnl 14 · liq 14 · ferie 11 · ferie-b 10 · tfr 12 · istat 7 ·
    anni 10 · retr 7 · pasqua 8 · dopp 5 · supp-b 24 · avviso 6 · periodo · super 20 ·
    lettera 14 · scatti 11+5 — **25 script, nessuna regressione**.
    ⚠️ **Due «falliti», entrambi attese sbagliate dei MIEI script, non difetti dell'app**, e
    corrette negli script: `ferie133` si aspettava la targhetta «ver131»; `scatti133` si
    aspettava un costo identico alla ver131 su un periodo che **contiene** il mese di
    maturazione — lì la differenza (**14,03 €**) **è** la correzione della ver132 (b).
  - **`scatti133c` ha riconfermato i numeri di Christian** sulla persona con 4 scatti
    riconosciuti: **Gennaio 2026 → Gennaio 2027 con 4 = 82,64 €** e **Febbraio 2027 →
    Dicembre 2027 con 5 = 103,30 €**.

- 🎖️ **GLI SCATTI RICONOSCIUTI ALL'ASSUNZIONE, E IL MESE IN CUI MATURANO** (ver132, 08/11/2026,
  da un caso vero di Christian: «ha **4 scatti** al livello D1 **regalati all'assunzione** e il
  **quinto scatta a febbraio 27**», poi «**Ok 1 e 2**»). Due aggiunte, entrambe sul conteggio
  degli scatti della ver128.
  - **a) Casella nuova «Scatti riconosciuti all'assunzione»** (`dp.costo.scattiAss`, un numero).
    Diventa il **punto di partenza** di `scattiAl`, che da lì continua ad aggiungerne **uno ogni
    24 mesi utili** come già faceva (massimo 5, e un mese tutto «AN» fa slittare la maturazione).
    Gli scatti «regalati» l'app non può indovinarli: glieli si dice una volta e poi va da sola.
    ⚠️ **Compare SOLO a chi è assunto dopo l'inizio dei dati**, cioè esattamente dove **non**
    compare la casella «Scatti già maturati al …» della ver128: delle due se ne vede **sempre una
    sola**, così non si sommano per sbaglio. (Dicitura nuova, scritta da Claude.)
  - **b) Chi è assunto DOPO il giorno 1 comincia a contare dal mese SUCCESSIVO.** Prima il mese
    di assunzione contava intero: per lei (assunta il **07/01/2025**) i 24 mesi si chiudevano a
    fine dicembre 2026 e il quinto scatto partiva da **gennaio** 2027. Ora i 24 mesi si chiudono
    all'**anniversario** (07/01/2027) e lo scatto parte dal mese dopo, **febbraio 2027**: è il
    numero che ha dato Christian.
  - **L'aiutino sotto «Scatti di anzianità €»** aggiunge, quando ce ne sono, «— di cui **4**
    riconosciuti all'assunzione».
  - ⚠️ **L'importo scritto a mano continua a vincere** su tutto, come prima, e continua a
    **spegnere il taglio del periodo** (`fissoSplit.scatti`). La **casella nuova invece NON lo
    spegne**: è un punto di partenza, non un valore fisso, quindi il periodo si taglia ancora al
    mese in cui lo scatto cambia. **Verificato**: con 4 riconosciuti, gennaio 2026 → dicembre
    2027 si divide in **Gennaio 2026→Gennaio 2027 (4 = 82,64 €)** e **Febbraio 2027→Dicembre
    2027 (5 = 103,30 €)**.
  - 🔴 **CONSEGUENZA DA SAPERE della b)**: per chi è assunto **dopo il giorno 1** ogni scatto
    matura **un mese più tardi** di come lo contava la ver131, quindi i costi dei periodi che
    **contengono** quel mese scendono di un mese di scatto. **Misurato sui dati veri**: una
    persona assunta il **16/10/2023**, periodo gen→dic 2025, passa da **13.708,83 €** a
    **13.692,46 €** (**−16,37 €**), perché il suo primo scatto si sposta da ottobre a novembre
    2025. ⚠️ Sui periodi che **non** contengono il mese di maturazione **non cambia un centesimo**.
  - **Provato in esecuzione** (`scatti132.cjs` **11/12**, `scatti132b.cjs` **5/5**,
    `scatti132c.cjs`, zero errori di pagina):
    - **non regressione sui 16 dipendenti veri**, periodo gen→ott 2026: **costi identici** fra
      ver131 e ver132, 16 su 16;
    - la casella nuova compare e quella del pregresso **no**;
    - con **4** scritti: «4 scatti × 20,66 € = **82,64 €** … — di cui 4 riconosciuti
      all'assunzione»; a **gennaio 2027 ancora 4**; a **febbraio 2027 → 5 = 103,30 €**;
    - con la casella **vuota** ver131 e ver132 contano lo **stesso numero** di scatti;
    - chi è assunto il **giorno 1** (01/02/2023) e chi è già al **massimo** (5): **differenza
      0,00 €**;
    - ⚠️ l'unico controllo «fallito» dei 12 era una **mia attesa sbagliata** nello script (mi
      aspettavo costo identico anche su un periodo che contiene il mese di maturazione: lì la
      differenza **è** la correzione chiesta, −14,03 € su quel caso).
  - 📚 **La tabella degli scatti è stata ricontrollata contro il CCNL**, su domanda di Christian
    («torna con le tabelle degli scatti ccnl coop sociali?»): **D1 = 20,66 €/mese**, **massimo 5
    scatti**, **uno ogni biennio**, tabella in vigore dal **01/10/2025** — confermati dall'art. 80
    del CCNL Cooperative sociali e dalla tabella CNEL T151, che riporta anche **D1 minimo
    1.637,57 €** (lo stesso di `MINIMI_CCNL.Ott25`). Confermati pure **A1 11,62 · A2 13,43 ·
    B1 16,27 · D2 23,24 · F2 46,48**. Di C1, C2, C3, D3, E1, E2 e F1 la pagina con la tabella
    completa **non era raggiungibile** dalla rete di questa sessione (host non fra quelli
    consentiti).
  - ✅ **TABELLA CHIUSA: Christian l'ha mandata per intero l'08/11/2026** («questi sono i valori
    degli scatti che devi memorizzare per livello») e **tutti e 13 i valori coincidono** con
    `SCATTI_CCNL` già nel codice, **verificato uno per uno**:
    **A1 11,62 · A2 13,43 · B1 16,27 · C1 18,59 · C2 19,63 · C3 20,66 · D1 20,66 · D2 23,24 ·
    D3 26,86 · E1 26,86 · E2 31,50 · F1 39,51 · F2 46,48**. Confermato anche che **C3 e D1 hanno
    lo stesso scatto** e **D3 ed E1** pure, come già scritto per i tabellari. **Nessun valore è
    stato cambiato**: la tabella era già giusta.
    ⚠️ Resta da verificare sul testo ufficiale la fonte secondaria che parla di **61,98 €** per
    il D1 col rinnovo 2025-2028 (= 3 × 20,66): **non toccare niente** prima di averlo visto.
- 💠 **IL SUPERMINIMO SEGUE LE TRASFORMAZIONI, E I COLORI SONO 24** (ver131, 07/11/2026, due
  richieste di Christian: «le trasformazioni potrebbero riguardare anche — per i dipendenti —
  aggiunta di superminimo, quindi va considerata e calcolata anche questa cosa» e «i colori
  scheda sono pochi, va messa palette … ok 24, no verde brillante»).
  - 🔴 **Il difetto, misurato**: una trasformazione portava **livello**, **ore settimanali** e la
    spunta «a tempo indeterminato». Il **superminimo no**: era un numero solo nella scheda del
    Costo orario, **senza data**, applicato a **tutti** i mesi del periodo. Sui dati veri, periodo
    gen→ott 2026: un superminimo di **100 €/mese** pesa **806,05 €** (costo 14.427,24 →
    15.233,29 €, €/h 20,41 → 21,55). Se fosse partito il **01/06**, i mesi veri sarebbero 5 su
    10: l'app ne addebitava **806,05 € invece di ~403 €**, cioè **403 € di troppo** — e a catena
    su 13ª, 14ª, festività, ferie liquidate, TFR e contributi.
  - **Come è fatto**, con lo stesso meccanismo già collaudato per il livello (ver82/ver84):
    - `valoriAt` tiene ora anche **`superm`**: parte da **ZERO** e lo cambiano le trasformazioni
      che lo nominano. ⚠️ Parte da zero di proposito, così **chi ha un superminimo scritto nella
      casella del Costo orario non cambia di un centesimo** (la casella vince, come prima);
    - **`superminimoAt(dp,y,m)`** e **`superminimoPeriodo(dp,pairs)`** (gemella di
      `livelloPeriodo`: il valore dell'ultimo mese in cui il contratto è in piedi) → è il valore
      **automatico** della casella;
    - **`firmaMese`** lo guarda, quindi **il periodo si taglia da solo** alla data in cui il
      superminimo cambia; ogni pezzo usa il suo (`superminimo: supermAMano ? o.superminimo : vv.superm`);
    - `fissoSplit.superm` = vero quando la casella è scritta a mano: allora **non fa tagliare**,
      perché quel valore vale uguale dappertutto.
  - **Nel modulo «+ Aggiungi trasformazione»** c'è la casella nuova **«Nuovo superminimo €»**
    (dicitura nuova, scritta da Claude). ⚠️ **Lo ZERO è un valore valido**: serve a **togliere**
    un superminimo che c'era prima, quindi si guarda se la casella è *scritta*, non se il numero
    è maggiore di zero. L'aiutino dice che è **al mese, a tempo pieno**, come il minimo tabellare.
  - 🟨 **PUNTO 4 chiesto da Christian** («andrebbe messa un'indicazione sulla scheda che mi faccia
    sempre capire che l'indicazione mia a mano vince sul resto, allertandomi»): sotto la casella
    *Superminimo €* del Costo orario compare un **avviso giallo** che dice «**Il superminimo è
    scritto a mano: vince su tutto il resto**», quale numero sta usando l'app, quale risulterebbe
    dalle trasformazioni, che **il periodo non si taglia più** alla data del cambio, e che per
    tornare all'automatico basta **svuotare la casella**.
    ⚠️ A differenza dell'avviso dei mesi (ver108) **compare SEMPRE che la casella è scritta**,
    anche quando il numero coincide con quello automatico: è il «sempre» che ha chiesto lui.
  - 🏷️ **La LETTERA di trasformazione nomina il superminimo** — dicitura **autorizzata da
    Christian** («1-2-3-5 ok», e il 5 era proprio questo). `autoContenuto` scrive
    «riconoscimento di un superminimo mensile di 100,00 euro», «variazione del superminimo
    mensile da 100,00 a 250,00 euro» oppure «cessazione del superminimo mensile di 100,00 euro»,
    e si unisce alle frasi che c'erano già («passaggio dal livello D1 al livello D2 **e**
    riconoscimento di un superminimo…»). ⚠️ Le frasi di livello, ore e tempo indeterminato
    **sono rimaste identiche**.
  - 🎨 **PALETTE da 10 a 24 colori.** Erano **dieci** e il colore si assegna con
    `PALETTE[numero % 10]`: con 16 dipendenti **dall'undicesimo si ricominciava da capo**.
    Misurato sul backup del 04/11: **13 colori distinti su 16 persone**, tre colori usati da
    **due persone ciascuno**, e **sei tinte che Christian si era messo da sé** e che non stavano
    nella palette (quindi per quelle persone **nessun quadratino risultava selezionato**).
    - i **primi dieci restano al loro posto, nello stesso ordine**: **nessuno cambia colore**;
    - poi i **sei suoi** (`#5deeb7 #d494ff #88adf7 #a4cb3a #dbd51a #4ddbb5`): ora si vedono come
      scelti;
    - poi **otto nuovi**, chiari e spenti, **nessun verde brillante** (sua richiesta):
      `#FFB38A #FF9AA2 #D7A86E #A3C4F3 #7FD1D1 #BFD8B8 #E6C3E8 #C9CBA3`.
    - ⚠️ Il **`#CCFF66`** in seconda posizione **è** il verde brillante, ma c'era già ed **è in
      uso da due persone**: lasciato per non cambiare il loro colore. Se Christian lo vuole
      togliere va deciso con lui, perché cambia il colore di quelle due.
    - **Provato**: con **20 persone senza colore, 20 colori distinti** su 20 schede.
  - ⚠️ **NESSUN altro calcolo è stato toccato.** Verificato sui dati veri: **ver130 e ver131
    danno gli stessi numeri** (componenti 1.727,83 · costo 14.427,24 € · 20,41 €/h · 2 pezzi).
  - **Provato in esecuzione** (`super131.cjs` **20/20**, `lettera131.cjs` **14/14**, zero errori
    di pagina e di console):
    - 24 quadratini, i primi dieci nell'ordine di prima, i sei suoi presenti, gli otto nuovi
      quelli previsti, 20 colori distinti su 20 persone;
    - superminimo **100 € dal 01/06/2026**, periodo gen→ott: il periodo passa da **2 a 3 pezzi**
      (Gennaio→Maggio senza · **Giugno** con · Luglio→Ottobre con) e il costo è **14.113,92 €**,
      cioè **in mezzo** fra i 13.699,70 € di «niente» e i 14.505,75 € di «100 su tutto», e
      vicinissimo alla metà teorica (14.102,73 €);
    - l'aiutino sotto la casella dice «dalle trasformazioni: 100,00 €»;
    - scrivendo **250** a mano: vince il 250 (componenti 1.887,57), l'avviso nomina **sia il 250
      sia il 100**, dice che il periodo non si taglia più, e i pezzi tornano quelli della sola
      proroga;
    - una seconda trasformazione con **0** toglie il superminimo (**4 pezzi**) e il costo scende;
    - la lettera: sette frasi provate, comprese quelle vecchie rimaste identiche;
    - `valoriAt` mese per mese: 0 a gennaio e febbraio, **100 da marzo a luglio**, **0 da agosto**.
  - ⚠️ **`lettera131.cjs` non riscrive le funzioni**: le **estrae testualmente** da `index.html`
    (`trasfOrder`, `valoriAt`, `autoContenuto`) e le esegue in node. `autoContenuto` serve solo a
    riempire il segnaposto del .docx, quindi dalla pagina non è raggiungibile.
  - ⚠️ **Il .docx vero della lettera NON è stato generato**: serve il modello Word di Christian.
    La **frase** è verificata, il **documento** no.

- 🔎 **COLLAUDO INTEGRALE E LEGGIBILITÀ: NIENTE SOTTO I 12,5px FUORI DALLE GRIGLIE**
  (ver130, 07/11/2026, dal collaudo completo chiesto da Christian: «AUDIT COMPLETO, VERIFICA E
  COLLAUDO DELLA WEBAPP … ogni problema individuato deve essere corretto»).
  - **Il difetto, PREESISTENTE e misurato**: la regola permanente del §10.6 dice che nessuna
    scritta scende sotto i **12,5px** fuori dalle griglie dense. Misurando a **390 · 768 · 1024 ·
    1280 · 1680px** su tutte e cinque le viste risultavano **209** scritte a 11-12px nel
    **Tabellone**, **79** nell'**Anagrafica** (53 sono etichette a 12px), **18** nei
    **Riepiloghi** (fra cui **intestazioni a 10px**) e 7-9 nelle altre due. ⚠️ **Identiche nella
    ver128 e nella ver126 pubblicata**: non le ha introdotte la ver129.
  - **La correzione**: un blocco CSS in fondo al `<style>` che porta a 12,5px `.pill`,
    `.legend-code`, `.cong-chip`, `.foot-teor`, `.sost-head`, `.tot-teor`, `.edit-mini`,
    `.btn-mini`, `.lock-badge`, `.lock-info`, `.badge`, `.azzera-btn`, `.sub`, le etichette
    dell'anagrafica e le intestazioni dei Riepiloghi.
  - ⚠️ **ESCLUSE di proposito**: tutto ciò che sta **dentro la griglia del mese** (`table.cal`,
    `.grid-wrap`), dentro «Come si divide il periodo» (`.co-scroll`) e dentro le tabelle dense —
    alzare le misure lì allarga la tabella, ed è **vietato** (provato il 31/10 su Fogli ore).
    Restano a 11-12px anche la **targhetta della revisione**, l'avviso **«Modalità LOCALE»** e la
    barra **«Zoom vista»**: eccezioni già dichiarate alla ver76.
  - ⚠️ **Cambia solo la MISURA**: nessuna dicitura, nessun colore, nessun calcolo, nessun dato.
  - 🚨 **È una modifica VISIVA sul Tabellone, la schermata che Christian usa più di tutte, e
    NON gli era stata chiesta con un Nu\***: sta solo sul ramo di lavoro, `main` non la porta.
    Se non gli piace si toglie cancellando quel blocco CSS.

- 🧪 **COLLAUDO INTEGRALE DEL 07/11/2026 — che cosa è stato davvero provato.**
  Richiesta di Christian: provare in esecuzione ogni funzione, i dati, gli errori, la grafica,
  le regressioni e i flussi completi, correggendo quello che si trova. Script nella cartella di
  lavoro della sessione: `audit-R.cjs`, `audit-D.cjs`/`audit-D2.cjs`/`audit-D3.cjs`,
  `audit-E.cjs`/`audit-E2.cjs`, `audit-F.cjs`/`audit-F2.cjs`, `audit-G.cjs`, `audit-R130.cjs`.
  - **Grafica e responsive (76/76)**: 5 larghezze × 5 viste. **La pagina non scorre mai di lato**
    e la larghezza è **identica alla ver128** in tutti i 25 casi. Le tabelle dei **Riepiloghi**
    a 390px stanno in `.rep-scroll` (visibile 326px su 1073): **scorrono, non sono tagliate** —
    verificato arrivando in fondo con `scrollLeft`.
  - **Dati (21/24 + 4/5, i falliti erano difetti del test)**: niente salvataggio automatico (il
    dato NON è in memoria prima del 💾); 💾 conferma «Salvato in locale» e scrive davvero; dopo
    la **ricarica** il dato è ancora lì; il **Backup JSON** si scarica con `version` e 16
    dipendenti; l'import **corrotto** è rifiutato con avviso e **non tocca i dati**; l'import di
    un json **senza `dipendenti`** è rifiutato («struttura non valida» → stesso avviso);
    l'import valido entra, si vede, e **«Annulla import» riporta tutto a prima**; prima di ogni
    import l'app **scarica da sé un backup di sicurezza** (verificato: 2 file).
  - **Cancellazioni**: `🗑 Svuota mese` e `🗑` del dipendente aprono una **conferma che spiega
    cosa viene cancellato** (quella del dipendente avverte di usare la cessazione); annullando
    **non si perde niente** (11 → 11 schede).
  - **Casi limite (12/12)**: `999` e i **negativi** non entrano; `CIAO` e un **incolla** di una
    frase non scrivono nulla; `ferie` → **FERIE**; `FER` a metà viene tolto; `MALATTIA` battuto
    si ferma su **MAL**; una cella si **svuota** con la tastiera; **doppio clic** su 💾 innocuo;
    mese vuoto, **anno senza dati** (tutti zeri, non numeri inventati), lettere nell'anno,
    **elenco dipendenti vuoto** (tutte le viste si aprono).
  - **Flusso completo sui dati veri (14/16)**: il **TOT calcolato di tutte le 11 schede è la
    somma esatta** delle celle; il TOT teorico è sempre ≥ del calcolato; scrivendo 4 ore il TOT
    cresce di 4,00; il **numerino erosivo** abbassa TOT teorico (131,058 → 127,885) **e** il
    Tetto annuo (215,616 → 212,443) e ricliccando torna; nel Costo orario **€/h = costo ÷ ore**
    ricalcolato a mano (14.427,24 ÷ 710,75 = 20,2986 → **20,30**); l'export Excel scarica un
    **vero .xlsx** (firma `504b`, 25 KB); nella Query *Totale su intervallo* senza date **lo
    dice** invece di mostrare una tabella muta, con le date dà 16 righe e il totale, e segnala
    l'**intervallo rovesciato**; il Report PDF apre la finestra e il codice gira.
  - 🔴 **Non regressione numerica (4/4), la prova più forte**: sul backup vero, **ver128 e
    ver129 danno costo, ore, €/h e mesi IDENTICI** per **tutte e 16 le persone** su **tre
    periodi** (gen→ott, gen→giu, set→ott 2026). Il Costo orario non è stato toccato.
  - **Registro completo rieseguito sulla ver129**: vm-A 21 · vm-B 14 · vm-C 15 · vm-D 7 ·
    par 60 · liq 14 · ccnl 14 · pasqua 8 · retr 7 · supp 24 · dopp 5 · avviso 6 · istat 7 ·
    anni 10 · tfr 12 · periodo · formule · ferie 11 · ferie-b 10 — **tutti superati**.
  - ✅ **Comportamenti che SEMBRAVANO difetti e invece sono voluti** (verificati nel codice):
    il riquadro «Ore in più / in meno» **non compare su un mese non compilato**
    (`if (!recHasData(rec)) return null`); una cella **non si svuota** se si entra e si esce
    senza toccarla (guardia `iniz` della ver102, contro le cancellazioni accidentali); i moduli
    *Totale su intervallo* e *Chi era in forza* partono vuoti ma **lo spiegano**.
  - ⚠️ **NON verificabile da qui, e lo dico**: il **disegno vero del Report PDF** (jsPDF non è
    raggiungibile dal contenitore: le prove girano con un finto jsPDF che però **esegue
    davvero** `didParseCell`/`didDrawCell`) e il **collegamento a Firebase** (le prove girano in
    modalità locale con PIN, `FB_READY=false`). Restano da guardare su un Report vero e
    sull'app pubblicata.

- 🏖️ **UN SOLO MOTORE DELLE FERIE: 26 + 4 = 30 GIORNATE** (ver129, 06/11/2026, difetto
  **trovato da Christian**: «non torna il calcolo che fai per attribuzione ferie, sto guardando
  il 2026»). Aveva ragione: nell'app c'erano **due motori diversi**, e sul 2026 non potevano
  dare lo stesso numero.
  | | **A — «Ferie da smaltire»** (fascia rossa di aprile + Query personale) | **B — Costo orario** (`ferieBilancio`, ver120/125/127) |
  |---|---|---|
  | maturate | **26** gg/anno = 2,1666/mese | **30** gg/anno = 2,50/mese |
  | mesi | mesi in forza (prova al giorno 15), **12 d'ufficio senza data di assunzione**, mesi tutti «AN» **contati** | mesi di **rateo** (≥15 gg) **meno** i mesi tutti «AN» |
  | godute | **solo celle FERIE** | **FERIE + EXF** + permessi orari EXF |
  - 🔑 **La regola, data da Christian il 06/11/2026**: «**exf e permessi ex festività sono la
    stessa cosa e possono essere presi in ore o giorni: sono 4 gg annui e si sommano a 26 gg di
    ferie annui**» → **30 giornate l'anno = 2,50 al mese**, ed è la stessa cosa che già diceva
    il 06/11 sui ROL («tutto insieme a 30 gg annui»).
  - **Cosa è cambiato**, nel solo motore A (`ferieGodute`, `ferieMaturato`, `ferieResiduo`):
    - **le giornate non sono più scritte nel codice**: `ferieGGAnno(state)` le prende dai
      **valori comuni** (`ferie` + `altriPermessi` = 26 + 4), così se si cambia quel numero si
      muove tutta l'app. `FERIE_GG_ANNO_DEF = 30` è solo il valore di riserva;
    - **godute = celle FERIE + celle EXF + permessi ORARI di tipo EXF**, questi ultimi
      convertiti in giornate con `quotaGiorno` del mese. ⚠️ Serve perché le ex festività **si
      possono prendere a ore** (precisato da Christian nello stesso scambio);
    - **`mesiFerieAnno`**: contano i mesi **che hanno dati**, con **almeno 15 giorni** di
      contratto (`meseConta`, la stessa funzione del Costo orario) e **non tutti «AN»**
      (`meseTuttoAN`: un mese non pagato non matura ratei).
  - ⚠️ **I mesi si contano su quelli CON DATI** perché qui **si può scegliere solo l'anno**, non
    un intervallo di mesi (osservazione di Christian): su un anno ancora in corso i 12 mesi
    d'ufficio gonfiavano il debito di 2,50 giornate per ogni mese non ancora compilato.
  - 🔴 **Quanto sbagliava**, sui dati veri (backup del 04/11, celle fino a ottobre 2026) —
    maturate − godute = residuo:
    | | ver128 | **ver129** |
    |---|--:|--:|
    | 2026, chi ha 9 mesi compilati | 26,00 − 14 = **12,00** | 22,50 − 14 = **8,50** |
    | 2026, chi non ha **nessun** mese compilato (4 persone senza data di assunzione) | 26,00 − 0 = **26,00** di debito **inventato** | **0,00** |
    | 2025 (anno chiuso), chi ha lavorato 12 mesi | 26,00 − 13 = 13,00 | **30,00** − 13 = **17,00** |
    | 2026, chi ha 30 celle EXF | 26,00 − **16** = 10,00 | 22,50 − **46** = 0,00 (in credito) |
    ⚠️ Sull'**anno chiuso il residuo SALE** per quasi tutti, perché le maturate passano da 26 a
    30. ⚠️ Sull'**anno in corso SCENDE**, perché i mesi non compilati non maturano più.
  - 🧾 **Un caso vero che si è chiuso da sé**: una persona aveva **30 celle EXF** nel 2026
    (2 a maggio, 7 a luglio, **21 ad agosto**), cioè ferie estive battute col codice EXF. Con il
    motore unico **il totale non cambia** (FERIE ed EXF si sommano): 46 giornate godute, contro
    21,00 di residuo 2025 + 22,50 maturate nel 2026 = 43,50. **Sta smaltendo l'arretrato, è
    quasi in pari**: il «−23,50» era solo l'effetto di guardare un anno per volta.
  - 🏷️ **Due diciture cambiate, ENTRAMBE autorizzate da Christian** («sul 2 ti dico che è
    giusto, divengono 30 annui (= 2,5 mese) se sommiamo le ex festività»): la riga di
    spiegazione sopra la tabella e il sottotitolo dell'**Excel** dicevano «26 GG annui = 2,1666
    GG/mese», che sarebbe diventato falso. Ora dicono «30 GG annui (26 ferie + 4 ex festività) =
    2,50 GG/mese riproporzionati sui mesi in forza che hanno dati», e nominano EXF e le ore.
    ⚠️ **Nessun altro testo è stato toccato**: la fascia rossa di aprile e le intestazioni delle
    colonne sono quelle di prima.
  - **Una colonna formattata**: nella tabella e nell'Excel le **godute** passano da numero intero
    a `fmt2`/`R2(…,3)`, perché con le ex festività prese **a ore** possono avere i decimali.
  - ⚠️ **Il Costo orario NON è stato toccato**: `ferieBilancio`, l'avviso giallo della ver120 e
    la liquidazione della ver125/127 sono **identici**. È il motore vecchio che è stato portato
    sul nuovo, non il contrario.
  - ⚠️ **A e B possono ancora dare maturate diverse, ed è voluto**: A guarda **l'anno civile** e
    conta i mesi **registrati**, B guarda **il periodo che scegli** e conta i mesi di **rateo**
    (anche quelli non ancora compilati). Su un anno chiuso e completo coincidono. Le **godute**
    invece sono ora **sempre le stesse** — verificato in esecuzione: 22,00 e 22,00.
  - **Provato in esecuzione** (`ferie129.cjs` **11/11**, `ferie129b.cjs` **10/10**, zero errori
    di pagina): la targhetta dice ver129; le 16 righe della tabella ci sono in entrambe le
    versioni; 2025 maturate 26,00 → 30,00 e residuo 13,00 → 17,00; una cella EXF che prima non
    contava ora conta (godute 18 → 19); chi non ha la data di assunzione passa da 26,00 maturate
    d'ufficio a 7,50 sui 3 mesi con dati; chi non ha nessun mese compilato passa da 26,00 di
    debito a 0,00; le maturate del 2026 scendono a 22,50 sui 9 mesi compilati; le 30 celle EXF
    portano le godute da 16 a 46; la nota a video dice 30 e 2,50 e nomina le ore; la **fascia di
    aprile** passa da «maturate 13,00 − godute 4,00» a «maturate 15,00 − godute 5,00»; un
    **permesso orario EXF da 4,01 h** diventa **2,00 giornate** godute (nella ver128 era
    ignorato) e il residuo scende esattamente della stessa quantità; e il **Costo orario dà le
    stesse godute**.
  - 🟠 **Due incoerenze nei DATI, segnalate a Christian e NON corrette dal codice**: una persona
    ha ore scritte in un mese in cui, secondo le date della scheda, il contratto non è in piedi
    (quel mese non matura e non si vede); un'altra ha dati su 10 mesi del 2025 ma risulta assunta
    da 4. Si sistemano a mano nelle date della scheda — **lui ha detto che lo fa lui**.

- 📊 **IL CCNL HA TRE TRANCHE E GLI SCATTI SI CONTANO DA SOLI** (ver128, 06/11/2026).
  Christian: «su periodi lunghi potrebbe essere cambiato l'importo da corrispondere, per esempio
  per ccnl rinnovato» → poi ha mandato la tabella ufficiale **AUMENTI RETRIBUTIVI** e quella
  degli **scatti**, con «produci lavoro con tabellari e scatti», «**scatti sono fissi**» e
  «nessun arretrato / una tantum per i mesi fra la decorrenza e la firma».
  - **`MINIMI_CCNL` ha ora TRE tabelle** — **Feb24 · Ott24 · Ott25** — e **tutti i 13 livelli**
    (A1, A2, B1, C1, C2, C3, D1, D2, D3, E1, E2, F1, F2). Prima erano **due** tabelle e **sei**
    livelli. ⚠️ **Due valori erano sbagliati di un centesimo** e sono stati corretti sulla
    tabella ufficiale: **B1 Ott25** 1.436,78 → **1.436,79** · **E1 Ott25** 1.839,16 →
    **1.839,15**. Gli altri dieci coincidevano.
    ⚠️ **C3 e D1 hanno lo stesso tabellare**, e così **D3 ed E1**: è scritto così nel CCNL.
  - **`MINIMI_DAL`** (feb 2024 · ott 2024 · ott 2025) e **`tabellaAl(y, m)`**: il minimo si prende
    **mese per mese**. ⚠️ Prima del 02/2024 l'app non ha la tabella vecchia e usa la Feb24: oggi
    non capita, i dati partono dal 2025.
  - **`SCATTI_CCNL`** (valori mensili a **tempo pieno**, per livello), **`SCATTI_MAX` = 5** e
    **`SCATTI_MESI` = 24**. **`scattiAl(state, dp, y, m, prec)`** conta i **mesi utili
    dall'assunzione** fino al mese precedente: un **mese tutto «AN» non è utile** e fa slittare la
    maturazione (regola di Christian), riconosciuto con **`meseTuttoAN`**, la funzione della
    ver112. `n = min(5, floor(utili / 24))`.
  - 🧩 **`firmaMese` guarda anche la tabella e il numero di scatti**, quindi il periodo **si
    taglia da solo** al rinnovo e a ogni scatto, col meccanismo della ver84. `firmaMese` e
    `blocchiPeriodo` prendono ora **`state`** come primo parametro e un oggetto **`fisso`**
    (`{tab, scatti, prec}`): le dimensioni **scritte a mano non fanno più tagliare**, perché lì il
    valore è uguale dappertutto. Nel riquadro «Come si divide il periodo» ci sono due colonne
    nuove, **Tab.** e **Scatti**.
  - **Le tendine hanno «automatica (per data)» in cima**, ed è il **predefinito**
    (`COSTO_COMUNE_DEF.tabella` da `"Ott25"` a **`"auto"`**). Forzandone una, vale su tutto il
    periodo e l'aiutino lo dice. ⚠️ **Se nei valori comuni c'è già un `tabella` salvato prevale
    quello**: va rimesso su «automatica» a mano — stesso meccanismo dell'ISTAT in ver116.
  - **La casella «Scatti di anzianità €» si compila da sola** e l'aiutino dice il conto per
    esteso: «5 scatti × 20,66 € = 103,30 € (uno ogni 24 mesi utili, massimo 5)». Scrivendo un
    importo a mano vince quello, come prima.
  - **Casella nuova «Scatti già maturati al 31/12/2024»** (`dp.costo.scattiPrec`), chiesta da
    Christian: «metti una casella come hai fatto per le ferie». Compare **solo** per chi è stato
    assunto **prima** dell'inizio dei dati, e la data la scrive l'app. Da lì in poi conta i mesi
    utili veri e aggiunge uno scatto ogni 24. ⚠️ **Limite dichiarato**: a quella data non si sa a
    che punto fosse il biennio in corso, quindi il prossimo scatto può arrivare fino a 23 mesi
    più tardi del vero; lasciando la casella **vuota** l'app stima da sé contando tutti i mesi
    dall'assunzione (nessun mese AN prima dei dati) e quel problema non c'è.
  - 🔴 **VERIFICA SUI DATI VERI, ed è la cosa più forte**: Christian aveva detto quali quattro
    persone hanno gli scatti. Contando da sola sul backup del 04/11, l'app ne trova **tre delle
    quattro** (5 scatti su 132 mesi · 1 su 46 · 1 su 38) e **nessuno in più**. ⚠️ **La quarta non
    torna**: assunta il 07/01/2025, a dicembre 2026 ha **23 mesi** e il primo scatto le
    maturerebbe a **gennaio 2027**. **Da chiarire con Christian** (anzianità riconosciuta da
    prima? data sbagliata?).
  - **Misurato in esecuzione** (D1 30 h/sett., assunta 01/03/2025, periodo **marzo 2025 →
    novembre 2026**, a cavallo del rinnovo):
    | | costo totale | €/h |
    |---|--:|--:|
    | ver127 (tabella unica Ott25) | 51.872,07 € | 16,25 |
    | **ver128** (Ott24 fino a settembre 2025, poi Ott25) | **51.546,57 €** | **16,15** |
    **−325,50 €**, cioè esattamente la stima fatta prima di costruire. Il periodo si divide in
    **Marzo→Settembre 2025 (Ott24)** e **Ottobre 2025→Novembre 2026 (Ott25)**.
    ⚠️ **Sui periodi dentro un solo CCNL non cambia un centesimo.**
  - ⚠️ **Gli scatti fanno SALIRE il costo di chi ha anzianità**: 5 scatti valgono **103,30 €/mese**
    a tempo pieno su un D1, cioè **978,63 €/anno** su un part-time a 30 h/sett. Sui dati veri
    **15 dipendenti su 16 avevano gli scatti a zero**: non era un valore giusto, era un valore
    **mancante**.
  - **Provato in esecuzione** (`ccnl128.cjs`), **14 controlli su 14**, zero errori di pagina: la
    tendina dice «automatica»; il periodo si taglia al rinnovo e i due pezzi usano Ott24 e Ott25;
    2 scatti a 69 mesi e 5 (il massimo) con molta anzianità; nessuna casella pregressa per chi è
    assunto dopo l'inizio dei dati; 12 mesi tutti AN fanno scendere lo scatto da 1 a 0; la
    casella pregressa cambia il conto; forzando Ott24 il mensile diventa 1.267,89 €.
  - 🏷️ **L'etichetta delle ferie dice ora la data** (richiesta di Christian: «devi dirmi entro
    che data, così capisco»): non più «Giornate di ferie residue da anni precedenti» ma
    **«Giornate di ferie residue al 31/12/2024»**, con la data calcolata dall'app.
  - 🔴 **REGOLA 10.1 APPLICATA ANCHE A QUESTO FILE** (06/11/2026): scrivendo questa scheda il
    controllo automatico ha **bloccato** un testo che conteneva **cognomi di dipendenti**. Ha
    fatto bene: `CLAUDE.md` sta in un **repository pubblico**, esattamente come `index.html`.
    Erano già presenti **tre cognomi** (schede ver82, ver111 e ver124), ora sostituiti con «una
    dipendente». ⚠️ **Da qui in avanti: nessun nome di persona reale in CLAUDE.md, in master.md
    e in qualunque file del repository.** I casi veri si descrivono senza nome.
    ⚠️ **Toglierli ora non li toglie dai commit vecchi**: restano leggibili nella storia.

- 📒 **IL SALDO FERIE SI CONTA DALL'ASSUNZIONE, NON DAL PERIODO SCELTO** (ver127, 06/11/2026).
  Christian, guardando la casella della ver125: «quindi perché farmi inserire per tutti le ferie
  residue? **lo sai da te**». Aveva ragione.
  - **Il difetto**: `ferieBilancio` contava maturate e godute **solo dentro il periodo
    selezionato**. Chiedendo il costo su gen→nov 2026, tutto il saldo del 2025 spariva, e per
    rimetterlo dentro bisognava scriverlo a mano — anche per le persone di cui l'app ha la
    storia completa. **Il saldo ferie non è una cosa del periodo: è un conto che corre
    dall'assunzione.**
  - **Funzioni nuove** (accanto a `cessaNelPeriodo`): **`primoMeseDati(state)`** (il mese più
    vecchio presente in `state.dati`) e **`pairsSaldoFerie(state, dp, cessYmd)`**, che torna i
    mesi **dall'assunzione — o dal primo mese che l'app ha, se l'assunzione è precedente — fino
    alla cessazione**, più la bandierina `dalPrimoDato`.
  - **La casella compare SOLO dove serve**: se l'assunzione è precedente al primo mese dei dati
    (o manca). Per tutti gli altri **non si vede proprio**, e la nota a lato della voce lo dice:
    «niente da aggiungere: l'app ha tutta la storia dall'assunzione».
  - **L'aiutino dice da sé la data**: «il residuo al **31/12/2024**: prima di lì l'app non ha
    dati. Lo trovi nel riquadro RATEI di un cedolino SENZA liquidazione». ⚠️ Con il saldo
    ancorato all'assunzione quella data è **fissa**, quindi **non serve una casella dell'anno**
    come per il fondo TFR: la domanda si è sciolta da sé.
  - 🟠 **Se manca la data di assunzione**, riquadro **arancione**: dice da quale mese ha contato
    e che le giornate liquidate possono risultare **meno del vero**. ⚠️ Sui dati veri di
    Christian sono **4 persone su 16**, e **tutte e quattro hanno una cessazione scritta**.
  - **Misurato sui dati veri** (backup del 04/11, `dati` da **2025-01**): dei 16 dipendenti,
    **9** sono assunti dopo l'inizio dei dati (casella non necessaria), **3** prima (serve il
    residuo al 31/12/2024), **4** senza data di assunzione.
  - 🔴 **Quanto sbagliava la ver126** — stessa persona, assunta 01/03/2025, cessata 30/11/2026,
    chiedendo il costo su **gen→nov 2026**:
    | | giornate liquidate | voce | €/h |
    |---|--:|--:|--:|
    | ver126 (solo il periodo) | 27,50 | 1.367,40 € | 17,26 |
    | **ver127** (dall'assunzione) | **52,50** | **2.610,50 €** | **18,27** |
    Mancava **la metà** del saldo. ⚠️ La ver126 **non è mai stata pubblicata con questo difetto
    visibile**: è stata su `main` poche ore.
  - ✅ **Il periodo non cambia più il saldo**: provato, gen26→nov26 e gen25→nov26 danno le
    **stesse** giornate (2.610,50 € in entrambi).
  - ⚠️ **Dove finisce la liquidazione, e perché NON va usata su un mese solo** (domanda di
    Christian: «se ti chiedo il costo di un mese specifico mi tiri dentro tutte le ferie non
    godute prima?»). La voce scatta **solo se la cessazione cade nel periodo scelto**. Misurato,
    stessa persona:
    | periodo chiesto | costo | €/h | liquidazione |
    |---|--:|--:|---|
    | **solo novembre 2026** (mese della cessazione) | 6.227,82 € | **41,52** | 2.610,50 € |
    | **solo marzo 2026** (mese qualsiasi) | 2.680,41 € | **17,18** | **nessuna** |
    | gennaio → novembre 2026 | 30.578,48 € | 18,27 | 2.610,50 € |
    | **tutto il rapporto** (mar 2025 → nov 2026) | 55.393,65 € | **17,35** | 2.610,50 € |
    Sono **gli stessi 2.610,50 €**: spalmati su tutto il rapporto pesano **17 centesimi
    all'ora**, schiacciati su un mese ne pesano **24,34**. **Il €/h del mese di cessazione non
    si usa per rendicontare**: il numero vero è su tutto il rapporto.
  - **Provato in esecuzione** (`liq127.cjs`), **14 controlli su 14**, zero errori di pagina:
    casella assente per chi è assunto dopo l'inizio dei dati e saldo che parte dal mese di
    assunzione; casella presente con la data giusta per chi è entrato prima; avviso arancione
    senza data di assunzione; stesse giornate con due periodi diversi; nessuna voce e nessuna
    casella senza cessazione.

- 🧮 **LE FERIE NON GODUTE LIQUIDATE STANNO NELLA BASE TFR** (ver126, 06/11/2026). Christian
  aveva mandato i cedolini **proprio per questo**: «ti ho fatto vedere il cedolino perché non
  capivo se ferie e permessi non goduti fossero imponibili per il TFR».
  - **In ver125 erano FUORI**, messe lì per coerenza con la gemella *Festività non godute*
    (`J12`). ⚠️ **Era una scelta, non una prova**: dai primi due cedolini la quota TFR non si
    ricostruiva sotto nessuna ipotesi, ed era stato detto.
  - 🔑 **Il terzo cedolino l'ha chiusa**: un mese **normale** della **stessa persona**, subito
    prima della cessazione. Il confronto fra due mesi di fila toglie di mezzo tutto quello che
    non si vede (fondo pensione, trattamento della 14ª, arrotondamenti):
    | | maggio 2025 | giugno 2025 | Δ |
    |---|--:|--:|--:|
    | competenze imponibili | 960,93 € | 1.310,86 € | **+349,93 €** |
    | di cui **ferie e permessi NON goduti** | 0 | **315,00 €** | +315,00 |
    | **quota TFR del mese** | **64,15 €** | **85,36 €** | **+21,21 €** |
    - se le 315,00 fossero **FUORI** dalla base, la quota sarebbe salita di **~2,4 €**;
    - se sono **DENTRO**, di **~24,2 €**;
    - è salita di **21,21 €**. ✅ **Sono dentro**, senza ragionevole dubbio.
    - Controprova coi rapporti: quota ÷ competenze vale **6,68%** a maggio e **6,51%** a giugno,
      praticamente uguale. Se le 315,00 fossero escluse, a giugno sarebbe stato **5,09%**.
  - **La modifica è UNA RIGA**: `H19 = (L15 − J12 − J13) + …` torna `H19 = (L15 − J12) + …`.
    ⚠️ **`J12` resta fuori** (decisione ver79): le festività **non godute** sono le domeniche e
    il 4 novembre, un'altra cosa, e nei cedolini non compaiono come voce a sé.
  - ⚠️ **Conseguenza**: nel periodo di cessazione il **TFR maturato**, e quindi il **costo
    totale**, salgono di circa `importo liquidato ÷ 13,5`. Sui cedolini veri sarebbero
    **+23,33 €** e **+9,21 €**. **I costi orari della ver125 sui periodi con cessazione erano
    sottostimati.**
  - ⚠️ **Perché i primi due cedolini non bastavano**: su quello di ottobre sembrava che fossero
    fuori (quota TFR del mese 6,33 € contro i 7,35 € che darebbero le sole ferie). **Lettura
    sbagliata**: in quel cedolino c'è anche una **trattenuta per fondo pensione** che divide il
    TFR, e il conto non si chiude. **Il metodo buono è il confronto fra due mesi della stessa
    persona**, uno con e uno senza liquidazione.
  - **Provato in esecuzione** (`liq126.cjs`): senza cessazione i numeri restano **identici alla
    ver125**; con la cessazione il **TFR maturato cresce** di circa `importo ÷ 13,5`.

- 🧾 **LE FERIE NON GODUTE SI LIQUIDANO ALLA CESSAZIONE** (ver125, 06/11/2026, segnalazione e
  richiesta di Christian: «in caso di licenziamento si liquidano ferie e quant'altro non goduto.
  Come lo calcoli nel costo orario del mese?» → poi **«fallo»**).
  - **Il buco**: fino alla ver124 **non esisteva nessuna voce**. Alla cessazione si liquidano le
    ferie non godute, ma il Costo orario non le contava: il costo dell'ultimo periodo era
    **sottostimato**. C'era solo l'avviso giallo della ver120, che Christian aveva scelto
    («1, solo un avviso») quando il problema era un altro.
  - **La voce nuova `J13`** fa lo stesso conto della gemella `J12` (festività non godute):
    `mensile fisso ÷ 26 × giornate`, dentro l'**imponibile I**, quindi i contributi la seguono.
    ⚠️ **In ver125 era FUORI dalla base TFR; dalla ver126 è DENTRO** — vedi la scheda 🧮 qui
    sopra, dimostrato sui cedolini veri. `J12` invece resta fuori (è un'altra cosa).
  - 🚦 **Scatta SOLO se nel periodo cade la fine del rapporto** (scelta di Christian: «altrimenti
    il debito può ancora essere goduto dopo»). Funzione nuova **`cessaNelPeriodo(dp, pairs)`**,
    che usa `effEndInt`, quindi vale anche per la **scadenza naturale di un tempo determinato**.
    Fuori da quel caso `o.ferieLiqGG` è **0** e il calcolo è **identico alla ver124**.
  - 🔢 **Le giornate** sono due pezzi sommati: il **debito del periodo** (maturate − godute, da
    `ferieBilancio`, la stessa funzione dell'avviso ver120) **più** il **residuo degli anni
    precedenti**, che l'app non può sapere e che si scrive nella casella nuova
    **«Giornate di ferie residue da anni precedenti»** (`dp.costo.ferieResidue`), nel blocco
    *La retribuzione*. ⚠️ Scritta **senza** una cessazione nel periodo **non produce nulla**, e
    l'aiutino sotto la casella lo dice.
    ⚠️ `ferieBilancio` qui si chiama **a parte**, non riusando `o.ferie`: quello esiste solo con
    le ore «dai Riepiloghi» e senza valori scritti a mano, mentre la liquidazione è dovuta
    comunque. **`o.ferie` non è stato toccato.**
  - 🧩 **Con i blocchi** (ver84) la liquidazione sta tutta nell'**ULTIMO pezzo**, quello che
    contiene la cessazione (`ferieLiqGG: (bi === bl.length-1) ? … : 0`): così porta i contributi
    del suo pezzo e la somma dei pezzi torna al periodo intero **senza casi speciali** — al
    contrario della formazione, che va rimessa a parte. Conseguenza voluta e **giusta anche per
    legge**: si usa il **mensile fisso finale**, quindi dopo una promozione la liquidazione è più
    alta.
  - 🟨 **L'avviso giallo della ver120 SPARISCE quando la liquidazione è contata**: diceva «il
    costo orario qui è più basso del vero», e con la voce dentro **non è più vero**. Resta
    identico in tutti gli altri casi.
  - **Misurato in esecuzione** (X a 30 h/sett. D1, **cessazione 30/11/2026**, periodo gen→nov,
    1.674 h rese, mai in ferie: 27,50 giornate maturate e 0 godute):
    | | ver124 | **ver125** |
    |---|--:|--:|
    | *Ferie non godute liquidate* | — | **1.367,40 €** (27,50 gg × 49,72 €) |
    | imponibile I | 16.147,80 € | **17.515,20 €** (+1.367,40, esatto) |
    | contributi INPS | 5.279,92 € | **5.647,75 €** |
    | TFR maturato | 1.388,07 € | **1.388,07 €** (ver125; dalla **ver126** cresce: la voce è nella base) |
    | costo totale | 27.056,89 € | **28.797,96 €** |
    | **€/h** | **16,16** | **17,20** |
    🔑 **La stessa persona che si fosse goduta le ferie costa 17,31 €/h**: con la liquidazione
    dentro i due casi tornano a dire **la stessa cosa** (17,20 contro 17,31), ed è la prova che
    era questo il pezzo mancante. ⚠️ Scrivendo **10** giornate pregresse la voce passa a
    **1.864,64 €** (37,50 gg).
  - ⚠️ **La liquidazione finisce in UN mese solo** (l'ultimo cedolino): chiedendo il costo orario
    **di quel mese** il €/h schizza. **Christian lo sa e va bene così** («ovvio e va bene»): per
    il numero vero si guarda tutto il contratto.
  - ✅ **I ROL NON sono un caso a parte** (Christian, 06/11/2026): «i rol sono i permessi ex
    festività, che seguono le ferie. Noi abbiamo considerato tutto insieme a 30 gg annui,
    corrispondenti a 2,5 giorni mese». Quindi la voce unica è **giusta**: nel cedolino vero sono
    due righe (*Ferie non godute* e *Permessi Ex-Fs non goduti*) ma con la **stessa quota
    giornaliera**, perciò il totale coincide. **Non separarle.**
  - ⚠️ **NON è gestita** (non richiesta): l'**indennità di mancato preavviso**. Il **TFR** invece
    è già contato mese per mese, quindi erogarlo alla fine **non è un costo in più**.
  - 🧾 **VERIFICATA SU DUE CEDOLINI VERI DI LIQUIDAZIONE** (Christian, 06/11/2026). Due soci
    dipendenti, livello D1, part-time 47,36%, cessati nel 2025. ⚠️ **I dati restano in chat: mai
    nel repository** (regola 10.1). Tutto torna:
    | | cedolino | l'app |
    |---|---|---|
    | **quota giornaliera** | 31,32261 € e 30,00053 € | `mensile fisso ÷ 26` → **identica alla quinta cifra** |
    | **giornate × quota** | 99,19 + 25,12 = 124,31 € · 275,00 + 40,00 = 315,00 € | stessa formula |
    | **imponibile contributivo** | 202,00 € e 1.311,00 € = **comprende** le ferie non godute | ✅ la voce sta in **imponibile I** |
    | **ratei maturati** | 22,50 gg su 9 mesi · 15,00 gg su 6 mesi | `30/12 × mesi` → **esatti** |
    | **mese di cessazione con 3 giorni** | **nessun rateo** | ✅ regola dei 15 giorni (ver104) |
    | **minimo tabellare** | 9,92467 €/h × 165 = **1.637,57** · 9,73327 × 165 = **1.605,99** | `MINIMI_CCNL` **Ott25** e **Ott24**, identici |
    - ⚠️ **Nei cedolini c'è un elemento in più che l'app non conosce**: la colonna **«etar»**
      accanto al minimo, che vale **82,00 €** e **41,00 €** al mese a tempo pieno. Va scritto nel
      **superminimo** della scheda, altrimenti il mensile fisso — e quindi la liquidazione — è
      più basso del vero.
    - ⚠️ **Nel prospetto RATEI del cedolino la colonna «Goduto» comprende anche le giornate
      liquidate** (maturato = goduto, residuo zero): **non** si può leggere da lì quante ferie
      sono state davvero prese.
    - ✅ **Base TFR: CHIUSA nella ver126** — vedi la scheda 🧮 più sopra. **Ci stanno dentro**,
      dimostrato col cedolino del mese prima.
  - **Provato in esecuzione** (`liq125.cjs`): nessuna cessazione → numeri **identici alla
    ver124** e nessuna voce; con la cessazione l'importo, la nota, l'imponibile I, i contributi,
    il TFR invariato, il €/h che sale e l'avviso che sparisce; la casella pregressa; nessuna voce
    quando non c'è debito; nessuna voce senza cessazione; con i blocchi una volta sola e col
    mensile finale. **Zero errori di pagina.**

- 🐣 **LA DOMENICA DI PASQUA NON È UNA FESTIVITÀ: TOLTA DALL'ELENCO** (ver124, 06/11/2026,
  difetto **trovato da Christian** guardando un caso vero: «per [una dipendente] intendo dire che nel
  periodo gen26-ott26 mi hai messo due festivi non goduti» → poi «1, togli pasqua - 2, e' festivo
  e va tenuto»).
  - **Il difetto**: `festivitaSet` metteva nell'elenco **sia la domenica di Pasqua sia il Lunedì
    dell'Angelo** (`const pa = pasqua(anno); s[pa.m+"-"+pa.d] = true;`). Ma la Pasqua **è una
    domenica per definizione**: non è una festività infrasettimanale, e la festività da pagare è
    il **Lunedì dell'Angelo**, che era già nell'elenco e già contato come **goduta**. Cadendo di
    domenica, la Pasqua risultava **ogni anno** fra le «festività NON godute» (`J12`) e faceva
    pagare **un 1/26 del mensile fisso non dovuto**, a ogni persona.
  - **La correzione**: una riga sola. `pasqua(anno)` si calcola ancora, ma **serve solo** a
    ricavare il Lunedì dell'Angelo. ⚠️ **Il 4 ottobre (San Francesco) RESTA, ma SOLO DAL 2026** (Christian, 29/11/2026, ver211), decisione di
    Christian del 06/11/2026: «e' festivo e va tenuto». Nel 2026 cade di domenica, quindi resta
    fra le non godute, ed è giusto così.
  - ⚠️ **Il TABELLONE non cambia di un millesimo**: il 5 aprile 2026 è domenica, quindi era ed è
    **rosso e non compilabile** (regola della ver77) e non entra in nessun conteggio di giornate
    godute. Cambia **solo** la voce di costo *Festività non godute* del Costo orario.
  - **Misurato in esecuzione** (persona 38 h/sett., 150 h al mese, anno 2026):
    | | giorni non goduti | voce | €/h |
    |---|--:|--:|--:|
    | ver123 | **4** | 251,93 € | 17,21 |
    | **ver124** | **3** | **188,95 €** | **17,17** |
    Le festività **godute restano 11**, identiche. Sul periodo gen→ott i non goduti passano da
    **2 a 1**.
  - 🔴 **Sui dati VERI di Christian** (una dipendente, gen→ott 2026, dal backup del 04/11):
    *Festività non godute* **62,96 € → 31,48 €**, costo totale **14.467,76 € → 14.427,24 €**,
    **20,47 → 20,41 €/h**. ⚠️ Il costo scende di **40,52 €**, più dei 31,48 della voce: le
    festività non godute entrano nell'**imponibile I** (`L15`), quindi si portano dietro anche i
    contributi.
  - ⚠️ **I costi orari calcolati finora erano sovrastimati di un 1/26 all'anno per persona.**
  - **Provato in esecuzione** (`pasqua124.cjs`), **8 controlli su 8**: ver123 conta 4 giorni e
    ver124 ne conta 3; l'importo scende; gen→ott passa da «2 giorni» a «1 giorno»; le **godute
    non cambiano** (11,00 in entrambe); nel **Tabellone di aprile** il TOT calcolato è
    **identico** e il 5 e il 6 aprile sono **rossi e non compilabili** in tutte e due le versioni.
    **Zero errori di pagina.**

- 💶 **L'IMPORTO ORARIO E LE ASSENZE SPACCHETTATE** (ver123, 06/11/2026, due richieste di
  Christian nello stesso momento). **Nessun calcolo è stato toccato: si fanno vedere numeri che
  l'app calcolava già.**
  - **«Nel box della retribuzione mettimi anche l'importo orario derivante dalle varie
    componenti inserite»** → in fondo al blocco *La retribuzione*, tre righe di sola lettura:
    **Totale delle componenti** (minimo + scatti + premi a tempo pieno + superminimo),
    **Importo orario** = quel totale ÷ **165** (a **4 decimali**, `J2`) e **Mensile fisso di
    questa persona** (`H5` = totale ÷ 38 × ore settimanali). Sotto, una riga spiega la formula e
    dice a quanto si pagano le **ore aggiuntive** (importo orario maggiorato del 27%, o del 15%
    sul minimo a 38 h/sett.).
    ⚠️ **Le componenti sono a tempo pieno**: l'importo orario **non cambia** col part-time,
    cambia il mensile fisso. Provato in esecuzione su dati veri: 1.637,57 € ÷ 165 =
    **9,9247 €/h**, mensile fisso 1.637,57 € (38 h/sett.) e 818,45 € (18 h/sett.).
  - **«In "le ore in più mese per mese" spacchettami bene le assenze indicandone le voci che le
    compongono»** → sotto il numero della colonna **Assenze** compare ora l'elenco delle voci
    («**FERIE 15 gg · FEST 1 gg**», «**MAL 2 gg**», «**permessi 2,00 h**»), e c'è una **colonna
    nuova «Festività»** con le festività godute contate dal calendario (ore e giornate).
    Così si legge a colpo d'occhio: **Lavorabili = monte del mese − Assenze − Festività**.
  - 🔑 **Perché servivano DUE colonne** (ed è la stessa ragione della ver122): una festività può
    stare in **due posti diversi**. Se nel Tabellone quel giorno porta un codice (`FEST`,
    `FERIE`…) finisce fra le **Assenze**; se la cella è vuota la conta il **calendario** e
    finisce fra le **Festività**. Metterle in una colonna sola avrebbe nascosto proprio la cosa
    che la ver122 è servita a correggere.
  - **Dati nuovi** nelle righe di `oreSuppPeriodo`: `perm`, `fest`, `festGG`, `det`
    (`[{cod, gg, ore}]`, ordinato per ore). `coverAbsHours` **non è stata toccata**: il dettaglio
    riconta le celle **solo per scriverlo**, con lo stesso criterio (fuori `--` e `AN`).
  - **Provato in esecuzione**: `retr123.cjs` **7 controlli su 7** (le tre righe ci sono, i 4
    decimali, totale ÷ 165 = importo orario, mensile fisso = totale ÷ 38 × ore settimanali, e la
    ver122 non le mostra); il riquadro mese per mese letto su un caso con ferie, malattia e
    festività **scritte in cella**: gennaio `165 − 6,35 (FEST 1 gg) − 6,33 (1 gg dal calendario)
    = 152,32`, dicembre `165 − 12,69 (FEST 2 gg) − 12,67 (2 gg) = 139,64`. **Zero errori di
    pagina.**
- 🛡️ **UNA FESTIVITÀ GIÀ SCRITTA IN CELLA NON SI CONTA DUE VOLTE** (ver122, 06/11/2026).
  Difetto **introdotto dalla ver121** e trovato controllando perché il Tabellone non le contasse.
  - **Il caso**: fino alla ver77 i giorni rossi **si potevano compilare**, e nell'elenco dei
    codici c'è anche **`FEST` («Festività goduta»)**. Se nei dati vecchi un 1° gennaio porta
    `FEST` (o `FERIE`), `coverAbsHours` lo conta già come assenza: la ver121 ci aggiungeva anche
    la festività del calendario, e **quel giorno valeva due volte**.
  - **Misurato in esecuzione**: gennaio 2027, 172 h rese, 2 festività godute, con `FEST` scritto
    sul 1° gennaio → **ver121: +26,013 h**, **ver122: +19,679 h** (giusto). Senza niente scritto
    tutte e due danno **+19,667 h**.
  - **Funzione nuova `festGoduteMese(state,dp,y,m,escludi)`** → `{gg, ore}`: salta i giorni che
    portano già un codice di assenza. **La usano tutti e due**: il Tabellone (`festOreMese`, la
    pastiglia) e il Costo orario (`oreLavorabiliMese`), così non possono più scostarsi.
  - ⚠️ `oreLavorabiliMese` e `oreSuppPeriodo` hanno perso il parametro `ggSett`: la quota la
    calcola `festGoduteMese` con `ggSettDi`, che legge gli stessi campi.
  - 🔴 **NON è un caso di scuola: succede sui dati VERI di Christian.** Guardando una persona
    reale (gennaio → ottobre 2026) il **1 e il 6 gennaio, il 6 e il 25 aprile, il 1 maggio, il
    2 giugno e il 15 agosto** portano tutti il codice **`FEST`** scritto in cella. Senza la
    ver122 quelle sette giornate sarebbero state contate **due volte**. ⚠️ Dalla ver77 non si
    possono più scrivere, ma quelle già nei dati restano.
- 🎌 **ANCHE IL TABELLONE CONTA LE FESTIVITÀ GODUTE** (ver121, 06/11/2026). Christian: «Perché
  il tabellone non conteggia le festività godute?? Sono **assenze retribuite a tutti gli
  effetti**, come ferie, malattia eccetera. Solo le **non godute** sono un'eccezione che non
  rientra nel calcolo».
  - **Perché mancavano**: dalla ver77 i giorni rossi **non si compilano**, quindi non hanno
    nessun codice e `coverAbsHours` non li vedeva. Ora si contano **dal calendario**, come fa
    già il Costo orario, e solo nei giorni in cui il contratto è in piedi.
  - **Funzioni nuove** (sopra `bancaMeseA`): **`ggSettDi(state,dp)`** e
    **`festOreMese(state,dp,y,m)`** = festività **godute** × `oreSettAt / ggSett`.
  - **Dove cambia**: `bancaMeseA` (quindi anche `bancaPrecA` e lo **Straordinario** della Query
    personale) e il riquadro **«Ore in più / in meno — base mensile»** del Tabellone, che ora ha
    la pastiglia nuova **«Festività godute: 2 gg = 12,667 h»**. La frase dice ora «Ferie,
    malattia, permessi **e festività godute** contano come fatte».
  - 🔗 **Tabellone e Costo orario ora danno lo STESSO numero.** Provato in esecuzione su
    dicembre 2026 (4 festività godute, 172 h rese): **+32,333 h** da una parte e **32,33 h**
    dall'altra; prima erano +7,000 e 32,33.
  - ✅ **Il numero di Christian torna nel Tabellone**: gennaio 2027 (1 e 6 gennaio godute),
    38 h/sett., 172 h rese → **Risultato del mese +19,667 h**, cioè i suoi «19,6666 ore
    straordinarie». La ver120 diceva +7,000. **3 controlli su 3** (`caso121.cjs`).
  - ⚠️ **`coverAbsHours` NON è stata toccata**, di proposito: se le festività finissero lì
    dentro il **Costo orario le conterebbe due volte**, perché le somma già per conto suo.
  - ⚠️ **Le festività NON godute restano fuori** (domeniche e il 4 novembre): «sono un'eccezione
    che non rientra nel calcolo». Restano una voce di costo a parte nel Costo orario (`J12`).
  - ✅ **DECISIONE CAMBIATA DA CHRISTIAN IL 15/11/2026 (ver173)**: «le festività godute erodono il
    massimale se erosive, come le ferie e i permessi se te lo segnalo». Il paragrafo qui sotto
    è la **storia** della decisione del 06/11 e **non vale più**: vedi la scheda 🎯 della ver173.
  - ~~🚫 **IL TETTO ANNUO RESTA COM'È — deciso da Christian il 06/11/2026 («Lascia com'è»),
    dopo che gli era stato chiesto con i numeri. NON RIPROPORLO.**~~ `prodottoMese` continuava a
    contare ore rese + assenze **erosive** + permessi erosi: le **festività godute non erodono
    il massimale**. È la sua stessa regola del 03/11/2026 («se stai a casa durante l'anno
    scolastico io ti pago e le ore incidono; **se stai in ferie a Natale no**»): in una
    festività il servizio è chiuso e al progetto non arriva nessuna ora.
    **Sono due domande diverse**, ed è giusto che rispondano in modo diverso:
    | | che domanda fa | festività godute |
    |---|---|---|
    | **Risultato del mese** (straordinario) | «mi ha dato le ore che mi doveva?» | **contano** (ver121) |
    | **🎯 Tetto annuo** | «quante ore ho scaricato su questo progetto?» | **non contano** |
    Se si fossero fatte erodere: **11 festività × 6,3333 = 69,67 h all'anno** di massimale
    consumate senza che nessuno abbia lavorato (il **17%** di un tetto da 408 h), e lo stesso
    numero sarebbe sceso nel residuo che gli operatori vedono in **Fogli ore** dopo
    *📤 Pubblica i residui*.
  - ⚠️ **Conseguenza da sapere**: lo straordinario cresce in **6 mesi su 12** del 2026 (gennaio,
    aprile, maggio, giugno, agosto, dicembre). Dalla ver121 in poi i numeri dei mesi con
    festività **non sono confrontabili** con quelli visti prima.
- 🟨 **AVVISO: LE FERIE NON GODUTE SONO UN DEBITO** (ver120, 06/11/2026). Fra le tre strade
  proposte per il limite che aveva visto lui stesso (vedi la scheda ⚠️🔴 della ver118) Christian
  ha scelto la **1: solo un avviso, nessun numero toccato**.
  - **Funzione nuova `ferieBilancio(state, dp, pairs, c, escludi, mesiRatei)`** (sotto
    `oreSuppPeriodo`): conta le giornate **maturate** nel periodo — il valore comune «ferie e
    permessi annui» (30) diviso 12, sui **mesi che maturano i ratei** — e quelle **godute
    davvero** nel Tabellone: codici **`FERIE`** e **`EXF`**, più le ore di **permesso orario di
    tipo EXF**. La differenza è il debito, in giornate e in ore.
  - **Dove si vede**: riquadro giallo **subito sotto il numero €/h**, solo quando il debito
    supera la mezza giornata e ci sono ore. Dice le giornate godute, quelle maturate, il debito
    in giornate e in ore, e **di quanto il costo orario è più basso del vero**
    (`debito ÷ ore rendicontate`).
  - ⚠️ **Non cambia NESSUN numero**: verificato in esecuzione, il €/h della ver119 e quello della
    ver120 sono **identici** (16,28 su chi non fa ferie). È solo una scritta.
  - **Provato in esecuzione** (`ferie120.cjs`), **8 controlli su 8**: chi si prende tutte le 30
    giornate **non vede l'avviso**; chi non ne fa nessuna lo vede con «0,00 su 30,00 maturate ·
    190,38 h · circa **9,90%**» — cioè esattamente lo scarto misurato fra le due persone; chi ne
    fa 15 vede «15,00 su 30,00 · 95,19 h · 5,20%»; il riquadro è giallo con bordo ambra
    (`rgb(255,248,225)` / `rgb(234,200,122)`); la ver119 non lo mostra. **Zero errori di pagina.**
  - ⚠️ **Le giornate maturate vengono dal valore comune** «ferie e permessi annui» (30 gg =
    26 ferie + 4 ex festività), diviso 12 e moltiplicato per i mesi del periodo.
  - ✅ **Il residuo ferie degli anni prima NON serve**, e l'avvertenza che avevo scritto era
    sbagliata: **corretta da Christian il 06/11/2026** («cosa ti cambia sapere quante ferie ha in
    tasca pregresse indipendente se tu calcoli il costo basandoti su ogni singolo mese?»). Il
    conto è **per periodo**: si confronta quanto è maturato **in quel periodo** con quanto se n'è
    goduto **in quel periodo**, e un saldo degli anni prima non cambia né l'uno né l'altro.
    **Non riproporre un monte ferie per persona.**
  - ⚠️ **Il caso opposto non viene segnalato**: chi gode **più** giorni di quanti ne maturi nel
    periodo (perché smaltisce un arretrato) rende meno ore a parità di stipendio, quindi il costo
    orario risulta **più alto** del vero. L'avviso non scatta (il debito è zero). Non richiesto.
- 📅 **LA QUOTA DI UNA FESTIVITÀ È `ore settimanali ÷ giorni a settimana`** (ver119, 06/11/2026,
  **numero dato da Christian**): «Ore mensili contrattuali 165, rese effettivamente 172 e due
  festività godute nel mese: le ore da lavorare dovevano essere **152,333**, quindi lui ha fatto
  **19,6666 ore straordinarie**». 165 − 2 × (38/6) = 152,3333 · 172 − 152,3333 = 19,6667.
  - **Com'era**: la ver118 usava `quotaGiorno` = **monte/26** (6,3462 a 38 h/sett.) anche per le
    festività → 152,31 e 19,69. Ora usa **`oreSettAt / ggSett`** (6,3333). **Provato in
    esecuzione**: gennaio 2026 (2 festività godute), 172 h rese → **lavorabili 152,33 · ore in
    più 19,67**, cioè i numeri di Christian.
  - ⚠️ **Restano DUE quote giornaliere, ed è voluto**: le **assenze** valgono `monte/26` (6,3462),
    ed è il numero che Christian aveva confermato il **31/10/2026** («2 giorni di ferie =
    12,69 h»); le **festività** valgono `oreSett/ggSett` (6,3333). Differenza: **1,3 centesimi di
    ora al giorno**. `ggSett` è il campo della scheda (6 di difetto), quindi chi lavora su 5
    giorni ha la sua quota giusta.
  - ✅ **Chiusa la prima domanda aperta della ver118**: «Le festività non possono che essere
    dedotte in base al mese, non vedo alternative». **Si deducono, e si contano mese per mese.**
  - ✅ **CHIUSA nella ver121**: nella frase di Christian quelle 19,6666 h sono **«ore
    straordinarie»**, cioè il linguaggio del **Risultato del mese**, e fino alla ver120 il
    Tabellone **non toglieva le festività** (`bancaMeseA` faceva `rese + assenze − monte`).
    Gliel'ho chiesto e ha risposto che sono assenze retribuite a tutti gli effetti. **Misurato
    prima della correzione**, dicembre 2026 (4 festività godute, 172 h rese, nessuna assenza):
    | | dice |
    |---|--:|
    | **Tabellone**, Risultato del mese | **+7,000 h** (172 − 165) |
    | **Costo orario** (ver119) | **+32,33 h** (172 − 139,667) |
    ✅ **Fatto nella ver121**: ora tutti e due dicono **+32,333 h**.
- 🧾 **LE ASSENZE SONO QUELLE VERE DEL TABELLONE, NON PIÙ QUELLE PRESUNTE** (ver118, 06/11/2026).
  Christian, alla domanda se lasciare il Costo orario sulle assenze presunte: **«a meno che non
  ti risulti più comodo usare la realtà»**. Risulta più comodo, e questo è il motivo:
  - **Dalla ver117 non c'è più compensazione fra i mesi**, quindi l'errore dei numeri presunti
    non si annulla più sull'anno: **si somma**. Un mese in cui la persona non si è assentata si
    vedeva togliere **4,5 giorni che non aveva preso** (ore in più sottostimate); un mese con due
    settimane di ferie se ne vedeva togliere **solo 4,5** (ore in più inventate).
  - **Ora**: `oreLavorabiliMese` legge il Tabellone — `coverAbsHours` (ferie, malattia e gli altri
    codici, a quota giornaliera) più `permOreMese().pagate` (i cinque permessi retribuiti). Le
    **festività godute** restano tolte (decisione del 06/11, vedi sopra).
  - 🔗 **«Ore in più del mese» è ora la STESSA formula del Risultato del mese del Tabellone**
    (`rese + assenze + permessi − monte`, la regola dello straordinario del 31/10/2026 confermata
    con un numero), **più** la deduzione delle festività godute. **Verificato in esecuzione**:
    novembre 2026 (nessuna festività goduta) → Tabellone **+14,767 h**, Costo orario **14,77 h**:
    lo stesso numero.
  - ⚠️🔴 **DOMANDA APERTA PER CHRISTIAN, con i numeri**: nei mesi **con festività** i due restano
    diversi, **esattamente delle festività**. Dicembre 2026, stessa persona (30 h/sett., 95 h
    rese, 5 giorni di ferie, 4 festività godute: 7, 8, 25, 26):
    | | dice |
    |---|--:|
    | **Tabellone**, Risultato del mese | **−10,213 h** (ore in meno) |
    | **Costo orario**, ore in più | **+9,830 h** |
    | differenza | **20,043 h** = 4 festività × 5,0101 h |
    Dipendeva da una cosa sola: **le festività contano come ore già coperte** (come un'assenza
    retribuita) oppure no? ✅ **DECISO da Christian il 06/11/2026, con un numero** (vedi la
    scheda 📅 della ver119): **sì, si deducono, mese per mese.** Quindi ha ragione il Costo
    orario, e resta aperta solo la domanda se allineare anche il **Tabellone**.
  - ⚠️ **`c.ferie`, `c.altriPermessi` e `c.malattiaMese` NON sono stati tolti né cambiati**:
    restano in uso in `O6calc`/`E13`, cioè nella **tabellina delle settimane** e nelle ore
    **«Teoriche»**. L'avviso sotto quella tabellina lo dice.
  - ⚠️ **`coverAbsHours`, `permOreMese`, `monteFissoMese`, `quotaGiorno` NON sono stati toccati**:
    si leggono e basta. `oreLavorabiliMese` prende ora `state` come primo parametro.
  - **A video**: nel riquadro «Le ore in più, mese per mese» c'è una **colonna «Assenze»** con le
    ore vere di quel mese, e sotto la riga «sono le ore … davvero segnate nel Tabellone: non sono
    più i numeri presunti». Il riquadro scorre di lato dentro il suo spazio (5 colonne).
  - **Misurato in esecuzione** (ver117 → **ver118**):
    | Caso | ore in più | costo totale | €/h |
    |---|--:|--:|--:|
    | 38 h/sett., 140 h al mese, **nessuna assenza segnata** | 112,50 → **0,39 h** | 32.557,70 → **30.831,47 €** | 19,38 → **18,35** |
    | lo stesso, ma **15 gg di ferie a luglio e 10 ad agosto** | 99,04 → **0,39 h** | 32.350,43 → **30.831,47 €** | 21,28 → **20,28** |
    | 30 h/sett., ore altalenanti, 3 gg MAL + 5 gg ferie | 156,05 → **39,10 h** | 27.101,18 → **25.136,41 €** | 20,07 → **18,62** |
    ⚠️ **Il costo scende**, e parecchio: le ore in più che sparivano erano **inventate dai numeri
    presunti**. Chi lavora 140 h al mese su un contratto da 165 non fa straordinario, e adesso
    l'app lo dice. ⚠️ **Nel secondo caso i due numeri sono identici al primo**: è il segno che il
    conto ora guarda davvero il mese, non una media.
  - **Provato in esecuzione** (`supp118.cjs`): 3 casi + **2 controlli su 2** del confronto col
    Tabellone. **Zero errori di pagina.**
  - **Non regressione**: `supp118b` (24/24: con le ore a mano, le Teoriche e i valori scritti a
    mano i numeri sono **identici alla ver117**), vm-A (21), vm-B (14), vm-C (15), vm-D (7), i
    **60 controlli delle aliquote**, il fondo TFR (12), la casella «Anni» (10), l'ISTAT (7),
    l'avviso giallo (6), il registro delle formule (9) e la finestra del periodo — **tutti
    superati, zero errori di pagina**. ⚠️ Negli script di TFR/ISTAT/«Anni» gli attesi della
    **rivalutazione stimata** sono stati aggiornati (17,32 → **15,27 €**): la stima si calcola
    sulla base TFR, che comprende le ore in più, e quelle ora sono di meno. Non è una
    regressione, è la conseguenza voluta.
  - ⚠️🔴 **IL LIMITE CHE HA VISTO CHRISTIAN SUBITO, MISURATO** («ho timore a utilizzare le vere ore
    del tabellone: se uno non fa mai ferie in un anno magari mi tradisce il costo orario»).
    **Ha ragione, ed è il 10%.** Due persone **identiche** (38 h/sett., stesso stipendio, stesso
    ritmo), una si prende le 30 giornate di ferie e l'altra nessuna, anno 2026:
    | | chi FA le ferie | chi NON le fa | scarto |
    |---|--:|--:|--:|
    | **ver117** (assenze presunte) | 19,30 €/h | 18,89 €/h | **−2,1%** |
    | **ver118** (assenze vere) | **18,08 €/h** | **16,29 €/h** | **−9,9%** |
    - **Perché**: il costo è lo stesso (lo stipendio non cambia), ma chi non va in ferie
      **rende 190,4 ore in più** (30 gg × 6,346 h) e il costo si divide per quelle. Quelle ore
      però sono un **debito**: o le godrà dopo (e allora in quel periodo renderà di meno), o
      andranno pagate. Nella ver117 il difetto c'era lo stesso, ma era **in parte nascosto**
      dalle ore in più inventate dai numeri presunti: due errori che si compensavano a metà.
    - 🧮 **Verifica del perché** (conto a mano, **non ancora nell'app**): dividendo il costo di
      chi non fa ferie per le ore **al netto delle 190,4 non godute** si ottiene **18,09 €/h**,
      cioè lo stesso numero dell'altro. È la conferma che la causa sono le ferie non godute.
    - **Tre strade proposte. ✅ Christian ha scelto la 1** (fatta nella ver120):
      1. ✅ **solo un avviso**, quando le ferie godute nel periodo sono molto meno di quelle
         maturate: «ne risultano godute X su Y maturate; il costo orario qui è più basso del vero
         di circa N%». Non tocca nessun numero;
      2. 🚫 **togliere dalle ore** le ferie maturate e non godute del periodo: il €/h torna uguale
         per tutti, ma cambia il numero che si usa in rendicontazione. **Scartata.**
      3. 🚫 **tornare alle assenze presunte**: misurato, nasconde il problema solo a metà (−2,1%) e
         in cambio inventa ore in più a chi le ferie se le prende (fino a 112 h in un anno).
         **Scartata.**
    - ⚠️ **Nulla è pubblicato**: `main` porta ancora la **ver116**. Le ver117 e ver118 stanno solo
      sul ramo di lavoro.
- 🧮 **LE ORE IN PIÙ SI CONTANO MESE PER MESE, E SUL MONTE CONTRATTUALE** (ver117, 06/11/2026).
  Chiude insieme i due punti rimasti del 05/11 sera, confermati da Christian il 06/11 («1 e 2
  confermo») con **la sua definizione delle ore lavorabili**: «le ore lavorabili sono quelle
  **contrattuali** (chi ha 38 ore settimanali deve fare 165 ore mensili; nel mese pago 165 ore
  considerando però che ci stanno **2,166 gg di ferie**, **0,333 di permesso ex festività** e
  presuntivamente **2 gg di malattia**)».
  - **Niente più compensazione fra i mesi.** Prima `E18` confrontava il **totale** delle ore rese
    del periodo con il **totale** delle ore lavorabili: un mese sotto copriva un mese sopra. Ora,
    per ogni mese, `max(0, ore rese − ore lavorabili del mese)`, e poi si somma.
  - **Le due app ora si parlano.** La base non è più «settimane × ore settimanali» (`O5`/`O6`/`O8`
    del foglio Excel) ma **`monteFissoMese`, lo stesso numero che il Tabellone mostra come ORE
    MESE** (165 h a 38 h/sett., in proporzione per gli altri). Le assenze presunte si tolgono in
    **giorni × `quotaGiorno`** (= monte ÷ 26), e sono esattamente quelle dei valori comuni:
    `(ferie 30 + altri permessi) / 12` = **2,50 gg** (cioè i suoi 2,166 + 0,333) più
    `malattiaMese` = **2 gg**.
  - ✅ **Le FESTIVITÀ GODUTE del mese restano tolte**, contate dal calendario come dalla ver79.
    Christian non le aveva nominate; gli è stato chiesto, e il **06/11/2026** ha risposto:
    **«il mio era un esempio per farti capire»** — cioè l'elenco «2,166 + 0,333 + 2» era il
    **principio**, non la lista completa. Vale quindi la stessa regola del 06/11 sulle aliquote
    («tu applica il giusto»): si toglie **tutto ciò che è pagato e non lavorato**, festività
    comprese (11 giorni l'anno ≈ 70 h). **Deciso: non si cambia.**
  - **Funzioni nuove** (sopra `blocchiPeriodo`): **`oreLavorabiliMese(dp,c,y,m,escludi)`** e
    **`oreSuppPeriodo(state,dp,pairs,c,escludi,sottoSoglia)`** (torna `{ore, righe}`).
    In `calcCosto` `E18` legge **`o.suppMensileOre`** quando c'è, altrimenti fa **esattamente**
    quello di prima. `scrittoAMano` è stato **spostato più in su** in `datiCosto` (stessa
    espressione) perché ora serve prima di `calcCosto`.
  - 🚫 **Quando NON si applica**, e lì i numeri sono **identici alla ver116**: ore scritte **a
    mano** (c'è un numero unico, non si sa com'era distribuito), ore **Teoriche** (la stima resta
    la percentuale) e ogni volta che l'utente ha scritto a mano **mesi, ore settimanali, livello,
    minimo, addizionale o le settimane della simulazione**. Verificato su **8 casi**: 24 controlli
    su 24.
  - **A video**: riquadro nuovo **«Le ore in più, mese per mese»** (mese · lavorabili · rese · in
    più, con il totale), la frase sotto la tabellina del dettaglio riscritta, e un avviso sotto la
    tabellina delle settimane che dice che **quelle settimane non entrano più in questo conto**
    (servono alle ore «Teoriche» e alla simulazione). ⚠️ Diciture nuove, scritte da Claude.
  - **Misurato in esecuzione, tre casi** (ver116 → **ver117**):
    | Caso | ore in più | costo totale | €/h |
    |---|--:|--:|--:|
    | 38 h/sett., 12 mesi altalenanti (180·120·175·130…) | 230,26 → **280,48 h** | 34.370,72 → **35.144,04 €** | 19,09 → **19,52** |
    | 15 h/sett., 72 h in 10 mesi, luglio e agosto tutti AN | 205,72 → **206,46 h** | 14.002,91 → **14.015,34 €** | 19,45 → **19,47** |
    | 30 h/sett. promossa D2 dal 01/06 (periodo a **blocchi**) | 260,73 → **262,50 h** | 29.752,35 → **29.783,07 €** | 19,83 → **19,86** |
    ⚠️ **Il costo sale solo dove i mesi sono disuguali**: è lì che la compensazione nascondeva le
    ore in più. Dove ogni mese è sopra allo stesso modo (secondo caso) non cambia quasi nulla.
  - **Conti rifatti a mano** sul primo caso: gennaio 2026 ha 2 festività godute (1 e 6 gennaio),
    quindi `165 − (4,5 + 2) × 6,34615 = 123,75` h; febbraio, senza festività, `165 − 4,5 ×
    6,34615 = 136,44`; dicembre, con 4 festività godute, `111,06`. Totale dell'anno **1.567,50 h**
    contro le **1.569,60** del conto vecchio: sull'anno intero la base è **la stessa**, cambia il
    **mese per mese**.
  - ⚠️ **Con i blocchi** ogni blocco conta le ore in più dei **suoi** mesi (`suppMensileOre` nel
    pacchetto `ob`): verificato che la somma delle righe torna al totale del periodo.
  - ⚠️ **SUPERATO dalla ver118**: in ver117 il Costo orario usava ancora le assenze **presunte**
    mentre il Tabellone usa quelle **vere**, e i due numeri non coincidevano. Dalla ver118 il
    Costo orario legge le assenze vere e le due schermate danno lo **stesso** numero, salvo le
    festività (vedi la scheda 🧾 sopra).
  - **Provato in esecuzione**: `supp117.cjs` (8 controlli su 8, tre casi) e `supp117b.cjs`
    (**24 su 24**, non regressione su 8 fonti/scritture a mano). **Zero errori di pagina.**
  - **Non regressione**: vm-A (21), vm-B (14), vm-C (15), vm-D (7), i **60 controlli delle
    aliquote**, i 12 del fondo TFR, i 10 della casella «Anni», i 7 dell'ISTAT, i 6 dell'avviso
    giallo, il registro delle formule (9) e `R2` (9) — **tutti superati**. ⚠️ Negli script del
    TFR/ISTAT i confronti **fra versioni** sul **costo totale** sono stati corretti: adesso il
    costo cambia di proposito, quindi si confronta solo la **rivalutazione** (identica).
- 📱 **I DUE SBORDAMENTI A 390px SONO CHIUSI** (ver117, 06/11/2026, Christian: «3, sistema»).
  Erano difetti **preesistenti**, misurati il 05/11 con la verifica meticolosa e **non** causati
  dalle versioni di quei giorni.
  - **Anagrafica, da 724 a 390px.** L'elenco delle persone e la scheda stavano su una riga flex
    che non andava a capo, e la scheda (`flex:1`, `min-width:auto`) non si restringeva sotto la
    larghezza minima del suo contenuto: la riga **«Genera documento: 📄 Contratto 📄 Proroga 📄
    Trasformazione»**. Sotto i 900px ora l'elenco va a capo e i tre pulsanti si impilano
    (`.ana-wrap`, `.ana-sheet`, `.ana-gen` nella media query che c'era già). Aggiunti **tre soli
    attributi `class`** nel JavaScript: nessuna logica, nessun campo, nessuna dicitura toccati.
  - **Costo orario, da 429 a 390px.** Colpa della tabella **«Come si divide il periodo»**, che ha
    **sette colonne**. Ora scorre lei dentro il suo riquadro (`.co-scroll`, `overflow-x:auto`),
    come fa da sempre la griglia del mese.
  - **Misurato**: a 390px tutte e cinque le viste stanno in **390px**; a **1280 e 1680px la
    larghezza è identica** alla ver116.
- 📉 **ISTAT: IL VALORE DI PARTENZA PASSA DA 2 A 1,011** (ver116, 06/11/2026). Christian: «istat
  dicembre 2025 risulta 1,011» → alla domanda se fosse una percentuale o il rapporto fra gli
  indici: «**è una percentuale**» → **Nu\*** per portarlo anche nel codice.
  - **`COSTO_COMUNE_DEF.istat` da 2 a 1,011.** Il tasso di rivalutazione del TFR diventa
    **1,50% + 75% × 1,011% = 2,25825%** (era 3,000%).
  - 🐞 **Trappola trovata e chiusa nella stessa versione**: `cMostra` formatta il valore di
    partenza con **`fmt2`**, quindi la casella avrebbe mostrato **«1,01»** mentre il conto usava
    **1,011** — una bugia a video, e peggio: cliccando e salvando si sarebbe scritto 1,01 nei
    dati. Ora il valore di partenza passa a `cMostra` **già scritto** con **`numTxt`**, che tiene
    i decimali veri quando ce ne sono più di due. `pctTxt` è diventato `numTxt(v) + "%"`: una
    sola formattazione per i due usi, **le altre 34 caselle non sono state toccate**.
  - **Misurato in esecuzione** (15 h/sett., gen→dic 2026, niente salvato nei valori comuni):
    | | rivalutazione | costo totale | €/h |
    |---|--:|--:|--:|
    | **col fondo 8.000 €** — ver115 | 240,00 € | 16.908,86 € | 19,57 |
    | **col fondo 8.000 €** — ver116 | **180,66 €** | **16.849,52 €** | **19,50** |
    | **senza fondo** (stima, Anni = 1) — ver115 | 23,00 € | 16.691,85 € | 19,32 |
    | **senza fondo** — ver116 | **17,31 €** | **16.686,17 €** | **19,31** |
    La nota a lato della voce scrive per intero: «1,50% + 75% dell'ISTAT **1,011%** = **2,25825%**».
  - ⚠️ **Vale solo se la casella non è mai stata salvata**: con un `costoComune.istat` già scritto
    (es. 2) **prevale quello** — verificato in esecuzione, resta 2,00% e 240,00 €. Va cambiato a
    mano nella casella e salvato con 💾.
  - ⚠️ **È il dato di dicembre 2025**, cioè quello che rivaluta il fondo al 31/12/2025: serve per
    i costi del **2026**. **Da riscrivere ogni gennaio** col dato di dicembre dell'anno prima.
  - **Provato in esecuzione** (`istat116.cjs`), **7 controlli su 7**: la casella mostra «1,011»
    per intero; col fondo 180,66 €; senza fondo 17,31 €; il tasso scritto è 2,25825%; con un
    valore già salvato prevale quello; e scrivendo 1,011 a mano sulla **ver115** si ottengono gli
    stessi numeri della ver116. **Zero errori di pagina.**
  - **Non regressione**: vm-A (21), vm-B (14), vm-C (13), vm-D (7), i 60 controlli delle aliquote,
    i 12 del fondo TFR, i 10 della casella «Anni» e il registro delle formule (9) — **tutti
    superati**.
- 🎚️ **«ANNI PER RIVALUTAZIONE TFR»: PARTE DA 1 E DICE A CHI SERVE** (ver115, 06/11/2026,
  Christian: «forse ANNI PER RIVALUTAZIONE TFR non va tra i valori comuni e forse va
  disabilitata?» → poi «va bene, procedi pure. Il valore comune però non sia 2, ma 1»).
  - **Il punto sollevato è giusto**: non è un'aliquota, è l'**anzianità**, cioè un dato della
    singola persona, e sta fra i valori comuni solo perché nasceva come manopola unica. Dalla
    ver114 serve **soltanto** a chi non ha scritto il «TFR accantonato al 31/12».
  - 🚫 **NON è stata spostata nella scheda della persona**: il valore salvato resterebbe orfano e
    si sposterebbe la *strada vecchia* proprio mentre quella nuova la rende inutile. Scartata,
    dopo averlo scritto a Christian.
  - 🚫 **NON è stata bloccata**: spegnerla davvero metterebbe a **zero, in silenzio**, la
    rivalutazione di chi il fondo non ce l'ha. Resta **scrivibile e giallina**, come la «% di ore
    supplementari» dalla ver75: cambia solo quello che **dice**.
  - **Cosa dice ora** (stesso meccanismo di `suppAttiva`): `senzaFondo` conta i dipendenti senza
    `costo.tfrFondo > 0`.
    - almeno uno → nota piccola grigia sotto la casella: «serve solo a chi non ha il fondo TFR
      scritto: **1 persona su 3**»;
    - nessuno → **etichetta grigia** (`#64748b`) e nota «**non in uso**: tutti hanno il fondo TFR
      scritto nella scheda».
  - 🔢 **`COSTO_COMUNE_DEF.anniTfr` da 2 a 1**, scelta di Christian. ⚠️ È solo il valore **di
    partenza**: se nei valori comuni c'è già un numero salvato, **quello resta** — va cambiato a
    mano nella casella e salvato con 💾.
  - **Misurato in esecuzione** (persona senza fondo, 15 h/sett., gen→dic 2026):
    | | casella «Anni» | rivalutazione | costo totale | €/h |
    |---|--:|--:|--:|--:|
    | ver114 | 2 | 45,99 € | 16.714,85 € | 19,35 |
    | **ver115** | **1** | **23,00 €** | **16.691,85 €** | **19,32** |
    ⚠️ Per **chi ha il fondo scritto non cambia niente** (verificato: 240,00 € · 16.908,86 € ·
    19,57 €/h, identici alla ver114).
  - **Provato in esecuzione** (`anni115.cjs`), **10 controlli su 10**: la casella parte da 1; la
    rivalutazione stimata si dimezza; la nota conta giusto (1 su 1 · 1 su 3); con **tutti** i
    fondi scritti l'etichetta diventa grigia e la nota dice «non in uso»; la casella resta
    scrivibile; col fondo la rivalutazione resta 240,00 €; ver114 e ver115 **identiche** su chi ha
    il fondo. **Zero errori di pagina.**
  - ✅ **ISTAT chiuso in ver116**: Christian ha confermato che **1,011 è una percentuale**.
- 💰 **LA RIVALUTAZIONE DEL TFR SI CALCOLA SUL FONDO VERO** (ver114, 06/11/2026). Christian ha
  chiesto «come si calcola la rivalutazione TFR? Noi l'abbiamo messa giusta?», poi «il più
  veritiero?» fra tre strade proposte, e ha dato **Nu\*** alla **numero 2**.
  - **La legge** (art. 2120 c.c.): si rivaluta il **FONDO TFR già accantonato al 31 dicembre
    dell'anno prima** — non la quota che matura adesso — al tasso **1,50% fisso + 75%
    dell'aumento ISTAT FOI** (dicembre su dicembre). Nell'anno in cui il rapporto finisce l'1,50%
    si conta a dodicesimi. L'**imposta sostitutiva del 17%** si toglie dal fondo del lavoratore,
    quindi **non** è un costo in più per l'azienda: giustamente l'app non la conta.
  - **Com'era (e resta, per chi non scrive il fondo)**: `J21 = quota TFR del periodo × «Anni per
    rivalutazione TFR» × (1,50% + 75% ISTAT)`. La **percentuale era giusta**, la **base no**: su
    una persona con 8.000 € di fondo la rivalutazione vera è ~240 €/anno, l'app ne metteva ~46.
    La casella «Anni» era in pratica una **manopola** da azzeccare a occhio.
  - **Ora**: nella scheda della persona, blocco *La retribuzione*, due caselle nuove —
    **«TFR accantonato al 31/12 €»** (`dp.costo.tfrFondo`) e **«TFR accantonato — anno»**
    (`dp.costo.tfrFondoAnno`). Se il fondo è scritto:
    `J21 = fondo × (1,50% + 75% × ISTAT) × mesi di rapporto ÷ 12`.
    ⚠️ **Se la casella è vuota non cambia assolutamente nulla**: resta la stima di prima
    (verificato su tre casi, numeri identici al centesimo).
  - 🧮 **`H6` = mesi in cui il RAPPORTO è in piedi**, non i mesi pagati (`o.mesiRapporto`, da
    `mesiInPeriodo(dp, pairs)` **senza** `senzaRapp`): il fondo si rivaluta **anche nei mesi
    tutti «AN»** del part-time verticale ciclico, perché il debito verso il lavoratore resta.
    Verificato: con luglio e agosto non pagati la rivalutazione resta su **12/12**, non 10/12.
    Se i mesi sono **scritti a mano**, anche questo conteggio segue quel numero.
  - 🚨 **Il fondo è un numero che invecchia, e l'app lo dice**: se manca l'anno, o se l'anno
    scritto non è quello **prima** del periodo guardato, compare un **avviso giallo** sotto le
    due caselle che nomina l'anno che servirebbe e dice se la rivalutazione risulta più bassa o
    più alta del vero. ⚠️ È **solo un avviso**: il conto si fa lo stesso col numero scritto.
  - **A lato della voce** la nota cambia di conseguenza: col fondo «fondo TFR al 31/12/2025
    8.000,00 € × (1,50% + 75% dell'ISTAT 2,00% = 3,00%) × 12,00/12 mesi di rapporto»; senza,
    «stima: quota TFR del periodo × 2 anni × (1,50% + 75% dell'ISTAT 2,00%)».
  - **Misurato in esecuzione** (15 h/sett., assunta 2018, gen→dic 2026, fondo 8.000 €):
    | | rivalutazione | costo totale | €/h |
    |---|--:|--:|--:|
    | casella vuota (come ver113) | 45,99 € | 16.714,85 € | 19,35 |
    | **fondo 8.000 €** | **240,00 €** | **16.908,86 €** | **19,57** |
    | lo stesso, periodo gen→giu | **120,00 €** (si dimezza) | — | — |
    ⚠️ **Per chi ha anzianità il costo orario sale**: non è un peggioramento, è che prima quel
    costo era **sottostimato**.
  - ⚠️ **Resta approssimato, ed è dichiarato**: per legge la quota che matura **quest'anno** si
    rivaluta solo dall'anno prossimo, e la rivalutazione si **capitalizza** anno su anno; qui si
    applica il tasso dell'anno in modo lineare. Sul singolo anno sono centesimi.
  - ⚠️ **L'ISTAT resta un numero che scrive Christian** («ISTAT anno prec. %», oggi 2,00%):
    l'app non lo legge da nessuna parte e non si aggiorna da sé. **Da controllare ogni anno.**
    Gli è stato chiesto due volte quale mettere e non ha ancora risposto.
  - 🚫 **Strade scartate**: la **1** (lasciare la manopola «Anni») e la **3** (dedurre
    l'anzianità dalla data di assunzione e stimare il fondo) — quest'ultima sembra automatica ma
    è una stima di una stima, e sbaglierebbe su passaggi di livello, part-time cambiati e
    anticipazioni già erogate. **Non riproporle.**
  - **Provato in esecuzione** (`tfr114.cjs`), **12 controlli su 12**: casella vuota → numeri
    identici alla ver113 su tre casi (normale · a pezzi · con mesi AN); fondo 8.000 € → 240,00 €
    con la nota giusta; avviso quando manca l'anno; avviso quando l'anno è sbagliato; nessun
    avviso con l'anno giusto; il costo orario sale; il **TFR maturato non cambia**; periodo
    dimezzato → rivalutazione dimezzata; mesi AN → 12/12; a pezzi la somma torna a 240,00 €.
    **Zero errori di pagina.**
  - **Non regressione**: rieseguiti vm-A (21), vm-B (14), vm-C (13), vm-D (7), i **60 controlli
    delle aliquote** della ver113, l'avviso giallo dei mesi (6), il registro delle formule e
    `R2` — **tutti superati**. Larghezza di pagina identica a 390, 1280 e 1680px.
    ⚠️ `par113.cjs` → `par114.cjs`: il controllo della rivalutazione ora riconosce **due**
    formule (col fondo e senza).
- 🧾 **OGNI VOCE DEL COSTO ORARIO DICE LA SUA ALIQUOTA** (ver113, 06/11/2026, richiesta di
  Christian: «nel riepilogo costo orario indica aliquote e parametri di riferimento che
  consentono il calcolo a lato di ogni voce: es inps 26,90 - fis 0,55, tredicesima 4 mesi, ore
  aggiuntive 56 ore etc»).
  - **Come si vede**: sotto il nome di ogni voce del dettaglio c'è una riga piccola grigia
    (**12,5px `#475569`**, il minimo consentito dal blocco leggibilità) con il parametro usato:
    «26,90% × 100,00% su imponibile II», «mensile fisso × 12/12 mesi di ratei», «244,36 h sul
    periodo × 12,6045 €/h (maggiorazione 27%)», «25,00 € × 12 cedolini»…
  - **Come è fatto**: oggetto **`par`** costruito in `CostoOrario` subito dopo `const r = d.res`,
    più `voce(lbl, val, forte, nota)` con un **quarto parametro facoltativo**. Senza `nota` la
    voce si disegna **esattamente come prima**. Helper nuovi: `pctTxt`, `nTxt`, `mesiTxt`, `dec4`.
  - ⚠️ **Nessun calcolo è stato toccato**: le scritte leggono `c` (aliquote comuni), `d` (dati
    della persona) e `r` (risultato), gli stessi numeri che `calcCosto` usa davvero. Verificato:
    gli importi della ver112 sono identici al centesimo (24.678,26 € · 38,08 €/h · 14.930,65 € ·
    23,04 €/h).
  - 🔢 **La paga oraria delle ore aggiuntive si scrive con QUATTRO decimali**, di proposito: con
    due (12,60 invece di 12,6045) il prodotto «ore × €/h» tornava **1,10 € più basso** della
    voce, e chi rifà il conto con la calcolatrice troverebbe un numero diverso. ⚠️ Anche le
    **percentuali** si scrivono per intero quando ne hanno più di due decimali: il FIS vale
    **0,53333%**, scrivere «0,53%» sarebbe un'aliquota diversa da quella usata.
  - ⚠️ **Resta qualche centesimo**, ed è scritto a video in fondo al dettaglio: i parametri sono
    arrotondati (il mensile fisso vero è 646,40916 €, scritto 646,41), quindi «646,41 × 12» dà
    7.756,92 contro i 7.756,91 della voce. **Gli importi sono quelli giusti**, è la scritta a
    essere arrotondata.
  - ⚠️ **Quando il periodo si taglia a PEZZI** (ver84) compare un **riquadro giallo** in fondo al
    dettaglio: le aliquote comuni valgono per tutti i pezzi, ma **livello, minimo, ore
    settimanali e addizionale** cambiano da pezzo a pezzo. Perciò: l'**addizionale** non mostra
    una percentuale ma «diversa in ogni pezzo: vedi «Come si divide il periodo»»; il mensile
    fisso si presenta come «**mensile fisso medio dei pezzi**»; e le voci che ne derivano possono
    scostarsi di poco (misurato: retribuzione **0,03 €**, festività non godute **0,92 €**).
  - **Due voci spiegano perché sono a zero**: previdenza complementare «1,50% su base TFR ×
    **quota a carico 0,00%**» e IRAP «3,90% × **quota a carico 0,00%**» — sono i valori comuni
    scelti da Christian il 06/11/2026 («non ho nessuno, cambieremo se necessario»). Allo stesso
    modo l'addizionale dice «non dovuta: contratto a tempo indeterminato» e l'assistenza
    sanitaria «non dovuta: contratto a tempo determinato».
  - 🚫 **L'export Excel del Costo orario NON è stato toccato** (Christian: «lascia pure»). Le
    aliquote si vedono solo a video.
  - 🚫 **DECISIONE DI CHRISTIAN (06/11/2026): la maggiorazione resta com'è.** Aveva fatto notare
    che «fino al 30 settembre 26 le ore aggiuntive erano pagate tra le ordinarie»; gli era stato
    proposto di togliere la maggiorazione per i mesi fino al 30/09/2026 tagliando il periodo in
    due. Ha risposto che prima **esisteva il criterio orario** (si pagavano in misura uguale le
    ore rese, più ferie e festività a parte) e di **«lasciar correre»**. Quindi l'app continua ad
    applicare **sempre** +27% (o 15% sul minimo a 38 h/sett.). **Non riproporlo.**
  - **Provato in esecuzione** (`par113.cjs`), **60 controlli su 60**, su tre casi
    (indeterminato · determinato con rimborso «secco» · determinato con promozione che si taglia
    in pezzi): per **ogni** voce l'importo è stato **ricalcolato dai numeri scritti nella nota**
    e confrontato con quello a video — retribuzione, 13ª, 14ª, festività, imponibile I, ore
    aggiuntive, imponibile II, TFR, 0,50%, rivalutazione, previdenza, INPS, FIS, INAIL, IRAP,
    assistenza, paghe, formazione, rimborso e la somma finale. **Zero errori di pagina.**
  - **Misurato**: larghezza di pagina **identica** alla ver112 a 390, 1280 e 1680px; il riquadro
    del dettaglio cresce in altezza (da 924 a 1.321px a 1280), perché sono 23 righe in più;
    **nessuna scritta sotto i 12,5px**.
  - **Non regressione**: rieseguiti i 21 controlli della parte A, i 14 della B, i 13 della C, i 7
    della D, i 6 dell'avviso giallo e tutto il registro delle formule — **tutti superati**.
    ⚠️ `vm-B.cjs` è stato **corretto**: leggeva l'importo come «la riga subito dopo il nome della
    voce», che ora è la riga del parametro; adesso cerca la prima riga che è un importo in euro.
- 🧊 **IL MESE TUTTO «AN» NON SI PAGA, MA IL RAPPORTO VA AVANTI** (ver112, 05/11/2026 — ⚠️ **dalla ver170 il mese non pagato si scrive `ASP 0h`** e la regola scatta anche con i codici non retribuiti: vedi la scheda 🧊 della ver170 —
  **regola definitiva, supera ver110 e ver111 dello stesso giorno**). La storia, da non rifare a
  rovescio:
  | | Christian | cosa faceva l'app |
  |---|---|---|
  | **ver109** | — | il mese tutto AN contava come un mese normale |
  | **ver110** | «se è tutto AN non c'è rapporto» | escluso da tutto |
  | **ver111** | «una dipendente, ma anche altri, ha magari AN su un mese ma il rapporto va avanti, mica si ferma» | solo segnalato, contato normalmente |
  | **ver112** | «il rapporto va avanti nel senso che riprenderanno a lavorare, in quanto indeterminate» + alla domanda se in quei mesi prendono lo stipendio: **«NO, non sono pagati»** | **non pagato**, ma il rapporto resta in piedi |
  È il **part-time verticale ciclico**: la persona è assunta a tempo indeterminato e riprenderà a
  lavorare, ma nei mesi fermi non esce la busta paga.
  - **Quando scatta**: `meseTuttoAN(state,dp,y,m)` è vero se **tutti** i giorni compilabili del
    mese (quindi **non** domeniche e festivi, che dalla ver77 non si compilano) portano il codice
    **`AN`**. ⚠️ Basta **una cella vuota, un'ora o un altro codice** e il mese torna a contare
    normalmente — provato: scrivendo 4 ore in un giorno di luglio i numeri tornano identici alla
    ver111 (12,00 mesi · 15.570,72 € · 19,56 €/h).
  - **Cosa NON si paga**: quel mese non dà **stipendio**, non matura **ratei** (ferie, 13ª, 14ª),
    non fa **cedolino** e le sue **festività non si contano**. `mesiInPeriodo`,
    `mesiRateiPeriodo`, `mesiCedolinoPeriodo` e `contaFestivita` ricevono di nuovo il parametro
    **facoltativo** `escludi` (`mesiSenzaRapporto` lo costruisce in `datiCosto`): **4 punti** in
    `datiCosto` più **4 nei blocchi**. Senza il parametro contano come prima.
  - ⚠️ **Il RAPPORTO invece resta intatto**: tipo di contratto, livello, ore settimanali,
    proroghe, addizionale TD e cessazione si leggono come prima — `indetAFine`, `oreSettPeriodo`,
    `livelloPeriodo` e `addizTDAuto` **non** ricevono `senzaRapp`. Le **date della scheda non si
    toccano**: servono solo se il rapporto davvero si interrompe.
  - **A video**, nella tabellina del contratto: riga **«Mesi non pagati»** — «Luglio 2026,
    Agosto 2026 — sono tutti «AN»: non sono pagati (nessuna busta paga), quindi sono fuori da
    stipendio, ratei, cedolini e festività. Il rapporto però resta in piedi: contratto, livello e
    ore settimanali non cambiano». (Dicitura nuova, scritta da Claude, non una dicitura storica.)
  - **Misurato in esecuzione** (15 h/sett., 72 h al mese nei 10 mesi lavorati, luglio e agosto
    tutti AN, periodo gen → dic):
    | | ver111 | **ver112** |
    |---|--:|--:|
    | mesi · ratei · cedolini | 12,00 · 12 · 12 | **10,00 · 10 · 10** |
    | retribuzione | 7.756,91 € | **6.464,09 €** |
    | 13ª · 14ª | 646,41 · 323,20 € | **538,67 · 269,34 €** |
    | paghe · assistenza sanitaria | 300,00 · 132,00 € | **250,00 · 110,00 €** |
    | formazione | 250,00 € | **250,00 €** (invariata: 250 per ogni anno iniziato) |
    | ore rese | 720,00 h | **720,00 h** |
    | costo totale | 14.291,98 € | **14.026,86 €** |
    | €/h | 19,85 | **19,48** |
  - ⚠️ **CONSEGUENZA DA SAPERE, ed è la cosa su cui Christian aveva chiesto un esempio** («se ci
    sono mesi con AN perché dovrebbero crescere le ore straordinarie?»). Con 10 mesi pagati
    invece di 12 scendono anche le **ore ordinarie lavorabili** (da 619,64 a 514,28 h), mentre le
    **ore rese restano 720**: la differenza che diventa **supplementare al +27%** passa da
    **100,36 h (1.265,02 €)** a **205,72 h (2.592,96 €)**. Il costo totale scende comunque
    (−265 €), perché lo stipendio scende di più (−1.293 €).
    È **aritmeticamente coerente**: 720 h in 10 mesi sono 72 h al mese contro ~51 lavorabili, e
    anche contando mese per mese il risultato sarebbe lo stesso. Il caso di prova è però estremo
    (72 h al mese su un contratto da 15 h/settimana): su ore realistiche la differenza è piccola.
    ⚠️ **Il conto mese per mese delle supplementari resta da fare** (vedi «🔜 DA FARE»): non
    risolve questo caso, ma toglie la compensazione fra mesi.
  - ⚠️ **Non tocca il Tabellone**: `AN` resta quello che era (0 ore, non è un'assenza, non
    consuma il Tetto annuo, il TOT teorico e il Tetto non si muovono — verificato). Cambia solo
    il **Costo orario**.
  - **Non regressione verificata in esecuzione**, ver111 contro ver112: con **nessun mese AN**
    i numeri sono **identici** (indeterminato 16.714,85 € · 19,35 €/h; determinato con
    promozione, periodo tagliato in 2 blocchi, 17.348,84 € · 20,08 €/h). Con i **blocchi** e due
    mesi AN la somma dei blocchi torna al periodo intero (102,86 + 102,86 = 205,72 h).
    Rieseguiti anche i 21 controlli della parte A, i 14 della parte B, i 13 della C, i 7 della D,
    i 6 dell'avviso giallo e tutto il registro delle formule: **tutti superati, zero errori di
    pagina**.
- 📈 **L'ADDIZIONALE SI FERMA ALLA FINE DEL RAPPORTO** (ver110, stessa richiesta: «ti do il via»).
  `addizTDAuto` e il conteggio delle proroghe usavano `fineperiodoYmd(pairs)`, cioè la **fine del
  periodo guardato**. Ora usano **`fineRapportoYmd(dp,pairs)`**, che si ferma alla **cessazione**
  se è prima. Anche i blocchi (`fineB`).
  - **Misurato** (contratto cessato il 30/06 con due proroghe registrate): la casella mostrava
    **2,40 %** guardando gen → dic e **1,90 %** guardando gen → giu; ora mostra **1,90 %** in
    tutti e due i casi. ⚠️ I **soldi non cambiano** in questo esempio (98,29 € e 8.504,10 € prima
    e dopo), perché il periodo si taglia in blocchi e ogni blocco usava già il suo addizionale:
    era la **percentuale a video** a mentire. Ma con il taglio in blocchi **disattivato** (valori
    scritti a mano) la differenza sarebbe diventata anche denaro.
- 🎌 **LE FESTIVITÀ SI CONTANO SOLO QUANDO IL CONTRATTO È IN PIEDI** (ver109, 05/11/2026,
  Christian: «non ti sembra che vada fatta una considerazione analoga a quella fatta per chi
  cessa prima della fine del mese o inizia durante il mese?»).
  - **Com'era**: `contaFestivita(pairs)` contava **tutte** le festività del periodo scelto. Una
    festività che cade quando la persona **non è assunta** entrava lo stesso nel conto, abbassava
    le ore ordinarie lavorabili e faceva crescere le ore aggiuntive (pagate al +27%).
  - **Ora**: `contaFestivita(pairs, dp)` salta i giorni in cui `inForceAt` è falso. Il secondo
    parametro è **facoltativo**: senza `dp` la funzione conta come prima. Lo passano i due punti
    che la usano (`datiCosto` e `blocchiPeriodo`). Anche il **4 novembre** (`FEST_NON_GOD_FISSE`)
    è soggetto alla stessa regola.
  - **È la stessa logica dei mesi parziali** (ver104): si conta solo ciò che cade dentro il
    rapporto di lavoro.
  - **Misurato in esecuzione**:
    | Caso | ver108 | **ver109** |
    |---|--:|--:|
    | contratto fino al **30/06**, periodo gen → dic | 8.777,08 € · 20,32 €/h | **8.471,81 € · 19,61 €/h** |
    | lo stesso, periodo gen → giu | 8.471,81 € · 19,61 €/h | **identico** |
    | assunta il **16/01**, periodo gen → dic | 12.491,55 € · 20,51 €/h | **12.407,42 € · 20,37 €/h** |
    | assunta il **20/01**, periodo gen → dic | 12.132,66 € · 20,22 €/h | **12.048,53 € · 20,08 €/h** |
    | in forza **tutto l'anno** | 13.080,54 € · 20,19 €/h | **identico** |
    ⚠️ **Il periodo scelto non cambia più il risultato** per i mesi fuori contratto: era il
    difetto segnalato poche ore prima.
  - ⚠️ **Per chi è in forza tutto il periodo non cambia nulla** (verificato).
  - **Non regressione**: rieseguiti i 21 controlli della parte A, i 14 della parte B, i 6
    dell'avviso giallo e il registro delle formule — **tutti superati, zero errori di pagina**.
- 🟡 **AVVISO QUANDO I MESI SONO SCRITTI A MANO** (ver108, 05/11/2026, chiesto da Christian —
  «avviso giallo ok» — dopo che la verifica aveva mostrato che un numero scritto a mano resta
  fermo mentre il periodo cambia).
  - **Dove**: nel Costo orario, **subito sotto la casella «Mesi di contratto»**, dentro la
    griglia (`gridColumn:"1 / -1"`, quindi occupa tutta la riga).
  - **Quando**: solo se la casella **è compilata** e il numero scritto **differisce** da quello
    calcolato sul periodo scelto (tolleranza 0,005). Se coincide, o se la casella è vuota,
    **non compare niente**.
  - **Cosa dice**: quale numero sta usando l'app, quale risulterebbe dal periodo (con il periodo
    scritto per esteso, es. «Gennaio 2026 → Dicembre 2026»), che **anche ferie, 13ª, 14ª e
    assistenza sanitaria** seguono il numero scritto (arrotondato) e che **i cedolini** sono
    l'arrotondamento per eccesso, e come tornare indietro: **svuotare la casella**.
  - **Dato nuovo**: `o.periodoLabel` in `datiCosto` (solo per scriverlo nell'avviso).
  - ⚠️ **Non cambia nessun calcolo**: il numero scritto a mano continua a prevalere, come prima.
    L'avviso serve solo a non farlo passare inosservato.
  - **Provato in esecuzione** (6 casi): senza niente scritto non compare; scrivendo 6 compare
    con lo sfondo `rgb(255,248,225)` e il bordo ambra; cambiando periodo **si aggiorna**
    (11,52 → 4,00); scrivendo il numero che coincide col calcolato **sparisce**; svuotando la
    casella **sparisce**. Rieseguiti anche i 21 controlli della parte A, i 14 della parte B e il
    registro delle formule: **tutti superati, zero errori di pagina**.
- 🐞 **«↺ RIMETTI I VALORI CALCOLATI» NON RIMETTEVA NIENTE** (ver107, 05/11/2026, difetto
  **preesistente dalla ver73**, trovato con la verifica meticolosa chiesta da Christian).
  - **Il difetto**: il pulsante faceva `setPar("settPeriodo","")` e poi `setPar("settLav","")`.
    Ogni chiamata parte dalla **stessa copia di `state`**, quindi la seconda **cancellava il
    lavoro della prima**: restava svuotato solo `settLav`, e la simulazione delle settimane non
    si spegneva più. È **la stessa trappola** già incontrata in ver99 con il permesso.
  - **La correzione**: **`onCostoPatchMulti(dipId, campi)`** scrive più campi in **una sola
    copia** dello stato; dentro `CostoOrario` c'è `setParMulti`. `onCostoPatch` e `setPar`
    **restano invariati** e li usano ancora tutte le altre caselle.
  - **Provato in esecuzione**: scrivendo 20 nelle «Settimane del periodo» il costo passa da
    **39,40 a 50,76 €/h**; premendo ↺ **prima** restava 50,76 con la casella ancora a 20, **ora**
    torna **39,40** e le due caselle si svuotano.
  - ⚠️ **Regola da ricordare**: in questa app **due scritture di fila nello stato non funzionano**.
    Se una cosa cambia due campi, serve un gestore che li scriva insieme.

- 🔎 **VERIFICA METICOLOSA DI TUTTA L'APP (Vm\*) — ver107, 05/11/2026.** Chiesta da Christian
  («Vm\* che tutto si aggiorni e funzioni»). **55 controlli in esecuzione** con Playwright,
  divisi in quattro script (`vm-A.cjs`, `vm-B.cjs`, `vm-C.cjs`, `vm-D.cjs`), **tutti superati**,
  **zero errori di pagina**:
  - **A (21)** — le cinque viste si aprono; scrivere ore aggiorna TOT, TOT teorico e Risultato
    del mese; il numerino erosivo si spegne e si riaccende; il permesso apre la finestra, la
    spunta «servizio chiuso» abbassa il TOT teorico e toglierla lo rialza; il Tetto annuo mostra
    i numeri; Note del mese (categoria + testo); Compila veloce riempie il mese; Blocca/Sblocca
    mese disabilita e riabilita 90 celle.
  - **B (14)** — Costo orario: si apre coi numeri; cambiare periodo cambia mesi/costo/€/h e
    **tornando indietro i numeri tornano identici**; cambio persona; le tre fonti delle ore
    (Riepiloghi · a mano → «non calcolabile» · teoriche); il riquadro «Come si divide il
    periodo»; le aliquote comuni (43 caselle); la simulazione delle settimane e il ↺; export
    Excel.
  - **C (13)** — Anagrafica: 52 campi; massimale **servizio per servizio** che somma mentre
    scrivi e si salva; proroga aggiunta; colore; 💾 segnala e salva davvero; Backup JSON;
    Riepiloghi (5 tabelle con numeri); Query personale senza «undefined».
  - **D (7)** — Report PDF A4 con il **finto jsPDF**: la finestra si apre e il codice gira
    **senza errori**; backup → import: i dati tornano come prima (57,00 → 48,00); cambio mese e
    ritorno.
  - **Registro delle formule rieseguito**: 9 formule, `R2` su 9 casi, somma delle voci su 7 casi,
    finestra del periodo 120,000 — **stessi numeri**.
  - ℹ️ **Due difetti PREESISTENTI misurati e NON corretti** (identici nella ver102 pubblicata, non
    causati da queste versioni): a **390px** la vista **Anagrafica** scorre di lato (**724px**,
    colpa della riga dei pulsanti «Genera documento: 📄 Contratto…») e il **Costo orario** arriva
    a **429px** (già noto dalla ver85). **Da decidere con Christian** se sistemarli.
  - ⚠️ **Non verificabile da qui**: il disegno vero del Report PDF e il collegamento a Firebase
    (le prove girano in modalità locale con PIN).
- 🧾 **IL CEDOLINO ESCE COMUNQUE** (ver106, 05/11/2026, Christian: «paghe è fisso, se fai 3
  giorni o 30 il cedolino esce lo stesso e il costo c'è. La formazione segue l'indicazione già
  data: va fatta comunque»).
  - **Terzo conteggio dei mesi**: **`mesiCedolinoPeriodo`** = i mesi con **almeno un giorno** di
    contratto. Dentro `calcCosto` è **`H4`**, e lo usa **solo** `J31` (*Paghe e dichiarazioni*).
    Se i mesi sono scritti a mano si arrotonda **per eccesso** (un mese iniziato è un cedolino).
  - **La formazione non è stata toccata**: resta `250 × max(1, ceil(mesi/12))`, cioè 250 € per
    ogni anno iniziato e **almeno uno** anche per un contratto di pochi giorni. Provato: 250,00 €
    in tutti i casi, compreso quello da 0,387 mesi.
  - **Misurato in esecuzione** (25 €/mese di paghe):
    | | mesi prop. | ratei | **cedolini** | paghe ver105 | **paghe ver106** |
    |---|--:|--:|--:|--:|--:|
    | tutto l'anno | 12,00 | 12 | 12 | 300,00 € | **300,00 €** |
    | dal **16/01** | 11,52 | 12 | **12** | 287,90 € | **300,00 €** |
    | dal **20/01** | 11,39 | 11 | **12** | 284,68 € | **300,00 €** |
    Costo totale: 12.479,45 → **12.491,55 €** (dal 16/01) e 12.117,33 → **12.132,66 €**
    (dal 20/01). Per chi c'è tutto l'anno **non cambia nulla**.
  - **A video** la riga del contratto dice ora: «in forza per **11,52 mesi** · ratei (ferie, 13ª,
    14ª) su **12 mesi** · **12 cedolini**».
  - **I tre conteggi ora ci sono tutti e si vedono**: giorni veri · ratei · cedolini.
- 🏥 **L'ASSISTENZA SANITARIA STA COI RATEI** (ver105, 05/11/2026, Christian: «assistenza
  sanitaria come ferie, permessi e ratei vari»). In ver104 era finita fra le voci
  **proporzionate ai giorni veri**; è stata rimessa sui **mesi che maturano i ratei** (almeno 15
  giorni), insieme a ferie, permessi, tredicesima e quattordicesima. Una riga sola: `J30` usa
  **`H3`** invece di `H2`.
  - **Misurato in esecuzione** (132 €/anno, indeterminati):
    | | mesi proporzionati | ratei | ver104 | **ver105** |
    |---|--:|--:|--:|--:|
    | tutto l'anno | 12,00 | 12 | 132,00 € | **132,00 €** |
    | dal **16/01** | 11,52 | **12** | 126,68 € | **132,00 €** |
    | dal **20/01** | 11,39 | **11** | 125,26 € | **121,00 €** |
    Costo totale: 12.474,12 → **12.479,45 €** (dal 16/01) e 12.121,59 → **12.117,33 €**
    (dal 20/01). Per chi c'è tutto l'anno **non cambia nulla**.
  - ⚠️ **Paghe e dichiarazioni** (`J31`) e gli **anni di formazione** (`J32`) restano sui **mesi
    proporzionati**: Christian ha nominato solo l'assistenza sanitaria.
- ⚖️ **DUE CONTEGGI DEI MESI: I GIORNI VERI E I RATEI** (ver104, 05/11/2026, Christian: «la
  retribuzione è tarata sui gg veri, tutto il resto è proporzionato, ma ferie, 13ma e 14ma
  maturano solo se ci sono almeno 15gg»). È la regola **definitiva**; supera la ver103.
  - **`mesiInPeriodo`** ora torna i **mesi PROPORZIONATI ai giorni veri**: per ogni mese,
    `giorni in forza ÷ giorni del mese` (`meseFrazione`). Esempio: assunta il 16/01 → gennaio
    vale 16/31 = 0,516 → **11,52 mesi** sull'anno.
  - **`mesiRateiPeriodo`** (nuova) torna i **mesi interi che maturano i ratei**: contati solo se
    il contratto copre **almeno 15 giorni** (`meseConta`, invariata dalla ver103).
  - **Chi usa quale**, dentro `calcCosto`:
    | | conteggio |
    |---|---|
    | retribuzione mensilizzata, malattia presunta, settimane del periodo, premi, ore aggiuntive, TFR, contributi (INPS, FIS, INAIL, IRAP, addizionale), rimborso km «al mese», anni di formazione | **H2 = mesi proporzionati ai giorni veri** |
    | **ferie e permessi** (dentro `O6calc`), **tredicesima** (`J6`), **quattordicesima** (`J8`), **assistenza sanitaria** (`J30`, da ver105) | **H3 = mesi con almeno 15 giorni** |
    | **paghe e dichiarazioni** (`J31`, da ver106) | **H4 = mesi con almeno un giorno** |
  - ⚠️ **`H3` non è più `Math.round(H2)`**: è un numero suo (`o.mesiRatei`). Se i mesi sono
    **scritti a mano**, i ratei seguono quel numero arrotondato, altrimenti i due si
    contraddirebbero.
  - **Anche `blocchiPeriodo`** passa a ogni blocco i **due** conteggi, così la somma dei pezzi
    torna al periodo intero.
  - **A video**: nella tabellina del contratto si legge «in forza per **11,52 mesi** · ratei
    (ferie, 13ª, 14ª) su **12 mesi**», e l'aiutino sotto *Mesi di contratto* dice
    «proposti: 11,52 (giorni veri) · ferie, 13ª e 14ª su 12».
  - **Misurato in esecuzione** (15 h/sett., gen→dic 2026, ore vere di ciascuno):
    | | ver102 (un giorno = mese pieno) | ver103 (tutto o niente) | **ver104** |
    |---|--:|--:|--:|
    | in forza **tutto l'anno** | 13.080,54 € · 20,19 €/h | identica | **identica** |
    | dal **16/01** (16 gg a gennaio) | 12.603,30 € · 20,70 €/h | 12.603,30 · 20,70 | **12.474,12 € · 20,48 €/h** |
    | dal **20/01** (12 gg a gennaio) | 12.603,30 € · 20,70 €/h | 12.161,39 · 20,27 | **12.121,59 € · 20,20 €/h** |
    Nel caso «dal 16/01» la **13ª e la 14ª restano piene** (646,41 e 323,20) perché gennaio ha
    16 giorni; nel caso «dal 20/01» scendono a 592,54 e 296,27 (11 mesi di ratei). La
    retribuzione invece scende in **tutti e due** i casi, perché segue i giorni veri.
  - **Caso limite**: assunta il 20/12 con periodo annuale → 0,387 mesi → retribuzione 250,16 €
    (nella ver103 era 0,00), **nessun NaN**.
  - ⚠️ **Per chi lavora mesi interi non cambia assolutamente nulla** (verificato).
  - **Non regressione**: registro delle formule del Tabellone **rieseguito sulla ver104**,
    stessi numeri.
- 📆 **IL MESE PARZIALE NON VALE PIÙ UN MESE INTERO** (ver103, 05/11/2026, Christian: «se uno
  cessa prima della fine del mese o inizia durante un mese, la retribuzione non è quella
  completa mensile»).
  - **Com'era**: `mesiInPeriodo` contava il mese se il contratto era in piedi **il primo oppure
    l'ultimo giorno**. Bastava **un giorno**: chi veniva assunto il 25 si portava dietro un mese
    pieno di stipendio, tredicesima, quattordicesima, TFR, contributi, malattia presunta e
    settimane lavorabili.
  - **Prima regola (ver103)**: il mese valeva 1 solo con almeno 15 giorni, altrimenti 0.
    ⚠️ **SUPERATA LO STESSO GIORNO dalla ver104** (vedi sotto), che divide le due cose: la
    retribuzione segue i **giorni veri**, il «almeno 15 giorni» resta **solo** per ferie, 13ª e
    14ª. La ver103 **non è mai arrivata su `main`**.
  - **Funzioni nuove**: `giorniInForzaMese(dp,y,m)` (conta i giorni con `inForceAt`) e
    **`meseConta(dp,y,m)`** (1 o 0). `mesiInPeriodo` le usa; **anche `blocchiPeriodo`** usa
    `meseConta`, altrimenti la somma dei blocchi non tornerebbe al periodo intero.
  - 🛡️ **Guardia nuova**: con **0 mesi contati** `E18` non divide più per zero
    (`(H2>0)? … : 0`). Provato: persona assunta il 20/12 con periodo annuale → retribuzione
    0,00 €, costo 376,60 € (solo le spese fisse), **nessun NaN**.
  - ⚠️ **Conseguenza da sapere**: le **ore** di quel mese continuano a contare (vengono dai
    Riepiloghi), ma la **retribuzione no**. Quindi un mese sotto i 15 giorni **abbassa** il €/h.
    È la conseguenza inevitabile della regola «tutto o niente» scelta; con i ventiseiesimi non
    succederebbe. **Christian lo sa: gliel'ho scritto.**
  - **Misurato in esecuzione** (3 persone identiche, 15 h/sett., gennaio→dicembre 2026, stesse
    ore nei Riepiloghi, cambia solo la data di assunzione):
    | | ver102 | **ver103** |
    |---|--:|--:|
    | assunta **01/01/2024** (tutti i mesi) | 13.080,54 € · 20,19 €/h | **identica** |
    | assunta **16/01/2026** (16 gg a gennaio) | 13.080,54 € · 20,19 €/h | **identica** (il mese conta) |
    | assunta **20/01/2026** (12 gg a gennaio) | 13.080,54 € · 20,19 €/h | **12.969,02 € · 20,01 €/h** |
    Cessazioni: **10/12** → il mese **non** conta (retribuzione 7.110,50 invece di 7.756,91);
    **20/12** → il mese conta, numeri invariati.
  - ⚠️ **I costi orari calcolati finora su persone assunte o cessate a metà mese erano
    sovrastimati.** Per chi lavora mesi interi **non cambia niente** (verificato).
  - **Non regressione**: registro delle formule del Tabellone **rieseguito sulla ver103**,
    stessi numeri.
- ⛔ **LE SCRITTE NON AMMESSE NON ENTRANO PIÙ** (ver102, 05/11/2026, Christian: «volevo dire
  *inibiamo*»). La ver101 le **segnalava**; la ver102 le **impedisce**. Il rosso della ver101
  **resta**, perché serve ancora per le scritte **già nei dati** di prima.
  - **Due tabelle nuove**, costruite da `CODICI` subito dopo `CODE_SET`: **`CODE_UP`** (la
    scritta in maiuscolo → il codice vero) e **`CODE_PREFIX`** (tutti i pezzi iniziali dei
    codici). ⚠️ `CODE_UP` serve per due motivi: chi scrive «ferie» intende FERIE, e il codice
    **`ASP 0h` ha la h minuscola**, quindi non basta fare `toUpperCase()`.
  - **`cellaScritturaAmmessa(t)`** — va bene **come pezzo** mentre si scrive: vuoto, un numero
    anche a metà (`^\d{0,2}([.,]\d{0,2})?$`) o **l'inizio di un codice**. ⚠️ Senza i prefissi
    non si potrebbe battere «FERIE», perché si passa per F, FE, FER, FERI.
  - **`cellaValoreFinale(t)`** — all'uscita dalla cella: torna il **codice vero** (con le
    maiuscole giuste), il **numero**, oppure **`null`** se non è ammesso.
  - **Cosa succede in `CellInput`**: mentre si scrive, un carattere non ammesso **non entra**
    (la casella trema, bordo rosso `.cell-in.rifiutata`) e compare l'avviso in basso; all'uscita
    «ferie» diventa **FERIE**, «asp 0h» diventa **ASP 0h**, e un pezzo rimasto a metà («FER»)
    viene **tolto** dicendolo (««FER» non è un codice né un numero: la cella è stata lasciata
    vuota»).
  - 🛡️ **Un dato vecchio NON viene cancellato** solo perché ci si entra e si esce: `iniz`
    (`useRef`) ricorda com'era la cella all'ingresso, e se non è stata toccata resta lì,
    segnalata in rosso dalla ver101. Serviva a non violare la regola «niente cancellazioni a
    secco» del §10.1.
  - **L'avviso arriva a video**: `onAvviso` passa da `App` (`showToast`) a `EmployeeCard` e da
    lì a `CellInput`. Un rifiuto silenzioso sarebbe stato peggio del difetto.
  - ⚠️ **Conseguenze volute**: non si possono più scrivere **più di due cifre** prima della
    virgola (999 rifiutato: in un giorno non si fanno 999 ore) né **numeri negativi**; incollare
    «MALATTIA» o una frase **non scrive nulla**; battendo «MALATTIA» ci si ferma a **MAL**, che
    è il codice giusto. **Compila veloce non passa da qui** e funziona come prima (provato).
  - **Provato in esecuzione**: CIAO → resta «CA» e all'uscita la cella si svuota con l'avviso ·
    FERIE → FERIE · ferie → **FERIE** · 6,5 → 6,50 · asp 0h → **ASP 0h** · FER → svuotata con
    l'avviso · MALATTIA battuto → **MAL** · incollati «MALATTIA», una frase lunga, «-3» e «999»
    → **non entrano** · «12,75» entra · il «MALATTIA» **già nei dati**, aperto e lasciato, resta
    e resta rosso. Zero errori di pagina.
  - **Non regressione**: registro delle formule **rieseguito sulla ver102**, stessi numeri.
- 🚨 **LE SCRITTE NON RICONOSCIUTE SI VEDONO** (ver101, 05/11/2026, Christian: «iniziamo nel
  tabellone testi che non siano i codici permessi», dopo che il controllo sulle formule aveva
  trovato il difetto).
  - **Il problema**: in una cella si poteva scrivere **qualunque cosa** («MALATTIA» per esteso
    invece di `MAL`, «pippo», un appunto). `CellInput` ha la tendina dei codici ma **non
    validava**: quel giorno valeva **0 ore** e **non contava come assenza** — non copriva il
    monte ore, non consumava il tetto — e **nessuno lo diceva**.
  - **Funzioni nuove** (sopra `eroOn`): **`isCellaIgnota(v)`** (vero se la cella non è vuota, non
    è un codice di `CODE_SET` e non è un numero) e **`celleIgnoteMese(rec,y,m)`** (l'elenco dei
    giorni).
  - **A video, due segnali**: la casella diventa **rossa piena con bordo spesso**
    (`.cell-in.ignota`) e il messaggio al passaggio del mouse spiega tutto; sopra la griglia
    compare una **fascia rossa** (`.ignote-box`) che elenca i giorni e ciò che c'è scritto
    («9 (MALATTIA) · 10 (pippo)») e ripete la conseguenza.
  - ⚠️ **La scrittura NON viene rifiutata**, di proposito: battendo «FERIE» si passa per «F»,
    «FE», «FER»… e rifiutare cancellerebbe quello che si sta scrivendo. Il rosso compare **solo
    quando si esce dalla cella** (`!foc`). Se Christian vuole il blocco vero si fa, ma va deciso.
  - ⚠️ **Nessun calcolo è stato toccato**: una scritta ignota continua a valere 0 ore come prima.
    È solo che adesso si vede. `--` e `AN` restano codici validi e non vengono segnalati.
  - **Provato in esecuzione**: con `FERIE`, `MAL`, `--`, `MALATTIA` e `pippo` nello stesso mese
    vengono segnalate **solo le ultime due**; il messaggio e la fascia dicono i giorni giusti;
    scrivendo «FER» a metà parola **non** diventa rossa; finendo di scrivere «FERIE» resta
    pulita; scrivendo «CIAO» diventa rossa e la fascia passa a 3. Zero errori di pagina.
  - **Non regressione**: l'intero registro dei controlli sulle formule è stato **rieseguito sulla
    ver101** e dà gli **stessi numeri** (9 formule, R2 su 9 casi, somma delle voci su 7 casi,
    finestra del periodo 120,000).
- 🧱 **IL MASSIMALE SI PUÒ SCRIVERE SERVIZIO PER SERVIZIO** (ver100, 05/11/2026, richiesta di
  Christian: «sarebbe bello che esso derivasse dalla somma di servizi da me inseriti
  singolarmente … più celle, una per servizio, con il loro massimale proprio, che danno poi un
  massimale complessivo». **Nu\* dato.**)
  - **Dati**: una voce di `tettiAnnui` può portare con sé `voci: [{nome, ore}]`. Il campo `ore`
    del massimale **resta quello di sempre, già sommato**, quindi `tettiList` e `tettoForPeriod`
    **non cambiano** e **nessun calcolo è stato toccato**. `patchTetti` ricalcola `ore` dalla
    somma delle voci ogni volta che salva.
  - **Funzioni nuove** (sopra `tettoStartYear`): `tettoVoci(t)`, `tettoVociSomma(voci)`,
    `tettoEntryForPeriod(dp,y,m)` (gemella di `tettoForPeriod`, ma torna la voce intera).
  - **A video**: nel modulo «+ Aggiungi massimale» c'è il riquadro «Oppure scrivilo servizio per
    servizio» con «+ Aggiungi servizio»; appena c'è una riga, la casella *Ore massime nell'anno*
    diventa **di sola lettura** e mostra la somma. Nell'elenco, sotto il massimale, si legge
    «CAG 200,00 h · CASA DI QUARTIERE 208,50 h»; lo stesso dettaglio compare nel riquadro
    **🎯 Tetto annuo** della vista del mese, sotto la barra («Come è diviso: …»).
  - ⚠️ **Il dettaglio vale solo per l'ASSEGNAZIONE.** Quante ore ha consumato ciascun servizio
    l'app **non lo sa**: nel Tabellone il giorno è **un numero solo** e non porta il servizio.
    Christian lo sa (gli è stato scritto prima di costruire) e il riquadro lo dice a video.
    Per il consumo per servizio servirebbe cambiare il modello dei dati (una riga per servizio
    per ogni giorno): **non fatto, da decidere**.
  - **Validazione**: una riga vale solo se ha **nome e ore > 0**; le righe del tutto vuote si
    buttano in silenzio, quelle a metà **fermano** il salvataggio con il messaggio «In ogni riga
    per servizio servono sia il nome sia le ore (maggiori di zero)».
  - **La strada vecchia resta**: senza righe, si scrive il totale e basta — provato.
  - **Provato in esecuzione**: 200 + 208,5 → totale **408,50** mostrato mentre si scrive e
    salvato; elenco con il dettaglio; nel mese «Massimo dell'anno: 408,500 h» e «Come è diviso:
    CAG 200,00 h · CASA DI QUARTIERE 208,50 h»; un massimale **vecchio** (solo numero, 300 h) si
    comporta **esattamente come prima**; la ✕ cancella il massimale giusto e **le voci degli
    altri restano**. Zero errori di pagina.
- 🧭 **COME SI DIVIDONO I MASSIMALI FRA LE DUE APP** (decisione di Christian, 05/11/2026):
  **Fogli ore** → massimali **solo per i collaboratori esterni** (per servizio, con *METTI UN
  TETTO*), perché loro non hanno ferie né altro di retribuito ed erosivo. **Dipendenti** →
  **massimale complessivo** per persona, scritto anche servizio per servizio (ver100). Quando si
  preme 📤 Pubblica i residui, **il dipendente vede solo il residuo complessivo**: va bene così.
- 🎄 **ANCHE IL PERMESSO PUÒ ESSERE NON EROSIVO** (ver99, 05/11/2026, Christian: «potrebbe essere
  di un giorno durante le vacanze natalizie in luogo del giorno di ferie, quindi è erosivo o non
  erosivo anche esso»).
  - **Il contrassegno è del GIORNO, non della scrittura**: si usa lo stesso `rec.ero[d]` delle
    assenze. Dice «quel giorno il servizio era aperto/chiuso» e vale per **tutto** ciò che sta su
    quel giorno. Se lo stesso giorno ha un'assenza **e** un permesso, il barrato vale per
    entrambi — ed è giusto così, perché il servizio o era aperto o non lo era.
  - **Dove si spegne**: nella finestra del permesso, spunta **«Quel giorno il servizio era
    chiuso»** (dicitura nuova, di Claude: non è una dicitura storica di Christian). La targhetta
    viola nel Tabellone diventa **barrata e grigia** (`.perm-lbl.no-ero`), come il numerino delle
    assenze.
  - **Funzione nuova `permOreEroseMese(rec)`** (sotto `isAbsCell`): ore di permesso retribuito
    delle **sole** giornate erosive. La usano `prodottoMese` (Tetto annuo) e il totale teorico
    del Tabellone. ⚠️ **`permOreMese` NON è stata toccata**: il Risultato del mese continua a
    contare **tutti** i permessi retribuiti, come lo straordinario conta tutte le assenze.
  - ⚠️ **Trappola evitata**: il permesso e il contrassegno si salvano con **una sola copia dello
    stato** (`onPermSaveEro`). Chiamare `onPermSave` e poi `onEro` **non funziona**: partono
    tutte e due dalla stessa copia di `state` e la seconda cancella il lavoro della prima.
  - **Provato in esecuzione** (stesso caso della ver98, 2 h di EXF il giorno 10):
    | | prima | spunta messa | spunta tolta |
    |---|--:|--:|--:|
    | TOT teorico | 114,020 | **112,020** | 114,020 |
    | Tetto annuo «Già usate» | 474,020 | **472,020** | 474,020 |
    | Risultato del mese | −11,233 | **−11,233** | −11,233 |
    Riaprendo la finestra il permesso è ancora lì (2 h, EXF) con la spunta accesa; la targhetta
    risulta barrata. Zero errori di pagina.
- ⏲️ **IL PERMESSO RETRIBUITO CONSUMA IL TETTO ANNUO** (ver98, 05/11/2026, decisione di
  Christian: «il permesso potrebbe essere anche per tutto il giorno, funzionando quindi come il
  giorno di ferie; e a mio avviso consuma certamente anche se è di un'ora»).
  - **`prodottoMese`** (l'unica funzione che alimenta il Tetto annuo) ora fa:
    `totOfRec + oreEroseMese + permOreMese(rec).pagate`. Il **totale teorico** del Tabellone
    (ver97) somma gli stessi tre pezzi: i due numeri devono restare uguali, è il loro senso.
  - ⚠️ **Contano solo i cinque tipi della tendina** (EXF, LUTTO, ELEZ, ESAMI, SIND). Quelli con
    il **tipo scritto a mano** no: non si sa se sono retribuiti — stessa regola del Risultato del
    mese (ver93). Provato: 1,5 h di «VISITA MEDICA» **non** entrano.
  - ⚠️ In ver98 il permesso **non** aveva il barrato erosiva/non erosiva; **dalla ver99 ce l'ha**
    (vedi sotto): Christian ha fatto notare che un permesso può essere preso **durante le
    vacanze** al posto di un giorno di ferie.
  - ⚠️ **`coverAbsHours` e `bancaMeseA` (lo straordinario) NON sono stati toccati**, e il
    **Risultato del mese non cambia**: provato, −11,233 h prima e dopo.
  - ⚠️ **I residui già pubblicati sono ora vecchi**: chi ha permessi registrati consuma di più.
    Va premuto di nuovo **📤 Pubblica i residui**.
  - **Due scritte aggiornate** perché sarebbero diventate false: la riga in fondo al Tabellone
    («TOT teorico (assenze erosive + permessi retribuiti)») e la riga esplicativa del riquadro
    🎯 Tetto annuo («Si consuma con le ore fatte (dal foglio), con ferie e malattia e con i
    permessi retribuiti»). Sono due scritte **nate ieri e oggi**, non diciture storiche di
    Christian.
  - ⚠️ **NON toccata la frase corrispondente in Fogli ore** («Comprende le ore fatte e le assenze
    retribuite dei giorni in cui il servizio era aperto»): è l'app degli esterni, e la frase non
    è falsa, solo incompleta. **Da decidere con Christian.**
  - **Misurato in esecuzione** (tetto 400 h, a.s. 2026/27; novembre: 102 h rese, 3 FERIE di cui
    una spenta, 2 h di EXF, 1,5 h di permesso scritto a mano):
    | | ver97 | **ver98** |
    |---|--:|--:|
    | TOT teorico del mese | 112,020 | **114,020** |
    | Tetto annuo «Già usate» | 472,020 | **474,020** |
    | Risultato del mese | −11,233 | **−11,233** |
    | TOT calcolato (ore rese) | 102,00 | **102,00** |
- 🧮 **IL TOTALE TEORICO NEL TABELLONE** (ver97, 05/11/2026, richiesta di Christian: «sotto il
  totale delle effettive mettimi anche il totale teorico comprendente le assenze retribuite
  erosive»). Numero nuovo **a video in due posti** (scelta di Christian: «in entrambi i posti»):
  - **nella cella TOT** della griglia, sotto il numero grande: «teor. 112,02» (classe `.tot-teor`);
  - **nella riga in fondo**, accanto a «TOT calcolato»: «TOT teorico (con assenze retribuite
    erosive): 112,020» (classe `.foot-teor`).
  - **Come si calcola**: `totTeor = R2(tot + oreEroseMese(rec,dp,y,m), 3)`, cioè ore effettive
    **più** le ore delle sole giornate di assenza **EROSIVE** (quelle non barrate col clic). È
    **esattamente** il numero che consuma il Tetto annuo (`prodottoMese`), così i due si leggono
    insieme. `oreErose` è in un `useMemo`, `totTeor` e il testo del suggerimento (`TEOR_TITLE`)
    stanno accanto a `tot` in `EmployeeCard`.
  - ⚠️ In ver97 i permessi orari **non** ci entravano; **dalla ver98 sì** (vedi sotto). Il
    Risultato del mese resta comunque **identico**: provato, le cinque pastiglie non si muovono
    di un millesimo.
  - ⚠️ **Nessun calcolo preesistente toccato**: si somma e si mostra. `totOfRec`, `oreEroseMese`,
    `prodottoMese`, `coverAbsHours` **invariati**.
  - **Misurato in esecuzione** (persona a 30 h/sett., novembre 2026: 17 giorni da 6 h = 102,00 h,
    3 giornate di FERIE di cui **una spenta** col clic): cella «102,00 | teor. 112,02», riga in
    fondo «112,020» = 102 + 2 × 5,010. Confronto ver96 → ver97: **riga della tabella identica**
    (54px), tabella da 2.183 a **2.191px** (dentro `.grid-wrap` che già scorre), **larghezza di
    pagina identica** (1500px), altezza 2.604 → 2.607px. Zero errori di pagina.
- 🟡 **IL PULSANTE «📤 Pubblica i residui» SI VEDE** (ver97, 05/11/2026, Christian: «non vedo bene
  il pulsante pubblica residui … mettimelo in sfondo giallo e scritta in blu elettrico»). Era
  `.btn-gray` (grigio #e5e7eb su #374151) in mezzo ad altri pulsanti grigi. Ora **`.btn-yellow`**:
  sfondo **#fde047**, scritta **#0033ff** (blu elettrico), più un filetto interno dello stesso blu.
  Contrasto **5,45:1**, sopra il minimo di 4,5. Misurato in esecuzione: `rgb(253,224,71)` /
  `rgb(0,51,255)`. **Dicitura invariata.**
  - 🚫 **NON è stato reso automatico**, pur avendolo lui ipotizzato («potrebbe anche sempre essere
    attivo senza doverlo schiacciare»): la pubblicazione scrive nella collection `residui` del
    progetto **condiviso con gli esterni**, ed è l'unica scrittura che questa app fa fuori dal
    proprio documento. Automatizzarla violerebbe il §10.1 («mai salvataggio automatico») e
    toglierebbe la **conferma nome per nome**. **In attesa di decisione di Christian.**
  - ⚠️ **Limite segnalato da Christian il 05/11/2026 e NON ancora risolto**: un dipendente può
    avere **alcuni servizi con un tetto e altri senza**, e il Tetto annuo **mescola i servizi**;
    quello che l'operatore vede in Fogli ore è quindi **un tetto complessivo**, non diviso per
    servizio, e per chi ha lavori fuori dal tetto può risultare **non veritiero**. Oggi il
    pulsante pubblica **tutti** quelli che hanno un tetto, senza poter scegliere chi. **Da
    decidere con Christian** prima di toccare qualcosa.
- 📅 **IL MESE SI VEDE SU OGNI PERSONA** (ver94, 05/11/2026, richiesta di Christian: «nel
  tabellone, a destra, scrivi bene grande come il nome dipendente il mese di riferimento
  cosicché io lo veda sempre»). Nella barra colorata di ogni scheda, **a destra subito prima dei
  pulsanti**, c'è ora «**Novembre 2026**» con la classe **`.mese-ref`**: stessa misura (19px),
  stesso peso (800), stessa spaziatura e stesso colore (`#08344a`) del nome della persona.
  - Serve perché scorrendo un Tabellone lungo la fascia blu in cima esce dallo schermo e non si
    sa più che mese si sta guardando.
  - ⚠️ Sta **dopo lo `.spacer`**, quindi galleggia a destra; su telefono la barra va a capo
    (`flex-wrap`) e il mese può finire sulla riga sotto: è il comportamento di sempre della barra,
    non un difetto.
  - **Provato in esecuzione** su tre schede a 1500px e a 390px: il mese c'è su tutte, misura e
    peso identici al nome, e a 1500px è sempre a destra del nome.

- ⏲️ **LE ORE DI PERMESSO CONTANO NEL RISULTATO DEL MESE** (ver93, 05/11/2026). Christian:
  «nel tabellone non mi conti tra le ore conteggiabili i permessi?». Era vero: fino alla ver92 un
  permesso orario **non muoveva nessun numero**, né il TOT né il Risultato del mese né i
  Riepiloghi né il Costo orario né il Tetto annuo. Era solo un'annotazione.
  - **Numero confermato da Christian** (come vuole la regola dello straordinario): persona a
    30 h/sett., base del mese **130,263 h**, 20 giorni da 6 h = **120,00 h** più **2 h di EXF** il
    giorno 10 → Risultato del mese **−8,263 h** (prima −10,263). Provato in esecuzione.
  - **Dove conta e dove no**: il permesso si comporta come un'**assenza retribuita**, solo a ore
    invece che a giornate. **Fuori dal TOT** (che resta le ore davvero rese, quelle che vanno in
    rendicontazione e nel Costo orario) e **dentro al Risultato del mese**.
    ⚠️ **NON toccati**: Riepiloghi, Costo orario, Tetto annuo e «Pubblica i residui» continuano a
    usare `totOfRec`, quindi i permessi lì non entrano. Christian ha confermato un numero solo per
    il Risultato del mese.
  - **`permOreMese(rec)`** (sopra `eroOn`) torna `{pagate, altre}`: `pagate` sono le ore dei tipi
    presenti nella tendina, `altre` quelle con un tipo **scritto a mano**. **Solo `pagate` entra
    nel conto**: di un «VISITA MEDICA» l'app non sa se è retribuito.
  - **La tendina ha ora solo i cinque tipi retribuiti per legge**, scelti da Christian:
    **EXF, LUTTO, ELEZ, ESAMI, SIND**. ⚠️ **Tolti FLEX, MATR e CONGP**: i permessi già registrati
    con quei tipi **non si perdono** — la finestrella li riapre in «Altro…» con il testo dentro
    (provato: un FLEX da 2 h si riapre con «FLEX» nella casella) — ma **non contano più** nel
    Risultato del mese, perché finiscono fra le «altre». Christian: «per il resto ci penseremo
    quando capirò cosa è retribuito e cosa no».
  - **A video**: nel riquadro una pastiglia nuova «**Permessi orari: 2,000 h**» e, se ce ne sono
    di tipo scritto a mano, «(+ 3,500 h di tipo scritto a mano, non contate)». Così non c'è
    niente di silenzioso. La pastiglia «Ferie/malattia/permessi» **non è stata toccata**.
  - **Provato in esecuzione** su cinque casi: solo EXF → −8,263 · nessun permesso → −10,263 ·
    solo tipo a mano → −10,263 (e 1,5 h segnalate come non contate) · misto → −8,263 ·
    FLEX → −10,263. Il **TOT resta 120,00** in tutti. Numeri del Costo orario **identici** a prima.
- 🖨️ **IL REPORT SI LEGGE SENZA OCCHIALI** (ver93, 05/11/2026, Christian: «i numeri sono molto
  piccoli nel report, a prova di aquila»).
  - **Misure**: le ore nelle celle da **7 a 9pt**, il corpo della tabella da **6 a 7,5pt**, il
    capo-tabella da **5,6 a 6,5pt**, la riga del totale da 7 a **9pt**. Margine basso della
    tabella da 40 (il valore di difetto di autotable) a **8mm**, per far stare le 33 righe in una
    pagina sola.
  - ⚠️ **Perché non più grandi**: A4 orizzontale è alto 210mm; tolti il bordo in alto (16) e
    quello in basso (8) restano **186mm** per 33 righe (31 giorni + totale + capo-tabella). A 9pt
    una riga è alta ~5,25mm → **173mm**, ci sta. A 10pt sarebbe 187mm e **la tabella si
    spezzerebbe su due pagine**. Se servono numeri ancora più grandi, l'unico modo è mandare le
    note in seconda pagina: da decidere con Christian.
  - 🐞 **Difetto preesistente CORRETTO**: i controlli di fine pagina in calce usavano **287**,
    cioè l'altezza del foglio **verticale**, mentre il Report è **orizzontale** (210mm). Tutto
    quello che finiva sotto i 210 veniva disegnato **fuori dalla pagina e spariva senza dirlo**.
    Ora c'è `PG_H = doc.internal.pageSize.getHeight()` e `FONDO = PG_H - 10`, usati nei **4**
    punti. Con i caratteri più grandi la tabella è più alta, quindi senza questa correzione le
    note sarebbero sparite.
  - **La cella col permesso** non porta più solo `***`: sotto il valore si legge
    **«+ aggiunta / come sotto ***»** in viola (dicitura scelta da Christian), su **due righe**
    perché la colonna è larga 16-22mm. La riga della tabella cresce con
    `styles.minCellHeight = 10.5`: senza, il disegno fatto a mano sarebbe finito sopra le righe
    vicine. ⚠️ Ogni permesso alza la sua riga di ~5mm: con **tre o più permessi nello stesso
    mese** la tabella potrebbe passare a due pagine.
  - ⚠️ **Non provato**: il disegno vero del PDF. jsPDF non è raggiungibile da qui, quindi le
    misure sopra sono **calcolate**, non viste. **Christian deve aprire un Report vero** e dire
    se sta in una pagina e se i numeri sono abbastanza grandi.

- 🟣 **IL PERMESSO ORARIO SI VEDE** (ver91, 05/11/2026, segnalazione di Christian: «la questione
  dei permessi è poco chiara»).
  - **Nel Tabellone**: fino a ver90 un permesso si vedeva **solo** come un pallino viola da 11px
    nell'angolo della cella (`.perm-flag`) e nel messaggio che compare passandoci sopra: di fatto
    invisibile. Ora **sotto la cella** compare una targhetta viola **`.perm-lbl`** con
    **«+2,00 h EXF»**. Si può cliccare, e apre la stessa finestra del pallino.
    ⚠️ La targhetta sta su **una riga sola** (`white-space:nowrap` + `text-overflow:ellipsis`,
    `max-width:66px`): un tipo lungo come «VISITA MEDICA» diventa «+1,50 h VI…», e il testo
    intero resta nel messaggio al passaggio del mouse. Senza questo la riga della tabella
    cresceva di tre volte e si allargava tutto il mese.
    Il **pallino viola resta dov'era**: non è stato tolto.
  - **Titolo del Tabellone**: la fascia blu in cima mostra ora **«📅 Tabellone Novembre 2026»**
    invece di «📅 Novembre 2026». ⚠️ Christian ha scritto «Tabellone ottobre 2026» in minuscolo:
    il mese resta con l'iniziale maiuscola come in tutto il resto dell'app (`MONTH_LABEL`).
  - **Nel Report (PDF A4)**: dove c'è un permesso la cella porta ora **tre asterischi grossi e
    viola** sotto il valore (prima era **un** asterisco piccolo attaccato al numero). Disegnati a
    mano in `didDrawCell` con il flag **`__perm3`**, come già si fa per il «,00» sbiadito: il
    valore in alto alla misura normale, i `***` sotto a **+3,5pt** in `#6d28d9`.
    ⚠️ Se una cella ha **sia** il permesso **sia** i minuti a zero, vince il disegno dei tre
    asterischi e il «,00» **non** viene sbiadito: sono due disegni a mano che non possono
    convivere nella stessa cella.
  - **In calce al Report**: `permMese` non è più un elenco di stringhe ma di oggetti
    `{nome, giorno, ore, tipo}`, e ogni riga dice
    **«NOME — giorno 10: Aggiungere 2,00 ore di permesso (EXF)»**, la frase scelta da Christian.
    L'intestazione del blocco dice ora «segnalati con ***» invece di «con *»: era diventata
    falsa.
  - ⚠️ **Le ore di permesso NON entrano nel TOT** e nessun calcolo è stato toccato: il permesso
    resta un dato a parte, come prima.
  - **Provato in esecuzione**: fascia «📅 Tabellone Novembre 2026»; tre targhette nel Tabellone
    (`+2,00 h EXF`, `+1,50 h VISITA MEDICA`, `+1,00 h ELEZ`) su una riga sola; nel Report tre
    celle con `***` e le tre righe in calce con «Aggiungere …». La tabella del mese resta larga
    **2.172px**, come prima. ⚠️ **Non provato**: il disegno vero del PDF (jsPDF non è
    raggiungibile da qui), quindi la posizione e la grandezza reali dei tre asterischi
    **vanno guardate su un Report vero**.

- 🎨 **IL COLORE DELLA PERSONA VALE OVUNQUE** (ver89, 04/11/2026, richiesta di Christian:
  «volevo le cornici dei box di ogni singolo utente più spesse, tra l'altro sarebbe bene che il
  colore scelto divenisse il colore ufficiale di quel dipendente ovunque»).
  - **Cornice della scheda del mese**: `.emp-card` da **3 a 8px** (misura scelta da Christian).
    Il colore era già `dp.colore`, era solo sottile.
  - **Il colore segue la persona** in tutte le viste, come **barretta a sinistra da 7px**:
    elenco delle persone in **Costo orario** e in **ANAGRAFICA**, le **cinque tabelle dei
    Riepiloghi** (cella `td.name`) e le **tre tabelle della Query personale** (*Totale su
    intervallo*, *Straordinario*, *Ferie da smaltire*). Nelle due schede, davanti al **nome in
    grande**, c'è un **quadratino** del colore.
  - Per la Query personale il colore è stato aggiunto alle righe (`col: dp.colore` in `rowsB`,
    `rowsS`, `rowsF`): è l'unica modifica al JavaScript, tutto il resto è stile.
  - ⚠️ **Perché una barretta e non lo sfondo pieno**: i dieci colori di `PALETTE` sono chiari
    (giallo `#FFC000`, rosa `#FFDDFF`, verde acqua `#9AD0C2`); come sfondo di riga renderebbero
    i numeri meno leggibili, come barretta si vedono benissimo. Non riempire le righe.
  - 🚫 **Export Excel e PDF: NO, deciso da Christian il 04/11/2026.** Gli era stato proposto di
    colorare la cella del nome nei fogli Excel e la colonna del nome nel PDF A4: ha risposto
    **no**. Il colore resta **solo a video**. **Idea scartata: non riproporla.**
  - **Provato in esecuzione**: cornice 8px del colore giusto; barretta da 7px con il colore
    esatto di ciascuno (`#00B0F0`, `#FFC000`, `#9AD0C2`) nelle 5 tabelle dei Riepiloghi e in
    tutte e 3 quelle della Query personale; numeri del Costo orario **identici** a prima su
    quattro casi. Zero errori di pagina.
  - 🐞 **Difetto preesistente, CORRETTO in ver90** (04/11/2026, su richiesta di Christian):
    nella vista *Query personale* la fascia in alto scriveva «📅 undefined 2026», perché `mese`
    è `null` fuori dalle viste mensili — lo stesso difetto corretto in ver62 per l'Anagrafica,
    qui rimasto. Ora la catena in `.monthstrip` ha anche `vista === "query"` e mostra
    «🔎 Query personale», **la stessa dicitura della linguetta**. Provate tutte e cinque le
    viste: Novembre 2026 · Riepiloghi · Anagrafica · Costo orario · Query personale.

- 🚦 **I COLORI DEL RISULTATO DEL MESE** (ver88, 04/11/2026, scelti da Christian: «risultato del
  mese verde se in pari, rosso se sopra e verde acqua se sotto»).
  | Esito | Colore |
  |---|---|
  | **sopra** la base (ore in più, straordinario) | **`#b91c1c`** rosso |
  | **sotto** la base (ore in meno) | **`#0d9488`** verde acqua |
  | **in pari** | **`#15803d`** verde |
  - Gli stessi tre colori valgono per il **badge del risultato** (`.cong-chip.strong`) e per il
    **cartellino accanto** (`.cong-status`): tenerli diversi avrebbe messo due colori per la
    stessa cosa nella stessa riga.
  - ⚠️ **Qui il rosso NON vuol dire «pericolo»**: altrove nelle app di Christian il rosso è
    riservato alle cancellazioni e agli allarmi (regola del 03/11/2026 scritta nel CLAUDE.md di
    Collaboratori), ma per lo straordinario l'ha chiesto lui esplicitamente. Non estendere questa
    eccezione ad altri punti.
  - Lo sfondo e il bordo del riquadro (`.cong.warn` arancione, `.cong.over` azzurro, `.cong.ok`
    verde chiaro) **non sono stati toccati**: cambia solo il badge.
  - **Provati in esecuzione tutti e tre gli stati** (+37,737 h rosso · −19,500 h verde acqua ·
    0,000 h verde), leggendo il colore calcolato dal browser.

- 🖨️ **PDF A4: le ore in ORE,MINUTI e il totale in centesimi** (ver87, 04/11/2026, richiesta di
  Christian: «il pdf a4 mi deve dare le ore come in precedenza, non con A o P, indicando 5,30 in
  caso di mezz'ora oppure 5,45 in caso di 5 ore e 45 minuti. il totale finale deve essere però in
  centesimi»).
  - **`pdfHM(v)`** non scrive più «5 h e 30 min» ma **«5,30»**. ⚠️ **Non è un numero decimale**:
    è *ora,minuti*. `5,45` vale 5 h 45 min, cioè 5,75 in centesimi. Provato: 5,5→5,30 ·
    5,75→5,45 · 4,25→4,15 · 7,1666→7,10 · 0,5→0,30 · −2,5→−2,30.
  - **Via la «P» dei mensilizzati**: la riga `dp.mensilizzato && isNumeric(sv) → "P"` è stata
    **tolta**, quindi anche per loro nel PDF si leggono le ore. ⚠️ Era il comportamento in stile
    LUL («P = presenza»): l'ha cambiato Christian, non è un'iniziativa. La **«R»** del riposo e i
    codici di assenza restano come prima.
  - **Il totale resta in centesimi**: la riga *TOT ORE RESE* usa **`fmt2`**, non `pdfHM`
    (provato: 28,00 e 12,75 — cioè 12,75 in centesimi, non 12,45).
  - Il trucco che **sbiadisce i minuti a zero** vale ora per `",00"` invece di `"00 min"`, e
    **non si applica più alla riga del totale** (`ri !== nd`), che è un numero decimale vero.
  - La **legenda** in fondo al PDF non nominava più la «P» e spiegava il formato ora,minuti.
    🚫 **In ver95 (05/11/2026) la riga di legenda è stata TOLTA del tutto**, su richiesta di
    Christian («sopprimi la legenda nel pdf»). Restano il titolo, il blocco RECUPERO / ORE NUOVE,
    le NOTE DEL MESE, i permessi orari e l'avviso sugli orfani. **Non rimetterla.**
    ⚠️ I tre `setFontSize`/`setTextColor`/`setFont` che la precedevano **sono rimasti**: li usano
    i blocchi che seguono, che non li reimpostano tutti.
  - **Provato in esecuzione** con un finto jsPDF che esegue davvero `didParseCell`/`didDrawCell`:
    un dipendente mensilizzato e uno no, con ore, FERIE e MAL. ⚠️ **Non provato**: il disegno
    vero del PDF (jsPDF e autotable non sono raggiungibili da qui), quindi impaginazione,
    colori e larghezze delle colonne restano da guardare sul PDF vero.

- 👁️ **SI VEDE MEGLIO QUELLO CHE CONTA** (ver86, 04/11/2026, due richieste di Christian:
  «ingrossiamo le cornici nelle schede in cui inserisco le ore, perché la vista mi si confonde»
  e «il risultato del mese evidenzialo bene»). Blocco CSS in fondo al `<style>` + una modifica
  alla riga del confronto con Fogli ore. **Nessuna dicitura cambiata, nessun calcolo toccato.**
  - **Griglia del mese**: `table.cal td` da `1px #e2e8f0` (quasi invisibile) a **2px `#94a3b8`**;
    `.cell-in` da 2 a **3px**; `.cell-in.blocked` resta tratteggiata ma a 2px. Scelta **B** fra le
    tre provate. ⚠️ La tabella passa da **2.140 a 2.172px** (+32), ma sta dentro `.grid-wrap` che
    ha già `overflow-x:auto`: **la larghezza della pagina non cambia** (misurato a 390 e 1500px).
    **Scartata** (per ora) la riga più spessa dopo ogni domenica: richiederebbe una classe nuova
    nel codice che disegna la riga, e Christian ha scelto solo «b».
  - **Risultato del mese**: `.cong-chip.strong` da pastiglia bianca a **badge pieno** (numero a
    26px bianco), con lo stesso colore del cartellino accanto — `#c2410c` ore in più, `#8A7080`
    ore in meno, `#059669` in pari. Il testo è ≥19px in neretto, quindi il contrasto basta anche
    sul viola (che da solo sarebbe 4,46 contro i 4,5 richiesti per il testo piccolo).
  - **TOT calcolato**: `.foot-line .foot-tot` da 12px a **16px**, il numero a **22px**.
- 📋 **LA RIGA DEL CONFRONTO CON FOGLI ORE DICE ANCHE LE ASSENZE** (ver86, richiesta di Christian:
  «oltre alle ore tratte dai fogli ore indicami anche se hanno segnato ferie, malattie ed altre
  assenze in gg»).
  - `foAggregaMese` restituisce ora anche **`assConta`**: quante giornate per ogni codice di
    assenza di Fogli ore. ⚠️ L'assenza in Fogli ore è scritta su **tutti i servizi** dello stesso
    giorno: `ass[giorno]` la tiene già una volta sola, quindi il conteggio **non si moltiplica**
    (provato con due documenti `timesheets` dello stesso mese).
  - `foConfronta` **non torna più `null`** quando tutto combacia: torna un esito con
    **`soloInfo:true`**. Così la riga esce **sempre** (scelta di Christian del 04/11/2026),
    altrimenti le assenze non si vedrebbero mai. Quando non c'è niente da segnalare il riquadro
    è **grigio sobrio** (`#f1f5f9`), quando c'è una differenza resta **arancione** come prima.
  - La riga mostra ora, in quest'ordine: nome · **ore sul foglio ore** · **assenze segnate**
    («FERIE 3 gg · MALATTIA 2 gg», oppure «nessuna») · il totale discordante e i giorni
    discordanti **solo se ci sono**. La frase finale («è solo un avviso informativo e
    ignorabile») è rimasta identica.
  - ⚠️ La riga compare **solo per chi ha un account in Fogli ore** con lo stesso "COGNOME NOME":
    `foDiff` resta `null` per gli altri. `users` e `timesheets` restano in **sola lettura**.
  - **Provato in esecuzione** con due documenti `timesheets` e i formati orari storici
    (`900`, `9`, `14.30`, `16h30`): ore 19,00 e assenze FERIE 2 gg · MALATTIA 2 gg ·
    ALTRO AUTORIZ. 1 gg, corrette. Provata a video sia la riga grigia (tutto combacia) sia
    quella arancione (totale diverso). Zero errori di pagina.

- ⏱️ **SI VEDE QUANTE ORE SONO LE «ORE AGGIUNTIVE»** (ver85, 04/11/2026, richiesta di Christian:
  «vorrei vedere in costo orario quante ore metti nelle aggiuntive»). Il numero c'era già nei
  conti (`E18`, ore aggiuntive **al mese**) e una riga lo mostrava, ma **senza unità di misura e
  senza il totale**: si vedeva solo l'importo in euro (`J18`). **Nessun calcolo è stato toccato**,
  si fa vedere un numero che esisteva già.
  - Nella tabellina in fondo al dettaglio: la riga *Ore aggiuntive al mese* ora porta la **h**, e
    sotto c'è la riga nuova **«Ore aggiuntive sul periodo»** = `E18 × mesi`.
  - Sotto la tabellina una **nota** che dice da dove vengono: con le ore *dai Riepiloghi* o *a
    mano* «dal dato vero: ore dichiarate meno le ore ordinarie lavorabili» (e, **solo se è
    impostata**, «più le ore perse sotto soglia»), con le ore *Teoriche* «stimate: ore del mese
    teoriche × la %». In coda la **maggiorazione** applicata: 15% sul minimo a 38 h/sett.,
    altrimenti 27%.
  - Nella tabella «Come si divide il periodo» una **colonna nuova «Aggiunt.»** con le ore
    aggiuntive di ciascun blocco (campo `agg` in `o.blocchi` = `E18 del blocco × mesi del
    blocco`). La somma delle colonne torna al totale del periodo (156,32 h su 4 blocchi, provato).
  - ⚠️ **Una conseguenza necessaria**: la colonna in più allargava la tabella, quindi alla cella
    del periodo è stato tolto il `whiteSpace:"nowrap"` (va a capo quando non ci sta). Misurato: a
    **1280px la pagina non scorre più di lato** (ver84: 1282px, ver85: 1280), a 390px la larghezza
    scende da 490 a **429px**. L'altezza cresce (1.508→1.569px a 1680, 3.704→3.909 a 390): è il
    prezzo della riga e della nota in più.
  - **Non regressione provata in esecuzione** su quattro casi (indeterminato; determinato senza
    proroghe; ore a mano; promozione + due proroghe che si taglia in 4 blocchi): ore, costo
    totale, €/h ed `E18` **identici al centesimo** fra ver84 e ver85; l'unica differenza è il
    campo `agg`. Zero errori di pagina.
- 🏷️ **«Valori comuni» si chiama «Aliquote e costi fissi validi per tutti»** (ver80, dicitura
  **scelta da Christian** il 04/11/2026, dopo che aveva chiesto di renderla comprensibile).
  Cambiata nel **pulsante** (chiuso: «⚙ Aliquote e costi fissi validi per tutti»; aperto:
  «▲ Chiudi»), nel **titolo del riquadro** e nella **frase d'aiuto** in cima alla scheda, così
  combaciano. Dentro ci sono 25 numeri: aliquote (INPS, INAIL, FIS, IRAP, previdenza),
  parametri del TFR, assenze presunte, spese fisse per persona, tabella CCNL. Quello che si
  scrive nella scheda della singola persona **prevale** su quello comune.
- 📤 **PUBBLICA I RESIDUI AI DIPENDENTI** (ver78, 03/11/2026). Pulsante nella barra della vista
  del mese. Calcola, per ogni dipendente con un **tetto annuo** in vigore nel periodo che
  contiene il mese guardato, `tetto / usate / restano`, abbina il nome all'operatore di Fogli ore
  (stesso "COGNOME NOME", via `foLeggiUtenti`) e scrive **un documento per persona** nella
  collection **`residui`** del progetto condiviso: doc-id = uid dell'operatore, dentro **solo
  numeri**.
  - ⚠️ **È l'unica scrittura che questa app fa fuori dal proprio documento.** `users` e
    `timesheets` restano in **sola lettura**, come sempre.
  - **Mai automatica**: pulsante + **conferma** che elenca nome per nome quanto verrà pubblicato,
    e che segnala a parte chi **non ha un account** in Fogli ore con lo stesso nome.
  - **L'esito non mente**: alla fine dice quanti sono riusciti e **chi no, con il motivo**; se
    l'errore parla di permessi, avvisa che **le regole di sicurezza nuove non sono ancora
    pubblicate** in console.
  - ✅ **Le regole SONO state pubblicate** (verificato il 07/11/2026: Christian ha incollato il
    testo in vigore nella console e risulta identico a
    `regole-firestore/regole-residui-03nov26.rules`, rieseguito l'emulatore ufficiale su quel
    testo: **51/51**). Da qui in avanti il pulsante può scrivere davvero. ⚠️ **Va premuto**: i
    residui pubblicati prima della ver98 sono vecchi, perché ora il tetto lo consumano anche i
    permessi retribuiti.
- 🔴 **I FESTIVI NON SI COMPILANO** (ver77, richiesta di Christian, opzione **A** = blocco totale).
  Sui giorni rossi (festività e domeniche) non si scrive più **niente**, né ore né codici:
  `nonScriv = blocked || rosso` disattiva la casella e il pulsante del permesso orario.
  ⚠️ **Conseguenze accettate da Christian**, dopo averle avute scritte: non si può più registrare
  chi lavora davvero a Natale o di domenica, e **le ore già scritte sui festivi negli anni
  passati restano visibili ma non più correggibili**.
  ⚠️ **Dalla ver155** un valore rimasto su un giorno rosso si può almeno **TOGLIERE**, ma solo
  se è un **`FESTNG`**: vedi la scheda 🗑️. La scrittura resta impossibile. Il colore rosso e il messaggio «Giorno
  festivo/domenica — non si compila» restano, `blocked` continua a significare «fuori dal periodo
  di rapporto / mese bloccato» (colore e messaggio diversi).
  In **Compila veloce** la spunta *«Salta i giorni festivi e le domeniche»* è ora **forzata e
  disattivata**: senza, il riempimento avrebbe scritto in celle non più correggibili. La dicitura
  non è stata toccata. `onFestConfirm` (la conferma «vuoi davvero inserire ore in un festivo?»)
  resta nel file ma **non può più scattare**.
- 🎨 **COLORI: il rosa non esiste più** (da ver72, 03/11/2026, richiesta di Christian: «in luogo
  del rosa usa 5a9ce2 e gradazioni successive»). Il vecchio `#DE4C8A` era in **43 punti**: tutti
  sostituiti con una scala ricavata dal blu dato da Christian.
  | Ruolo | Colore |
  |---|---|
  | sfondi con **scritte bianche** sopra (testata, linguette attive, `table.rep th`, pulsanti selezionati) | **`#2f6fae`** |
  | **testo** blu su bianco (nomi, titoli, totali) | **`#1f4e82`** |
  | **bordi e accenti** (cornice della scheda, barretta dei blocchi) | **`#5a9ce2`** |
  | velature chiare (ex `#fdf0f6`, `#f7c6dd`, `#f3bcd6`) | **`#eef5fc`**, **`#b9d5f1`** |
  ⚠️ **Non mettere `#5a9ce2` sotto a scritte bianche**: il contrasto è 2,7 e non si legge. Con
  `#2f6fae` è 4,4 (va per testo grande e grassetto), con `#1f4e82` è 6,9. Le altre tre app NON
  sono state toccate: il rosa era solo qui.
- **Costo orario, disposizione (ver72)**: la scheda è divisa in **tre blocchi con un titolo** —
  *Il contratto* (con una tabellina dei dati del rapporto), *La retribuzione*, *Le ore da
  dichiarare* — e il risultato è **una frazione sola** (costo sopra, ore sotto, €/ora in grande)
  invece di due cartelli gemelli. Importi con **cifre tabulari** allineati a destra; gli
  imponibili separati da una riga. Tolte le scritte TUTTE MAIUSCOLE e le catene di «·».
- 🔢 **ARROTONDAMENTO: usare SEMPRE `R2`, mai `Math.round(x*100)/100`** (da ver74, 03/11/2026).
  Stesso difetto trovato da Christian in USOINT: il computer non tiene i decimali in modo esatto,
  `67,5 × 22,99` vale `1551,8249999999998` e il vecchio modo lo buttava **giù** a 1551,82 invece
  di 1551,83. Succede quando il terzo decimale è esattamente 5. **`R2(v,dec)`** (sopra `fmt2`)
  ripulisce con `toPrecision(12)`; messa in **32 punti** (tutti i `Math.round(...*100)/100` e
  `...*1000)/1000`, questi ultimi come `R2(x,3)`) e dentro **`fmt2`** e **`fmt3`**, che
  formattavano il numero sporco. ⚠️ Sui **negativi** l'arrotondamento è ora **simmetrico**
  (−1551,825 → −1551,83), cioè commerciale. I 5 casi del foglio di Christian sul costo orario
  **tornano ancora al centesimo** dopo la correzione.
- **Funzione presente**: confronto non vincolante con l'app "Fogli ore" (SOLA LETTURA delle
  collection `users` e `timesheets` dello stesso progetto Firebase). Non scrivere MAI lì.
  ⚠️ **Dalla ver158 questo divieto è stato RICONFERMATO da Christian** («resta solo in
  Dipendenti»): l'aggancio all'account sta in `dp.foUid`, nei dati di QUESTA app, e in Fogli ore
  non si scrive niente. **Verificato in esecuzione: zero scritture.**
- **Leggibilità (ver66, 31/10/2026)**: blocco in fondo al `<style>`. Le scritte sotto i 12px
  scritte nell'attributo `style` salgono a 12,5px, i grigi chiari (#94a3b8, #cbd5e1, #9ca3af)
  diventano `#475569`, i pulsanti `.btn` sono alti almeno 40px e la casella in cui scrivi ha un
  bordo blu ben visibile. Solo aspetto.
- 🔴 **DATI PERSONALI: mai dentro `index.html`** (regola imposta il 01/11/2026 dopo un caso
  reale). Il file è pubblicato su GitHub Pages e il repository è **pubblico**: chiunque lo apre e
  lo legge; l'accesso con password protegge l'app, non il file. Fino alla ver66 contenevano dati
  veri: `DIP_INIZIALI` (10 dipendenti con inquadramento e date), `INITIAL_DATI` (~21.500 caratteri
  di ore di gennaio 2026), **`ANAGRAFICA9`** (anagrafiche complete con **codice fiscale**, luogo e
  data di nascita, **email personale**, **indirizzo di residenza**), `NOTE_RECOVERY` (note vere,
  con riferimenti a **malattie** e rimborsi) e una migrazione che nominava due dipendenti per la
  mensilizzazione. **Tutto svuotato in ver67**, lasciando i contenitori vuoti con il motivo
  scritto accanto. I dati veri stanno su Firebase e l'app li carica all'accesso: **non
  reintrodurre mai elenchi, anagrafiche, note o ore di persone reali in questo file**, nemmeno
  "solo come esempio".
- 🔴 **STORIA AZZERATA il 02/11/2026**: rimuovere i dati dal file non bastava, perché restavano
  leggibili nei commit vecchi. Christian ha **cancellato il repository** (dopo aver scaricato il
  contenuto) e lo si è **ricreato con un unico commit**, la ver68. Quindi: `main` ha **un solo
  commit**, non c'è passato e **non esiste più** il ramo `stabile-30ott26`. Il punto di ripristino
  è il ramo **`ripristino-ver67`** (un commit, la ver67: tutto come adesso ma senza la scelta dei
  giorni in "Compila veloce"). Da ricordare: cancellare il repository **spegne l'app** pubblicata
  su Pages e butta i rami non ancora scaricati; la prossima volta si ricrea la storia senza
  cancellare il repository.
- **Verifica prima del commit**: compilare l'intero blocco `<script type="text/babel">` con
  Babel preset-react e fare `node --check` sull'output.
- **Non toccare senza richiesta esplicita**: Banca ore, tetto annuo, `monteFissoMese`,
  `quotaGiorno`, `coverAbsHours`, gli export Excel/PDF, la generazione dei contratti.
  ⚠️ `coverAbsHours` è stata toccata **una volta sola**, nella **ver151**, su istruzione
  esplicita di Christian dell'11/11/2026, e ora **delega** ad `assMese`: chi deve sapere quali
  giorni coprono le ore dovute passa da **`copreOre`**, non da un elenco scritto a mano.

## Chi non lavora alcuni mesi dell'anno (misurato il 05/11/2026 sulla ver108)

Domanda di Christian su un caso vero («non lavora luglio e agosto. Come calcoli il suo costo?»).
Dipende **da cosa c'è scritto nella scheda**, e i numeri sono questi (15 h/sett., 72 h al mese
nei mesi lavorati, livello D1):

| Situazione | Periodo scelto | Mesi contati | Ore | Costo | €/h |
|---|---|--:|--:|--:|--:|
| contratto **in piedi tutto l'anno**, niente ore a luglio e agosto | gen → dic | **12,00** | 720,00 | 14.291,98 € | **19,85** |
| la stessa persona | gen → giu | 6,00 | 432,00 | 8.471,81 € | 19,61 |
| contratto **che finisce il 30/06** | gen → dic | **6,00** (l'app esclude da sé i mesi scoperti) | 432,00 | 8.777,08 € | **20,32** |
| la stessa | gen → giu | 6,00 | 432,00 | 8.471,81 € | 19,61 |

- Se il contratto **resta in piedi** e la persona è **pagata** anche a luglio e agosto, l'app
  conta **12 mesi di stipendio** e le **ore dei 10 mesi**: è giusto così, quei due mesi si pagano
  davvero.
- ⚠️ **Dalla ver112**, se quei mesi sono scritti **tutti «AN»**, l'app li considera **mesi non
  pagati** (nessuna busta paga) e li toglie da stipendio, ratei, cedolini e festività, lasciando
  **intatto il rapporto**: con luglio e agosto tutti AN la prima riga della tabella diventa
  **10,00 mesi · 14.026,86 € · 19,48 €/h**. Per farli tornare a contare basta scrivere un'ora o
  un altro codice in un giorno di quei mesi.
- Se invece il rapporto **si interrompe**, va scritto nelle **date della scheda** (cessazione, e
  riassunzione quando riparte): l'app esclude da sé i mesi non coperti, anche se il periodo
  scelto è più largo.
- ✅ **LIMITE TROVATO E CORRETTO LO STESSO GIORNO (ver109)**: le festività si contavano sul
  **periodo scelto** invece che sui giorni in cui il contratto è in piedi, e un periodo più largo
  del contratto gonfiava il costo. **Ora la terza riga della tabella dà 8.471,81 € e 19,61 €/h**,
  cioè lo stesso numero del periodo gen → giu: **quale periodo chiedi non cambia più il
  risultato** per i mesi fuori contratto.

## ✅ FATTO nella ver117 (06/11/2026) — era il «DA FARE» del 05/11 sera

Due richieste precise, affrontate **insieme** perché toccano lo stesso punto. **Chiuse entrambe**
nella ver117: vedi la scheda 🧮 più sopra.
✅ **Già chiuso nella stessa serata**: la terza questione di quel messaggio — i mesi tutti «AN» —
è stata risolta con la **ver112** (non sono pagati, ma il rapporto va avanti). Le due qui sotto
restano.
✅ **Pubblicato su `main` il 06/11/2026** («main» di Christian, **due volte** nella stessa
giornata): `main` porta ora la **ver116**, con tutte le ver103 → ver116 arrivate con due
avanzamenti del ramo `claude/integrated-app-feasibility-8d1wg0`. ⚠️ Le ver103, ver110 e ver111
sono **passaggi superati lo stesso giorno** (rispettivamente da ver104, ver111 e ver112): stanno
nella storia dei commit, ma **non sono mai state la versione pubblicata**.

1. ✅ **Le ore supplementari si contano MESE PER MESE, senza compensazione.** Parole di Christian:
   «gennaio 95 ore fatte in luogo di 90 e febbraio 85 ore in luogo di 90 **non dà
   compensazione**». Oggi `E18` confronta il **totale** delle ore rese con il **totale** delle
   ore lavorabili del periodo (`(G38 − O8 + O11·H2)/H2`), quindi un mese sotto **compensa** un
   mese sopra. Va cambiato in: per ogni mese `max(0, ore del mese − ore lavorabili del mese)`,
   poi somma.
2. ✅ **«Tabellone e costo orario si parlino».** Nella stessa app convivevano due idee di «ore del
   mese» che non coincidono (vedi la scheda ⚖️ più sopra): `monteFissoMese` nel Tabellone e le
   «settimane lavorabili meno assenze presunte» nel Costo orario. Le ore lavorabili del mese
   vanno prese **dal Tabellone** (ferie, permessi e malattia **veri**) invece che dai numeri
   presunti.
   ⚠️ Attenzione: il 05/11/2026 **mattina** Christian aveva detto «il resto lascia come è» su
   questa stessa cosa; la **sera** ha cambiato idea. Vale l'ultima.

⚠️ **Conseguenza misurata prima di consegnare**, come la regola chiedeva: con il conto mese per
mese le supplementari **crescono** e il costo totale sale, ma **solo dove i mesi sono disuguali**.
Confronto su tre casi veri nella scheda 🧮 (da +0,7 h a +50,2 h di ore in più).
⚠️ **La definizione delle ore lavorabili l'ha data Christian il 06/11** e **non** è quella che
avevo proposto io: non sono «ferie, permessi e malattia **veri** presi dal Tabellone», ma il
**monte contrattuale meno le assenze PRESUNTE**. Vale la sua.

## Registro dei controlli sulle formule (da ripetere a ogni versione)

**Controllo chiesto da Christian il 05/11/2026 («se nel costo orario chiedo costo da x a y
verifica che si aggiorni la casella che indica il totale mesi considerati»). ESEGUITO E
SUPERATO sulla ver106**, cambiando davvero le tendine del periodo nel browser (script
`periodoUI.cjs` e `periodoUI2.cjs`). Persona assunta il **16/01/2026**, 15 h/sett.:

| Periodo scelto | Casella «Mesi di contratto» | Riga del contratto | Retribuzione |
|---|--:|---|--:|
| Gennaio → Dicembre 2026 | **11,52** | 11,52 mesi · ratei su 12 · 12 cedolini | 7.444,05 € |
| **Marzo → Giugno 2026** | **4** | 4,00 mesi · ratei su 4 · 4 cedolini | 2.585,64 € |
| **Gennaio → Febbraio 2026** | **1,52** | 1,52 mesi · ratei su 2 · 2 cedolini | 979,96 € |

Si aggiornano **tutti e tre i conteggi**, l'aiutino sotto la casella e tutti gli importi.
⚠️ **Un solo caso in cui la casella NON segue il periodo, ed è voluto**: se il numero dei mesi
è stato **scritto a mano**, quello prevale (provato: scritto 6, cambiato periodo in marzo→giugno,
la casella resta 6 e la retribuzione resta 3.878,46 €). La riga «in forza per…» però **cambia lo
stesso**, quindi la differenza si vede. **Svuotando la casella** il valore automatico torna
subito (4,00 → 2.585,64 €). Se servisse un avviso quando il numero scritto a mano non coincide
con quello calcolato, **va chiesto**: oggi non c'è.


Controllo fatto il **05/11/2026 sulla ver100** e **rieseguito identico sulle ver101 → ver106**, su richiesta di Christian («controlla ottimamente
ogni formula»). Gli attesi sono **ricalcolati da zero** in uno script separato e confrontati con
quello che l'app mostra **davvero a video** (Playwright). Gli script stanno nella cartella di
lavoro della sessione: `formule100.cjs`, `arrot100.cjs`, `periodo100.cjs`.

**Caso di prova**: 30 h/sett. · novembre 2026 · 22 giorni da 6,5 h · 2 FERIE (una spenta col clic)
· 1 MAL · permessi: EXF 2 h, LUTTO 1,5 h **sul giorno spento**, VISITA MEDICA 1 h (tipo a mano).

| Formula | Atteso (ricalcolato) | Letto a video | Esito |
|---|--:|--:|---|
| `monteFissoMese` = 165 × oreSett ÷ 38 | 130,263 | 130,26 | ✔ |
| `totOfRec` (TOT calcolato) | 143,00 | 143,00 | ✔ |
| `quotaGiorno` × gg di assenza | 15,030 (3 gg) | 15,030 (3 gg) | ✔ |
| `permOreMese().pagate` | 3,500 | 3,500 | ✔ |
| `permOreMese().altre` (tipo a mano) | 1,000 | 1,000 | ✔ |
| Risultato del mese = rese + assenze + permessi − monte | +31,267 | +31,267 | ✔ |
| **TOT teorico** = rese + assenze erosive + permessi erosi | 155,020 | 155,020 | ✔ |
| `prodottoMese` → Tetto «Già usate» | 155,020 | 155,020 | ✔ |
| Tetto «Restano» (su 500) | 344,980 | 344,980 | ✔ |

**`R2` (arrotondamento), 9 casi in isolamento sul codice vero**: 67,5×22,99 → 1.551,83;
162,5×22,99 → 3.735,88; 0,615 → 0,62; 2,675 → 2,68; i due negativi → −1.551,83 e −2,68
(simmetrico); 1,0005 a 3 decimali → 1,001; 0 → 0; 5,005 → 5,01. **Tutti superati.** Il vecchio
`Math.round(x*100)/100` sullo stesso primo caso dà ancora 1.551,82: è il difetto corretto in ver74.

**Somma delle voci del massimale** (`tettoVoci` + `tettoVociSomma`), 7 casi: 200+208,5 = 408,5;
0,1+0,2 = 0,3; 33,33+33,33+33,34 = 100; riga **senza nome** scartata; ore **negative** scartate;
ore **non numeriche** scartate; elenco vuoto = 0. **Tutti superati.**

**Finestra del periodo** (`consumoTetto` + `tettoWindow`), a.s. 2026/27 guardando novembre 2026,
con mesi seminati apposta dentro e fuori: ago-26 50 h **fuori**, ott-26 50 h, nov-26 40 h,
gen-27 30 h, set-27 70 h **fuori** → atteso **120,000**, letto **120,000**. ✔ La finestra
set→ago **scavalca l'anno civile** correttamente.

⚠️ **Due avvertenze per chi ripete queste prove** (sbagliate due volte il 05/11/2026):
1. il codice della malattia è **`MAL`**, non «MALATTIA» (elenco in `CODICI`);
2. l'app apre sull'**ultimo anno** di `state.anni`: se nel seme ci sono 2026 e 2027, le linguette
   dei mesi mostrano il **2027** finché non si torna indietro con la barra dell'anno.

🐞 **Difetto preesistente trovato durante il controllo — CORRETTO in ver101** (Christian:
«iniziamo nel tabellone testi che non siano i codici permessi»): vedi la scheda della ver101.

**Non verificabile da qui**: il disegno vero del **Report PDF** (jsPDF non è raggiungibile dal
contenitore) e i numeri del **Costo orario** contro il foglio Excel originale, che dopo le sette
correzioni volute della ver79 **non è più il riferimento**.

## Regole di lavoro (valgono sempre)

1. **Le modifiche a questa app le fa Claude**, lavorando direttamente su questo repository.
   Decisione di Christian del 29/10/2026. NON usare altre chat per generare un `index.html`
   da caricare a mano.
2. **MAI caricare con "Add files via upload" un file preso dal computer**: sostituisce il file
   e cancella le aggiunte fatte qui. Se proprio serve, scaricare PRIMA la versione aggiornata
   da GitHub ("Download raw file"), modificare quella, poi ricaricarla.
3. **Lavorare sempre sul ramo `claude/integrated-app-feasibility-8d1wg0`**, mai direttamente su
   `main`. Si porta su `main` SOLO quando Christian lo chiede esplicitamente ("porta su main").
4. **Prima di committare: verificare che il codice compili** (vedi sotto, cambia per app).
   Non fidarsi dei test: il 28/10 un errore sul percorso dei dati era passato ai test ed è stato
   trovato solo rileggendo il codice.
5. **A ogni revisione: incrementare il numero di revisione mostrato nell'app** (vedi sotto).
   Serve a Christian per capire se sta guardando la versione aggiornata e non una copia in cache.
6. **Claude non viene avvisato dei caricamenti di Christian**: all'inizio di ogni sessione,
   verificare se il ramo è rimasto indietro rispetto a `main` e, se sì, riallinearlo PRIMA di
   lavorare. Non unire mai un ramo che non contiene tutto `main`: cancellerebbe lavoro di Christian.
7. **La pagina integrata** (`integrata/index.html` nel repo `rendicontazione-usoint`) apre i LINK
   LIVE delle app: quando si modifica questa app NON va aggiornata, si aggiorna da sé.
8. Rispondere in italiano, senza narrare i passaggi; chiedere il nulla osta (Nu*) prima di costruire.


## 9. REGOLA ANTI-DOCUMENTI-VECCHI (importante)

Un documento invecchia nell'istante in cui si cambia il codice. Quindi **ogni modifica a questa
app deve includere, NELLO STESSO commit**:

1. **l'incremento del numero di revisione** mostrato nell'app (e della data);
2. **l'aggiornamento di questo file `CLAUDE.md`**, se la modifica cambia qualcosa di ciò che
   descrive (modello dati, funzioni presenti, cose da non toccare, numero di revisione attuale);
3. **l'aggiornamento di `master.md`** (sta nel repo `rendicontazione-usoint`), che è il riepilogo
   generale del sistema.

Non rimandare: una modifica committata senza aggiornare questi tre punti lascia la
documentazione che mente, ed è peggio di non averla. Se Christian chiede una modifica e questi
aggiornamenti non sono stati fatti, farli prima di dire che il lavoro è finito.

## 10. COMANDO PERMANENTE DI CHRISTIAN (dato il 30/10/2026)

Vale per **ogni** creazione o modifica di questa web app, in questa e in tutte le chat future.
Vale insieme alle regole 1-9 sopra; dove ci fosse attrito, prevale ciò che Christian dice in
chat per ultimo.

### 10.0 Ruolo da assumere

Comportarsi come un **ingegnere software senior responsabile anche del controllo qualità e della
stabilità dell'intero progetto**, non come chi scrive una toppa.

Prima di intervenire: analizzare il codice esistente, la struttura dell'applicazione, le
funzionalità disponibili e le dipendenze tra i componenti; individuare quali parti potrebbero
essere influenzate dalla modifica; **conservare una copia ripristinabile della versione
funzionante**.

Applicare **esclusivamente** le modifiche richieste, nel modo più circoscritto possibile. Tutto
ciò che non è direttamente interessato dalla richiesta resta **esattamente com'è**: funzionalità,
interfaccia grafica, testi, pulsanti, menù, procedure, permessi, dati, database, collegamenti,
integrazioni, calcoli, esportazioni e qualsiasi altro comportamento già esistente. Non
eliminare, semplificare, riscrivere o modificare parti funzionanti per comodità, per preferenze
personali o per rendere il codice apparentemente più pulito. **Non introdurre miglioramenti non
richiesti.**

Dopo ogni modifica non basta verificare che la novità funzioni: va controllato meticolosamente
che **tutto il resto continui a funzionare come prima**. Confrontare la nuova versione con la
precedente, esaminare le differenze nel codice, verificare le conseguenze indirette e cercare
attivamente regressioni: funzioni scomparse, pulsanti che non rispondono, procedure interrotte,
dati persi o alterati, problemi di compatibilità, modifiche accidentali.

Eseguire tutti i test tecnici e funzionali disponibili e pertinenti: compilazione, console,
interfaccia, navigazione, persistenza dei dati, database, integrazioni. Ripetere anche i test
delle funzionalità preesistenti che la modifica potrebbe avere toccato, anche solo
indirettamente. Se si trova un errore: correggerlo e **ripetere** i controlli prima di
considerare concluso il lavoro. Quando possibile, provare la nuova versione in un ambiente di
prova prima di pubblicarla.

Mantenere una cronologia delle versioni e un punto di ripristino funzionante prima di ogni
intervento. **Non sovrascrivere l'unica versione funzionante** e non eseguire operazioni
distruttive sui dati senza averne verificato le conseguenze e predisposto le protezioni.

Al termine, comunicare con precisione: cosa è stato modificato, quali controlli sono stati
eseguiti, quali test superati, quali funzionalità preesistenti verificate, quali errori,
limitazioni o controlli restano aperti. **Non dichiarare mai eseguito un test che non è stato
realmente effettuato** e non affermare che tutto funziona senza verifiche sufficienti a
sostenerlo. Se mancano gli strumenti, i dati o l'ambiente per controllare qualcosa, **dirlo
esplicitamente**: una valutazione teorica del codice non sostituisce una verifica reale.

> **Regola fondamentale**: la nuova versione deve essere identica alla precedente in ogni
> aspetto, salvo le modifiche espressamente richieste e le conseguenze strettamente necessarie
> per realizzarle. La priorità assoluta è evitare regressioni, perdite di funzionalità e perdita
> di dati. Il lavoro non è concluso perché la modifica "sembra funzionare": è concluso dopo tutti
> i controlli concretamente possibili, risolti gli errori trovati e dichiarati i limiti delle
> verifiche.

### 10.1 Sicurezza dei dati e recuperabilità — priorità n. 1

- **Mai salvataggio automatico**: salvataggio sempre e solo manuale (💾), con avviso alla
  chiusura se ci sono modifiche non salvate.
- Il salvataggio deve **confermare visibilmente la riuscita** e segnalare con un errore evidente
  quando **fallisce** (localStorage può essere pieno o disattivato in navigazione privata):
  "salvato" non deve mai essere una bugia silenziosa.
- Funzione **Backup (esporta JSON)** e **Import** presenti in ogni app fin dalla ver1.
- Ogni backup JSON porta un **numero di versione dello schema dati**. All'import: prima
  validare, poi — solo se valido — sovrascrivere; se l'import fallisce a metà, i dati correnti
  non si toccano. Se lo schema del backup è più vecchio dell'app: adattarlo o avvisare, **mai
  reimportare alla cieca**. È il punto più fragile, perché il modello dati cambia tra versioni.
- **Conferma esplicita su ogni eliminazione** di dati (progetto, voce, persona, fattura, riga,
  cella non vuota): nessuna cancellazione a secco.
- **Nessun dato personale** (nomi di minori, codici fiscali, dati del personale) in app
  pubblicate su GitHub Pages senza protezione: Pages è pubblico e leggibile da chiunque. Se
  serve il cloud: Firebase **sempre con regole di accesso ristrette**, mai database aperto (la
  config nel file pubblico è visibile a tutti).
- Il sync cloud (Firebase) è lo **stato corrente, non uno storico**: i backup JSON periodici
  restano indispensabili come punti di ripristino.
- **Export Excel stilizzato** (xlsx-js-style) sempre disponibile, con autore nei metadata.

### 10.2 Regole di codice che evitano rotture (imparate sul campo)

- **Sintassi vietata**: `catch{}` senza parametro (usare sempre `catch(e)`); doppio attributo
  `style` sullo stesso elemento JSX; `toLocaleString` (usare sempre `grp()` manuale per i
  separatori italiani).
- Formattazione numerica ed euro **sempre con le funzioni interne**, mai affidarsi al locale del
  browser — sia in uscita sia in entrata: l'utente scrive "1.234,56" e il parsing deve capirlo.
- **React, contro i bug "non si aggiorna"**: mai mutare lo stato direttamente (sempre una nuova
  copia); nelle liste `key` stabili e uniche, **mai l'indice dell'array**.
- **Verifiche obbligatorie prima di ogni consegna**: compilazione Babel; parentesi bilanciate
  (graffe, tonde, quadre); `node --check` sul JS estratto; test runtime
  (Puppeteer/Playwright) sui dati reali — non solo "sembra giusto".
- **Casi limite da provare sempre**: campo vuoto; doppio tocco/click; numeri negativi o zero;
  testo lunghissimo; lista vuota; import di un file corrotto.

### 10.3 Workflow con Christian (blindato)

- **Nulla osta esplicito** prima di generare o consegnare qualsiasi `index.html`, con
  **anteprima (PNG) mostrata prima**.
- Si modifica solo ciò che è stato chiesto: nessun effetto collaterale, nessun "miglioramento"
  non richiesto. Se una modifica richiesta rischia di rompere qualcosa di esistente: **avvisare
  prima** di procedere.
- Domande di chiarimento brevi sui punti ambigui o complessi; risposte dirette sulle cose ovvie.
- Le **decisioni storiche restano valide** finché non le cambia Christian. Tenere un breve
  registro "decisioni prese e idee scartate" e non riproporre ciò che è già stato scartato.
- **Non narrare i passaggi operativi in chat**: solo una riga di sintesi con ciò che serve a
  Christian (domande, cose che quadrano, cose che non quadrano, cosa NON è stato gestito).

### 10.4 Architettura e persistenza

- **Single-file HTML** (tutto in un `index.html`), pubblicato su GitHub Pages (`spazioireos`),
  fatto salvo il vincolo sui dati personali del punto 10.1.
- **React 18 + Babel standalone** per le app complesse; **vanilla HTML/JS** per quelle semplici,
  rispettandone i vincoli (es. no-ES6 su OPOC / Collaboratori).
- Persistenza: `localStorage` + sync Firebase dove serve l'accesso multi-dispositivo;
  `localStorage` + export/import dove basta.

### 10.5 Convenzioni su file e versioni

- Nome file: `[descrizione] - ggMMMaa - verN - HH.MM.ext` (mesi italiani minuscoli, ora di Roma,
  senza underscore).
- Autore nei metadata sempre **"Christian"** (decisione di Christian del 20/11/2026: «2, Christian»; prima qui c'era «Christian Canonica»); veri file Office, mai testo camuffato;
  elenchi nominativi in **STAMPATELLO**.
- **Versioni sequenziali, mai saltate**, ognuna verificata. Prima di un cambiamento grosso
  Christian fornisce la versione attuale stabile come punto di salvataggio, per poter tornare
  indietro; se chiede di ripartire da una versione precedente, va recuperata **per numero**,
  senza rifare da capo.
- Anteprima prima di ogni modifica visiva; dopo la creazione, verificare che il file sia
  leggibile, non corrotto, > 0 byte e scaricabile.

### 10.6 UX e leggibilità (app gestionali)

- **Celle editabili sempre giallino con bordo ambra**: segnale visivo immediato di cosa si può
  modificare.
- **Spaziature compatte, sempre** (regola permanente di Christian, 03/11/2026): imbottiture e
  distanze strette — riquadri ~9px, blocchi ~8px, griglie ~6px — così sullo schermo ci sta più
  roba e si scorre meno. ⚠️ Si stringono **gli spazi**, non i comandi: l'altezza di caselle e
  pulsanti NON si riduce (restano comodi da centrare col dito) e nessuna scritta scende sotto i
  12,5px fuori dalle griglie dense.
- Struttura chiara e intuitiva, palette coerente, distinzioni a colpo d'occhio (colori per anno,
  badge di stato, semafori); **intuitiva come se la usasse un ragazzo preadolescente da
  telefono**.
- Terminologia di dominio corretta e, dove serve generalità, neutra (es. "Committente" invece di
  "Comune").
- 🔴 **LE DICITURE NON SI TOCCANO** (regola permanente di Christian, 03/11/2026: «non devi toccare
  le diciture, furono da me scelte»). Titoli, etichette, nomi dei pulsanti, voci dei menù, testi
  delle schermate: **le parole restano quelle**, maiuscole comprese. Una passata grafica cambia
  **colori, misure, spazi e disposizione**, non il testo. Se una dicitura sembra sbagliata o
  rimanda a qualcosa che non esiste più: **segnalarla a Christian e aspettare**, non correggerla
  di propria iniziativa.
- Alla consegna: spiegare **in parole semplici (12\*)** cosa fa ogni pulsante, così Christian
  verifica che corrisponda a ciò che voleva.

### 10.7 Continuità tra sessioni

- `master.md` di progetto per il passaggio a nuove chat, con prompt di ripartenza (obiettivo,
  punto raggiunto, decisioni, prossimi passi).
- Backup strutturato quando ci si avvicina al limite della conversazione.

### 10.8 Controllo cumulativo delle versioni e divieto di consegna non verificata

- A ogni nuova versione: **mantenere e aggiornare un registro cumulativo** delle funzionalità
  esistenti, delle decisioni progettuali, dei bug corretti e dei test di regressione già
  definiti. Non perdere né sostituire i controlli delle versioni precedenti: ogni modifica
  **aggiunge** i nuovi test necessari e **ripete** quelli pertinenti già esistenti.
- Prima di consegnare: confrontare il risultato con l'ultima versione stabile, verificare tutte
  le differenze e accertarsi che **nessuna** funzionalità, formula, regola di calcolo, dato,
  campo, pulsante, procedura o comportamento preesistente sia stato eliminato o alterato senza
  autorizzazione esplicita di Christian.
- Per ogni controllo distinguere chiaramente: **test eseguito e superato**, **test eseguito e
  fallito**, **test non eseguito**, **verifica soltanto teorica**. Una compilazione riuscita
  **non** è prova che l'applicazione funzioni.
- Se un test obbligatorio fallisce, se esistono regressioni note o se manca una verifica
  essenziale: **non dichiarare la versione pronta per la pubblicazione**. Correggere e ripetere i
  controlli; se non è possibile, consegnare solo una versione **esplicitamente indicata come non
  verificata**, senza presentarla come stabile.
- Prima di ogni modifica conservare un riferimento certo alla versione stabile precedente e
  garantire una procedura di ripristino. **Non sovrascrivere tale riferimento.** Dopo ogni
  correzione ripetere anche i test pertinenti, perché la soluzione di un problema non ne
  introduca un altro.
- La conformità a queste regole si dimostra con **controlli effettivi e risultati documentabili**,
  non con dichiarazioni.

### 10.9 STANDARD GRAFICO E DI STAMPA DEI REPORT EXCEL (Christian, 12/12/2026: «3, tutto salvo diverse disposizioni mie precedenti»)

Vale per **ogni** report Excel prodotto dalle app (anche quando deriva da altri documenti o gestionali), salvo diverse
disposizioni di Christian, **da verificare ogni volta**. Ogni file deve essere già pronto da stampare in A4, senza ritocchi:

1. **Formato**: A4, verticale o orizzontale secondo la forma dei dati.
2. **Adattamento**: una pagina in larghezza (`fitToWidth 1`, altezza libera), senza colonne tagliate né fuori margine;
   **non** comprimere troppo il testo (se servirebbe, si rivedono larghezze e colonne).
3. **Grafica**: impaginazione professionale e ordinata, colori sobri ma distintivi, intestazioni evidenziate, righe
   alternate dove aiutano, gerarchia chiara (gruppi, subtotali, totale).
4. **Leggibilità**: caratteri leggibili e coerenti, larghezze adeguate, testi allineati, a capo nelle celle quando serve.
5. **Struttura**: titolo, sottotitolo, data di riferimento, sezioni riepilogative quando utili.
6. **Stampa**: margini adatti, area di stampa, centratura orizzontale, **intestazioni ripetute** su ogni pagina, piè di
   pagina con «Pagina N di M».
7. **Numeri e date**: formati coerenti per date, importi (€ con due decimali), percentuali e totali; numeri veri, non testo.
   **Date dentro i file in gg/mm/aa** e **importi sempre in € con due decimali**, per poterli ordinare (kng di Christian, punto 8,
   12/12/2026: «salvo mia diversa disposizione»).
8. **Controllo finale obbligatorio**: generare il file e verificarne **l'anteprima di stampa / il PDF** (al banco:
   LibreOffice → PDF, `pdfinfo` e immagine delle pagine): niente pagine vuote, righe spezzate male, colonne troncate o
   testo illeggibile.

**Come si fa (dal 12/12/2026)**: la libreria Excel usata finora dalle app (SheetJS / xlsx-js-style) **non sa scrivere le
impostazioni di stampa** (A4, adatta a una pagina, intestazioni ripetute). I report nuovi o rifatti usano **ExcelJS 4.4.0**,
caricata da jsDelivr **solo quando si preme il pulsante** (`xa4Carica`), con il modulo comune **`xa4Report` / `xa4Foglio`**
(stesso codice in ogni app, ES5). Al banco comune la libreria è servita in `lib/exceljs.js` (`prepara-comune.sh`, `localizza.py`).
Autore nei metadati sempre «Christian»; nomi dei file come al §10.5. Primo report fatto così: Fogli ore rev 37
(«Report ore light», «Filtri ore light»). Gli altri Excel delle app vanno adeguati uno per uno (decisione di Christian: «tutto»).

### 10.10 VERIFICA D'IMPATTO SULL'ECOSISTEMA E TRACCIABILITÀ DEI FLUSSI (Christian, 27/12/2026: «Sì, anche nei CLAUDE.md»)

Vale per **ogni** modifica, anche piccola, e anche quando non si richiama la Skill `collauda-gestionale-integrato` (sezione 16 della
versione 2, 27/12/2026). Principio: **non correggere un problema locale rischiando di crearne tre altrove.**

**A. Prima di modificare** una funzione, una collection, un documento, un campo, una chiave del `localStorage`, un'API, una regola
Firestore, la libreria comune o una procedura, Claude ricostruisce e scrive (nel messaggio del commit o nella documentazione della prova)
una **scheda d'impatto**:
1. **chi usa l'elemento**: ricerca testuale in **tutti e sette** i repository (Fogli ore, Collaboratori, Dipendenti, Rendicontazione
   progetti e pagina integrata, Anagrafiche, Titolari P.IVA) del nome del campo, della chiave, della collection, della funzione, anche
   dentro nomi composti (`'timesheets/'+uid+…`, prefissi `spazioireos_opoc…`, `usoint…`);
2. **chi ne dipende anche indirettamente**: catene come Fogli ore → Dipendenti → Rendicontazione (ore → `cedOre` → ore lavorate),
   Anagrafiche → Dipendenti/Collaboratori/USOINT (dati, legami, codici), Dipendenti → `residui` → Fogli ore, tutte le app → `registro`
   e `spazioireos_errori` → pagina integrata;
3. **quali processi possono cambiare**: chiusura del mese, residui, ore a cedolino, report paghe, backup e ripristino, registro;
4. **quali verifiche ripetere**: le prove dell'app modificata **e** quelle delle app che leggono o scrivono l'elemento (anche se il loro
   codice non cambia), le prove dei collegamenti (`rendicontazione-usoint/collaudo/interconnessioni/ic-*`) e, se cambiano le regole, le prove
   sull'emulatore (`regole-firestore/`);
5. **compatibilità**: con i dati già salvati, con i backup vecchi, con le versioni delle altre app oggi su `main`, con chi ha ancora aperta la
   versione precedente, con la sessione Firebase condivisa e il `localStorage` comune a tutte le app (stessa origine `spazioireos.github.io`).
   Esito: **compatibile**, **compatibile con condizioni** (es. «va su `main` insieme a …», «prima le regole, poi il codice») oppure
   **non compatibile** → fermarsi e chiedere a Christian.

Impatto **trasversale** (elemento letto o scritto da più app, archivio comune, regola, libreria, identificativo come nome, codice operatore,
`foUid`, `anaId`, legami): serve sempre il nulla osta, anche se la modifica di codice è piccola. Regole fisse: campi nuovi facoltativi; non
rinominare, togliere o cambiare significato a un campo letto da altre app senza fase di transizione; una versione pubblicata della libreria
comune non si modifica (si fa `comune/vN+1`); prima chi legge il formato nuovo, poi chi lo scrive; dichiarare quando più versioni devono
andare online insieme.

**B. Tracciabilità dei flussi.** Per i flussi fra app Claude deve saper ricostruire un'operazione dall'origine alla destinazione e dire
**dove si è interrotta**: scritto (archivio di origine, registro delle modifiche) → trasmesso (salvataggio nel cloud, coda
`spazioireos_registro_attesa`, registro degli errori `spazioireos_errori` / `fo_errlog`) → ricevuto (lettura riuscita, copia non scaduta) →
abbinato (nome, codice, `foUid`, `anaId`, elenchi dei non abbinati) → elaborato (una volta sola?) → salvato → mostrato (filtri, periodo,
versione in cache). Alla domanda «perché un dato inserito in un'app non compare nell'altra?» si risponde con: primo punto in cui
l'atteso diverge, evidenza, causa, rimedio, prova che lo dimostra; ciò che non si può osservare si dichiara NON VERIFICATO.
Le doppie elaborazioni (doppio clic, riprova automatica, coda rimandata, import ripetuto) si controllano sempre.
Se in un flusso critico manca un punto osservabile, Claude lo segnala e lo propone come miglioramento, senza realizzarlo senza nulla osta.

## 11. SALVARE SPESSO E TENERE LE PROVE NEL REPOSITORY (Christian, 19/11/2026: «Nu\* 1 e 2», «3: ok repository privato» → poi Google Drive)

Il contenitore in cui lavora Claude è temporaneo e può essere ricreato in qualunque momento (è successo fra il
15 e il 19/11/2026: si sono persi una versione non salvata, il banco di prova, gli script di collaudo e i
backup di prova). **Resta solo quello che è su GitHub.** Quindi:

1. **Dopo ogni pezzo finito: commit e push sul ramo di lavoro**, anche se il lavoro non è concluso (lo si
   dichiara nel messaggio del commit). `main` resta intoccato finché Christian non dice «porta su main».
2. **Script di collaudo, generatore del banco e dati di prova INVENTATI stanno in `collaudo/`** di questo
   repository (vedi `collaudo/LEGGIMI.md`). Il repository è pubblico: lì **niente dati veri**.
   `collaudo/.strumenti/`, `collaudo/.banco/` e `collaudo/out/` non si salvano (si ricostruiscono).
3. **I dati veri** (backup JSON, cedolini, LUL) stanno **solo nella cartella PRIVATA di Google Drive
   «Dati collaudo Spazio Ireos»** dell'account spazioireos (Christian, 19/11/2026: «Alternativa al repository?» →
   Drive → «Nu\*»; il repository privato non si poteva creare: permesso negato). Claude la legge e ci scrive con
   lo strumento Google Drive; scaricati, i file si tengono solo nello scratchpad della sessione. Primo file: il
   backup di Dipendenti del 19/11/2026 (ver181, 07.10), riletto identico byte per byte dopo il caricamento.
   Non copiarli mai nei repository pubblici, né nei file di `collaudo/`, né in CLAUDE.md o master.md.
4. **Copia delle app nel Drive** (Christian, 19/11/2026: «Tutte le app create possono essere inserite sul drive?» →
   «Nu\*»). Nella sottocartella **«Copie delle app»** di «Dati collaudo Spazio Ireos» c'è una copia di ogni
   `index.html` (le quattro app e la pagina integrata), con il nome «App ‹nome› - ggmmmaa - ‹versione› - HH.MM.html».
   ⚠️ **È solo una seconda rete di sicurezza**: da Drive le app **non funzionano** (Drive non fa girare pagine web,
   e Firebase accetta solo spazioireos.github.io). La fonte resta GitHub.
   🔁 **A ogni nuova versione salvata su GitHub, Claude carica nel Drive la copia nuova** (e la rilegge per
   controllare che sia identica); le copie vecchie restano. Prima copia: 19/11/2026 alle 07.41 — Fogli ore rev 17,
   Collaboratori rev 20, Dipendenti ver182 (ramo di lavoro) e ver181 (quella pubblicata, «PUBBLICATA» nel nome),
   USOINT ver138, pagina integrata rev 6.
5. 🔀 **Dal 25/12/2026 il Drive è quello di christianmnop@gmail.com** (Christian, 24-25/12/2026: «Possiamo agire sul drive di
   christianmnop@gmail.com anziché su spazioireos@gmail.com?» → ricollegato lo strumento Google Drive → «Per ora metti su
   christianmnop@gmail.com»). Lo strumento Google Drive di Claude è collegato a **un solo account** e ora è christianmnop.
   Nel suo Drive c'è una cartella nuova **«Dati collaudo Spazio Ireos»** con la sottocartella **«Copie delle app»**: lì
   vanno da adesso le copie delle app (prima copia 25/12/2026 alle 08.04: Fogli ore rev 48, Collaboratori rev 44, Dipendenti
   ver253, USOINT ver191, pagina integrata rev 21, Anagrafiche rev 16, Titolari P.IVA rev 13). ⚠️ La cartella vecchia con lo
   stesso nome resta nel Drive di **spazioireos** con i backup veri (Dipendenti, cedolini, prospetti, modelli Word) e le copie
   di prima: **Claude non la vede più** finché Christian non la condivide con christianmnop o non carica lì i file che
   servono (per esempio per «V bp\*»). Le copie vecchie di spazioireos Claude non le può più cestinare. I pulsanti di backup
   nelle app (Collaboratori, pagina integrata) usano l'account con cui si entra nel browser: non cambiano.
