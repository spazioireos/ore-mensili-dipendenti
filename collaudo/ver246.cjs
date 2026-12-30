/* Collaudo ver246 (21/12/2026, dati INVENTATI). Christian: «In collaboratori, quando inserisco un servizio, proponimi servizi già registrati per facilitarmi.
   Inoltre il pulsante SALVA va ovunque in alto a destra» → «fai lo stesso in dipendenti». La casella «nome del servizio» del massimale propone i servizi già
   registrati (voci dei massimali di tutti i dipendenti + Listino e schede di Collaboratori nello stesso browser). Confronto con la ver245
   (banco: bash collaudo/prepara-banco.sh ver245). Uso: node collaudo/ver246.cjs */
const K=require('./a00-comune.cjs'); const R=K.contatore('ver246'); const T=R.T;
function stato(){ const s=K.statoBase(); s.dipendenti[0].tettiAnnui=[{id:'t1',ore:'408.5',periodo:'scolastico',anno:'2026',voci:[{nome:'CAG Gratosoglio',ore:'200'},{nome:'casa di quartiere',ore:'208.5'}]}];
  s.dipendenti[2].tettiAnnui=[{id:'t2',ore:'100',periodo:'civile',anno:'2026',voci:[{nome:'  CASA  DI QUARTIERE ',ore:'100'}]}]; return s; }
const COL={ op:[{name:'X',sheet:'X',years:{'2026':{services:[{name:'Doposcuola',rate:20,hours:[]},{name:'EDUCATIVA',rate:20,hours:[]}]},'2025':{services:[{name:'doposcuola',rate:18,hours:[]}]}}}],
  listino:[{nome:'Laboratorio teatrale',ruolo:'',rate:25},{nome:'Educativa',ruolo:'',rate:20}] };
async function apri(br,ver,w){ const {ctx,pg,E}=await K.apri(br,{ver,w,stato:stato()});
  await pg.evaluate(c=>{ localStorage.setItem('spazioireos_opoc',JSON.stringify(c.op)); localStorage.setItem('spazioireos_opoc_listino',JSON.stringify(c.listino)); },COL);
  await K.vai(pg,'ana'); await pg.locator('.ana-wrap button').filter({hasText:'BETA PROVA'}).first().click(); await pg.waitForTimeout(400);
  await pg.getByRole('button',{name:'Aggiungi massimale'}).click(); await pg.waitForTimeout(150);
  await pg.getByRole('button',{name:'Aggiungi servizio'}).click(); await pg.waitForTimeout(150); return {ctx,pg,E}; }
const info=pg=>pg.evaluate(()=>{ const i=document.querySelector('input[placeholder="nome del servizio"]'); const dl=i&&i.list;
  return {list:i?i.getAttribute('list'):null, opz:dl?[...dl.options].map(o=>o.value):[], sw:document.documentElement.scrollWidth,
    b:[...document.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>b.innerText.replace(/\s+/g,' ').trim()),
    salva:(()=>{ const s=document.querySelector('.app-header .btn-save'); if(!s) return null; const r=s.getBoundingClientRect(); return {dx:innerWidth-r.right, top:r.top}; })()}; });
