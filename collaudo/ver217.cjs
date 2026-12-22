/* Collaudo ver217 (nato da ver216.cjs) (dati INVENTATI): «🖨️ Report PDF A4 per le paghe» — Christian, 02/12/2026: «di cui ore lavorate» → «di cui ore
   lavorate ordinarie»; «maggiorate del 27%» → «straordinarie/extra»; «assenze retribuite» → «assenze giustificate»; MAL 0h → «MAL 0h
   (non pagare)»; AN in grassetto dentro una pastiglia grigiolina. Confronto con la ver215 congelata: stessi numeri.
   ver217 (Christian, 02/12/2026: «Semplicemente non le evidenzi nella singola cella del report paghe»): nelle celle dei
   giorni con MAL 0h compare solo «MAL 0h (non pagare)», senza ore; schema e totali identici alla ver216.
   Banco: python3 collaudo/rigenera.py ver216 ; server su 8300 da collaudo/.banco. Poi: node collaudo/ver217.cjs [cartella-png] */
const { chromium } = (function(){ try { return require('playwright'); } catch(e) { return require('/opt/node-tools/node_modules/playwright'); } })();
const cp=require('child_process'); const sh=(c)=>cp.execSync(c,{encoding:'utf8'});
const PNG=process.argv[2]||'';
let P=0,F=0; const T=(n,c,d)=>{(c?P++:F++);console.log((c?'  OK  ':'  NO  ')+n+(d!==undefined?'  -> '+d:''));};
function ott(fn){ const g={}; for(let d=1;d<=31;d++){ const wd=new Date(2026,9,d).getDay(); const v=fn(d,wd); if(v!=null) g[d]=v; } return g; }
/* PROVA ANMAL: 19 h su 5 giorni, sabati AN, MAL 0h il 5-7, MAL l'8-9, poi ore */
function ottA(){ return ott((d,wd)=>{ if(wd===0) return null; if(wd===6) return 'AN'; if(d>=5&&d<=7) return 'MAL 0h'; if(d===8||d===9) return 'MAL'; return d%2?'4,75':'5'; }); }
/* PROVA EXTRA: 18 h su 6 giorni, 4 h tutti i giorni (supplementari) */
function ottB(){ return ott((d,wd)=>wd!==0?'4':null); }
const dp=(id,nome,ore)=>({id,nome,oreSett:ore,livello:'D1',tipoContratto:'indeterminato',mensilizzato:true,mensilizzatoDal:'01/10/2026',dataAssunzione:'01/01/2020'});
const ST={ anni:[2026], dipendenti:[Object.assign(dp('a','PROVA ANMAL',19),{ana:{ggSettCosto:'5'}}), dp('b','PROVA EXTRA',18)],
  dati:{'2026-10':{ a:{giorni:ottA()}, b:{giorni:ottB()} }}, costoComune:{} };
async function apri(br,url){ const ctx=await br.newContext({viewport:{width:1500,height:1100},acceptDownloads:true}); const pg=await ctx.newPage(); const E=[]; pg.on('pageerror',e=>E.push(e.message.slice(0,200)));
  await pg.addInitScript(x=>{ if(!sessionStorage.getItem('_s')){ localStorage.setItem('spazioireos_reportore_v1',JSON.stringify(x)); sessionStorage.setItem('_s','1'); } },ST); await pg.goto(url,{waitUntil:'domcontentloaded'}); await pg.waitForTimeout(4500);
  const pins=pg.locator('input[type=password]'); if(await pins.count()>=2){ await pins.nth(0).fill('1234'); await pins.nth(1).fill('1234'); await pg.getByRole('button',{name:/Crea PIN/i}).first().click(); await pg.waitForTimeout(1800); }
  return {ctx,pg,E}; }
async function pdf(pg,tag){ await pg.getByRole('button',{name:/^🖨️ (Report PDF A4 per le paghe|Report paghe: straordinari sui giorni con più ore)$/}).first().click(); await pg.waitForTimeout(700);
  const sel=pg.locator('.modal select'); await sel.nth(0).selectOption('10'); await sel.nth(1).selectOption('2026');
  const dlP=pg.waitForEvent('download',{timeout:30000}).catch(()=>null); await pg.getByRole('button',{name:/^Genera /}).first().click(); const dl=await dlP; if(!dl) return null;
  const out=__dirname+'/out/'+tag+'-paghe.pdf'; await dl.saveAs(out); return out; }
