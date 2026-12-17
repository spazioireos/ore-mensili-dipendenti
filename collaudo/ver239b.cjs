/* Collaudo ver239, seconda parte (16/12/2026, dati INVENTATI). Christian: «adegua anche i vari box o pagine delle app» → «Tutti i Salva»,
   «Stesse etichette ovunque». I pulsanti che salvano dentro finestre e riquadri hanno l'aspetto del 💾 principale (rosso vivo, scritta gialla);
   le etichette del contratto nel Costo orario, nella Query «In forza» e nei loro Excel sono quelle comuni. Confronto con la ver238.
   Uso: node collaudo/ver239b.cjs [cartella-png] */
const K=require('./a00-comune.cjs'); const R=K.contatore('ver239b'); const T=R.T; const fs=require('fs');
const XLSX=require(__dirname+'/.strumenti/node_modules/xlsx');
const PNG=process.argv[2]||'';
const ROSSO='rgb(225, 6, 0)', GIALLO='rgb(255, 230, 0)', BORDO='rgb(127, 0, 0)';
const stile=loc=>loc.evaluate(b=>{ const c=getComputedStyle(b); return {bg:c.backgroundColor,col:c.color,bd:c.borderTopColor,bw:c.borderTopWidth,fw:c.fontWeight,fs:c.fontSize,h:Math.round(b.getBoundingClientRect().height),t:b.innerText.trim(),dis:b.disabled}; });
const rosso=s=>s.bg===ROSSO && s.col===GIALLO && s.bd===BORDO && s.bw==='2px' && +s.fw>=900;
/* lo stato disabilitato: si spegne il pulsante per un attimo e si rilegge il colore */
const spento=loc=>loc.evaluate(b=>{ const d=b.disabled; b.disabled=true; const c=getComputedStyle(b); const r={bg:c.backgroundColor,col:c.color,bd:c.borderTopColor}; b.disabled=d; return r; });
const grigio=s=>s.bg==='rgb(229, 231, 235)' && s.col==='rgb(156, 163, 175)' && s.bd==='rgb(203, 213, 225)';
const intest=f=>{ const wb=XLSX.readFile(f); const o=[]; wb.SheetNames.forEach(sn=>XLSX.utils.sheet_to_json(wb.Sheets[sn],{header:1}).forEach(r=>r.forEach(v=>{ if(typeof v==='string') o.push(v); }))); return o; };
const scheda=async(pg,nome)=>{ await pg.locator('.ana-wrap button',{hasText:nome}).first().click(); await pg.waitForTimeout(400); };
(async()=>{ const br=await K.chromium.launch({args:['--no-sandbox']});
  /* ---------- confronto con la ver238: i pulsanti erano blu ---------- */
  { const {ctx,pg}=await K.apri(br,{ver:'ver238',w:1280}); await K.vai(pg,'Ott');
    await K.carta(pg,'ALFA PROVA').locator('table.cal tr').nth(2).locator('td').nth(8).locator('.perm-flag').click(); await pg.waitForTimeout(300);
    const s=await stile(pg.locator('.modal .modal-actions button').last());
    T('Y00 ver238 (confronto): «Salva» del permesso orario non rosso/giallo', !rosso(s), JSON.stringify(s)); await ctx.close(); }
  const {ctx,pg,E}=await K.apri(br,{w:1280,h:900});
  T('N00 targhetta '+K.APPV, new RegExp(K.APPV).test(await pg.locator('.app-rev').innerText()));
  /* ---------- 1) «Salva» del permesso orario ---------- */
  await K.vai(pg,'Ott'); const A=K.carta(pg,'ALFA PROVA');
  await A.locator('table.cal tr').nth(2).locator('td').nth(8).locator('.perm-flag').click(); await pg.waitForTimeout(300);
  const bP=pg.locator('.modal').locator('button',{hasText:/^Salva$/}).first(); const sP=await stile(bP);   /* ver242: «Salva» nella riga del titolo, si cerca per testo */
  T('P01 permesso orario: «Salva» rosso vivo #e10600, scritta gialla #ffe600, bordo 2px #7f0000, 900, 15px, alto ≥40px, testo «Salva»', rosso(sP) && sP.fs==='15px' && sP.h>=40 && sP.t==='Salva', JSON.stringify(sP));
  T('P02 permesso orario: da non utilizzabile sarebbe grigiolino #e5e7eb / #9ca3af / #cbd5e1', grigio(await spento(bP)));
  const sAnn=await stile(pg.locator('.modal .modal-actions button').filter({hasText:'Annulla'}).first());
  T('P03 «Annulla» non toccato (non rosso)', sAnn.bg!==ROSSO, JSON.stringify(sAnn));
  if (PNG){ fs.mkdirSync(PNG,{recursive:true}); await pg.locator('.modal').first().screenshot({path:PNG+'/dip239-permesso-1280.png'}); }
  await pg.locator('.modal .field input').first().fill('1,5'); await pg.locator('.modal select').selectOption('EXF'); await bP.click(); await pg.waitForTimeout(300);
  T('P04 il permesso si registra ancora (targhetta sotto la cella)', (await A.locator('.perm-lbl').allInnerTexts()).some(t=>/EXF/.test(t)));
  await pg.locator('.app-header .btn-save').click(); await pg.waitForTimeout(600);
  const st1=await K.statoLS(pg); const pr=Object.values(((st1.dati['2026-10']||{}).a||{}).permessi||{});
  T('P05 col 💾 il permesso è in archivio (1,5 h EXF)', pr.some(p=>Math.abs(Number(p.ore)-1.5)<1e-9 && p.tipo==='EXF'), JSON.stringify(pr));
  /* ---------- 2) «✔ Aggiungi» nei riquadri del contratto ---------- */
  await K.vai(pg,'ana'); await scheda(pg,'BETA PROVA');
  for (const [apri,nome] of [['+ Aggiungi proroga','proroga'],['+ Aggiungi trasformazione','trasformazione'],['+ Aggiungi periodo','periodo del monte ore'],['+ Aggiungi massimale','massimale']]){
    await pg.getByRole('button',{name:apri}).click(); await pg.waitForTimeout(200);
    const b=pg.getByRole('button',{name:'✔ Aggiungi',exact:true}).first(); const s=await stile(b);
    T('Q01 '+nome+': «✔ Aggiungi» rosso vivo e scritta gialla, 15px, alto ≥40px', rosso(s) && s.fs==='15px' && s.h>=40, JSON.stringify(s));
    T('Q02 '+nome+': da non utilizzabile grigiolino', grigio(await spento(b)));
    if (nome==='trasformazione'){ const t=await pg.locator('.ana-sheet').innerText();
      T('L01 trasformazione: «Nuovo livello di inquadramento», «Nuovo monte ore settimanali»', /Nuovo livello di inquadramento/.test(t) && /Nuovo monte ore settimanali/.test(t) && !/Nuovo monte ore\/sett/.test(t));
      if (PNG){ const box=pg.locator('.ana-sheet > div').filter({hasText:'Nuovo livello di inquadramento'}).last(); await box.screenshot({path:PNG+'/dip239-trasformazione-1280.png'}); } }
    await pg.getByRole('button',{name:'Annulla'}).first().click(); await pg.waitForTimeout(150); }
  /* proroga e trasformazione si registrano ancora */
  await pg.getByRole('button',{name:'+ Aggiungi proroga'}).click(); await pg.waitForTimeout(150);
  await pg.locator('input[placeholder="gg/mm/aa"]').fill('30/06/2027'); await pg.getByRole('button',{name:'✔ Aggiungi',exact:true}).first().click(); await pg.waitForTimeout(300);
  await pg.getByRole('button',{name:'+ Aggiungi trasformazione'}).click(); await pg.waitForTimeout(150);
  await pg.locator('.ana-sheet select').filter({has:pg.locator('option[value="F2"]')}).last().selectOption('D3');
  await pg.getByRole('button',{name:'✔ Aggiungi',exact:true}).first().click(); await pg.waitForTimeout(300);
  await pg.locator('.app-header .btn-save').click(); await pg.waitForTimeout(600);
  const gC=(await K.statoLS(pg)).dipendenti.find(d=>d.id==='b');
  T('Q03 col 💾: proroga al 30/06/2027 e trasformazione a D3 registrate', JSON.stringify(gC.proroghe||[]).includes('30/06/2027') && JSON.stringify(gC.trasformazioni||[]).includes('D3'), JSON.stringify([gC.proroghe,gC.trasformazioni]).slice(0,200));
  /* ---------- 3) Costo orario: etichette e «✔ Aggiungi questa tabella» ---------- */
  await K.vai(pg,'costo'); await pg.locator('button',{hasText:'ALFA PROVA'}).first().click(); await pg.waitForTimeout(500);
  const tc=await pg.locator('.content').innerText();
  T('L02 Costo orario: «Data avvio / assunzione», «Monte ore settimanali», «Livello di inquadramento»; via «Assunto il»', /Data avvio \/ assunzione/.test(tc) && /Monte ore settimanali/.test(tc) && /Livello di inquadramento/.test(tc) && !/Assunto il/.test(tc));
  if (PNG){ await pg.evaluate(()=>window.scrollTo(0,0)); await pg.screenshot({path:PNG+'/dip239-costo-1280.png'}); }
  await pg.getByRole('button',{name:'⚙ AGGIORNA TABELLE CCNL'}).click(); await pg.waitForTimeout(300);
  const bC=pg.getByRole('button',{name:'✔ Aggiungi questa tabella'}); const sC=await stile(bC);
  T('Q04 «✔ Aggiungi questa tabella»: rosso vivo e scritta gialla, 15px, alto ≥40px', rosso(sC) && sC.fs==='15px' && sC.h>=40, JSON.stringify(sC));
  await pg.locator('input[placeholder="01/10/2026"]').fill('01/07/2026'); await pg.locator('input[placeholder="es. Ott26"]').fill('Lug26prova');
  const lv=['A1','A2','B1','C1','C2','C3','D1','D2','D3','E1','E2','F1','F2']; await pg.locator('textarea').first().fill(lv.map((l,i)=>l+' '+(1500+i*50)+',00').join('\n')); await pg.waitForTimeout(200);
  await bC.click(); await pg.waitForTimeout(500);
  T('Q05 la tabella CCNL si aggiunge ancora', /Lug26prova/.test(await pg.locator('.content').innerText()));
  /* restano come prima: pulsanti che non salvano */
  const sEsp=await stile(pg.getByRole('button',{name:'📊 Esporta Excel'}).first());
  T('Q06 «📊 Esporta Excel» non toccato (non rosso)', sEsp.bg!==ROSSO, sEsp.bg);
  const dCo=await K.scarica(pg,()=>pg.getByRole('button',{name:'📊 Esporta Excel'}).first().click(),30000); const hCo=dCo?intest(dCo.f):[];
  T('X01 Excel del Costo orario: «MONTE ORE SETTIMANALI», «LIVELLO DI INQUADRAMENTO»', hCo.includes('MONTE ORE SETTIMANALI') && hCo.includes('LIVELLO DI INQUADRAMENTO') && !hCo.includes('ORE SETT.'));
  /* ---------- 4) Query «In forza alla data» ---------- */
  await K.vai(pg,'query'); await pg.getByRole('button',{name:'📅 In forza alla data'}).click(); await pg.waitForTimeout(400);
  const i=pg.locator('.content input[placeholder="gg/mm/aaaa"]'); if(await i.count()){ await i.first().fill('15/10/2026'); await pg.waitForTimeout(300); }
  const tq=await pg.locator('.content').innerText();
  T('L03 Query «In forza»: colonne «Livello di inquadramento», «Data avvio / assunzione»', /Livello di inquadramento/.test(tq) && /Data avvio \/ assunzione/.test(tq), tq.slice(0,200));
  const dQ=await K.scarica(pg,()=>pg.getByRole('button',{name:'⬇️ Esporta Excel'}).first().click(),30000); const hQ=dQ?intest(dQ.f):[];
  T('X02 Excel «In forza»: «LIVELLO DI INQUADRAMENTO», «DATA AVVIO / ASSUNZIONE»', hQ.includes('LIVELLO DI INQUADRAMENTO') && hQ.includes('DATA AVVIO / ASSUNZIONE'));
  T('E01 0 errori di pagina', E.length===0, E.join(' | '));
  await ctx.close();
  /* ---------- 5) telefono ---------- */
  { const r=await K.apri(br,{w:390,h:900}); await K.vai(r.pg,'ana'); await scheda(r.pg,'BETA PROVA');
    await r.pg.getByRole('button',{name:'+ Aggiungi trasformazione'}).click(); await r.pg.waitForTimeout(200);
    const m=await K.misura(r.pg); const rr=await r.pg.getByRole('button',{name:'✔ Aggiungi',exact:true}).first().evaluate(e=>e.getBoundingClientRect().right);
    T('M01 390px: niente scorrimento laterale, «✔ Aggiungi» dentro lo schermo', !m.lato && rr<=390, m.SW+' / '+Math.round(rr));
    await K.vai(r.pg,'Ott'); await K.carta(r.pg,'ALFA PROVA').locator('table.cal tr').nth(2).locator('td').nth(8).locator('.perm-flag').click(); await r.pg.waitForTimeout(300);
    const rb=await r.pg.locator('.modal .modal-actions button').last().evaluate(e=>e.getBoundingClientRect().right);
    T('M02 390px: «Salva» del permesso dentro lo schermo', rb<=390, Math.round(rb));
    T('M03 390px: zero errori di pagina', r.E.length===0, r.E.join('|')); await r.ctx.close(); }
  await br.close(); R.fine();
})().catch(e=>{ console.error(e); process.exit(1); });
