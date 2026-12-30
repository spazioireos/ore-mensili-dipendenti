/* Collaudo ver260 (30/12/2026, dati INVENTATI): nel registro il residuo ferie (ver256) e il TFR anno per anno (ver161) si confrontano
   anno per anno, senza l'identificativo interno della riga, con etichette leggibili (collaudo integrato del 30/12, B15-06; Christian: «Nu*»).
   Banco comune con finta Firebase (porta 8340) + la ver259 congelata in comune/.banco/dip259.
   Uso: node collaudo/ver260.cjs [porta-comune]                                                                      */
const K=require('./a00-comune.cjs'); const R=K.contatore('ver260'); const T=R.T;
const fs=require('fs');
const PC=process.argv[2]||'8340'; const URL='http://127.0.0.1:'+PC+'/';
const FO='spazio-ireos-foglio-ore', ADMIN='spazioireos@gmail.com', PWD='prova123';
const dip=(id,nome,ana)=>({id,nome,livello:'D1',oreSett:19,tipoContratto:'indeterminato',proroghe:[],trasformazioni:[],orariTemp:[],colore:'#00B0F0',dataAssunzione:'01/01/2024',sigla:nome.slice(0,3)+'1',
  ana:Object.assign({cognome:nome.split(' ')[0],nome:nome.split(' ')[1]},ana||{})});
const ST={ version:4, anni:[2025,2026], locked:{}, costoComune:{}, dipendenti:[dip('a','ALFA PROVA'),dip('b','BETA PROVA')], dati:{} };
const seme=id=>({ id, [FO]:{ reset:true, users:[{email:ADMIN,password:PWD,uid:'ADMIN0001'}],
  docs:{ 'users/ADMIN0001':{role:'admin',name:'AMMINISTRAZIONE'}, 'report-ore-mensile/ADMIN0001':JSON.parse(JSON.stringify(ST)) }, session:{email:ADMIN,app:'[DEFAULT]'} } });
async function apri(br,cart,id,vp){
  const ctx=await br.newContext({viewport:vp||{width:1500,height:1000}});
  await ctx.addInitScript(s=>{ window.__FAKEFB_SEED__=s; },seme(id));
  const pg=await ctx.newPage(); const E=[]; pg.on('pageerror',e=>E.push(e.message.slice(0,160))); pg.on('dialog',d=>d.accept());
  await pg.goto(URL+cart+'/'); await pg.waitForSelector('.app-header',{timeout:40000}).catch(()=>{}); await pg.waitForTimeout(1200);
  return {ctx,pg,E}; }
