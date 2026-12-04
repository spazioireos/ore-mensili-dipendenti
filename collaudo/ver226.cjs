/* Collaudo ver226 (dati INVENTATI): FASE 2 di Anagrafiche — Dipendenti legge le anagrafiche dall'archivio Anagrafiche
   (Christian, 04/12/2026: «M1 ok»). Banco comune con finta Firebase (porta 8340) + la ver225 congelata in comune/.banco/dip225.
   Uso: node collaudo/ver226.cjs [porta-comune]                                                                          */
const K=require('./a00-comune.cjs'); const R=K.contatore('ver226'); const T=R.T;
const PC=process.argv[2]||'8340'; const URL='http://127.0.0.1:'+PC+'/';
const FO='spazio-ireos-foglio-ore', ADMIN='spazioireos@gmail.com', PWD='prova123';
const dip=(id,nome,ana)=>({id,nome,livello:'D1',oreSett:19,tipoContratto:'indeterminato',proroghe:[],trasformazioni:[],orariTemp:[],colore:'#00B0F0',dataAssunzione:'01/01/2024',ana});
const ST={ version:4, anni:[2026], locked:{}, costoComune:{}, dipendenti:[
  dip('a','ALFA PROVA',{cognome:'ALFA',nome:'PROVA',email:'vecchia@esempio.it',cf:'',indRes:'VIA VECCHIA 1',note:'nota di prova'}),
  dip('b','BETA PROVA',{cognome:'BETA',nome:'PROVA',email:'beta@esempio.it'})], dati:{} };
const SCHEDA={ id:'AFFF1', codice:'ALF1', dip:true, col:false, archiviata:false, ver:2, legami:{dip:'a'}, diff:[],
  cognome:'ALFA', nome:'PROVA', luogoNascita:'PROVOPOLI', dataNascita:'01/02/1990', sesso:'F', cf:'LFAPRV90B41Z999X', email:'alfa.nuova@esempio.it',
  indRes:'VIA NUOVA 2', capRes:'20100', luogoRes:'PROVOPOLI', indDom:'', capDom:'', luogoDom:'' };
const docsBase=()=>({ ['users/ADMIN0001']:{role:'admin',name:'AMMINISTRAZIONE'}, 'report-ore-mensile/ADMIN0001':JSON.parse(JSON.stringify(ST)) });
const seme=(id,extra)=>({ id, [FO]:{ reset:true, users:[{email:ADMIN,password:PWD,uid:'ADMIN0001'}], docs:Object.assign(docsBase(),extra||{}), session:{email:ADMIN,app:'[DEFAULT]'} } });
async function apri(br,cart,id,extra,cfg,w){
  const ctx=await br.newContext({viewport:{width:w||1500,height:1000}});
  await ctx.addInitScript(s=>{ window.__FAKEFB_SEED__=s; },seme(id,extra));
  if(cfg) await ctx.addInitScript(c=>{ window.__fakefb=Object.assign(window.__fakefb||{},c); },cfg);
  const pg=await ctx.newPage(); const E=[], D=[]; pg.on('pageerror',e=>E.push(e.message.slice(0,160))); pg.on('dialog',d=>{ D.push(d.message()); d.accept(); });
  await pg.goto(URL+cart+'/'); await pg.waitForSelector('.app-header',{timeout:40000}).catch(()=>{});
  await pg.waitForTimeout(800); await pg.locator('.tabs .tab').nth(13).click(); await pg.waitForTimeout(1500);
  return {ctx,pg,E,D}; }
