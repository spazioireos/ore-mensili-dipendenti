/* Collaudo ver250 (dati INVENTATI): terzo pulsante «🖨️ Report PDF A4 per le paghe (straordinari a inizio settimana)»
   (Christian, 22/12/2026: «Prova col metodo 3»): stesso totale di supplementari, prima sui primi giorni della settimana (tutti i lunedì,
   poi i martedì, …), ogni giorno al massimo le ore oltre la quota, mai oltre le ore scritte. Confronto con la ver249 congelata:
   gli altri due report sono identici. Banco: bash collaudo/prepara-banco.sh ver249 (server 8300). Poi: node collaudo/ver250.cjs [cartella-png] */
const { chromium } = (function(){ try { return require('playwright'); } catch(e) { return require('/opt/node-tools/node_modules/playwright'); } })();
const cp=require('child_process'); const sh=(c)=>cp.execSync(c,{encoding:'utf8'});
const PNG=process.argv[2]||'';
let P=0,F=0; const T=(n,c,d)=>{(c?P++:F++);console.log((c?'  OK  ':'  NO  ')+n+(d!==undefined?'  -> '+d:''));};
/* ottobre 2026: 27 giorni non domenicali; i giorni lavorativi si numerano in ordine (k = 0..26) */
function ott(fn){ const g={}; let k=0; for(let d=1;d<=31;d++){ const wd=new Date(2026,9,d).getDay(); if(wd===0) continue; const v=fn(k++,d); if(v!=null) g[d]=v; } return g; }
const dp=(id,nome,ore)=>({id,nome,oreSett:ore,livello:'D1',tipoContratto:'indeterminato',mensilizzato:true,mensilizzatoDal:'01/10/2026',dataAssunzione:'01/01/2020'});
const WDI=d=>{ const w=new Date(2026,9,d).getDay(); return w===0?7:w; };
const ST={ anni:[2026], dipendenti:[dp('a','PROVA SPALMA',18), dp('b','PROVA DIVERSE',18), dp('c','PROVA PIENA',18), dp('d','PROVA POCHE',18)],
  dati:{'2026-10':{
    a:{giorni:ott(k=>'5')},
    b:{giorni:ott(k=>k<5?'6':(k<10?'4':(k<20?'2':'3')))},
    c:{giorni:ott(k=>k<8?'MAL':'4')},
    d:{giorni:ott(()=>'2')} }}, costoComune:{} };
const NORM='🖨️ Report PDF A4 per le paghe', SPAL='🖨️ Report PDF A4 per le paghe (straordinari spalmati)', INIZ='🖨️ Report PDF A4 per le paghe (straordinari a inizio settimana)';
async function apri(br,url,w){ const ctx=await br.newContext({viewport:{width:w||1500,height:1100},acceptDownloads:true}); const pg=await ctx.newPage(); const E=[]; pg.on('pageerror',e=>E.push(e.message.slice(0,200)));
  await pg.addInitScript(x=>{ if(!sessionStorage.getItem('_s')){ localStorage.setItem('spazioireos_reportore_v1',JSON.stringify(x)); sessionStorage.setItem('_s','1'); } },ST); await pg.goto(url,{waitUntil:'domcontentloaded'}); await pg.waitForTimeout(4500);
  const pins=pg.locator('input[type=password]'); if(await pins.count()>=2){ await pins.nth(0).fill('1234'); await pins.nth(1).fill('1234'); await pg.getByRole('button',{name:/Crea PIN/i}).first().click(); await pg.waitForTimeout(1800); }
  return {ctx,pg,E}; }
async function pdf(pg,nome,tag){ await pg.getByRole('button',{name:nome,exact:true}).first().click(); await pg.waitForTimeout(700);
  const sel=pg.locator('.modal select'); await sel.nth(0).selectOption('10'); await sel.nth(1).selectOption('2026');
  const dlP=pg.waitForEvent('download',{timeout:30000}).catch(()=>null); await pg.getByRole('button',{name:/^Genera /}).first().click(); const dl=await dlP; if(!dl) return null;
  const out=__dirname+'/out/'+tag+'.pdf'; await dl.saveAs(out); const pagine=+(/^Pages:\s+(\d+)/m.exec(sh('pdfinfo '+JSON.stringify(out)))||[0,0])[1];
  const meta=(n,x)=>sh('pdftotext -layout -f '+n+' -l '+n+' -x '+x+' -y 0 -W 421 -H 595 '+JSON.stringify(out)+' -');
  const fogli=[]; for(let i=1;i<=pagine;i++) fogli.push(meta(i,0),meta(i,421));
  return {out,pagine,fogli,nomeFile:dl.suggestedFilename(),tutto:sh('pdftotext -layout '+JSON.stringify(out)+' -')}; }
