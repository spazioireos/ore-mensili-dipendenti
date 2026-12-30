/* ver236 (11/12/2026): A1 «📎 Carica prospetto TFR (PDF)», B3 «✔ Verifica incongruenze», B4 «🧭 Chiudi il mese».
   Banco: bash collaudo/prepara-banco.sh ver235 ; prospetti INVENTATI: node collaudo/genera-prospetto-tfr.cjs */
const L=require('./a00-comune.cjs'); const path=require('path');
const R=L.contatore('ver236'); const T=R.T;
const PDF=(n)=>path.join(L.OUT,n);
function stato(){ const s=L.statoBase();
  s.dipendenti[2].ana=Object.assign({},s.dipendenti[2].ana,{tfrFondo:'1.000,00',tfrFondoAnno:'2024'});   // GAMMA: vecchie caselle con il 2024
  s.dipendenti.push({id:'z',nome:'ZETA SENZADATA',oreSett:20,livello:'',tipoContratto:'indeterminato',ana:{cognome:'ZETA',nome:'SENZADATA'}});
  s.dipendenti.push({id:'e',nome:'EPSILON LIQUIDATA',oreSett:18,livello:'D1',tipoContratto:'determinato',scadenza:'30/11/2025',dataAssunzione:'01/06/2025',ana:{cognome:'EPSILON',nome:'LIQUIDATA'}});
  s.dati['2026-10'].c.giorni[20]='pippo';
  return s; }
