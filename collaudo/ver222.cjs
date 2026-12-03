/* Collaudo ver222 (03/12/2026, dati INVENTATI): riquadro «Conguaglio ore» — «Da pagare» grigiolino col saldo azzerato, rosso tenue se il
   «da pagare» non è soddisfatto; tutte le pastiglie della stessa misura, il cartellino dell'esito un po' più grande. Il riquadro
   «Ore in più / in meno» e il Tetto annuo identici alla ver221. Prima: python3 collaudo/rigenera.py ver221.
   Poi: NODE_PATH=/opt/node-tools/node_modules node collaudo/ver222.cjs [cartella-png] */
const K=require('./a00-comune.cjs'); const R=K.contatore('ver222'); const T=R.T; const PNG=process.argv[2];
async function caso(br,ds,do_,ver,w,azz){ const st=K.statoBase(); st.dati['2026-09'].c.dich=ds; if(do_!==null) st.dati['2026-10'].c.dich=do_; if(azz) st.dati['2026-10'].c.saldoAzzerato=true;
  const o=await K.apri(br,{w:w||1280,h:900,stato:st,ver}); await K.annoA(o.pg,2026); await K.vai(o.pg,'Ott'); o.C=K.carta(o.pg,'GAMMA PROVA'); return o; }
const stili=async(C)=>C.evaluate(c=>{ const box=[...c.querySelectorAll('.cong')].find(b=>/Conguaglio ore/.test(b.querySelector('.cong-head')?.innerText||'')); if(!box) return null;
  const cs=e=>{ const g=getComputedStyle(e); const b=e.querySelector('b'); return {t:e.innerText.replace(/\s+/g,' ').trim(), fs:g.fontSize, bfs:b?getComputedStyle(b).fontSize:null, bg:g.backgroundColor, col:g.color}; };
  return {chips:[...box.querySelectorAll('.cong-chip')].map(cs), st:cs(box.querySelector('.cong-status'))}; });
const altri=async(C)=>C.evaluate(c=>[...c.querySelectorAll('.cong')].filter(b=>!/Conguaglio ore/.test(b.querySelector('.cong-head')?.innerText||'')).map(b=>[...b.querySelectorAll('.cong-chip,.cong-status')].map(e=>{const g=getComputedStyle(e);return [e.innerText.replace(/\s+/g,' ').trim(),g.fontSize,g.backgroundColor,g.color].join('|');}).join(' ; ')).join(' ## '));
(async()=>{ const br=await K.chromium.launch();
  { const {ctx,C}=await caso(br,'70','76','ver221'); const s=await stili(C); const dp=s.chips.find(x=>/Da pagare/.test(x.t));
    T('Y01 ver221: saldo azzerato, «Da pagare» verde (prima)', dp&&dp.bg==='rgb(21, 128, 61)', dp&&dp.bg); await ctx.close(); }
  const casi=[['V01 saldo azzerato (credito prec. 5, celle 81 = 76 + 5)','70','76','rgb(229, 231, 235)','rgb(55, 65, 81)',/Saldo azzerato/i],
              ['V02 mancano ore (aggiungi 5)','70','81','rgb(253, 232, 232)','rgb(127, 29, 29)',/aggiungi/i],
              ['V03 ore in più (togli 5)','60','81','rgb(253, 232, 232)','rgb(127, 29, 29)',/togli/i]];
  for(const [id,ds,do_,bg,col,reS] of casi){ const {ctx,pg,C,E}=await caso(br,ds,do_);
    const s=await stili(C); const dp=s.chips.find(x=>/Da pagare/.test(x.t));
    T(id+': colore di «Da pagare»', dp&&dp.bg===bg&&dp.col===col&&reS.test(s.st.t), dp&&(dp.bg+' '+dp.col)+' | '+s.st.t);
    const fs=[...new Set(s.chips.map(x=>x.fs))], bfs=[...new Set(s.chips.map(x=>x.bfs))];
    T(id+': pastiglie tutte uguali (14px, numeri 16px), esito più grande (16px)', fs.length===1&&fs[0]==='14px'&&bfs.length===1&&bfs[0]==='16px'&&s.st.fs==='16px', JSON.stringify({fs,bfs,st:s.st.fs}));
    const o=await caso(br,ds,do_,'ver221'); const a1=await altri(C), a0=await altri(o.C); await o.ctx.close();
    T(id+': «Ore in più / in meno» e Tetto annuo identici alla ver221', a1===a0 && a1.length>0, a1.slice(0,90));
    T(id+': nessun errore', E.length===0, E.join('|'));
    if(PNG){ const b=C.locator('.cong').filter({hasText:'Conguaglio ore'}).first(); await b.scrollIntoViewIfNeeded(); await b.screenshot({path:PNG+'/cong-'+id.slice(0,3)+'.png'}); }
    await ctx.close(); }
  { const {ctx,C,E}=await caso(br,'70','81',undefined,1280,true); const s=await stili(C);
    T('V04 saldo azzerato a mano: pastiglie 14px, esito 16px', s&&s.chips.every(x=>x.fs==='14px')&&s.st.fs==='16px'&&/Saldo azzerato/i.test(s.st.t)&&E.length===0, JSON.stringify(s&&{c:s.chips.map(x=>x.fs),st:s.st.fs}));
    if(PNG){ const b=C.locator('.cong').filter({hasText:'Conguaglio ore'}).first(); await b.screenshot({path:PNG+'/cong-V04.png'}); } await ctx.close(); }
  { const {ctx,pg,C}=await caso(br,'70','81',undefined,390); const sw=await pg.evaluate(()=>document.documentElement.scrollWidth);
    T('V05 a 390px niente scorrimento laterale', sw<=390, sw); if(PNG){ const b=C.locator('.cong').filter({hasText:'Conguaglio ore'}).first(); await b.scrollIntoViewIfNeeded(); await b.screenshot({path:PNG+'/cong-390.png'}); } await ctx.close(); }
  await br.close(); R.fine(); })().catch(e=>{ console.error('ERRORE SCRIPT',e); process.exit(1); });
