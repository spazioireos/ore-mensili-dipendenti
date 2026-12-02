/* Collaudo ver218 (02/12/2026, dati INVENTATI): «✓ torna / ✗ non torna» confrontato con conguaglio del mese prima + dichiarate
   (lo stesso «Da pagare» del Conguaglio ore); pastiglia del conguaglio sulla riga di E) (rosso tenue a credito del lavoratore, viola
   morello a debito, grigio se non c'è); tutto su una riga sul computer. Confronto con la ver217 congelata.
   Prima: python3 collaudo/rigenera.py ver217. Poi: NODE_PATH=/opt/node-tools/node_modules node collaudo/ver218.cjs [cartella-png] */
const K=require('./a00-comune.cjs'); const R=K.contatore('ver218'); const T=R.T; const PNG=process.argv[2];
const testo=async(l)=>(await l.innerText().catch(()=>'')).replace(/\s+/g,' ');
async function caso(br,ds,do_,ver,w){ const st=K.statoBase(); st.dati['2026-09'].c.dich=ds; if(do_!==null) st.dati['2026-10'].c.dich=do_;
  const o=await K.apri(br,{w:w||1280,h:900,stato:st,ver}); await K.annoA(o.pg,2026); await K.vai(o.pg,'Ott'); o.C=K.carta(o.pg,'GAMMA PROVA'); return o; }
(async()=>{ const br=await K.chromium.launch();
  { const {ctx,pg,C}=await caso(br,'70','76','ver217');
    T('Y01 ver217: credito di 5 e celle 81 = 76 + 5 → «non torna: 5 h in più» (il difetto)', /ci sono 5,000 h in più/.test(await testo(C.locator('.dich-grp .badge')))); await ctx.close(); }
  const casi=[
    ['V01 credito 5, celle 81 = 76 + 5 → ✓ torna', '70','76', /✓ torna/, 'credito', /Conguaglio: \+5,000 h a credito del lavoratore/],
    ['V02 debito 5, celle 81 = 86 − 5 → ✓ torna', '60','86', /✓ torna/, 'debito', /Conguaglio: −5,000 h a debito del lavoratore/],
    ['V03 credito 5 ma celle = sole dichiarate 81 → ✗ mancano 5 h', '70','81', /✗ non torna: mancano 5,000 h nel Tabellone/, 'credito', /\+5,000 h/],
    ['V04 debito 5 ma celle = dichiarate 81 → ✗ 5 h in più', '60','81', /✗ non torna: nel Tabellone ci sono 5,000 h in più/, 'debito', /−5,000 h/],
    ['V05 nessun conguaglio, dichiarate 81 → ✓ torna e pastiglia grigia', '65','81', /✓ torna/, 'nessuno', /Conguaglio: nessuno/],
    ['V06 nessun conguaglio, dichiarate 80 → ✗ 1 h in più (come la ver217)', '65','80', /✗ non torna: nel Tabellone ci sono 1,000 h in più/, 'nessuno', /nessuno/]];
  for(const [id,ds,do_,reB,cls,reP] of casi){ const {ctx,pg,C,E}=await caso(br,ds,do_);
    const b=await testo(C.locator('.dich-grp .badge')), p=C.locator('.dich-grp .cong-pill'), pt=await testo(p), pc=await p.getAttribute('class').catch(()=>'');
    const cg=await testo(C.locator('.cong').filter({hasText:'Conguaglio ore'}).first());
    T(id, reB.test(b) && reP.test(pt) && pc.includes(cls) && E.length===0, b+' | '+pt);
    if(id==='V01'||id.startsWith('V01')) T('V01b il Conguaglio ore sotto dice lo stesso (saldo azzerato)', /Da pagare 81,000 Pagate 81,000/.test(cg), cg.slice(0,90));
    if(id.startsWith('V03')) T('V03b il Conguaglio ore sotto dice «aggiungi 5»', /AGGIUNGI 5,000 ORE/i.test(cg), cg.slice(0,120));
    if(id.startsWith('V01')||id.startsWith('V02')||id.startsWith('V05')){ const col=await p.evaluate(e=>[getComputedStyle(e).backgroundColor,getComputedStyle(e).color]);
      const att={credito:['rgb(253, 232, 232)','rgb(127, 29, 29)'],debito:['rgb(91, 42, 107)','rgb(255, 255, 255)'],nessuno:['rgb(229, 231, 235)','rgb(55, 65, 81)']}[cls];
      T(id.slice(0,3)+'c colore '+cls, col[0]===att[0]&&col[1]===att[1], col.join(' ')); }
    if(id.startsWith('V01')){ for(const w of [1280,1500,1700]){ await pg.setViewportSize({width:w,height:900}); await pg.waitForTimeout(300);
        const r=await C.evaluate(c=>{ const q=s=>c.querySelector(s).getBoundingClientRect(); const xs=['.e-riga .foot-tot','.dich-grp label','.dich-grp .dich-in','.dich-grp .cong-pill','.dich-grp .badge'].map(q);
          const mid=xs.map(r=>(r.top+r.bottom)/2); return {d:Math.max(...mid)-Math.min(...mid), destra:Math.max(...xs.map(r=>r.right)), card:c.getBoundingClientRect().right, sw:document.documentElement.scrollWidth}; });
        T('V07 '+w+'px: E), dichiarate, conguaglio e verdetto sulla stessa riga, dentro la scheda, niente scorrimento laterale', r.d<4 && r.destra<=r.card && r.sw<=w, JSON.stringify(r)); }
      if(PNG){ await pg.setViewportSize({width:1280,height:900}); await C.locator('.e-riga').scrollIntoViewIfNeeded(); await pg.waitForTimeout(300);
        await C.locator('.foot-line').screenshot({path:PNG+'/riga-credito.png'}); } }
    if(PNG&&(id.startsWith('V02')||id.startsWith('V05'))){ await C.locator('.e-riga').scrollIntoViewIfNeeded(); await C.locator('.e-riga').screenshot({path:PNG+'/riga-'+cls+'.png'}); }
    await ctx.close(); }
  { const {ctx,pg,C,E}=await caso(br,'65',null);
    T('V08 senza dichiarate: pastiglia grigia, nessun verdetto', await C.locator('.dich-grp .badge').count()===0 && /nessuno/.test(await testo(C.locator('.cong-pill'))) && E.length===0); await ctx.close(); }
  { const {ctx,pg,C,E}=await caso(br,'70','76',undefined,390);
    const sw=await pg.evaluate(()=>document.documentElement.scrollWidth);
    T('V09 a 390px va a capo dentro lo schermo, niente scorrimento laterale', sw<=390 && /✓ torna/.test(await testo(C.locator('.dich-grp .badge'))), sw);
    if(PNG){ await C.locator('.e-riga').scrollIntoViewIfNeeded(); await C.locator('.e-riga').screenshot({path:PNG+'/riga-390.png'}); }
    await ctx.close(); }
  await br.close(); R.fine(); })().catch(e=>{ console.error('ERRORE SCRIPT',e); process.exit(1); });
