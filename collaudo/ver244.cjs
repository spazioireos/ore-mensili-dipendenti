/* Collaudo ver244 (18/12/2026, dati INVENTATI). Christian: «Annulla, se presente, sia sempre morello». Ogni pulsante con «Annulla» nella scritta
   è morello #5b2a6b con scritta gialla #ffe600 (come «Annulla» della ver242). Solo colori. Confronto con la ver243
   (banco: bash collaudo/prepara-banco.sh ver243). Uso: node collaudo/ver244.cjs [cartella-png]    ver245: le icone dei pulsanti tortora si tolgono prima del confronto (aggiornato, non aggirato). */
const K=require('./a00-comune.cjs'); const R=K.contatore('ver244'); const T=R.T;
const PNG=process.argv[2]||'';
const TORT='rgb(216, 205, 176)', MOR='rgb(91, 42, 107)', GIALLO='rgb(255, 230, 0)';
const st=loc=>loc.first().evaluate(b=>{ const c=getComputedStyle(b); return {bg:c.backgroundColor,co:c.color,fw:c.fontWeight,w:Math.round(b.getBoundingClientRect().width),col:b.getAttribute('data-col')}; });
const btn=(pg,txt,sel)=>pg.locator((sel||'')+' button',{hasText:txt});
const testi=pg=>pg.evaluate(()=>[...document.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>b.innerText.replace(/[\u2190-\u21ff\u2300-\u23ff\u25a0-\u27bf\u2900-\u29ff\u2b00-\u2bff\ufe0f]|[\u{1F300}-\u{1FAFF}]/gu,'').replace(/^\s*\+\s/,'').replace(/\s+/g,' ').trim())).then(l=>l.filter(x=>!/Report PDF A4 per le paghe|Report paghe: straordinari|straordinari \((spalmati|a inizio settimana)\)/.test(x)));
const colori=pg=>pg.evaluate(()=>[...document.querySelectorAll('button')].filter(b=>b.offsetParent && !/Annulla/.test(b.innerText)).map(b=>b.innerText.replace(/[\u2190-\u21ff\u2300-\u23ff\u25a0-\u27bf\u2900-\u29ff\u2b00-\u2bff\ufe0f]|[\u{1F300}-\u{1FAFF}]/gu,'').replace(/^\s*\+\s/,'').replace(/\s+/g,' ').trim()+'='+getComputedStyle(b).backgroundColor)).then(l=>l.filter(x=>!/Report PDF A4 per le paghe|Report paghe: straordinari|straordinari \((spalmati|a inizio settimana)\)/.test(x)));
function lum(rgb){ const v=rgb.match(/\d+/g).slice(0,3).map(x=>{ x=x/255; return x<=0.03928?x/12.92:Math.pow((x+0.055)/1.055,2.4); }); return 0.2126*v[0]+0.7152*v[1]+0.0722*v[2]; }
const contr=(a,b)=>{ const x=lum(a),y=lum(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); };
async function excelModal(pg){ await btn(pg,'Excel','.app-header').first().click(); await pg.waitForTimeout(400); }
/* ver251: i tre report per le paghe (rinominati nella ver251, due aggiunti nelle ver249/250) restano fuori dal confronto con la ver243, come in ver243.cjs e ver245.cjs (attesa aggiornata, non aggirata) */
(async()=>{ const br=await K.chromium.launch({args:['--no-sandbox']});
  const V={};
  { const {ctx,pg}=await K.apri(br,{ver:'ver243',w:1500}); pg._risposta=false;
    await K.vai(pg,'Ott'); V.tab=await testi(pg); V.tabCol=await colori(pg);
    await excelModal(pg); V.exAnn=await st(btn(pg,'Annulla','.modal')); V.exCol=await colori(pg); await btn(pg,'Annulla','.modal').first().click(); await pg.waitForTimeout(300);
    T('Y00 ver243 (confronto): «Annulla» della finestra Excel tortora', V.exAnn.bg===TORT, V.exAnn.bg);
    await K.vai(pg,'ana'); V.ana=await testi(pg); V.anaCol=await colori(pg);
    await ctx.close(); }
  const {ctx,pg,E}=await K.apri(br,{w:1500}); pg._risposta=false;
  T('N00 targhetta '+K.APPV, new RegExp(K.APPV).test(await pg.locator('.app-rev').innerText()));
  await K.vai(pg,'Ott');
  T('N01 Tabellone: stesse scritte dei pulsanti della ver243', JSON.stringify(await testi(pg))===JSON.stringify(V.tab), (await testi(pg)).length+' pulsanti');
  const tc=await colori(pg);
  T('C01 Tabellone: tutti gli altri pulsanti con gli stessi colori della ver243', JSON.stringify(tc)===JSON.stringify(V.tabCol), tc.filter((x,i)=>x!==V.tabCol[i]).join(' ; ')||'nessuna differenza');
  await excelModal(pg); const ea=await st(btn(pg,'Annulla','.modal')), ec=await colori(pg);
  T('C02 finestra «📊 Excel»: «Annulla» morello con scritta gialla in grassetto', ea.bg===MOR && ea.co===GIALLO && ea.fw==='800' && ea.col==='ann', ea.bg+' '+ea.co+' '+ea.fw);
  T('C03 finestra «📊 Excel»: «Annulla» largo come prima (±1px), gli altri pulsanti con gli stessi colori', Math.abs(ea.w-V.exAnn.w)<=1 && JSON.stringify(ec)===JSON.stringify(V.exCol), ea.w+'/'+V.exAnn.w);
  if(PNG) await pg.screenshot({path:PNG+'/dip244-excel-1500.png'});
  await btn(pg,'Annulla','.modal').first().click(); await pg.waitForTimeout(300);
  T('C04 «Annulla» chiude ancora la finestra', await pg.locator('.overlay .modal').count()===0);
  await btn(pg,'Compila').first().click(); await pg.waitForTimeout(400);
  const ca=await st(btn(pg,'Annulla','.modal'));
  T('C05 finestra «⚡ Compila veloce»: «Annulla» morello con scritta gialla', ca.bg===MOR && ca.co===GIALLO, ca.bg);
  await btn(pg,'Annulla','.modal').first().click(); await pg.waitForTimeout(300);
  const prima=JSON.stringify((await K.statoLS(pg)).dati['2026-10']);
  await btn(pg,'Svuota mese').first().click(); await pg.waitForTimeout(400);
  const sa=await st(btn(pg,'Annulla','.modal')), se=await st(pg.locator('.overlay .modal .modal-actions button').last());
  T('C06 conferma «🗑 Svuota mese»: «Annulla» morello, il pulsante che svuota resta rosso #960018', sa.bg===MOR && se.bg==='rgb(150, 0, 24)', sa.bg+' · '+se.bg);
  await K.conferma(pg,false);
  T('C07 annullando, i dati del mese restano', JSON.stringify((await K.statoLS(pg)).dati['2026-10'])===prima);
  T('C08 contrasto: giallo su morello ≥ 4,5', contr(MOR,GIALLO)>=4.5, contr(MOR,GIALLO).toFixed(2));
  await K.vai(pg,'ana');
  T('N02 Anagrafica: stesse scritte e stessi colori della ver243', JSON.stringify(await testi(pg))===JSON.stringify(V.ana) && JSON.stringify(await colori(pg))===JSON.stringify(V.anaCol));
  await pg.locator('.ana-wrap button',{hasText:'BETA PROVA'}).first().click(); await pg.waitForTimeout(500);
  await btn(pg,'Aggiungi proroga').first().click(); await pg.waitForTimeout(300);
  const pa=await st(btn(pg,'Annulla','.form-agg-fondo'));
  T('C09 modulo «+ Aggiungi proroga»: «Annulla» morello con scritta gialla, esattamente come prima (data-col keep)', pa.bg===MOR && pa.co===GIALLO && pa.col==='keep', pa.bg+' '+pa.col);
  await pg.setViewportSize({width:390,height:800}); await K.vai(pg,'Ott'); const m=await K.misura(pg);
  T('C10 390px: nessuno scorrimento laterale', !m.lato, m.SW+'/'+m.W);
  T('C11 nessun errore di pagina', E.length===0, E.join(' | '));
  await ctx.close(); await br.close(); R.fine();
})();
