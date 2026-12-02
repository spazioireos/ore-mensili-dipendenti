/* Collaudo ver214 (02/12/2026, dati INVENTATI): nome del dipendente molto più grande col mese subito sotto (il mese a destra
   tolto); riquadro «COSA DEVE RISULTARE IN E» più piccolo e più tenue. Confronto con la ver213 congelata.
   Prima: python3 collaudo/rigenera.py ver213. Poi: NODE_PATH=/opt/node-tools/node_modules node collaudo/ver214.cjs */
const K=require('./a00-comune.cjs'); const R=K.contatore('ver214'); const T=R.T;
const OUT=__dirname+'/out';
async function misura(pg,nome){ return K.carta(pg,nome).evaluate(c=>{ const h=c.querySelector('.emp-head'), n=h.querySelector('.nome'), ms=[...h.querySelectorAll('.mese-ref')];
  const ce=c.querySelector('.cosa-e'), r=x=>x.getBoundingClientRect(); const cs=x=>getComputedStyle(x);
  return { nfs:cs(n).fontSize, mesi:ms.length, mtxt:ms.map(x=>x.innerText), mfs:ms.length?cs(ms[0]).fontSize:'', nB:r(n).bottom, nL:r(n).left, mT:ms.length?r(ms[0]).top:0, mL:ms.length?r(ms[0]).left:0,
    ceH:ce?r(ce).height:0, ceBg:ce?cs(ce).backgroundColor:'', ceLbl:ce?cs(ce.querySelector('.cosa-e-lbl')).fontSize:'', ceVal:ce?cs(ce.querySelector('.cosa-e-val')).fontSize:'', ceTxt:ce?ce.innerText.replace(/\s+/g,' '):'' }; }); }
(async()=>{ const br=await K.chromium.launch(); let rif;
  { const {ctx,pg,E}=await K.apri(br,{w:1280,h:900,ver:'ver213'}); await K.annoA(pg,2026); await K.vai(pg,'Ott');
    rif=await misura(pg,'ALFA PROVA'); T('Y00 ver213: nome 19px, mese a destra, riquadro E blu pieno', rif.nfs==='19px' && rif.mesi===1 && rif.ceBg==='rgb(31, 78, 130)', JSON.stringify(rif));
    await K.carta(pg,'ALFA PROVA').screenshot({path:OUT+'/v213-1280.png'}); await ctx.close(); }
  { const {ctx,pg,E}=await K.apri(br,{w:1280,h:900}); await K.annoA(pg,2026); await K.vai(pg,'Ott');
    T('V00 targhetta ver214', await pg.locator('.app-rev').innerText().then(x=>x.includes('ver214')));
    const m=await misura(pg,'ALFA PROVA');
    T('V01 nome a 32px', m.nfs==='32px', m.nfs);
    T('V02 il mese compare una volta sola, subito sotto il nome (17px, allineato a sinistra)', m.mesi===1 && m.mtxt[0]==='Ottobre 2026' && m.mT>=m.nB-2 && m.mT-m.nB<8 && Math.abs(m.mL-m.nL)<2 && m.mfs==='17px', JSON.stringify(m));
    T('V03 riquadro «COSA DEVE RISULTARE IN E» più piccolo e tenue', m.ceH<rif.ceH && m.ceBg==='rgb(234, 242, 251)' && m.ceLbl==='13px' && m.ceVal==='18px', m.ceH+' < '+rif.ceH+' '+m.ceBg);
    T('V04 testo del riquadro invariato', m.ceTxt===rif.ceTxt, m.ceTxt+' | '+rif.ceTxt);
    await K.vai(pg,'Dic'); await pg.waitForTimeout(300); const d=await misura(pg,'ALFA PROVA');
    T('V05 cambiando mese il mese sotto il nome si aggiorna', d.mtxt[0]==='Dicembre 2026', d.mtxt.join());
    await K.vai(pg,'Ott'); await pg.waitForTimeout(300);
    await K.carta(pg,'ALFA PROVA').screenshot({path:OUT+'/v214-1280.png'});
    T('V06 1280px: niente scorrimento laterale; 0 errori', await pg.evaluate(()=>document.documentElement.scrollWidth)<=1280 && E.length===0, E.join(' | ')); await ctx.close(); }
  { const {ctx,pg,E}=await K.apri(br,{w:390,h:844}); await K.annoA(pg,2026); await K.vai(pg,'Ott');
    const m=await misura(pg,'ALFA PROVA'); await K.carta(pg,'ALFA PROVA').locator('.emp-head').screenshot({path:OUT+'/v214-390.png'});
    const sw=await pg.evaluate(()=>document.documentElement.scrollWidth);
    T('T01 390px: nome 25px col mese sotto, niente scorrimento laterale, 0 errori', m.nfs==='25px' && m.mT>=m.nB-2 && sw<=390 && E.length===0, m.nfs+' '+sw+' '+E.join(' | ')); await ctx.close(); }
  await br.close(); R.fine(); })().catch(e=>{ console.error('ERRORE SCRIPT',e); process.exit(1); });
