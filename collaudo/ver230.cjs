/* Collaudo ver230 (04/12/2026, dati INVENTATI), Christian: «Come ci comportiamo con il 7/12? alcuni, essendo patronale, non ne hanno diritto»
   → «Scelta in anagrafica». ANAGRAFICA → Contratto «7 dicembre (Sant'Ambrogio)»: festivo (lavora a Milano, di serie) / giorno normale
   (lavora fuori Milano). Confronto con la ver229 congelata. Prima: python3 collaudo/rigenera.py ver229.
   Uso: NODE_PATH=/opt/node-tools/node_modules node collaudo/ver230.cjs */
const K=require('./a00-comune.cjs'); const R=K.contatore('ver230'); const T=R.T; const OUT=__dirname+'/out';
function stato(betaFuori){ const st=K.statoBase();
  const dic=(v,festivi)=>{ const g=K.giorniFeriali(2026,12,v); festivi.forEach(d=>{ delete g[d]; }); return g; };
  st.dati['2026-12']={ a:{giorni:dic('6',[7,8,25,26])}, b:{giorni:dic('3',[8,25,26])} };   /* BETA ha scritto 3 ore anche il 7/12 */
  if (betaFuori) st.dipendenti[1].ana.festa712='NO';
  return st; }
const info=async(pg,n)=>{ const c=K.carta(pg,n); const t=(await c.innerText()).replace(/\s+/g,' ');
  const fest=(t.match(/Festività godute: (\d+) gg/)||[])[1]; const ris=(t.match(/Risultato del mese: ([+−-]?[\d.,]+)/)||[])[1];
  const g7=await K.cella(pg,n,7).isDisabled(); return {fest, ris, g7dis:g7}; };
const num=s=>parseFloat(String(s).replace('−','-').replace(/\./g,'').replace(',','.'));
(async()=>{ const br=await K.chromium.launch();
  let vecchio;
  { const {ctx,pg}=await K.apri(br,{w:1500,h:1000,ver:'ver229',stato:stato(true)}); await K.annoA(pg,2026); await K.vai(pg,'Dic');
    vecchio={a:await info(pg,'ALFA PROVA'), b:await info(pg,'BETA PROVA')};
    T('Y00 ver229: il 7/12 è festivo per tutti (casella spenta), BETA 4 festività', vecchio.b.g7dis && vecchio.b.fest==='4', JSON.stringify(vecchio)); await ctx.close(); }
  { const {ctx,pg,E}=await K.apri(br,{w:1500,h:1000,stato:stato(true)}); await K.annoA(pg,2026); await K.vai(pg,'Dic');
    const a=await info(pg,'ALFA PROVA'), b=await info(pg,'BETA PROVA');
    T('N01 ALFA (Milano, di serie): identico alla ver229, 7/12 festivo', JSON.stringify(a)===JSON.stringify(vecchio.a), JSON.stringify(a));
    T('N02 BETA (fuori Milano): il 7/12 si compila', !b.g7dis && (await K.cella(pg,'BETA PROVA',7).inputValue()).trim()!=='', JSON.stringify(b));
    T('N03 BETA: festività godute da 4 a 3', b.fest==='3', b.fest);
    const q=19/6, d=num(vecchio.b.ris)-num(b.ris);
    T('N04 BETA: il Risultato del mese scende di una quota del giorno (19/6 = 3,167)', Math.abs(d-q)<0.002, vecchio.b.ris+' → '+b.ris);
    const fz=await pg.evaluate(()=>{ const st=JSON.parse(localStorage.getItem('spazioireos_reportore_v1')); const dp=st.dipendenti[1], dpa=st.dipendenti[0];
      return { b:contaFestivita([{y:2026,m:12}],dp), a:contaFestivita([{y:2025,m:12}],dpa), b25:contaFestivita([{y:2025,m:12}],dp) }; });
    T('N05 Costo orario: per BETA dicembre 2026 conta 3 godute (non 4); dicembre 2025 il 7 era domenica: non goduta solo per chi è a Milano', fz.b.god===3 && fz.a.non===fz.b25.non+1, JSON.stringify(fz));
    const co=await pg.evaluate(()=>{ const st=JSON.parse(localStorage.getItem('spazioireos_reportore_v1')); const dp=st.dipendenti[1]; const dpM=JSON.parse(JSON.stringify(dp)); delete dpM.ana.festa712;
      const P=[]; for(let m=1;m<=12;m++) P.push({y:2026,m}); const P25=[]; for(let m=1;m<=12;m++) P25.push({y:2025,m});
      const f=(d,pp)=>{ const r=datiCosto(st,d,pp).res; return [Math.round(r.J35*100)/100, Math.round(r.orario*100)/100, Math.round((r.J12||0)*100)/100]; };
      return { fuori26:f(dp,P), milano26:f(dpM,P), fuori25:f(dp,P25), milano25:f(dpM,P25) }; });
    console.log('     costo orario BETA [costo, €/h, fest. non godute]: '+JSON.stringify(co));
    T('N05b Costo orario: cambia solo per chi è segnato fuori Milano, e di poco', JSON.stringify(co.fuori26)!==JSON.stringify(co.milano26) && Math.abs(co.fuori26[0]-co.milano26[0])<200, JSON.stringify(co));
    await K.carta(pg,'BETA PROVA').screenshot({path:OUT+'/v230-beta-dic.png'});
    T('N06 0 errori', E.length===0, E.join(' | ')); await ctx.close(); }
  for (const w of [1280,390]) { const {ctx,pg,E}=await K.apri(br,{w,h:900,stato:stato(false)}); await K.vai(pg,'ana');
    await pg.locator('.ana-list button, .ana-wrap button',{hasText:'BETA PROVA'}).first().click().catch(()=>{}); await pg.waitForTimeout(500);
    const sel=pg.locator('select').filter({has:pg.locator('option',{hasText:'giorno normale (lavora fuori Milano)'})}).first();
    T('A'+w+'a ANAGRAFICA: c\'è «7 dicembre (Sant\'Ambrogio)», di serie «festivo (lavora a Milano)»', (await sel.count())===1 && (await sel.inputValue())==='', await sel.count());
    if (w===1280){ await sel.selectOption('NO'); await pg.waitForTimeout(300);
      await sel.locator('xpath=..').screenshot({path:OUT+'/v230-anagrafica.png'});
      const st0=await K.statoLS(pg); T('A1280b prima del 💾 l\'archivio non cambia', !(st0.dipendenti[1].ana||{}).festa712, JSON.stringify(st0.dipendenti[1].ana));
      await pg.locator('.btn-save').first().click(); await pg.waitForTimeout(700); const st=await K.statoLS(pg);
      T('A1280c col 💾 la scelta è salvata nella scheda di BETA (e non negli altri)', st.dipendenti[1].ana.festa712==='NO' && !(st.dipendenti[0].ana||{}).festa712, JSON.stringify(st.dipendenti[1].ana));
      await K.annoA(pg,2026); await K.vai(pg,'Dic'); T('A1280d nel Tabellone il 7/12 di BETA ora si compila, quello di ALFA no', !(await K.cella(pg,'BETA PROVA',7).isDisabled()) && (await K.cella(pg,'ALFA PROVA',7).isDisabled())); }
    const sw=await pg.evaluate(()=>document.documentElement.scrollWidth); T('G'+w+' la pagina non scorre di lato', sw<=w, sw);
    T('Z'+w+' 0 errori', E.length===0, E.join(' | ')); await ctx.close(); }
  await br.close(); R.fine(); })().catch(e=>{ console.error('ERRORE SCRIPT',e); process.exit(1); });
