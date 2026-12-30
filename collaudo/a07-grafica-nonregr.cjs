/* A07 — grafica a 390 · 1280 · 1700 px su tutte le viste, e non regressione a video contro la ver182 congelata (dati INVENTATI).
   Prima: bash collaudo/prepara-banco.sh ver182 */
const K=require('./a00-comune.cjs'); const R=K.contatore('a07-grafica-nonregr'); const T=R.T;
/* ver207 (riallineata): il confronto dei TESTI si fa con la versione di confronto RIF (prima la ver182: dalla ver197 alla ver206
   le scritte nuove volute lo facevano cadere sempre). Misure, scritte piccole, comandi e testata restano contro la ver182. */
const RIF=process.env.RIF||'ver206';
const VISTE=[['Tabellone ott 2026','Ott',2026],['Tabellone dic 2025','Dic',2025],['Riepiloghi','rep',2026],['Anagrafica','ana',2026],['Costo orario','costo',2026],['Query personale','query',2026]];
async function giro(br,ver,w){ const {ctx,pg,E}=await K.apri(br,{ver,w}); const out={};
  for(const [nome,t,y] of VISTE){ await K.annoA(pg,y); await K.vai(pg,t); await pg.waitForTimeout(300);
    /* ver232: Anagrafica e Costo orario si aprono senza nessuno scelto; per confrontare la stessa vista si sceglie la prima persona, come apriva la versione di riferimento */
    if ((t==='ana'||t==='costo') && await pg.$('.sceglip')) { await pg.locator(t==='ana'?'.ana-wrap button':'.sceglip ~ *, button',{hasText:'ALFA PROVA'}).first().click(); await pg.waitForTimeout(400); }
    /* ver239: nell'Anagrafica gli elenchi delle tendine (qualifica, ambito, livello) sono nuovi, richiesti da Christian: le tendine si nascondono
       un attimo, in TUTTE E DUE le versioni, prima di leggere il testo (si confronta il resto). Aggiornato, non aggirato. */
    const m=await K.misura(pg); if(t==='ana') await pg.evaluate(()=>document.querySelectorAll('.content select').forEach(s=>{ s.dataset.a07=s.style.display; s.style.display='none'; }));
    const testo=(await pg.locator('.content').innerText()).replace(/\s+/g,' ');
    if(t==='ana') await pg.evaluate(()=>document.querySelectorAll('.content select').forEach(s=>{ s.style.display=s.dataset.a07||''; }));
    out[nome]={m,testo}; }
  const head=await pg.locator('.app-header').innerText(); await ctx.close(); return {out,E,head}; }
