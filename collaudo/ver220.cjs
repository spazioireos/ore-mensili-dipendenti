/* ver220: «⤢ Adatta larghezza» resta acceso nel Tabellone (cambio mese, finestra, scheda che si allarga), lo zoom a mano
   lo spegne; intestazione bianco avorio con scritta verde scuro. Confronto con la ver219 (python3 collaudo/rigenera.py ver219).
   Argomento facoltativo: cartella per le anteprime PNG. Dati INVENTATI. */
const L=require('./a00-comune.cjs'); const R=L.contatore('ver220'); const PNG=process.argv[2];
const sbordo=(pg)=>pg.evaluate(()=>{ const de=document.documentElement; return Math.max(de.scrollWidth-de.clientWidth,...[...document.querySelectorAll('.grid-wrap')].map(g=>g.scrollWidth-g.clientWidth)); });
const zoomV=(pg)=>pg.evaluate(()=>+getComputedStyle(document.querySelector('.content')).zoom);
function stato(){ const st=L.statoBase(); st.dati['2026-02']={a:{giorni:L.giorniFeriali(2026,2,'6')},b:{giorni:L.giorniFeriali(2026,2,'3')},c:{giorni:L.giorniFeriali(2026,2,'3')}};
  st.dati['2026-10'].a.giorni=L.giorniFeriali(2026,10,'6,5'); return st; }
