/* Collaudo ver225 (dati INVENTATI): «📤 Pubblica i residui» si rifà DA SOLO a ogni 💾 riuscito nel cloud, se i residui
   sono cambiati (Christian, 04/12/2026: «5 automatico» → «A ogni 💾»). Periodo = mese di oggi (data simulata 20/11/2026).
   Banco comune con finta Firebase: bash ../rendicontazione-usoint/collaudo/comune/prepara-comune.sh 8340, più la ver224
   congelata in comune/.banco/dip224/ (localizza.py). Uso: node collaudo/ver225.cjs [porta-comune]                       */
const K=require('./a00-comune.cjs'); const R=K.contatore('ver225'); const T=R.T;
const PC=process.argv[2]||'8340'; const URL='http://127.0.0.1:'+PC+'/';
const FO='spazio-ireos-foglio-ore', ADMIN='spazioireos@gmail.com', PWD='prova123';
const tet=[{id:'t1',ore:'400',periodo:'scolastico',anno:'2026'}];
const dip=(id,nome,uid,x)=>Object.assign({id,nome,livello:'D1',oreSett:19,tipoContratto:'indeterminato',proroghe:[],trasformazioni:[],orariTemp:[],ana:{},
  colore:'#00B0F0',dataAssunzione:'01/01/2024',mensilizzato:true,mensilizzatoDal:'01/10/2026'},uid?{foUid:uid}:{},x||{});
const feriali=(y,m,val)=>{ const g={}; for(let d=1;d<=31;d++){ const dt=new Date(y,m-1,d); if(dt.getMonth()!==m-1) break; const wd=dt.getDay(); if(wd===0||wd===6) continue; g[d]=val; } return g; };
const ST={ version:4, anni:[2026], locked:{}, costoComune:{}, dipendenti:[
  dip('a','ALFA PROVA','W1',{tettiAnnui:tet}), dip('b','BETA PROVA','W2')],
  dati:{ '2026-10':{ a:{giorni:feriali(2026,10,'4')}, b:{giorni:feriali(2026,10,'4')} }, '2026-11':{ a:{giorni:feriali(2026,11,'3')}, b:{giorni:feriali(2026,11,'3')} } } };
const uFO=(uid,c,n,role)=>({['users/'+uid]:{role:role||'worker',cognome:c,nome:n,name:c+' '+n,email:uid.toLowerCase()+'@prova.it'}});
const docs=Object.assign({}, uFO('ADMIN0001','AMMINISTRAZIONE','PROVA','admin'), uFO('W1','ALFA','PROVA'), uFO('W2','BETA','PROVA'), {'report-ore-mensile/ADMIN0001':ST});
const seme=(id)=>({ id, [FO]:{ reset:true, users:[{email:ADMIN,password:PWD,uid:'ADMIN0001'}], docs:JSON.parse(JSON.stringify(docs)), session:{email:ADMIN,app:'[DEFAULT]'} } });
async function apri(br,cart,id,cfg){
  const ctx=await br.newContext({viewport:{width:1500,height:1000}});
  await ctx.addInitScript(s=>{ window.__FAKEFB_SEED__=s; },seme(id));
  if(cfg) await ctx.addInitScript(c=>{ window.__fakefb=Object.assign(window.__fakefb||{},c); },cfg);
  await ctx.addInitScript(()=>{ window.__toasts=[]; new MutationObserver(()=>{ document.querySelectorAll('.toast').forEach(t=>{ const x=t.textContent.trim(); if(x&&window.__toasts[window.__toasts.length-1]!==x) window.__toasts.push(x); }); }).observe(document,{subtree:true,childList:true,characterData:true}); });
  const pg=await ctx.newPage(); await pg.clock.setFixedTime(new Date('2026-11-20T12:00:00')).catch(()=>{});
  const E=[]; const D=[]; pg.on('pageerror',e=>E.push(e.message.slice(0,160))); pg.on('dialog',d=>{ D.push(d.message()); d.accept(); });
  await pg.goto(URL+cart+'/'); await pg.waitForSelector('.app-header',{timeout:40000}).catch(()=>{});
  await pg.locator('.tabs .tab').nth(10).click(); await pg.waitForTimeout(1500);   /* novembre */
  return {ctx,pg,E,D}; }
