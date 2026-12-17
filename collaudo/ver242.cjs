/* Collaudo ver242 (17/12/2026, dati INVENTATI). Christian: «fai subito i Salva spostati in alto a destra del loro riquadro (usa il rosso acceso
   come colore pulsante) e «Annulla» lascialo in fondo con pulsante morello e scritta gialla. Se non utilizzabili siano grigiolini».
   Moduli «+ Aggiungi …» dell'Anagrafica (proroga, trasformazione, periodo del monte ore, massimale): «✔ Aggiungi» in alto a destra del loro
   riquadro (.form-agg), «Annulla» in fondo, morello con scritta gialla. Finestra del permesso orario: «Salva» nella riga del titolo, «Annulla» in
   fondo. «✔ Aggiungi questa tabella» (CCNL) a destra del titolo «Carica una tabella nuova». «💾 Salva» delle barre di Anagrafica e Costo orario
   l'ultimo a destra. Confronto con la ver241 (banco: python3 collaudo/rigenera.py ver241).
   Uso: node collaudo/ver242.cjs [cartella-png] */
const K=require('./a00-comune.cjs'); const R=K.contatore('ver242'); const T=R.T; const fs=require('fs');
const PNG=process.argv[2]||'';
const ROSSO='rgb(225, 6, 0)', GIALLO='rgb(255, 230, 0)', BORDO='rgb(127, 0, 0)', MORELLO='rgb(91, 42, 107)', BMOR='rgb(59, 24, 70)';
const stile=loc=>loc.evaluate(b=>{ const c=getComputedStyle(b); return {bg:c.backgroundColor,col:c.color,bd:c.borderTopColor,bw:c.borderTopWidth,fw:c.fontWeight,fs:c.fontSize,h:Math.round(b.getBoundingClientRect().height),t:b.innerText.trim()}; });
const rosso=s=>s.bg===ROSSO && s.col===GIALLO && s.bd===BORDO && s.bw==='2px' && +s.fw>=900;
const morello=s=>s.bg===MORELLO && s.col===GIALLO && s.bd===BMOR && s.bw==='2px' && +s.fw>=800 && s.h>=36;
const spento=loc=>loc.evaluate(b=>{ const d=b.disabled; b.disabled=true; const c=getComputedStyle(b); const r={bg:c.backgroundColor,col:c.color,bd:c.borderTopColor}; b.disabled=d; return r; });
const grigio=s=>s.bg==='rgb(229, 231, 235)' && s.col==='rgb(156, 163, 175)' && s.bd==='rgb(203, 213, 225)';
/* posizione del pulsante che registra dentro il suo riquadro: in alto a destra, sopra a tutte le caselle; «Annulla» in fondo, sotto a tutte */
const posizione=(riq,salva,annulla)=>riq.evaluate((box,[sv,an])=>{ const B=box.getBoundingClientRect();
  const S=box.querySelector(sv).getBoundingClientRect(); const A=an?box.querySelector(an).getBoundingClientRect():null;
  const campi=[...box.querySelectorAll('input,select,textarea')].filter(e=>e.type!=='checkbox').map(e=>e.getBoundingClientRect()).filter(r=>r.height>0);
  return { destra:Math.round(B.right-S.right), alto:Math.round(S.top-B.top), sopra:campi.every(r=>S.bottom<=r.top+1),
    sotto:A?campi.every(r=>A.top>=r.bottom-1):null, annDopo:A?A.top>S.bottom:null, dentro:S.left>=B.left-1 && S.right<=B.right+1, W:Math.round(S.right) }; },[salva,annulla]);
