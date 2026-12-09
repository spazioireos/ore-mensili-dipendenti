/* Collaudo ver228 (dati INVENTATI), Christian del 04/12/2026: «Non vedo nel tabellone di dipendenti i box con sfondo come richiesto».
   Sfondo della scheda nel colore del lavoratore più visibile (tinta 0,15 invece di 0,07) e i riquadri prima azzurrini
   («DA INSERIRE A CEDOLINO», «F)», intestazione della tabella di Fogli ore) nel colore del lavoratore (0,30, bordo 0,80).
   Confronto con la ver227 in /dip227/. Prima: bash ../rendicontazione-usoint/collaudo/comune/prepara-comune.sh 8340
   (+ la ver227 congelata con localizza.py). Uso: NODE_PATH=/opt/node-tools/node_modules node collaudo/ver228.cjs [porta-comune] */
const K=require('./a00-comune.cjs'); const R=K.contatore('ver228'); const T=R.T;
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
const tinta=(hex,a)=>{ const h=hex.replace('#',''); const v=[0,2,4].map(i=>Math.round(255+(parseInt(h.substr(i,2),16)-255)*a)); return 'rgb('+v.join(', ')+')'; };
const sfondi=async(pg,n)=>{ const c=carta(pg,n); return { carta:await stile(c,'backgroundColor'), ced:await stile(c.locator('.ced-box').first(),'backgroundColor'),
  cedB:await stile(c.locator('.ced-box').first(),'borderTopColor'), f:await stile(c.locator('.foot-noner').first(),'backgroundColor'),
  fB:await stile(c.locator('.foot-noner').first(),'borderTopColor'), th:(await c.locator('.fo-tot-tab th').count())?await stile(c.locator('.fo-tot-tab th').first(),'backgroundColor'):null }; };
const pagina=async pg=>{ await pg.evaluate(()=>document.querySelectorAll('.fo-tot-tab tr.fo-tot-ass').forEach(r=>r.remove())); return (await pg.locator('.emp-card').allInnerTexts()).join('\n'); };   /* ver235: le righe nuove di assenze/permessi/chiusura si tolgono prima del confronto */
(async()=>{
  const br=await K.chromium.launch();
  const V=await apri(br,'dip227','v228-old',10); const v=await sfondi(V.pg,'ALFA PROVA'); const vt=await pagina(V.pg);
  T('W00 ver227: scheda quasi bianca (0,07) e riquadri azzurrini fissi', v.carta==='rgb(237, 249, 254)'&&v.ced==='rgb(238, 245, 252)'&&v.f==='rgb(238, 245, 252)', JSON.stringify(v));
  const A=await apri(br,'dip','v228',10); const pg=A.pg;
  const VERF=(require('fs').readFileSync(__dirname+'/../index.html','utf8').match(/APP_VER = "(ver\d+)"/)||[])[1];
  T('W01 targhetta della versione del file ('+VERF+')', (await pg.locator('.app-rev').innerText()).includes(VERF), await pg.locator('.app-rev').innerText());
  for(const [n,col] of [['ALFA PROVA','#00B0F0'],['BETA PROVA','#FFC000'],['GAMMA PROVA','#9AD0C2']]){
    const s=await sfondi(pg,n);
    T('W02 '+n+': scheda nel colore del lavoratore, tinta 0,15', s.carta===tinta(col,0.15), s.carta+' atteso '+tinta(col,0.15));
    T('W03 '+n+': «DA INSERIRE A CEDOLINO» tinta 0,30 e bordo 0,80', s.ced===tinta(col,0.30)&&s.cedB===tinta(col,0.80), s.ced+' / '+s.cedB);
    T('W04 '+n+': casella F) tinta 0,30 e bordo 0,80', s.f===tinta(col,0.30)&&s.fB===tinta(col,0.80), s.f+' / '+s.fB);
    if(s.th!==null) T('W05 '+n+': intestazione della tabella di Fogli ore tinta 0,30', s.th===tinta(col,0.30), s.th);
  }
  const t=await pagina(pg);
  const tSenza=t.replace(/\n?HA DIRITTO AL 07\/12 FESTIVO PERCHE' LAVORA IN MILANO/g,'').replace(/\n?NON INSERIRE IL 07\/12 FESTIVO PERCHE' LAVORA FUORI MILANO/g,''); /* dalla ver229 la tendina delle note ha due voci in più */
  T('W06 testi delle schede identici alla ver227 (solo colori)', tSenza===vt, tSenza.length+' / '+vt.length);
  const g=await stile(carta(pg,'ALFA PROVA').locator('.ero-guida').first(),'backgroundColor'), g0=await stile(carta(V.pg,'ALFA PROVA').locator('.ero-guida').first(),'backgroundColor');
  T('W07 riquadri con colore proprio invariati (guida «Ore che NON erodono»)', g===g0, g+' / '+g0);
  await V.ctx.close();
  T('W08 nessun errore di pagina', A.E.length===0, A.E.join(' | ')); await A.ctx.close();
  { const B=await apri(br,'dip','v228-390',10,390); const sw=await B.pg.evaluate(()=>document.documentElement.scrollWidth);
    T('W09 a 390px niente scorrimento laterale della pagina', sw<=390, sw); await B.ctx.close(); }
  await br.close(); R.fine();
})().catch(e=>{ console.error(e); process.exit(2); });