(async()=>{ const br=await L.chromium.launch({ignoreDefaultArgs:['--hide-scrollbars']});
  // Y: la ver219 dopo il cambio mese sborda
  { const {ctx,pg}=await L.apri(br,{w:1536,ver:'ver219',stato:stato()}); await L.annoA(pg,2026); await L.vai(pg,'Feb'); await pg.locator('.btn-fit').click(); await pg.waitForTimeout(500);
    await L.vai(pg,'Ott'); const s=await sbordo(pg); R.T('Y01 ver219: adattata su febbraio, ottobre sborda',s>100,s); await ctx.close(); }
  const {ctx,pg,E}=await L.apri(br,{w:1536,stato:stato()}); await L.annoA(pg,2026);
  R.T('T00 targhetta',(await pg.locator('.app-rev').innerText()).includes(L.APPV),L.APPV);
  await L.vai(pg,'Feb'); const tot0=await pg.locator('.emp-card').first().innerText();
  await pg.locator('.btn-fit').click(); await pg.waitForTimeout(500);
  const zF=await zoomV(pg); R.T('T01 febbraio: niente sborda',await sbordo(pg)<=1,zF);
  R.T('T02 pulsante acceso',await pg.locator('.btn-fit.on').count()===1);
  await L.vai(pg,'Ott'); await pg.waitForTimeout(300); const zO=await zoomV(pg);
  R.T('T03 ottobre (31 gg): si riadatta da solo e niente sborda',await sbordo(pg)<=1 && zO<zF,zF+' -> '+zO);
  await L.vai(pg,'Nov'); await pg.waitForTimeout(300); const zN=await zoomV(pg);
  R.T('T04 novembre: niente sborda, più grande di ottobre',await sbordo(pg)<=1 && zN>zO,zN);
  // la misura è la più grande possibile: un punto in più sborda
  const piu=await pg.evaluate((z)=>{ const c=document.querySelector('.content'); const p=c.style.zoom; c.style.zoom=String(z+0.01); const de=document.documentElement;
    const r=Math.max(de.scrollWidth-de.clientWidth,...[...document.querySelectorAll('.grid-wrap')].map(g=>g.scrollWidth-g.clientWidth)); c.style.zoom=p; return r; },zN);
  R.T('T05 è la misura più grande che entra (+1% sborda)',piu>1,piu);
  await pg.setViewportSize({width:1920,height:1000}); await pg.waitForTimeout(700); const zW=await zoomV(pg);
  R.T('T06 finestra più larga: si ingrandisce da solo',zW>zN && await sbordo(pg)<=1,zW);
  await pg.setViewportSize({width:1280,height:1000}); await pg.waitForTimeout(700);
  R.T('T07 finestra più stretta: si stringe da solo',(await zoomV(pg))<zN && await sbordo(pg)<=1,await zoomV(pg));
  // una scheda che si allarga (FERIE → riga Senza ER): si restringe
  await L.vai(pg,'Ott'); const zA=await zoomV(pg); const c=L.cella(pg,'GAMMA PROVA',6); await c.click(); await c.press('Control+a'); await c.type('FERIE'); await c.press('Tab'); await pg.waitForTimeout(500);
  R.T('T08 scheda che si allarga: niente sborda',await sbordo(pg)<=1,zA+' -> '+await zoomV(pg));
  // ricarica: resta acceso
  await pg.reload(); await pg.waitForTimeout(1500); await L.entraPin(pg,'1234'); await L.annoA(pg,2026); await L.vai(pg,'Feb'); await pg.waitForTimeout(300);
  R.T('T09 dopo il ricaricamento resta acceso',await pg.locator('.btn-fit.on').count()===1 && await sbordo(pg)<=1);
  // zoom a mano lo spegne
  await pg.locator('.zoombar .zstep').nth(1).click(); await pg.waitForTimeout(300); const zM=await zoomV(pg);
  R.T('T10 «+» spegne l\'adattamento',await pg.locator('.btn-fit.on').count()===0);
  await L.vai(pg,'Ott'); await pg.waitForTimeout(300); R.T('T11 spento: lo zoom scelto resta cambiando mese',Math.abs(await zoomV(pg)-zM)<0.001,zM);
  await pg.locator('.btn-fit').click(); await pg.waitForTimeout(300); await pg.locator('.btn-100').click(); await pg.waitForTimeout(300);
  R.T('T12 «100%» spegne e torna a 100',await pg.locator('.btn-fit.on').count()===0 && Math.abs(await zoomV(pg)-1)<0.001);
  await pg.locator('.btn-fit').click(); await pg.waitForTimeout(300); await pg.locator('.zoombar input[type=range]').fill('70'); await pg.waitForTimeout(300);
  R.T('T13 il cursore spegne',await pg.locator('.btn-fit.on').count()===0 && Math.abs(await zoomV(pg)-0.7)<0.001);
  // altre viste: una volta sola, come prima
  await L.vai(pg,'rep'); await pg.locator('.btn-fit').click(); await pg.waitForTimeout(300);
  R.T('T14 Riepiloghi: il pulsante fa quello di prima e non si accende',await pg.locator('.btn-fit.on').count()===0,await zoomV(pg));
  // numeri identici
  await pg.locator('.btn-100').click(); await L.vai(pg,'Feb'); const tot1=await pg.locator('.emp-card').first().innerText();
  R.T('T15 febbraio: testo della scheda identico',tot0===tot1);
  // testata
  const col=await pg.evaluate(()=>{ const h=document.querySelector('.app-header'), t=h.querySelector('h1'); return [getComputedStyle(h).backgroundColor,getComputedStyle(t).color,getComputedStyle(document.querySelector('.monthstrip')).backgroundColor]; });
  R.T('T16 intestazione avorio, scritta verde scuro',col[0]==='rgb(251, 248, 236)' && col[1]==='rgb(20, 83, 45)',col.join(' | '));
  R.T('T17 fascia del mese invariata',col[2]==='rgb(18, 50, 79)',col[2]);
  if(PNG){ await pg.setViewportSize({width:1536,height:900}); await L.vai(pg,'Ott'); await pg.locator('.btn-fit').click(); await pg.waitForTimeout(500); await pg.screenshot({path:PNG+'/ver220-1536.png'}); }
  R.T('T18 zero errori di pagina',E.length===0,E.join(' / ')); await ctx.close();
  for(const w of [390,1280]){ const r=await L.apri(br,{w,stato:stato()}); await L.annoA(r.pg,2026); await L.vai(r.pg,'Ott'); const m=await L.misura(r.pg);
    R.T('G'+w+' niente scorrimento laterale della pagina',!m.lato,m.SW+'/'+m.W); if(PNG&&w===390) await r.pg.screenshot({path:PNG+'/ver220-390.png'}); await r.ctx.close(); }
  await br.close(); R.fine(); })();
