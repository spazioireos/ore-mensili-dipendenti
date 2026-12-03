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
const altri=async(C)=>C.evaluate(c=>[...c.querySelectorAll('.cong')].filter(b=>/Tetto annuo/.test(b.querySelector('.cong-head')?.innerText||'')).map(b=>[...b.querySelectorAll('.cong-chip,.cong-status')].map(e=>{const g=getComputedStyle(e);return [e.innerText.replace(/\s+/g,' ').trim(),g.fontSize,g.backgroundColor,g.color].join('|');}).join(' ; ')).join(' ## '));
(async()=>{ const br=await K.chromium.launch();
  { const {ctx,C}=await caso(br,'70','76','ver221'); const s=await stili(C); const dp=s.chips.find(x=>/Da pagare/.test(x.t));
    T('Y01 ver221: saldo azzerato, «Da pagare» verde (prima)', dp&&dp.bg==='rgb(21, 128, 61)', dp&&dp.bg); await ctx.close(); }
  const RT=['rgb(253, 232, 232)','rgb(127, 29, 29)'], VM=['rgb(91, 42, 107)','rgb(255, 255, 255)'], VE=['rgb(21, 128, 61)','rgb(255, 255, 255)'], GR=['rgb(229, 231, 235)','rgb(55, 65, 81)'];
  const casi=[['V01 saldo azzerato (credito prec. 5, celle 81 = 76 + 5)','70','76',GR[0],GR[1],/Saldo azzerato/i,VE,null],
              ['V02 a credito operatore (aggiungi 5)','70','81',RT[0],RT[1],/aggiungi/i,RT,['cr',RT,/mancano 5,000 h/]],
              ['V03 negativo per l\'operatore (togli 5)','60','81',VM[0],VM[1],/togli/i,VM,['db',VM,/ci sono 5,000 h in più/]]];
  for(const [id,ds,do_,bg,col,reS,stCol,ver] of casi){ const {ctx,pg,C,E}=await caso(br,ds,do_);
    const s=await stili(C); const dp=s.chips.find(x=>/Da pagare/.test(x.t));
    T(id+': colore di «Da pagare»', dp&&dp.bg===bg&&dp.col===col&&reS.test(s.st.t), dp&&(dp.bg+' '+dp.col)+' | '+s.st.t);
    T(id+': colore del cartellino dell\'esito', s.st.bg===stCol[0]&&s.st.col===stCol[1], s.st.bg+' '+s.st.col);
    if(ver){ const v=await C.locator('.dich-grp .badge').evaluate(e=>[e.className,getComputedStyle(e).backgroundColor,getComputedStyle(e).color,e.innerText]);
      T(id+': verdetto «non torna» '+ver[0], v[0].includes(ver[0])&&v[1]===ver[1][0]&&v[2]===ver[1][1]&&ver[2].test(v[3]), v.join(' | ')); }
    const fs=[...new Set(s.chips.map(x=>x.fs))], bfs=[...new Set(s.chips.map(x=>x.bfs))];
    T(id+': pastiglie tutte uguali (14px, numeri 16px), esito più grande (16px)', fs.length===1&&fs[0]==='14px'&&bfs.length===1&&bfs[0]==='16px'&&s.st.fs==='16px', JSON.stringify({fs,bfs,st:s.st.fs}));
    const o=await caso(br,ds,do_,'ver221'); const a1=await altri(K.carta(pg,'ALFA PROVA')), a0=await altri(K.carta(o.pg,'ALFA PROVA')); await o.ctx.close();
    T(id+': il Tetto annuo (ALFA) identico alla ver221', a1===a0&&a1.length>0, a1.slice(0,90));
    T(id+': nessun errore', E.length===0, E.join('|'));
    if(PNG){ const b=C.locator('.cong').filter({hasText:'Conguaglio ore'}).first(); await b.scrollIntoViewIfNeeded(); await b.screenshot({path:PNG+'/cong-'+id.slice(0,3)+'.png'}); }
    await ctx.close(); }
  /* cella gialla delle ore dichiarate: 2 decimali fuori dal fuoco, grande come il numero di E */
  { const {ctx,pg,C,E}=await caso(br,'70','76');
    const inp=C.locator('.dich-in'); const g=async()=>inp.evaluate(e=>[e.value,getComputedStyle(e).fontSize]); const eFs=await C.locator('.e-riga .foot-tot b').evaluate(e=>getComputedStyle(e).fontSize);
    const a=await g(); T('D01 la cella mostra 76,00 grande come il numero di E', a[0]==='76,00'&&a[1]===eFs&&eFs==='22px', a.join(' ')+' · E '+eFs);
    await inp.click(); await pg.waitForTimeout(200); const sel=await inp.evaluate(e=>[e.value,e.selectionStart,e.selectionEnd]);
    T('D02 entrando si vede quel che è scritto (76), tutto selezionato', sel[0]==='76'&&sel[1]===0&&sel[2]===2, sel.join(','));
    await pg.keyboard.type('75,5'); await pg.keyboard.press('Tab'); await pg.waitForTimeout(300);
    const b=await g(); const st=await pg.evaluate(()=>{ return null; });
    T('D03 scrivendo 75,5 e uscendo la cella mostra 75,50', b[0]==='75,50', b[0]);
    const cg=await C.locator('.cong-cg').first().innerText().catch(()=>'');
    T('D04 il Conguaglio ore usa 75,5 (Dichiarate 75,500, a tre decimali come prima)', /Dichiarate\s*75,500/.test(cg), cg.replace(/\s+/g,' ').slice(0,80));
    T('D05 nessun errore', E.length===0, E.join('|')); if(PNG){ await C.locator('.e-riga').screenshot({path:PNG+'/riga-e.png'}); } await ctx.close(); }
  /* terza parte (Christian: «Togli D e diventi come proponi tu»): niente casella D; «COSA DEVE RISULTARE IN E» = dichiarate + conguaglio */
  { const o=await caso(br,'70','76','ver221'); T('K00 ver221: c\'era la casella D', await o.C.locator('.pill-d input').count()===1); await o.ctx.close(); }
  for(const [id,ds,do_,val,re] of [['K01 conguaglio +5, dichiarate 76','70','76','81,000',/ore dichiarate 76,000 \+ 5,000 di conguaglio/],
                                   ['K02 conguaglio −5, dichiarate 86','60','86','81,000',/ore dichiarate 86,000 − 5,000 di conguaglio/],
                                   ['K03 senza conguaglio, dichiarate 81','65','81','81,000',/= ore dichiarate 81,000 \(nessun conguaglio/],
                                   ['K04 senza dichiarate','70',null,'—',/scrivi le ore dichiarate/]]){
    const {ctx,C,E}=await caso(br,ds,do_); const v=(await C.locator('.cosa-e-val').innerText()).trim(), sp=await C.locator('.cosa-e-sp').innerText();
    const dpill=await C.locator('.pill-d').count(); const ver=await C.locator('.dich-grp .badge').count()?await C.locator('.dich-grp .badge').innerText():'';
    T(id+': niente D, COSA DEVE RISULTARE IN E = '+val, dpill===0&&v===val&&re.test(sp)&&(do_===null||/✓ torna/.test(ver))&&E.length===0, v+' | '+sp+' | '+ver); await ctx.close(); }
  /* Risultato del mese: sopra la base rosso tenue, sotto viola morello, in pari verde */
  { const {ctx,pg,E}=await caso(br,'70','76'); let ok=true, det=[];
    for(const m of ['Ott','Nov']){ await K.vai(pg,m); const r=await pg.evaluate(()=>[...document.querySelectorAll('.cong-ris')].map(b=>{ const c=b.querySelector('.cong-chip.strong'),s=b.querySelector('.cong-status'); return [b.className.split(' ').pop(),getComputedStyle(c).backgroundColor,getComputedStyle(s).backgroundColor,c.innerText.replace(/\s+/g,' ')]; }));
      r.forEach(x=>{ const att={warn:RT[0],over:VM[0],ok:VE[0]}[x[0]]; det.push(m+' '+x[0]+' '+x[3]); if(x[1]!==att||x[2]!==att) ok=false; }); if(!r.length) ok=false; }
    T('R01 Risultato del mese: ore in più rosso tenue, in meno viola morello, in pari verde (badge e cartellino)', ok&&det.some(d=>/warn|over/.test(d)), det.join(' ; ')); T('R02 nessun errore', E.length===0, E.join('|'));
    if(PNG){ await K.vai(pg,'Ott'); const b=pg.locator('.cong-ris').first(); await b.scrollIntoViewIfNeeded(); await b.screenshot({path:PNG+'/risultato.png'}); }
    await ctx.close(); }
  /* Query → Straordinario: totale ore in più rosso tenue, ore in meno viola morello */
  { const {ctx,pg,E}=await caso(br,'70','76'); await K.vai(pg,'query'); await pg.getByRole('button',{name:/Straordinario/}).first().click(); await pg.waitForTimeout(800);
    const tot=await pg.evaluate(()=>[...document.querySelectorAll('div')].filter(d=>/^Totale ore in (più|meno)/.test(d.innerText||'')&&d.children.length===0).map(d=>[d.innerText.slice(0,22),getComputedStyle(d).backgroundColor]));
    const piu=tot.find(x=>/più/.test(x[0])), meno=tot.find(x=>/meno/.test(x[0]));
    T('Q01 Query Straordinario: totale in più rosso tenue, in meno viola morello', piu&&meno&&piu[1]===RT[0]&&meno[1]===VM[0], JSON.stringify(tot));
    T('Q02 nessun errore', E.length===0, E.join('|'));
    if(PNG){ await pg.screenshot({path:PNG+'/query.png'}); } await ctx.close(); }
  { const {ctx,C,E}=await caso(br,'70','81',undefined,1280,true); const s=await stili(C);
    T('V04 saldo azzerato a mano: pastiglie 14px, esito 16px', s&&s.chips.every(x=>x.fs==='14px')&&s.st.fs==='16px'&&/Saldo azzerato/i.test(s.st.t)&&E.length===0, JSON.stringify(s&&{c:s.chips.map(x=>x.fs),st:s.st.fs}));
    if(PNG){ const b=C.locator('.cong').filter({hasText:'Conguaglio ore'}).first(); await b.screenshot({path:PNG+'/cong-V04.png'}); } await ctx.close(); }
  { const {ctx,pg,C}=await caso(br,'70','81',undefined,390); const sw=await pg.evaluate(()=>document.documentElement.scrollWidth);
    T('V05 a 390px niente scorrimento laterale', sw<=390, sw); if(PNG){ const b=C.locator('.cong').filter({hasText:'Conguaglio ore'}).first(); await b.scrollIntoViewIfNeeded(); await b.screenshot({path:PNG+'/cong-390.png'}); } await ctx.close(); }
  await br.close(); R.fine(); })().catch(e=>{ console.error('ERRORE SCRIPT',e); process.exit(1); });
