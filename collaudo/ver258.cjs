/* Collaudo ver258 (30/12/2026, dati INVENTATI). Christian: «Non voglio inserirli io. Ti do il prospetto e metti tu!!! come per tfr» →
   «il prospetto te lo allego schiacciando il pulsante. è un import che voglio». «📎 Carica prospetto ferie (PDF)» accanto al TFR (al posto
   del pulsante a mano della ver257): legge ferie e permessi ex festività residui e li propone nella tabella da controllare.
   PDF di prova: node collaudo/genera-prospetto-ferie.cjs. Confronto con la ver257 (python3 collaudo/rigenera.py ver257).
   Uso: node collaudo/ver258.cjs [cartella-png] */
const K=require('./a00-comune.cjs'); const R=K.contatore('ver258'); const T=R.T; const path=require('path');
const PNG=process.argv[2]||''; const F=n=>path.join(__dirname,'out','ferie-prova-'+n+'.pdf');
const carica=async(pg,n)=>{ await pg.locator('button:has-text("Carica prospetto ferie") + input[type=file]').setInputFiles(F(n)); await pg.waitForTimeout(2500); };
const riga=(pg,n)=>pg.locator('.fr-tutti tbody tr').filter({hasText:n});
const val=async(pg,n)=>[await riga(pg,n).locator('.fr-f').inputValue(), await riga(pg,n).locator('.fr-h').inputValue()];
(async()=>{ const br=await K.chromium.launch({args:['--no-sandbox']});
  const A=await K.apri(br,{ver:'ver257'}); await K.vai(A.pg,'ana');
  T('V00 ver257: c’era il pulsante a mano, non l’import', await A.pg.locator('button').filter({hasText:'Residui ferie e permessi al 31/12 (tutti)'}).count()===1 && await A.pg.locator('button').filter({hasText:'Carica prospetto ferie'}).count()===0);
  await A.ctx.close();
  const B=await K.apri(br,{}); const pg=B.pg; await K.vai(pg,'ana');
  T('V01 targhetta '+K.APPV, new RegExp(K.APPV).test(await pg.locator('.app-rev').innerText()));
  const pos=await pg.evaluate(()=>{ const b=[...document.querySelectorAll('button')]; const t=b.find(x=>/Carica prospetto TFR/.test(x.innerText)), f=b.find(x=>/Carica prospetto ferie/.test(x.innerText)); return t&&f ? t.nextElementSibling===f : null; });
  T('V02 «📎 Carica prospetto ferie (PDF)» subito dopo «📎 Carica prospetto TFR (PDF)»', pos===true);
  T('V03 il pulsante a mano della ver257 non c’è più', await pg.locator('button').filter({hasText:'Residui ferie e permessi al 31/12 (tutti)'}).count()===0);
  /* ---- prospetto dei ratei ---- */
  await carica(pg,'ratei');
  const tit=await pg.locator('.fr-tutti .tfr-tit').innerText().catch(()=>'');
  T('V10 tabella aperta col nome del file e l’anno letto (31/12/2025)', /ferie-prova-ratei\.pdf/.test(tit) && /31\/12\/2025/.test(tit), tit);
  T('V11 ALFA: ferie 10 gg, ex festività 19 h (ultimo numero della riga)', JSON.stringify(await val(pg,'ALFA'))==='["10","19"]', JSON.stringify(await val(pg,'ALFA')));
  T('V12 BETA: ferie 2,5, permessi 0', JSON.stringify(await val(pg,'BETA'))==='["2,5","0"]', JSON.stringify(await val(pg,'BETA')));
  const g=await riga(pg,'GAMMA').innerText();
  T('V13 GAMMA: ferie 5, ex festività negativa non inserita (avviso), ROL ignorato', JSON.stringify(await val(pg,'GAMMA'))==='["5",""]' && /negativi nel prospetto \(-1\)/.test(g) && !/ROL/.test(g), JSON.stringify(await val(pg,'GAMMA'))+' '+g.replace(/\s+/g,' '));
  T('V14 la colonna «Letto dal prospetto» mostra le righe lette', /«Ferie GG 4,00 26,00 20,00 10,00»/.test(await riga(pg,'ALFA').innerText()), (await riga(pg,'ALFA').innerText()).replace(/\s+/g,' '));
  T('V15 una persona che non è in Dipendenti (DELTA ESTERNA) non compare', await riga(pg,'DELTA').count()===0);
  if(PNG) await pg.locator('.fr-tutti').screenshot({path:PNG+'/ant-dip-ferie-import.png'});
  pg._dialoghi=[]; pg._risposta=true; await pg.locator('.fr-tutti button').filter({hasText:'Inserisci'}).click(); await pg.waitForTimeout(400);
  T('V16 conferma con l’elenco, poi archivio ancora vecchio finché non si preme 💾', /ALFA PROVA: ferie 10 gg, permessi 19 h/.test((pg._dialoghi||[]).join(' ')) && !((await K.statoLS(pg)).dipendenti[0].ana||{}).ferieAnni);
  await pg.locator('.btn-save').first().click(); await pg.waitForTimeout(600);
  const st=await K.statoLS(pg); const fa=i=>JSON.stringify((st.dipendenti[i].ana.ferieAnni||[]).map(r=>[r.anno,r.ferieGG,r.permH]));
  T('V17 col 💾: ALFA 2025 10/19, BETA 2025 2,5/0, GAMMA 2025 5/(vuoto)', fa(0)==='[["2025","10","19"]]' && fa(1)==='[["2025","2,5","0"]]' && fa(2)==='[["2025","5",""]]', fa(0)+fa(1)+fa(2));
  const sal=await pg.evaluate(()=>{ const s=JSON.parse(localStorage.getItem('spazioireos_reportore_v1')); return ferieSaldoAl(s,s.dipendenti[0],2025); });
  T('V18 il calcolo lo usa: ALFA al 31/12/2025 = 13 gg «dal cedolino»', sal && sal.cedolino && Math.abs(sal.res-13)<0.001, JSON.stringify(sal));
  /* ---- cedolini ---- */
  await carica(pg,'cedolini');
  T('V20 cedolini: ALFA 10 / 19 (riquadro dei ratei in mezzo alle altre righe)', JSON.stringify(await val(pg,'ALFA'))==='["10","19"]', JSON.stringify(await val(pg,'ALFA')));
  const bt=await riga(pg,'BETA').innerText();
  T('V21 BETA: permessi «gg» 0,5 portati in ore (0,5 × 19 ÷ 6 = 1,58) con l’avviso', JSON.stringify(await val(pg,'BETA'))==='["2,5","1,58"]' && /portati in ore/.test(bt), JSON.stringify(await val(pg,'BETA'))+' '+bt.replace(/\s+/g,' '));
  T('V22 GAMMA non è nei cedolini: «non trovato nel prospetto», caselle con quello che c’è già in scheda', /non trovato nel prospetto/.test(await riga(pg,'GAMMA').innerText()) && (await val(pg,'GAMMA'))[0]==='5');
  pg._dialoghi=[]; await pg.locator('.fr-tutti button').filter({hasText:'Inserisci'}).click(); await pg.waitForTimeout(300);
  T('V23 nuova conferma solo per chi cambia (BETA), non per ALFA già uguale', /BETA PROVA/.test((pg._dialoghi||[]).join(' ')) && !/ALFA PROVA/.test((pg._dialoghi||[]).join(' ')), (pg._dialoghi||[]).join(' '));
  /* ---- file sbagliato ---- */
  await carica(pg,'vuoto');
  const er=await pg.locator('.tfr-err').innerText().catch(()=>'');
  T('V30 file senza ratei: avviso, niente scritto, «Scrivili a mano» disponibile', /non trovo nessun dipendente/.test(er) && /Scrivili a mano/.test(er), er);
  const prima=JSON.stringify((await K.statoLS(pg)).dipendenti.map(d=>(d.ana||{}).ferieAnni));
  await pg.locator('.tfr-err button').filter({hasText:'Scrivili a mano'}).click(); await pg.waitForTimeout(300);
  T('V31 «Scrivili a mano» apre la tabella senza prospetto', await pg.locator('.fr-tutti').count()===1 && !/Letto dal prospetto/.test(await pg.locator('.fr-tutti').innerText()));
  await pg.locator('.fr-tutti button').filter({hasText:'Annulla'}).click(); await pg.waitForTimeout(200);
  T('V32 dati intatti dopo il file sbagliato', JSON.stringify((await K.statoLS(pg)).dipendenti.map(d=>(d.ana||{}).ferieAnni))===prima);
  await pg.setViewportSize({width:390,height:800}); await carica(pg,'ratei'); await pg.waitForTimeout(300);
  T('V40 a 390px la pagina non scorre di lato', await pg.evaluate(()=>document.documentElement.scrollWidth)<=390);
  T('V41 nessun errore di pagina', B.E.length===0, B.E.join(' · '));
  await br.close(); R.fine(); })();
