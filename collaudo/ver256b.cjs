/* Collaudo ver256b (30/12/2026, dati INVENTATI): nel Tabellone, accanto a «+ Chiede ferie/permessi a completamento» (risposta data in
   Fogli ore), la pastiglia «🏖️ Disponibili a fine ‹mese›: N gg» quando in ANAGRAFICA c'è il residuo ferie e permessi al 31/12 dal cedolino.
   Seme preso da ver235.cjs. Confronto con la ver255 congelata in /dip255/ del banco comune.
   Prima: bash ../rendicontazione-usoint/collaudo/comune/prepara-comune.sh 8340
          python3 ../rendicontazione-usoint/collaudo/comune/localizza.py <ver255.html> ../rendicontazione-usoint/collaudo/comune/.banco/dip255/index.html
   Poi:   node collaudo/ver256b.cjs [porta-comune] [cartella-png]                                                                   */
const K=require('./a00-comune.cjs'); const R=K.contatore('ver256b'); const T=R.T; const fs=require('fs');
const PC=process.argv[2]||'8340'; const PNG=process.argv[3]||(K.OUT+'/ver256b');
const URL='http://127.0.0.1:'+PC+'/'; const FO='spazio-ireos-foglio-ore', ADMIN='spazioireos@gmail.com', PWD='prova123';
try{ fs.mkdirSync(PNG,{recursive:true}); }catch(e){}
const dip=(id,nome,uid)=>Object.assign({id,nome,livello:'D1',oreSett:19,tipoContratto:'indeterminato',proroghe:[],trasformazioni:[],orariTemp:[],ana:{},
  colore:'#00B0F0',dataAssunzione:'01/01/2024',mensilizzato:true,mensilizzatoDal:'01/10/2026'},uid?{foUid:uid}:{});
const ST={ version:4, anni:[2026], locked:{}, costoComune:{}, dipendenti:[ Object.assign(dip('a','ALFA PROVA','W1'),{ana:{ferieAnni:[{id:'f1',anno:'2025',ferieGG:'10',permH:''}]}}), dip('b','BETA PROVA',null), dip('c','GAMMA PROVA',null) ],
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
  const pill=async(pg,n)=>scheda(pg,n).locator('.emp-head').evaluate(h=>{ const s=h.querySelector('.chiu-saldo'); return { si:!!h.querySelector('.chiu-si'), t:s?s.innerText.replace(/\s+/g,' ').trim():null, cls:s?s.className:null, tit:s?s.title:'', fs:s?parseFloat(getComputedStyle(s).fontSize):0, bg:s?getComputedStyle(s).backgroundColor:'' }; });
  { const O=await apriDip(br,'dip255','v256-old'); const p=await pill(O.pg,'ALFA PROVA');
    T('P00 ver255: «Chiede ferie/permessi» c\'è ma nessun saldo', p.si && p.t===null, JSON.stringify(p)); await O.ctx.close(); }
  for (const W of [1500,390]){
    const A=await apriDip(br,'dip','v256-'+W,W); const pg=A.pg;
    const p=await pill(pg,'ALFA PROVA');
    /* 10 gg al 31/12/2025 + 30/12 × 1 mese con dati (ottobre) − 1 FERIE (5/10) = 11,50 */
    T('P01-'+W+' ALFA: «🏖️ Disponibili a fine ottobre: 11,50 gg» accanto alla richiesta', p.si && p.t==='🏖️ Disponibili a fine ottobre: 11,50 gg', JSON.stringify(p));
    T('P02-'+W+' il suggerimento dice da dove viene (residuo al 31/12/2025 dal cedolino + maturate − godute)', /residuo al 31\/12\/2025 dal cedolino/.test(p.tit) && /maturate 2,50 − godute 1,00/.test(p.tit), p.tit);
    T('P03-'+W+' scritta di almeno 12,5px', p.fs>=12.5, p.fs);
    const b=await pill(pg,'BETA PROVA'); T('P04-'+W+' BETA (senza residuo e senza richiesta): nessun saldo', b.t===null, JSON.stringify(b));
    const m=await pg.evaluate(()=>({sw:document.documentElement.scrollWidth, iw:innerWidth}));
    T('P05-'+W+' nessuno scorrimento laterale', m.sw<=m.iw, JSON.stringify(m));
    if (W===1500) await scheda(pg,'ALFA PROVA').locator('.emp-head').screenshot({path:PNG+'/testata-saldo.png'});
    const sc=await pg.evaluate(()=>__fakefb.log.filter(o=>/set|update|delete|add|batch|commit/i.test(o.op)&&!/report-ore-mensile/.test(o.path||'')).map(o=>o.op+' '+o.path));
    T('P06-'+W+' nessuna scrittura in Fogli ore, nessun errore', sc.length===0&&A.E.length===0, JSON.stringify(sc)+' '+A.E.join('|'));
    await A.ctx.close();
  }
  await br.close(); R.fine();
})().catch(e=>{ console.error('ERRORE SCRIPT',e); process.exit(1); });
