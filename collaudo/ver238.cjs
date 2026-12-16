/* ver238 — Excel nello standard A4 del §10.9 (ExcelJS): Excel del mese, Costo orario, Riepiloghi, Anagrafica, Query (5).
   Confronto con la ver237 (banco: python3 rigenera.py ver237): tutti i numeri e le scritte della ver237 ci sono ancora;
   impostazioni di stampa (A4, una pagina in larghezza, intestazione ripetuta); LibreOffice → PDF in A4. Dati INVENTATI.
   Uso: node collaudo/ver238.cjs [cartella-png] */
const K=require('./a00-comune.cjs'); const R=K.contatore('ver238'); const T=R.T; const fs=require('fs'), path=require('path');
const XLSX=require(__dirname+'/.strumenti/node_modules/xlsx'); const EJ=require('/home/user/rendicontazione-usoint/collaudo/comune/.strumenti/node_modules/exceljs');
const PNG=process.argv[2]||'';
const gma=d=>String(d.getUTCDate()).padStart(2,'0')+'/'+String(d.getUTCMonth()+1).padStart(2,'0')+'/'+d.getUTCFullYear();
function valori(f){ const wb=XLSX.readFile(f,{cellDates:true}); const n=[], s=[];
  wb.SheetNames.forEach(sn=>XLSX.utils.sheet_to_json(wb.Sheets[sn],{header:1,raw:true}).forEach(r=>r.forEach(v=>{ if(v==null||v==='') return; if(typeof v==='number') n.push(Math.round(v*1000)/1000); else if(v instanceof Date) s.push(gma(v)); else String(v).split('\n').forEach(x=>{ x=x.trim(); if(x) s.push(x); }); })));
  return {n,s,fogli:wb.SheetNames}; }
const contiene=(A,B)=>{ const m={}; B.forEach(x=>m[x]=(m[x]||0)+1); const manca=[]; A.forEach(x=>{ if(m[x]) m[x]--; else manca.push(x); }); return manca; };
async function stampa(f){ const wb=new EJ.Workbook(); await wb.xlsx.readFile(f); return wb.worksheets.map(ws=>({nome:ws.name, a4:ws.pageSetup.paperSize===9, w1:ws.pageSetup.fitToWidth===1&&ws.pageSetup.fitToPage, rip:!!ws.pageSetup.printTitlesRow, pie:/Pagina &P di &N/.test((ws.headerFooter||{}).oddFooter||''), autore:wb.creator})); }
function pdf(f){ const d=path.join(K.OUT,'pdf238'); fs.mkdirSync(d,{recursive:true}); K.sh('cd '+JSON.stringify(d)+' && timeout 120 soffice --headless --convert-to pdf '+JSON.stringify(f)+' >/dev/null 2>&1');
  const p=path.join(d,path.basename(f).replace(/\.xlsx$/,'.pdf')); if(!fs.existsSync(p)) return null; const info=K.sh('pdfinfo '+JSON.stringify(p)); return {p, pag:+(/Pages:\s+(\d+)/.exec(info)||[0,0])[1], a4:/\(A4\)/.test(info), txt:K.sh('pdftotext -layout '+JSON.stringify(p)+' -')}; }
async function tutti(ver){ const br=await K.chromium.launch({args:['--no-sandbox']}); const {ctx,pg,E}=await K.apri(br,{ver}); const o={};
  await K.vai(pg,'Ott');
  await pg.getByRole('button',{name:'📊 Excel',exact:true}).click(); await pg.waitForTimeout(400); const s=pg.locator('.modal select'); await s.nth(0).selectOption('10'); await s.nth(1).selectOption('2026');
  o.mese=await K.scarica(pg,()=>pg.locator('.modal .modal-actions button').last().click(),30000);
  await K.vai(pg,'rep'); o.riep=await K.scarica(pg,()=>pg.getByRole('button',{name:'📊 Esporta riepiloghi (Excel)'}).click(),30000);
  await K.vai(pg,'ana'); o.ana=await K.scarica(pg,()=>pg.locator('.toolbar').getByRole('button',{name:'📊 Esporta Excel'}).click(),30000);
  await K.vai(pg,'costo'); o.costo=await K.scarica(pg,()=>pg.getByRole('button',{name:'📊 Esporta Excel'}).first().click(),30000);
  await K.vai(pg,'query');
  const q=async(mode,prep)=>{ await pg.getByRole('button',{name:mode}).click(); await pg.waitForTimeout(400); if(prep) await prep(); return await K.scarica(pg,()=>pg.getByRole('button',{name:'⬇️ Esporta Excel'}).first().click(),30000); };
  o.qForza=await q('📅 In forza alla data',async()=>{ const i=pg.locator('.content input[placeholder="gg/mm/aaaa"]'); if(await i.count()){ await i.first().fill('15/10/2026'); await pg.waitForTimeout(300);} });
  o.qTot=await q('➕ Totale su intervallo',async()=>{ const i=pg.locator('.content input[placeholder="gg/mm/aaaa"]'); await i.nth(0).fill('01/10/2026'); await i.nth(1).fill('31/10/2026'); await pg.waitForTimeout(300); });
  o.qMov=await q("🔄 Movimenti nell'anno");
  o.qStr=await q('⚡ Straordinario');
  o.qFer=await q('🏖️ Ferie da smaltire');
  if(PNG && ver==='dip'){ o.pg=pg; o.br=br; o.E=E; return o; }
  o.E=E; await br.close(); return o; }
