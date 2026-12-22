/* Collaudo ver221 (dati INVENTATI): giornate EXF e permessi orari EXF in UNA voce «EXF» (Christian, 02/12/2026: «A»),
   nello schema del «🖨️ Report PDF A4 per le paghe» e nel riquadro «🧾 DA INSERIRE A CEDOLINO» del Tabellone.
   Confronto con la ver220 congelata: stesse ore dei giorni, stesso totale dei «di cui», stesse ORE DOVUTE e SUPPLEMENTARI.
   Banco: python3 collaudo/rigenera.py ver220 ; server su 8300 da collaudo/.banco. Poi: node collaudo/ver221.cjs [cartella-png] */
const { chromium } = (function(){ try { return require('playwright'); } catch(e) { return require('/opt/node-tools/node_modules/playwright'); } })();
const cp=require('child_process'); const sh=(c)=>cp.execSync(c,{encoding:'utf8'});
const PNG=process.argv[2]||'';
let P=0,F=0; const T=(n,c,d)=>{(c?P++:F++);console.log((c?'  OK  ':'  NO  ')+n+(d!==undefined?'  -> '+d:''));};
function ott(fn){ const g={}; for(let d=1;d<=31;d++){ const wd=new Date(2026,9,d).getDay(); const v=fn(d,wd); if(v!=null) g[d]=v; } return g; }
/* 18 h su 6 giorni: quota 3 h. A: EXF il 5 e il 6 (2 gg) + EXF orario 3 h il 7 + LUTTO orario 1 h l'8.
   B: solo EXF orario 1,25 h il 13. C: solo EXF a giornate (2 gg). */
const base=()=>ott((d,wd)=>wd!==0?'3':null);
const gA=Object.assign(base(),{5:'EXF',6:'EXF'}), gC=Object.assign(base(),{12:'EXF',13:'EXF'});
const dp=(id,nome,ore)=>({id,nome,oreSett:ore,livello:'D1',tipoContratto:'indeterminato',mensilizzato:true,mensilizzatoDal:'01/10/2026',dataAssunzione:'01/01/2020'});
const ST={ anni:[2026], dipendenti:[dp('a','PROVA EXFMISTO',18), dp('b','PROVA EXFORE',18), dp('c','PROVA EXFGIORNI',18)],
  dati:{'2026-10':{ a:{giorni:gA, permessi:{7:{ore:3,tipo:'EXF'},8:{ore:1,tipo:'LUTTO'}}}, b:{giorni:base(), permessi:{13:{ore:1.25,tipo:'EXF'}}}, c:{giorni:gC} }}, costoComune:{} };
async function apri(br,url){ const ctx=await br.newContext({viewport:{width:1500,height:1100},acceptDownloads:true}); const pg=await ctx.newPage(); const E=[]; pg.on('pageerror',e=>E.push(e.message.slice(0,200)));
  await pg.addInitScript(x=>{ if(!sessionStorage.getItem('_s')){ localStorage.setItem('spazioireos_reportore_v1',JSON.stringify(x)); sessionStorage.setItem('_s','1'); } },ST); await pg.goto(url,{waitUntil:'domcontentloaded'}); await pg.waitForTimeout(4500);
  const pins=pg.locator('input[type=password]'); if(await pins.count()>=2){ await pins.nth(0).fill('1234'); await pins.nth(1).fill('1234'); await pg.getByRole('button',{name:/Crea PIN/i}).first().click(); await pg.waitForTimeout(1800); }
  return {ctx,pg,E}; }
async function vaiOttobre(pg){ const t=pg.locator('.tabs button, .tabs .tab').filter({hasText:/OTT/i}); if(await t.count()) { await t.first().click(); await pg.waitForTimeout(900); } }
async function pdf(pg,tag){ await pg.getByRole('button',{name:/^🖨️ (Report PDF A4 per le paghe|Report paghe: straordinari sui giorni con più ore)$/}).first().click(); await pg.waitForTimeout(700);
  const sel=pg.locator('.modal select'); await sel.nth(0).selectOption('10'); await sel.nth(1).selectOption('2026');
  const dlP=pg.waitForEvent('download',{timeout:30000}).catch(()=>null); await pg.getByRole('button',{name:/^Genera /}).first().click(); const dl=await dlP; if(!dl) return null;
  const out=__dirname+'/out/'+tag+'-paghe.pdf'; await dl.saveAs(out); return out; }