const residui=(pg)=>pg.evaluate(p=>{ const d=__fakefb.dump(p); const o={}; Object.keys(d).filter(k=>/^residui\//.test(k)).forEach(k=>{ const v=Object.assign({},d[k]); delete v.aggiornato; o[k.slice(8)]=v; }); return o; },FO);
const scrRes=(pg)=>pg.evaluate(()=>__fakefb.log.filter(o=>/set|update|delete/i.test(o.op)&&/^residui\//.test(o.path||'')).length);
const scrAltro=(pg)=>pg.evaluate(()=>__fakefb.log.filter(o=>/set|update|delete|batch/i.test(o.op)&&/^(users|timesheets)\//.test(o.path||'')).length);
const toasts=(pg)=>pg.evaluate(()=>window.__toasts.slice());
async function scrivi(pg,nome,d,val){ const c=K.cella(pg,nome,d); await c.click(); await c.press('Control+a'); await c.press('Delete'); await pg.keyboard.type(val); await c.press('Tab'); await pg.waitForTimeout(300); }
async function salva(pg){ const b=pg.locator('button.btn-save').first(); await b.click(); await pg.waitForTimeout(2500); }
(async()=>{
  const br=await K.chromium.launch();
  /* confronto: la ver224 col 💾 non pubblica niente */
  { const V=await apri(br,'dip224','v225-rif'); await scrivi(V.pg,'ALFA PROVA',2,'5'); await salva(V.pg);
    const r=await residui(V.pg);
    T('T00 ver224: dopo il 💾 nessun residuo pubblicato (serviva il pulsante)', Object.keys(r).length===0, JSON.stringify(r)); await V.ctx.close(); }
  const A=await apri(br,'dip','v225');
  { const V=(require('fs').readFileSync(__dirname+'/../index.html','utf8').match(/const APP_VER = "(ver\d+)"/)||[])[1]; T('T01 targhetta '+V, new RegExp(V).test(await A.pg.locator('.app-rev').innerText().catch(()=>''))); }
  /* ciclo 1: il primo 💾 pubblica da solo, senza domande */
  await scrivi(A.pg,'ALFA PROVA',2,'5'); await salva(A.pg);
  let r=await residui(A.pg); const att1=r.W1;
  T('T02 primo 💾: residuo di ALFA scritto da solo, con dip:true, periodo scolastico 2026', att1&&att1.tetto===400&&att1.dip===true&&att1.periodo==='scolastico'&&att1.anno===2026&&att1.restano===+(400-att1.usate).toFixed(3), JSON.stringify(r));
  T('T03 nessuna domanda e nessun avviso a comparsa', A.D.length===0, A.D.join(' | '));
  let ts=await toasts(A.pg);
  T('T04 avviso in basso: salvato e residui aggiornati da soli', ts.some(x=>/residui aggiornati da soli in Fogli ore: 2/.test(x)), ts.join(' | '));
  T('T05 BETA (agganciato, senza massimale): solo il segno di dipendente', r.W2&&r.W2.dip===true&&r.W2.tetto===undefined, JSON.stringify(r.W2));
  /* 💾 che non cambia i residui (BETA non ha massimale): nessuna scrittura in residui */
  let n0=await scrRes(A.pg); await scrivi(A.pg,'BETA PROVA',3,'5'); await salva(A.pg);
  T('T06 💾 senza cambi ai residui: nessuna scrittura in residui/', (await scrRes(A.pg))===n0, (await scrRes(A.pg))+' contro '+n0);
  ts=await toasts(A.pg); T('T07 e l\'avviso è solo «Salvato (cloud + locale)»', ts[ts.length-1]==='Salvato (cloud + locale)', ts.slice(-2).join(' | '));
  /* cicli 2 e 3: le ore di ALFA cambiano → il residuo segue */
  for(const [ciclo,val] of [[2,'7'],[3,'2']]){
    const prima=(await residui(A.pg)).W1.usate; await scrivi(A.pg,'ALFA PROVA',4,val); await salva(A.pg);
    const dopo=(await residui(A.pg)).W1;
    T('T08-'+ciclo+' ciclo '+ciclo+': cella a '+val+' h → «usate» e «restano» aggiornati da soli', dopo&&dopo.usate!==prima&&dopo.restano===+(400-dopo.usate).toFixed(3), prima+' → '+JSON.stringify(dopo));
  }
  T('T09 ancora nessuna domanda', A.D.length===0, A.D.join(' | '));
  /* cloud caduto al 💾: si salva in locale e NON si pubblica */
  n0=await scrRes(A.pg); await A.pg.evaluate(()=>{ __fakefb.failWrites=true; });
  await scrivi(A.pg,'ALFA PROVA',5,'6'); await salva(A.pg);
  ts=await toasts(A.pg);
  T('T10 cloud caduto: «salvato in locale», nessuna pubblicazione tentata', /salvato in locale/.test(ts[ts.length-1]||'')&&(await scrRes(A.pg))===n0, ts.slice(-1)+' · '+(await scrRes(A.pg))+'/'+n0);
  await A.pg.evaluate(()=>{ __fakefb.failWrites=false; });
  /* operatori di Fogli ore NON leggibili (permesso negato su users fin dall'apertura): il 💾 resta nel cloud, lo si dice */
  { const B=await apri(br,'dip','v225-b',{deny:[{project:FO,coll:'users',op:'read'}]});
    await scrivi(B.pg,'ALFA PROVA',6,'6'); await salva(B.pg);
    const tb=await toasts(B.pg); const dbOk=await B.pg.evaluate(p=>{ const d=__fakefb.dump(p)['report-ore-mensile/ADMIN0001']; return d&&d.dati&&d.dati['2026-11']&&d.dati['2026-11'].a.giorni['6']; },FO);
    T('T11 Fogli ore non leggibile: «Residui NON aggiornati … riprova col pulsante», nessuna domanda, il 💾 è nel cloud', /Residui NON aggiornati/.test(tb[tb.length-1]||'')&&B.D.length===0&&String(dbOk)==='6', tb.slice(-1).join('')+' · cella nel cloud: '+dbOk);
    await B.ctx.close(); }
  /* il pulsante a mano resta e chiede conferma come prima */
  await A.pg.locator('button.btn-yellow',{hasText:'Pubblica i residui'}).click(); for(let i=0;i<40&&A.D.length<2;i++) await A.pg.waitForTimeout(250);
  T('T12 pulsante a mano: conferma e esito come prima', /Vuoi pubblicare il residuo/.test(A.D[0]||'')&&/Pubblicati/.test(A.D[1]||''), A.D.map(x=>x.slice(0,60)).join(' | '));
  T('T13 nessuna scrittura in users/ o timesheets/', (await scrAltro(A.pg))===0);
  T('T14 nessun errore di pagina', A.E.length===0, A.E.join(' | '));
  await br.close(); R.fine();
})().catch(e=>{ console.error(e); process.exit(2); });
