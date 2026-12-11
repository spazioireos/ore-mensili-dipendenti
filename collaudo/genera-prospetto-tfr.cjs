/* ver236: genera prospetti TFR INVENTATI (persone di prova, nessun dato vero) nel formato del «Prospetto riassuntivo T.F.R.»
   del programma paghe, per provare «📎 Carica prospetto TFR». Pagine RUOTATE come l'originale (testo a 90°) e una versione dritta.
   node collaudo/genera-prospetto-tfr.cjs  → collaudo/out/tfr-prova-*.pdf */
const path=require('path'), fs=require('fs');
const { jsPDF } = require(path.join(__dirname,'.strumenti/node_modules/jspdf/dist/jspdf.node.min.js'));
const OUT=path.join(__dirname,'out'); fs.mkdirSync(OUT,{recursive:true});
const TEST=(periodo,sez)=>[ ['Prospetto riassuntivo T.F.R.'],['Periodo di elaborazione: '+periodo+' Norm.'],[sez],
  ['Azienda: 000099 COOPERATIVA DI PROVA','Versamento a Tesoreria ( > 50 dipendenti ) NO'],
  ['Cod. Dip.','Cognome e Nome','(Conv.)','Quota dell\'anno','Quota C/Azienda','Totale'] ];
function persona(cod,nome,ass,ap,riga2,righe){ return [ [cod,nome,ass,'40','SITUAZIONE al 12/2024',ap||'',ap||''], riga2 ].concat(righe); }
function blocchi(sezione, alfa, alfaRiv){ return [
  persona('0000001','ALFA PROVA','01/01/2020','5.000,00',['5-11','T.F.R. Lordo 2025','1.200,00'],[['T.F.P. 2025','-40,00'],['T.F.R. netto 2025','1.160,00'],['Rivalutazione 2025',alfaRiv,'(',alfaRiv,')'],['T.F.R. MATURATO 2025','1.250,00'],['T.F.R. al 12/2025',alfa,alfa]]),
  persona('0000002','BETA PROVA','15/09/2025','',['0-3','T.F.R. Lordo 2025','320,00'],[['T.F.P. 2025','-20,00'],['T.F.R. netto 2025','300,00'],['Rivalutazione 2025'],['T.F.R. MATURATO 2025','300,00','300,00'],['T.F.R. al 12/2025','300,00','300,00']]),
  persona('0000003','GAMMA PROVA','01/03/2021','2.000,00',['4-9','T.F.R. Lordo 2025','300,00'],[['T.F.P. 2025','-10,00'],['__PAGINA__'],['T.F.R. netto 2025','290,00'],['Rivalutazione 2025','55,67','(','55,67',')'],['T.F.R. MATURATO 2025','345,67'],['T.F.R. al 12/2025','2.345,67','2.345,67']]),
  persona('0000004','DELTA ESTERNA','01/02/2019','800,00',['6-10','T.F.R. Lordo 2025','100,00'],[['T.F.R. al 12/2025','900,00','900,00']]),
  persona('0000005','EPSILON LIQUIDATA','01/06/2025','',['Interamente liquidato 30/11/2025','0-5','T.F.R. Lordo 2025','150,00'],[['T.F.R. MATURATO 2025','150,00'],['Liquidato nell\'anno','-150,00'],['T.F.R. al 12/2025']]),
  [['TOTALI AZIENDALI','SITUAZIONE al 12/2024','7.800,00']] ].map(b=>b); }
function scrivi(nome, sezioni, periodo, ruotata){
  const doc=new jsPDF({orientation: ruotata?'portrait':'landscape', unit:'pt', format:'a4'});
  const W=doc.internal.pageSize.getWidth(), H=doc.internal.pageSize.getHeight();
  let primo=true, riga=0;
  const nuova=(sez)=>{ if(!primo) doc.addPage(); primo=false; riga=0; TEST(periodo,sez).forEach(r=>scriviRiga(r)); };
  const scriviRiga=(celle)=>{ doc.setFontSize(7); let pos=30; const lin=40+riga*11; riga++;
    celle.forEach(c=>{ if(!c) { pos+=40; return; } if(ruotata) doc.text(String(c), lin, H-pos, {angle:90}); else doc.text(String(c), pos, lin); pos+=Math.max(40, String(c).length*4.2+12); }); };
  sezioni.forEach(([sez,bl])=>{ nuova(sez); bl.forEach(b=>b.forEach(r=>{ if(r[0]==='__PAGINA__'){ nuova(sez); return; } scriviRiga(r); })); });
  fs.writeFileSync(path.join(OUT,nome), Buffer.from(doc.output('arraybuffer'))); console.log('scritto', nome);
}
const S1='Dipendenti in forza e dipendenti liquidati nel mese', S2='Dipendenti non liquidati';
scrivi('tfr-prova-dic25.pdf', [[S1, blocchi(S1,'5.000,00','90,00')],[S2, blocchi(S2,'5.012,50','112,50')]], 'Dicembre 2025', true);
scrivi('tfr-prova-dic25-dritta.pdf', [[S2, blocchi(S2,'5.012,50','112,50')]], 'Dicembre 2025', false);
scrivi('tfr-prova-nov25.pdf', [[S2, blocchi(S2,'5.012,50','112,50')]], 'Novembre 2025', false);
