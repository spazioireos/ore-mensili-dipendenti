/* Collaudo ver239 (16/12/2026, dati INVENTATI). Christian: «il pulsante salva sia in rosso vivo e scritta gialla in alto a dx, ben
   visibile e si schiarisca o diventi grigiolino se non utilizzabile»; «omogeneizza le app collaboratori-dipendenti-titolari … anche le
   etichette devono essere il più possibile uguali». Confronto con la ver238 (python3 collaudo/rigenera.py ver238).
   Uso: node collaudo/ver239.cjs [cartella-png] */
const K=require('./a00-comune.cjs'); const R=K.contatore('ver239'); const T=R.T; const fs=require('fs');
const XLSX=require(__dirname+'/.strumenti/node_modules/xlsx');
const PNG=process.argv[2]||'';
const QUAL=["INSEGNANTE","INSEGNANTE/ISTRUTTORE","TECNICO ESPERTO E/O ISTRUTTORE PER LABORATORI","ASSISTENTE IN AREA SOCIO-EDUCATIVA","ASSISTENTE IN AREA SOCIO-EDUCATIVA / RICREATIVA","ASSISTENTE EDUCATIVO/LUDICO-EDUCATIVO","ASSISTENTE EDUCATIVO E/O ALLA COMUNICAZIONE","ANIMATORE / ASSISTENTE EDUCATIVO","EDUCATORE","COORDINATORE EDUCATIVO / REFERENTE","SUPERVISORE","FORMATORE","IMPIEGATO","IMPIEGATO DI CONCETTO / REFERENTE DI UNITÀ PRODUTTIVA","ADDETTO ALLE PULIZIE","ADDETTO ALLA CUSTODIA","ADDETTO ALLA CUSTODIA E/O ALLA VIGILANZA","ADDETTO AD ATTIVITA' SEGRETARIALI E/O DI CUSTODIA E VIGILANZA"];
const LUOGHI=["ISTITUTO/I SCOLASTICO/I","CENTRO/I DI AGGREGAZIONE","SEDE SOCIETARIA","UFFICIO/I","DOMICILIO PROPRIO","STRUTTURE VARIE SUL TERRITORIO","ALTRO/I LUOGO/I DEL TERRITORIO"];
const LIV=["A1","A2","B1","C1","C2","C3","D1","D2","D3","E1","E2","F1","F2"];
/* seme: GAMMA ha qualifica e ambito scritti prima (fuori elenco), DELTA un livello fuori elenco */
function seme(){ const s=K.statoBase(); const g=s.dipendenti.find(d=>d.id==='c'); g.ana.qualifica='ANIMATORE SENIOR'; g.ana.luogo='PALESTRA COMUNALE'; g.ana.specificaStruttura='CENTRO PROVA';
  s.dipendenti.push({id:'d',nome:'DELTA PROVA',oreSett:20,livello:'Q1',tipoContratto:'indeterminato',dataAssunzione:'01/01/2024',colore:'#FFDDFF',ana:{cognome:'DELTA',nome:'PROVA',qualifica:'EDUCATORE',luogo:'UFFICIO/I'}}); return s; }
/* posto del 💾 nella testata: riga più in alto (per centro verticale) e, in quella riga, il più a destra */
const posto=pg=>pg.evaluate(()=>{ const h=document.querySelector('.app-header'); const hr=h.getBoundingClientRect();
  const it=[...h.children].filter(e=>{ const r=e.getBoundingClientRect(); return r.width>0&&r.height>0&&!e.classList.contains('monthstrip')&&!e.classList.contains('hdr-break')&&!e.classList.contains('spacer'); })
    .map(e=>{ const r=e.getBoundingClientRect(); return {t:(e.innerText||e.className).trim().slice(0,20), cy:(r.top+r.bottom)/2, top:r.top, right:r.right, save:e.classList.contains('btn-save')}; });
  const y0=Math.min(...it.map(x=>x.top)); const riga1=it.filter(x=>x.top<y0+34); const dx=Math.max(...riga1.map(x=>x.right));
  const s=it.find(x=>x.save); return {inRiga1:riga1.some(x=>x.save), piuDx:!!s&&s.right===dx, distBordo:Math.round(hr.right-(s?s.right:0)), riga1:riga1.map(x=>x.t), SW:document.documentElement.scrollWidth, W:document.documentElement.clientWidth}; });
