/* Collaudo ver216 (dati INVENTATI): «🖨️ Report PDF A4 per le paghe» — Christian, 02/12/2026: «di cui ore lavorate» → «di cui ore
   lavorate ordinarie»; «maggiorate del 27%» → «straordinarie/extra»; «assenze retribuite» → «assenze giustificate»; MAL 0h → «MAL 0h
   (non pagare)»; AN in grassetto dentro una pastiglia grigiolina. Confronto con la ver215 congelata: stessi numeri.
   Banco: python3 collaudo/rigenera.py ver215 ; server su 8300 da collaudo/.banco. Poi: node collaudo/ver216.cjs [cartella-png] */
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
  for (const [tag,url] of [['v215','http://127.0.0.1:8300/ver215/index.html'],['v216','http://127.0.0.1:8300/dip/index.html']]){
    const {ctx,pg,E}=await apri(br,url); const out=await pdf(pg,tag); R[tag]={E,out,txt: out? sh('pdftotext -layout '+JSON.stringify(out)+' -'):'' }; await ctx.close(); }
  const a=R.v215.txt, b=R.v216.txt;
  T('V00 i due PDF si generano', !!R.v215.out && !!R.v216.out);
  T('V01 ver215 aveva le diciture vecchie', /Assenze retribuite/.test(a) && /maggiorate del 27%/.test(a) && /maggiorate del 15% sul minimo|maggiorate del 27%/.test(a) && /di cui ore lavorate\s{2,}/.test(a));
  T('V02 intestazione «Assenze giustificate», niente più «Assenze retribuite»', /Assenze giustificate/.test(b) && !/Assenze retribuite/.test(b));
  T('V03 «di cui ore lavorate ordinarie»', (b.match(/di cui ore lavorate ordinarie/g)||[]).length===2, (b.match(/di cui ore lavorate ordinarie/g)||[]).length);
  T('V04 «ORE SUPPLEMENTARI, straordinarie/extra», niente più «maggiorate»', (b.match(/ORE SUPPLEMENTARI, straordinarie\/extra/g)||[]).length===2 && !/maggiorate/.test(b));
  T('V05 MAL 0h nello schema: «di cui MAL 0h (non pagare)»', /di cui MAL 0h \(non pagare\)/.test(b));
  T('V06 MAL 0h nelle celle dei giorni (5, 6, 7) e nello schema: 4 volte «MAL 0h (non pagare)», e nessun «MAL 0h» senza', (b.match(/MAL 0h \(non pagare\)/g)||[]).length===4 && (b.match(/MAL 0h/g)||[]).length===4, (b.match(/MAL 0h \(non pagare\)/g)||[]).length);
  T('V07 MAL (pagata) senza «(non pagare)»', /di cui MAL\s{2,}/.test(b));
  T('V08 «AN» c\'è ancora accanto ai sabati', (b.match(/\d+ sab\s+AN/g)||[]).length===(a.match(/\d+ sab\s+AN/g)||[]).length && (b.match(/\d+ sab\s+AN/g)||[]).length>=4, (b.match(/\d+ sab\s+AN/g)||[]).length);
  /* le righe vanno a capo diversamente («MAL 0h (non pagare) …» è più lungo): si confrontano i numeri di ogni mezza pagina, ordinati */
  const PM=require('./paghe-meta.cjs'); const per=f=>PM.testoPaghe(f).txt.split('\f').map(t=>[...t.matchAll(/(\d+,\d{2})/g)].map(x=>x[1]).sort().join(' '));
  const na=per(R.v215.out), nb=per(R.v216.out);
  /* ver217 (02/12/2026): nelle celle MAL 0h non si scrivono più le ore («MAL 0h (non pagare)» senza numero). Quindi rispetto alla ver215
     mancano ESATTAMENTE i numeri di quelle tre celle (giorni 5, 6, 7) e nessun numero è in più o cambiato. Attesa aggiornata, non aggirata. */
  const togli=(A,B)=>{ const r=A.split(' ').filter(x=>x); for(const x of B.split(' ').filter(x=>x)){ const i=r.indexOf(x); if(i<0) return null; r.splice(i,1); } return r; };
  const dif=na.map((x,i)=>togli(x,nb[i]||''));
  T('V09 numeri identici alla ver215 persona per persona, tolti solo i 3 numeri delle celle MAL 0h (ver217)', na.filter(x=>x).length===2 && na[0].length>20 && dif.every(d=>d!==null) && dif.map(d=>d.length).reduce((s,n)=>s+n,0)===3 && dif.filter(d=>d.length).length===1, na.map(x=>x.split(' ').length).join(' + ')+' numeri; mancano '+dif.map(d=>d?d.join('/')||'—':'ERR').join(' | '));
  const pa=+(/^Pages:\s+(\d+)/m.exec(sh('pdfinfo '+JSON.stringify(R.v215.out)))||[0,0])[1], pb=+(/^Pages:\s+(\d+)/m.exec(sh('pdfinfo '+JSON.stringify(R.v216.out)))||[0,0])[1];
  T('V10 stesse pagine ('+pa+' → '+pb+')', pa===pb);
  /* la pastiglia: nel disegno del PDF ci sono rettangoli arrotondati grigi solo nella ver216 */
/* la pastiglia: pixel del grigio (226,228,232) nella colonna «Giorno» della prima persona, ver215 contro ver216 */
  const px=f=>{ const png=__dirname+'/out/'+require('path').basename(f,'.pdf'); sh('pdftoppm -png -r 110 -f 1 -l 1 '+JSON.stringify(f)+' '+JSON.stringify(png));
    return +sh('python3 -c "from PIL import Image\nim=Image.open(\''+png+'-1.png\').convert(\'RGB\')\nw,h=im.size\nprint(sum(1 for y in range(h) for x in range(int(w*0.15)) if all(abs(a-b)<=3 for a,b in zip(im.getpixel((x,y)),(226,228,232)))))"').trim(); };
  const pill=[px(R.v215.out), px(R.v216.out)];
  T('V11 pastiglia grigiolina disegnata accanto ai sabati AN solo nella ver216', pill[1]-pill[0]>400, pill.join(' → ')+' pixel');
  T('V12 zero errori di pagina', R.v216.E.length===0, R.v216.E.join(' | '));
  if (PNG){ sh('pdftoppm -png -r 110 -f 1 -l 1 '+JSON.stringify(R.v216.out)+' '+JSON.stringify(PNG+'/ver216')); }
  await br.close(); console.log('\nver216: '+P+' superati, '+F+' falliti'); process.exit(F?1:0); })();
