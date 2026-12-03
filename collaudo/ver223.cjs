/* Collaudo ver223 (03/12/2026, dati INVENTATI): semaforo del riquadro «Tetto annuo» — verde ancora disponibili, AMBRA quasi finito,
   ROSSO superato (prima: quasi finito rosso pieno, superato verde acqua). Gli altri riquadri e i numeri identici alla ver222.
   Prima: python3 collaudo/rigenera.py ver222. Poi: NODE_PATH=/opt/node-tools/node_modules node collaudo/ver223.cjs [cartella-png] */
const K=require('./a00-comune.cjs'); const R=K.contatore('ver223'); const T=R.T; const PNG=process.argv[2];
async function caso(br,ore,ver,w){ const st=K.statoBase(); st.dipendenti[0].tettiAnnui[0].ore=ore;
  const o=await K.apri(br,{w:w||1280,h:900,stato:st,ver}); await K.annoA(o.pg,2026); await K.vai(o.pg,'Ott'); o.C=K.carta(o.pg,'ALFA PROVA'); return o; }
const leggi=(C)=>C.evaluate(c=>{ const b=[...c.querySelectorAll('.cong')].find(x=>/Tetto annuo/.test(x.querySelector('.cong-head')?.innerText||'')); if(!b) return null;
  const g=e=>getComputedStyle(e); return {cls:b.className, box:g(b).backgroundColor, st:g(b.querySelector('.cong-status')).backgroundColor, ch:g(b.querySelector('.cong-chip.strong')).backgroundColor,
    txt:b.querySelector('.cong-status').innerText.trim(), num:b.querySelector('.cong-chip.strong').innerText.replace(/\s+/g,' ')}; });
const altri=(C)=>C.evaluate(c=>[...c.querySelectorAll('.cong')].filter(x=>!/Tetto annuo/.test(x.querySelector('.cong-head')?.innerText||'')).map(b=>[...b.querySelectorAll('.cong-chip,.cong-status')].map(e=>{const g=getComputedStyle(e);return e.innerText.replace(/\s+/g,' ')+'|'+g.backgroundColor+'|'+g.color;}).join(';')).join('##'));
(async()=>{ const br=await K.chromium.launch();
  const casi=[['V01 ancora disponibili (500)','500','rgb(21, 128, 61)',/ancora disponibili/i],['V02 quasi finito (380)','380','rgb(180, 83, 9)',/quasi finito/i],['V03 superato (300)','300','rgb(185, 28, 28)',/superato/i]];
  for(const [id,ore,col,re] of casi){ const n=await caso(br,ore), v=await caso(br,ore,'ver222');
    const a=await leggi(n.C), b=await leggi(v.C);
    T(id+': cartellino e «Restano» '+col, a&&a.st===col&&a.ch===col&&re.test(a.txt), JSON.stringify(a));
    T(id+': numeri e testi identici alla ver222', a&&b&&a.num===b.num&&a.txt===b.txt, a&&b&&(a.num+' / '+b.num));
    T(id+': gli altri riquadri identici alla ver222', (await altri(n.C))===(await altri(v.C)));
    if(id.startsWith('V02')) T('V02b ver222: quasi finito era rosso pieno', b.st==='rgb(185, 28, 28)', b.st);
    if(id.startsWith('V03')) T('V03b ver222: superato era verde acqua', b.st==='rgb(13, 148, 136)', b.st);
    T(id+': nessun errore', n.E.length===0, n.E.join('|'));
    if(PNG){ const bx=n.C.locator('.cong').filter({hasText:'Tetto annuo'}).first(); await bx.scrollIntoViewIfNeeded(); await bx.screenshot({path:PNG+'/tetto-'+id.slice(0,3)+'.png'}); }
    await n.ctx.close(); await v.ctx.close(); }
  { const o=await caso(br,'300',undefined,390); const sw=await o.pg.evaluate(()=>document.documentElement.scrollWidth); T('V04 a 390px niente scorrimento laterale', sw<=390, sw); await o.ctx.close(); }
  await br.close(); R.fine(); })().catch(e=>{ console.error('ERRORE SCRIPT',e); process.exit(1); });
