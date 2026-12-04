/* Collaudo ver229 (04/12/2026, dati INVENTATI), Christian: «Nel tabellone, nella tendina delle note, inserisci anche HA DIRITTO AL 07/12
   FESTIVO PERCHE' LAVORA IN MILANO e NON INSERIRE IL 07/12 FESTIVO PERCHE' LAVORA FUORI MILANO». Confronto con la ver228 congelata.
   Prima: python3 collaudo/rigenera.py ver228. Poi: NODE_PATH=/opt/node-tools/node_modules node collaudo/ver229.cjs */
const K=require('./a00-comune.cjs'); const R=K.contatore('ver229'); const T=R.T; const OUT=__dirname+'/out';
const V1="HA DIRITTO AL 07/12 FESTIVO PERCHE' LAVORA IN MILANO", V2="NON INSERIRE IL 07/12 FESTIVO PERCHE' LAVORA FUORI MILANO";
const opzioni=pg=>K.carta(pg,'ALFA PROVA').locator('select.voce-cat').first().locator('option').allInnerTexts();
(async()=>{ const br=await K.chromium.launch();
  let vecchie;
  { const {ctx,pg}=await K.apri(br,{w:1280,h:900,ver:'ver228'}); await K.annoA(pg,2026); await K.vai(pg,'Dic');
    vecchie=await opzioni(pg); T('Y00 ver228: le due voci non ci sono', !vecchie.includes(V1) && !vecchie.includes(V2), vecchie.length); await ctx.close(); }
  { const {ctx,pg,E}=await K.apri(br,{w:1280,h:900}); await K.annoA(pg,2026); await K.vai(pg,'Dic');
    const o=await opzioni(pg);
    T('N01 le due voci ci sono, in fondo, con le parole di Christian', o[o.length-2]===V1 && o[o.length-1]===V2, o.slice(-3).join(' | '));
    T('N02 le voci di prima restano tutte, nello stesso ordine', JSON.stringify(o.slice(0,-2))===JSON.stringify(vecchie), o.length+' / '+vecchie.length);
    const card=K.carta(pg,'ALFA PROVA'), sel=card.locator('select.voce-cat').first(), txt=card.locator('input.voce-txt').first();
    await sel.selectOption(V1); await pg.waitForTimeout(200);
    T('N03 scelta la prima, il dettaglio non serve (casella spenta)', !(await txt.isEnabled()) && /nessun dettaglio/.test(await txt.getAttribute('placeholder')||''), await txt.getAttribute('placeholder'));
    await card.locator('select.voce-cat').nth(1).selectOption(V2); await pg.waitForTimeout(200);
    await card.locator('.note-box').screenshot({path:OUT+'/v229-note.png'});
    await pg.locator('.btn-save').click(); await pg.waitForTimeout(700); const st=await K.statoLS(pg); const vv=(st.dati['2026-12'].a.voci||[]).map(v=>v.cat);
    T('N04 col 💾 tutte e due le voci sono salvate', vv[0]===V1 && vv[1]===V2, JSON.stringify(vv));
    T('N06 0 errori', E.length===0, E.join(' | ')); await ctx.close(); }
  for (const w of [1280,390]) { const {ctx,pg,E}=await K.apri(br,{w,h:900}); await K.annoA(pg,2026); await K.vai(pg,'Dic');
    const sw=await pg.evaluate(()=>document.documentElement.scrollWidth);
    T('G'+w+' Tabellone: la pagina non scorre di lato', sw<=w, sw);
    await K.carta(pg,'ALFA PROVA').locator('select.voce-cat').first().selectOption(V1); await pg.locator('.btn-save').click(); await pg.waitForTimeout(700);
    await K.vai(pg,'rep'); await pg.waitForTimeout(900);
    const th=await pg.evaluate(()=>[...document.querySelectorAll('table.rep th')].map(t=>t.innerText.trim()));
    const sw2=await pg.evaluate(()=>document.documentElement.scrollWidth);
    T('R'+w+' Riepiloghi: le due colonne nuove nella tabella delle note, pagina che non scorre di lato', th.some(x=>x.startsWith('HA DIRITTO AL 07/12')) && th.some(x=>x.startsWith('NON INSERIRE IL 07/12')) && sw2<=w, sw2+' · '+th.filter(x=>/07\/12/.test(x)).length+' colonne');
    T('Z'+w+' 0 errori', E.length===0, E.join(' | ')); await ctx.close(); }
  await br.close(); R.fine(); })().catch(e=>{ console.error('ERRORE SCRIPT',e); process.exit(1); });
