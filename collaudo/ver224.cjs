/* Collaudo ver224 (dati INVENTATI): nel Tabellone, al posto della riga «ℹ️ Confronto con "Fogli ore"», il riquadro
   «📋 Totale ore mese da Fogli ore» con il totale del mese e una riga per servizio (Christian, 03/12/2026: «Al posto della riga»,
   «Totale + servizi»). Confronto con la ver223 congelata in /dip223/ del banco comune.
   Prima: bash ../rendicontazione-usoint/collaudo/comune/prepara-comune.sh 8340
          python3 ../rendicontazione-usoint/collaudo/comune/localizza.py <ver223.html> ../rendicontazione-usoint/collaudo/comune/.banco/dip223/index.html
   Poi:   NODE_PATH=/opt/node-tools/node_modules node collaudo/ver224.cjs [porta-comune] [cartella-png]                          */
const K=require('./a00-comune.cjs'); const R=K.contatore('ver224'); const T=R.T; const fs=require('fs');
const PC=process.argv[2]||'8340'; const PNG=process.argv[3]||(K.OUT+'/ver224');
const URL='http://127.0.0.1:'+PC+'/'; const FO='spazio-ireos-foglio-ore', ADMIN='spazioireos@gmail.com', PWD='prova123';
try{ fs.mkdirSync(PNG,{recursive:true}); }catch(e){}
const dip=(id,nome,uid)=>Object.assign({id,nome,livello:'D1',oreSett:19,tipoContratto:'indeterminato',proroghe:[],trasformazioni:[],orariTemp:[],ana:{},
  colore:'#00B0F0',dataAssunzione:'01/01/2024',mensilizzato:true,mensilizzatoDal:'01/10/2026'},uid?{foUid:uid}:{});
const ST={ version:4, anni:[2026], locked:{}, costoComune:{}, dipendenti:[ dip('a','ALFA PROVA','W1'), dip('b','BETA PROVA',null), dip('c','GAMMA PROVA',null) ],
  dati:{ '2026-10':{ a:{giorni:{1:'7',2:'3',5:'FERIE',6:'2',9:'2'}}, b:{giorni:{1:'5',2:'5'}}, c:{giorni:{1:'4'}} } } };
const uFO=(uid,c,n,role)=>({['users/'+uid]:{role:role||'worker',cognome:c,nome:n,name:c+' '+n,email:uid.toLowerCase()+'@prova.it'}});
const tsFO=(uid,si,days,x)=>({['timesheets/'+uid+'__2026_10_'+si]:Object.assign({workerUid:uid,year:2026,month:10,serviceIdx:si,days:days},x||{})});
const docs=Object.assign({},
  uFO('ADMIN0001','AMMINISTRAZIONE','PROVA','admin'), uFO('W1','ALFA','PROVA'), uFO('W2','BETA','PROVA'),
  /* ALFA, 1° servizio: 4 ord + 1 ind · 3 ord (formato storico 900/1200) · FERIE · 2 ord + permesso 2 h · spola + pausa · non imputabile */
  tsFO('W1',0,{1:{t1f:'08:00',t1t:'12:00',iF:'13:00',iT:'14:00',mot:'Riunione'},2:{t1f:'900',t1t:'1200'},5:{absence:'FERIE'},6:{t1f:'08:00',t1t:'10:00',perm:'2'},7:{spole:'1',pausa:'1'},8:{nonImp:'X'}},
       {mansione:'EDUCATORE',sede:'SCUOLA PROVA',dettagli:'VIA UNO 1',comune:'PROVOPOLI'}),
  /* ALFA, 2° servizio: 2 ord · FERIE (stessa giornata: una volta sola) · 2 ord (14.30-16h30) */
  tsFO('W1',1,{1:{t1f:'15:00',t1t:'17:00'},5:{absence:'FERIE'},9:{t1f:'14.30',t1t:'16h30'}},{mansione:'INSEGNANTE',sede:'CENTRO PROVA',comune:'PROVOPOLI'}),
  /* BETA (abbinata per nome): 8 ore in Fogli ore, 10 nel Tabellone → differenza */
  tsFO('W2',0,{1:{t1f:'08:00',t1t:'12:00'},2:{t1f:'08:00',t1t:'12:00'}},{mansione:'EDUCATORE',sede:'SCUOLA PROVA'}),
  {'report-ore-mensile/ADMIN0001':ST});
const seme=(id)=>({ id, [FO]:{ reset:true, users:[{email:ADMIN,password:PWD,uid:'ADMIN0001'}], docs:JSON.parse(JSON.stringify(docs)), session:{email:ADMIN,app:'[DEFAULT]'} } });
async function apriDip(br,cart,id,w){
  const ctx=await br.newContext({viewport:{width:w||1500,height:1000}});
  await ctx.addInitScript(s=>{ window.__FAKEFB_SEED__=s; },seme(id));
  const pg=await ctx.newPage(); const E=[];
  pg.on('pageerror',e=>E.push(e.message.slice(0,160))); pg.on('dialog',d=>d.accept());
  await pg.goto(URL+cart+'/'); await pg.waitForSelector('.app-header',{timeout:40000}).catch(()=>{});
  await pg.locator('.tabs .tab').nth(9).click(); await pg.waitForTimeout(2500);
  return {ctx,pg,E}; }
