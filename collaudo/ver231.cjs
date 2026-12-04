/* Collaudo ver231 (04/12/2026, dati INVENTATI), Christian: «nel tabellone, se non ho inserito le ore dichiarate dammi un alert con triangolo …
   di fianco alla cella» → «triangolo blu elettrico e punto esclamativo giallo». Confronto con la ver230 congelata.
   Prima: python3 collaudo/rigenera.py ver230.   Uso: NODE_PATH=/opt/node-tools/node_modules node collaudo/ver231.cjs */
const K=require('./a00-comune.cjs'); const R=K.contatore('ver231'); const T=R.T; const OUT=__dirname+'/out';
function stato(){ const st=K.statoBase();
  st.dati['2026-10']={ a:{giorni:K.giorniFeriali(2026,10,'3')}, b:{giorni:K.giorniFeriali(2026,10,'3'), dich:'76'} };   /* ALFA senza dichiarate, BETA con */
  return st; }
const icona=async(pg,n)=>K.carta(pg,n).locator('.dich-manca').count();
(async()=>{ const br=await K.chromium.launch();
  { const {ctx,pg}=await K.apri(br,{w:1500,h:1000,ver:'ver230',stato:stato()}); await K.annoA(pg,2026); await K.vai(pg,'Ott');
    T('Y00 ver230: nessun triangolo', (await pg.locator('.dich-manca').count())===0); await ctx.close(); }
  for (const w of [1500,390]) { const {ctx,pg,E}=await K.apri(br,{w,h:1000,stato:stato()}); await K.annoA(pg,2026); await K.vai(pg,'Ott');
    const a=await icona(pg,'ALFA PROVA'), b=await icona(pg,'BETA PROVA');
    T('N'+w+'a ALFA (mese con ore, dichiarate vuote): c\'è il triangolo; BETA (dichiarate scritte): no', a===1 && b===0, a+' / '+b);
    const m=await K.carta(pg,'ALFA PROVA').evaluate(c=>{ const s=c.querySelector('.dich-manca'), inp=c.querySelector('.dich-grp input'); const p=s.querySelector('path'), r=s.querySelector('rect'), ci=s.querySelector('circle');
      const rs=s.getBoundingClientRect(), ri=inp.getBoundingClientRect();
      return { tri:p.getAttribute('fill'), esc:r.getAttribute('fill')+'/'+ci.getAttribute('fill'), titolo:s.getAttribute('title'), dist:Math.round(rs.left-ri.right), stessaRiga:Math.abs((rs.top+rs.bottom)/2-(ri.top+ri.bottom)/2)<12, w:Math.round(rs.width) }; });
    T('N'+w+'b triangolo blu elettrico, punto esclamativo giallo, subito a destra della casella', m.tri==='#0033ff' && m.esc==='#ffd400/#ffd400' && m.dist>=0 && m.dist<=20 && m.stessaRiga, JSON.stringify(m));
    if (w===1500){
      await K.carta(pg,'ALFA PROVA').locator('.dich-grp').screenshot({path:OUT+'/v231-triangolo.png'});
      const inp=K.carta(pg,'ALFA PROVA').locator('.dich-grp input'); await inp.click(); await inp.fill('70'); await inp.press('Tab'); await pg.waitForTimeout(300);
      T('N1500c scritte le dichiarate il triangolo sparisce', (await icona(pg,'ALFA PROVA'))===0);
      await inp.click(); await inp.fill(''); await inp.press('Tab'); await pg.waitForTimeout(300);
      T('N1500d svuotate di nuovo, il triangolo torna', (await icona(pg,'ALFA PROVA'))===1);
      await K.vai(pg,'Dic'); T('N1500e mese senza ore (dicembre): nessun triangolo', (await pg.locator('.dich-manca').count())===0);
      const st=await K.statoLS(pg); T('N1500f il triangolo non scrive niente nei dati', !('dich' in (st.dati['2026-10'].a||{})) || st.dati['2026-10'].a.dich===undefined, JSON.stringify(st.dati['2026-10'].a.dich)); }
    const sw=await pg.evaluate(()=>document.documentElement.scrollWidth); T('G'+w+' la pagina non scorre di lato', sw<=w, sw);
    T('Z'+w+' 0 errori', E.length===0, E.join(' | ')); await ctx.close(); }
  await br.close(); R.fine(); })().catch(e=>{ console.error('ERRORE SCRIPT',e); process.exit(1); });
