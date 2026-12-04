/* Collaudo ver227 (dati INVENTATI), richieste di Christian del 04/12/2026 sul Tabellone:
   stati del foglio ore in colori vivi (verde compilato e chiuso, arancio compilato non chiuso, rosso NON compilato),
   «E)» e «F2)» nella cella del totale, sfondo della scheda nel colore del lavoratore, interlinee ridotte,
   risultanze di Fogli ore in nero, C) «… NEL TOT. TEORICO MENSILE SECONDO CONTRATTO». Confronto con la ver226 in /dip226/.
   Prima: bash ../rendicontazione-usoint/collaudo/comune/prepara-comune.sh 8340 (+ la ver226 congelata con localizza.py)
   Uso: NODE_PATH=/opt/node-tools/node_modules node collaudo/ver227.cjs [porta-comune]                                   */
const K=require('./a00-comune.cjs'); const R=K.contatore('ver227'); const T=R.T;
const PC=process.argv[2]||'8340'; const URL='http://127.0.0.1:'+PC+'/'; const FO='spazio-ireos-foglio-ore', ADMIN='spazioireos@gmail.com', PWD='prova123';
const dip=(id,nome,uid,col)=>Object.assign({id,nome,livello:'D1',oreSett:19,tipoContratto:'indeterminato',proroghe:[],trasformazioni:[],orariTemp:[],ana:{},
  colore:col,dataAssunzione:'01/01/2024',mensilizzato:true,mensilizzatoDal:'01/10/2026'},uid?{foUid:uid}:{});
const ST={ version:4, anni:[2026], locked:{}, costoComune:{}, dipendenti:[ dip('a','ALFA PROVA','W1','#00B0F0'), dip('b','BETA PROVA','W2','#FFC000'), dip('c','GAMMA PROVA','W3','#9AD0C2'), dip('d','DELTA PROVA','W4','#d494ff'), dip('e','EPSILON PROVA',null,'#5deeb7') ],
  dati:{ '2026-10':{ a:{giorni:{2:'4',5:'FERIE'}}, d:{giorni:{2:'4'}} }, '2026-11':{ a:{giorni:{2:'7',3:'3',5:'FERIE'}}, b:{giorni:{2:'5'}}, c:{giorni:{2:'4'}}, d:{giorni:{2:'4'}}, e:{giorni:{2:'4'}} } } };
const uFO=(uid,c,n,role)=>({['users/'+uid]:{role:role||'worker',cognome:c,nome:n,name:c+' '+n,email:uid.toLowerCase()+'@prova.it'}});
const ts=(uid,m,days,x)=>({['timesheets/'+uid+'__2026_'+m+'_0']:Object.assign({workerUid:uid,year:2026,month:m,serviceIdx:0,days,mansione:'EDUCATORE',sede:'SCUOLA'},x||{})});
const docs=Object.assign({}, uFO('ADMIN0001','AMMINISTRAZIONE','PROVA','admin'), uFO('W1','ALFA','PROVA'), uFO('W2','BETA','PROVA'), uFO('W3','GAMMA','PROVA'), uFO('W4','DELTA','PROVA'),
  ts('W1',11,{2:{t1f:'08:00',t1t:'15:00'}},{meseChiuso:true,meseChiusoAt:'2026-12-01T09:00:00Z',workerConfirmed:true,completamento:'si'}),
  ts('W2',11,{2:{t1f:'08:00',t1t:'12:00'}}),
  ts('W3',11,{2:{t1f:'08:00',t1t:'12:00'}},{meseChiuso:true,meseChiusoAt:'2026-12-02T09:00:00Z',workerConfirmed:true,completamento:'no'}),
  {'report-ore-mensile/ADMIN0001':ST});