const stile=(pg,sel)=>pg.locator(sel).first().evaluate(b=>{ const c=getComputedStyle(b); return {bg:c.backgroundColor,col:c.color,bd:c.borderTopColor,bw:c.borderTopWidth,fw:c.fontWeight,fs:c.fontSize,h:Math.round(b.getBoundingClientRect().height),rad:c.borderTopLeftRadius,op:c.opacity,sh:c.boxShadow,dis:b.disabled,cur:c.cursor,txt:b.innerText.trim()}; });
const etichette=pg=>pg.locator('.ana-sheet .field > label').allInnerTexts();
const campo=(pg,lbl)=>pg.locator('.ana-sheet .field').filter({has:pg.locator('label',{hasText:new RegExp('^'+lbl.replace(/[()€.\/—?]/g,'\\$&')+'$')})}).first();
const opzioni=sel=>sel.locator('option').allInnerTexts();
const coDet=async(pg,nome)=>{ await K.vai(pg,'costo'); await pg.locator('button',{hasText:nome}).first().click(); await pg.waitForTimeout(500); return (await pg.locator('.co-det').innerText()).replace(/\s+/g,' '); };
(async()=>{ const br=await K.chromium.launch({args:['--no-sandbox']});
  /* ---------- confronto con la ver238 ---------- */
  { const {ctx,pg}=await K.apri(br,{ver:'ver238',w:1280,stato:seme()}); const p=await posto(pg); const s=await stile(pg,'.app-header .btn-save');
    await K.vai(pg,'ana'); await pg.locator('.ana-wrap button',{hasText:'GAMMA PROVA'}).first().click(); await pg.waitForTimeout(400); const et=await etichette(pg);
    T('Y00 ver238 (confronto): 💾 grigio-malva, non l\'ultimo a destra della prima riga; etichette vecchie «Ruolo / qualifica», «Luogo di lavoro»', !p.piuDx && s.bg==='rgb(161, 133, 148)' && et.includes('Ruolo / qualifica') && et.includes('Luogo di lavoro'), JSON.stringify({riga1:p.riga1,bg:s.bg}));
    await ctx.close(); }
  /* ---------- 1) il 💾 della testata ---------- */
  for (const w of [390,768,1024,1280,1500,1700]){ const {ctx,pg,E}=await K.apri(br,{w,h:900,stato:seme()}); const p=await posto(pg);
    T('S01.'+w+' a '+w+'px il 💾 è l\'ultimo a destra della prima riga della testata, niente scorrimento laterale', p.inRiga1 && p.piuDx && p.distBordo<=16 && p.SW<=p.W, JSON.stringify(p));
    if (w===1280||w===390){ const s=await stile(pg,'.app-header .btn-save');
      T('S02.'+w+' non utilizzabile (niente da salvare): grigiolino #e5e7eb, scritta #9ca3af, bordo #cbd5e1, senza ombra, testo «💾 Salva»', s.dis && s.bg==='rgb(229, 231, 235)' && s.col==='rgb(156, 163, 175)' && s.bd==='rgb(203, 213, 225)' && s.sh==='none' && s.op==='1' && s.cur==='default' && s.txt==='💾 Salva', JSON.stringify(s)); }
    await ctx.close(); if(E.length) T('S00.'+w+' errori di pagina', false, E.join('|')); }
  const {ctx,pg,E}=await K.apri(br,{w:1280,h:900,stato:seme()});
  T('N00 targhetta '+K.APPV, new RegExp(K.APPV).test(await pg.locator('.app-rev').innerText()));
  /* ---------- 2) etichette ---------- */
  await K.vai(pg,'ana'); await pg.locator('.ana-wrap button',{hasText:'GAMMA PROVA'}).first().click(); await pg.waitForTimeout(400);
  const et=await etichette(pg);
  T('L01 etichette nuove: «Qualifica / ruolo», «Ambito di lavoro», «Struttura (nome istituto / centro)», «Comune e indirizzo»', ['Qualifica / ruolo','Ambito di lavoro','Struttura (nome istituto / centro)','Comune e indirizzo'].every(x=>et.includes(x)));
  T('L02 etichette vecchie sparite', !['Ruolo / qualifica','Luogo di lavoro','Specifica struttura (nome istituto/centro…)','Ubicazione / indirizzo'].some(x=>et.includes(x)));
  T('L03 restano «Data avvio / assunzione», «Data conclusione / scadenza», «Monte ore settimanali», «Livello di inquadramento»', ['Data avvio / assunzione','Data conclusione / scadenza','Monte ore settimanali','Livello di inquadramento'].every(x=>et.includes(x)));
  /* ---------- 3) tendine ---------- */
  const sQ=campo(pg,'Qualifica / ruolo').locator('select'), sL=campo(pg,'Ambito di lavoro').locator('select'), sV=campo(pg,'Livello di inquadramento').locator('select');
  const oQ=await opzioni(sQ), oL=await opzioni(sL), oV=await opzioni(sV);
  T('D01 «Qualifica / ruolo»: le 18 voci nell\'ordine dato, poi «ALTRO…»', JSON.stringify(oQ)===JSON.stringify(['— seleziona —'].concat(QUAL,['ALTRO…'])), oQ.length+' voci');
  T('D02 «Ambito di lavoro»: le 7 voci nell\'ordine dato, poi «ALTRO…»', JSON.stringify(oL)===JSON.stringify(['— seleziona —'].concat(LUOGHI,['ALTRO…'])), oL.join('|'));
  T('D03 «Livello di inquadramento»: tendina con i 13 livelli CCNL', JSON.stringify(oV)===JSON.stringify(['— seleziona —'].concat(LIV)) && await sV.inputValue()==='C1', oV.join('|'));
  const altQ=campo(pg,'Qualifica / ruolo').locator('input.ana-altro'), altL=campo(pg,'Ambito di lavoro').locator('input.ana-altro');
  T('D04 valore di prima fuori elenco non perso: «ALTRO…» col testo «ANIMATORE SENIOR» / «PALESTRA COMUNALE»', await sQ.inputValue()==='__ALTRO__' && await altQ.inputValue()==='ANIMATORE SENIOR' && await sL.inputValue()==='__ALTRO__' && await altL.inputValue()==='PALESTRA COMUNALE');
  const ci=await campo(pg,'Qualifica / ruolo').evaluate(f=>{ const a=getComputedStyle(f.querySelector('select')), b=getComputedStyle(f.querySelector('input.ana-altro')); return [a.backgroundColor,a.borderTopColor,b.backgroundColor,b.borderTopColor,a.fontSize,b.fontSize]; });
  T('D05 tendina e casella «ALTRO…» gialline col bordo ambra, scritte ≥12,5px', ci[0]==='rgb(255, 253, 231)' && ci[1]==='rgb(245, 158, 11)' && ci[2]==='rgb(255, 253, 231)' && ci[3]==='rgb(245, 158, 11)' && parseFloat(ci[4])>=12.5 && parseFloat(ci[5])>=12.5, ci.join(' '));
  /* il 💾 diventa rosso e giallo dopo una modifica: in testata e nella barra dell'Anagrafica */
  await pg.locator('.ana-wrap button',{hasText:'ALFA PROVA'}).first().click(); await pg.waitForTimeout(400);
  await campo(pg,'Livello di inquadramento').locator('select').selectOption('D2'); await pg.waitForTimeout(300);   /* ALFA da D1 a D2 */
  for (const [nome,sel] of [['testata','.app-header .btn-save'],['barra Anagrafica','.toolbar .btn-save']]){ const s=await stile(pg,sel);
    T('S03 '+nome+': utilizzabile = rosso vivo #e10600, scritta gialla #ffe600, bordo 2px #7f0000, 900, 15px, alto ≥40px, angoli 8px', !s.dis && s.bg==='rgb(225, 6, 0)' && s.col==='rgb(255, 230, 0)' && s.bd==='rgb(127, 0, 0)' && s.bw==='2px' && s.fw==='900' && s.fs==='15px' && s.h>=40 && s.rad==='8px' && s.op==='1' && s.cur==='pointer', JSON.stringify(s)); }
  if (PNG){ fs.mkdirSync(PNG,{recursive:true}); await pg.evaluate(()=>window.scrollTo(0,0)); await pg.locator('.app-header').screenshot({path:PNG+'/dip239-testata-1280.png'}); }
  /* ALTRO… nuovo e voce dell'elenco: BETA */
  await pg.locator('.ana-wrap button',{hasText:'BETA PROVA'}).first().click(); await pg.waitForTimeout(400);
  const bQ=campo(pg,'Qualifica / ruolo').locator('select'); await bQ.selectOption('__ALTRO__'); await pg.waitForTimeout(200);
  const bAlt=campo(pg,'Qualifica / ruolo').locator('input.ana-altro');
  T('D06 scegliendo «ALTRO…» compare la casella di testo, vuota', await bAlt.count()===1 && await bAlt.inputValue()==='');
  await bAlt.fill('MEDIATORE CULTURALE'); await campo(pg,'Ambito di lavoro').locator('select').selectOption('DOMICILIO PROPRIO'); await pg.waitForTimeout(200);
  T('D07 scrivendo «MEDIATORE CULTURALE» resta «ALTRO…» con il testo', await bQ.inputValue()==='__ALTRO__' && await bAlt.inputValue()==='MEDIATORE CULTURALE');
  /* DELTA: livello fuori elenco */
  await pg.locator('.ana-wrap button',{hasText:'DELTA PROVA'}).first().click(); await pg.waitForTimeout(400);
  const dV=campo(pg,'Livello di inquadramento').locator('select'); const oD=await opzioni(dV);
  T('D08 livello fuori elenco («Q1»): resta scelto come voce in più, non si perde', await dV.inputValue()==='Q1' && oD[oD.length-1]==='Q1' && oD.length===15, oD.join('|'));
  T('D09 voci dell\'elenco salvate prima («EDUCATORE», «UFFICIO/I»): scelte nella tendina, niente casella di testo', await campo(pg,'Qualifica / ruolo').locator('select').inputValue()==='EDUCATORE' && await campo(pg,'Ambito di lavoro').locator('select').inputValue()==='UFFICIO/I' && await campo(pg,'Qualifica / ruolo').locator('input.ana-altro').count()===0);
  /* trasformazione: «Nuovo livello» è una tendina */
  await pg.locator('.ana-wrap button',{hasText:'GAMMA PROVA'}).first().click(); await pg.waitForTimeout(400);
  await pg.getByRole('button',{name:'+ Aggiungi trasformazione'}).click(); await pg.waitForTimeout(200);
  const tSel=pg.locator('.ana-sheet select').filter({has:pg.locator('option[value="F2"]')}).last(); const oT=await opzioni(tSel);
  T('D10 «Nuovo livello» della trasformazione: tendina «—» + 13 livelli', JSON.stringify(oT)===JSON.stringify(['—'].concat(LIV)), oT.join('|'));
  await pg.getByRole('button',{name:'✔ Aggiungi'}).first().click(); await pg.waitForTimeout(200);
  T('D11 trasformazione vuota ancora rifiutata col motivo (regole invariate)', /Compila almeno|Scegli un mese/.test(await pg.locator('.ana-sheet').innerText()));
  await tSel.selectOption('E1'); await pg.getByRole('button',{name:'✔ Aggiungi'}).first().click(); await pg.waitForTimeout(300);
  T('D12 trasformazione con livello E1 registrata', /E1/.test((await pg.locator('.ana-sheet').innerText()).split('Trasformazioni registrate')[1]||''));
  if (PNG){ await pg.locator('.ana-wrap button',{hasText:'BETA PROVA'}).first().click(); await pg.waitForTimeout(400);
    const sez=pg.locator('.ana-sheet > div').filter({has:pg.locator('label',{hasText:'Qualifica / ruolo'})}).first(); await sez.screenshot({path:PNG+'/dip239-anagrafica-contratto-1280.png'});
    const sez2=pg.locator('.ana-sheet > div').filter({has:pg.locator('label',{hasText:'Ambito di lavoro'})}).first(); await sez2.screenshot({path:PNG+'/dip239-anagrafica-ambito-1280.png'}); }
  /* 💾 e archivio */
  T('A01 prima del 💾 l\'archivio non cambia', (await K.statoLS(pg)).dipendenti.find(d=>d.id==='a').livello==='D1');
  await pg.locator('.app-header .btn-save').click(); await pg.waitForTimeout(600);
  const st=await K.statoLS(pg); const dA=st.dipendenti.find(d=>d.id==='a'), dB=st.dipendenti.find(d=>d.id==='b'), dC=st.dipendenti.find(d=>d.id==='c'), dD=st.dipendenti.find(d=>d.id==='d');
  T('A02 col 💾: livello «D2» (stringa, come prima), «MEDIATORE CULTURALE», «DOMICILIO PROPRIO», trasformazione E1', dA.livello==='D2' && dC.livello==='C1' && dB.ana.qualifica==='MEDIATORE CULTURALE' && dB.ana.luogo==='DOMICILIO PROPRIO' && (dC.trasformazioni||[]).some(t=>t.livello==='E1'), JSON.stringify([dA.livello,dC.livello,dB.ana.qualifica,dB.ana.luogo,dC.trasformazioni]));
  T('A03 valori fuori elenco intatti in archivio (GAMMA, DELTA)', dC.ana.qualifica==='ANIMATORE SENIOR' && dC.ana.luogo==='PALESTRA COMUNALE' && dD.livello==='Q1' && dD.ana.qualifica==='EDUCATORE');
  const s3=await stile(pg,'.app-header .btn-save'); T('S04 dopo il 💾 il pulsante torna grigiolino e spento', s3.dis && s3.bg==='rgb(229, 231, 235)');
  await pg.reload({waitUntil:'domcontentloaded'}); await pg.waitForTimeout(800); await K.entraPin(pg,'1234'); await K.vai(pg,'ana'); await pg.locator('.ana-wrap button',{hasText:'BETA PROVA'}).first().click(); await pg.waitForTimeout(400);
  T('A04 ricaricando: «ALTRO…» col testo «MEDIATORE CULTURALE» e «DOMICILIO PROPRIO»', await campo(pg,'Qualifica / ruolo').locator('select').inputValue()==='__ALTRO__' && await campo(pg,'Qualifica / ruolo').locator('input.ana-altro').inputValue()==='MEDIATORE CULTURALE' && await campo(pg,'Ambito di lavoro').locator('select').inputValue()==='DOMICILIO PROPRIO');
  /* Costo orario: barra e livello letto come prima */
  await K.vai(pg,'costo'); const sc=await stile(pg,'.toolbar .btn-save');
  T('S05 barra del Costo orario: 💾 grigiolino quando non c\'è niente da salvare', sc.dis && sc.bg==='rgb(229, 231, 235)' && sc.col==='rgb(156, 163, 175)', JSON.stringify(sc));
  const cA=await coDet(pg,'ALFA PROVA');
  { const s=seme(); s.dipendenti.find(d=>d.id==='a').livello='D2'; const r=await K.apri(br,{ver:'ver238',w:1280,h:900,stato:s}); const vA=await coDet(r.pg,'ALFA PROVA');
    T('C01 Costo orario di ALFA con livello D2 scelto dalla tendina = ver238 con D2 scritto a mano', cA===vA, cA===vA?cA.slice(0,140):('\nN '+cA+'\nV '+vA)); await r.ctx.close(); }
  for (const nome of ['ALFA PROVA','BETA PROVA','GAMMA PROVA']){ const a=await K.apri(br,{ver:'ver238',w:1280,h:900}); const b=await K.apri(br,{w:1280,h:900});
    const x=await coDet(a.pg,nome), y=await coDet(b.pg,nome); T('C02 Costo orario di '+nome+' identico alla ver238', x===y && x.length>50, y.slice(0,90)); await a.ctx.close(); await b.ctx.close(); }
  /* Excel dell'Anagrafica: intestazioni nuove */
  await K.vai(pg,'ana'); const dl=await K.scarica(pg,()=>pg.locator('.toolbar').getByRole('button',{name:'📊 Esporta Excel'}).click(),30000);
  let hdr=[]; if(dl){ const wb=XLSX.readFile(dl.f); wb.SheetNames.forEach(sn=>XLSX.utils.sheet_to_json(wb.Sheets[sn],{header:1}).forEach(r=>r.forEach(v=>{ if(typeof v==='string') hdr.push(v); }))); }
  T('X01 Excel dell\'Anagrafica: intestazioni «QUALIFICA / RUOLO», «AMBITO DI LAVORO», «STRUTTURA (NOME ISTITUTO / CENTRO)», «COMUNE E INDIRIZZO»; valori salvati presenti', ['QUALIFICA / RUOLO','AMBITO DI LAVORO','STRUTTURA (NOME ISTITUTO / CENTRO)','COMUNE E INDIRIZZO','MEDIATORE CULTURALE','PALESTRA COMUNALE','D2'].every(x=>hdr.includes(x)) && !hdr.includes('RUOLO / QUALIFICA'), dl?dl.nome:'niente');
  T('E01 0 errori di pagina', E.length===0, E.join(' | '));
  await ctx.close();
  /* telefono: Anagrafica con le tendine dentro lo schermo */
  { const r=await K.apri(br,{w:390,h:900,stato:seme()}); await K.vai(r.pg,'ana'); await r.pg.locator('.ana-wrap button',{hasText:'GAMMA PROVA'}).first().click(); await r.pg.waitForTimeout(400);
    const m=await K.misura(r.pg); const rr=await campo(r.pg,'Qualifica / ruolo').locator('select').evaluate(e=>e.getBoundingClientRect().right);
    T('M01 390px, Anagrafica: niente scorrimento laterale, la tendina della qualifica dentro lo schermo', !m.lato && rr<=390, m.SW+' / '+Math.round(rr));
    T('M02 390px: zero errori di pagina', r.E.length===0, r.E.join('|')); await r.ctx.close(); }
  await br.close(); R.fine();
})().catch(e=>{ console.error(e); process.exit(1); });