const scheda=async(pg,nome)=>{ await pg.locator('.ana-wrap button').filter({hasText:nome}).first().click(); await pg.waitForTimeout(500); };
const campo=(pg,lbl)=>pg.locator('.ana-sheet .field').filter({has:pg.locator('label',{hasText:new RegExp('^'+lbl.replace(/[()\/]/g,'\\$&')+'$')})}).first().locator('input,select').first();
const docDip=pg=>pg.evaluate(p=>__fakefb.dump(p)['report-ore-mensile/ADMIN0001'],FO);
const scrAnag=pg=>pg.evaluate(()=>__fakefb.log.filter(o=>/set|update|delete|batch/i.test(o.op)&&/anagrafiche/.test(JSON.stringify(o))).length);
(async()=>{
  const br=await K.chromium.launch();
  const conA={'anagrafiche/AFFF1':SCHEDA, 'anagrafiche/AXXX2':{id:'AXXX2',cognome:'GAMMA',nome:'ALTRA',legami:{col:'GAMMA ALTRA'},col:true}};
  { const V=await apri(br,'dip225','r226-v',conA); await scheda(V.pg,'ALFA PROVA');
    T('X00 ver225: email di ALFA scrivibile, valore vecchio, nessun riquadro', (await campo(V.pg,'Email').inputValue())==='vecchia@esempio.it' && !(await campo(V.pg,'Email').isDisabled()) && (await V.pg.locator('.ana-cen-box').count())===0); await V.ctx.close(); }
  const A=await apri(br,'dip','r226',conA); const pg=A.pg;
  { const V=(require('fs').readFileSync(__dirname+'/../index.html','utf8').match(/const APP_VER = "(ver\d+)"/)||[])[1]; T('X01 targhetta '+V, new RegExp(V).test(await pg.locator('.app-rev').innerText().catch(()=>''))); }
  await scheda(pg,'ALFA PROVA');
  const box=(await pg.locator('.ana-cen-box').innerText().catch(()=>'')).replace(/\s+/g,' ');
  T('X02 ALFA collegata: riquadro «arrivano da Anagrafiche … si cambiano solo lì» con data e ora', /arrivano da Anagrafiche — letti il \d\d\/\d\d\/\d{4} alle \d\d\.\d\d: si cambiano solo lì/.test(box), box);
  const em=campo(pg,'Email'), cf=campo(pg,'Codice fiscale');
  T('X03 i campi anagrafici sono grigi e mostrano i valori di Anagrafiche (email, CF, residenza, sesso)', (await em.isDisabled()) && (await em.inputValue())==='alfa.nuova@esempio.it' && (await cf.inputValue())==='LFAPRV90B41Z999X' && (await campo(pg,'Indirizzo residenza').inputValue())==='VIA NUOVA 2' && /F \(femmina\)/.test(await campo(pg,'Sesso').inputValue()), [await em.inputValue(), await cf.inputValue()].join(' · '));
  T('X04 i campi NON anagrafici restano scrivibili (Note)', !(await pg.locator('.ana-sheet .field').filter({has:pg.locator('label',{hasText:/^Note$/})}).first().locator('input,textarea').first().isDisabled()));
  T('X05 la copia non accende il 💾', await pg.locator('button.btn-save').first().isDisabled());
  T('X06 il nome della scheda resta «ALFA PROVA»', /ALFA PROVA/.test(await pg.locator('.ana-wrap button').filter({hasText:'ALFA'}).first().innerText()));
  /* un salvataggio porta la copia nel documento, con anaId */
  const nota=pg.locator('.ana-sheet .field').filter({has:pg.locator('label',{hasText:/^Note$/})}).first().locator('input,textarea').first();
  await nota.click(); await nota.press('End'); await pg.keyboard.type(' bis'); await nota.press('Tab'); await pg.waitForTimeout(300);
  await pg.locator('button.btn-save').first().click(); await pg.waitForTimeout(2000);
  const d1=await docDip(pg); const a1=(d1.dipendenti||[]).find(x=>x.id==='a')||{}; const b1=(d1.dipendenti||[]).find(x=>x.id==='b')||{};
  T('X07 dopo il 💾 nel documento di Dipendenti: copia di Anagrafiche e anaId', a1.anaId==='AFFF1' && a1.ana.email==='alfa.nuova@esempio.it' && a1.ana.cf==='LFAPRV90B41Z999X' && a1.ana.note==='nota di prova bis', JSON.stringify(a1.ana).slice(0,200));
  T('X08 BETA non collegata: invariata, senza anaId', !b1.anaId && b1.ana.email==='beta@esempio.it');
  T('X09 nessuna scrittura nell\'archivio Anagrafiche', (await scrAnag(pg))===0);
  /* le lettere usano i dati di Anagrafiche */
  const cvals=await pg.evaluate(()=>{ const st=__fakefb.get('spazio-ireos-foglio-ore','report-ore-mensile/ADMIN0001'); const dp=st.dipendenti.find(x=>x.id==='a'); const v=contractValues(dp); return v.CODICE_FISCALE+' · '+v.INDIRIZZO_EMAIL+' · '+v.INDIRIZZO_RESIDENZA; });
  T('X10 segnaposti del contratto con i dati di Anagrafiche', cvals==='LFAPRV90B41Z999X · alfa.nuova@esempio.it · VIA NUOVA 2', cvals);
  /* BETA */
  await scheda(pg,'BETA PROVA');
  const boxB=(await pg.locator('.ana-cen-box').innerText().catch(()=>'')).replace(/\s+/g,' ');
  T('X11 BETA: «non è ancora in Anagrafiche … si scrivono qui come prima», email scrivibile', /non è ancora in Anagrafiche/.test(boxB) && !(await campo(pg,'Email').isDisabled()), boxB.slice(0,120));
  /* telefono */
  await pg.setViewportSize({width:390,height:844}); await pg.waitForTimeout(400); await scheda(pg,'ALFA PROVA');
  const m=await K.misura(pg); T('X12 a 390px niente scorrimento laterale', !m.lato, m.SW+' su '+m.W);
  T('X13 nessun errore di pagina', A.E.length===0, A.E.join(' | '));
  await A.ctx.close();
  /* nome diverso in Anagrafiche → avviso; nessun cambio del nome */
  { const B=await apri(br,'dip','r226-n',{'anagrafiche/AFFF1':Object.assign({},SCHEDA,{cognome:'ALFA',nome:'PROVA MARIA'})}); await scheda(B.pg,'ALFA PROVA');
    const bx=(await B.pg.locator('.ana-cen-box').innerText().catch(()=>'')).replace(/\s+/g,' ');
    T('X14 nome diverso: «In Anagrafiche il nome è «ALFA PROVA MARIA», qui la scheda si chiama «ALFA PROVA»», nome invariato', /In Anagrafiche il nome è «ALFA PROVA MARIA», qui la scheda si chiama «ALFA PROVA»/.test(bx), bx.slice(-120)); await B.ctx.close(); }
  /* Anagrafiche non leggibile: chi era collegato (anaId salvato) resta grigio con la copia; avviso */
  { const st2=JSON.parse(JSON.stringify(ST)); st2.dipendenti[0].anaId='AFFF1'; st2.dipendenti[0].ana=Object.assign({},st2.dipendenti[0].ana,{email:'copia@esempio.it'});
    const B=await apri(br,'dip','r226-off',{'report-ore-mensile/ADMIN0001':st2,'anagrafiche/AFFF1':SCHEDA},{deny:[{project:FO,coll:'anagrafiche',op:'read'}]});
    await scheda(B.pg,'ALFA PROVA'); const bx=(await B.pg.locator('.ana-cen-box').innerText().catch(()=>'')).replace(/\s+/g,' ');
    T('X15 Anagrafiche non leggibile: copia salvata, grigia, «Adesso Anagrafiche non risponde»', /non risponde/.test(bx) && (await campo(B.pg,'Email').isDisabled()) && (await campo(B.pg,'Email').inputValue())==='copia@esempio.it', bx.slice(0,160));
    await scheda(B.pg,'BETA PROVA'); const bb=(await B.pg.locator('.ana-cen-box').innerText().catch(()=>''));
    T('X16 … e per chi non è collegato: «Non riesco a leggere Anagrafiche», campi scrivibili', /Non riesco a leggere Anagrafiche/.test(bb) && !(await campo(B.pg,'Email').isDisabled()), bb.slice(0,100)); await B.ctx.close(); }
  /* legame tolto in Anagrafiche: torna scrivibile */
  { const st2=JSON.parse(JSON.stringify(ST)); st2.dipendenti[0].anaId='AFFF1';
    const B=await apri(br,'dip','r226-tolto',{'report-ore-mensile/ADMIN0001':st2,'anagrafiche/AFFF1':Object.assign({},SCHEDA,{legami:{}})}); await scheda(B.pg,'ALFA PROVA');
    T('X17 legame tolto in Anagrafiche: anaId sparisce, campi di nuovo scrivibili', !(await campo(B.pg,'Email').isDisabled()), await campo(B.pg,'Email').inputValue()); await B.ctx.close(); }
  await br.close(); R.fine();
})().catch(e=>{ console.error(e); process.exit(2); });
