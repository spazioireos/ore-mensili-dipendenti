/* Collaudo ver253 (dati INVENTATI): avviso quando l'aggancio a Fogli ore di Dipendenti (dp.foUid) non coincide con il
   collegamento di Anagrafiche (legami.fo, Anagrafiche rev 16). Banco comune con finta Firebase (porta 8340) + la ver252
   congelata in comune/.banco/dip252.   Uso: node collaudo/ver253.cjs [porta-comune] [cartella-png]                       */
const K=require('./a00-comune.cjs'); const R=K.contatore('ver253'); const T=R.T;
const PC=process.argv[2]||'8340'; const PNG=process.argv[3]||''; const URL='http://127.0.0.1:'+PC+'/';
const FO='spazio-ireos-foglio-ore', ADMIN='spazioireos@gmail.com', PWD='prova123';
const dip=(id,nome,foUid)=>Object.assign({id,nome,livello:'D1',oreSett:19,tipoContratto:'indeterminato',proroghe:[],trasformazioni:[],orariTemp:[],colore:'#00B0F0',dataAssunzione:'01/01/2024',ana:{cognome:nome.split(' ')[0],nome:nome.split(' ')[1]}},foUid?{foUid}:{});
const ST={ version:4, anni:[2026], locked:{}, costoComune:{}, dipendenti:[dip('a','ALFA PROVA','U1'),dip('b','BETA PROVA','U3'),dip('c','GAMMA PROVA','U4'),dip('d','DELTA PROVA','U5')], dati:{} };
const sch=(id,c,n,dipId,fo)=>({ id, codice:c, dip:true, col:false, archiviata:false, ver:1, legami:Object.assign({dip:dipId},fo?{fo}:{}), diff:[], cognome:n.split(' ')[0], nome:n.split(' ')[1],
  luogoNascita:'', dataNascita:'', sesso:'', cf:'', email:'', indRes:'', capRes:'', luogoRes:'', indDom:'', capDom:'', luogoDom:'' });
const docsBase=()=>({ 'users/ADMIN0001':{role:'admin',name:'AMMINISTRAZIONE'}, 'report-ore-mensile/ADMIN0001':JSON.parse(JSON.stringify(ST)),
  'users/U1':{role:'worker',cognome:'ALFA',nome:'PROVA'}, 'users/U2':{role:'worker',cognome:'ALFA',nome:'PROVINA'},
  'users/U3':{role:'worker',cognome:'BETA',nome:'PROVA'}, 'users/U4':{role:'worker',cognome:'GAMMA',nome:'PROVA'}, 'users/U5':{role:'worker',cognome:'DELTA',nome:'PROVA'},
  'anagrafiche/A1':sch('A1','ALF1','ALFA PROVA','a','U2'), 'anagrafiche/A2':sch('A2','BET1','BETA PROVA','b','U3'), 'anagrafiche/A3':sch('A3','GAM1','GAMMA PROVA','c','') });
const seme=id=>({ id, [FO]:{ reset:true, users:[{email:ADMIN,password:PWD,uid:'ADMIN0001'}], docs:docsBase(), session:{email:ADMIN,app:'[DEFAULT]'} } });
async function apri(br,cart,id,cfg,w){
  const ctx=await br.newContext({viewport:{width:w||1500,height:1000},deviceScaleFactor:PNG?2:1});
  await ctx.addInitScript(s=>{ window.__FAKEFB_SEED__=s; },seme(id));
  if(cfg) await ctx.addInitScript(c=>{ window.__fakefb=Object.assign(window.__fakefb||{},c); },cfg);
  const pg=await ctx.newPage(); const E=[]; pg.on('pageerror',e=>E.push(e.message.slice(0,160))); pg.on('dialog',d=>d.accept());
  await pg.goto(URL+cart+'/'); await pg.waitForSelector('.app-header',{timeout:40000}).catch(()=>{});
  await pg.waitForTimeout(800); await pg.locator('.tabs .tab').nth(13).click(); await pg.waitForTimeout(1500);
  return {ctx,pg,E}; }
