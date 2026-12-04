/* Collaudo ver215 (02/12/2026, dati INVENTATI): linguette tutte in fila senza andare a capo, l'anno sotto ogni mese; nuova voce delle
   note del mese «TRATTENERE ACCONTO/ANTICIPO NETTI». Confronto con la ver214 congelata.
   Prima: python3 collaudo/rigenera.py ver214. Poi: NODE_PATH=/opt/node-tools/node_modules node collaudo/ver215.cjs */
const K=require('./a00-comune.cjs'); const R=K.contatore('ver215'); const T=R.T; const OUT=__dirname+'/out';
const fila=pg=>pg.evaluate(()=>{ const t=[...document.querySelectorAll('.tabs .tab')]; const tops=t.map(x=>Math.round(x.getBoundingClientRect().top)); const bar=document.querySelector('.tabs');
  return { n:t.length, righe:new Set(tops).size, mesi:t.slice(0,12).map(x=>x.innerText.replace(/\s+/g,' ').trim()), sw:document.documentElement.scrollWidth, barSW:bar.scrollWidth, barW:bar.clientWidth }; });
(async()=>{ const br=await K.chromium.launch();
  { const {ctx,pg}=await K.apri(br,{w:390,h:844,ver:'ver214'}); await K.annoA(pg,2026); await K.vai(pg,'Ott');
    const f=await fila(pg); T('Y00 ver214 a 390px: linguette su più righe, senza anno', f.righe>1 && f.mesi[0].replace(/•/,'').trim()==='GEN', JSON.stringify(f)); await ctx.close(); }
  for (const w of [1280,768,390]) {
    const {ctx,pg,E}=await K.apri(br,{w,h:900}); await K.annoA(pg,2026); await K.vai(pg,'Ott');
    const f=await fila(pg);
    T('V'+w+'a linguette tutte su una riga (16)', f.n===16 && f.righe===1, JSON.stringify(f));
    T('V'+w+'b sotto ogni mese l\'anno: «GEN 2026» … «DIC 2026»', f.mesi.every((x,i)=>new RegExp('^'+['GEN','FEB','MAR','APR','MAG','GIU','LUG','AGO','SET','OTT','NOV','DIC'][i]+' 2026').test(x.replace(/•/,'').trim())), f.mesi.join(' | '));
    T('V'+w+'c la pagina non scorre di lato (scorre solo la fila, se serve)', f.sw<=w, f.sw+' / fila '+f.barSW+'/'+f.barW);
    if (w===1280){ T('V1280d a 1280px la fila sta tutta nello schermo', f.barSW<=f.barW, f.barSW+'/'+f.barW);
      await K.annoA(pg,2025); const f2=await fila(pg); T('V1280e cambiando anno cambia l\'anno sotto i mesi', /^GEN 2025/.test(f2.mesi[0].replace(/•/,'').trim()), f2.mesi[0]); await K.annoA(pg,2026); await K.vai(pg,'Ott');
      await pg.locator('.tabs').screenshot({path:OUT+'/v215-linguette-1280.png'}); }
    if (w===390){ const vis=await pg.evaluate(()=>{ const b=document.querySelector('.tabs'), t=b.querySelector('.tab.active'); const rb=b.getBoundingClientRect(), rt=t.getBoundingClientRect(); return [Math.round(rt.left-rb.left),Math.round(rt.right-rb.left),b.clientWidth,scrollY]; });
      T('V390e la linguetta aperta (OTT) si vede: la fila si è spostata da sola, la pagina no', vis[0]>=0 && vis[1]<=vis[2] && vis[3]===0, vis.join(' '));
      await K.vai(pg,'Dic'); await pg.waitForTimeout(300); T('V390d a 390px DIC si raggiunge e si apre', /Tabellone Dicembre 2026/.test(await pg.locator('.monthstrip').innerText()));
      await pg.locator('.tabs').screenshot({path:OUT+'/v215-linguette-390.png'}); }
    T('V'+w+'z 0 errori', E.length===0, E.join(' | ')); await ctx.close(); }
  { const {ctx,pg,E}=await K.apri(br,{w:1280,h:900}); await K.annoA(pg,2026); await K.vai(pg,'Ott');
    const sel=K.carta(pg,'ALFA PROVA').locator('select.voce-cat').first();
    const opz=await sel.locator('option').allInnerTexts();
    T('N01 note del mese: c\'è «TRATTENERE ACCONTO/ANTICIPO NETTI» (in fondo), le altre come prima', opz[7]==='TRATTENERE ACCONTO/ANTICIPO NETTI' && opz.includes('CHIUDERE ANCHE CON TFR') && opz.length>=8 /* dalla ver229 dopo ci sono le due voci del 07/12 */, opz.join(' | '));
    await sel.selectOption('TRATTENERE ACCONTO/ANTICIPO NETTI'); const txt=K.carta(pg,'ALFA PROVA').locator('input.voce-txt').first();
    T('N02 scelta la voce, il dettaglio si scrive', await txt.isEnabled()); await txt.fill('300,00 € anticipo di novembre');
    await pg.locator('.btn-save').click(); await pg.waitForTimeout(700); const st=await K.statoLS(pg); const v=(st.dati['2026-10'].a.voci||[])[0]||{};
    T('N03 col 💾 la voce è salvata', v.cat==='TRATTENERE ACCONTO/ANTICIPO NETTI' && v.testo==='300,00 € anticipo di novembre', JSON.stringify(v));
    T('N04 0 errori', E.length===0, E.join(' | ')); await ctx.close(); }
  await br.close(); R.fine(); })().catch(e=>{ console.error('ERRORE SCRIPT',e); process.exit(1); });
