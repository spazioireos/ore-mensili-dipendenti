/* Collaudo ver213 (02/12/2026, dati INVENTATI): (1) tolta la capsula «Devi riempire ancora per»; (2) ore dichiarate sulla riga di E),
   «✓ torna» e «✗ non torna» in rosso con quanto manca, casella a 19px; (3) guida «Ore che NON erodono il massimale»; (4) riga
   «Servizio chiuso (non erode)» sotto le celle; (5) linguette dei mesi più visibili e ferme sotto la barra sul computer.
   Confronto con la ver212 congelata. Prima: python3 collaudo/rigenera.py ver212. Poi: NODE_PATH=/opt/node-tools/node_modules node collaudo/ver213.cjs */
const K=require('./a00-comune.cjs'); const R=K.contatore('ver213'); const T=R.T;
const n=s=>parseFloat(String(s).replace(/\./g,'').replace(',','.'));
async function testoCarta(pg,nome){ return (await K.carta(pg,nome).innerText()).replace(/\s+/g,' '); }
const g=(t,re)=>(t.match(re)||[,null])[1];
(async()=>{ const br=await K.chromium.launch();
  // ---- ver212 di confronto
  { const {ctx,pg,E}=await K.apri(br,{w:1280,h:900,ver:'ver212'}); await K.annoA(pg,2026); await K.vai(pg,'Ott');
    const t=await testoCarta(pg,'ALFA PROVA');
    T('Y00 ver212: c\'è la capsula «Devi riempire ancora per»', /Devi riempire ancora per/.test(t));
    await K.carta(pg,'BETA PROVA').locator('input.dich-in').fill('86,5'); await pg.waitForTimeout(300);
    const b=await K.carta(pg,'BETA PROVA').locator('.badge').first().innerText();
    T('Y01 ver212: ore dichiarate che non tornano in ambra «Δ … (mancano ore)»', /Δ -?2,500 \(mancano ore\)/.test(b), b);
    await K.carta(pg,'ALFA PROVA').locator('table.cal tr').nth(2).locator('td').nth(5).locator('.teor-abs').click(); await pg.waitForTimeout(300);
    const t2=await testoCarta(pg,'ALFA PROVA'); R.rif={G:g(t2,/G\) Tot teorico con ER: ([\d.,]+)/),H:g(t2,/H\) Ore che paga il finanziatore \(cedolino \+ erosive\): ([\d.,]+)/)};
    T('Y02 ver212: clic sulla linguetta della MAL del 6 → G e H', R.rif.G==='168,667' && R.rif.H==='168,667', JSON.stringify(R.rif)); await ctx.close(); }
  // ---- ver213, computer
  { const {ctx,pg,E}=await K.apri(br,{w:1280,h:900}); await K.annoA(pg,2026); await K.vai(pg,'Ott');
    T('V00 targhetta', await pg.locator('.app-rev').innerText().then(x=>x.includes((require('fs').readFileSync(__dirname+'/../index.html','utf8').match(/const APP_VER = "(ver\d+)"/)||[])[1])));
    const t=await testoCarta(pg,'ALFA PROVA');
    T('V01 capsula «Devi riempire ancora per» tolta', !/Devi riempire ancora per/.test(t) && await pg.locator('.foot-ancora').count()===0);
    const A=K.carta(pg,'ALFA PROVA'), B=K.carta(pg,'BETA PROVA'), G=K.carta(pg,'GAMMA PROVA');
    await A.locator('input.dich-in').fill('156'); await B.locator('input.dich-in').fill('86,5'); await G.locator('input.dich-in').fill('30'); await pg.waitForTimeout(400);
    const bA=await A.locator('.dich-grp .badge').innerText(), bB=B.locator('.dich-grp .badge'), bG=await G.locator('.dich-grp .badge').innerText();
    T('V02 tornano: «✓ torna» verde accanto alla casella', /✓ torna/.test(bA) && await A.locator('.dich-grp .badge.torna').count()===1, bA);
    T('V03 dichiarate più alte: «✗ non torna: mancano 2,500 h nel Tabellone»', /✗ non torna: mancano 2,500 h nel Tabellone/.test((await bB.innerText()).replace(/\s+/g,' ')), await bB.innerText());
    const col=await bB.evaluate(e=>[getComputedStyle(e).backgroundColor,getComputedStyle(e).borderTopColor,getComputedStyle(e).color]);
    /* ver222 (Christian: «tutto ciò che e' a credito operatore … va in rosso tenue»): «mancano … nel Tabellone» è a credito operatore → rosso tenue. Attesa aggiornata, non aggirata. */
    T('V04 in rosso tenue (a credito operatore, ver222)', col[0]==='rgb(253, 232, 232)' && col[1]==='rgb(241, 153, 153)' && col[2]==='rgb(127, 29, 29)', col.join(' '));
    T('V05 Tabellone più alto: «✗ non torna: nel Tabellone ci sono 51,000 h in più»', /nel Tabellone ci sono 51,000 h in più/.test(bG.replace(/\s+/g,' ')), bG);
    const pos=await A.evaluate(c=>{ const e=c.querySelector('.e-riga .foot-tot'), d=c.querySelector('.e-riga .dich-grp'), i=d.querySelector('.dich-in'), f=c.querySelector('.foot-noner');
      const r=x=>x.getBoundingClientRect(); return {eT:r(e).top,eB:r(e).bottom,dT:r(d).top,dB:r(d).bottom,fT:r(f).top,fs:getComputedStyle(i).fontSize,lfs:getComputedStyle(d.querySelector('label')).fontSize}; });
    T('V06 ore dichiarate sulla riga di E), sopra F)', pos.dT<pos.eB && pos.dB>pos.eT && pos.fT>=pos.dB-1, JSON.stringify(pos));
    /* ver222 (Christian: «Il font delle Ore dichiarate nella cella gialla va più grande (uniforma)»): 22px come il numero di E. Attesa aggiornata. */
    T('V07 casella delle ore dichiarate a 22px (ver222), etichetta 15px', pos.fs==='22px' && pos.lfs==='15px', pos.fs+' '+pos.lfs);
    // guida e riga «Servizio chiuso»
    const gt=(await A.locator('.ero-guida').innerText()).replace(/\s+/g,' ');
    T('V08 guida «Ore che NON erodono il massimale: dove si segnano»', /Ore che NON erodono il massimale: dove si segnano/.test(gt) && /ore lavorate.*erodono sempre/.test(gt) && /Senza ER/.test(gt), gt.slice(0,120));
    const row=A.locator('tr.ero-row'); const caselle=await row.locator('input[type=checkbox]').count();
    T('V09 riga «Servizio chiuso»: caselle solo sotto FERIE 5 e MAL 6, 7', caselle===3 && await row.locator('td').nth(4).locator('input').count()===1 && await row.locator('td').nth(7).locator('input').count()===0, caselle);
    T('V10 numerino non più cliccabile', await A.locator('.teor-abs').first().getAttribute('role')===null);
    await row.locator('td').nth(5).locator('input').check(); await pg.waitForTimeout(300);
    const t3=await testoCarta(pg,'ALFA PROVA'); const nuovo={G:g(t3,/(?:G\) Tot teorico con ER|F2\) Totale con erosioni): ([\d.,]+)/),H:g(t3,/[GH]\) Ore che paga il finanziatore \(cedolino \+ erosive\): ([\d.,]+)/)};
    T('V11 spunta della MAL del 6: G e H come col clic della ver212', nuovo.G===R.rif.G && nuovo.H===R.rif.H, JSON.stringify(nuovo));
    T('V12 il numerino diventa barrato e la casella dice «NON ER»', /no-ero/.test(await A.locator('.teor-abs').nth(1).getAttribute('class')) && /Senza ER/.test(await row.locator('td').nth(5).innerText()));
    await pg.locator('.btn-save').click(); await pg.waitForTimeout(700); const st=await K.statoLS(pg);
    T('V13 col 💾 il dato è lo stesso di prima (rec.ero[6] = false)', st.dati['2026-10'].a.ero && st.dati['2026-10'].a.ero['6']===false, JSON.stringify(st.dati['2026-10'].a.ero));
    await row.locator('td').nth(5).locator('input').uncheck(); await pg.waitForTimeout(300);
    T('V14 spunta tolta: G torna 175,000', g(await testoCarta(pg,'ALFA PROVA'),/(?:G\) Tot teorico con ER|F2\) Totale con erosioni): ([\d.,]+)/)==='175,000');
    // linguette
    const tb=await pg.evaluate(()=>{ const a=document.querySelector('.tab.active'); const cs=getComputedStyle(a); return [cs.backgroundColor,cs.fontSize,document.querySelectorAll('.tabs .tab').length]; });
    T('V15 linguette: 14px, mese aperto giallo', tb[0]==='rgb(253, 224, 71)' && tb[1]==='14px' && tb[2]===16, tb.join(' '));
    const tabsOne=await pg.evaluate(()=>{ const t=[...document.querySelectorAll('.tabs .tab')].map(x=>x.getBoundingClientRect().top); return Math.max(...t)-Math.min(...t); });
    T('V16 a 1280px tutte le linguette su una riga', tabsOne<2, tabsOne);
    await pg.mouse.wheel(0,1500); await pg.waitForTimeout(400);
    const sk=await pg.evaluate(()=>[Math.round(document.querySelector('.tabs').getBoundingClientRect().top),document.querySelector('.app-header').offsetHeight,scrollY]);
    T('V17 scorrendo le linguette restano ferme sotto la barra scura', sk[2]>1000 && Math.abs(sk[0]-sk[1])<=1, sk.join(' '));
    await K.vai(pg,'Dic'); await pg.waitForTimeout(400);
    T('V18 cliccando una linguetta da ferma si cambia mese', /Tabellone Dicembre 2026/.test(await pg.locator('.monthstrip').innerText()));
    T('V19 a 1280px niente scorrimento laterale; 0 errori', await pg.evaluate(()=>document.documentElement.scrollWidth)<=1280 && E.length===0, E.join(' | '));
    await ctx.close(); }
  // ---- festività goduta (dicembre 2025, 8 dicembre)
  { const {ctx,pg,E}=await K.apri(br,{w:1280,h:900}); await K.annoA(pg,2025); await K.vai(pg,'Dic');
    const row=K.carta(pg,'ALFA PROVA').locator('tr.ero-row');
    T('F01 dicembre 2025: casella sotto la festività dell\'8', await row.count()===1 && await row.locator('td').nth(7).locator('input').count()===1);
    const prima=g(await testoCarta(pg,'ALFA PROVA'),/(?:G\) Tot teorico con ER|F2\) Totale con erosioni): ([\d.,]+)/); await row.locator('td').nth(7).locator('input').check(); await pg.waitForTimeout(300);
    const dopo=g(await testoCarta(pg,'ALFA PROVA'),/(?:G\) Tot teorico con ER|F2\) Totale con erosioni): ([\d.,]+)/);
    T('F02 spuntata: G scende della quota della festività (38/6 = 6,333)', Math.abs(n(prima)-n(dopo)-6.333)<0.002, prima+' → '+dopo);
    T('F03 0 errori', E.length===0, E.join(' | ')); await ctx.close(); }
  // ---- telefono
  { const {ctx,pg,E}=await K.apri(br,{w:390,h:844}); await K.annoA(pg,2026); await K.vai(pg,'Ott');
    await pg.mouse.wheel(0,1500); await pg.waitForTimeout(400);
    const r=await pg.evaluate(()=>[Math.round(document.querySelector('.tabs').getBoundingClientRect().top),document.documentElement.scrollWidth]);
    T('T01 a 390px le linguette non restano ferme (scorrono via)', r[0]<0, r[0]);
    T('T02 a 390px niente scorrimento laterale; 0 errori', r[1]<=390 && E.length===0, r[1]+' '+E.join(' | ')); await ctx.close(); }
  await br.close(); R.fine(); })().catch(e=>{ console.error('ERRORE SCRIPT',e); process.exit(1); });
