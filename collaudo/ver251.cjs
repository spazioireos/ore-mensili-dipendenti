/* Collaudo ver251 (dati INVENTATI): i tre report per le paghe hanno nomi chiari (Christian, 22/12/2026: «Sì, chiama i pulsanti
   in modo chiaro»): «Report paghe: straordinari sui giorni con più ore / divisi in proporzione / a inizio settimana». Confronto con la
   ver250 congelata: stessi tre PDF (testo intero), cambiano solo le scritte dei pulsanti e il titolo della finestra.
   Banco: bash collaudo/prepara-banco.sh ver250 (server 8300). Poi: node collaudo/ver251.cjs [cartella-png] */
const { chromium } = (function(){ try { return require('playwright'); } catch(e) { return require('/opt/node-tools/node_modules/playwright'); } })();
const cp=require('child_process'); const sh=(c)=>cp.execSync(c,{encoding:'utf8'});
const PNG=process.argv[2]||'';
const K={APPV:(require('fs').readFileSync(__dirname+'/../index.html','utf8').match(/const APP_VER = "(ver\d+)"/)||[])[1]};   /* versione letta dal file (attesa aggiornata, non aggirata) */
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
const VEC=['🖨️ Report PDF A4 per le paghe','🖨️ Report PDF A4 per le paghe (straordinari spalmati)','🖨️ Report PDF A4 per le paghe (straordinari a inizio settimana)'];
const NUO=['🖨️ Report paghe: straordinari sui giorni con più ore','🖨️ Report paghe: straordinari divisi in proporzione','🖨️ Report paghe: straordinari a inizio settimana'];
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

const conta=async(pg,L)=>{ const o=[]; for(const n of L) o.push(await pg.getByRole('button',{name:n,exact:true}).count()); return o; };
(async()=>{ sh('mkdir -p '+JSON.stringify(__dirname+'/out')); const br=await chromium.launch({args:['--no-sandbox']});
  const V={}; { const {ctx,pg,E}=await apri(br,'http://127.0.0.1:8300/ver250/index.html'); V.vec=await conta(pg,VEC); V.nuo=await conta(pg,NUO); V.p=[]; for(let i=0;i<3;i++) V.p.push(await pdf(pg,VEC[i],'v250c-'+i)); V.E=E; await ctx.close(); }
  const {ctx,pg,E}=await apri(br,'http://127.0.0.1:8300/dip/index.html');
  const N={vec:await conta(pg,VEC), nuo:await conta(pg,NUO), p:[]};
  T('J00 targhetta ver251 o successiva (letta dal file: attesa aggiornata, non aggirata)', new RegExp(K.APPV).test(await pg.locator('.app-rev').innerText()));
  T('J01 ver250: i tre nomi vecchi; ver251: i tre nomi nuovi, nessuno vecchio', V.vec.join()==='1,1,1' && V.nuo.join()==='0,0,0' && N.vec.join()==='0,0,0' && N.nuo.join()==='1,1,1', V.vec+' '+V.nuo+' / '+N.vec+' '+N.nuo);
  await pg.getByRole('button',{name:NUO[2],exact:true}).click(); await pg.waitForTimeout(500);
  const tit=await pg.locator('.modal h2').first().innerText(); T('J02 titolo della finestra col nome nuovo', /Esporta Report paghe: straordinari a inizio settimana/.test(tit), tit);
  await pg.keyboard.press('Escape'); const ann=pg.getByRole('button',{name:/Annulla/}); if(await ann.count()) await ann.first().click(); await pg.waitForTimeout(300);
  for(let i=0;i<3;i++) N.p.push(await pdf(pg,NUO[i],'v251-'+i));
  T('J03 i tre PDF si generano', V.p.every(x=>!!x) && N.p.every(x=>!!x));
  ['sui giorni con più ore','divisi in proporzione','a inizio settimana'].forEach((n,i)=>T('J0'+(4+i)+' «'+n+'»: PDF identico a quello della ver250 (testo intero)', V.p[i].tutto===N.p[i].tutto && V.p[i].pagine===N.p[i].pagine, N.p[i].pagine+' pagine'));
  T('J07 nomi dei file come prima, con ver251', new RegExp('Ore da riportare a cedolino - \\d{2}[a-z]{3}\\d{2} - '+K.APPV+' - ').test(N.p[0].nomeFile) && new RegExp('straordinari spalmati - \\d{2}[a-z]{3}\\d{2} - '+K.APPV+'').test(N.p[1].nomeFile) && new RegExp('straordinari a inizio settimana - \\d{2}[a-z]{3}\\d{2} - '+K.APPV+'').test(N.p[2].nomeFile), N.p.map(x=>x.nomeFile).join(' | '));
  T('J08 zero errori di pagina', E.length===0 && V.E.length===0, JSON.stringify(E));
  await ctx.close();
  for(const w of [390,1280,1500,1920,2400]){ const o=await apri(br,'http://127.0.0.1:8300/dip/index.html',w);
    const r=await o.pg.evaluate(n=>{ const bs=[...document.querySelectorAll('.app-header button')].filter(b=>b.offsetParent); const tops=bs.map(b=>b.getBoundingClientRect().top); const s=document.querySelector('.app-header .btn-save');
      const vis=n.map(t=>bs.some(b=>b.innerText.trim()===t&&b.getBoundingClientRect().height>0));
      return {sw:document.documentElement.scrollWidth, iw:innerWidth, vis:vis.join(), sTop:s?Math.round(s.getBoundingClientRect().top):-1, minTop:Math.round(Math.min(...tops)), h:Math.round(document.querySelector('.app-header').getBoundingClientRect().height)}; },NUO);
    T('J09 '+w+'px: niente scorrimento laterale, i tre pulsanti visibili, 💾 nella prima riga', r.sw<=r.iw && r.vis==='true,true,true' && (w<761 || Math.abs(r.sTop-r.minTop)<=6), JSON.stringify(r));
    if (PNG && (w===1280||w===1920)){ sh('mkdir -p '+JSON.stringify(PNG)); await o.pg.screenshot({path:PNG+'/ver251-testata-'+w+'.png',clip:{x:0,y:0,width:w,height:230}}); }
    await o.ctx.close(); }
  await br.close(); console.log('\nver251: '+P+' superati, '+F+' falliti'); process.exit(F?1:0); })();
