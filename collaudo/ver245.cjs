/* Collaudo ver245 (19/12/2026, dati INVENTATI). Christian: «Per i pulsanti tortora usa delle iconcine carine di fianco al nome, se possibile.» → «Nu* online e main».
   Icone colorate accanto ai nomi dei pulsanti tortora fuori dalle griglie (colIcona). Confronto con la ver244 (banco: bash collaudo/prepara-banco.sh ver244)
   su Tabellone, Riepiloghi, Anagrafica, Costo orario, Query. Uso: node collaudo/ver245.cjs */
const K=require('./a00-comune.cjs'); const R=K.contatore('ver245'); const T=R.T;
const norm=t=>t.replace(/[\u2190-\u21ff\u2300-\u23ff\u25a0-\u27bf\u2900-\u29ff\u2b00-\u2bff\ufe0f]|[\u{1F300}-\u{1FAFF}]/gu,'').replace(/^\+\s/,'').replace(/\s+/g,' ').trim();
const snap=pg=>pg.evaluate(()=>({sw:document.documentElement.scrollWidth,b:[...document.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>{const s=getComputedStyle(b);
  return {t:b.innerText.replace(/\s+/g,' ').trim(),k:b.getAttribute('data-col'),bg:s.backgroundColor,co:s.color,g:!!b.closest('table,.grid-wrap')};})}));
const VISTE=['Ott','rep','ana','costo','query'];
async function giro(br,ver,w){ const o=ver?{ver,w}:{w}; const {ctx,pg,E}=await K.apri(br,o); pg._risposta=false; const r={};
  for(const v of VISTE){ await K.vai(pg,v); await pg.waitForTimeout(300); r[v]=await snap(pg); }
  r.E=E; r.pg=pg; r.ctx=ctx; return r; }
(async()=>{ const br=await K.chromium.launch({args:['--no-sandbox']});
  for(const W of [1500,390]){
    const A=await giro(br,'ver244',W); await A.ctx.close(); const B=await giro(br,null,W);
    if(W===1500) T('N00 targhetta '+K.APPV, new RegExp(K.APPV).test(await B.pg.locator('.app-rev').innerText()));
    let tutti=[];
    /* ver249: il secondo report per le paghe è un pulsante in più (ver249.cjs): qui si toglie prima del confronto */
    for(const v of VISTE){ const a=A[v].b.filter(x=>!/Report PDF A4 per le paghe/.test(x.t)),b=B[v].b.filter(x=>!/Report paghe: straordinari|straordinari (spalmati|a inizio settimana)|Residui ferie e permessi al 31\/12 \(tutti\)|Carica prospetto ferie \(PDF\)/.test(x.t));   /* ver257: pulsante nuovo accanto al TFR, tolto dal confronto (aggiornato, non aggirato) */   /* ver251: i tre report per le paghe hanno nomi nuovi: si tolgono dal confronto */
      const ug=b.length===a.length && b.every((x,i)=>norm(x.t)===norm(a[i].t));
      T('I02-'+v+'-'+W+' '+v+': stessi pulsanti della ver244 salvo le icone', ug, b.length+'/'+a.length);
      const col=b.every((x,i)=>a[i] && x.bg===a[i].bg && x.co===a[i].co && x.k===a[i].k);
      T('I03-'+v+'-'+W+' '+v+': stessi colori e stesso tipo di ogni pulsante', col, b.filter((x,i)=>!a[i]||x.bg!==a[i].bg||x.k!==a[i].k).map(x=>x.t).slice(0,4).join(' ; '));
      const camb=b.filter((x,i)=>a[i]&&x.t!==a[i].t); tutti=tutti.concat(camb.map(x=>x.t));
      T('I04-'+v+'-'+W+' '+v+': cambiano solo i tortora fuori dalle griglie', camb.every(x=>x.k==='alt'&&!x.g), camb.length+': '+camb.slice(0,5).map(x=>x.t).join(' · '));
      T('I05-'+v+'-'+W+' '+v+': larghezza della pagina identica', A[v].sw===B[v].sw, A[v].sw+'→'+B[v].sw);
    }
    if(W===1500){
      T('I06 esempi di icone', tutti.length>0, [...new Set(tutti)].slice(0,10).join(' · '));
      await K.vai(B.pg,'Ott'); const t1=(await snap(B.pg)).b.map(x=>x.t); await K.vai(B.pg,'ana'); await K.vai(B.pg,'Ott'); await B.pg.waitForTimeout(300); const t2=(await snap(B.pg)).b.map(x=>x.t);
      T('I07 nessuna icona doppia dopo un ridisegno (Tabellone → Anagrafica → Tabellone)', JSON.stringify(t1)===JSON.stringify(t2), t2.length+' pulsanti');
      const prima=JSON.stringify((await K.statoLS(B.pg)).dati['2026-10']);
      await B.pg.locator('button',{hasText:'Svuota mese'}).first().click(); await B.pg.waitForTimeout(400); await K.conferma(B.pg,false);
      T('I08 «🗑 Svuota mese» chiede ancora conferma e annullando i dati restano', JSON.stringify((await K.statoLS(B.pg)).dati['2026-10'])===prima);
    } else T('I09 390px: nessuno scorrimento laterale nel Tabellone', B.Ott.sw<=390, B.Ott.sw);
    T('I10-'+W+' nessun errore di pagina (ver244 e ver245)', A.E.length+B.E.length===0, A.E.concat(B.E).join(' | '));
    await B.ctx.close(); }
  await br.close(); R.fine();
})();
