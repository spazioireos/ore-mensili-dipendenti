/* Collaudo ver257 (30/12/2026, dati INVENTATI). Christian: «ma dove l'hai messo il pulsante per import ferie?» → «mettilo vicino al
   pulsante dei tfr». In ANAGRAFICA, «Azioni su tutti», accanto a «📎 Carica prospetto TFR (PDF)», il pulsante «🏖️ Residui ferie e permessi
   al 31/12 (tutti)»: una tabella con tutti i dipendenti per scrivere in un colpo solo ferie (gg) e permessi ex festività (h) al 31/12.
   Confronto con la ver256 (banco: python3 collaudo/rigenera.py ver256). Uso: node collaudo/ver257.cjs [cartella-png] */
const K=require('./a00-comune.cjs'); const R=K.contatore('ver257'); const T=R.T;
const PNG=process.argv[2]||'';
function stato(){ const s=K.statoBase(); s.dipendenti[2].ana.ferieAnni=[{id:'f2',anno:'2025',ferieGG:'5',permH:''}]; return s; }
const btn=pg=>pg.locator('button').filter({hasText:'Residui ferie e permessi al 31/12 (tutti)'});
const riga=(pg,n)=>pg.locator('.fr-tutti tbody tr').filter({hasText:n});
(async()=>{ const br=await K.chromium.launch({args:['--no-sandbox']});
  const A=await K.apri(br,{ver:'ver256',stato:stato()}); await K.vai(A.pg,'ana');
  T('V00 ver256: nessun pulsante', await btn(A.pg).count()===0);
  const ta=(await A.pg.locator('.content').innerText()).replace(/\s+/g,' '); await A.ctx.close();

  const B=await K.apri(br,{stato:stato()}); const pg=B.pg; await K.vai(pg,'ana');
  T('V01 targhetta '+K.APPV, new RegExp(K.APPV).test(await pg.locator('.app-rev').innerText()));
  const tb=(await pg.locator('.content').innerText()).replace(/\s+/g,' ');
  const nor=t=>t.replace(/🏖️ Residui ferie e permessi al 31\/12 \(tutti\) ?/,'').replace(/ver25\d/g,'');
  T('V02 resto della pagina identico alla ver256 (tolto il pulsante nuovo)', nor(tb)===nor(ta), nor(tb).length+'/'+nor(ta).length);
  const pos=await pg.evaluate(()=>{ const b=[...document.querySelectorAll('button')]; const t=b.find(x=>/Carica prospetto TFR/.test(x.innerText)), f=b.find(x=>/Residui ferie e permessi al 31\/12/.test(x.innerText)); return t&&f ? {vicini: t.nextElementSibling===f, ty:Math.round(t.getBoundingClientRect().top), fy:Math.round(f.getBoundingClientRect().top)} : null; });
  T('V03 subito dopo «📎 Carica prospetto TFR (PDF)»', pos && pos.vicini, JSON.stringify(pos));
  await btn(pg).click(); await pg.waitForTimeout(300);
  const tit=await pg.locator('.fr-tutti .tfr-tit').innerText().catch(()=>'');
  T('V10 si apre la tabella al 31/12/2025 (l\'anno prima)', /31\/12\/2025/.test(tit), tit);
  T('V11 una riga per dipendente in forza (3)', await pg.locator('.fr-tutti tbody tr').count()===3);
  T('V12 GAMMA: riga del 2025 già in scheda, letta nella casella (5)', await riga(pg,'GAMMA').locator('.fr-f').inputValue()==='5' && /ferie 5,00 gg/.test(await riga(pg,'GAMMA').innerText()));
  await riga(pg,'ALFA').locator('.fr-f').fill('-10'); await riga(pg,'ALFA').locator('.fr-h').fill('19');
  T('V13 il meno non entra (-10 → 10) e «in tutto» = 10 + 19 ÷ 6,333 = 13,00 gg', await riga(pg,'ALFA').locator('.fr-f').inputValue()==='10' && /= 13,00 gg/.test(await riga(pg,'ALFA').innerText()), await riga(pg,'ALFA').innerText());
  await riga(pg,'BETA').locator('.fr-f').fill('2,5');
  await riga(pg,'GAMMA').locator('.fr-f').fill('');
  const box=await riga(pg,'ALFA').locator('.fr-f').evaluate(e=>getComputedStyle(e).borderColor+'|'+getComputedStyle(e).backgroundColor);
  T('V14 caselle giallino col bordo verde', /71, 184, 42/.test(box) && /255, 253, 231/.test(box), box);
  if(PNG) await pg.locator('.fr-tutti').screenshot({path:PNG+'/ant-dip-ferie-tutti.png'});
  pg._dialoghi=[]; pg._risposta=false;
  await pg.locator('.fr-tutti button').filter({hasText:'Inserisci'}).click(); await pg.waitForTimeout(300); let dlg=(pg._dialoghi||[]).join(' ');
  T('V20 la conferma elenca chi cambia (ALFA, BETA, GAMMA tolta)', /ALFA PROVA: ferie 10 gg, permessi 19 h/.test(dlg) && /BETA PROVA: ferie 2,5 gg/.test(dlg) && /GAMMA PROVA: tolgo la riga del 31\/12\/2025/.test(dlg), dlg);
  T('V21 annullando non cambia niente', (await K.statoLS(pg)).dipendenti[0].ana.ferieAnni===undefined && await pg.locator('.fr-tutti').count()===1);
  pg._risposta=true; await pg.locator('.fr-tutti button').filter({hasText:'Inserisci'}).click(); await pg.waitForTimeout(400);
  T('V22 dopo la conferma: tabella chiusa, messaggio «Premi 💾», archivio ancora vecchio', await pg.locator('.fr-tutti').count()===0 && /Premi 💾 per salvare/.test(await pg.locator('.content').innerText()) && (await K.statoLS(pg)).dipendenti[0].ana.ferieAnni===undefined);
  await pg.locator('.btn-save').first().click(); await pg.waitForTimeout(600);
  const st=await K.statoLS(pg); const a=st.dipendenti[0].ana.ferieAnni||[], b=st.dipendenti[1].ana.ferieAnni||[], c=st.dipendenti[2].ana.ferieAnni||[];
  T('V23 col 💾: ALFA 2025 = 10 gg + 19 h, BETA 2025 = 2,5 gg, GAMMA riga tolta', a.length===1&&a[0].anno==='2025'&&a[0].ferieGG==='10'&&a[0].permH==='19' && b.length===1&&b[0].ferieGG==='2,5' && c.length===0, JSON.stringify([a,b,c]));
  const sal=await pg.evaluate(()=>{ const s=JSON.parse(localStorage.getItem('spazioireos_reportore_v1')); return ferieSaldoAl(s,s.dipendenti[0],2025); });
  T('V24 il calcolo lo usa: ALFA al 31/12/2025 = 13 gg «dal cedolino»', sal && sal.cedolino && Math.abs(sal.res-13)<0.001, JSON.stringify(sal));
  await K.vai(pg,'ana'); await pg.locator('.ana-wrap button').filter({hasText:'ALFA PROVA'}).first().click(); await pg.waitForTimeout(400);
  T('V25 nella scheda di ALFA l\'elenco mostra la riga (= 13,00 gg in tutto)', /= 13,00 gg in tutto/.test(await pg.locator('.fa-anni').innerText().catch(()=>'')));
  await btn(pg).click(); await pg.waitForTimeout(300);
  pg._dialoghi=[]; await pg.locator('.fr-tutti button').filter({hasText:'Inserisci'}).click(); await pg.waitForTimeout(300); dlg=(pg._dialoghi||[]).join(' ');
  T('V26 riaprendo senza cambiare: «Niente da inserire», nessuna domanda', dlg==='' && /Niente da inserire/.test(await pg.locator('.content').innerText()));
  await pg.locator('.fr-tutti select').selectOption('2024'); await pg.waitForTimeout(300);
  T('V27 cambiando anno (2024) le caselle sono vuote e chi non era in forza si può mostrare', await riga(pg,'ALFA').locator('.fr-f').inputValue()==='' && await pg.locator('.fr-tutti tbody tr').count()===2 && await pg.locator('.fr-tutti input[type=checkbox]').count()===1);
  await pg.locator('.fr-tutti button').filter({hasText:'Annulla'}).click(); await pg.waitForTimeout(200);
  T('V28 «Annulla» chiude', await pg.locator('.fr-tutti').count()===0);
  await btn(pg).click(); await pg.setViewportSize({width:390,height:800}); await pg.waitForTimeout(400);
  const w=await pg.evaluate(()=>document.documentElement.scrollWidth);
  T('V30 a 390px la pagina non scorre di lato', w<=390, w);
  if(PNG) await pg.locator('.fr-tutti').screenshot({path:PNG+'/ant-dip-ferie-tutti-390.png'});
  T('V40 nessun errore di pagina', B.E.length===0, B.E.join(' · '));
  await br.close(); R.fine(); })();
