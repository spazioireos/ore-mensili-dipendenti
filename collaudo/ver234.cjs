/* Collaudo ver234 (dati INVENTATI): sotto ogni dipendente del «🖨️ Report PDF A4 per le paghe» le «Note del mese» del Tabellone
   (Christian, 08/12/2026: «Nel report paghe mancano, sotto ogni dipendente, le note che io metto a tabellone, es. Rimborso km»).
   Confronto con la ver233 congelata: stesse righe dei giorni e stesso schema; note presenti solo per chi le ha; due persone per foglio.
   Banco: python3 collaudo/rigenera.py ver233 ; server su 8300 da collaudo/.banco. Poi: node collaudo/ver234.cjs [cartella-png] */
const { chromium } = (function(){ try { return require('playwright'); } catch(e) { return require('/opt/node-tools/node_modules/playwright'); } })();
const cp=require('child_process'); const sh=(c)=>cp.execSync(c,{encoding:'utf8'});
const PNG=process.argv[2]||'';
let P=0,F=0; const T=(n,c,d)=>{(c?P++:F++);console.log((c?'  OK  ':'  NO  ')+n+(d!==undefined?'  -> '+d:''));};
function ott(fn){ const g={}; for(let d=1;d<=31;d++){ const wd=new Date(2026,9,d).getDay(); const v=fn(d,wd); if(v!=null) g[d]=v; } return g; }
const base=()=>ott((d,wd)=>wd!==0?'3':null);
const dp=(id,nome,ore)=>({id,nome,oreSett:ore,livello:'D1',tipoContratto:'indeterminato',mensilizzato:true,mensilizzatoDal:'01/10/2026',dataAssunzione:'01/01/2020'});
const ST={ anni:[2026], dipendenti:[dp('a','PROVA CONNOTE',18), dp('b','PROVA SENZANOTE',18), dp('c','PROVA MOLTENOTE',18)],
  dati:{'2026-10':{
    a:{giorni:base(), voci:[{cat:'INSERIRE RIMBORSO KM',testo:'120 €'},{cat:'CHIUDERE ANCHE CON TFR',testo:''}]},
    b:{giorni:base()},
    c:{giorni:Object.assign(base(),{5:'FERIE',6:'MAL'}), voci:[{cat:'INSERIRE RIMBORSO KM',testo:'45,50 € (trasferte di ottobre)'},{cat:'INSERIRE UNA TANTUM',testo:'200'},{cat:'INSERIRE PREMIO',testo:'150 lordi'},{cat:'TRATTENERE ACCONTO/ANTICIPO NETTI',testo:'300'},{cat:'GIORNI DI MALATTIA DA NON PAGARE',testo:'6'}], nota:'Controllare il conguaglio di novembre'} }}, costoComune:{} };
async function apri(br,url){ const ctx=await br.newContext({viewport:{width:1500,height:1100},acceptDownloads:true}); const pg=await ctx.newPage(); const E=[]; pg.on('pageerror',e=>E.push(e.message.slice(0,200)));
  await pg.addInitScript(x=>{ if(!sessionStorage.getItem('_s')){ localStorage.setItem('spazioireos_reportore_v1',JSON.stringify(x)); sessionStorage.setItem('_s','1'); } },ST); await pg.goto(url,{waitUntil:'domcontentloaded'}); await pg.waitForTimeout(4500);
  const pins=pg.locator('input[type=password]'); if(await pins.count()>=2){ await pins.nth(0).fill('1234'); await pins.nth(1).fill('1234'); await pg.getByRole('button',{name:/Crea PIN/i}).first().click(); await pg.waitForTimeout(1800); }
  return {ctx,pg,E}; }
async function pdf(pg,tag){ await pg.getByRole('button',{name:/^🖨️ (Report PDF A4 per le paghe|Report paghe: straordinari sui giorni con più ore)$/}).first().click(); await pg.waitForTimeout(700);
  const sel=pg.locator('.modal select'); await sel.nth(0).selectOption('10'); await sel.nth(1).selectOption('2026');
  const dlP=pg.waitForEvent('download',{timeout:30000}).catch(()=>null); await pg.getByRole('button',{name:/^Genera /}).first().click(); const dl=await dlP; if(!dl) return null;
  const out=__dirname+'/out/'+tag+'-paghe.pdf'; await dl.saveAs(out); return out; }