const hm=s=>{ const m=/^(-?)(\d+),(\d{2})$/.exec(s); if(!m) return NaN; return (m[1]?-1:1)*(+m[2]+(+m[3])/60); };
const righe=(t)=>t.split('\n').filter(r=>/^\s*\d{1,2} (lun|mar|mer|gio|ven|sab|dom)/.test(r)).map(r=>{ const m=/^\s*(\d{1,2}) (\w{3})\s*(.*)$/.exec(r);
  const toks=[...m[3].matchAll(/(?<![A-Za-z]\s)(?<![A-Za-z])(\d+,\d{2}) \(/g)].map(x=>x[1]); return {d:+m[1], riga:m[3], toks, v:toks.map(hm)}; });
const per=(R,n)=>R.fogli.find(t=>t.indexOf(n)!==-1)||'';
const schema=t=>{ const i=t.indexOf('ORE DOVUTE'); return i<0?'':t.slice(i).replace(/\s+/g,' '); };
const ok5=k=>[0,10,15,20,30,40,45,50].indexOf(k)!==-1;
(async()=>{ sh('mkdir -p '+JSON.stringify(__dirname+'/out')); const br=await chromium.launch({args:['--no-sandbox']});
  const V={}; { const {ctx,pg,E}=await apri(br,'http://127.0.0.1:8300/ver249/index.html'); V.n=await pdf(pg,NORM,'v249b-norm'); V.s=await pdf(pg,SPAL,'v249b-spal'); V.E=E; V.btn=await pg.getByRole('button',{name:INIZ,exact:true}).count(); await ctx.close(); }
  const N={}; const {ctx,pg,E}=await apri(br,'http://127.0.0.1:8300/dip/index.html');
  N.btn=await pg.getByRole('button',{name:INIZ,exact:true}).count();
  const eng=await pg.evaluate(()=>{ const st=JSON.parse(localStorage.getItem('spazioireos_reportore_v1')); const o={}; st.dipendenti.forEach(dp=>{ const T=tsMese(st,dp,2026,10); if(!T) return;
    o[dp.nome]={ ordC:T.ordC, supp:T.supp, giorni:(getRecFrom(st,2026,10,dp.id).giorni||{}), q:quotaGiorno(dp,2026,10) }; }); return o; });
  N.n=await pdf(pg,NORM,'v250-norm'); N.s=await pdf(pg,SPAL,'v250-spal'); N.i=await pdf(pg,INIZ,'v250-iniz');
  T('I00 ver249: nessun terzo pulsante; ver250: il pulsante c\'è', V.btn===0 && N.btn===1, V.btn+' / '+N.btn);
  T('I01 i cinque PDF si generano', !!V.n && !!V.s && !!N.n && !!N.s && !!N.i);
  const senzaVer=t=>t.replace(/ver2\d\d/g,'verX');
  T('I02 il report di prima è identico alla ver249 (testo intero)', V.n.tutto===N.n.tutto);
  T('I03 il report «spalmati» è identico alla ver249 (testo intero)', V.s.tutto===N.s.tutto);
  T('I04 nome del file «… Ore da riportare a cedolino - straordinari a inizio settimana - … - ver250 - …pdf»', /Ore da riportare a cedolino - straordinari a inizio settimana - \d{2}[a-z]{3}\d{2} - ver250 - \d{2}\.\d{2}\.pdf$/.test(N.i.nomeFile), N.i.nomeFile);
  T('I05 stessi fogli del report di prima', N.i.pagine===N.n.pagine, N.i.pagine+' / '+N.n.pagine);
  const S={};
  for (const nome of ['PROVA SPALMA','PROVA DIVERSE','PROVA PIENA','PROVA POCHE']){
    const t=per(N.i,nome), tn=per(N.n,nome), e=eng[nome]; const rr=righe(t);
    let sO=0, sS=0, male=[], dif=[]; const sup={};
    rr.forEach(x=>{ const scritto=String(e.giorni[x.d]==null?'':e.giorni[x.d]); const h=/^\d/.test(scritto)?parseFloat(scritto.replace(',','.')):0;
      const v=x.v.slice(0,2); if(v.length){ sO+=v[0]; if(v.length>1){ sS+=v[1]; sup[x.d]=v[1]; } }
      x.toks.slice(0,2).forEach(tk=>{ if(!ok5(+tk.split(',')[1])) male.push(x.d+':'+tk); });
      if(h>0 && Math.abs(v.reduce((a,b)=>a+b,0)-h)>0.01) dif.push(x.d+':'+x.toks.join('+')+'≠'+scritto); });
    const am=/arrotondamento delle ore mensili: ([+-]\d+) min/.exec(t); const arr=am?(+am[1])/60:0;
    S[nome]={sup,e};
    T('I06 '+nome+': ogni giorno ordinarie + supplementari = ore scritte nel Tabellone', dif.length===0, dif.slice(0,5).join(' '));
    T('I07 '+nome+': ogni cella coi minuti ammessi', male.length===0, male.slice(0,5).join(' '));
    T('I08 '+nome+': supplementari = TS ('+e.supp.toFixed(3)+'), giorni + arrotondamento = ordinarie a cedolino', Math.abs(sS-e.supp)<0.0175 && Math.abs(sO+arr-e.ordC)<0.0175, 'supp '+sS.toFixed(3)+' · ord '+sO.toFixed(3)+(am?' '+am[1]+' min':''));
    T('I09 '+nome+': schema del cedolino identico al report di prima', schema(t)===schema(tn) && schema(t).length>50);
  }
  /* ordine della settimana: se un giorno più avanti nella settimana ha supplementari, quelli prima hanno tutta la loro eccedenza (tolleranza 10 min) */
  const ordineOk=(nome)=>{ const {sup,e}=S[nome]; const q=e.q; const gg=Object.keys(e.giorni).filter(d=>/^\d/.test(e.giorni[d])).map(Number);
    const ecc=d=>Math.max(0,parseFloat(e.giorni[d])-q); const male=[];
    gg.forEach(a=>gg.forEach(b=>{ if(WDI(b)>WDI(a) && (sup[b]||0)>1/6+1e-6 && (sup[a]||0)<ecc(a)-1/6-1e-6) male.push(a+'<'+b); })); return male; };
  const gA=S['PROVA SPALMA'], dA=Object.keys(gA.e.giorni).map(Number).sort((a,b)=>a-b);
  const perW={}; dA.forEach(d=>{ const w=WDI(d); perW[w]=(perW[w]||0)+(gA.sup[d]||0); });
  T('I10 TUTTI 5 h: le supplementari stanno prima sui lunedì, poi martedì, … (nessun giorno più avanti prima di uno indietro pieno)', ordineOk('PROVA SPALMA').length===0, 'per giorno della settimana (lun..sab): '+[1,2,3,4,5,6].map(w=>(perW[w]||0).toFixed(2)).join(' · ')+' '+ordineOk('PROVA SPALMA').slice(0,4).join(' '));
  T('I11 TUTTI 5 h: nessun giorno oltre la sua eccedenza (2 h) finché le eccedenze bastano', gA.e.supp>2*dA.length+1e-6 || dA.every(d=>(gA.sup[d]||0)<=2+1e-6), 'supp '+gA.e.supp.toFixed(3));
  const gB=S['PROVA DIVERSE'];
  T('I12 DIVERSE: ordine della settimana rispettato e i giorni senza eccedenza (2-3 h) senza supplementari', ordineOk('PROVA DIVERSE').length===0 && Object.keys(gB.e.giorni).filter(d=>/^[23]$/.test(gB.e.giorni[d])).every(d=>!(gB.sup[d]>0)), ordineOk('PROVA DIVERSE').slice(0,4).join(' '));
  const gC=S['PROVA PIENA'], dC=Object.keys(gC.e.giorni).filter(d=>gC.e.giorni[d]==='4'), vC=dC.map(d=>gC.sup[d]||0);
  T('I13 PIENA (supplementari oltre le eccedenze): ogni giorno da 4 h ha almeno la sua eccedenza (1 h) e al più le sue ore', vC.every(x=>x>=1-1/6-1e-6 && x<=4+1e-6) && gC.e.supp>dC.length, 'supp '+gC.e.supp.toFixed(3)+' · '+Math.min(...vC).toFixed(3)+'–'+Math.max(...vC).toFixed(3));
  T('I14 POCHE: nessuna supplementare', Object.keys(S['PROVA POCHE'].sup).length===0 && S['PROVA POCHE'].e.supp===0);
  T('I15 zero errori di pagina', E.length===0 && V.E.length===0, JSON.stringify(E));
  await ctx.close();
  for (const w of [390,1280,1500,1920,2400]){ const o=await apri(br,'http://127.0.0.1:8300/dip/index.html',w);
    const r=await o.pg.evaluate(()=>{ const bs=[...document.querySelectorAll('.app-header button')]; const s=bs.find(b=>/💾 Salva/.test(b.textContent));
      const nb=bs.find(b=>/inizio settimana/.test(b.textContent)); const tops=bs.map(b=>Math.round(b.getBoundingClientRect().top)); const h=document.querySelector('.app-header').getBoundingClientRect().height;
      return {sw:document.documentElement.scrollWidth, iw:innerWidth, sTop:Math.round(s.getBoundingClientRect().top), minTop:Math.min(...tops), nb:!!nb, nbH:nb?Math.round(nb.getBoundingClientRect().height):0, hh:Math.round(h)}; });
    T('I16 '+w+'px: niente scorrimento laterale, pulsante nuovo visibile, 💾 nella prima riga', r.sw<=r.iw && r.nb && r.nbH>0 && (w<761 || Math.abs(r.sTop-r.minTop)<=6), JSON.stringify(r));
    if (PNG && (w===1280||w===1920)){ sh('mkdir -p '+JSON.stringify(PNG)); await o.pg.screenshot({path:PNG+'/ver250-testata-'+w+'.png',clip:{x:0,y:0,width:w,height:230}}); }
    await o.ctx.close(); }
  if (PNG){ sh('pdftoppm -png -r 80 -f 1 -l 1 '+JSON.stringify(N.n.out)+' '+JSON.stringify(PNG+'/ver250-report-di-prima')); sh('pdftoppm -png -r 80 -f 1 -l 1 '+JSON.stringify(N.i.out)+' '+JSON.stringify(PNG+'/ver250-report-inizio')); }
  console.log('\nver250: '+P+' superati, '+F+' falliti'); await br.close(); process.exit(F?1:0); })();