async function anag(pg){ await L.vai(pg,'ana'); await pg.waitForTimeout(500); }
/* ver258: le caselle file PDF sono due (TFR e ferie): quella del TFR è l'ultima. Aggiornato, non aggirato. */
async function carica(pg,f){ await pg.locator('input[type=file][accept*=pdf]').last().setInputFiles(f); await pg.waitForFunction(()=>{ const b=document.querySelector('.tfr-box'); return b && !/Leggo il prospetto/.test(b.innerText); },null,{timeout:30000}); await pg.waitForTimeout(300); }
const riga=(pg,nome)=>pg.locator('.tfr-tab tbody tr').filter({hasText:nome});
(async()=>{
  const br=await L.chromium.launch();
  // confronto: la ver235 non ha i pulsanti
  { const {ctx,pg}=await L.apri(br,{ver:'ver235',stato:stato()}); await anag(pg);
    T('V00 ver235: nessun «📎 Carica prospetto TFR» né «✔ Verifica incongruenze»', !(await pg.getByText('Carica prospetto TFR').count()) && !(await pg.getByText('Verifica incongruenze').count()));
    await L.vai(pg,'Ott'); T('V00b ver235: nessun «🧭 Chiudi il mese»', !(await pg.getByText('Chiudi il mese').count())); await ctx.close(); }
  const {ctx,pg,E}=await L.apri(br,{stato:stato()});
  T('V01 targhetta '+L.APPV, (await pg.locator('.app-rev').innerText()).includes(L.APPV));
  await anag(pg);
  T('V02 pulsanti in «Azioni su tutti»', (await pg.getByRole('button',{name:/Carica prospetto TFR/}).count())===1 && (await pg.getByRole('button',{name:/Verifica incongruenze/}).count())===1);
  const prima=await L.statoLS(pg);
  // A1
  await carica(pg,PDF('tfr-prova-dic25.pdf'));
  const txt=await pg.locator('.tfr-box').innerText();
  T('V03 riconosciuto: titolo con Dicembre 2025 e 31/12/2025', /Dicembre 2025/.test(txt) && /31\/12\/2025/.test(txt), txt.slice(0,120));
  T('V04 ALFA: due importi da scegliere (5.000,00 e 5.012,50) con l’avviso', (await riga(pg,'ALFA PROVA').locator('input[type=radio]').count())===3 && /5\.000,00/.test(await riga(pg,'ALFA PROVA').innerText()) && /5\.012,50/.test(await riga(pg,'ALFA PROVA').innerText()) && /scegli quale tenere/.test(await riga(pg,'ALFA PROVA').innerText()));
  T('V05 BETA (stesso importo nelle due sezioni): una sola casella, spuntata', (await riga(pg,'BETA PROVA').locator('input[type=checkbox]').isChecked()) && !(await riga(pg,'BETA PROVA').locator('input[type=radio]').count()));
  T('V06 DELTA: nessuna scheda, non si scrive', /nessuna scheda con questo nome/.test(await riga(pg,'DELTA ESTERNA').innerText()));
  T('V07 EPSILON: fondo zero (liquidato)', /fondo zero \(TFR liquidato\)/.test(await riga(pg,'EPSILON LIQUIDATA').innerText()));
  T('V08 tasso del prospetto mostrato: 112,50 su 5.000,00 = 2,25% (ISTAT ≈ 1%)', /112,50 € su 5\.000,00 € = 2,25%/.test(await riga(pg,'ALFA PROVA').innerText()) && /≈ 1%/.test(await riga(pg,'ALFA PROVA').innerText()));
  T('V09 GAMMA, a cavallo di due pagine: 2.345,67, adesso in scheda «—» (le caselle sono del 2024)', /2\.345,67/.test(await riga(pg,'GAMMA PROVA').innerText()) && /—/.test(await riga(pg,'GAMMA PROVA').locator('td').nth(3).innerText()));
  pg._dialoghi=[]; await pg.getByRole('button',{name:/Inserisci le righe spuntate/}).click(); await pg.waitForTimeout(300);
  T('V10 senza scelta per ALFA: avviso che la nomina, niente scritto', (pg._dialoghi||[]).some(d=>/scegli quale importo tenere per: ALFA PROVA/.test(d)) && (await pg.locator('.tfr-box').count())===1);
  await riga(pg,'ALFA PROVA').locator('input[type=radio]').nth(1).check();
  pg._dialoghi=[]; pg._risposta=false; await pg.getByRole('button',{name:/Inserisci le righe spuntate/}).click(); await pg.waitForTimeout(300);
  T('V11 conferma elenca le 3 persone; annullando non cambia niente', (pg._dialoghi||[]).some(d=>/per 3 persone/.test(d) && /ALFA PROVA: 5\.012,50/.test(d) && /BETA PROVA: 300,00/.test(d) && /GAMMA PROVA: 2\.345,67/.test(d)) && (await pg.locator('.tfr-box').count())===1);
  pg._risposta=undefined; await pg.getByRole('button',{name:/Inserisci le righe spuntate/}).click(); await pg.waitForTimeout(500);
  T('V12 messaggio «TFR al 31/12/2025 inserito per 3 persone… 💾»', /TFR al 31\/12\/2025 inserito per 3 persone/.test(await pg.locator('body').innerText()));
  T('V13 prima del 💾 l’archivio non cambia', JSON.stringify(await L.statoLS(pg))===JSON.stringify(prima));
  await pg.locator('.btn-save').first().click(); await pg.waitForTimeout(800);
  const st=await L.statoLS(pg); const tf=(id)=>(st.dipendenti.find(d=>d.id===id).ana||{}).tfrFondi||[];
  T('V14 nei dati: ALFA 2025 = 5.012,50', JSON.stringify(tf('a').map(r=>[r.anno,r.eur]))==='[["2025","5.012,50"]]', JSON.stringify(tf('a')));
  T('V15 nei dati: BETA 2025 = 300,00', JSON.stringify(tf('b').map(r=>[r.anno,r.eur]))==='[["2025","300,00"]]');
  T('V16 GAMMA: il 2024 delle caselle vecchie entra nell’elenco insieme al 2025', JSON.stringify(tf('c').map(r=>[r.anno,r.eur]))==='[["2024","1.000,00"],["2025","2.345,67"]]', JSON.stringify(tf('c')));
  T('V17 ZETA (non nel prospetto) non toccata', !(st.dipendenti.find(d=>d.id==='z').ana||{}).tfrFondi);
  // il Costo orario usa il fondo nuovo
  await L.vai(pg,'costo'); await pg.waitForTimeout(500); await pg.getByRole('button',{name:'ALFA PROVA'}).first().click().catch(()=>{}); await pg.waitForTimeout(700);
  T('V18 Costo orario di ALFA (2026): rivalutazione sul fondo al 31/12/2025 5.012,50 €', /fondo TFR al 31\/12\/2025 5\.012,50 €/.test(await pg.locator('body').innerText()));
  // ricaricando lo stesso file: già uguale
  await anag(pg); await carica(pg,PDF('tfr-prova-dic25-dritta.pdf'));
  T('V19 pagina dritta riconosciuta; ricaricato: BETA e GAMMA «già uguale»', /già uguale/.test(await riga(pg,'BETA PROVA').innerText()) && /già uguale/.test(await riga(pg,'GAMMA PROVA').innerText()) && /già uguale/.test(await riga(pg,'ALFA PROVA').innerText()));
  await pg.getByRole('button',{name:'Annulla'}).first().click();
  await carica(pg,PDF('tfr-prova-nov25.pdf'));
  T('V20 prospetto di novembre rifiutato, niente scritto', /non è quello al 31 dicembre/.test(await pg.locator('.tfr-box').innerText()));
  await pg.locator('.tfr-box button').click();
  await carica(pg,__dirname+'/../index.html').catch(()=>{});
  await pg.locator('input[type=file][accept*=pdf]').last().setInputFiles({name:'x.pdf',mimeType:'application/pdf',buffer:Buffer.from('non sono un pdf')}); await pg.waitForFunction(()=>/Non riesco|Non riconosco/.test((document.querySelector('.tfr-box')||{}).innerText||''),null,{timeout:20000}).catch(()=>{});
  T('V21 file rotto: errore chiaro, niente scritto', /Non ho scritto niente|non ho scritto niente/.test(await pg.locator('.tfr-box').innerText()) && JSON.stringify(await L.statoLS(pg))===JSON.stringify(st));
  await pg.locator('.tfr-box button').click();
  // B3
  const pv=JSON.stringify(await L.statoLS(pg));
  await pg.getByRole('button',{name:/Verifica incongruenze/}).click(); await pg.waitForTimeout(400);
  const vt=await pg.locator('.ver-box').innerText();
  T('V22 B3: manca data di assunzione e livello (ZETA)', /ZETA SENZADATA: manca la data di assunzione/.test(vt) && /ZETA SENZADATA: manca il livello/.test(vt), vt.slice(0,300));
  T('V23 B3: scritta non riconosciuta (GAMMA, ottobre 2026, giorno 20)', /GAMMA PROVA: Ottobre 2026: scritte non riconosciute nei giorni 20/.test(vt));
  T('V24 B3: ore dichiarate mancanti (ottobre e novembre 2026)', /ALFA PROVA: Ottobre 2026: mancano le ore dichiarate/.test(vt) && /ALFA PROVA: Novembre 2026: mancano le ore dichiarate/.test(vt));
  T('V25 B3: codice operatore e aggancio Fogli ore mancanti', /manca il codice operatore/.test(vt) && /non è agganciata a un account di Fogli ore/.test(vt));
  T('V26 B3: nessun «manca il TFR» per chi ce l’ha (ALFA, GAMMA)', !/ALFA PROVA: manca il TFR/.test(vt) && !/GAMMA PROVA: manca il TFR/.test(vt));
  await pg.locator('.ver-riga').filter({hasText:'scritte non riconosciute'}).getByRole('button',{name:'Apri'}).click(); await pg.waitForTimeout(800);
  T('V27 «Apri» porta al Tabellone di Ottobre 2026', /Tabellone Ottobre 2026/.test(await pg.locator('.monthstrip').innerText()));
  T('V28 B3 non scrive niente', JSON.stringify(await L.statoLS(pg))===pv);
  // B4
  await pg.getByRole('button',{name:/Chiudi il mese/}).click(); await pg.waitForTimeout(400);
  let ct=await pg.locator('.chm-box').innerText();
  T('V29 B4: 9 passi, Fogli ore «non verificabile» in locale', (await pg.locator('.chm-passo').count())===9 && (await pg.locator('.chm-passo.nv').count())===1, ct.slice(0,200));
  T('V30 B4: celle da sistemare (GAMMA giorno 20) e dichiarate mancanti (ALFA, BETA, GAMMA)', /GAMMA PROVA: scritte non riconosciute nei giorni 20/.test(ct) && /ALFA PROVA: manca la casella/.test(ct) && /BETA PROVA: manca la casella/.test(ct));
  // dichiarate di ALFA = E (non torna col conguaglio? statoBase senza saldo prima) 
  const eA=await L.carta(pg,'ALFA PROVA').locator('.foot-tot b').first().innerText();
  await L.carta(pg,'ALFA PROVA').locator('.dich-grp input').fill(eA.replace(/\./g,'')); await L.carta(pg,'ALFA PROVA').locator('.dich-grp input').blur(); await pg.waitForTimeout(500);
  await L.carta(pg,'BETA PROVA').locator('.dich-grp input').fill('1'); await L.carta(pg,'BETA PROVA').locator('.dich-grp input').blur(); await pg.waitForTimeout(500);
  ct=await pg.locator('.chm-box').innerText();
  T('V31 B4: ALFA non più fra le mancanti; BETA «non torna» con le ore che mancano/in più; salvataggio ⚠', !/ALFA PROVA: manca la casella/.test(ct) && /BETA PROVA: nel Tabellone ci sono [\d.,]+ h in più/.test(ct) && /ci sono modifiche non salvate/.test(ct), ct.slice(0,600));
  await pg.locator('.chm-passo').filter({hasText:'Modifiche salvate'}).getByRole('button').click(); await pg.waitForTimeout(800);
  T('V32 B4: 💾 dal passo → salvato ✅', (await pg.locator('.chm-passo.ok').filter({hasText:'Modifiche salvate'}).count())===1);
  const dl=await L.scarica(pg,()=>pg.locator('.chm-passo').filter({hasText:'Report PDF'}).getByRole('button').click());
  T('V33 B4: report per le paghe di ottobre scaricato e passo ✅', !!dl && /\.pdf$/.test(dl.nome) && (await pg.locator('.chm-passo.ok').filter({hasText:'Report PDF'}).count())===1, dl&&dl.nome);
  const bk=await L.scarica(pg,()=>pg.locator('.chm-passo').filter({hasText:'Backup JSON'}).getByRole('button').click());
  T('V34 B4: backup scaricato e passo ✅', !!bk && /\.json$/.test(bk.nome) && (await pg.locator('.chm-passo.ok').filter({hasText:'Backup JSON'}).count())===1);
  await pg.locator('.chm-passo').filter({hasText:'Mese bloccato'}).getByRole('button').click(); await pg.waitForTimeout(500);
  T('V35 B4: blocca il mese dal passo → ✅ e mese bloccato', (await pg.locator('.chm-passo.ok').filter({hasText:'Mese bloccato'}).count())===1 && /bloccato/.test(await pg.locator('.monthstrip').innerText()));
  // grafica
  const piccoleBox=()=>pg.evaluate(()=>{ let n=[]; document.querySelectorAll('.tfr-box *, .ver-box *, .chm-box *').forEach(e=>{ const t=[...e.childNodes].some(x=>x.nodeType===3&&x.textContent.trim()); if(!t) return; const cs=getComputedStyle(e); if(parseFloat(cs.fontSize)<12.45) n.push(cs.fontSize+':'+e.textContent.trim().slice(0,30)); }); return n; });
  T('V36 B4: nessuna scritta sotto i 12,5px nel riquadro', !(await piccoleBox()).length, JSON.stringify(await piccoleBox()));
  for (const w of [1280,390]){ await pg.setViewportSize({width:w,height:900}); await pg.waitForTimeout(500); const m=await L.misura(pg);
    await pg.screenshot({path:L.OUT+'/ver236-chiudi-'+w+'.png',fullPage:false});
    T('V37 '+w+'px Tabellone col riquadro: niente scorrimento laterale', !m.lato, m.SW+' su '+m.W); }
  await pg.setViewportSize({width:1280,height:900}); await anag(pg);
  await pg.getByRole('button',{name:/Verifica incongruenze/}).click(); await pg.waitForTimeout(300); await carica(pg,PDF('tfr-prova-dic25.pdf'));
  T('V38 A1/B3: nessuna scritta sotto i 12,5px nei riquadri', !(await piccoleBox()).length, JSON.stringify(await piccoleBox()));
  for (const w of [1280,390]){ await pg.setViewportSize({width:w,height:900}); await pg.waitForTimeout(500); const m=await L.misura(pg);
    await pg.locator('.tfr-box').screenshot({path:L.OUT+'/ver236-tfr-'+w+'.png'}); await pg.locator('.ver-box').screenshot({path:L.OUT+'/ver236-ver-'+w+'.png'});
    T('V39 '+w+'px Anagrafica coi riquadri: niente scorrimento laterale', !m.lato, m.SW+' su '+m.W); }
  T('V40 nessun errore di pagina', !E.length, E.join(' | '));
  await br.close(); R.fine(); process.exit(R.F?1:0);
})().catch(e=>{ console.error(e); process.exit(2); });
