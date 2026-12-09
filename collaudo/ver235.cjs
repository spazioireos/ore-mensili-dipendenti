/* Collaudo ver235 (base: ver224.cjs) (dati INVENTATI): nel Tabellone, al posto della riga «ℹ️ Confronto con "Fogli ore"», il riquadro
   «📋 Totale ore mese da Fogli ore» con il totale del mese e una riga per servizio (Christian, 03/12/2026: «Al posto della riga»,
   «Totale + servizi»). Confronto con la ver223 congelata in /dip223/ del banco comune.
   Prima: bash ../rendicontazione-usoint/collaudo/comune/prepara-comune.sh 8340
          python3 ../rendicontazione-usoint/collaudo/comune/localizza.py <ver223.html> ../rendicontazione-usoint/collaudo/comune/.banco/dip223/index.html
   Poi:   NODE_PATH=/opt/node-tools/node_modules node collaudo/ver224.cjs [porta-comune] [cartella-png]                          */
const K=require('./a00-comune.cjs'); const R=K.contatore('ver235'); const T=R.T; const fs=require('fs');
const PC=process.argv[2]||'8340'; const PNG=process.argv[3]||(K.OUT+'/ver235');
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
  tsFO('W1',0,{1:{t1f:'08:00',t1t:'12:00',iF:'13:00',iT:'14:00',mot:'Riunione'},2:{t1f:'900',t1t:'1200'},5:{absence:'FERIE'},12:{absence:'MALATTIA'},6:{t1f:'08:00',t1t:'10:00',perm:'2'},7:{spole:'1',pausa:'1'},8:{nonImp:'X'}},
       {mansione:'EDUCATORE',sede:'SCUOLA PROVA',dettagli:'VIA UNO 1',comune:'PROVOPOLI',meseChiuso:true,meseChiusoAt:'2026-11-01T09:00:00Z',completamento:'si'}),
  /* ALFA, 2° servizio: 2 ord · FERIE (stessa giornata: una volta sola) · 2 ord (14.30-16h30) */
  tsFO('W1',1,{1:{t1f:'15:00',t1t:'17:00'},5:{absence:'FERIE'},9:{t1f:'14.30',t1t:'16h30'},12:{absence:'MALATTIA'},13:{perm:'1,5'}},{mansione:'INSEGNANTE',sede:'CENTRO PROVA',comune:'PROVOPOLI',meseChiuso:true,meseChiusoAt:'2026-11-01T09:00:00Z',completamento:'si'}),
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
  const leggi=async(box)=>box.locator('tbody tr').evaluateAll(rs=>rs.map(r=>({c:r.className, td:[...r.querySelectorAll('td')].map(td=>td.innerText.replace(/\s+/g,' ').trim()), bg:getComputedStyle(r.querySelector('td')).backgroundColor})));
  { const O=await apriDip(br,'dip234','v235-old'); const b=scheda(O.pg,'ALFA PROVA').locator('.fo-tot'); const rr=await leggi(b); const tb=(await b.innerText()).replace(/\s+/g,' ');
    T('S00 ver234: in tabellina solo i 2 servizi, niente assenze né chiusura', rr.length===2&&!/Assenza: FERIE/.test(tb)&&!/Chiusura del mese/.test(tb), JSON.stringify(rr.map(x=>x.td[0])));
    await O.ctx.close(); }
  for (const W of [1500,390]){
    const A=await apriDip(br,'dip','v235-'+W,W); const pg=A.pg;
    const V=(fs.readFileSync(__dirname+'/../index.html','utf8').match(/const APP_VER = "(ver\d+)"/)||[])[1];
    if (W===1500) T('V00 targhetta '+V, new RegExp(V).test(await pg.locator('.app-rev').innerText().catch(()=>'')));
    const sa=scheda(pg,'ALFA PROVA'); const box=sa.locator('.fo-tot'); const tb=(await box.innerText()).replace(/\s+/g,' ');
    const cor=await box.locator('.fo-tot-cornice').evaluate(e=>{const c=getComputedStyle(e); return {bw:c.borderTopWidth, bs:c.borderTopStyle, fs:parseFloat(getComputedStyle(e.parentNode).fontSize)};}).catch(()=>null);
    T('V01-'+W+' titolo incorniciato e più grande', cor&&cor.bw==='2px'&&cor.bs==='solid'&&cor.fs>=16, JSON.stringify(cor));
    T('V02-'+W+' pastiglie di prima invariate (ordinarie 13 · indirette 1 · 14 · permessi 3,5 · FERIE 1 gg · MALATTIA 1 gg)', /Ordinarie: 13,000 h/.test(tb)&&/Ordinarie \+ indirette: 14,000 h/.test(tb)&&/Permessi: 3,500 h/.test(tb)&&/FERIE 1 gg/.test(tb)&&/MALATTIA 1 gg/.test(tb), tb.slice(0,300));
    const rr=await leggi(box);
    T('V03-'+W+' i due servizi come prima', JSON.stringify(rr[0].td)===JSON.stringify(['1° servizio — EDUCATORE (SCUOLA PROVA · VIA UNO 1 · PROVOPOLI)','9,000','1,000','10,000','3','2,000','1','1','1'])&&JSON.stringify(rr[1].td)===JSON.stringify(['2° servizio — INSEGNANTE (CENTRO PROVA · PROVOPOLI)','4,000','—','4,000','2','1,500','—','—','—']), JSON.stringify(rr.slice(0,2).map(x=>x.td)));
    const r=rr.slice(2).map(x=>x.td.join(' | '));
    T('V04-'+W+' riga FERIE: 1 giorno, il 5', r.some(x=>/🏖 Assenza: FERIE \| 1 giorno: 5 ottobre/.test(x)), JSON.stringify(r));
    T('V05-'+W+' riga MALATTIA: 1 giorno, il 12 (scritta su due servizi, contata una volta)', r.some(x=>/🏖 Assenza: MALATTIA \| 1 giorno: 12 ottobre/.test(x)), JSON.stringify(r));
    T('V06-'+W+' riga permessi orari: 3,500 h, giorno 6 2,000 · giorno 13 1,500', r.some(x=>/⏱ Permessi orari \| 3,500 h: giorno 6 2,000 h · giorno 13 1,500 h/.test(x)), JSON.stringify(r));
    T('V07-'+W+' riga chiusura: + Chiede ferie/permessi a completamento', r.some(x=>/🔒 Chiusura del mese \| \+ Chiede ferie\/permessi a completamento/.test(x)), JSON.stringify(r));
    const atteso=await sa.evaluate(e=>getComputedStyle(e).getPropertyValue('--tl-box').trim());
    const bgAss=rr.slice(2).map(x=>x.bg); const prova=await pg.evaluate(c=>{const d=document.createElement('div'); d.style.background=c; document.body.appendChild(d); const v=getComputedStyle(d).backgroundColor; d.remove(); return v;},atteso);
    T('V08-'+W+' righe di assenze/permessi/chiusura sullo sfondo del colore del lavoratore', bgAss.length===4&&bgAss.every(b=>b===prova)&&rr[0].bg!==prova, JSON.stringify({bgAss,prova,serv:rr[0].bg}));
    const bb=scheda(pg,'BETA PROVA').locator('.fo-tot'); const rb=(await leggi(bb)).map(x=>x.td.join(' | '));
    T('V09-'+W+' BETA (mese non chiuso): riga «mese non ancora chiuso», nessuna riga di assenze', rb.some(x=>/Chiusura del mese \| mese non ancora chiuso/.test(x))&&!rb.some(x=>/Assenza/.test(x)), JSON.stringify(rb));
    const m=await pg.evaluate(()=>{ const b=document.querySelector('.fo-tot'); const r=b.getBoundingClientRect(); const card=b.closest('.emp-card').getBoundingClientRect();
      return { sw:document.documentElement.scrollWidth, iw:innerWidth, dentro:r.right<=card.right+1&&r.left>=card.left-1,
        piccole:[...b.querySelectorAll('*')].filter(x=>[...x.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())&&parseFloat(getComputedStyle(x).fontSize)<12.5).length }; });
    T('V10-'+W+' grafica: niente scorrimento laterale, riquadro dentro la scheda, niente sotto 12,5px', m.sw<=m.iw&&m.dentro&&m.piccole===0, JSON.stringify(m));
    await box.screenshot({path:PNG+'/riquadro-'+W+'.png'});
    const sc=await pg.evaluate(()=>__fakefb.log.filter(o=>/set|update|delete|add|batch|commit/i.test(o.op)&&!/report-ore-mensile/.test(o.path||'')).map(o=>o.op+' '+o.path));
    T('V11-'+W+' nessuna scrittura in Fogli ore, nessun errore', sc.length===0&&A.E.length===0, JSON.stringify(sc)+' '+A.E.join('|'));
    await A.ctx.close();
  }
  await br.close(); R.fine();
})().catch(e=>{ console.error('ERRORE SCRIPT',e); process.exit(1); });
