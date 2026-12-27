/* Collaudo ver254 (dati INVENTATI): registro delle modifiche (Fase 2, passo 2b) con la libreria comune v2.
   Banco comune con finta Firebase (porta 8340) + la ver253 congelata in comune/.banco/dip253.
   Uso: node collaudo/ver254.cjs [porta-comune]                                                                      */
const K=require('./a00-comune.cjs'); const R=K.contatore('ver254'); const T=R.T;
const fs=require('fs'), os=require('os'), path=require('path');
const PC=process.argv[2]||'8340'; const URL='http://127.0.0.1:'+PC+'/';
const FO='spazio-ireos-foglio-ore', ADMIN='spazioireos@gmail.com', PWD='prova123';
const dip=(id,nome)=>({id,nome,livello:'D1',oreSett:18,tipoContratto:'indeterminato',proroghe:[],trasformazioni:[],orariTemp:[],colore:'#00B0F0',dataAssunzione:'01/01/2024',sigla:nome.slice(0,3)+'1',ana:{cognome:nome.split(' ')[0],nome:nome.split(' ')[1]}});
const ST={ version:4, anni:[2026], locked:{}, costoComune:{}, dipendenti:[dip('a','ALFA PROVA'),dip('b','BETA PROVA')], dati:{ '2026-12':{ a:{ giorni:{'1':3} } } } };
const sch=(id,c,n,dipId,dip)=>({ id, codice:c, dip:dip!==false, col:false, archiviata:false, ver:1, legami:{dip:dipId}, diff:[], cognome:n.split(' ')[0], nome:n.split(' ')[1],
  luogoNascita:'MILANO', dataNascita:'01/01/1990', sesso:'F', cf:'', email:'', indRes:'', capRes:'', luogoRes:'', indDom:'', capDom:'', luogoDom:'' });
let ANA={};
const seme=id=>({ id, [FO]:{ reset:true, users:[{email:ADMIN,password:PWD,uid:'ADMIN0001'}],
  docs:Object.assign({ 'users/ADMIN0001':{role:'admin',name:'AMMINISTRAZIONE'}, 'report-ore-mensile/ADMIN0001':JSON.parse(JSON.stringify(ST)) }, ANA), session:{email:ADMIN,app:'[DEFAULT]'} } });
async function apri(br,cart,id,o){
  o=o||{}; const ctx=await br.newContext({viewport:o.vp||{width:1500,height:1000}});
  await ctx.addInitScript(s=>{ window.__FAKEFB_SEED__=s; },seme(id));
  if(o.senzaLib) await ctx.route('**/lib/gestionale-v*.js',r=>r.abort());  /* 27/12/2026: dalla ver255 la libreria è la v3 */
  const pg=await ctx.newPage(); const E=[]; pg.on('pageerror',e=>E.push(e.message.slice(0,160))); pg.on('dialog',d=>d.accept());
  await pg.goto(URL+cart+'/'); await pg.waitForSelector('.app-header',{timeout:40000}).catch(()=>{}); await pg.waitForTimeout(1200);
  return {ctx,pg,E}; }
