/* Collaudo ver243 (18/12/2026, dati INVENTATI). Christian: colori dei pulsanti uguali in tutte le app (come USOINT ver187): Excel verde RAL 6037,
   Word blu RAL 5005, cancellare rosso #960018 con scritta bianca, tutti gli altri tortora chiaro con scritta morello in grassetto; restano come sono i
   pulsanti già decisi (Salva, Annulla, «📤 Pubblica i residui»), le linguette, lo zoom, le file dei nomi e dei tipi di query. Il bordo è un'ombra interna:
   i pulsanti non si allargano. Confronto con la ver242 (banco: bash collaudo/prepara-banco.sh ver242). Uso: node collaudo/ver243.cjs [cartella-png]    ver245: le icone dei pulsanti tortora si tolgono prima del confronto (aggiornato, non aggirato). */
const K=require('./a00-comune.cjs'); const R=K.contatore('ver243'); const T=R.T;
const PNG=process.argv[2]||'';
const TORT='rgb(216, 205, 176)', MOR='rgb(91, 42, 107)', CARM='rgb(150, 0, 24)', VERDE='rgb(0, 139, 41)', BLU='rgb(21, 72, 137)', BIANCO='rgb(255, 255, 255)';
const st=loc=>loc.first().evaluate(b=>{ const c=getComputedStyle(b); return {bg:c.backgroundColor,co:c.color,fw:c.fontWeight,w:Math.round(b.getBoundingClientRect().width),top:Math.round(b.getBoundingClientRect().top),col:b.getAttribute('data-col')}; });
const btn=(pg,txt,sel)=>pg.locator((sel||'')+' button',{hasText:txt});
const testi=pg=>pg.evaluate(()=>[...document.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>b.innerText.replace(/[\u2190-\u21ff\u2300-\u23ff\u25a0-\u27bf\u2900-\u29ff\u2b00-\u2bff\ufe0f]|[\u{1F300}-\u{1FAFF}]/gu,'').replace(/^\s*\+\s/,'').replace(/\s+/g,' ').trim()).map(t=>t==='Report paghe: straordinari sui giorni con più ore'?'Report PDF A4 per le paghe':t).filter(t=>!/straordinari (spalmati|a inizio settimana|divisi in proporzione)|Residui ferie e permessi al 31\/12 \(tutti\)|Carica prospetto ferie \(PDF\)/.test(t)));   /* ver257: pulsante nuovo accanto al TFR */   /* ver249, ver250: il secondo e il terzo report per le paghe sono pulsanti in più; ver251: il primo si chiama «Report paghe: straordinari sui giorni con più ore» */
const colori=(pg,sel)=>pg.evaluate(s=>[...document.querySelectorAll(s)].filter(b=>b.offsetParent).map(b=>b.innerText.replace(/[\u2190-\u21ff\u2300-\u23ff\u25a0-\u27bf\u2900-\u29ff\u2b00-\u2bff\ufe0f]|[\u{1F300}-\u{1FAFF}]/gu,'').replace(/^\s*\+\s/,'').replace(/\s+/g,' ').trim()+'='+getComputedStyle(b).backgroundColor),sel);
const larghe=pg=>pg.evaluate(()=>[...document.querySelectorAll('.app-header button')].filter(b=>b.offsetParent).map(b=>b.innerText.trim()+'='+Math.round(b.getBoundingClientRect().width)));
function lum(rgb){ const v=rgb.match(/\d+/g).slice(0,3).map(x=>{ x=x/255; return x<=0.03928?x/12.92:Math.pow((x+0.055)/1.055,2.4); }); return 0.2126*v[0]+0.7152*v[1]+0.0722*v[2]; }
const contr=(a,b)=>{ const x=lum(a),y=lum(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); };
(async()=>{ const br=await K.chromium.launch({args:['--no-sandbox']});
  /* ---------- ver242: confronto ---------- */
  const V={};
  { const {ctx,pg}=await K.apri(br,{ver:'ver242',w:1500}); pg._risposta=false;
    await K.vai(pg,'Ott'); V.tab=await testi(pg); V.tabs=await colori(pg,'.tabs .tab'); V.zoom=await colori(pg,'.zstep,.btn-100'); V.pub=(await st(btn(pg,'Pubblica i residui'))).bg; V.hdrW=await larghe(pg);
    T('Y00 ver242 (confronto): «⬇ Backup» malva, nessun data-col', (await st(btn(pg,'Backup','.app-header'))).col===null, (await st(btn(pg,'Backup','.app-header'))).bg);
    await K.vai(pg,'ana'); V.ana=await testi(pg); V.nomi=await colori(pg,'.ana-wrap button');
    await K.vai(pg,'query'); V.q=await colori(pg,'button[data-x]'); V.qTesti=await testi(pg);
    await ctx.close(); }
  /* ---------- ver243 ---------- */
  const {ctx,pg,E}=await K.apri(br,{w:1500}); pg._risposta=false;
  T('N00 targhetta '+K.APPV, new RegExp(K.APPV).test(await pg.locator('.app-rev').innerText()));
  await K.vai(pg,'Ott');
  T('N01 Tabellone: le scritte dei pulsanti sono le stesse della ver242', JSON.stringify(await testi(pg))===JSON.stringify(V.tab), (await testi(pg)).length+' pulsanti');
  const ex=await st(btn(pg,'Excel','.app-header')), im=await st(btn(pg,'Importa','.app-header')), bk=await st(btn(pg,'Backup','.app-header')), pd=await st(btn(pg,'straordinari sui giorni con più ore','.app-header')), pin=await st(btn(pg,'PIN','.app-header'));
  T('C01 testata: «📊 Excel» e «⬆ Importa» (carica anche Excel) verde RAL 6037 con scritta bianca', ex.bg===VERDE && ex.co===BIANCO && im.bg===VERDE, ex.bg+' '+im.bg);
  T('C02 testata: Backup, Report PDF, PIN tortora con scritta morello in grassetto', [bk,pd,pin].every(x=>x.bg===TORT && x.co===MOR && +x.fw>=700), [bk,pd,pin].map(x=>x.bg+'/'+x.co+'/'+x.fw).join(' ; '));
  const sv=await st(btn(pg,'Salva','.app-header'));
  T('C03 testata: «💾 Salva» come prima (grigiolino da spento) e nella prima riga, accanto a «PIN»', sv.col==='keep' && sv.bg==='rgb(229, 231, 235)' && (Math.abs(sv.top-pin.top)<6 || sv.top<20), sv.bg+' top '+sv.top+'/'+pin.top);
  const hw=(await larghe(pg)).filter(x=>!/straordinari (spalmati|a inizio settimana|divisi in proporzione)/.test(x));   /* ver249: pulsante in più */
  const hwU=hw.filter((x,i)=>V.hdrW[i] && x.split('=')[0]===V.hdrW[i].split('=')[0]), hwV=V.hdrW.filter((x,i)=>hw[i] && x.split('=')[0]===hw[i].split('=')[0]); /* ver245: i pulsanti con l'icona nuova (scritta diversa) non si confrontano */
  T('C04 testata: i pulsanti larghi come nella ver242 (il bordo non li allarga)', hw.length===V.hdrW.length && JSON.stringify(hwU)===JSON.stringify(hwV), hw.join(' '));
  T('C05 linguette dei mesi e zoom come prima', JSON.stringify(await colori(pg,'.tabs .tab'))===JSON.stringify(V.tabs) && JSON.stringify(await colori(pg,'.zstep,.btn-100'))===JSON.stringify(V.zoom));
  T('C06 «📤 Pubblica i residui» giallo come prima', (await st(btn(pg,'Pubblica i residui'))).bg===V.pub, V.pub);
  const sm=await st(btn(pg,'Svuota mese')), ce=await st(pg.locator('.emp-card button[title="Elimina definitivamente"]')), mo=await st(pg.locator('.emp-card button[title="Modifica anagrafica"]'));
  T('C07 «🗑 Svuota mese» e il 🗑 del dipendente rosso #960018 con scritta bianca; ✎ come prima', sm.bg===CARM && sm.co===BIANCO && ce.bg===CARM && mo.col==='keep', sm.bg+' '+ce.bg+' '+mo.col);
  const co=await st(btn(pg,'Compila')), cm=await st(btn(pg,'Chiudi il mese')), bm=await st(btn(pg,'Blocca mese')), nd=await st(btn(pg,'Dipendente')), af=await st(btn(pg,'Adatta larghezza'));
  T('C08 «⚡ Compila», «🧭 Chiudi il mese», «🔒 Blocca mese», «+ Dipendente», «⤢ Adatta larghezza» spento: tortora', [co,cm,bm,nd,af].every(x=>x.bg===TORT), [co,cm,bm,nd,af].map(x=>x.bg).join(' ; '));
  await btn(pg,'Adatta larghezza').first().click(); await pg.waitForTimeout(500);
  const af2=await st(btn(pg,'Adatta larghezza'));
  T('C09 «⤢ Adatta larghezza» acceso: col suo colore di prima (non tortora)', af2.col==='keep' && af2.bg!==TORT, af2.bg);
  await btn(pg,'Adatta larghezza').first().click(); await pg.waitForTimeout(300);
  /* il verde è il RAL 6037 scelto da Christian: bianco su verde vale 4,44:1 (scritta in grassetto); si controlla che sia proprio quel colore e almeno 4,4 */
  T('C10 contrasto: morello su tortora ≥ 4,5 · bianco su #960018 ≥ 4,5 · bianco su blu ≥ 4,5 · bianco sul verde RAL 6037 4,44', contr(TORT,MOR)>=4.5 && contr(CARM,BIANCO)>=4.5 && contr(VERDE,BIANCO)>=4.4 && contr(BLU,BIANCO)>=4.5,
    [contr(TORT,MOR),contr(CARM,BIANCO),contr(VERDE,BIANCO),contr(BLU,BIANCO)].map(x=>x.toFixed(2)).join(' · '));
  if(PNG) await pg.screenshot({path:PNG+'/dip243-tabellone-1500.png'});
  /* funzioni ancora a posto */
  pg._risposta=false; const prima=JSON.stringify((await K.statoLS(pg)).dati['2026-10']);
  await btn(pg,'Svuota mese').first().click(); const tc=await K.conferma(pg,false);
  T('C11 «🗑 Svuota mese» chiede ancora conferma; annullando i dati restano', /Svuota|svuota/.test(tc) && JSON.stringify((await K.statoLS(pg)).dati['2026-10'])===prima, tc.slice(0,60));
  await btn(pg,'Excel','.app-header').first().click(); await pg.waitForTimeout(400); const sx=pg.locator('.modal select'); await sx.nth(0).selectOption('10'); await sx.nth(1).selectOption('2026');
  const f=await K.scarica(pg,()=>pg.locator('.modal .modal-actions button').last().click(),30000);
  T('C12 «📊 Excel» scarica ancora il file', !!f && /\.xlsx$/.test(f.nome), f?f.nome:'nessun file');
  /* anagrafica */
  await K.vai(pg,'ana');
  T('N02 Anagrafica: le scritte dei pulsanti sono le stesse della ver242', JSON.stringify(await testi(pg))===JSON.stringify(V.ana));
  T('C13 elenco dei nomi come prima', JSON.stringify(await colori(pg,'.ana-wrap button'))===JSON.stringify(V.nomi));
  const am=await st(btn(pg,'Aggiorna modello contratto')), ee=await st(btn(pg,'Esporta Excel')), ag=await st(btn(pg,'Aggiungi dipendente'));
  T('C14 «🔄 Aggiorna modello …» blu RAL 5005, «📊 Esporta Excel» verde, «+ Aggiungi dipendente» tortora', am.bg===BLU && am.co===BIANCO && ee.bg===VERDE && ag.bg===TORT, am.bg+' '+ee.bg+' '+ag.bg);
  await pg.locator('.ana-wrap button',{hasText:'ALFA PROVA'}).first().click(); await pg.waitForTimeout(500);
  const ct=await st(btn(pg,'📄 Contratto')), pr=await st(btn(pg,'📄 Proroga')), tr=await st(btn(pg,'📄 Trasformazione')), x=await st(pg.locator('button[title="Rimuovi questo massimale"]')), ca=await st(btn(pg,'Calcola'));
  T('C15 «📄 Contratto / Proroga / Trasformazione» blu RAL 5005 con scritta bianca', [ct,pr,tr].every(y=>y.bg===BLU && y.co===BIANCO), [ct,pr,tr].map(y=>y.bg).join(' '));
  T('C16 la ✕ che toglie il massimale rosso #960018; «🧮 Calcola» tortora', x.bg===CARM && ca.bg===TORT, x.bg+' '+ca.bg);
  const cl=await pg.evaluate(()=>[...document.querySelectorAll('button[title="Scegli questo colore"],button[title="Colore scelto"]')].every(b=>b.getAttribute('data-col')==='keep'));
  T('C17 i quadratini dei colori come prima', cl);
  if(PNG) await pg.screenshot({path:PNG+'/dip243-anagrafica-1500.png'});
  /* query */
  await K.vai(pg,'query');
  const qk=await pg.evaluate(()=>[...document.querySelectorAll('button')].filter(b=>/In forza alla data|Totale su intervallo|Massimali/.test(b.innerText)).map(b=>b.getAttribute('data-col')).join(','));
  T('C18 Query: i pulsanti dei tipi di query come prima', qk.split(',').every(y=>y==='keep') && JSON.stringify(await testi(pg))===JSON.stringify(V.qTesti), qk);
  /* telefono */
  await pg.setViewportSize({width:390,height:800}); await K.vai(pg,'Ott'); const m=await K.misura(pg);
  T('C19 390px: nessuno scorrimento laterale', !m.lato, m.SW+'/'+m.W);
  T('C20 nessun errore di pagina', E.length===0, E.join(' | '));
  await ctx.close(); await br.close(); R.fine();
})();
