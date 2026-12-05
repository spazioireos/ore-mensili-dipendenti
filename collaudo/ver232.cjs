/* Collaudo ver232 (05/12/2026, dati INVENTATI), Christian: «quando apro il costo orario in Dipendenti … compare di default [il primo in
   ordine alfabetico]. Forse anche altrove. Servirebbe che ciò non accada, ma ci sia un'eventuale pulsantiera subito, da cui agire».
   Costo orario, Anagrafica e Query 🎯 Massimali si aprono senza nessuno scelto. Confronto con la ver231 (python3 rigenera.py ver231).
   Uso: NODE_PATH=/opt/node-tools/node_modules node collaudo/ver232.cjs */
const K=require('./a00-comune.cjs'); const R=K.contatore('ver232'); const T=R.T; const OUT=__dirname+'/out';
const vista=async pg=>pg.evaluate(()=>{ const t=document.body.innerText;
  const sel=[...document.querySelectorAll('button')].filter(b=>getComputedStyle(b).backgroundColor==='rgb(47, 111, 174)').map(b=>b.innerText.split('\n')[0].trim());
  const sc=document.querySelector('.ana-sheet'); const co=document.querySelector('.co-wrap');
  return { scegli:!!document.querySelector('.sceglip'), sheet:sc?sc.innerText.split('\n')[0]:'', coNome:co?(co.innerText.split('\n')[0]):'', sel,
           puls:[...document.querySelectorAll('.pulsp button')].map(b=>b.innerText.trim()), massimo:(t.match(/Massimo [^:]+: [^\n]+/)||[''])[0] }; });