const reg=async pg=>{ const d=await pg.evaluate(p=>__fakefb.dump(p),FO); return Object.keys(d).filter(k=>k.indexOf('registro/')===0).map(k=>d[k]).sort((a,b)=>((a.quando&&a.quando.__ts)||0)-((b.quando&&b.quando.__ts)||0)); };
const docu=pg=>pg.evaluate(p=>__fakefb.dump(p)['report-ore-mensile/ADMIN0001'],FO);
const attesa=pg=>pg.evaluate(()=>{ try{ return JSON.parse(localStorage.getItem('spazioireos_registro_attesa')||'[]').length; }catch(e){ return -1; } });
const salva=async pg=>{ await pg.locator('button.btn-save').first().click(); await pg.waitForTimeout(1500); };
const cella=async(pg,val)=>{ const c=pg.locator('.emp-card').first().locator('input.cell-in:not([disabled])').first(); await c.click(); await c.fill(val); await c.press('Tab'); await pg.waitForTimeout(300); };
const ana=async pg=>{ await pg.locator('.tabs .tab').nth(13).click(); await pg.waitForTimeout(900); };
const scheda=async(pg,nome)=>{ await pg.locator('.ana-wrap button').filter({hasText:nome}).first().click(); await pg.waitForTimeout(700); };
const campo=(pg,lbl)=>pg.locator('.ana-sheet .field').filter({has:pg.locator('label',{hasText:new RegExp('^'+lbl+'$')})}).first().locator('input').first();
const pulito=d=>{ const o=JSON.parse(JSON.stringify(d)); delete o.updatedAt; delete o.cedOreAgg; return o; };
(async()=>{
  const br=await K.chromium.launch();
  const V=await apri(br,'dip253','r254-v'), A=await apri(br,'dip','r254'); const pg=A.pg;
  { const VER=(fs.readFileSync(__dirname+'/../index.html','utf8').match(/const APP_VER = "(ver\d+)"/)||[])[1]; T('W01 targhetta '+VER, new RegExp(VER).test(await pg.locator('.app-rev').innerText().catch(()=>''))); }
  T('W02 all\'apertura niente nel registro, 💾 spento', (await reg(pg)).length===0 && await pg.locator('button.btn-save').first().isDisabled());
  // 1) Tabellone: una cella
  await cella(V.pg,'4'); await salva(V.pg); await cella(pg,'4'); await salva(pg);
  let r=await reg(pg), x=r[0]||{};
  T('W03 ver253: nessuna riga nel registro', (await reg(V.pg)).length===0);
  T('W04 una riga «modifica Tabellone» per ALFA PROVA, col mese, con il giorno prima → dopo', r.length===1 && x.app==='Dipendenti' && x.azione==='modifica Tabellone' && x.oggetto.nome==='ALFA PROVA' && x.oggetto.codice==='ALF1' && /^[A-Z][a-z]+ 2026$/.test(x.oggetto.mese) && (x.campi||[]).some(c=>/^Giorno \d+$/.test(c.c) && c.d==='4'), JSON.stringify(x).slice(0,300));
  T('W05 la riga ha l\'ora del server, il codice e la mail di chi ha salvato, la revisione', x.quando && x.uid==='ADMIN0001' && x.chi===ADMIN && x.rev===(fs.readFileSync(__dirname+'/../index.html','utf8').match(/const APP_VER = "(ver\d+)"/)||[])[1]);  /* revisione letta dal file (27/12/2026) */
  T('W06 il documento salvato è identico alla ver253 (stessa modifica)', JSON.stringify(pulito(await docu(pg)))===JSON.stringify(pulito(await docu(V.pg))));
  // 2) Anagrafica: un campo di BETA
  await ana(pg); await scheda(pg,'BETA PROVA'); await campo(pg,'Comune e indirizzo').fill('VIA PROVA 1, MILANO'); await campo(pg,'Comune e indirizzo').press('Tab'); await salva(pg);
  r=await reg(pg); x=r[r.length-1]||{};
  T('W07 seconda riga «modifica dipendente» per BETA con «Comune e indirizzo» vuoto → scritto; la cella di prima non si ripete', r.length===2 && x.azione==='modifica dipendente' && x.oggetto.nome==='BETA PROVA' && (x.campi||[]).length===1 && x.campi[0].c==='Comune e indirizzo' && x.campi[0].p==='' && x.campi[0].d==='VIA PROVA 1, MILANO', JSON.stringify(x).slice(0,300));
  // 3) nuovo dipendente
  await pg.locator('.tabs .tab').nth(0).click(); await pg.waitForTimeout(600); await pg.locator('button').filter({hasText:/^\s*(➕|\+)\s*Dipendente\s*$/}).first().click(); await pg.waitForTimeout(900); await salva(pg);
  r=await reg(pg); x=r[r.length-1]||{};
  T('W08 «+ Dipendente» e 💾: riga «nuovo dipendente» con solo i campi scritti', x.azione==='nuovo dipendente' && (x.campi||[]).length>0 && x.campi.every(c=>c.d!=='' && c.d!=='no'), JSON.stringify(x).slice(0,240));
  // 4) registro negato: salva lo stesso, riga in attesa, avviso; poi ripartono
  await pg.evaluate(()=>{ __fakefb.deny=[{coll:'registro',op:'write'}]; });
  await pg.locator('.tabs .tab').nth(11).click(); await pg.waitForTimeout(800); await cella(pg,'5'); await salva(pg); await pg.waitForTimeout(800);
  const toast=(await pg.locator('body').innerText()).replace(/\s+/g,' ');
  const n0=(await reg(pg)).length;
  T('W09 registro rifiutato: il documento è salvato lo stesso, riga in attesa nel browser, avviso arancio', JSON.stringify(await docu(pg)).indexOf('"5"')>=0 && await attesa(pg)===1 && /Registro delle modifiche non scritto: 1 riga resta in attesa/.test(toast), (await attesa(pg))+' · '+(toast.match(/Registro.{0,60}/)||[''])[0]);
  await pg.evaluate(()=>{ __fakefb.deny=null; });
  await cella(pg,'6'); await salva(pg); await pg.waitForTimeout(600);
  r=await reg(pg);
  T('W10 linea di nuovo buona: al 💾 dopo la riga in attesa parte con «scritta in ritardo», più quella nuova', r.length===n0+2 && r.some(y=>/scritta in ritardo/.test(y.nota||'')) && await attesa(pg)===0, r.length+' · '+n0);
  // 5) import da file: una riga sola
  const f=path.join(os.tmpdir(),'Backup prova r254.json'); const imp=JSON.parse(JSON.stringify(ST)); imp.dipendenti.push(dip('c','GAMMA PROVA')); fs.writeFileSync(f,JSON.stringify(imp));
  const prima=(await reg(pg)).length;
  await pg.locator('input[type=file]').first().setInputFiles(f); await pg.waitForTimeout(1500); await salva(pg);
  r=await reg(pg); x=r[r.length-1]||{};
  T('W11 import da file e 💾: una riga sola «import da file» col nome del file', r.length===prima+1 && x.azione==='import da file' && x.oggetto.nome==='Backup prova r254.json' && /3 dipendenti e 1 mese nel file/.test(x.nota||''), JSON.stringify(x).slice(0,240));
  T('W12 nessun errore di pagina', A.E.length===0 && V.E.length===0, A.E.concat(V.E).join(' | '));
  await A.ctx.close(); await V.ctx.close();
  // 6) senza la libreria
  { const Z=await apri(br,'dip','r254-z',{senzaLib:true}); await cella(Z.pg,'7'); await salva(Z.pg);
    T('W13 senza la libreria comune: salva come prima, nessuna riga, nessun errore', JSON.stringify(await docu(Z.pg)).indexOf('"7"')>=0 && (await reg(Z.pg)).length===0 && Z.E.length===0, Z.E.join(' | ')); await Z.ctx.close(); }
  // 7) telefono
  { const M=await apri(br,'dip','r254-m',{vp:{width:390,height:844}}); const m=await K.misura(M.pg);
    T('W14 390px: nessuno scorrimento laterale, 0 errori', !m.lato && M.E.length===0, m.SW+' su '+m.W); await M.ctx.close(); }
  // 8) schede create da sole da Anagrafiche
  ANA={ 'anagrafiche/A1':sch('A1','ALF1','ALFA PROVA','a'), 'anagrafiche/A9':sch('A9','ZET1','ZETA NUOVA','X9'), 'anagrafiche/A8':sch('A8','BET2','BETA PROVA','Y8'), 'anagrafiche/A7':sch('A7','ETA1','ETA FUORI','X7',false) };
  { const V2=await apri(br,'dip253','r254-av'), B=await apri(br,'dip','r254-a'); const p=B.pg; await p.waitForTimeout(1500);
    const st=await p.evaluate(()=>document.body.innerText);
    T('W15 ver253: ZETA NUOVA non c\'è finché non si preme «+ Crea scheda»', !/ZETA NUOVA/.test(await V2.pg.locator('.emp-card').allInnerTexts().then(a=>a.join(' '))));
    await ana(p); const lista=(await p.locator('.ana-wrap').innerText().catch(()=>'')).replace(/\s+/g,' ');
    T('W16 ver254: la scheda di ZETA NUOVA c\'è già (creata da sola), 💾 acceso, nel riquadro verde il suo nome', /ZETA NUOVA/.test(lista) && !(await p.locator('button.btn-save').first().isDisabled()) && /Creata da sola, da Anagrafiche, la scheda di ZETA NUOVA/.test((await p.locator('.ana-crea-box').innerText().catch(()=>'')).replace(/\s+/g,' ')), lista.slice(0,200));
    T('W17 niente scheda per chi ha già lo stesso nome (BETA PROVA) né per chi non è segnato «Dipendente» (ETA FUORI); nessun «+ Crea scheda»', (lista.match(/BETA PROVA/g)||[]).length===1 && !/ETA FUORI/.test(lista) && await p.locator('button.ana-crea').count()===0);
    await scheda(p,'ZETA NUOVA'); const sz=(await p.locator('.ana-sheet').innerText()).replace(/\s+/g,' ')+' '+(await p.locator('.ana-sheet input').evaluateAll(a=>a.map(i=>i.value).join(' ')));
    T('W18 la scheda ha i dati di Anagrafiche (collegata, grigia) e il codice ZET1', /arrivano da Anagrafiche/.test(sz) && /ZET1/.test(sz));
    const d0=await docu(p); T('W19 prima del 💾 il documento non cambia', !d0.dipendenti.some(x=>x.id==='X9'));
    await salva(p); const d1=await docu(p); const rr=await reg(p);
    T('W20 col 💾 la scheda arriva nel documento (id = legame di Anagrafiche) e il registro ha «nuovo dipendente» ZETA NUOVA', d1.dipendenti.some(x=>x.id==='X9'&&x.anaId==='A9'&&x.nome==='ZETA NUOVA') && rr.some(y=>y.azione==='nuovo dipendente'&&y.oggetto.nome==='ZETA NUOVA'));
    // eliminazione: non torna
    await p.locator('.tabs .tab').nth(11).click(); await p.waitForTimeout(800);
    const card=p.locator('.emp-card').filter({hasText:'ZETA NUOVA'}).first(); await card.locator('button[title="Elimina definitivamente"]').first().click(); await p.waitForTimeout(400);
    await p.locator('button.btn-red').filter({hasText:'Elimina'}).last().click(); await p.waitForTimeout(600); await salva(p);
    const d2=await docu(p);
    T('W21 eliminata qui: tolta dal documento e segnata in anaNonCreare', !d2.dipendenti.some(x=>x.id==='X9') && (d2.anaNonCreare||[]).indexOf('X9')>=0, JSON.stringify(d2.anaNonCreare));
    await p.reload(); await p.waitForSelector('.app-header',{timeout:40000}); await p.waitForTimeout(2500); await ana(p);
    const l2=(await p.locator('.ana-wrap').innerText().catch(()=>'')).replace(/\s+/g,' ');
    T('W22 ricaricando non torna da sola; nel riquadro verde c\'è il suo «+ Crea scheda ZETA NUOVA»', !/ZETA NUOVA/.test(l2) && await p.locator('button.ana-crea').filter({hasText:'ZETA NUOVA'}).count()===1 && await p.locator('button.btn-save').first().isDisabled());
    T('W23 nessun errore di pagina', B.E.length===0 && V2.E.length===0, B.E.concat(V2.E).join(' | '));
    await B.ctx.close(); await V2.ctx.close(); }
  await br.close(); R.fine();
})().catch(e=>{ console.error(e); process.exit(2); });
