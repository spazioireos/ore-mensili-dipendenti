# Collaudo di Dipendenti

Il contenitore in cui lavora Claude può essere ricreato in qualunque momento: resta solo quello che è su
GitHub. Per questo qui dentro ci sono gli script di prova e tutto ciò che serve a ricostruire il banco.

**Solo dati INVENTATI.** Il repository è pubblico: backup veri, cedolini e LUL stanno nella cartella privata di Google Drive
«Dati collaudo Spazio Ireos», mai qui.

## Come si usa

```
bash collaudo/prepara-banco.sh ver181     # installa le librerie, costruisce il banco, lo serve su :8300
node collaudo/ver182.cjs                  # collaudo della ver182 (44 controlli)
node collaudo/ver183.cjs                  # collaudo della ver183 (27 controlli; banco preparato con ver182)
```

- `prepara-banco.sh [versione]`: installa in `collaudo/.strumenti` le stesse librerie che l'app carica da
  internet (react 18, babel standalone, xlsx, jsPDF 2.5.1 e autotable 3.8.2), costruisce `collaudo/.banco/dip`
  (l'app di oggi in modalità locale con PIN, senza Firebase) e, se indicata, una versione vecchia presa dalla
  storia git (`collaudo/.banco/ver181`) per il confronto. Fa anche la verifica Babel + `node --check`.
- ⚠️ **Dopo ogni modifica a `index.html` rieseguire `python3 collaudo/rigenera.py`**, altrimenti si misura la
  versione di prima.
- `controlla-sintassi.js`: solo la verifica di compilazione.
- I PDF e le immagini prodotti dalle prove finiscono in `collaudo/out/` (non si salvano).

## Script presenti

| script | che cosa prova | esito sulla versione salvata |
|---|---|---|
| `ver182.cjs` | quota del giorno, trattenute solo ASS.ING/ASP 0h, box, riquadro, report «conto per le paghe», gli altri quattro report, confronto con la ver181, 390 e 1280 px | 44/0 (ver184: i quattro report tolti dalla ver183 si generano chiamando la funzione, e la versione nei nomi dei file si legge dal file dell'app) |
| `ver183.cjs` | «Report PDF A4 per le paghe»: due soli pulsanti, un foglio per mensilizzato, TOTALE = voci del cedolino, ORE MESE = somma, = `cedOre`, MAL/ASS.ING, settembre, Report PDF A4 ancora generato | 27/0 |
| `ver184.cjs` | regola dei minuti (celle, Compila veloce, permesso, lettura dei sesti), TS al passo con lo scarto delle ORE MESE sull'ultima riga, box = TS = `cedOre` = Costo orario = Tetto, Risultato vero, mesi non mensilizzati come la ver183, le cinque correzioni del collaudo (il punto 5 sul banco comune 8344: `node collaudo/ver184.cjs 8344`) | 65/0 |
| `ver185.cjs` | ore a tre decimali (celle, pillole, TOT, box, permessi, Riepiloghi, Costo orario, TS), regola dei minuti a tre cifre (,167 ,250 …), caratteri al 90% nelle caselle, «ORE CONTRATTUALI» e «ORE DA FAR RISULTARE NEL TOTALE PER AVERE LE ORE CONTRATTUALI», nessun numero diverso dalla ver184 (banco preparato con ver184) | 30/0 |
| `ver186.cjs` | entrando in una cella delle ore (clic, Tab, tocco a 390px) il contenuto si seleziona tutto e il primo tasto lo sostituisce; secondo clic = cursore; entra/esci senza scrivere non cambia niente; «x» rifiutato senza svuotare; «F», 13 ore e minuti come prima; Ore dichiarate e ore del permesso; Compila veloce non toccata; confronto con la ver185 (banco preparato con ver185). Argomento facoltativo: cartella in cui salvare `cella-selezionata.png` | 20/0 |
| `ver187.cjs` | «📤 Pubblica i residui» scrive `dip:true` agli agganciati (con/senza/fuori massimale), non per i cessati prima del mese; non agganciati come prima; pastiglie della chiusura del mese di Fogli ore (`meseChiuso`/`completamento`) nel Tabellone; zero scritture in users/timesheets; numeri identici alla ver186. **Banco comune**: `bash ../rendicontazione-usoint/collaudo/comune/prepara-comune.sh 8344` + la ver186 congelata in `comune/.banco/dip186/` (`git show <commit ver186>:index.html > x.html; python3 localizza.py x.html .banco/dip186/index.html`). Uso: `node collaudo/ver187.cjs 8344 [cartella-png]` | 32/0 |
| `ver189.cjs` | «🖨️ Report PDF A4 per le paghe» della ver189: A4 orizzontale, tre per pagina, solo nominativo e mese, nessuna legenda né riquadro, righe in **ore,minuti** (minuti 00-59, somma = totale ± 1 min a riga), **TOTALE in centesimi** = voci del cedolino (`oreSuppPeriodo`) = `cedOre`; MAL 3,10; ASS.ING; settembre senza fogli; Report storico ancora in ore,minuti. Rifà sul formato nuovo i controlli numerici di `ver183.cjs` (P6-P12), `ver184.cjs` (M22-M30) e `ver185.cjs` (R26-R27), che leggono il formato vecchio (una persona per pagina, millesimi, riquadro) e da qui in avanti **falliscono di proposito**: superati, non regressioni | 34/0 |
| `ver194.cjs` | I due report A4 con le ore **anche a parole** («4,50 (4 h e 50 min)»): report per le paghe **una persona per pagina**, ogni ora,minuti seguita dalle sue parole giuste, TOTALE «centesimi (ore,minuti = h e min)» = voci del cedolino, MAL «3,10 (3 h e 10 min)», ASS.ING «3,00 (3 h)»; Report storico con le parole sotto i numeri (mai lette come decimali: «2,45 (2 h e 45 min)»), TOT ORE RESE «101,50 (101,30 = 101 h e 30 min)», più pagine con «(segue)», permesso «Aggiungere 1,30 ore (1 h e 30 min) di permesso (EXF)». Sostituisce `ver189.cjs`, che da qui **fallisce di proposito** sul formato vecchio | 37/0 |
| `ver195.cjs` | Report per le paghe: le ore ordinarie in più del cedolino **mai sui giorni AN** (prima sui giorni vuoti, poi in proporzione sui lavorati); confronto con la ver194 congelata (`python3 collaudo/rigenera.py ver194`); totali identici | 6/0 |
| `ver196.cjs` | ASS.ING e ASP 0h nei mesi mensilizzati: sempre la quota del giorno (18 h/sett. → 3 h), le ore in più degli altri giorni diventano supplementari (report, box, pastiglia del Tabellone); Risultato del mese, mesi senza ASS.ING e non mensilizzati identici alla ver195 congelata (`python3 collaudo/rigenera.py ver195`) | 17/0 |
| `ver197.cjs` | Capsula «Devi riempire ancora per» = ore che devono risultare − TOT teorico (segno, colori, assente nella ver196); linguette «E»/«NE» sotto assenze e festività con i numeri identici alla ver196; riga di spiegazione solo nei mesi che ne hanno bisogno; tabella del mese non più larga, 390px senza scorrimento (`python3 collaudo/rigenera.py ver196`) | 15/0 |
| `ver199.cjs` | Lettere A) B) C) e la casella gialla D) (dato nuovo `oreLav`, separato dalle «Ore dichiarate»); riga «COSA DEVE RISULTARE IN E» = B + (D − C) nei tre casi, vuota con «—»; meno e lettere fuori da D; D salvata col 💾 e ancora lì dopo il ricaricamento; tre totali E) F) G) uno sotto l'altro (F con le NON ER, G = TOT teorico di prima); capsula, «teor.» e Tetto identici alla ver197; linguetta «NON ER» sopra il numero (`python3 collaudo/rigenera.py ver197`) | 29/0 |
| `ver200.cjs` | C (ore che devono risultare) non più arrotondato al centesimo: esempio gennaio 2027 a 19 h su 6 gg con 82,5 h lavorate → C 82,330 → 82,333, Risultato del mese +6,503 → +6,500, capsula −3,337 → −3,334; E, G, Tetto (85,833) e riquadro «Da inserire a cedolino» identici; con 18 h su 6 gg niente si muove (`python3 collaudo/rigenera.py ver199`) | 9/0 (dalla ver201 resta come storia: 3/6) | ⚠️ **Superata dalla ver201 (C = B ÷ 26) e dalla ver204 (C = B)**: dal 21/11/2026 dà 3/6 di proposito (V02-V04, V06, V07, V09 pretendono la C della ver200). Non è una regressione: le regole nuove sono provate da `ver201`, `ver204` e `a02`.
| `ver201.cjs` | C = B ÷ 26 × giorni non domenicali: esempio gennaio 2027 a 19 h con 82,5 h lavorate → C 82,333 → 82,500 (= B), Risultato +6,500 → +6,333, capsula −3,334 → −3,167, massimale 85,833 → 85,667 (= G); festività godute ancora a 3,167; 18 h → C 78,158 (`python3 collaudo/rigenera.py ver200`) | 10/0 |
| `ver202.cjs` | riga H «Ore che paga il finanziatore (cedolino + erosive)» = consumo del massimale, sempre visibile: 26 gg H = G 85,667 con «Questo mese coincide con G.»; 27 gg H 84,500 / G 87,667 («-3,167»); 70 h H 79,333 / G 73,167 («+6,166»); non mensilizzato H = G; H = «Già usate» e = riga «Per il rendiconto»; giallo/ambra, ≥12,5px, 390px senza scorrimento; ver201 senza H (`python3 collaudo/rigenera.py ver201`) | 13/0 |
| `ver203.cjs` | ver203, il cedolino guarda solo le ore mensili (B): ottobre 84,5 h + MAL → supplementari 5,167, H = G 87,667, Risultato su C +1,994 invariato; novembre 25 gg con 80 h → trattenute 2,500, H 80,000 (ver202 83,167); gennaio 70 h → H = G 73,167 con la didascalia «prima riga del cedolino …»; dicembre 29 h con ASS.ING 28-31 → trattenute 31,587 (19,333 + 12,253), ordinarie 75,000, H = G 94,333 (ver202 106,587); `cedOre` = ore rese; non mensilizzato invariato; 390px; zero errori (`python3 collaudo/rigenera.py ver202`). ⚠️ Dalla ver203 aggiornate alla regola nuova, con le attese ricalcolate a mano: `ver202.cjs` (H03/H04/H06/H12), `ver196.cjs` (Z04-Z09, Z11-Z14: supplementari oltre B, Risultato su C della ver201), `ver195.cjs` (V03-V05: niente più ore su giorni non lavorati), `ver194.cjs` (Q5 lo schema, Q7 «Non retribuite» = solo ASS.ING/ASP, nuovo Q7c, Q12), `ver199.cjs` (W10), `a02` (A02.26, A02.29), `a03` (A03.08) | 19/0 |
| `ver204.cjs` | ver204: C = B nei mesi mensilizzati (ottobre 27 gg 85,673 → 82,500, Risultato +5,167 = supplementari a cedolino; novembre 25 gg 79,327 → 82,500, Risultato −2,500 = da trattenere; mese parziale 45,242 = soglia del cedolino; «COSA DEVE RISULTARE IN E» con D = 85 → 85,000; gennaio 26 gg, non mensilizzato e settembre 2026 identici; H, G, massimale, box e `cedOre` identici) e codice SCIOP (trattenuto per intero come ASS.ING, supplementari senza compensazione, erode: numerino, H = G = massimale 94,167; spento col clic non erode ma resta trattenuto; «sciop» battuto diventa SCIOP); 390px, zero errori (`python3 collaudo/rigenera.py ver203`). ⚠️ Dalla ver204 `ver203.cjs` T04/T06 leggono il Risultato su B | 24/0 |
| `ver206.cjs` | ver206: 🎯 Massimali mese per mese nei Riepiloghi e nella Query personale (a cedolino + erosive = H, totali = Tetto annuo, nessun numero cambiato) | — |
| `ver208.cjs` | ver208: Report PDF A4 per le paghe — ogni giorno con le ore scritte (ordinarie + supplementari = ore del Tabellone, tutte e due coi minuti ammessi), lo scarto delle ore mensili in testa come «arrotondamento delle ore mensili: -2 min», TOTALE delle ordinarie = cedolino, supplementari = surplus su B, due persone per foglio con le parole; più i casi delle prove vecchie (PROVA SEI, CINQUE, COMPENSA con ASS.ING, SOTTO) letti a mezza pagina; confronto con la ver207 congelata (`python3 collaudo/rigenera.py ver207`). Argomento facoltativo: cartella per l'anteprima PNG. ⚠️ Dalla ver208 le prove scritte per «una persona per pagina» leggono le mezze pagine con `paghe-meta.cjs`; i controlli che leggono il TOTALE o lo schema su una riga sola (ora vanno a capo nella colonna stretta) o lo scarto sull'ultima riga **falliscono di proposito**, superati da questo script: `ver183` P6-P12, `ver184` M24-M30, `ver194` Q7-Q8 e Q12, `ver195` V05, `ver196` Z05-Z07 e Z13 (totali verificati a mano identici alle attese). `a06` aggiornato (A06.06, A06.08): 23/0 | 29/0 |
| `ver209.cjs` | ver209: nello schema del cedolino del Report PDF A4 per le paghe niente colonna «Note», niente scritta «SCHEMA DEL CEDOLINO» e niente riga «FESTIVITÀ NON GODUTE, a parte» (gli script leggono lo schema da «ORE DOVUTE»); per ottobre e novembre, confronto con la ver208 **finale**: stesse ore dei giorni, stesse ore dello schema (tolta la riga delle festività), pagine non aumentate, zero errori. ⚠️ La copia di confronto va costruita da `git show origin/main:index.html` (o dal commit `68a3981`) con `scrivi()` di `rigenera.py`: `rigenera.py ver208` prende il commit che la introduce (`9006098`, intermedio) e dà 3 giorni di ottobre diversi (3,05 + 2,10 poi corretti nella ver208 finale). Argomento facoltativo: cartella per l'anteprima PNG. | 17/0 |

