/* Collaudo ver249 (dati INVENTATI): secondo pulsante «🖨️ Report PDF A4 per le paghe (straordinari spalmati)»
   (Christian, 22/12/2026: «Crea un secondo pulsante report paghe con questo sistema», cioè le supplementari del mese spalmate
   in proporzione all'eccedenza di ogni giorno oltre la quota). Confronto con la ver248 congelata: il report di prima è identico;
   in quello nuovo stesso totale, stessi minuti ammessi, ogni giorno = ore scritte, supplementari divise in proporzione.
   Banco: bash collaudo/prepara-banco.sh ver248 (server 8300). Poi: node collaudo/ver249.cjs [cartella-png] */
const { chromium } = (function(){ try { return require('playwright'); } catch(e) { return require('/opt/node-tools/node_modules/playwright'); } })();
const cp=require('child_process'); const sh=(c)=>cp.execSync(c,{encoding:'utf8'});
const PNG=process.argv[2]||'';
let P=0,F=0; const T=(n,c,d)=>{(c?P++:F++);console.log((c?'  OK  ':'  NO  ')+n+(d!==undefined?'  -> '+d:''));};
/* ottobre 2026: 27 giorni non domenicali; i giorni lavorativi si numerano in ordine (k = 0..26) */
function ott(fn){ const g={}; let k=0; for(let d=1;d<=31;d++){ const wd=new Date(2026,9,d).getDay(); if(wd===0) continue; const v=fn(k++,d); if(v!=null) g[d]=v; } return g; }
const dp=(id,nome,ore)=>({id,nome,oreSett:ore,livello:'D1',tipoContratto:'indeterminato',mensilizzato:true,mensilizzatoDal:'01/10/2026',dataAssunzione:'01/01/2020'});
const ST={ anni:[2026], dipendenti:[dp('a','PROVA SPALMA',18), dp('b','PROVA DIVERSE',18), dp('c','PROVA PIENA',18), dp('d','PROVA POCHE',18)],
  dati:{'2026-10':{
    a:{giorni:ott(k=>k<10?'5':(k<20?'2':'3'))},
    b:{giorni:ott(k=>k<5?'6':(k<10?'4':(k<20?'2':'3')))},
    c:{giorni:ott(k=>k<8?'MAL':'4')},
    d:{giorni:ott(()=>'2')} }}, costoComune:{} };
