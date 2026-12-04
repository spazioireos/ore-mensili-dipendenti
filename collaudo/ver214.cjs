/* Collaudo ver214 (02/12/2026, dati INVENTATI): nome del dipendente molto più grande col mese subito sotto (il mese a destra
   tolto); riquadro «COSA DEVE RISULTARE IN E» più piccolo e più tenue; totali in fondo E · F · F1 Senza ER · F2 · G (ex H);
   la riga di spunta si chiama «Senza ER». Confronto con la ver213 congelata.
   Prima: python3 collaudo/rigenera.py ver213. Poi: NODE_PATH=/opt/node-tools/node_modules node collaudo/ver214.cjs */
const K=require('./a00-comune.cjs'); const R=K.contatore('ver214'); const T=R.T;
const OUT=__dirname+'/out';
async function testoCarta(pg,nome){ return (await K.carta(pg,nome).innerText()).replace(/\s+/g," "); }
const g=(t,re)=>(t.match(re)||[,null])[1];
async function misura(pg,nome){ return K.carta(pg,nome).evaluate(c=>{ const h=c.querySelector('.emp-head'), n=h.querySelector('.nome'), ms=[...h.querySelectorAll('.mese-ref')];
  const ce=c.querySelector('.cosa-e'), r=x=>x.getBoundingClientRect(); const cs=x=>getComputedStyle(x);
  return { nfs:cs(n).fontSize, mesi:ms.length, mtxt:ms.map(x=>x.innerText), mfs:ms.length?cs(ms[0]).fontSize:'', nB:r(n).bottom, nL:r(n).left, mT:ms.length?r(ms[0]).top:0, mL:ms.length?r(ms[0]).left:0,
    ceH:ce?r(ce).height:0, ceBg:ce?cs(ce).backgroundColor:'', ceLbl:ce?cs(ce.querySelector('.cosa-e-lbl')).fontSize:'', ceVal:ce?cs(ce.querySelector('.cosa-e-val')).fontSize:'', ceTxt:ce?ce.innerText.replace(/\s+/g,' '):'' }; }); }
