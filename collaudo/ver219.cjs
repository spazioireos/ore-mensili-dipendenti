/* Collaudo ver219 (02/12/2026, dati INVENTATI): F, F1 e F2 su una riga sola e compatti (Christian: «questa parte mettila su un
   unica riga e compatta»). Confronto con la ver218 congelata: stessi numeri, prima su tre righe.
   Prima: python3 collaudo/rigenera.py ver218. Poi: NODE_PATH=/opt/node-tools/node_modules node collaudo/ver219.cjs [cartella-png] */
const K=require('./a00-comune.cjs'); const R=K.contatore('ver219'); const T=R.T; const PNG=process.argv[2];
const SEL=['.foot-noner','.foot-f1','.foot-teor:not(.foot-noner):not(.foot-f1)'];
async function misura(C){ return C.evaluate((c,SEL)=>{ const els=SEL.map(s=>c.querySelector('.foot-line '+s)); if(els.some(e=>!e)) return null;
  const r=els.map(e=>e.getBoundingClientRect()); const mid=r.map(x=>(x.top+x.bottom)/2);
  return {d:Math.max(...mid)-Math.min(...mid), h:Math.max(...r.map(x=>x.bottom))-Math.min(...r.map(x=>x.top)), alt:r.map(x=>Math.round(x.height)),
    destra:Math.max(...r.map(x=>x.right)), card:c.getBoundingClientRect().right, sw:document.documentElement.scrollWidth,
    num:els.map(e=>e.querySelector('b').innerText), fs:els.map(e=>getComputedStyle(e).fontSize)}; },SEL); }
async function apri(br,ver,w){ const o=await K.apri(br,{w,h:900,stato:K.statoBase(),ver}); await K.annoA(o.pg,2026); await K.vai(o.pg,'Ott'); o.C=K.carta(o.pg,'GAMMA PROVA'); return o; }
(async()=>{ const br=await K.chromium.launch();
  const v=await apri(br,'ver218',1280); const m0=await misura(v.C);
  T('Y01 ver218: F, F1 e F2 su tre righe', m0 && m0.d>20, JSON.stringify(m0)); await v.ctx.close();
  for(const w of [1280,1500,1700]){ const {ctx,pg,C,E}=await apri(br,undefined,w); const m=await misura(C);
    T('V01 '+w+'px: F, F1 e F2 sulla stessa riga, dentro la scheda, niente scorrimento laterale', m && m.d<3 && m.destra<=m.card && m.sw<=w && E.length===0, JSON.stringify(m));
    if(w===1280){ T('V02 stessi numeri della ver218', JSON.stringify(m.num)===JSON.stringify(m0.num), m.num.join(' · '));
      T('V03 più compatti: altezza del blocco più bassa e caselle più basse', m.h < m0.h && Math.max(...m.alt) < Math.max(...m0.alt), m0.h+' → '+m.h+' · '+m0.alt+' → '+m.alt);
      T('V04 scritte non sotto i 12,5px', m.fs.every(f=>parseFloat(f)>=12.5), m.fs.join(' '));
      if(PNG){ await C.locator('.f-riga').scrollIntoViewIfNeeded(); await C.locator('.foot-line').screenshot({path:PNG+'/f-riga-1280.png'}); } }
    await ctx.close(); }
  { const {ctx,pg,C,E}=await apri(br,undefined,390); const sw=await pg.evaluate(()=>document.documentElement.scrollWidth);
    T('V05 a 390px va a capo dentro lo schermo, niente scorrimento laterale', sw<=390 && E.length===0, sw);
    if(PNG){ await C.locator('.f-riga').scrollIntoViewIfNeeded(); await C.locator('.f-riga').screenshot({path:PNG+'/f-riga-390.png'}); }
    await ctx.close(); }
  await br.close(); R.fine(); })().catch(e=>{ console.error('ERRORE SCRIPT',e); process.exit(1); });