**22/11/2026, ver207** (linea caduta ≠ «permessi», nessun calcolo toccato) e **prove riallineate senza toccare l'app** (Christian:
«2 ok»): `a01` 32/0 · `a02` 50/0 · `a03` 27/0 · `a04` 30/0 · `a05` 28/0 · `a06` 23/0 · `a07` **64/0** (il confronto dei testi ora contro
`RIF`, di serie ver206) · `a08` 10/0 · `ver184` **65/0** (report per le paghe in ore,minuti senza «†», TOT al millesimo, box «da
trattenere 10,500», M33-M35 contro `RIF`) · `ver187` **32/0** (V29 contro `comune/.banco/dip206`: `git show <commit ver206>:index.html >
x.html; python3 comune/localizza.py x.html comune/.banco/dip206/index.html`) · `ver206` 23/0 (targhetta letta dal file). Dati veri:
identici alla ver206.

**21/11/2026, ver206** (🎯 Massimali mese per mese, solo lettura): `ver206` 23/0 · `ver204` 24/0 · `ver203` 19/0 · `ver202` 13/0 · `ver201` 10/0 · `ver199` 29/0 · `a01` 32/0 · `a02` 50/0 · `a03` 27/0 · `a04` 30/0 · `a05` 28/0 · `a06` 23/0 · `a07` 61/3 (i tre storici; ⚠️ attesa **aggiornata, non aggirata**: il riquadro nuovo dei Riepiloghi e il pulsante nuovo della Query si tolgono prima del confronto col testo della ver182, il resto resta identico) · `a08` 10/0. Dati veri (backup del 19/11): C, Risultato, Tetto, TS, costo orario e `cedOre` identici alla ver205; 42 mesi di massimale su 2 persone tornano esatti a H e a `consumoTetto`.

**21/11/2026, ver202** (riga H, nessun calcolo toccato): `ver202` 13/0 · `ver201` 10/0 · `ver199` 29/0 · `ver197` 15/0 · `a01` 32/0 · `a02` 50/0 · `a03` 27/0 · `a04` 30/0 · `a05` 28/0 · `a06` 23/0 · `a08` 10/0 · `a07` 61/3 (storia come nella ver201: confronta il testo con la ver182, e la riga H aggiunge pezzi al Tabellone di ottobre 2026).