(async()=>{
  const V=await tutti('ver237'), N=await tutti('dip');
  const nomi={mese:'Excel del mese',riep:'Riepiloghi',ana:'Anagrafica',costo:'Costo orario',qForza:'Query in forza',qTot:'Query totale',qMov:'Query movimenti',qStr:'Query straordinario',qFer:'Query ferie'};
  for(const k of Object.keys(nomi)){
    const a=V[k], b=N[k];
    T('X-'+k+' '+nomi[k]+': si scarica con le due versioni, stesso nome salvo la versione', a&&b&&a.nome.replace(/ver237/,'verX').replace(/\d{2}\.\d{2}\.xlsx$/,'')===b.nome.replace(new RegExp(K.APPV),'verX')   /* ver239: versione letta dal file (aggiornata, non aggirata) */.replace(/\d{2}\.\d{2}\.xlsx$/,''), (a&&a.nome)+' → '+(b&&b.nome));
    if(!a||!b) continue;
    const A=valori(a.f), B=valori(b.f);
    /* ver239: le quattro etichette dell'Anagrafica cambiate da Christian (anche intestazioni dell'Excel) si riportano a quelle di prima. Aggiornato, non aggirato. */
    const v239=x=>x.replace(/^QUALIFICA \/ RUOLO$/,'RUOLO / QUALIFICA').replace(/^AMBITO DI LAVORO$/,'LUOGO DI LAVORO').replace(/^STRUTTURA \(NOME ISTITUTO \/ CENTRO\)$/,'SPECIFICA STRUTTURA (NOME ISTITUTO/CENTRO…)').replace(/^COMUNE E INDIRIZZO$/,'UBICAZIONE / INDIRIZZO');
    const v239b=x=>(k==='costo'||k==='qForza') ? x.replace(/^MONTE ORE SETTIMANALI$/,'ORE SETT.').replace(/^LIVELLO DI INQUADRAMENTO$/,'LIVELLO').replace(/^DATA AVVIO \/ ASSUNZIONE$/,'DATA ASSUNZIONE') : x;   /* ver239: intestazioni comuni nel Costo orario e nella Query «In forza» */
    const mn=contiene(A.n,B.n), ms=contiene(A.s.map(x=>x.replace(/\s+/g,' ')),B.s.map(x=>v239b(v239(x.replace(/\s+/g,' ')))));
    T('N-'+k+' '+nomi[k]+': tutti i numeri della ver237 ci sono ancora ('+A.n.length+')', mn.length===0, 'mancano '+mn.length+': '+mn.slice(0,6).join(' '));
    T('S-'+k+' '+nomi[k]+': tutte le scritte della ver237 ci sono ancora ('+A.s.length+')', ms.length===0, 'mancano '+ms.length+': '+ms.slice(0,4).join(' | '));
    const st=await stampa(b.f);
    T('P-'+k+' '+nomi[k]+': A4, una pagina in larghezza, intestazione ripetuta, «Pagina N di M», autore Christian ('+st.length+' fogli)', st.length&&st.every(x=>x.a4&&x.w1&&x.rip&&x.pie&&x.autore==='Christian'), JSON.stringify(st.filter(x=>!(x.a4&&x.w1&&x.rip&&x.pie)).slice(0,2)));
    const P=pdf(b.f);
    T('D-'+k+' '+nomi[k]+': LibreOffice → PDF in A4', P&&P.a4&&P.pag>=1, P&&('pagine '+P.pag));
  }
  /* controlli mirati */
  const wbm=new EJ.Workbook(); await wbm.xlsx.readFile(N.mese.f); const wsm=wbm.worksheets[0];
  let cod=0, note=0, rossi=0; wsm.eachRow(r=>r.eachCell(c=>{ if(c.fill&&c.fill.fgColor&&/^FF/.test(c.fill.fgColor.argb||'')&&typeof c.value==='string'&&c.value.length>1&&!/^\d/.test(c.value)&&c.col>1) cod++; if(c.note) note++; if(c.col===1&&c.fill&&c.fill.fgColor&&c.fill.fgColor.argb==='FFB22222') rossi++; }));
  T('M-01 Excel del mese: codici colorati, giorni rossi (domeniche e festivi di ottobre 2026: 4 domeniche + 4 ottobre), orientamento orizzontale', cod>0 && rossi>=4 && wsm.pageSetup.orientation==='landscape', 'codici '+cod+' rossi '+rossi+' note '+note);
  const wba=new EJ.Workbook(); await wba.xlsx.readFile(N.ana.f);
  T('M-02 Anagrafica: un foglio per sezione, nessuno più largo di 30 colonne (prima 1 foglio)', wba.worksheets.length>=6 && wba.worksheets.every(w=>w.columnCount<=30), wba.worksheets.map(w=>w.name+':'+w.columnCount).join(' '));
  const ve=valori(N.riep.f); T('M-03 Riepiloghi: otto fogli, «Per mese» con la riga TOTALE', ve.fogli.length===8 && ve.s.includes('TOTALE'), ve.fogli.join(', '));
  const wbd=XLSX.readFile(N.qTot.f,{cellDates:true}); const fl=JSON.stringify(XLSX.utils.sheet_to_json(wbd.Sheets[wbd.SheetNames[0]],{header:1}));
  T('M-04 Query totale: titolo, intestazioni e TOTALE COMPLESSIVO', /TOTALE .* DAL 01\/10\/2026/i.test(fl) && /TOTALE COMPLESSIVO/.test(fl));
  T('M-05 errori di pagina: 0 in tutte e due le versioni', !V.E.length && !N.E.length, V.E.concat(N.E).join(' | '));
  if(PNG){ const d=PNG; for(const k of ['mese','costo','riep']){ const P=pdf(N[k].f); if(P) K.sh('pdftoppm -png -r 60 -f 1 -l 1 '+JSON.stringify(P.p)+' '+JSON.stringify(path.join(d,'ver238-'+k))); } if(N.br) await N.br.close(); }
  R.fine();
})();
