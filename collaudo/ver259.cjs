/* Collaudo ver259 (30/12/2026, dati INVENTATI). Christian, col prospetto vero di dicembre 2025 («Situazione ratei di ferie e permessi - Quantita»
   di Paghe Infinity): «io vedo un giunchiglia con 1 gg tra ferie e permessi e tu mi dici 0,55». Due errori della ver258 su quel formato:
   le ex festività sono in GIORNI (lettera «G») e venivano lette come ore; il residuo si prendeva dall'ultimo numero della riga, che può essere
   «Già assogg.» o «Quant.», invece della colonna TOTALI → «Residuo». PDF: node collaudo/genera-prospetto-ferie.cjs (ferie-prova-infinity.pdf).
   Confronto con la ver258 (python3 collaudo/rigenera.py ver258). Uso: node collaudo/ver259.cjs */
const K=require('./a00-comune.cjs'); const R=K.contatore('ver259'); const T=R.T; const path=require('path');
const F=n=>path.join(__dirname,'out','ferie-prova-'+n+'.pdf');
const carica=async(pg,n)=>{ await pg.locator('button:has-text("Carica prospetto ferie") + input[type=file]').setInputFiles(F(n)); await pg.waitForTimeout(2500); };
const riga=(pg,n)=>pg.locator('.fr-tutti tbody tr').filter({hasText:n});
const val=async(pg,n)=>[await riga(pg,n).locator('.fr-f').inputValue(), await riga(pg,n).locator('.fr-h').inputValue()];
(async()=>{ const br=await K.chromium.launch({args:['--no-sandbox']});
  const A=await K.apri(br,{ver:'ver258'}); await K.vai(A.pg,'ana'); await carica(A.pg,'infinity');
  const a1=await val(A.pg,'ALFA'), b1=await val(A.pg,'BETA');
  T('V00 ver258: ALFA ferie 13,49 (ultimo numero, sbagliato) e BETA ex festività 0,67 lette come ore: in tutto circa mezza giornata invece di 1', a1[0]==='13,49' && b1[1]==='0,67' && /= 0,5\d gg/.test((await riga(A.pg,'BETA').innerText())), JSON.stringify([a1,b1]));
  await A.ctx.close();
  const B=await K.apri(br,{}); const pg=B.pg; await K.vai(pg,'ana');
  T('V01 targhetta '+K.APPV, new RegExp(K.APPV).test(await pg.locator('.app-rev').innerText()));
  await carica(pg,'infinity');
  const tit=await pg.locator('.fr-tutti .tfr-tit').innerText().catch(()=>'');
  T('V02 prospetto Infinity riconosciuto, anno 2025', /31\/12\/2025/.test(tit), tit);
  const a=await val(pg,'ALFA'); const at=(await riga(pg,'ALFA').innerText()).replace(/\s+/g,' ');
  T('V03 ALFA: ferie = TOTALI Residuo 39,49 gg (non 13,49)', a[0]==='39,49', JSON.stringify(a));
  T('V04 ALFA: ex festività 22,70083 GIORNI portati in ore (× 38 ÷ 6 = 143,77) con l’avviso', a[1]==='143,77' && /portati in ore/.test(at), a[1]+' '+at);
  const b=await val(pg,'BETA'); const bt=(await riga(pg,'BETA').innerText()).replace(/\s+/g,' ');
  T('V05 BETA (il caso di dicembre): ferie 0,33 gg + ex festività 0,67 gg (= 2,11 h a 19 h/sett.) = 1,00 gg in tutto', b[0]==='0,33' && b[1]==='2,11' && /= 1,00 gg/.test(bt), JSON.stringify(b)+' '+bt);
  T('V06 GAMMA (cessata, colonna vuota): 0 e 0', JSON.stringify(await val(pg,'GAMMA'))==='["0","0"]', JSON.stringify(await val(pg,'GAMMA')));
  /* gli altri formati come prima */
  await carica(pg,'ratei');
  T('V10 prospetto semplice: ALFA 10 / 19 come nella ver258', JSON.stringify(await val(pg,'ALFA'))==='["10","19"]', JSON.stringify(await val(pg,'ALFA')));
  await carica(pg,'cedolini');
  T('V11 cedolini: BETA 2,5 / 1,58 come nella ver258', JSON.stringify(await val(pg,'BETA'))==='["2,5","1,58"]', JSON.stringify(await val(pg,'BETA')));
  T('V12 nessun errore di pagina', B.E.length===0, B.E.join(' · '));
  await br.close(); R.fine(); })();