**21/11/2026, ver201** (C = B ÷ 26 × giorni non domenicali): `ver201` 10/0 · `ver199` 29/0 · `a02` 50/0 · `a03` 27/0 (in questi tre le attese di C e di ciò che ne segue sono **ricalcolate**: 81 → 81,164 · 171 → 171,346 · Risultato +4,000 → +3,654 · cedOre 150 → 149,67) · `ver197` 15/0 · `ver195` 6/0 · `ver194` 37/0 · `a01` 32/0 · `a04` 30/0 · `a05` 28/0 · `a06` 23/0 · `a08` 10/0 · `ver186` 20/0. ⚠️ **Restano come storia, con attese di prima della ver201** (confrontano numeri congelati che dipendono dalla C vecchia, e l'unica differenza di codice fra ver200 e ver201 è la C): `ver200` 3/6, `ver196` 7/10, `ver182` 26/18, `ver185` 26/4 (R26/R27 come sempre, più R02/R13), `a07` 61/3 (i due voluti della ver196 più dicembre 2025 con 171,346 invece di 171).

**21/11/2026, ver200** (C non più arrotondato al centesimo): `ver200` 9/0 · `ver199` 29/0 · `ver197` 15/0 · `ver196` 17/0 · `ver195` 6/0 · `ver194` 37/0 · `a01` 32/0 · `a02` 50/0 · `a03` 27/0 · `a04` 30/0 · `a05` 28/0 · `a06` 23/0 · `a08` 10/0 · `ver186` 20/0 · `ver182` 44/0 · `ver185` 28/2 (R26/R27, come sempre) · `a07` 62/2 (i due voluti della ver196 su BETA). In `a07` l'attesa della targhetta accettava solo «ver1xx»: ora `ver\d+` (aggiornata, non aggirata). `ver184` non rieseguito (serve il banco comune 8344). Dati veri (backup del 19/11): 57 schede-mese su 217 con C e Risultato diversi di al massimo 0,004 h, Tetto e `cedOre` identici, nessun €/h diverso a due decimali.

**21/11/2026, ver199** (lettere A…G, casella D, «COSA DEVE RISULTARE IN E»): `ver199` 29/0 · `ver197` 15/0 · `ver196` 17/0 · `ver195` 6/0 · `ver194` 37/0 · `a01` 32/0 · `a02` 50/0 · `a03` 27/0 · `a04` 30/0 · `a05` 28/0 · `a06` 23/0 · `a08` 10/0 · `ver186` 20/0 · `ver182` 44/0 · `ver185` 28/2 (R26/R27, come sempre) · `a07` 62/2 (i due voluti della ver196 su BETA). La prima esecuzione di `a07` aveva trovato la casella D a 30px (sotto i 32): portata a 34. Attese aggiornate, non aggirate: `a02` legge G con `.foot-teor:not(.foot-noner)`, `ver197` accetta «NON ER», `a07` riporta A/B/C/E/G alle diciture di prima e toglie D, F e la riga vuota di «COSA DEVE RISULTARE IN E». (La ver198 fu annullata: niente risultati suoi.)

**20/11/2026, ver197** (capsula «Devi riempire ancora per», linguette E/NE): `ver197` 15/0 · `ver196` 17/0 · `a02` 50/0 · `a01` 32/0 · `a06` 23/0 · `ver182` 44/0 · `ver186` 20/0 · `ver185` 28/2 (R26/R27, come sempre) · `a07` 62/2 — normalizzazione estesa alle scritte nuove; i due falliti sono **voluti della ver196** su BETA (ASS.ING del 12 compensata: nel riquadro «+1,667 h da pagare in più» invece di «mancano 1,500», e €/h 105,56 → 105,58). La prima esecuzione aveva trovato le sigle E/NE della riga di spiegazione a 11px fuori dalla griglia: portate a 12,5px.

**20/11/2026, ver196** (ASS.ING/ASP 0h a quota piena): `ver196` 17/0 · `ver195` 6/0 · `ver194` 37/0 · `a06` 23/0 · `a02` 50/0 · `a05` 28/0 · `a01` 32/0 · `a03` 27/0 · `a04` 30/0 · `a08` 10/0. Nessuna cella ASS.ING/ASP 0h nei dati veri (backup del 19/11).

**20/11/2026, ver195** (mai ore su AN nel report paghe): `ver195` 6/0 · `ver194` 37/0 · `a06` 23/0 · `a02` 50/0.

**20/11/2026, ver194** (ore anche a parole nei report A4): `ver194` 37/0 · `a06` 23/0 (A06.02/03/06/07/10 aggiornati, A06.03b nuovo) · `a01` 32/0 · `a02` 50/0 · `a03` 27/0 · `a04` 30/0 · `a05` 28/0 · `a07` 64/0 · `a08` 10/0 · `ver182` 44/0 · `ver186` 20/0 · `ver185` 28/2 (R26/R27: il TS vecchio, già superati dalla ver189).

**20/11/2026, ver192** (l'operatore che entra in Fogli ore non viene più buttato fuori): `a01` 32/0 · `ver187` 32/0 · `ver189` 34/0 · `ver184` 52/13 (i 13 sono i controlli del report vecchio, sostituiti da `ver189`) · interconnessioni `ic-01-b8` 11/11 e `ic-02-b8b-sessione` 9/9 nel repo USOINT.

**20/11/2026, ver191** (totali «centesimi (ore,minuti)»): `ver189` 34/0 · `a02` 50/0 · `a04` 30/0 · `a06` 22/0 · `a07` 64/0.

**20/11/2026, ver190**: righe in calce del Report storico in ore,minuti (Q16 di `ver189.cjs`); `a01` 32/0 · `a02` 50/0 · `a06` 22/0 · `ver189` 28/0.

**20/11/2026, ver189** (report in ore,minuti, tetto 13 h sul permesso, conferme sulle ✕, autore «Christian»): `a01` 32/0 · `a02` **50/0** (A02.35 ora superato) · `a03` 27/0 · `a04` **30/0** (A04.27 ora superato) · `a05` 28/0 · `a06` 22/0 (A06.06/08/10 aggiornati al formato nuovo) · `a07` 64/0 · `a08` 10/0 · `ver186` 20/0 · `ver187` 32/0 (targhetta letta dal file) · `ver189` 27/0.

La batteria storica (circa 40 script fino alla ver181) è andata persa con il contenitore il 15-19/11/2026:
va ricostruita qui, un pezzo alla volta.
| `a00-comune.cjs` | funzioni comuni agli script a01…a08 (seme inventato, PIN, cattura dei file) | — |
| `a01-accesso-viste.cjs` … `a08-ritest-storici.cjs` | collaudo di Livello A del 19/11/2026: accesso e viste, Tabellone, dati/backup/import, Anagrafica, Costo orario, report ed export, grafica e non regressione, ritest ver176-183. Accettano `ver182` come argomento per il confronto | 32/32 · 47/50 · 26/27 · 26/30 · 27/28 · 22/22 · 64/64 · 10/10 (i falliti sono difetti preesistenti, identici sulla ver182) |

## ver210 (23/11/2026, sul ramo di lavoro)

`ver210.cjs` (banco comune 8340 con finta Firebase; confronto con la ver209 in `/dip209/`, fatta con `localizza.py` su
`git show <commit ver209>:index.html`): le letture da Fogli ore valgono 5 minuti e poi si rifanno; rilettura caduta = dati di prima.
Esito **13/0**. `ver187.cjs 8340` 32/0.

**25/11/2026, collaudo integrale** — `rigenera.py <verN>` prende ora l'**ultimo** commit che contiene quella versione (la stesura finale), non il primo che la introduce: la ver208 ha due commit e con il primo («in prova») `ver209.cjs` S05 falliva per un confronto sbagliato (16/1 → 17/0 con la copia giusta). `ver187.cjs` gira sul banco comune passando la porta: `node collaudo/ver187.cjs 8340` (32/0).

- `ver211.cjs` (ver211, 29/11/2026, banco comune 8340): il 4 ottobre festivo solo dal 2026 (festivitaSet, isRosso, festività del 2025 una in meno nel Costo orario, 2026 identico). Confronto con la ver210 in `/dip210/`. **7/0**.
- **ver212** (01/12/2026): la pastiglia «Chiede ferie/permessi a completamento» col «+» blu elettrico invece della busta. `ver187.cjs 8340` **32/0** (V01 ora pretende «+ Chiede…» e il «+» `rgb(0, 51, 255)`).
- `ver217.cjs` (ver217, 02/12/2026, banco 8300, prima `python3 collaudo/rigenera.py ver216`): nel report paghe la cella del giorno con MAL 0h senza ore; schema e totali identici alla ver216. **10/0**. Da qui `ver216.cjs` V09 fallisce di proposito.
- `ver216.cjs` (ver216, 02/12/2026, banco 8300, prima `python3 collaudo/rigenera.py ver215`): report PDF A4 per le paghe con «di cui ore lavorate ordinarie», «straordinarie/extra», «Assenze giustificate», «MAL 0h (non pagare)» e AN in una pastiglia grigiolina; numeri identici alla ver215. **13/0**.
- `ver215.cjs` (ver215, 02/12/2026, banco 8300, prima `python3 collaudo/rigenera.py ver214`): linguette in una riga sola con l'anno sotto il mese, la fila che porta in vista il mese aperto sul telefono, voce «TRATTENERE ACCONTO/ANTICIPO NETTI» nelle note. **21/0**.
- `ver214.cjs` (ver214, 02/12/2026, banco 8300, prima `python3 collaudo/rigenera.py ver213`): nome del dipendente a 32px col mese subito sotto, riquadro «COSA DEVE RISULTARE IN E» più piccolo e tenue; totali E · F · F1 Senza ER · F2 · G (ex H), riga «Senza ER». **18/0**. Dalla ver214 il selettore di F2 è `.foot-teor:not(.foot-noner):not(.foot-f1)` (aggiornato in `a02`, `ver197`-`ver204`).
- `ver213.cjs` (ver213, 02/12/2026, banco 8300, prima `python3 collaudo/rigenera.py ver212`): capsula tolta, ore dichiarate sulla riga di E) con «✓ torna» / «✗ non torna» in rosso, guida «Ore che NON erodono», riga «Servizio chiuso (non erode)», linguette dei mesi ferme sul computer. **28/0**. Dalla ver213 `ver197` e `ver199` falliscono di proposito (capsula e linguetta cliccabile tolte); aggiornati `a02` A02.24/25, `a07` (novità tolte prima del confronto), `ver204` T03/T09.

**01/12/2026, collaudo integrato (ver212)**: `a01` 32/0 · `a02` 50/0 · `a03` 27/0 · `a04` 30/0 · `a05` 28/0 · `a06` 23/0 · `a07` **64/0** · `a08` 10/0 · `ver203` 19/0 · `ver204` 24/0 · `ver206` 23/0 · `ver208` 29/0 · `ver209` 17/0 · `ver210` 13/0 · `ver211` **7/0** · `ver187` 32/0. ⚠️ Attese invecchiate aggiornate, non aggirate: in `a07` (A07) la data della targhetta ora vale per qualunque mese (prima solo «nov26»); in `ver211` (F01) la versione si legge dal file.

**02/12/2026, ver218** (verdetto «torna / non torna» col conguaglio dei mesi prima, pastiglia del conguaglio sulla riga di E): `ver218.cjs` **17/0** (`python3 collaudo/rigenera.py ver217`; argomento facoltativo: cartella per le anteprime PNG). `a07` aggiornato: la pastiglia «Conguaglio: …» si toglie prima del confronto dei testi.
**02/12/2026, ver221** (giornate EXF e permessi orari EXF in una sola riga «di cui EXF» nello schema del report paghe e nel riquadro «Da inserire a cedolino»): `ver221.cjs` **20/0** (`python3 collaudo/rigenera.py ver220`; argomento facoltativo: cartella per il PNG). Batteria a zero falliti; `ver209` S06 (ottobre) fallisce di proposito: stesse ore, cambia solo l'ordine delle righe (EXF orario fra le assenze, prima di MAL).

**02/12/2026, ver220** («⤢ Adatta larghezza» che resta acceso, intestazione avorio e verde): `ver220.cjs` **22/0** (`python3 collaudo/rigenera.py ver219`; argomento facoltativo: cartella per i PNG).

**02/12/2026, ver219** (F, F1 e F2 su una riga, compatti): `ver219.cjs` **8/0** (`python3 collaudo/rigenera.py ver218`; argomento facoltativo: cartella dove salvare i PNG). `ver214` L01 aggiornato (F, F1, F2 dentro `.f-riga`).

**02/12/2026, collaudo integrato** (Fogli ore rev 28 · Collaboratori rev 28 · Dipendenti ver221 · USOINT ver162 · integrata rev 8): batteria Dipendenti 25 script a zero falliti. ⚠️ **Due attese riallineate, non aggirate**: `ver209.cjs` S06 confronta i numeri di ogni schema **ordinati** (dalla ver221 la riga EXF può cambiare posto: stessi numeri) → **17/0**; `ver216.cjs` V09 pretende che rispetto alla ver215 manchino **esattamente** i 3 numeri delle celle MAL 0h (ver217) e nient'altro → **13/0**. Da qui non falliscono più di proposito.

**03/12/2026, ver222** (riquadro «Conguaglio ore»: «Da pagare» grigiolino col saldo azzerato, rosso tenue se non soddisfatto; pastiglie tutte a 14px, esito a 16px): `ver222.cjs` **34/0** (`python3 collaudo/rigenera.py ver221`; argomento facoltativo: cartella per i PNG). Seconda parte: cella delle ore dichiarate a 22px e 2 decimali; credito rosso tenue, negativo viola morello, pari verde in Conguaglio ore, Risultato del mese, verdetto «non torna», Query Straordinario. Terza parte: tolta la casella D; «COSA DEVE RISULTARE IN E» = ore dichiarate + conguaglio. Attese aggiornate: `ver213` V04/V07, `ver204` T04, `ver214` V04.

**03/12/2026, ver223** (semaforo del Tetto annuo: verde disponibili, ambra quasi finito, rosso superato): `ver223.cjs` **15/0** (`python3 collaudo/rigenera.py ver222`; argomento facoltativo: cartella per i PNG).
- `ver224.cjs` (ver224, 03/12/2026, banco comune 8340 con `/dip223/` = ver223 passata da `localizza.py`): riquadro «📋 Totale ore mese da Fogli ore» al posto della riga del confronto, totale + una riga per servizio. **22/0**. Aggiornati `ver187` V07 e, nel repo USOINT, `ic-01-b1` e `ic-01-b5`.
- `ver237.cjs` (ver237, 13/12/2026, `python3 collaudo/rigenera.py ver236`; JSZip servita in `lib/`): lettere con modelli Word INVENTATI: Contratto con livello e ore alla data di stipula, segnaposto scritti in modi diversi, campi vuoti e segnaposto sconosciuti con la domanda prima di scaricare, avviso sul modello di serie. **15/0**.
- `ver236.cjs` (ver236, 11/12/2026, banco 8300 con `/ver235/`): «📎 Carica prospetto TFR (PDF)», «✔ Verifica incongruenze», «🧭 Chiudi il mese». Prima: `node collaudo/genera-prospetto-tfr.cjs` (prospetti INVENTATI in `out/`: dicembre ruotato con due sezioni, dicembre dritto, novembre). **44/0**.
- `ver235.cjs` (ver235, 09/12/2026, banco comune 8340 con `/dip234/` = ver234 passata da `localizza.py`): nel riquadro «📋 Totale ore mese da Fogli ore» righe di assenze, permessi orari e chiusura del mese sullo sfondo del colore del lavoratore, titolo incorniciato. **24/0**. Aggiornati `ver224` (V05) e `ver228` (W06).
- `ver234.cjs` (ver234, 08/12/2026, `python3 collaudo/rigenera.py ver233`): «NOTE DEL MESE» sotto lo schema di ogni persona nel report paghe; numeri e giorni identici alla ver233, due persone per foglio. **12/0** (argomento facoltativo: cartella per i PNG).

**10/12/2026, collaudo integrato (ver235)**: banco 8300 rigenerato e banco comune 8340. `a01` 32/0 · `a02` 50/0 · `a03` 27/0 · `a04` 30/0 · `a05` 28/0 · `a06` 23/0 · `a07` 64/0 · `a08` 10/0 · `ver187` 32/0 · `ver203` 19/0 · `ver204` 24/0 · `ver206` 23/0 · `ver208` 29/0 · `ver209` 17/0 · `ver210` 13/0 · `ver211` 7/0 · `ver213` 28/0 · `ver214` 18/0 · `ver215` 21/0 · `ver218` 17/0 · `ver219` 8/0 · `ver220` 22/0 · `ver221` 20/0 · `ver222` 34/0 · `ver223` 15/0 · `ver224` 22/0 · `ver225` 16/0 · `ver226` 18/0 · `ver227` 19/0 · `ver228` 18/0 · `ver229` 12/0 · `ver230` 17/0 · `ver231` 13/0 · `ver232` 16/0 · `ver234` 12/0 · `ver235` 24/0 (36 script, 798/0). ⚠️ `ver203` e `ver204` girati in fila con altre batterie si fermavano prima di entrare (pagina non ancora pronta dopo 4,5 s, macchina carica): rieseguiti da soli 19/0 e 24/0. ⚠️ `ver206` **aggiornato, non aggirato**: dalla ver232 la Query «🎯 Massimali» si apre senza persona scelta, quindi lo script tocca il nome nella pulsantiera (ALFA, poi BETA) invece della tendina (Z10 e Z12). Dati veri (backup del 04/12, ver231): `vfa/app.cjs` + `vfa/ric.cjs` su ver235, 226 schede-mese, **0 differenze** fra app e ricalcolo indipendente, massimali identici.

## ver238 (13/12/2026): Excel nello standard A4

`ver238.cjs` (banco 8300, `python3 rigenera.py ver237` prima): i nove Excel (mese, Costo orario, Riepiloghi, Anagrafica, cinque Query) generati con la
ver237 e con la ver238; tutti i numeri e le scritte della ver237 ci sono ancora; A4, una pagina in larghezza, intestazione ripetuta, «Pagina N di M», autore;
LibreOffice → PDF in A4; codici e giorni rossi colorati nel mese; Anagrafica un foglio per sezione. Argomento facoltativo: cartella per le anteprime PNG.
**50/0**. Batteria: `a01`…`a08` 0 falliti (a06 A06.14 aggiornato), `ver234` 12/0, `ver236` 44/0, `ver237` 15/0 (V01, V06: versione letta dal file).

## ver239 (16/12/2026): «💾 Salva» rosso e giallo in alto a destra, etichette e tendine comuni

`ver239.cjs` (banco 8300, `python3 collaudo/rigenera.py ver238` prima; argomento facoltativo: cartella per i PNG): 💾 della testata l'ultimo a destra
della prima riga a 390 · 768 · 1024 · 1280 · 1500 · 1700 px, colori misurati (#e10600/#ffe600 utilizzabile, #e5e7eb/#9ca3af spento) in testata e nelle
barre di Anagrafica e Costo orario; etichette nuove («Qualifica / ruolo», «Ambito di lavoro», «Struttura (nome istituto / centro)», «Comune e indirizzo»);
elenchi esatti di qualifica (18 + «ALTRO…»), ambito (7 + «ALTRO…») e livello (13); «ALTRO…» col testo salvato col 💾 e ritrovato ricaricando; valori di
prima fuori elenco non persi; livello «D2» salvato come stringa; «Nuovo livello» della trasformazione in tendina; Costo orario identico alla ver238;
intestazioni nuove nell'Excel dell'Anagrafica; 390 px senza scorrimento laterale. **41/0**.
Batteria (banco 8300, storia git completa con `git fetch --unshallow` per le copie di confronto): `a01` 32/0 · `a02` 50/0 · `a03` 27/0 · `a04` 30/0 ·
`a05` 28/0 · `a06` 23/0 · `a07` 64/0 · `a08` 10/0 · `ver213` 28/0 · `ver214` 18/0 · `ver215` 21/0 · `ver216` 13/0 · `ver217` 10/0 · `ver218` 17/0 ·
`ver219` 8/0 · `ver220` 22/0 · `ver221` 20/0 · `ver222` 34/0 · `ver223` 15/0 · `ver229` 12/0 · `ver230` 17/0 · `ver231` 13/0 · `ver232` 16/0 ·
`ver234` 12/0 · `ver236` 44/0 (prima `node collaudo/genera-prospetto-tfr.cjs`) · `ver237` 15/0 · `ver238` 50/0; banco comune 8340: `ver224` 22/0 ·
`ver225` 16/0 · `ver226` 18/0 · `ver227` 19/0 · `ver228` 18/0 · `ver235` 24/0 · `ver187` V00-V26 superati (il confronto finale con la ver186 non parte:
la copia `/dip186/` del banco comune resta sulla schermata di accesso; non è un controllo della ver239).
⚠️ Attese aggiornate, non aggirate: `a04` (etichetta «Struttura (nome istituto / centro)», «Nuovo livello» scelto dalla tendina), `a07` (le tendine
dell'Anagrafica si nascondono in tutte e due le versioni prima di confrontare il testo, le quattro etichette nuove si riportano alle vecchie, il «💾 Salva»
si toglie dal confronto della testata), `ver238` (versione nel nome dei file letta dal file; le quattro intestazioni nuove dell'Excel dell'Anagrafica).

**ver239, seconda parte** (16/12/2026, «Tutti i Salva», «Stesse etichette ovunque»): `ver239b.cjs` (banco 8300, prima `python3 collaudo/rigenera.py ver238`;
argomento facoltativo: cartella per i PNG): confronto con la ver238 (il «Salva» del permesso orario era malva); «Salva» del permesso orario, i quattro
«✔ Aggiungi» dei riquadri dell'Anagrafica (proroga, trasformazione, periodo, massimale) e «✔ Aggiungi questa tabella» del CCNL rossi #e10600 con scritta
#ffe600, bordo 2px #7f0000, 15px, alti ≥40px, e grigiolini #e5e7eb/#9ca3af/#cbd5e1 da spenti; «Annulla» ed «📊 Esporta Excel» non toccati; permesso
(1,5 h EXF), proroga, trasformazione (D3) e tabella CCNL che si salvano ancora; etichette «Data avvio / assunzione», «Monte ore settimanali», «Livello di
inquadramento» nel Costo orario, nella Query «In forza» e nei due Excel; «Nuovo livello di inquadramento» e «Nuovo monte ore settimanali» nella
trasformazione; 390 px senza scorrimento laterale; 0 errori. **28/0**.
Batteria rieseguita sulla seconda parte, tutta a zero falliti: `a01` 32 · `a02` 50 · `a03` 27 · `a04` 30 · `a05` 28 · `a06` 23 · `a07` 64 · `a08` 10 ·
`ver213` 28 · `ver214` 18 · `ver215` 21 · `ver216` 13 · `ver217` 10 · `ver218` 17 · `ver219` 8 · `ver220` 22 · `ver221` 20 · `ver222` 34 · `ver223` 15 ·
`ver229` 12 · `ver230` 17 · `ver231` 13 · `ver232` 16 · `ver234` 12 · `ver236` 44 · `ver237` 15 · `ver238` 50 · `ver239` 41 · `ver239b` 28; banco comune
8340: `ver224` 22 · `ver225` 16 · `ver226` 18 · `ver227` 19 · `ver228` 18 · `ver235` 24. `ver187` non rieseguito (riguarda la chiusura del mese di Fogli
ore, non toccata). ⚠️ Attese aggiornate, non aggirate: `a07` (nel Costo orario e nella Query le etichette nuove si riportano alle vecchie prima del confronto
del testo con la versione di riferimento), `ver238` (le intestazioni nuove degli Excel del Costo orario e di «In forza» si riportano alle vecchie).

**ver240** (16/12/2026, modelli Word compressi e avviso sulla memoria piena): `ver240.cjs` (banco 8300, prima `python3 collaudo/rigenera.py` e
`python3 collaudo/rigenera.py ver239`) **11/0**: ver239 senza compressione e con il messaggio inglese; ver240 modello di contratto, proroga e trasformazione
salvati compressi (6.800 contro 283.200 caratteri), lettera generata dal modello compresso, memoria riempita fino in fondo con dati finti «Collaboratori» →
avviso in italiano col peso del modello e l'occupazione per app, modello e dati di prima intatti, avviso anche a video dall'Anagrafica, 0 errori.
Batteria rieseguita: `ver237` 15 · `ver238` 50 · `ver239` 41 · `ver239b` 28 · `a01` 32 · `a04` 30 · `a06` 23 · `a07` 64, zero falliti.

**ver241** (16/12/2026, graffe staccate da Word e nomi dei segnaposto di Titolari nella lettera del Contratto): `ver241.cjs` (banco 8300, prima
`python3 collaudo/rigenera.py` e `python3 collaudo/rigenera.py ver240`) **25/0**: ver240 con un modello INVENTATO coi nomi di Titolari lascia più di 20
segnaposto e chiede; ver241 nessuno e nessuna domanda; graffe staccate da Word riattaccate; persona, date «con articolo», tempo
determinato e indeterminato (conclusione vuota senza domanda), FULL TIME, «PART TIME VERTICALE CON SOSPENSIONE RETRIBUTIVA MESI DI LUGLIO E AGOSTO», orario
dalle celle, paga e fogli ore (anche 11 e 10), Milano, crocette, corso GDPR; senza orari la domanda nomina FRASE_ORARIO; modello coi nomi di prima identico
alla ver240; sezione «Lettera del contratto» in Anagrafica con la tendina giallina salvata col 💾; 0 errori.
Batteria rieseguita: `ver237` 15 · `ver238` 50 · `ver239` 41 · `ver239b` 28 · `ver240` 11 · `a01` 32 · `a04` 30 · `a06` 23 · `a07` 64, zero falliti. Attesa aggiornata, non aggirata: `a07` toglie la sezione nuova «Lettera del contratto» prima del confronto dei testi.

**ver242** (17/12/2026, «Salva» in alto a destra del suo riquadro, «Annulla» in fondo morello con scritta gialla): `ver242.cjs` (banco 8300, prima
`python3 collaudo/rigenera.py ver241`; argomento facoltativo: cartella per i PNG) **39/0**: confronto con la ver241 (là «Salva» del permesso in fondo e «Annulla»
grigio); «Salva» del permesso nella riga del titolo, «✔ Aggiungi» di proroga, trasformazione, periodo del monte ore e massimale in alto a destra del loro
riquadro `.form-agg` e sopra tutte le caselle, «✔ Aggiungi questa tabella» a destra del titolo «Carica una tabella nuova», «💾 Salva» delle barre di
Anagrafica e Costo orario ultimo a destra; rosso #e10600/#ffe600, «Annulla» morello #5b2a6b/#ffe600 bordo #3b1846, grigiolini da spenti; «Annulla» chiude
senza scrivere (scheda in archivio identica, 💾 spento); permesso 1,5 h EXF, proroga, trasformazione D3, periodo 20 h, massimale 300 e tabella CCNL registrati
ancora; 390px senza scorrimento laterale; 0 errori.
Batteria rieseguita: `a01` 32 · `a02` 50 · `a03` 27 · `a04` 30 · `a05` 28 · `a06` 23 · `a07` 64 · `a08` 10 · `ver237` 15 · `ver238` 50 · `ver239` 41 ·
`ver239b` 28 · `ver240` 11 · `ver241` 25, zero falliti. ⚠️ Attese aggiornate, non aggirate: `a02` (A02.32-A02.35) e `ver239b` (P01) cercano il «Salva» del
permesso per testo invece che come ultimo pulsante in fondo; `a07` toglie il «💾 Salva» delle barre di Anagrafica e Costo orario da tutte e due le versioni
prima del confronto del testo (ha solo cambiato posto).

**ver243** (18/12/2026, colori dei pulsanti come USOINT ver187: Excel verde RAL 6037, Word blu RAL 5005, cancellare rosso #960018, gli altri tortora con
scritta morello): `ver243.cjs` (banco 8300, prima `bash collaudo/prepara-banco.sh ver242`; argomento facoltativo: cartella per i PNG) **24/0**: confronto con la
ver242 (là nessun `data-col`); scritte dei pulsanti identiche nel Tabellone e in Anagrafica; larghezze dei pulsanti della testata identiche e 💾 Salva nella
prima riga; Excel e «⬆ Importa» verdi, Contratto / Proroga / Trasformazione e «Aggiorna modello» blu, Svuota mese, 🗑 e ✕ del massimale rossi, gli altri
tortora; Salva, «Pubblica i residui», «Adatta larghezza» acceso, linguette, zoom, nomi, quadratini dei colori e tipi di Query come prima; contrasti (bianco sul
verde RAL 6037 4,44:1, colore scelto da Christian); Svuota mese chiede ancora conferma; l'Excel del mese si scarica ancora; 390px; 0 errori.
Batteria rieseguita: `a01` 32 · `a02` 50 · `a03` 27 · `a04` 30 · `a05` 28 · `a06` 23 · `a07` 64 · `a08` 10 · `ver237` 15 · `ver238` 50 · `ver239` 41 ·
`ver239b` 28 · `ver240` 11 · `ver241` 25 · `ver242` 39, zero falliti. Nessuna attesa da aggiornare.

**ver251** (22/12/2026, Christian: «Sì, chiama i pulsanti in modo chiaro»; nomi nuovi dei tre report paghe): `ver251.cjs` **14/0** (banco
`bash collaudo/prepara-banco.sh ver250`; i tre PDF identici alla ver250, titolo della finestra, nomi dei file, testata a 390 · 1280 · 1500 · 1920 · 2400px). Pulsanti cercati
coi nomi nuovi in `a01`, `a06`, `ver183`, `ver184`, `ver185`, `ver189`, `ver194`, `ver195`, `ver196`, `ver208`, `ver209`, `ver216`, `ver217`, `ver221`, `ver234`;
`ver243`/`ver245` riportano i nomi ai vecchi prima del confronto. `ver249.cjs`/`ver250.cjs` restano come storia (nomi di allora).

**ver250** (22/12/2026, Christian: «Prova col metodo 3»; terzo report paghe con le supplementari prima sui primi giorni della settimana, senza spostare ore):
`ver250.cjs` **33/0** (banco `bash collaudo/prepara-banco.sh ver249`; dati inventati: tutti i giorni da 5 h, giorni da 6 · 4 · 2 · 3 h, MAL + 4 h, sempre 2 h; gli altri due
report identici alla ver249; ordine lun → sab; testata a 390 · 1280 · 1500 · 1920 · 2400px). Batteria: `ver239` 41/0 · `ver243` 24/0 · `ver245` 47/0 · `a01` 32/0 · `a06` 23/0.
⚠️ Attese aggiornate, non aggirate: `ver243`, `ver245` (anche il terzo pulsante si toglie dal confronto). ⚠️ `ver249.cjs` S03 ora fallisce di proposito (nome del file con «ver249»).

**ver249** (22/12/2026, Christian: «Crea un secondo pulsante report paghe con questo sistema»; secondo report paghe con le supplementari spalmate in proporzione):
`ver249.cjs` **30/0** (banco `bash collaudo/prepara-banco.sh ver248`; dati inventati: 10 giorni uguali da 5 h, giorni da 6 e 4 h, supplementari oltre le eccedenze,
nessuna supplementare; il report di prima identico alla ver248; 390 · 1280 · 1500px). Batteria: `ver239` 41/0 · `ver242` 39/0 · `ver243` 24/0 · `ver245` 47/0 ·
`ver221` 20/0 · `ver216` 13/0 · `ver234` 12/0 · `a01` 32/0 · `a06` 23/0 · `a07` 64/0. ⚠️ Attese aggiornate, non aggirate: `ver243` (il pulsante nuovo si toglie dal
confronto; sotto i 1900px il «PIN» va nella seconda riga, il 💾 resta nella prima), `ver245` (pulsante nuovo tolto dal confronto), `a01` (pulsante cercato col nome
esatto). ⚠️ `ver208` non gira: chiede il banco `/ver207/`, non più presente (nessun legame con la ver249).

**ver248** (21/12/2026, Christian: «fai tutto e porta su main»; scadenza «//» a tempo indeterminato nella lettera di variazione): `ver248.cjs` **17/0** (banco `bash collaudo/prepara-banco.sh ver247`;
con `MODVERO=` il modello ver3 dallo scratchpad: nessun segnaposto rimasto). `ver237` 15/0 · `ver240` 11/0 · `ver241` 25/0 · `ver246` 17/0. ⚠️ `ver247.cjs` W09 fallisce di proposito (aspetta la scadenza vuota).

**ver247** (21/12/2026, Christian: «ok ver 247», segnaposto del modello di variazione): `ver247.cjs` **17/0** (banco `bash collaudo/prepara-banco.sh ver246`):
lettera «📄 Trasformazione» con un modello INVENTATO che ha gli stessi 15 segnaposto del modello di variazione di Christian (ver246: 13 nomi rimasti); BETA tempo
determinato passato a indeterminato (tipo prima della variazione, scadenza originaria, domicilio, «La Lavoratrice», firma), GAMMA indeterminato (scadenza vuota senza
domanda, residenza, testo scritto a mano, «Il Lavoratore»), ALFA senza sesso; modello coi nomi di prima identico alla ver246. Con `MODVERO=<docx> OUT=<cartella>`
prova anche il modello vero (solo nello scratchpad) e salva le lettere di prova. Batteria: `a01` 32 · `a04` 30 · `a06` 23 · `ver237` 15 · `ver240` 11 · `ver241` 25 ·
`ver245` 47 · `ver246` 17, zero falliti.

**ver246** (21/12/2026, Christian: «fai lo stesso in dipendenti», cioè i servizi già registrati proposti mentre si scrive): `ver246.cjs` **17/0** (banco
`bash collaudo/prepara-banco.sh ver245`): suggerimenti sulla casella «nome del servizio» del massimale (voci dei massimali di tutti i dipendenti, Listino e schede
di Collaboratori nello stesso browser, senza doppioni, in ordine alfabetico), stessi pulsanti e larghezza della ver245, 💾 in alto a destra, servizio scelto salvato
solo col 💾, dati di Collaboratori non toccati, 390px. Con `PNG=<cartella>` salva l'anteprima del riquadro. Batteria a zero falliti: `a01` 32 · `a02` 50 ·
`a03` 27 · `a04` 30 · `a05` 28 · `a06` 23 · `a07` 64 · `a08` 10 · `ver213` 28 · `ver218` 17 · `ver224` 22 · `ver227` 19 · `ver230` 17 · `ver231` 13 · `ver232` 16 · `ver234` 12 ·
`ver235` 24 · `ver236` 44 · `ver237` 15 · `ver238` 50 · `ver239` 41 · `ver239b` 28 · `ver240` 11 · `ver241` 25 · `ver242` 39 · `ver243` 24 · `ver244` 15 · `ver245` 47
(`ver224` e `ver227` girano sul banco comune 8340: rifarne la copia di `dip` con `localizza.py` prima di lanciarle).

**ver245** (19/12/2026, Christian: icone sui pulsanti tortora): `ver245.cjs` **47/0** (banco `bash collaudo/prepara-banco.sh ver244`): Tabellone, Riepiloghi, Anagrafica,
Costo orario, Query a 1500 e 390px; stessi pulsanti salvo le icone, stessi colori, solo i tortora fuori dalle griglie cambiano, larghezza identica, nessuna icona doppia.

**ver244** (18/12/2026, Christian: «Annulla, se presente, sia sempre morello»): `ver244.cjs` (banco 8300, prima `bash collaudo/prepara-banco.sh ver243`) **15/0**:
confronto con la ver243; scritte e colori di tutti gli altri pulsanti identici nel Tabellone e in Anagrafica; «Annulla» delle finestre Excel e Compila veloce e della
conferma di «🗑 Svuota mese» morello con scritta gialla, largo come prima, che chiude e lascia i dati; l'«Annulla» già morello dei moduli dell'Anagrafica resta `keep`;
contrasto 8,33:1; 390px; 0 errori. Batteria: `a01` 32 · `a02` 50 · `a03` 27 · `a04` 30 · `a05` 28 · `a06` 23 · `a07` 64 · `a08` 10 · `ver237` 15 · `ver238` 50 ·
`ver239` 41 · `ver239b` 28 · `ver240` 11 · `ver241` 25 · `ver242` 39 · `ver243` 24, zero falliti. Nessuna attesa da aggiornare.

## Collaudo integrato del 23/12/2026 (dopo Fase 0 e prime versioni della Fase 1)
`a07`, `ver244`, `ver246`: i tre report paghe (nomi della ver251, due aggiunti nelle ver249/250) esclusi dal confronto con le versioni vecchie, come in `ver243`/`ver245`. Attese aggiornate, non aggirate: 64/0, 15/0, 17/0. `ver250.cjs` resta come storia (cerca i nomi di allora).

## ver252 (24/12/2026, sul ramo): libreria comune v1
Provata con `rendicontazione-usoint/collaudo/int-rev21.cjs` sul banco comune 8340 (serve la copia della ver251 in `comune/.banco/dip251`): D01-D09.
Regressione sulla ver252 (banco 8300, dove la libreria non si carica: prova anche quel caso): vedi il registro del collaudo.

## ver253 (24/12/2026, su `main`): avviso «l'account di Fogli ore non coincide» con Anagrafiche
`ver253.cjs` **13/0** sul banco comune 8340 (serve la ver252 in `comune/.banco/dip252`).

## ver254 (26/12/2026, su `main`): registro delle modifiche e schede create da sole da Anagrafiche
`ver254.cjs` **23/0** sul banco comune 8340 (serve la ver253 in `comune/.banco/dip253`). Batteria a zero falliti: `a01` 32 · `a02` 50 · `a03` 27 · `a04` 30 · `a05` 28 · `a06` 23 · `a07` 64 · `a08` 10 · `ver239` 41 · `ver242` 39 · `ver243` 24 · `ver245` 47 · `ver246` 17 · `ver251` 14.

## ver255 (27/12/2026, doppio clic sul 💾 e libreria comune v3)
- `ver255.cjs` **10/0** (banco comune 8340; confronto con la ver254 in `comune/.banco/dip254`): ver254 col doppio clic 2 righe nel registro; ver255 una
  riga in tre cicli, clic singolo come prima, cloud caduto e poi tornato, scrittura che non risponde (secondo clic ignorato, dopo 12 s il 💾 salva), 0 errori.
- Batteria sulla ver255 a zero falliti: `a01` 32 · `a02` 50 · `a03` 27 · `a04` 30 · `a05` 28 · `a06` 23 · `a07` 64 · `a08` 10 · `ver246` 17 · `ver251` 14 ·
  `ver253` 13 · `ver254` 23. ⚠️ Attese aggiornate, non aggirate: `ver254` W05 (revisione letta dal file) e W13 (si blocca `gestionale-v*.js`: dalla ver255 la
  libreria è la v3).
- Interconnessioni (repo USOINT) sulla ver255: b1 16/0 (+1 parziale come sempre) · b10 26/0 · b2 16/0 (+1 non verificato) · b2b 16/0 · b3 22/0 · b5 12/0 ·
  b6 8/0 · b7 10/0 · b8 11/0 · b9 6/0 · b8b 9/0 · b11 18/0 · b12 25/0 · b13 11/0 · **b14 28/0** (prima 24/4); `int-a01` 22 · `int-rev21` 24 (attesa
  aggiornata: libreria v1, v2 o v3) · `int-rev22` 30 · `int-rev23` 13; `comune-v1` 25 · `comune-v2` 31 · `comune-v3` 17.

## ver256 (30/12/2026, su `main`): residuo ferie e permessi al 31/12, anno per anno
- `ver256.cjs` **36/0** (banco locale 8300, confronto con la ver255: `bash collaudo/prepara-banco.sh ver255`): elenco assente nella ver255; `ferieSaldoAl` ricalcolato a mano
  (13 gg dal cedolino, 22 al 31/12/2026, 19,5 a fine ottobre); Ferie da smaltire con la colonna del riporto (9 → 22), anno con la riga del cedolino («dal cedolino»), fascia di
  aprile; liquidazione di GAMMA 30 → 32,5; senza elenco identico alla ver255; riga aggiunta in ANAGRAFICA a 1500 e 390px (= gg in tutto, bordo verde, meno rifiutato, solo col 💾, ✕ con conferma).
- `ver256b.cjs` **13/0** (banco comune 8340, ver255 in `comune/.banco/dip255`): pastiglia «🏖️ Disponibili a fine ottobre: 11,50 gg» accanto a «+ Chiede ferie/permessi a completamento».
- Batteria sulla ver256 a zero falliti: `a01` 32 · `a02` 50 · `a03` 27 · `a04` 30 · `a05` 28 · `a06` 23 · `a07` 64 · `a08` 10 · `ver236` 44 · `ver242` 39 · `ver243` 24 · `ver245` 47 ·
  `ver246` 17 · `ver251` 14 · `ver253` 13 · `ver254` 23 · `ver255` 10; interconnessioni `ic-04-b12` 25/0 · `ic-01-b10` 26/0. ⚠️ Attese aggiornate, non aggirate: `a04` A04.12 (si preme
  «Aggiungi anno» del riquadro del TFR), `a07` e `ver253` (l'elenco nuovo si toglie prima del confronto dei testi), `ver246` D06 (il secondo «➕ Aggiungi anno» si toglie).

## ver257 (30/12/2026, su `main`): pulsante «🏖️ Residui ferie e permessi al 31/12 (tutti)» accanto al TFR
- `ver257.cjs` **20/0** (banco locale 8300, ver256 in `.banco/ver256` con `python3 collaudo/rigenera.py ver256`): pulsante subito dopo «📎 Carica prospetto TFR (PDF)»,
  resto della pagina identico alla ver256, tabella al 31/12 dell'anno prima, meno rifiutato, conferma che elenca chi cambia, annullo, scrittura solo col 💾, riga tolta svuotandola,
  calcolo della ver256 che la usa, «Niente da inserire», cambio d'anno, 390px, 0 errori.
- Batteria a zero falliti: `a01` 32 · `a04` 30 · `a06` 23 · `a07` 64 · `ver236` 44 · `ver243` 24 · `ver245` 47 · `ver246` 17 · `ver256` 36. ⚠️ Attese aggiornate, non aggirate: `a07`,
  `ver243`, `ver245`, `ver246` (il pulsante nuovo si toglie prima del confronto con le versioni vecchie). Non rieseguite le prove del banco comune (ver253-ver256b, `ic-04-b12`): la ver257
  cambia solo la riga «Azioni su tutti» di ANAGRAFICA e la funzione `onFerieTutti`.

## ver258 (30/12/2026, su `main`): «📎 Carica prospetto ferie (PDF)» accanto al TFR
- PDF di prova INVENTATI: `node collaudo/genera-prospetto-ferie.cjs` → `out/ferie-prova-ratei.pdf` (prospetto dei ratei), `-cedolini.pdf` (cedolini di dicembre), `-vuoto.pdf`.
- `ver258.cjs` **22/0** (confronto con la ver257 in `.banco/ver257`): pulsante subito dopo quello del TFR, lettura di ferie ed ex festività (ultimo numero della riga), ROL ignorato,
  negativi non inseriti, permessi in giorni portati in ore, persona assente «non trovato nel prospetto», conferma e 💾, calcolo della ver256, file sbagliato senza scritture, 390px, 0 errori.
- Batteria a zero falliti: `a01` 32 · `a04` 30 · `a06` 23 · `a07` 64 · `ver236` 44 · `ver243` 24 · `ver245` 47 · `ver246` 17 · `ver256` 36. ⚠️ Attese aggiornate, non aggirate: `ver236` (le caselle
  file PDF sono due: si usa quella del TFR), `a07`, `ver243`, `ver245`, `ver246` (pulsante nuovo tolto dal confronto). `ver257.cjs` resta come storia: prova il pulsante a mano, tolto dalla ver258.
- ⚠️ Non provato col prospetto vero (formato non visto): se non si legge, l'avviso chiede di mandarlo a Claude.

## ver259 (30/12/2026, su `main`): lettura giusta del prospetto ferie di Paghe Infinity
- `ver259.cjs` **10/0** (confronto con la ver258 in `.banco/ver258`): PDF INVENTATO `out/ferie-prova-infinity.pdf` (`genera-prospetto-ferie.cjs`) con le colonne della
  «Situazione ratei di ferie e permessi - Quantita»; ferie dalla colonna TOTALI → Residuo (39,49, non l'ultimo numero 13,49), ex festività in giorni «G» portate in ore
  (BETA 0,33 gg + 0,67 gg = 1,00 gg in tutto; la ver258 dava circa mezza giornata), colonna vuota = 0, prospetto semplice e cedolini come nella ver258.
- Batteria: `ver258` 22 · `ver256` 36 · `ver236` 44 · `a04` 30 · `a07` 64, zero falliti.
- V Formule App (30/12/2026): `vfa/ferie.cjs <backup>` ricalcola da sé il residuo ferie (ferieSaldoAl, con righe al 31/12 inventate) e la liquidazione alla cessazione
  (cessazione inventata al 30/11/2026, più il caso «PROVA SMALTISCE»); trovato e corretto il saldo sommato a pezzi nella liquidazione; `ver259.cjs` V20 lo controlla senza
  dati veri. `vfa/ric.cjs` sul backup del 24/12: 0 differenze.

## ver264 (02/01/2027, su `main` dal 02/01/2027): permessi ex festività in giorni, ferie a 3 decimali, verifica del cambio di monte ore
- Banco: `bash collaudo/prepara-banco.sh ver263`, poi `node collaudo/ver264.cjs [cartella-png]` → **16/0** (persona inventata a 18 h trasformata a 24 h dal 01/07/2026; lo stato
  si scrive in `out/ver264-stato.json`, che si può passare a `vfa/app.cjs` + `vfa/ric.cjs` + `vfa/report.cjs`: 0 differenze).
- `ver256` V61/V65, `ver258` V11/V13/V16, `ver259` V05/V10/V11 falliscono di proposito: scrivono o aspettano i permessi ex festività in ore.

## ver263 (01/01/2027, su `main` dal 01/01/2027: «263 ok»): tolta la riga dell'arrotondamento in fondo a «Totale giorno»
- Banco: `bash collaudo/prepara-banco.sh ver262`, poi `node collaudo/ver263.cjs [cartella-png]` → **27/0**.
- `ver262.cjs` T08/T08b ora falliscono di proposito (aspettano la riga dell'arrotondamento).

## ver262 (01/01/2027, su `main` dal 01/01/2027: «262 ok»): «Totale giorno» solo ore lavorate, arrotondamento e TOTALE DEFINITIVO
- Banco: `bash collaudo/prepara-banco.sh ver261`, poi `node collaudo/ver262.cjs [cartella-png]` → **27/0**.
- `ver261.cjs` T04-T08 ora falliscono di proposito (aspettano l'azzurrino e il permesso sommato al giorno lavorato).

## ver261 (01/01/2027, su `main` dal 01/01/2027: «261 ok»): colonna «Totale giorno» nei report paghe

- Banco: `bash collaudo/prepara-banco.sh ver260`, poi `node collaudo/ver261.cjs [cartella-png]` → **25/0**.
- Sui dati veri (solo nello scratchpad): ottobre, novembre, dicembre 2026 stessi fogli della ver260; 82 tabelle su 82 identiche nelle cinque colonne di prima.
- Rieseguiti: `a01` 32/0 · `a02` 50/0 · `a06` 23/0. Falliscono di proposito (testo del PDF confrontato con versioni vecchie): `ver251` J04-J06, `ver234` N06/N06b, `ver221` V09,
  `ver217` W05-W07, `ver216` V09. Li sostituisce il confronto cella per cella di `ver261` (T10).

## ver260 (30/12/2026, su `main`): etichette del residuo ferie e del TFR nel registro
- `ver260.cjs` **14/0** (banco comune 8340, confronto con la ver259 in `comune/.banco/dip259` fatta con `git show 80a6531:index.html` + `localizza.py`): righe del registro
  calcolate dall'app (`regRighe`) per riga nuova, anno tolto, numero cambiato, TFR, due righe dello stesso anno, dipendente eliminato; senza residuo ferie né TFR righe
  identiche alla ver259; ANAGRAFICA identica; 390px; 0 errori.
- Ripetuta il 02/01/2027 sul backup nuovo (02/01, con il prospetto ferie ricaricato): `ric` 234 schede-mese 0 differenze · `report` 93 tabelle, 2850 giorni, tutto superato ·
  `ferie` 280 residui e 12 liquidazioni 0 differenze. La liquidazione controllata a mano (residuo al 31/12/2025 0,33 gg + 2 h, maturate 30, godute 22 FERIE + 1 EXF + 4 h EXF)
  dà 6,67 giornate come l'app. ⚠️ L'app arrotonda ai centesimi i due pezzi (residuo 0,997 → 1,00 e periodo 5,667 → 5,67) prima di sommarli: 6,67 invece di 6,664, circa 10 centesimi di euro.
- V Formule App versione 3 (02/01/2027, sezioni 16 e 17): `vfa/v3.cjs [backup]` (banco 8300). Migrazione (`migrate`) ripetuta 3 volte sui dati
  vecchi inventati e sul backup vero (solo conteggi), chiavi vecchie «GEN26», date corte, tettoAnnuo, note → voci una volta sola, segni di
  migrazione, import con schema mancante / 99 / file rotto / contenuto rotto; numeri scritti come testo («7.», «4,», «6,5», « 4 ») in
  `parseHour`, `cNum`, `tfrNum`, `foParseMin` e nel `_dipNum` di USOINT; codici distinti (MAL / MAL 0h / ASP 0h), celle non riconosciute,
  mese vuoto ≠ mese con uno 0. Sulla ver264: 34/1. Il fallito (M10) è voluto come segnalazione: se in un archivio ci fossero insieme la chiave
  vecchia «GEN26» e la nuova «2026-01», la vecchia sovrascrive la nuova (nel backup vero del 02/01 le chiavi vecchie sono 0).