/* righe del registro calcolate dall'app (regRighe) per uno stato prima/dopo */
const righe=(pg,A,B)=>pg.evaluate(o=>regRighe(o.A,o.B).map(r=>({azione:r.azione,nome:r.oggetto&&r.oggetto.nome,campi:(r.campi||[]).map(c=>[c.c,c.p,c.d])})),{A,B});
const cl=x=>JSON.parse(JSON.stringify(x));
const conA=(fa,tf)=>{ const s=cl(ST); if(fa) s.dipendenti[0].ana.ferieAnni=fa; if(tf) s.dipendenti[0].ana.tfrFondi=tf; return s; };
const r24={id:'f24',anno:'2024',ferieGG:'3',permH:'7'}, r25={id:'f25',anno:'2025',ferieGG:'39,49',permH:'143,77'};
(async()=>{
  const br=await K.chromium.launch();
  const V=await apri(br,'dip259','r260-v'), N=await apri(br,'dip','r260'); const pg=N.pg;
  { const VER=(fs.readFileSync(__dirname+'/../index.html','utf8').match(/const APP_VER = "(ver\d+)"/)||[])[1]; T('W01 targhetta '+VER, new RegExp(VER).test(await pg.locator('.app-rev').innerText().catch(()=>''))); }
  /* C1: una riga nuova del residuo ferie */
  let a=conA([]), b=conA([r25]);
  let v=await righe(V.pg,a,b), n=await righe(pg,a,b);
  T('W02 ver259: etichette tecniche con l’identificativo («ferieAnni[1].id»)', JSON.stringify(v).indexOf('ferieAnni[1].id')>=0, JSON.stringify(v));
  T('W03 ver260: una riga, due campi «Residuo ferie al 31/12/2025 — ferie (gg)» e «… — permessi ex festività (h)», niente identificativo',
    n.length===1 && JSON.stringify(n[0].campi)===JSON.stringify([['Residuo ferie al 31/12/2025 — ferie (gg)','','39,49'],['Residuo ferie al 31/12/2025 — permessi ex festività (h)','','143,77']]), JSON.stringify(n));
  /* C2: si toglie la riga 2024 su due: si confronta per anno, non per posizione */
  a=conA([r24,r25]); b=conA([r25]); v=await righe(V.pg,a,b); n=await righe(pg,a,b);
  T('W04 ver259: togliendo il 2024 «cambiano» anche le righe del 2025 (confronto per posizione, '+(v[0]||{campi:[]}).campi.length+' campi)', ((v[0]||{}).campi||[]).length===8);
  T('W05 ver260: solo i due campi del 2024 (valore → vuoto)', n.length===1 && JSON.stringify(n[0].campi)===JSON.stringify([['Residuo ferie al 31/12/2024 — ferie (gg)','3',''],['Residuo ferie al 31/12/2024 — permessi ex festività (h)','7','']]), JSON.stringify(n));
  /* C3: si cambia un numero */
  a=conA([r24,r25]); b=conA([r24,Object.assign({},r25,{ferieGG:'40'})]); n=await righe(pg,a,b);
  T('W06 ver260: cambiato un numero = un campo', n.length===1 && JSON.stringify(n[0].campi)===JSON.stringify([['Residuo ferie al 31/12/2025 — ferie (gg)','39,49','40']]), JSON.stringify(n));
  /* C4: TFR anno per anno */
  a=conA(null,[]); b=conA(null,[{id:'t1',anno:'2025',eur:'8.000,00'}]); n=await righe(pg,a,b); v=await righe(V.pg,a,b);
  T('W07 ver260: TFR «TFR accantonato al 31/12/2025 (€)» (ver259: '+JSON.stringify((v[0]||{campi:[]}).campi.map(c=>c[0]))+')', n.length===1 && JSON.stringify(n[0].campi)===JSON.stringify([['TFR accantonato al 31/12/2025 (€)','','8.000,00']]), JSON.stringify(n));
  /* C5: due righe con lo stesso anno (non dovrebbe capitare): non si perdono */
  a=conA([]); b=conA([r25,Object.assign({},r25,{id:'x',ferieGG:'1'})]); n=await righe(pg,a,b);
  T('W08 ver260: due righe dello stesso anno restano distinte («2025» e «2025 (2)»)', JSON.stringify(n).indexOf('31/12/2025 (2) — ferie (gg)')>=0 && n[0].campi.length===4, JSON.stringify(n));
  /* C6: dipendente eliminato col residuo ferie */
  a=conA([r25]); b=cl(a); b.dipendenti=b.dipendenti.slice(1); n=await righe(pg,a,b);
  const el=n.find(r=>r.azione==='dipendente eliminato')||{campi:[]};
  T('W09 ver260: «dipendente eliminato» con le etichette leggibili, niente identificativo', /Residuo ferie al 31\/12\/2025 — ferie \(gg\)/.test(JSON.stringify(el)) && !/ferieAnni|\.id"/.test(JSON.stringify(el)), JSON.stringify(el.campi));
  /* C7: tutto il resto identico alla ver259 (anagrafica, Tabellone, costo comune, blocco, eliminazione senza ferie) */
  a=cl(ST); a.dati={'2026-01':{a:{giorni:{'2':'4'}}}};
  b=cl(a); b.dipendenti[0].ana.email='alfa@esempio.it'; b.dipendenti[1].oreSett=20; b.dati['2026-01'].a.giorni['3']='FERIE'; b.costoComune={inps:'27'}; b.locked={'2026-01':true};
  b.dipendenti.push(dip('c','GAMMA PROVA')); v=await righe(V.pg,a,b); n=await righe(pg,a,b);
  T('W10 ver260: senza residuo ferie né TFR le righe sono identiche alla ver259 ('+n.length+' righe)', JSON.stringify(v)===JSON.stringify(n) && n.length>=5, JSON.stringify(n).slice(0,300));
  a=conA([r25]); b=cl(a); b.dipendenti[0].ana.email='nuova@esempio.it'; n=await righe(pg,a,b);
  T('W11 ver260: col residuo ferie invariato cambia solo l’email', n.length===1 && JSON.stringify(n[0].campi)===JSON.stringify([['Email','','nuova@esempio.it']]), JSON.stringify(n));
  /* pagina identica alla ver259, salvo la targhetta */
  const txt=async p=>{ await p.locator('.tabs .tab').nth(13).click(); await p.waitForTimeout(800); return (await p.evaluate(()=>document.body.innerText)).replace(/ver259|ver260/g,'VER'); };
  T('W12 ANAGRAFICA: testo della pagina identico alla ver259 (salvo la versione)', await txt(V.pg)===await txt(pg));
  const S=await apri(br,'dip','r260-s',{width:390,height:800}); await S.pg.locator('.tabs .tab').nth(13).click(); await S.pg.waitForTimeout(600);
  T('W13 a 390px la pagina non scorre di lato', await S.pg.evaluate(()=>document.documentElement.scrollWidth)<=390);
  T('W14 nessun errore di pagina', N.E.length===0 && V.E.length===0 && S.E.length===0, N.E.concat(V.E,S.E).join(' · '));
  await br.close(); R.fine(); })();
