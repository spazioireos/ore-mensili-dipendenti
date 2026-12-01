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
