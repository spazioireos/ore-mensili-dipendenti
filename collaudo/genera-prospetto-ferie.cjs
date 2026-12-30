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
/* ver259: 4) ferie-prova-infinity.pdf: lo stesso impianto della «Situazione ratei di ferie e permessi - Quantita» di Paghe Infinity
   (colonne a posto fisso, unità G = giorni, il residuo al 31/12 sta in TOTALI → «Residuo», dopo ci sono «Da fruire» e le informazioni aggiuntive).
   Persone e numeri INVENTATI. */
(function(){ const doc=new jsPDF({orientation:'landscape',unit:'pt',format:'a4'}); doc.setFontSize(7);
  const t=(s,x,y,r)=>doc.text(String(s), x, y, r?{align:'right'}:undefined);
  t('Situazione ratei di ferie e permessi - Quantita',22,30); t('Periodo di elaborazione:',22,42); t('Dicembre 2025',160,42); t('Azienda: 000099 COOPERATIVA DI PROVA',22,54);
  t('ESERCIZIO PRECEDENTE',200,70); t('ESERCIZIO IN CORSO',380,70); t('TOTALI',530,70); t('INFORMAZIONI AGGIUNTIVE',680,70);
  [['TP',62],['CH',108],['Residuo',139],['Goduto',205],['Saldo',273],['Maturato',326],['Goduto',385],['Saldo',444],['Residuo',496],['Spett.',547],['Da fruire',585],['Non inden.',637],['Da god.',688],['Da assogget.',730],['Già assogg.',784]].forEach(([s,x])=>t(s,x,82));
  /* colonne dei numeri: bordo destro */
  const C={rp:183,gp:248,sp:313,mat:367,god:425,sal:478,res:536,fru:622,ni:683,dg:716,mm:744,q:780};
  let y=100; const persona=(nome,righe)=>{ t(nome,22,y); y+=12; righe.forEach(r=>{ t(r[0],22,y); t('G',64,y); t(r[1],107,y,true); t('12',110,y);
      Object.keys(r[2]).forEach(k=>t(r[2][k], C[k], y, k!=='mm')); y+=12; }); y+=18; };
  persona('0000001 ALFA PROVA Ass. 28/12/2015',[['F01 Ferie','26,00',{rp:'24,48666',gp:'11,00000',sp:'13,48666',mat:'26,00000',sal:'26,00000',res:'39,48666',fru:'39,48666',ni:'11,48666',dg:'24,00',mm:'06/26',q:'13,48666'}],
    ['F02 Ex-fest.','4,00',{rp:'18,70083',sp:'18,70083',mat:'4,00000',sal:'4,00000',res:'22,70083',fru:'22,70083',q:'18,37750'}]]);
  persona('0000002 BETA PROVA Ass. 05/11/2025',[['F01 Ferie','26,00',{mat:'4,33333',god:'4,00000',sal:'0,33333',res:'0,33333',fru:'0,33333'}],['F02 Ex-fest.','4,00',{mat:'0,66666',sal:'0,66666',res:'0,66666',fru:'0,66666'}]]);
  persona('0000003 GAMMA PROVA Ass. 06/10/2025 Cess. 24/12/2025',[['F01 Ferie','26,00',{mat:'6,50000',god:'6,50000'}],['F02 Ex-fest.','4,00',{mat:'1,00000',god:'1,00000'}]]);
  t('Totali ditta',22,y); y+=12; t('F01 Ferie',22,y); t('G',64,y); t('70,32',536,y,true); t('70,32',622,y,true);
  fs.writeFileSync(path.join(OUT,'ferie-prova-infinity.pdf'), Buffer.from(doc.output('arraybuffer'))); console.log('scritto ferie-prova-infinity.pdf'); })();