const hm=s=>{ const m=/^(\d+),(\d{2})$/.exec(s); return m? +m[1]+(+m[2])/60 : NaN; };
const numeri=t=>[...t.matchAll(/(\d+,\d{2}) \(/g)].map(x=>x[1]).join(' ');
(async()=>{ sh('mkdir -p '+JSON.stringify(__dirname+'/out')); const br=await chromium.launch({args:['--no-sandbox']}); const R={};
  for (const [tag,url] of [['v216','http://127.0.0.1:8300/ver216/index.html'],['v217','http://127.0.0.1:8300/dip/index.html']]){
    const {ctx,pg,E}=await apri(br,url); const out=await pdf(pg,tag); R[tag]={E,out,txt: out? sh('pdftotext -layout '+JSON.stringify(out)+' -'):'' }; await ctx.close(); }
  const a=R.v216.txt, b=R.v217.txt;
  T('W00 i due PDF si generano', !!R.v216.out && !!R.v217.out);
  const PM=require('./paghe-meta.cjs'); const mezze=f=>PM.testoPaghe(f).txt.split('\f');
  const ma=mezze(R.v216.out), mb=mezze(R.v217.out);
  const riga=(t,g)=>{ const L=t.split('\n'); const i=L.findIndex(r=>new RegExp('^\\s*'+g+' (lun|mar|mer|gio|ven|sab|dom)\\b').test(r)); return i<0?'':[L[i-1]||'',L[i],L[i+1]||''].join(' | '); };
  T('W01 ver216: la cella della MAL 0h aveva le ore', /MAL 0h \(non pagare\) 3,45/.test(a));
  const giorniMal0=[5,6,7].map(g=>riga(mb[0],g));
  T('W02 ver217: nelle celle del 5, 6, 7 «MAL 0h (non pagare)» senza ore', /MAL 0h \(non pagare\)/.test(b) && !/MAL 0h \(non pagare\) \d/.test(b) && (b.match(/MAL 0h \(non pagare\)/g)||[]).length===4, giorniMal0.map(x=>x.replace(/\s+/g,' ').slice(0,90)).join(' // '));
  T('W03 la MAL pagata (8 e 9) conserva le ore nella cella', /MAL 3,50 \(3 h e 50 min\)/.test(b) && (b.match(/MAL 3,50/g)||[]).length===2);
  const sch=t=>{ const m=/di cui MAL 0h \(non pagare\)\s+(\d+,\d{2} \([^)]*\))/.exec(t); return m?m[1]:''; };
  T('W04 nello schema la riga «di cui MAL 0h (non pagare)» ha ancora le ore (11,33)', sch(b)!=='' && sch(b)===sch(a), sch(a)+' / '+sch(b));
  const tot=t=>{ const m=/TOTALE[^\n]*/.exec(t); return m?m[0].replace(/\s+/g,' '):''; };
  T('W05 la riga TOTALE è identica (assenze giustificate comprese)', tot(a)===tot(b) && /19,00/.test(tot(b)), tot(b));
  const num=t=>[...t.matchAll(/(\d+,\d{2})/g)].map(x=>x[1]);
  const diff=(x,y)=>{ const c={}; x.forEach(v=>c[v]=(c[v]||0)+1); y.forEach(v=>c[v]=(c[v]||0)-1); return Object.keys(c).filter(k=>c[k]).map(k=>k+':'+c[k]).sort().join(' '); };
  T('W06 rispetto alla ver216 mancano SOLO i tre numeri delle celle MAL 0h (3,45 · 3,45 · 3,50)', diff(num(ma[0]),num(mb[0]))==='3,45:2 3,50:1', diff(num(ma[0]),num(mb[0])));
  T('W07 l\'altra persona (senza MAL 0h) ha il PDF identico', JSON.stringify(num(ma[2]||''))===JSON.stringify(num(mb[2]||'')) && num(mb[2]||'').length>20);
  T('W08 diciture della ver216 ancora presenti', /Assenze giustificate/.test(b) && /di cui ore lavorate ordinarie/.test(b) && /straordinarie\/extra/.test(b) && (b.match(/\d+ sab\s+AN/g)||[]).length>=4);
  T('W09 zero errori di pagina', R.v217.E.length===0, R.v217.E.join(' | '));
  if (PNG){ sh('pdftoppm -png -r 110 -f 1 -l 1 '+JSON.stringify(R.v217.out)+' '+JSON.stringify(PNG+'/ver217')); }
  await br.close(); console.log('\nver217: '+P+' superati, '+F+' falliti'); process.exit(F?1:0); })();