const NORM='🖨️ Report PDF A4 per le paghe', SPAL='🖨️ Report PDF A4 per le paghe (straordinari spalmati)';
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
  const V={}; { const {ctx,pg,E}=await apri(br,'http://127.0.0.1:8300/ver248/index.html'); V.n=await pdf(pg,NORM,'v248-norm'); V.E=E; V.btn=await pg.getByRole('button',{name:SPAL,exact:true}).count(); await ctx.close(); }
  const N={}; const {ctx,pg,E}=await apri(br,'http://127.0.0.1:8300/dip/index.html');
  N.btn=await pg.getByRole('button',{name:SPAL,exact:true}).count();
  const eng=await pg.evaluate(()=>{ const st=JSON.parse(localStorage.getItem('spazioireos_reportore_v1')); const o={}; st.dipendenti.forEach(dp=>{ const T=tsMese(st,dp,2026,10); if(!T) return;
    o[dp.nome]={ ordC:T.ordC, supp:T.supp, giorni:(getRecFrom(st,2026,10,dp.id).giorni||{}), q:quotaGiorno(dp,2026,10) }; }); return o; });
  N.n=await pdf(pg,NORM,'v249-norm'); N.s=await pdf(pg,SPAL,'v249-spal');
  T('S00 ver248: nessun secondo pulsante; ver249: il pulsante c\'è', V.btn===0 && N.btn===1, V.btn+' / '+N.btn);
  T('S01 i tre PDF si generano', !!V.n && !!N.n && !!N.s);
  T('S02 il report di prima della ver249 è identico a quello della ver248 (testo intero)', V.n.tutto===N.n.tutto);
  T('S03 nome del file «… Ore da riportare a cedolino - straordinari spalmati - … - ver249 - …pdf»', /Ore da riportare a cedolino - straordinari spalmati - \d{2}[a-z]{3}\d{2} - ver249 - \d{2}\.\d{2}\.pdf$/.test(N.s.nomeFile), N.s.nomeFile);
  T('S04 stessi fogli del report di prima', N.s.pagine===N.n.pagine, N.s.pagine+' / '+N.n.pagine);
  const S={}, O={};
  for (const nome of ['PROVA SPALMA','PROVA DIVERSE','PROVA PIENA','PROVA POCHE']){
    const t=per(N.s,nome), tn=per(N.n,nome), e=eng[nome]; const rr=righe(t), rn=righe(tn);
    let sO=0, sS=0, male=[], dif=[]; const sup={}, supN={};
    rr.forEach(x=>{ const scritto=String(e.giorni[x.d]==null?'':e.giorni[x.d]); const h=/^\d/.test(scritto)?parseFloat(scritto.replace(',','.')):0;
      const v=x.v.slice(0,2); if(v.length){ sO+=v[0]; if(v.length>1){ sS+=v[1]; sup[x.d]=v[1]; } }
      x.toks.slice(0,2).forEach(tk=>{ if(!ok5(+tk.split(',')[1])) male.push(x.d+':'+tk); });
      if(h>0 && Math.abs(v.reduce((a,b)=>a+b,0)-h)>0.01) dif.push(x.d+':'+x.toks.join('+')+'≠'+scritto); });
    rn.forEach(x=>{ if(x.v.length>1 && /^\d/.test(String(e.giorni[x.d]||''))) supN[x.d]=x.v[1]; });
    const am=/arrotondamento delle ore mensili: ([+-]\d+) min/.exec(t); const arr=am?(+am[1])/60:0;
    S[nome]={sup,e}; O[nome]=supN;
    T('S05 '+nome+': ogni giorno ordinarie + supplementari = ore scritte nel Tabellone', dif.length===0, dif.slice(0,5).join(' '));
    T('S06 '+nome+': ogni cella coi minuti ammessi', male.length===0, male.slice(0,5).join(' '));
    T('S07 '+nome+': supplementari = TS ('+e.supp.toFixed(3)+'), giorni + arrotondamento = ordinarie a cedolino', Math.abs(sS-e.supp)<0.0175 && Math.abs(sO+arr-e.ordC)<0.0175, 'supp '+sS.toFixed(3)+' · ord '+sO.toFixed(3)+(am?' '+am[1]+' min':''));
    T('S08 '+nome+': schema del cedolino identico al report di prima', schema(t)===schema(tn) && schema(t).length>50);
  }
  const gA=Object.keys(S['PROVA SPALMA'].e.giorni).filter(d=>S['PROVA SPALMA'].e.giorni[d]==='5');
  const vA=gA.map(d=>S['PROVA SPALMA'].sup[d]||0), vAn=gA.map(d=>O['PROVA SPALMA'][d]||0);
  T('S09 SPALMA: ver249 normale ammassa (qualche giorno da 5 h senza supplementari), spalmato le dà a tutti i 10 giorni', vAn.some(x=>x===0) && vA.every(x=>x>0), 'normale '+vAn.map(x=>x.toFixed(2)).join(' ')+' | spalmato '+vA.map(x=>x.toFixed(2)).join(' '));
  T('S10 SPALMA: fra i 10 giorni uguali al più 10 minuti di differenza', Math.max(...vA)-Math.min(...vA)<=1/6+1e-6, Math.min(...vA).toFixed(3)+' – '+Math.max(...vA).toFixed(3));
  const gB=S['PROVA DIVERSE'], d6=Object.keys(gB.e.giorni).filter(d=>gB.e.giorni[d]==='6'), d4=Object.keys(gB.e.giorni).filter(d=>gB.e.giorni[d]==='4');
  const m6=d6.reduce((a,d)=>a+(gB.sup[d]||0),0)/d6.length, m4=d4.reduce((a,d)=>a+(gB.sup[d]||0),0)/d4.length;
  T('S11 DIVERSE: i giorni da 6 h (eccedenza 3) prendono circa il triplo dei giorni da 4 h (eccedenza 1)', m4>0 && m6/m4>2.4 && m6/m4<3.6 && Object.keys(gB.e.giorni).filter(d=>/^[23]$/.test(gB.e.giorni[d])).every(d=>!(gB.sup[d]>0)), m6.toFixed(3)+' / '+m4.toFixed(3));
  const gC=S['PROVA PIENA'], dC=Object.keys(gC.e.giorni).filter(d=>gC.e.giorni[d]==='4'), vC=dC.map(d=>gC.sup[d]||0);
  T('S12 PIENA (supplementari oltre le eccedenze): ogni giorno da 4 h ha almeno 1 h e al più le sue ore', vC.every(x=>x>=1-1e-6 && x<=4+1e-6) && gC.e.supp>dC.length, 'supp '+gC.e.supp.toFixed(3)+' · '+Math.min(...vC).toFixed(3)+'–'+Math.max(...vC).toFixed(3));
  T('S13 POCHE: nessuna supplementare', Object.keys(S['PROVA POCHE'].sup).length===0 && S['PROVA POCHE'].e.supp===0);
  T('S14 zero errori di pagina', E.length===0 && V.E.length===0, JSON.stringify(E));
  await ctx.close();
  /* intestazione: il 💾 resta nella prima riga a 1280 e 1500; 390px senza scorrimento laterale */
  for (const w of [390,1280,1500]){ const o=await apri(br,'http://127.0.0.1:8300/dip/index.html',w);
    const r=await o.pg.evaluate(()=>{ const s=[...document.querySelectorAll('button')].find(b=>/💾 Salva/.test(b.textContent)); const t=document.querySelector('.hdr-tit')||document.querySelector('header h1')||document.querySelector('h1');
      const nb=[...document.querySelectorAll('button')].find(b=>/straordinari spalmati/.test(b.textContent)); return {sw:document.documentElement.scrollWidth, iw:innerWidth, sTop:s?s.getBoundingClientRect().top:-1, tTop:t?t.getBoundingClientRect().top:-1, nb:!!nb, nbH:nb?nb.getBoundingClientRect().height:0}; });
    T('S15 '+w+'px: niente scorrimento laterale, pulsante nuovo visibile (alto '+r.nbH+'px)', r.sw<=r.iw && r.nb && r.nbH>0, JSON.stringify(r));
    if (PNG && w===1280){ sh('mkdir -p '+JSON.stringify(PNG)); await o.pg.screenshot({path:PNG+'/ver249-testata-1280.png',clip:{x:0,y:0,width:1280,height:220}}); }
    await o.ctx.close(); }
  if (PNG){ sh('pdftoppm -png -r 80 -f 1 -l 1 '+JSON.stringify(N.n.out)+' '+JSON.stringify(PNG+'/ver249-report-di-prima')); sh('pdftoppm -png -r 80 -f 1 -l 1 '+JSON.stringify(N.s.out)+' '+JSON.stringify(PNG+'/ver249-report-spalmato')); }
  console.log('\nver249: '+P+' superati, '+F+' falliti'); await br.close(); process.exit(F?1:0); })();