const scheda=(pg,n)=>pg.locator('.emp-card').filter({has:pg.locator('.emp-head .nome',{hasText:n})});
(async()=>{
  const br=await K.chromium.launch();
  { const O=await apriDip(br,'dip223','v224-old'); const t=(await scheda(O.pg,'ALFA PROVA').innerText()).replace(/\s+/g,' ');
    T('S00 ver223: la riga «Confronto con "Fogli ore"» con 14,000 h', /Confronto con "Fogli ore" — ALFA PROVA · ore sul foglio ore: 14,000 h/.test(t), t.slice(t.indexOf('Confronto'),t.indexOf('Confronto')+110));
    await O.ctx.close(); }
  for (const W of [1500,390]){
    const A=await apriDip(br,'dip','v224-'+W,W); const pg=A.pg;
    const V=(fs.readFileSync(__dirname+'/../index.html','utf8').match(/const APP_VER = "(ver\d+)"/)||[])[1];
    if (W===1500) T('V00 targhetta '+V, new RegExp(V).test(await pg.locator('.app-rev').innerText().catch(()=>'')));
    const sa=scheda(pg,'ALFA PROVA'); const ta=(await sa.innerText()).replace(/\s+/g,' ');
    T('V01-'+W+' la riga di prima non c\'è più', !/Confronto con "Fogli ore"/.test(ta), '');
    const box=sa.locator('.fo-tot'); const tb=(await box.innerText().catch(()=>'')).replace(/\s+/g,' ');
    T('V02-'+W+' titolo', /📋 Totale ore mese da Fogli ore — ALFA PROVA/.test(tb), tb.slice(0,80));
    T('V03-'+W+' totale: ordinarie 13 · indirette 1 · ord.+ind. 14 · giorni 4 · permessi 2 · spole 1 · pause 1 · non imp. 1 · FERIE 1 gg',
      /Ordinarie: 13,000 h/.test(tb)&&/Indirette: 1,000 h/.test(tb)&&/Ordinarie \+ indirette: 14,000 h/.test(tb)&&/Giorni lavorati: 4/.test(tb)&&/Permessi: 2,000 h/.test(tb)&&/Spole: 1/.test(tb)&&/Pause pranzo: 1/.test(tb)&&/Non imputabili: 1/.test(tb)&&/Assenze: FERIE 1 gg/.test(tb), tb.slice(0,330));
    const righe=await box.locator('tbody tr:not(.fo-tot-ass)').evaluateAll(/* ver235: solo le righe dei servizi */rs=>rs.map(r=>[...r.querySelectorAll('td')].map(td=>td.innerText.replace(/\s+/g,' ').trim())));
    T('V04-'+W+' 1° servizio: EDUCATORE (SCUOLA PROVA · VIA UNO 1 · PROVOPOLI) 9 · 1 · 10 · 3 gg · 2 · 1 · 1 · 1',
      JSON.stringify(righe[0])===JSON.stringify(['1° servizio — EDUCATORE (SCUOLA PROVA · VIA UNO 1 · PROVOPOLI)','9,000','1,000','10,000','3','2,000','1','1','1']), JSON.stringify(righe[0]));
    T('V05-'+W+' 2° servizio: INSEGNANTE 4 · — · 4 · 2 gg (formati 14.30 / 16h30)',
      JSON.stringify(righe[1])===JSON.stringify(['2° servizio — INSEGNANTE (CENTRO PROVA · PROVOPOLI)','4,000','—','4,000','2','—','—','—','—'])&&righe.length===2, JSON.stringify(righe[1]));
    const cls=await box.getAttribute('class');
    T('V06-'+W+' ALFA combacia col Tabellone: riquadro grigio, nessuna differenza', cls==='fo-tot'&&!/totale mese: tu/.test(tb)&&/È solo un avviso informativo e ignorabile/.test(tb), cls);
    const bb=scheda(pg,'BETA PROVA').locator('.fo-tot'); const tbb=(await bb.innerText().catch(()=>'')).replace(/\s+/g,' ');
    T('V07-'+W+' BETA (per nome): 8 h in Fogli ore, 10 nel Tabellone → riquadro arancio con la differenza', /fo-tot diff/.test(await bb.getAttribute('class'))&&/totale mese: tu: 10,000 h · Fogli ore: 8,000 h/.test(tbb)&&/Ordinarie \+ indirette: 8,000 h/.test(tbb), tbb.slice(0,260));
    T('V08-'+W+' GAMMA senza account in Fogli ore: nessun riquadro', await scheda(pg,'GAMMA PROVA').locator('.fo-tot').count()===0);
    const m=await pg.evaluate(()=>{ const b=document.querySelector('.fo-tot'); const r=b.getBoundingClientRect(); const card=b.closest('.emp-card').getBoundingClientRect();
      return { sw:document.documentElement.scrollWidth, iw:innerWidth, dentro:r.right<=card.right+1&&r.left>=card.left-1,
        piccole:[...b.querySelectorAll('*')].filter(x=>[...x.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())&&parseFloat(getComputedStyle(x).fontSize)<12.5).length,
        griglia:Math.round(document.querySelector('table.cal').getBoundingClientRect().width) }; });
    T('V09-'+W+' grafica: niente scorrimento laterale della pagina, riquadro dentro la scheda, niente sotto 12,5px', m.sw<=m.iw&&m.dentro&&m.piccole===0, JSON.stringify(m));
    await sa.locator('.fo-tot').screenshot({path:PNG+'/riquadro-'+W+'.png'});
    if (W===1500) await sa.screenshot({path:PNG+'/scheda-'+W+'.png'});
    const sc=await pg.evaluate(()=>__fakefb.log.filter(o=>/set|update|delete|add|batch|commit/i.test(o.op)&&!/report-ore-mensile/.test(o.path||'')).map(o=>o.op+' '+o.path));
    T('V10-'+W+' nessuna scrittura in Fogli ore, nessun errore', sc.length===0&&A.E.length===0, JSON.stringify(sc)+' '+A.E.join('|'));
    await A.ctx.close();
  }
  await br.close(); R.fine();
})().catch(e=>{ console.error('ERRORE SCRIPT',e); process.exit(1); });