const ora=async pg=>pg.evaluate(()=>{ const m=document.body.innerText.match(/([\d.]+,\d\d) €\/h/); return m?m[1]:''; });
(async()=>{ const br=await K.chromium.launch();
  /* confronto: la ver231 apre subito ALFA PROVA (il primo) */
  { const {ctx,pg}=await K.apri(br,{ver:'ver231'}); await K.vai(pg,'costo'); const c=await vista(pg); await K.vai(pg,'ana'); const a=await vista(pg);
    await K.vai(pg,'query'); await pg.locator('button',{hasText:'🎯 Massimali'}).first().click(); await pg.waitForTimeout(400); const q=await vista(pg);
    T('Y00 ver231 (confronto): Costo orario, Anagrafica e Query 🎯 Massimali aprono ALFA PROVA', /ALFA PROVA/.test(c.coNome) && /ALFA PROVA/.test(a.sheet) && /Massimo/.test(q.massimo), JSON.stringify([c.coNome,a.sheet,q.massimo]));
    await ctx.close(); }
  const {ctx,pg,E}=await K.apri(br,{});
  T('N00 targhetta '+K.APPV, new RegExp(K.APPV).test(await pg.locator('.app-rev').innerText()), await pg.locator('.app-rev').innerText());
  await K.vai(pg,'costo'); let v=await vista(pg);
  T('N01 Costo orario: nessuno scelto («Scegli una persona…»), nessun nome evidenziato nell\'elenco', v.scegli && !v.coNome && v.sel.length===0, JSON.stringify(v));
  const elenco=await pg.locator('.sceglip').evaluate(e=>[...e.parentElement.firstElementChild.querySelectorAll('button')].map(b=>b.innerText.split('\n')[0]));
  T('N02 Costo orario: l\'elenco delle persone resta, coi €/h', elenco.join('|')==='ALFA PROVA|BETA PROVA|GAMMA PROVA', elenco.join(' | '));
  const dl=await K.scarica(pg,()=>pg.locator('button',{hasText:'📊 Esporta Excel'}).first().click());
  T('N03 Costo orario: «📊 Esporta Excel» funziona anche senza nessuno scelto', !!dl, dl?'scaricato':'niente');
  await pg.locator('button',{hasText:'BETA PROVA'}).first().click(); await pg.waitForTimeout(500); v=await vista(pg); const oB=await ora(pg);
  T('N04 Costo orario: tocco su BETA PROVA → la sua scheda, nome evidenziato', !v.scegli && /BETA PROVA/.test(v.coNome) && v.sel.join()==='BETA PROVA', JSON.stringify(v));
  { const r=await K.apri(br,{ver:'ver231'}); await K.vai(r.pg,'costo'); await r.pg.locator('button',{hasText:'BETA PROVA'}).first().click(); await r.pg.waitForTimeout(500);
    const t1=(await r.pg.locator('.co-det').innerText()).replace(/\s+/g,' '), t2=(await pg.locator('.co-det').innerText()).replace(/\s+/g,' ');
    T('N05 Costo orario di BETA identico alla ver231 (riquadro del risultato)', t1===t2 && !!oB, oB); await r.ctx.close(); }
  await K.vai(pg,'ana'); v=await vista(pg);
  T('N06 Anagrafica: nessuno scelto, nessuna scheda aperta', v.scegli && !v.sheet && v.sel.length===0, JSON.stringify(v));
  await pg.locator('.ana-wrap button',{hasText:'GAMMA PROVA'}).first().click(); await pg.waitForTimeout(400); v=await vista(pg);
  T('N07 Anagrafica: tocco su GAMMA PROVA → la sua scheda', /GAMMA PROVA/.test(v.sheet) && v.sel.join()==='GAMMA PROVA', JSON.stringify(v));
  await K.vai(pg,'Ott'); await K.carta(pg,'BETA PROVA').locator('button[title="Modifica anagrafica"]').first().click(); await pg.waitForTimeout(600); v=await vista(pg);
  T('N08 ✎ nel Tabellone apre ancora la scheda giusta (BETA PROVA)', /BETA PROVA/.test(v.sheet) && !v.scegli, JSON.stringify(v));
  await K.vai(pg,'Ott'); await K.vai(pg,'ana'); v=await vista(pg);
  T('N09 Anagrafica riaperta dalla linguetta: di nuovo nessuno scelto', v.scegli && !v.sheet, JSON.stringify(v));
  await K.vai(pg,'query'); await pg.locator('button',{hasText:'🎯 Massimali'}).first().click(); await pg.waitForTimeout(400); v=await vista(pg);
  T('N10 Query 🎯 Massimali: nessuno scelto, pulsantiera con chi ha un massimale', v.scegli && v.puls.join('|')==='ALFA PROVA' && !v.massimo, JSON.stringify(v));
  await pg.locator('.pulsp button',{hasText:'ALFA PROVA'}).click(); await pg.waitForTimeout(400); v=await vista(pg);
  T('N11 Query 🎯 Massimali: tocco su ALFA PROVA → la sua tabella', /Massimo/.test(v.massimo) && !v.scegli, v.massimo);
  T('N12 0 errori di pagina', E.length===0, E.join(' | '));
  await ctx.close();
  for (const w of [390,1280]) { const r=await K.apri(br,{w,h:900}); await K.vai(r.pg,'costo');
    const m=await r.pg.evaluate(()=>{ const e=document.querySelector('.sceglip'); const b=e.getBoundingClientRect(); return { sw:document.documentElement.scrollWidth, r:b.right, fs:parseFloat(getComputedStyle(e).fontSize) }; });
    await r.pg.screenshot({path:OUT+'/v232-costo-'+w+'.png'});
    T('N13.'+w+' Costo orario a '+w+'px: niente scorrimento laterale, riquadro dentro lo schermo', m.sw<=w && m.r<=w && m.fs>=12.5, JSON.stringify(m));
    await K.vai(r.pg,'ana'); await r.pg.screenshot({path:OUT+'/v232-ana-'+w+'.png'}); await r.ctx.close(); }
  await br.close(); console.log('ver232: '+R.P+' superati, '+R.F+' falliti');
})();