const scheda=async(pg,nome)=>{ await pg.locator('.ana-wrap button',{hasText:nome}).first().click(); await pg.waitForTimeout(400); };
const apriPerm=async(pg,giorno)=>{ await K.carta(pg,'ALFA PROVA').locator('table.cal tr').nth(2).locator('td').nth(giorno-1).locator('.perm-flag').click(); await pg.waitForTimeout(300); };
(async()=>{ const br=await K.chromium.launch({args:['--no-sandbox']});
  /* ---------- confronto con la ver241: «Salva» in fondo, «Annulla» grigio ---------- */
  { const {ctx,pg}=await K.apri(br,{ver:'ver241',w:1280}); await K.vai(pg,'Ott'); await apriPerm(pg,9);
    const tSalva=await pg.locator('.modal .modal-actions button').last().innerText(); const sA=await stile(pg.locator('.modal .modal-actions button').filter({hasText:'Annulla'}));
    T('Y00 ver241 (confronto): «Salva» del permesso in fondo, «Annulla» grigio', tSalva.trim()==='Salva' && !morello(sA) && (await pg.locator('.modal .modal-top').count())===0, tSalva+' '+sA.bg);
    await ctx.close(); }
  const {ctx,pg,E}=await K.apri(br,{w:1280,h:900});
  T('N00 targhetta '+K.APPV, new RegExp(K.APPV).test(await pg.locator('.app-rev').innerText()));
  /* ---------- 1) finestra del permesso orario ---------- */
  await K.vai(pg,'Ott'); const A=K.carta(pg,'ALFA PROVA'); await apriPerm(pg,9);
  const M=pg.locator('.modal').first(); const bS=M.locator('.modal-top .btn-salva2'); const bA=M.locator('.modal-actions .btn-annulla-main');
  T('P01 permesso: «Salva» nella riga del titolo, rosso vivo, scritta gialla, 15px, alto ≥40px', (await bS.count())===1 && rosso(await stile(bS)) && (await stile(bS)).fs==='15px' && (await stile(bS)).h>=40 && (await bS.innerText()).trim()==='Salva');
  const pP=await M.evaluate(m=>{ const B=m.getBoundingClientRect(); const S=m.querySelector('.modal-top .btn-salva2').getBoundingClientRect(); const H=m.querySelector('.modal-top h2').getBoundingClientRect();
    const A=m.querySelector('.modal-actions .btn-annulla-main').getBoundingClientRect(); const campi=[...m.querySelectorAll('input,select')].map(e=>e.getBoundingClientRect()).filter(r=>r.height>0);
    return { destra:Math.round(B.right-S.right), alto:Math.round(S.top-B.top), stessaRiga:Math.abs(S.top-H.top)<14, sopra:campi.every(r=>S.bottom<=r.top+1), sotto:campi.every(r=>A.top>=r.bottom-1) }; });
  T('P02 permesso: «Salva» in alto a destra (stessa riga del titolo, sopra a tutte le caselle)', pP.destra<=30 && pP.alto<=40 && pP.stessaRiga && pP.sopra, JSON.stringify(pP));
  T('P03 permesso: «Annulla» in fondo, sotto a tutte le caselle, morello #5b2a6b con scritta gialla #ffe600', pP.sotto && morello(await stile(bA)) && (await bA.innerText()).trim()==='Annulla', JSON.stringify(await stile(bA)));
  T('P04 permesso: da non utilizzabili «Salva» e «Annulla» grigiolini', grigio(await spento(bS)) && grigio(await spento(bA)));
  if (PNG){ fs.mkdirSync(PNG,{recursive:true}); await M.screenshot({path:PNG+'/dip-242-permesso-1280.png'}); }
  await M.locator('.field input').first().fill('2'); await M.locator('select').selectOption('EXF'); await bA.click(); await pg.waitForTimeout(300);
  T('P05 «Annulla» chiude la finestra senza registrare niente', (await pg.locator('.modal').count())===0 && !(await A.locator('.perm-lbl').allInnerTexts()).some(t=>/EXF/.test(t)));
  await apriPerm(pg,9); await pg.locator('.modal .field input').first().fill('1,5'); await pg.locator('.modal select').selectOption('EXF');
  await pg.locator('.modal .modal-top .btn-salva2').click(); await pg.waitForTimeout(300);
  T('P06 «Salva» registra ancora il permesso (targhetta sotto la cella)', (await A.locator('.perm-lbl').allInnerTexts()).some(t=>/EXF/.test(t)));
  await pg.locator('.app-header .btn-save').click(); await pg.waitForTimeout(600);
  const pr=Object.values((((await K.statoLS(pg)).dati['2026-10']||{}).a||{}).permessi||{});
  T('P07 col 💾 il permesso è in archivio (1,5 h EXF), uno solo', pr.length===1 && Math.abs(Number(pr[0].ore)-1.5)<1e-9 && pr[0].tipo==='EXF', JSON.stringify(pr));
  /* ---------- 2) moduli «+ Aggiungi …» dell'Anagrafica ---------- */
  await K.vai(pg,'ana'); await scheda(pg,'BETA PROVA');
  const tbA=await pg.locator('.toolbar').first().evaluate(t=>{ const b=[...t.querySelectorAll('button')]; const s=t.querySelector('.btn-save'); return { ultimo:b[b.length-1]===s, destra:Math.round(t.getBoundingClientRect().right-s.getBoundingClientRect().right) }; });
  T('S01 Anagrafica: «💾 Salva» della barra l\'ultimo a destra', tbA.ultimo && tbA.destra<=2, JSON.stringify(tbA));
  const st0=JSON.stringify((await K.statoLS(pg)).dipendenti.find(d=>d.id==='b'));
  const moduli=[['+ Aggiungi proroga','proroga'],['+ Aggiungi trasformazione','trasformazione'],['+ Aggiungi periodo','periodo del monte ore'],['+ Aggiungi massimale','massimale']];
  for (const [apri,nome] of moduli){
    await pg.getByRole('button',{name:apri}).click(); await pg.waitForTimeout(200);
    const F=pg.locator('.ana-sheet .form-agg'); const n=await F.count();
    const b=F.locator('.form-agg-top .btn-salva2'); const a=F.locator('.form-agg-fondo .btn-annulla-main');
    const p=n===1?await posizione(F,'.form-agg-top .btn-salva2','.form-agg-fondo .btn-annulla-main'):{};
    T('Q01 '+nome+': «✔ Aggiungi» in alto a destra del suo riquadro, sopra a tutte le caselle', n===1 && p.destra<=14 && p.alto<=14 && p.sopra && p.dentro, n+' '+JSON.stringify(p));
    const sb=await stile(b); T('Q02 '+nome+': «✔ Aggiungi» rosso vivo, scritta gialla, 15px, alto ≥40px; da non utilizzabile grigiolino', rosso(sb) && sb.fs==='15px' && sb.h>=40 && sb.t==='✔ Aggiungi' && grigio(await spento(b)), JSON.stringify(sb));
    const sa=await stile(a); T('Q03 '+nome+': «Annulla» in fondo, morello con scritta gialla; da non utilizzabile grigiolino', p.sotto && p.annDopo && morello(sa) && sa.t==='Annulla' && grigio(await spento(a)), JSON.stringify(sa));
    if (PNG){ await F.screenshot({path:PNG+'/dip-242-'+nome.replace(/ /g,'-')+'-1280.png'}); }
    await a.click(); await pg.waitForTimeout(200);
    T('Q04 '+nome+': «Annulla» chiude il modulo', (await F.count())===0 && (await pg.getByRole('button',{name:apri}).count())===1); }
  T('Q05 «Annulla» non ha scritto niente (scheda in archivio identica e 💾 spento)', JSON.stringify((await K.statoLS(pg)).dipendenti.find(d=>d.id==='b'))===st0 && await pg.locator('.app-header .btn-save').isDisabled());
  /* i quattro «✔ Aggiungi» registrano ancora */
  await pg.getByRole('button',{name:'+ Aggiungi proroga'}).click(); await pg.waitForTimeout(150);
  await pg.locator('input[placeholder="gg/mm/aa"]').fill('30/06/2027'); await pg.locator('.form-agg .btn-salva2').click(); await pg.waitForTimeout(250);
  await pg.getByRole('button',{name:'+ Aggiungi trasformazione'}).click(); await pg.waitForTimeout(150);
  await pg.locator('.form-agg select').filter({has:pg.locator('option[value="F2"]')}).selectOption('D3'); await pg.locator('.form-agg .btn-salva2').click(); await pg.waitForTimeout(250);
  await pg.getByRole('button',{name:'+ Aggiungi periodo'}).click(); await pg.waitForTimeout(150);
  await pg.locator('.form-agg input[placeholder="es. 20"]').fill('20'); await pg.locator('.form-agg .btn-salva2').click(); await pg.waitForTimeout(250);
  await pg.getByRole('button',{name:'+ Aggiungi massimale'}).click(); await pg.waitForTimeout(150);
  await pg.locator('.form-agg input[placeholder="es. 2026"]').fill('2027'); await pg.locator('.form-agg input[placeholder="es. 500"]').fill('300');
  await pg.locator('.form-agg .btn-salva2').click(); await pg.waitForTimeout(250);
  T('Q06 dopo i quattro «✔ Aggiungi» i moduli si chiudono', (await pg.locator('.form-agg').count())===0);
  await pg.locator('.app-header .btn-save').click(); await pg.waitForTimeout(600);
  const g=(await K.statoLS(pg)).dipendenti.find(d=>d.id==='b');
  T('Q07 col 💾: proroga 30/06/2027, trasformazione D3, periodo a 20 ore, massimale 300 dal 2027', JSON.stringify(g.proroghe||[]).includes('30/06/2027') && JSON.stringify(g.trasformazioni||[]).includes('D3')
    && (g.orariTemp||[]).some(w=>Number(w.oreSett)===20) && (g.tettiAnnui||[]).some(t=>String(t.ore)==='300' && String(t.anno)==='2027'), JSON.stringify([g.proroghe,g.trasformazioni,g.orariTemp,g.tettiAnnui]).slice(0,300));
  /* ---------- 3) Costo orario: «💾 Salva» della barra e «✔ Aggiungi questa tabella» ---------- */
  await K.vai(pg,'costo'); await pg.locator('button',{hasText:'ALFA PROVA'}).first().click(); await pg.waitForTimeout(500);
  const tbC=await pg.locator('.toolbar').first().evaluate(t=>{ const b=[...t.querySelectorAll('button')]; const s=t.querySelector('.btn-save'); return { ultimo:b[b.length-1]===s, destra:Math.round(t.getBoundingClientRect().right-s.getBoundingClientRect().right) }; });
  T('S02 Costo orario: «💾 Salva» della barra l\'ultimo a destra', tbC.ultimo && tbC.destra<=2, JSON.stringify(tbC));
  await pg.getByRole('button',{name:'⚙ AGGIORNA TABELLE CCNL'}).click(); await pg.waitForTimeout(300);
  const bC=pg.getByRole('button',{name:'✔ Aggiungi questa tabella'});
  const pC=await bC.evaluate(b=>{ const riga=b.parentElement; const sez=riga.parentElement; const S=b.getBoundingClientRect(), Z=sez.getBoundingClientRect();
    const campi=[...sez.querySelectorAll('input,textarea')].map(e=>e.getBoundingClientRect()); return { titolo:/Carica una tabella nuova/.test(riga.innerText), destra:Math.round(Z.right-S.right), sopra:campi.every(r=>S.bottom<=r.top+1) }; });
  T('C01 «✔ Aggiungi questa tabella» in alto a destra (riga del titolo «Carica una tabella nuova», sopra a tutte le caselle), rosso vivo', pC.titolo && pC.destra<=4 && pC.sopra && rosso(await stile(bC)), JSON.stringify(pC));
  if (PNG){ await bC.evaluate(b=>b.parentElement.parentElement.scrollIntoView()); await bC.evaluate(b=>b.parentElement.parentElement.style.outline=''); await pg.locator('div',{has:bC}).last().screenshot({path:PNG+'/dip-242-ccnl-1280.png'}).catch(()=>{}); }
  await pg.locator('input[placeholder="01/10/2026"]').fill('01/07/2026'); await pg.locator('input[placeholder="es. Ott26"]').fill('Lug26prova');
  const lv=['A1','A2','B1','C1','C2','C3','D1','D2','D3','E1','E2','F1','F2']; await pg.locator('textarea').first().fill(lv.map((l,i)=>l+' '+(1500+i*50)+',00').join('\n')); await pg.waitForTimeout(200);
  await bC.click(); await pg.waitForTimeout(500);
  T('C02 la tabella CCNL si aggiunge ancora', /Lug26prova/.test(await pg.locator('.content').innerText()));
  T('E01 0 errori di pagina', E.length===0, E.join(' | '));
  await ctx.close();
  /* ---------- 4) telefono ---------- */
  { const r=await K.apri(br,{w:390,h:900}); await K.vai(r.pg,'ana'); await scheda(r.pg,'BETA PROVA');
    for (const [apri,nome] of moduli){ await r.pg.getByRole('button',{name:apri}).click(); await r.pg.waitForTimeout(200);
      const F=r.pg.locator('.ana-sheet .form-agg'); const p=await posizione(F,'.form-agg-top .btn-salva2','.form-agg-fondo .btn-annulla-main'); const m=await K.misura(r.pg);
      T('M01 390px '+nome+': «✔ Aggiungi» in alto a destra dentro lo schermo, «Annulla» in fondo, niente scorrimento laterale', p.destra<=14 && p.alto<=14 && p.sopra && p.sotto && p.W<=390 && !m.lato, JSON.stringify(p)+' SW '+m.SW);
      if (PNG && nome==='trasformazione') await F.screenshot({path:PNG+'/dip-242-trasformazione-390.png'});
      await F.locator('.btn-annulla-main').click(); await r.pg.waitForTimeout(150); }
    await K.vai(r.pg,'Ott'); await apriPerm(r.pg,9);
    const q=await r.pg.locator('.modal').first().evaluate(m=>{ const S=m.querySelector('.modal-top .btn-salva2').getBoundingClientRect(); const A=m.querySelector('.btn-annulla-main').getBoundingClientRect(); const B=m.getBoundingClientRect(); return {sR:Math.round(S.right),aR:Math.round(A.right),alto:Math.round(S.top-B.top),annDopo:A.top>S.bottom}; });
    const m2=await K.misura(r.pg);
    T('M02 390px permesso: «Salva» in alto dentro lo schermo, «Annulla» in fondo, niente scorrimento laterale', q.sR<=390 && q.aR<=390 && q.alto<=60 && q.annDopo && !m2.lato, JSON.stringify(q));
    if (PNG) await r.pg.locator('.modal').first().screenshot({path:PNG+'/dip-242-permesso-390.png'});
    T('M03 390px: zero errori di pagina', r.E.length===0, r.E.join('|')); await r.ctx.close(); }
  await br.close(); R.fine();
})().catch(e=>{ console.error(e); process.exit(1); });