const senzaNote=t=>{ const i=t.indexOf('NOTE DEL MESE'); return (i<0?t:t.slice(0,i)).split('\n').map(r=>r.replace(/\s+$/,'')).filter(r=>!/^\s*$/.test(r) && !/^\s*•/.test(r)).join('\n'); };
(async()=>{ sh('mkdir -p '+JSON.stringify(__dirname+'/out')); const br=await chromium.launch({args:['--no-sandbox']}); const R={};
  for (const [tag,url] of [['v233','http://127.0.0.1:8300/ver233/index.html'],['v234','http://127.0.0.1:8300/dip/index.html']]){
    const {ctx,pg,E}=await apri(br,url); const out=await pdf(pg,tag); R[tag]={E,out}; await ctx.close(); }
  const PM=require('./paghe-meta.cjs');
  T('N00 i due PDF si generano', !!R.v233.out && !!R.v234.out);
  const A=PM.testoPaghe(R.v233.out), B=PM.testoPaghe(R.v234.out);
  const ma=A.txt.split('\f'), mb=B.txt.split('\f'); const per=(arr,n)=>arr.find(t=>t.includes(n))||'';
  T('N01 ver233: nessuna nota nel report paghe', !/NOTE DEL MESE|RIMBORSO KM/.test(A.txt));
  const a=per(mb,'CONNOTE'), b=per(mb,'SENZANOTE'), c=per(mb,'MOLTENOTE');
  T('N02 ver234 CONNOTE: «NOTE DEL MESE» con «INSERIRE RIMBORSO KM: 120 €» e «CHIUDERE ANCHE CON TFR»', /NOTE DEL MESE/.test(a) && /INSERIRE RIMBORSO KM: 120 €/.test(a) && /CHIUDERE ANCHE CON TFR/.test(a));
  T('N03 ver234 SENZANOTE: nessun riquadro note', !/NOTE DEL MESE/.test(b));
  const flat=c.replace(/\s+/g,' ');
  T('N04 ver234 MOLTENOTE: le cinque voci e la nota libera ci sono tutte', ['INSERIRE RIMBORSO KM: 45,50 € (trasferte di ottobre)','INSERIRE UNA TANTUM: 200','INSERIRE PREMIO: 150 lordi','TRATTENERE ACCONTO/ANTICIPO NETTI: 300','GIORNI DI MALATTIA DA NON PAGARE: 6','Controllare il conguaglio di novembre'].every(s=>flat.includes(s)), flat.slice(flat.indexOf('NOTE')));
  T('N05 le note stanno SOTTO lo schema (dopo ORE SUPPLEMENTARI)', [a,c].every(t=>t.indexOf('NOTE DEL MESE')>t.indexOf('ORE SUPPLEMENTARI')));
  /* con le note la prova della mezza pagina può scegliere un carattere più piccolo: le righe vanno a capo in altri punti,
     quindi si confrontano i NUMERI (tutti, in ordine di grandezza) e i giorni, non gli spazi */
  const numeri=t=>(senzaNote(t).match(/-?\d+,\d{2}/g)||[]).sort().join(' '), giorni=t=>(senzaNote(t).match(/^\s*\d{1,2} (lun|mar|mer|gio|ven|sab|dom)/gm)||[]).map(x=>x.trim()).join(',');
  for (const n of ['CONNOTE','SENZANOTE','MOLTENOTE']) T('N06 '+n+': giorni e numeri di tabella e schema identici alla ver233', numeri(per(ma,n))===numeri(per(mb,n)) && giorni(per(ma,n))===giorni(per(mb,n)) && numeri(per(mb,n)).length>200);
  T('N06b SENZANOTE: testo identico alla ver233 (stesso carattere)', senzaNote(per(ma,'SENZANOTE'))===senzaNote(per(mb,'SENZANOTE')));
  T('N07 fogli: 2 come la ver233 (due persone per foglio)', A.fogli===B.fogli && B.fogli===2, A.fogli+' / '+B.fogli);
  T('N08 zero errori di pagina', R.v233.E.length===0 && R.v234.E.length===0, JSON.stringify(R.v234.E));
  if (PNG){ sh('mkdir -p '+JSON.stringify(PNG)); sh('pdftoppm -png -r 110 '+JSON.stringify(R.v234.out)+' '+JSON.stringify(PNG+'/ver234-paghe')); }
  console.log('\nver234: '+P+' superati, '+F+' falliti'); await br.close(); process.exit(F?1:0); })();
