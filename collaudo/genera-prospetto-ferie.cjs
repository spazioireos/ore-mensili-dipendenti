/* ver258: genera PDF INVENTATI (persone di prova, nessun dato vero) per provare «📎 Carica prospetto ferie (PDF)».
   1) ferie-prova-ratei.pdf: un prospetto dei ratei al 31/12/2025, un blocco per persona (Ferie in GG, Ex festività in ORE);
   2) ferie-prova-cedolini.pdf: tre «cedolini» di dicembre 2025 con molte altre righe e il riquadro dei ratei (Permessi in giorni per BETA);
   3) ferie-prova-vuoto.pdf: un PDF senza ratei. node collaudo/genera-prospetto-ferie.cjs → collaudo/out/ferie-prova-*.pdf */
const path=require('path'), fs=require('fs');
const { jsPDF } = require(path.join(__dirname,'.strumenti/node_modules/jspdf/dist/jspdf.node.min.js'));
const OUT=path.join(__dirname,'out'); fs.mkdirSync(OUT,{recursive:true});
function scrivi(nome, pagine){ const doc=new jsPDF({orientation:'landscape',unit:'pt',format:'a4'});
  pagine.forEach((righe,i)=>{ if(i) doc.addPage(); doc.setFontSize(8); righe.forEach((celle,r)=>{ let x=30; celle.forEach(c=>{ doc.text(String(c), x, 40+r*12); x+=Math.max(60, String(c).length*4.6+14); }); }); });
  fs.writeFileSync(path.join(OUT,nome), Buffer.from(doc.output('arraybuffer'))); console.log('scritto', nome); }
const T=[['Prospetto ratei ferie e permessi'],['Situazione al 31/12/2025'],['Azienda: 000099 COOPERATIVA DI PROVA'],['Cod.','Dipendente','Voce','U.M.','Res. a.p.','Maturato','Goduto','Residuo']];
scrivi('ferie-prova-ratei.pdf',[ T.concat([
  ['0000001','ALFA PROVA'],['','','Ferie','GG','4,00','26,00','20,00','10,00'],['','','Ex festività','ORE','6,00','25,33','12,33','19,00'],
  ['0000002','BETA PROVA'],['','','Ferie','GG','','8,67','6,17','2,50'],['','','Ex festività','ORE','','2,11','2,11','0,00'],
  ['0000005','DELTA ESTERNA'],['','','Ferie','GG','','10,00','3,00','7,00']]),
  T.concat([['0000003','GAMMA PROVA'],['','','Ferie','GG','2,00','26,00','23,00','5,00'],['','','Permessi ROL','ORE','','8,00','0,00','8,00'],['','','Ex festività','ORE','','10,00','11,00','-1,00']]) ]);
const ced=(nome,cf,ferie,perm)=>[['Spazio di prova soc. coop.','CEDOLINO PAGA','Dicembre 2025'],['Dipendente:',nome,'C.F.',cf,'Matr. 0001'],['Livello D1','Data assunzione 01/01/2020'],
  ['Retribuzione','1.637,57','Contingenza','0,00'],['000050 Tratt. ore non lavorate','0,00'],['Totale competenze','1.637,57'],['RATEI','Res. AP','Maturato','Goduto','Saldo'],ferie,perm,['Netto in busta','1.250,00']];
scrivi('ferie-prova-cedolini.pdf',[ ced('ALFA PROVA','XXXXXX00A00X000X',['Ferie','4,00','26,00','20,00','10,00'],['Permessi Ex-Fs','6,00','25,33','12,33','19,00']),
  ced('BETA PROVA','YYYYYY00A00Y000Y',['Ferie','','8,67','6,17','2,50'],['Permessi Ex-Fs gg','','1,00','0,50','0,50']),
  ced('ZETA SCONOSCIUTA','ZZZZZZ00A00Z000Z',['Ferie','','1,00','0,00','1,00'],['Permessi Ex-Fs','','1,00','0,00','1,00']) ]);
scrivi('ferie-prova-vuoto.pdf',[[['Documento qualsiasi'],['ALFA PROVA','nessun rateo'],['Totale','100,00']]]);