(async()=>{ const br=await K.chromium.launch({args:['--no-sandbox']});
  const A=await apri(br,'ver245',1500); const a=await info(A.pg);
  T('D00 ver245: la casella non proponeva niente', !a.list && a.opz.length===0); await A.ctx.close();
  const B=await apri(br,null,1500); const b=await info(B.pg);
  T('D01 targhetta '+K.APPV, new RegExp(K.APPV).test(await B.pg.locator('.app-rev').innerText()));
  T('D02 la casella «nome del servizio» ha i suggerimenti', b.list==='dip-svc-nomi' && b.opz.length>0, b.opz.join(' · '));
  T('D03 dalle voci dei massimali di tutti i dipendenti, senza doppioni (maiuscole e spazi ignorati)', b.opz.includes('CAG Gratosoglio') && b.opz.filter(x=>x.toUpperCase().replace(/\s+/g,' ').trim()==='CASA DI QUARTIERE').length===1);
  T('D04 dal Listino e dalle schede di Collaboratori, senza doppioni (vince la prima scrittura: massimali, poi Listino, poi schede)', ['DOPOSCUOLA','EDUCATIVA','LABORATORIO TEATRALE'].every(x=>b.opz.some(y=>y.toUpperCase()===x)) && b.opz.filter(x=>x.toUpperCase()==='DOPOSCUOLA').length===1 && b.opz.filter(x=>x.toUpperCase()==='EDUCATIVA').length===1);
  const ord=b.opz.slice().sort((x,y)=>x.toUpperCase()<y.toUpperCase()?-1:x.toUpperCase()>y.toUpperCase()?1:0);
  T('D05 in ordine alfabetico', JSON.stringify(ord)===JSON.stringify(b.opz));
  const fp=l=>l.filter(x=>!/Report PDF A4 per le paghe|Report paghe: straordinari|straordinari \((spalmati|a inizio settimana)\)/.test(x));   /* ver251: report per le paghe rinominati e aggiunti (attesa aggiornata, non aggirata) */
  /* ver256: in ANAGRAFICA c'è un secondo «➕ Aggiungi anno» (residuo ferie e permessi, chiesto da Christian): si toglie il secondo prima del confronto. Aggiornato, non aggirato. */
  const senzaFerie=l=>{ const x=fp(l); const i=x.indexOf('➕ Aggiungi anno'), j=i>=0?x.indexOf('➕ Aggiungi anno',i+1):-1; if(j>=0) x.splice(j,1); const k=x.findIndex(t=>/Residui ferie e permessi al 31\/12 \(tutti\)|Carica prospetto ferie \(PDF\)/.test(t)); if(k>=0) x.splice(k,1); return x; };   /* ver257: e il pulsante nuovo accanto al TFR */
  T('D06 stessi pulsanti della ver245', JSON.stringify(fp(a.b))===JSON.stringify(senzaFerie(b.b)), senzaFerie(b.b).length+'/'+fp(a.b).length);
  T('D07 larghezza della pagina identica', a.sw===b.sw, a.sw+'→'+b.sw);
  if(process.env.PNG){ await B.pg.locator('input[placeholder="nome del servizio"]').fill('ca'); await B.pg.locator('.form-agg').last().screenshot({path:process.env.PNG+'/ant-dip-massimale.png'}); await B.pg.locator('input[placeholder="nome del servizio"]').fill(''); }
  T('D08 💾 Salva in alto a destra della testata (≤ 20px dal bordo destro, in cima)', b.salva && b.salva.dx<=20 && b.salva.top<=20, JSON.stringify(b.salva));
  /* si sceglie un suggerimento: la riga prende il nome, si registra e si salva solo col 💾 */
  await B.pg.locator('input[placeholder="nome del servizio"]').fill('Laboratorio teatrale'); await B.pg.locator('input[placeholder="ore"]').fill('120');
  await B.pg.locator('input[placeholder="es. 2026"]').fill('2026'); await B.pg.getByRole('button',{name:'✔ Aggiungi'}).first().click(); await B.pg.waitForTimeout(300);
  T('D09 il massimale si registra col servizio scelto', /Laboratorio teatrale 120,000 h/.test((await B.pg.locator('.ana-sheet').innerText()).replace(/\s+/g,' ')));
  const pre=(await K.statoLS(B.pg)).dipendenti.find(d=>d.id==='b');
  T('D10 prima del 💾 niente in archivio', !(pre.tettiAnnui||[]).length);
  await B.pg.locator('.btn-save').first().click(); await B.pg.waitForTimeout(400);
  const post=(await K.statoLS(B.pg)).dipendenti.find(d=>d.id==='b');
  T('D11 col 💾 il massimale con la voce arriva in archivio', (post.tettiAnnui||[]).some(t=>(t.voci||[]).some(v=>v.nome==='Laboratorio teatrale')));
  T('D12 nei dati di Collaboratori non si è scritto niente', await B.pg.evaluate(c=>localStorage.getItem('spazioireos_opoc')===JSON.stringify(c.op)&&localStorage.getItem('spazioireos_opoc_listino')===JSON.stringify(c.listino),COL));
  await B.pg.getByRole('button',{name:'Aggiungi massimale'}).click(); await B.pg.getByRole('button',{name:'Aggiungi servizio'}).click(); await B.pg.waitForTimeout(200);
  T('D13 il servizio appena salvato si propone anche la volta dopo', (await info(B.pg)).opz.includes('Laboratorio teatrale'));
  T('D14 nessun errore di pagina (1500px)', A.E.length+B.E.length===0, A.E.concat(B.E).join(' | ')); await B.ctx.close();
  const C=await apri(br,null,390); const c=await info(C.pg);
  T('D15 390px: suggerimenti presenti e nessuno scorrimento laterale', c.opz.length>0 && c.sw<=390, c.sw);
  T('D16 nessun errore di pagina (390px)', C.E.length===0, C.E.join(' | ')); await C.ctx.close();
  await br.close(); R.fine();
})();