(async()=>{ const br=await K.chromium.launch(); let rif;
  { const {ctx,pg,E}=await K.apri(br,{w:1280,h:900,ver:'ver213'}); await K.annoA(pg,2026); await K.vai(pg,'Ott');
    rif=await misura(pg,'ALFA PROVA'); T('Y00 ver213: nome 19px, mese a destra, riquadro E blu pieno', rif.nfs==='19px' && rif.mesi===1 && rif.ceBg==='rgb(31, 78, 130)', JSON.stringify(rif));
    await K.carta(pg,'ALFA PROVA').screenshot({path:OUT+'/v213-1280.png'}); await ctx.close(); }
  { const {ctx,pg,E}=await K.apri(br,{w:1280,h:900}); await K.annoA(pg,2026); await K.vai(pg,'Ott');
    T('V00 targhetta ver214', await pg.locator('.app-rev').innerText().then(x=>x.includes(K.APPV)));
    const m=await misura(pg,'ALFA PROVA');
    T('V01 nome a 32px', m.nfs==='32px', m.nfs);
    T('V02 il mese compare una volta sola, subito sotto il nome (17px, allineato a sinistra)', m.mesi===1 && m.mtxt[0]==='Ottobre 2026' && m.mT>=m.nB-2 && m.mT-m.nB<8 && Math.abs(m.mL-m.nL)<2 && m.mfs==='17px', JSON.stringify(m));
    T('V03 riquadro «COSA DEVE RISULTARE IN E» più piccolo e tenue (ver227: sfondo tenue nel colore del lavoratore, non più azzurrino fisso)', m.ceH<rif.ceH && /^rgb\((2[0-5]\d), (2[0-5]\d), (2[0-5]\d)\)$/.test(m.ceBg) && m.ceLbl==='13px' && m.ceVal==='18px', m.ceH+' < '+rif.ceH+' '+m.ceBg);
    /* ver222 (Christian: «Togli D»): cambia solo la spiegazione accanto a «—» (le ore dichiarate al posto di D). Attesa aggiornata, non aggirata. */
    T('V04 testo del riquadro invariato salvo la spiegazione della ver222', m.ceTxt.replace('scrivi le ore dichiarate (sulla riga di E) per calcolarlo','X')===rif.ceTxt.replace('scrivi D (ore lavorate da inserire) per calcolarlo','X'), m.ceTxt+' | '+rif.ceTxt);
    await K.vai(pg,'Dic'); await pg.waitForTimeout(300); const d=await misura(pg,'ALFA PROVA');
    T('V05 cambiando mese il mese sotto il nome si aggiorna', d.mtxt[0]==='Dicembre 2026', d.mtxt.join());
    await K.vai(pg,'Ott'); await pg.waitForTimeout(300);
    await K.carta(pg,'ALFA PROVA').screenshot({path:OUT+'/v214-1280.png'});
    T('V06 1280px: niente scorrimento laterale; 0 errori', await pg.evaluate(()=>document.documentElement.scrollWidth)<=1280 && E.length===0, E.join(' | ')); await ctx.close(); }
  { const {ctx,pg,E}=await K.apri(br,{w:390,h:844}); await K.annoA(pg,2026); await K.vai(pg,'Ott');
    const m=await misura(pg,'ALFA PROVA'); await K.carta(pg,'ALFA PROVA').locator('.emp-head').screenshot({path:OUT+'/v214-390.png'});
    const sw=await pg.evaluate(()=>document.documentElement.scrollWidth);
    T('T01 390px: nome 25px col mese sotto, niente scorrimento laterale, 0 errori', m.nfs==='25px' && m.mT>=m.nB-2 && sw<=390 && E.length===0, m.nfs+' '+sw+' '+E.join(' | ')); await ctx.close(); }

  // ---- totali E F F1 F2 G e riga «Senza ER»: confronto con la ver213 (stessa scheda, stesso clic sulla MAL del 6 ottobre)
  const num=(t,re)=>{ const x=g(t,re); return x==null?NaN:parseFloat(x.replace(/\./g,'').replace(',','.')); };
  let v13;
  { const {ctx,pg}=await K.apri(br,{w:1280,h:900,ver:'ver213'}); await K.annoA(pg,2026); await K.vai(pg,'Ott');
    const t=await testoCarta(pg,'ALFA PROVA'); v13={E:num(t,/E\) Tot ore inserite a mano: ([\d.,]+)/),F:num(t,/F\) Tot teorico con NON ER: ([\d.,]+)/),G:num(t,/G\) Tot teorico con ER: ([\d.,]+)/),H:num(t,/H\) Ore che paga il finanziatore \(cedolino \+ erosive\): ([\d.,]+)/)};
    await K.carta(pg,'ALFA PROVA').locator('tr.ero-row td').nth(5).locator('input').check(); await pg.waitForTimeout(300);
    const t2=await testoCarta(pg,'ALFA PROVA'); v13.G2=num(t2,/G\) Tot teorico con ER: ([\d.,]+)/); v13.H2=num(t2,/H\) Ore che paga il finanziatore \(cedolino \+ erosive\): ([\d.,]+)/); await ctx.close(); }
  { const {ctx,pg,E}=await K.apri(br,{w:1280,h:900}); await K.annoA(pg,2026); await K.vai(pg,'Ott');
    const A=K.carta(pg,'ALFA PROVA');
    const ord=await A.evaluate(c=>[...c.querySelectorAll('.tot-righe > *:not(.f-riga), .tot-righe > .f-riga > *')].map(x=>x.innerText.trim().match(/^([A-Z]\d?)\)/)).map(m=>m?m[1]:'?').join(' '));
    T('L01 in fondo, in ordine: E F F1 F2 G', ord==='E F F1 F2 G', ord);
    const t=await testoCarta(pg,'ALFA PROVA'); const v={E:num(t,/E\) Tot ore inserite a mano: ([\d.,]+)/),F:num(t,/F\) Totale di tutto ciò che è stato inserito, incluse le assenze retribuite: ([\d.,]+)/),
      F1:num(t,/F1\) Senza ER: ([\d.,]+)/),F2:num(t,/F2\) Totale con erosioni: ([\d.,]+)/),G:num(t,/G\) Ore che paga il finanziatore \(cedolino \+ erosive\): ([\d.,]+)/)};
    T('L02 F = il «con NON ER» della ver213, F2 = il «con ER», G = la H', v.E===v13.E && v.F===v13.F && v.F2===v13.G && v.G===v13.H, JSON.stringify(v)+' | '+JSON.stringify(v13));
    T('L03 F1 Senza ER = E + parti Senza ER (qui nessuna: F1 = E)', Math.abs(v.F1-(v.E+(v.F-v.F2)))<0.0015, JSON.stringify(v));
    const row=A.locator('tr.ero-row'); const lbl=(await row.locator('td.ero-row-lbl').innerText()).replace(/\s+/g,' ');
    T('L04 riga «🚫 Senza ER (spunta solo se non erode)», caselle «Senza ER», niente «chiuso»', /Senza ER \(spunta solo se non erode\)/.test(lbl) && /^Senza ER$/.test((await row.locator('td').nth(5).innerText()).trim()) && !/chiuso/i.test(await row.innerText()), lbl);
    await row.locator('td').nth(5).locator('input').check(); await pg.waitForTimeout(300);
    const t2=await testoCarta(pg,'ALFA PROVA'); const w={F:num(t2,/F\) Totale di tutto[^:]*: ([\d.,]+)/),F1:num(t2,/F1\) Senza ER: ([\d.,]+)/),F2:num(t2,/F2\) Totale con erosioni: ([\d.,]+)/),G:num(t2,/G\) Ore che paga[^:]*: ([\d.,]+)/)};
    T('L05 spuntata la MAL del 6: F uguale, F2 e G come G e H della ver213, F1 sale della stessa quota', w.F===v.F && w.F2===v13.G2 && w.G===v13.H2 && Math.abs((w.F1-v.F1)-(v.F2-w.F2))<0.0015 && w.F2<v.F2, JSON.stringify(w)+' | '+JSON.stringify(v13));
    T('L06 F = F1 + parti che erodono = F2 + parti Senza ER', Math.abs(w.F-(w.F2+(w.F1-v.E)))<0.0015, JSON.stringify(w));
    const gd=(await A.locator('.ero-guida').innerText()).replace(/\s+/g,' ');
    T('L07 guida: «Senza ER», «F1) Senza ER», massimale (G), senza «servizio chiuso»', /F1\) Senza ER/.test(gd) && /massimale \(G\)/.test(gd) && !/chiuso/i.test(gd), gd.slice(0,160));
    await A.screenshot({path:OUT+'/v214-lettere.png'});
    T('L08 0 errori', E.length===0, E.join(' | ')); await ctx.close(); }
  { const src=require('fs').readFileSync(__dirname+'/../index.html','utf8');
    T('L09 Riepiloghi e Query: «Totale (G)» e «riga G»; nessun «Totale (H)»; finestra del permesso «Senza ER: non erode il massimale»',
      src.includes('>Totale (G)</th>') && !src.includes('Totale (H)') && src.includes('Insieme fanno la riga <b>G</b>') && src.includes('Senza ER: non erode il massimale') && !src.includes('Quel giorno il servizio era chiuso')); }
  await br.close(); R.fine(); })().catch(e=>{ console.error('ERRORE SCRIPT',e); process.exit(1); });