(async()=>{ const br=await K.chromium.launch({args:['--no-sandbox']});
  for(const w of [390,1280,1700]){
    const a=await giro(br,'dip',w), b=await giro(br,'ver182',w), c=(w===1280)?await giro(br,RIF,w):null;
    for(const [nome] of VISTE){ const A=a.out[nome].m, B=b.out[nome].m;
      T('A07 '+w+'px '+nome+': nessuno scorrimento laterale', !A.lato, A.SW+'/'+A.W);
      T('A07 '+w+'px '+nome+': scritte <12,5px fuori dalle griglie non aumentate rispetto alla ver182 ('+A.piccole+' vs '+B.piccole+')', A.piccole<=B.piccole, A.esempi.join(' | '));
      T('A07 '+w+'px '+nome+': comandi <32px non aumentati ('+A.bassi+' vs '+B.bassi+')', A.bassi<=B.bassi);
      /* ver199: tolte anche le lettere A) B) C), la casella D) e la riga «COSA DEVE RISULTARE IN E» (vuota).
         ver198: i tre totali E) F) G) si riportano alle diciture di prima (F, nuova, si toglie) e «NON ER» come «NE».
         ver197: si tolgono anche le scritte nuove della ver196/ver197 (riga dell'erosione, capsula «Devi riempire ancora per»,
         pastiglia delle supplementari a cedolino, sigle E/NE davanti alle ore sotto le celle).
         ver185: le ore si scrivono a TRE decimali e due diciture sono cambiate (scelte da Christian il 19/11/2026):
         si riportano le due diciture a com'erano, poi si confrontano le PAROLE identiche e i NUMERI uno per uno, con
         la tolleranza del mezzo centesimo (3,167 contro 3,17). Qualunque altra parola o numero diverso lo fa cadere. */
      /* ver222: tolta la casella D, la riga «COSA DEVE RISULTARE IN E» ha la spiegazione nuova: si toglie come prima. Aggiornato, non aggirato.
         ver215: la voce nuova delle note «TRATTENERE ACCONTO/ANTICIPO NETTI» (richiesta da Christian) si toglie prima del confronto; ver229: anche le due voci del 07/12 (richieste da Christian); ver230: la tendina «7 dicembre (Sant'Ambrogio)» dell'anagrafica.
         ver214: totali E F F1 F2 G (ex E F G H), riga «Senza ER», nome col mese sotto (il mese a destra tolto): si riportano alle diciture
         di prima, F1 (nuovo) si toglie, «Mese anno» si toglie ovunque da tutte e due le parti (cambia solo il posto). Aggiornato, non aggirato.
         ver213: la guida «Ore che NON erodono», la riga «Servizio chiuso» e «Ore dichiarate» spostata accanto a E) sono NUOVE (richieste da
         Christian): si tolgono prima del confronto.
         ver206: il riquadro «🎯 Massimali — consumo mese per mese» dei Riepiloghi e il pulsante «🎯 Massimali» della Query
         personale sono NUOVI (richiesti da Christian): si tolgono prima del confronto, il resto deve restare identico. */
      /* ver227: «E)» e «F2)» nella cella del totale (era «teor.»), la dicitura nuova di C) e le pastiglie dello stato del foglio ore sono NOVITÀ
         richieste da Christian: si riportano alla forma di prima prima del confronto. Aggiornato, non aggirato. */
      /* ver239: le quattro etichette nuove dell'Anagrafica (Christian) si riportano a quelle di prima. Aggiornato, non aggirato. */
      /* ver245: le icone colorate dei pulsanti tortora (Christian) si tolgono da tutte e due le parti, insieme ai simboli che sostituiscono. Aggiornato, non aggirato. */
      const dic0=(t)=>t.replace(/Qualifica \/ ruolo/g,'Ruolo / qualifica').replace(/Ambito di lavoro/g,'Luogo di lavoro').replace(/Struttura \(nome istituto \/ centro\)/g,'Specifica struttura (nome istituto/centro…)').replace(/Comune e indirizzo/g,'Ubicazione / indirizzo').replace(/🧭 Chiudi il mese|📎 Carica prospetto TFR \(PDF\)|(?:✔|✅) Verifica incongruenze/g,'')/* ver236: tre pulsanti nuovi, dichiarati */.replace(/E\)(?=\s*\d)/g,'').replace(/F2\) (?=\d)/g,'teor. ').replace(/ORE CHE DEVONO RISULTARE NEL TOT\. TEORICO MENSILE SECONDO CONTRATTO/g,'ORE CHE DEVONO RISULTARE NEL TOTALE TEORICO MENSILE PER AVERE LE ORE CONTRATTUALI').replace(/✔ Foglio ore compilato e chiuso|✗ Foglio ore NON compilato/g,'').replace(/✎ Foglio ore compilato · mese NON chiuso/g,'Mese non ancora chiuso in Fogli ore').replace(/Conguaglio: (?:nessuno|[+−][\d.,]+ h a (?:credito|debito) del lavoratore)/g,'').replace(/TRATTENERE ACCONTO\/ANTICIPO NETTI/g,'').replace(/HA DIRITTO AL 07\/12 FESTIVO PERCHE' LAVORA IN MILANO/g,'').replace(/NON INSERIRE IL 07\/12 FESTIVO PERCHE' LAVORA FUORI MILANO/g,'').replace(/7 dicembre \(Sant'Ambrogio\)/g,'').replace(/festivo \(lavora a Milano\)/g,'').replace(/giorno normale \(lavora fuori Milano\)/g,'').replace(/Per questa persona il 7\/12 (?:è festivo, come per Milano|si compila come un giorno normale e non conta come festività)\./g,'').replace(/🎯 Ore che NON erodono il massimale: dove si segnano.*?non scendono dal massimale \(G\)\./g,'').replace(/(?:\s*Senza ER)+\s*🚫 Senza ER \(spunta solo se non erode\)/g,'').replace(/F1\) Senza ER: [\d.,]+/g,'').replace(/F\) Totale di tutto ciò che è stato inserito, incluse le assenze retribuite:/g,'F) Tot teorico con NON ER:').replace(/F2\) Totale con erosioni:/g,'G) Tot teorico con ER:').replace(/G\) Ore che paga il finanziatore/g,'H) Ore che paga il finanziatore').replace(/coincide con F2\./g,'coincide con G.').replace(/Differisce da F2 /g,'Differisce da G ').replace(/quindi G = F2\./g,'quindi H = G.').replace(/segnate Senza ER non consumano/g,'spente col clic (servizio chiuso) non consumano').replace(/(?:Gennaio|Febbraio|Marzo|Aprile|Maggio|Giugno|Luglio|Agosto|Settembre|Ottobre|Novembre|Dicembre) \d{4}/g,'').replace(/🎯 Massimali — consumo mese per mese.*?(?=Ore lavorate vs teoriche)/g,'').replace(/🎯 Massimali /g,'').replace(/ORE CHE DEVONO RISULTARE NEL TOTALE TEORICO MENSILE PER AVERE LE ORE CONTRATTUALI/g,'ORE CORRETTE DA DARE').replace(/ore che devono risultare nel totale teorico mensile per avere le ore contrattuali/g,'ore corrette da dare').replace(/🎯 Erosione del massimale:.*?per salvare\./g,'').replace(/🎯 Ore che NON erodono il massimale: dove si segnano.*?non scendono dal massimale \(H\)\./g,'').replace(/(?:\s*(?:chiuso\?|NON ER))+\s*🚫 Servizio chiuso \(non erode\)/g,'').replace(/Ore dichiarate \(uso interno\):/g,'').replace(/Devi riempire ancora per: \+?-?[\d.,]+/g,'').replace(/ · a cedolino supplementari [\d.,]+ h \(le ASS\.ING \/ ASP 0h non si compensano con le ore in più\)/g,'').replace(/\bNON ER\s*(?=\d)/g,'').replace(/\bN?E(?=\d)/g,'').replace(/\b[ABC]\) (?=ORE)/g,'').replace(/D\) ORE LAVORATE DA INSERIRE:/g,'').replace(/COSA DEVE RISULTARE IN E\s*—\s*scrivi (?:D \(ore lavorate da inserire\)|le ore dichiarate \(sulla riga di E\)) per calcolarlo/g,'').replace(/E\) Tot ore inserite a mano:/g,'TOT calcolato:').replace(/F\) Tot teorico con NON ER: [\d.,]+/g,'').replace(/G\) Tot teorico con ER:/g,'TOT teorico (assenze e festività godute erosive + permessi retribuiti):').replace(/\s+/g,' ').replace(/ORE MENSILI/g,'ORE MESE').replace(/ore mensili/g,'ore mese').replace(/ORE DA FAR RISULTARE NEL TOTALE PER AVERE LE ORE CONTRATTUALI/g,'ORE CORRETTE DA DARE').replace(/ORE CONTRATTUALI/g,'ORE MESE').replace(/ore contrattuali/g,'ore mese'); const dic=(t)=>dic0(t).replace(/[\u2190-\u21ff\u2300-\u23ff\u25a0-\u27bf\u2900-\u29ff\u2b00-\u2bff\ufe0f]|[\u{1F300}-\u{1FAFF}]/gu,'').replace(/(^|\s)\+ /g,'$1').replace(/[ \t]+/g,' ').replace(/ ?\n ?/g,'\n');
      const RX=/\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:,\d+)?/g;
      const pezzi=(t)=>({ parole:dic(t).split(RX), numeri:(dic(t).match(RX)||[]).map(x=>parseFloat(x.replace(/\./g,'').replace(',','.'))) });
      /* ver239 (seconda parte): etichette comuni anche nel Costo orario e nella Query (Christian: «stesse etichette ovunque»): si riportano a quelle
         di prima solo in quelle due viste (nell'Anagrafica c'erano già). Aggiornato, non aggirato. */
      const v239=(t)=> nome==='Costo orario' ? t.replace(/Monte ore settimanali/g,'Ore settimanali').replace(/Livello di inquadramento/g,'Livello').replace(/Data avvio \/ assunzione/g,'Assunto il')
                     : nome==='Query personale' ? t.replace(/Livello di inquadramento/g,'Livello').replace(/Data avvio \/ assunzione/g,'Data assunzione')
                     : nome==='Anagrafica' ? t.replace(/Lettera del contratto[\s\S]*?altra prova/i,'').replace(/Residuo ferie e permessi al 31\/12, anno per anno[\s\S]*?tutto resta come prima\./,'').replace(/🏖️ ?Residui ferie e permessi al 31\/12 \(tutti\)|📎 ?Carica prospetto ferie \(PDF\)/,'') : t;   /* ver257: pulsante nuovo accanto al TFR (aggiornato, non aggirato) */   /* ver256: elenco nuovo del residuo ferie e permessi (Christian: «1, il primo. 2, tutti e tre»). Aggiornato, non aggirato. */   /* ver241: sezione nuova «Lettera del contratto» (Christian: «Procedi con b)»). Aggiornato, non aggirato. */
      /* ver242: il «💾 Salva» delle barre di Anagrafica e Costo orario si è spostato in fondo a destra della barra (Christian): si toglie da tutte e
         due le parti prima del confronto, solo in quelle due viste. Aggiornato, non aggirato. */
      const v242=(t)=> (nome==='Anagrafica'||nome==='Costo orario') ? t.replace(/💾 Salva/,'') : t;
      if(w===1280){ const A2=pezzi(v242(v239(a.out[nome].testo))), B2=pezzi(v242(c.out[nome].testo)); let dove='';
        if(A2.parole.length!==B2.parole.length && process.env.DBG){ for(let k=0;k<Math.min(A2.parole.length,B2.parole.length);k++) if(A2.parole[k]!==B2.parole[k]){ console.log('DBGN',nome,JSON.stringify(A2.parole.slice(k,k+2)),'\n   ',JSON.stringify(B2.parole.slice(k,k+2))); break; } }
        if(A2.parole.length!==B2.parole.length) dove='numero di pezzi '+A2.parole.length+' vs '+B2.parole.length;
        else { for(let k=0;k<A2.parole.length && !dove;k++){ if(A2.parole[k]!==B2.parole[k]){ if(process.env.DBG) console.log('DBG',nome,JSON.stringify(A2.parole[k]),'\n   ',JSON.stringify(B2.parole[k])); } if(A2.parole[k]!==B2.parole[k]) dove='parole: «'+A2.parole[k].slice(0,80)+'» vs «'+B2.parole[k].slice(0,80)+'»';
          else if(k<A2.numeri.length && Math.abs(A2.numeri[k]-B2.numeri[k])>0.0051) dove='numero dopo «'+A2.parole[k].slice(-40)+'»: '+A2.numeri[k]+' vs '+B2.numeri[k]; } }
        T('A07 non regressione a video, '+nome+': testo della vista identico alla '+RIF+' (a meno delle novità dichiarate)', !dove, dove); }
    }
    T('A07 '+w+'px zero errori di pagina (ver183)', a.E.length===0, a.E.join('|'));
    if(w===1280){ const ha=a.head.replace(/\s+/g,' '), hb=b.head.replace(/\s+/g,' ');
      /* ver239: il «💾 Salva» si è spostato in fondo alla prima riga (Christian): si toglie da tutte e due prima del confronto. Aggiornato, non aggirato. */
      const nh=x=>x.replace(/💾 Salva/,'').replace(/🖨️ Report paghe:[^💾⬇⬆📊🔑🖨]*/g,'')   /* ver251: nomi nuovi dei report paghe (attesa aggiornata, non aggirata) */.replace(/🖨️ Report PDF A4[^💾⬇⬆📊🔑]*/g,'').replace(/[\u2190-\u21ff\u2300-\u23ff\u25a0-\u27bf\u2900-\u29ff\u2b00-\u2bff\ufe0f]|[\u{1F300}-\u{1FAFF}]/gu,'').replace(/(^|\s)\+ /g,'$1').replace(/ver\d+ · \d+[a-z]{3}\d\d/,'').replace(/🖨️ Report PDF A4[^💾⬇⬆📊🔑]*/g,'').replace(/\s+/g,' ').trim();
      T('A07 testata: rispetto alla ver182 cambiano SOLO targhetta, pulsanti dei report e posto del 💾', nh(ha)===nh(hb), ha+' // '+hb); }
  }
  R.fine(); await br.close(); })().catch(e=>{ console.error(e); process.exit(1); });