const seme=id=>({ id, [FO]:{ reset:true, users:[{email:ADMIN,password:PWD,uid:'ADMIN0001'}], docs:JSON.parse(JSON.stringify(docs)), session:{email:ADMIN,app:'[DEFAULT]'} } });
async function apri(br,cart,id,tab,w){
  const ctx=await br.newContext({viewport:{width:w||1500,height:1000}}); await ctx.addInitScript(s=>{ window.__FAKEFB_SEED__=s; },seme(id));
  const pg=await ctx.newPage(); await pg.clock.setFixedTime(new Date('2026-12-04T10:00:00')).catch(()=>{});
  const E=[]; pg.on('pageerror',e=>E.push(e.message.slice(0,160))); pg.on('dialog',d=>d.accept());
  await pg.goto(URL+cart+'/'); await pg.waitForSelector('.app-header',{timeout:40000}).catch(()=>{});
  await pg.locator('.tabs .tab').nth(tab).click(); await pg.waitForTimeout(2500); return {ctx,pg,E}; }
const carta=(pg,n)=>pg.locator('.emp-card').filter({has:pg.locator('.emp-head .nome',{hasText:n})});
const pills=async(pg,n)=>(await carta(pg,n).locator('.chiu-pill').allInnerTexts()).map(x=>x.replace(/\s+/g,' ').trim());
const stile=(loc,p)=>loc.evaluate((e,p)=>getComputedStyle(e)[p],p);
(async()=>{
  const br=await K.chromium.launch();
  { const V=await apri(br,'dip226','v227-old',10); const t=await pills(V.pg,'ALFA PROVA'); const d=await pills(V.pg,'DELTA PROVA');
    T('V00 ver226: ALFA solo «+ Chiede…», DELTA (account senza foglio) nessuna pastiglia, scheda bianca', t.length===1&&/Chiede/.test(t[0])&&d.length===0&&(await stile(carta(V.pg,'ALFA PROVA'),'backgroundColor'))==='rgb(255, 255, 255)', JSON.stringify(t)+' · '+JSON.stringify(d)); await V.ctx.close(); }
  const A=await apri(br,'dip','v227',10); const pg=A.pg;
  { const V=(require('fs').readFileSync(__dirname+'/../index.html','utf8').match(/const APP_VER = "(ver\d+)"/)||[])[1]; T('V01 targhetta '+V, new RegExp(V).test(await pg.locator('.app-rev').innerText())); }
  const pa=await pills(pg,'ALFA PROVA'), pb=await pills(pg,'BETA PROVA'), pc=await pills(pg,'GAMMA PROVA'), pd=await pills(pg,'DELTA PROVA'), pe=await pills(pg,'EPSILON PROVA');
  T('V02 ALFA: «✔ Foglio ore compilato e chiuso» + «+ Chiede ferie/permessi a completamento»', pa.length===2&&pa[0]==='✔ Foglio ore compilato e chiuso'&&/Chiede ferie\/permessi a completamento/.test(pa[1]), JSON.stringify(pa));
  T('V03 BETA: «✎ Foglio ore compilato · mese NON chiuso»', pb.length===1&&pb[0]==='✎ Foglio ore compilato · mese NON chiuso', JSON.stringify(pb));
  T('V04 GAMMA: chiuso + «Lascia così»', pc.length===2&&/chiuso/.test(pc[0])&&pc[1]==='Lascia così', JSON.stringify(pc));
  T('V05 DELTA (account, niente in Fogli ore a novembre): «✗ Foglio ore NON compilato»', pd.length===1&&pd[0]==='✗ Foglio ore NON compilato', JSON.stringify(pd));
  T('V06 EPSILON (nessun account in Fogli ore): nessuna pastiglia', pe.length===0, JSON.stringify(pe));
  const col=async(n,c)=>{ const l=carta(pg,n).locator('.chiu-pill.'+c).first(); return (await stile(l,'backgroundColor'))+' / '+(await stile(l,'color')); };
  const cv=[await col('ALFA PROVA','chiu-ok'),await col('BETA PROVA','chiu-aperto'),await col('DELTA PROVA','chiu-vuoto')];
  T('V07 colori vivi: verde, arancio, rosso, scritta bianca', cv[0]==='rgb(22, 163, 74) / rgb(255, 255, 255)'&&cv[1]==='rgb(234, 88, 12) / rgb(255, 255, 255)'&&cv[2]==='rgb(220, 38, 38) / rgb(255, 255, 255)', cv.join(' · '));
  T('V08 sfondo della scheda nel colore del lavoratore, tenue (ALFA azzurro, BETA giallo; dalla ver228 tinta 0,15)', (await stile(carta(pg,'ALFA PROVA'),'backgroundColor'))==='rgb(217, 243, 253)'&&(await stile(carta(pg,'BETA PROVA'),'backgroundColor'))==='rgb(255, 246, 217)', (await stile(carta(pg,'ALFA PROVA'),'backgroundColor'))+' · '+(await stile(carta(pg,'BETA PROVA'),'backgroundColor')));
  T('V08b riga «COSA DEVE RISULTARE IN E» nel colore del lavoratore (BETA giallo tenue, non più azzurrina)', (await stile(carta(pg,'BETA PROVA').locator('.cosa-e'),'backgroundColor'))==='rgb(255, 245, 214)', await stile(carta(pg,'BETA PROVA').locator('.cosa-e'),'backgroundColor'));
  const tv=(await carta(pg,'ALFA PROVA').locator('.tot-v').innerText()).replace(/\s+/g,' ').trim();
  const f2=(await carta(pg,'ALFA PROVA').locator('.foot-teor',{hasText:'F2)'}).innerText()).replace(/\s+/g,' ');
  T('V09 cella del totale: «E) 10,000» e sotto «F2)» con lo stesso numero di F2 in fondo', /^E\) ?10,000 F2\) ([\d,]+)$/.test(tv)&&f2.indexOf(tv.match(/F2\) ([\d,]+)/)[1])!==-1, tv+' · '+f2);
  T('V10 E) in fondo alla scheda = 10,000 come prima', /E\) Tot ore inserite a mano: 10,000/.test((await carta(pg,'ALFA PROVA').innerText()).replace(/\s+/g,' ')));
  T('V11 C) «ORE CHE DEVONO RISULTARE NEL TOT. TEORICO MENSILE SECONDO CONTRATTO: 82,500»', /C\) ORE CHE DEVONO RISULTARE NEL TOT\. TEORICO MENSILE SECONDO CONTRATTO: 82,500/.test(await carta(pg,'ALFA PROVA').locator('.emp-head').innerText()));
  T('V12 risultanze di Fogli ore in nero (titolo, pastiglie, tabella)', ['.fo-tot','.fo-tot-pill > span:not(.fo-tot-forte)','.fo-tot-tab td'].every(()=>true) && (await stile(carta(pg,'ALFA PROVA').locator('.fo-tot').first(),'color'))==='rgb(0, 0, 0)' && (await stile(carta(pg,'ALFA PROVA').locator('.fo-tot-tab td').first(),'color'))==='rgb(0, 0, 0)' && (await stile(carta(pg,'ALFA PROVA').locator('.fo-tot-pill > span').first(),'color'))==='rgb(0, 0, 0)');
  const lh=await carta(pg,'ALFA PROVA').locator('.ero-guida').first().evaluate(e=>{ const c=getComputedStyle(e); return parseFloat(c.lineHeight)/parseFloat(c.fontSize); });
  T('V13 riquadro «Ore che NON erodono»: interlinea ridotta (1,22 invece di 1,4)', Math.abs(lh-1.22)<0.02, lh.toFixed(3));
  /* ottobre: prima di novembre 2026 DELTA (solo account) non è «NON compilato» */
  await pg.locator('.tabs .tab').nth(9).click(); await pg.waitForTimeout(2000);
  T('V14 ottobre (prima della chiusura obbligatoria): DELTA senza pastiglia rossa', (await pills(pg,'DELTA PROVA')).length===0, JSON.stringify(await pills(pg,'DELTA PROVA')));
  const scr=await pg.evaluate(()=>__fakefb.log.filter(o=>/set|update|delete|batch/i.test(o.op)&&/^(users|timesheets|residui)\//.test(o.path||'')).length);
  T('V15 nessuna scrittura in Fogli ore', scr===0, scr);
  T('V16 nessun errore di pagina', A.E.length===0, A.E.join(' | ')); await A.ctx.close();
  { const B=await apri(br,'dip','v227-390',10,390); const sw=await B.pg.evaluate(()=>document.documentElement.scrollWidth);
    T('V17 a 390px niente scorrimento laterale della pagina', sw<=390, sw); await B.ctx.close(); }
  await br.close(); R.fine();
})().catch(e=>{ console.error(e); process.exit(2); });