const scheda=async(pg,nome)=>{ await pg.locator('.ana-wrap button').filter({hasText:nome}).first().click(); await pg.waitForTimeout(900); };
const avv=pg=>pg.locator('.ana-fo-diverso').innerText().catch(()=>'').then(t=>t.replace(/\s+/g,' '));
const testo=pg=>pg.evaluate(()=>{ const s=document.querySelector('.ana-sheet'); if(!s) return ''; const c=s.cloneNode(true); c.querySelectorAll('.ana-fo-diverso,.fa-anni').forEach(e=>e.remove());   /* ver256: l'elenco nuovo del residuo ferie e permessi si toglie prima del confronto (aggiornato, non aggirato) */ return c.innerText.replace(/letti il \d\d\/\d\d\/\d{4} alle \d\d\.\d\d/,'').replace(/\s+/g,' '); });
const verifica=async pg=>{ const b=pg.locator('button').filter({hasText:'Verifica incongruenze'}).first(); await b.click(); await pg.waitForTimeout(500); const t=(await pg.locator('body').innerText()).replace(/\s+/g,' '); await b.click(); await pg.waitForTimeout(200); return t; };
const scritture=pg=>pg.evaluate(()=>__fakefb.log.filter(o=>/^(set|update|delete|batch)$/.test(o.op)).length);
(async()=>{
  const br=await K.chromium.launch();
  const V=await apri(br,'dip252','r253-v'), A=await apri(br,'dip','r253'); const pg=A.pg;
  { const VER=(require('fs').readFileSync(__dirname+'/../index.html','utf8').match(/const APP_VER = "(ver\d+)"/)||[])[1]; T('V01 targhetta '+VER, new RegExp(VER).test(await pg.locator('.app-rev').innerText().catch(()=>''))); }
  await scheda(V.pg,'ALFA PROVA'); await scheda(pg,'ALFA PROVA');
  T('V02 ver252: nessun avviso su ALFA', (await V.pg.locator('.ana-fo-diverso').count())===0);
  let a=await avv(pg);
  T('V03 ALFA: avviso «non coincide» coi nomi dei due account (qui ALFA PROVA, in Anagrafiche ALFA PROVINA)', /L'account di Fogli ore non coincide: qui la persona è agganciata a «ALFA PROVA», in Anagrafiche è collegata a «ALFA PROVINA»/.test(a) && /seguono l'aggancio di Dipendenti/.test(a), a);
  T('V04 ALFA: il resto della scheda identico alla ver252', (await testo(V.pg))===(await testo(pg)), (await testo(pg)).length);
  for (const n of ['BETA PROVA','GAMMA PROVA','DELTA PROVA']){ await scheda(V.pg,n); await scheda(pg,n);
    T('V05 '+n+': nessun avviso (uguale, senza collegamento in Anagrafiche, non collegata) e scheda identica alla ver252', (await pg.locator('.ana-fo-diverso').count())===0 && (await testo(V.pg))===(await testo(pg))); }
  const v252=await verifica(V.pg), v253=await verifica(pg);
  T('V06 «✔ Verifica incongruenze»: riga nuova solo per ALFA', /ALFA PROVA[^·]{0,40}l'account di Fogli ore agganciato qui non è quello collegato in Anagrafiche/.test(v253) && (v253.match(/agganciato qui non è quello collegato/g)||[]).length===1 && !/agganciato qui non è quello collegato/.test(v252), (v253.match(/.{0,60}agganciato qui non è quello.{0,10}/)||[''])[0]);
  T('V07 nessuna scrittura (né in Dipendenti né in Fogli ore né in Anagrafiche), 💾 spento', (await scritture(pg))===0 && await pg.locator('button.btn-save').first().isDisabled());
  const dd=await pg.evaluate(p=>__fakefb.dump(p)['report-ore-mensile/ADMIN0001'],FO);
  T('V08 il documento di Dipendenti è identico a prima (foUid di ALFA ancora U1)', JSON.stringify(dd)===JSON.stringify(ST) && dd.dipendenti[0].foUid==='U1');
  if (PNG){ await scheda(pg,'ALFA PROVA'); await pg.locator('.ana-cen-box').screenshot({path:PNG+'/dip-ver253-avviso-1500.png'}); }
  T('V09 nessun errore di pagina', A.E.length===0 && V.E.length===0, A.E.concat(V.E).join(' | '));
  await A.ctx.close(); await V.ctx.close();
  /* account di Fogli ore non leggibili: avviso lo stesso, senza i nomi */
  { const B=await apri(br,'dip','r253-den',{deny:[{project:FO,coll:'users',op:'read'}]}); await scheda(B.pg,'ALFA PROVA'); const b=await avv(B.pg);
    T('V10 account di Fogli ore non leggibili: l\'avviso c\'è lo stesso («un altro account»), 0 errori', /agganciata a «un altro account», in Anagrafiche è collegata a «un altro account»/.test(b) && B.E.length===0, b.slice(0,160)); await B.ctx.close(); }
  /* telefono */
  { const M=await apri(br,'dip','r253-390',null,390); await M.pg.setViewportSize({width:390,height:844}); await M.pg.waitForTimeout(300); await scheda(M.pg,'ALFA PROVA');
    const m=await K.misura(M.pg); const fs=await M.pg.evaluate(()=>{ const e=document.querySelector('.ana-fo-diverso'); return e?parseFloat(getComputedStyle(e).fontSize):0; });
    T('V11 a 390px niente scorrimento laterale, avviso a 13px', !m.lato && fs>=12.5, m.SW+' su '+m.W+' · '+fs);
    if (PNG) await M.pg.locator('.ana-cen-box').screenshot({path:PNG+'/dip-ver253-avviso-390.png'}); await M.ctx.close(); }
  await br.close(); R.fine();
})().catch(e=>{ console.error(e); process.exit(2); });