async function boxes(pg){ return pg.evaluate(()=>[...document.querySelectorAll('.emp-card')].map(c=>{ const n=(c.querySelector('.emp-name,.nome-blocco')||{}).innerText||'';
  const b=c.querySelector('.ced-box'); const righe={}; if(b) b.querySelectorAll('tr').forEach(tr=>{ const td=tr.querySelectorAll('td'); if(td.length>=3) righe[td[0].innerText.trim()]=[td[1].innerText.trim(), td[2].innerText.trim()]; });
  return {n:n.split('\n')[0], righe}; })); }
const hm=s=>{ const m=/^(\d+),(\d{2})$/.exec(s); return m? +m[1]+(+m[2])/60 : NaN; };
const giorniNum=t=>t.split('\n').filter(r=>/^\s*\d{1,2} (lun|mar|mer|gio|ven|sab|dom)/.test(r)).map(r=>r.replace(/\s+/g,' ').trim()).join('\n');
/* le righe dello schema di ogni mezza pagina: etichetta → centesimi */
function schema(t){ const i=t.indexOf('ORE DOVUTE'); if(i<0) return null; const z=t.slice(i).split('\n'); const o=[];
  z.forEach(r=>{ const m=/^\s*((?:ORE |di cui).*?)\s{2,}(\d+,\d{2}) \(/.exec(r); if(m) o.push([m[1].replace(/\s+/g,' ').trim(), m[2]]); }); return o; }
const cent=s=>+s.replace(',','.');
(async()=>{ sh('mkdir -p '+JSON.stringify(__dirname+'/out')); const br=await chromium.launch({args:['--no-sandbox']}); const R={};
  for (const [tag,url] of [['v220','http://127.0.0.1:8300/ver220/index.html'],['v221','http://127.0.0.1:8300/dip/index.html']]){
    const {ctx,pg,E}=await apri(br,url); await vaiOttobre(pg); const bx=await boxes(pg); const out=await pdf(pg,tag);
    R[tag]={E,bx,out}; await ctx.close(); }
  const PM=require('./paghe-meta.cjs');
  T('V00 i due PDF si generano', !!R.v220.out && !!R.v221.out);
  const ma=PM.testoPaghe(R.v220.out).txt.split('\f'), mb=PM.testoPaghe(R.v221.out).txt.split('\f');
  const per=(arr,nome)=>arr.find(t=>t.includes(nome))||'';
  const sA0=schema(per(ma,'EXFMISTO')), sA1=schema(per(mb,'EXFMISTO')), sB0=schema(per(ma,'EXFORE')), sB1=schema(per(mb,'EXFORE')), sC0=schema(per(ma,'EXFGIORNI')), sC1=schema(per(mb,'EXFGIORNI'));
  console.log('ver220 A:',JSON.stringify(sA0)); console.log('ver221 A:',JSON.stringify(sA1)); console.log('ver221 B:',JSON.stringify(sB1));
  const L=(s,re)=>(s||[]).find(r=>re.test(r[0]));
  T('V01 ver220: la giornata EXF e il permesso orario EXF stavano in due righe', !!L(sA0,/^di cui EXF$/) && !!L(sA0,/^di cui permessi retribuiti$/));
  const exfA=L(sA1,/^di cui EXF/), peA=L(sA1,/^di cui permessi retribuiti/);
  T('V02 ver221: una riga «di cui EXF (2 gg + 3 h a ore)» = 6 + 3 = 9,00', !!exfA && exfA[0]==='di cui EXF (2 gg + 3 h a ore)' && exfA[1]==='9,00', JSON.stringify(exfA));
  T('V03 ver221: «di cui permessi retribuiti» resta col solo LUTTO, 1,00', !!peA && peA[1]==='1,00', JSON.stringify(peA));
  T('V04 la riga EXF della ver221 = EXF + permessi EXF della ver220', !!exfA && Math.abs(cent(exfA[1]) - (cent(L(sA0,/^di cui EXF$/)[1]) + cent(L(sA0,/^di cui permessi retribuiti$/)[1]) - 1)) < 0.006);
  const somma=s=>(s||[]).filter(r=>/^di cui/.test(r[0])).reduce((a,r)=>a+cent(r[1]),0);
  for (const [k,s0,s1] of [['A',sA0,sA1],['B',sB0,sB1],['C',sC0,sC1]]){
    T('V05'+k+' i «di cui» sommano uguale alla ver220 e alle ORE DOVUTE', s0 && s1 && Math.abs(somma(s0)-somma(s1))<0.006 && Math.abs(somma(s1)-cent(L(s1,/^ORE DOVUTE/)[1]))<0.006, somma(s0).toFixed(2)+' / '+somma(s1).toFixed(2));
    T('V06'+k+' ORE DOVUTE e ORE SUPPLEMENTARI identiche alla ver220', s0 && s1 && L(s0,/^ORE DOVUTE/)[1]===L(s1,/^ORE DOVUTE/)[1] && L(s0,/^ORE SUPPL/)[1]===L(s1,/^ORE SUPPL/)[1]);
  }
  const exfB=L(sB1,/^di cui EXF/);
  T('V07 solo ore: «di cui EXF (1 h e 15 min a ore)» 1,25 e nessuna riga dei permessi', !!exfB && exfB[0]==='di cui EXF (1 h e 15 min a ore)' && exfB[1]==='1,25' && !L(sB1,/^di cui permessi/), JSON.stringify(sB1));
  T('V08 solo giornate: lo schema è identico alla ver220 («di cui EXF» senza parentesi)', JSON.stringify(sC0)===JSON.stringify(sC1), JSON.stringify(sC1));
  T('V09 le celle dei giorni sono identiche alla ver220 (tutte e tre le persone)', ['EXFMISTO','EXFORE','EXFGIORNI'].every(n=>giorniNum(per(ma,n))===giorniNum(per(mb,n)) && giorniNum(per(mb,n)).length>50));
  /* riquadro «Da inserire a cedolino» */
  const bx=(tag,nome)=>(R[tag].bx.find(x=>x.n.includes(nome))||{righe:{}}).righe;
  const a0=bx('v220','EXFMISTO'), a1=bx('v221','EXFMISTO'), b1=bx('v221','EXFORE'), c0=bx('v220','EXFGIORNI'), c1=bx('v221','EXFGIORNI');
  const AL='di cui altre assenze retribuite', PR='di cui permessi retribuiti';
  console.log('box ver221 A:',JSON.stringify([a1[AL],a1[PR]]));
  T('V10 box ver220: EXF 6 h fra le altre assenze, permessi 4 h', !!a0[AL] && a0[AL][0]==='6,000 h' && a0[PR][0]==='4,000 h', JSON.stringify([a0[AL],a0[PR]]));
  T('V11 box ver221: altre assenze 9,000 h con «EXF 2 gg + 3,000 h a ore», permessi 1,000 h', !!a1[AL] && a1[AL][0]==='9,000 h' && /EXF 2 gg \+ 3,000 h a ore/.test(a1[AL][1]) && a1[PR][0]==='1,000 h', JSON.stringify([a1[AL],a1[PR]]));
  T('V12 box ver221 solo ore: «EXF 1,250 h a ore», permessi 0,000 h «nessuno»', !!b1[AL] && /EXF 1,250 h a ore/.test(b1[AL][1]) && b1[AL][0]==='1,250 h' && b1[PR][0]==='0,000 h' && /nessuno/.test(b1[PR][1]), JSON.stringify([b1[AL],b1[PR]]));
  T('V13 box solo giornate identico alla ver220', JSON.stringify(c0)===JSON.stringify(c1) && Object.keys(c1).length>5);
  const resto=(x)=>{ const y=Object.assign({},x); delete y[AL]; delete y[PR]; return JSON.stringify(y); };
  T('V14 box: tutte le altre righe identiche alla ver220 (ORE MENSILI, ordinarie, supplementari, festività…)', resto(a0)===resto(a1) && Object.keys(a1).length>5);
  T('V15 zero errori di pagina', R.v221.E.length===0, R.v221.E.join(' | '));
  if (PNG){ sh('pdftoppm -png -r 80 -f 1 -l 1 '+JSON.stringify(R.v221.out)+' '+JSON.stringify(PNG+'/ver221')); }
  await br.close(); console.log('\nver221: '+P+' superati, '+F+' falliti'); process.exit(F?1:0); })();
