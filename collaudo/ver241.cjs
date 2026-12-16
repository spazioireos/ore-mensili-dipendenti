/* ver241 (16/12/2026, Christian: «Procedi con a), e con b)»): (a) una graffa staccata da Word in un altro pezzo di testo
   («{{NOME_COGNOME}» + «}», «{» + «{SIG}}») si riattacca; (b) la lettera del Contratto conosce i nomi dei segnaposto del modello
   scritto per Titolari P.IVA (NOME_COGNOME, NATO_A, RESIDENZA, date «con articolo», TIPO_RAPPORTO, TIPOLOGIA_ASSUNZIONE, STRUTTURA,
   ORE_SETTIMANALI, FRASE_ORARIO dalle celle lunedì…sabato, PROVA_GIORNI, RETRIBUZIONE_ORARIA, GIORNO_LIQUIDAZIONE_ESTESO, GIORNO_FOGLI_ORE,
   LUOGO_FIRMA = Milano, ACCESSO_TUTTI/COMUNI, CORSO_GDPR_NOTE); sezione nuova «Lettera del contratto» in ANAGRAFICA; voce «VERTICALE CON
   SOSPENSIONE RETRIBUTIVA MESI DI LUGLIO E AGOSTO». Modello e dati INVENTATI. Confronto con la ver240 (.banco/ver240:
   python3 collaudo/rigenera.py ver240). Uso: node collaudo/ver241.cjs (banco su :8300) */
const C = require('./a00-comune.cjs'); const fs = require('fs'); const path = require('path');
const R = C.contatore('ver241'); const T = R.T;
const p = t => '<w:p><w:r><w:t xml:space="preserve">' + t + '</w:t></w:r></w:p>';
const NUOVO = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>' +
  p('{{NOME_COGNOME}}') + p('{{RESIDENZA_MAIUSCOLO}}') + p('CON RAPPORTO SUBORDINATO A TEMPO {{TIPO_RAPPORTO}}') +
  p('{{NOME_COGNOME}}, {{NATO_A}} in {{LUOGO_NASCITA}} {{DATA_NASCITA_CON_ARTICOLO}}, residente in {{RESIDENZA}}, c.f. {{CODICE_FISCALE}}') +
  p('Livello: {{LIVELLO}}.') + p('Decorrenza: {{DATA_AVVIO_CON_ARTICOLO}} {{DATA_CONCLUSIONE_CON_ARTICOLO}}.') + p('Tipologia di assunzione: {{TIPOLOGIA_ASSUNZIONE}}.') +
  p('Qualifica e mansioni: {{QUALIFICA}}.') + p('Sede di lavoro: {{STRUTTURA}}.') + p('L\'orario è fissato in {{ORE_SETTIMANALI}} ore settimanali. {{FRASE_ORARIO}} Fine.') +
  p('Periodo di prova: {{PROVA_GIORNI}} giorni.') + p('€ {{RETRIBUZIONE_ORARIA}} (paga base), corrisposta {{GIORNO_LIQUIDAZIONE_ESTESO}} giorno del mese successivo.') +
  p('entro il giorno {{GIORNO_FOGLI_ORE}} del mese successivo') + p('indirizzo e-mail {{EMAIL}}') + p('{{LUOGO_FIRMA}}, {{DATA_CONTRATTO_ESTESA}}') +
  '<w:p><w:r><w:t xml:space="preserve">Il Lavoratore ({{NOME_COGNOME}</w:t></w:r><w:proofErr w:type="gramStart"/><w:r><w:rPr><w:highlight w:val="yellow"/></w:rPr><w:t>}</w:t></w:r><w:r><w:t xml:space="preserve">)  ____</w:t></w:r></w:p>' +
  '<w:p><w:r><w:t xml:space="preserve">Gentile {</w:t></w:r><w:r><w:rPr><w:b/></w:rPr><w:t>{SIG}} {{NOME_COGNOME_TITOLO}},</w:t></w:r></w:p>' +
  p('Letto, confermato e sottoscritto {{DATA_CONTRATTO_CON_ARTICOLO}}') + p('[{{ACCESSO_TUTTI}}] a tutti i dati') + p('[{{ACCESSO_COMUNI}}] esclusivamente ai dati comuni') +
  p('altra prova): {{CORSO_GDPR_NOTE}}') + p('graffe sole: { e } restano') + '</w:body></w:document>';
const VECCHIO = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>' +
  p('{{NOME}} {{COGNOME}} nato a {{LUOGO_NASCITA}} il {{DATA_nascita}}, CF {{CODICE_FISCALE}}') + p('{{INDIRIZZO_RESIDENZA}} {{LUOGO_RESIDENZA}} {{INDIRIZZO_EMAIL}}') +
  p('Tempo {{DETERMINATOINDETERMINATO}} livello {{LIVELLO}} dal {{DATA_AVVIO}} al {{DATA_conclusione}}') + p('{{PART_O_FULL_TIME}} {{ORIZZONTALE_O_VERTICALE_O_MISTO}} {{MONTE_ORE_SETTIMANALE}} ore, {{QUALIFICA}} presso {{STRUTTURA_EO_LOCALITA_EO_INDIRIZZO}}') +
  p('Lun {{ORARIO_LUN}} Mer {{ORARIO_MER}} · prova {{GIORNI_DI_PROVA}} · € {{IMPORTO_ORARIO_BASE}}') + '</w:body></w:document>';
function stato(){
  const st = C.statoBase(); const [a, b, c] = st.dipendenti;
  Object.assign(b.ana, { sesso: 'F', dataNascita: '08/03/1980', luogoNascita: 'PROVOPOLI', cf: 'PRVBTE80C48F205X', email: 'beta@esempio.it', indRes: 'VIA UNO 1', capRes: '20100', luogoRes: 'PROVOPOLI',
    dataContratto: '11/09/2025', qualifica: 'EDUCATORE', luogo: 'ISTITUTO/I SCOLASTICO/I', specificaStruttura: 'SCUOLA PROVA', ubicazione: 'MILANO VIA DUE 2', partFull: 'PART TIME', orizz: 'ORIZZONTALE',
    giorniProva: '30', impBase: '9,92', orarioLun: '9.00-13.00', orarioMer: '14.00-18.00', orarioVen: '9.00-12.00' });
  Object.assign(c.ana, { sesso: 'M', dataNascita: '01/01/1970', luogoNascita: 'ESEMPIO', cf: 'PRVGMM70A01F205X', email: 'gamma@esempio.it', indRes: 'VIA TRE 3', luogoRes: 'ESEMPIO',
    dataContratto: '25/02/2021', qualifica: 'IMPIEGATO', luogo: 'SEDE SOCIETARIA', ubicazione: 'MILANO', partFull: 'FULL TIME', orizz: 'VERTICALE',
    giorniProva: '45', impBase: '10,50', giornoLiq: '11', giornoFogli: '10', accessoDati: 'tutti', corsoGdprNote: 'ATTESTATO IN ARRIVO' });
  Object.assign(a.ana, { sesso: '', dataNascita: '05/05/1985', luogoNascita: 'PROVOPOLI', cf: 'LFAPRV85E05F205X', email: 'alfa@esempio.it', indRes: 'VIA QUATTRO 4', luogoRes: 'PROVOPOLI',
    dataContratto: '01/01/2020', qualifica: 'ANIMATORE / ASSISTENTE EDUCATIVO', luogo: 'CENTRO/I DI AGGREGAZIONE', partFull: 'PART TIME', orizz: 'VERTICALE CON SOSPENSIONE RETRIBUTIVA MESI DI LUGLIO E AGOSTO',
    giorniProva: '30', impBase: '9,92' });
  return st;
}
async function lettera(pg, xml, id){
  return pg.evaluate(([xml, id]) => { const z = new JSZip(); z.file('[Content_Types].xml', '<Types/>'); z.file('word/document.xml', xml);
    return z.generateAsync({ type: 'blob' }).then(b => new Promise(res => aggiornaModello(new File([b], 'm.docx'), err => res(err ? String(err.message) : ''))))
      .then(err => new Promise(res => { if (err) return res({ err });
        const orig = URL.createObjectURL; let blob = null; URL.createObjectURL = function(x){ blob = x; return orig.call(URL, x); };
        const dp = JSON.parse(localStorage.getItem('spazioireos_reportore_v1')).dipendenti.find(d => d.id === id);
        generaContratto(dp, e => { URL.createObjectURL = orig; res({ err: 'ERR ' + (e && e.message) }); }, () => { URL.createObjectURL = orig;
          JSZip.loadAsync(blob).then(zz => zz.file('word/document.xml').async('string')).then(x => res({ xml: x, t: x.replace(/<\/w:p>/g, '\n').replace(/<[^>]+>/g, '').replace(/&apos;/g, "'").replace(/&amp;/g, '&') })); }); })); }, [xml, id]);
}
const resti = t => (String(t || '').match(/\{\{[^}\n]*\}\}?/g) || []);
(async () => {
  const br = await C.chromium.launch();
  const V = await C.apri(br, { ver: 'ver240', stato: stato() }); V.pg._dialoghi = []; V.pg._risposta = true;
  const v0 = await lettera(V.pg, NUOVO, 'b'); const d0 = (V.pg._dialoghi || []).join(' | ');
  T('V00 ver240 (prima): coi nomi di Titolari restano molti segnaposto e c\'è la domanda prima di scaricare', resti(v0.t).length >= 20 && /non conosce/.test(d0), resti(v0.t).length + ' rimasti');
  const o0 = await lettera(V.pg, VECCHIO, 'b'); await V.ctx.close();
  const A = await C.apri(br, { stato: stato() }); const pg = A.pg; pg._risposta = true;
  const VERF = (fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8').match(/APP_VER = "(ver\d+)"/) || [])[1];
  T('V01 targhetta ' + VERF + ' (letta dal file)', new RegExp(VERF).test(await pg.evaluate(() => document.querySelector('.app-rev').textContent)));
  pg._dialoghi = []; const b = await lettera(pg, NUOVO, 'b'); const db = pg._dialoghi.join(' | ');
  T('V02 BETA (tempo determinato): nessun segnaposto rimasto, nessuna domanda', !resti(b.t).length && !db, resti(b.t).join(' ') + ' ' + db.slice(0, 200));
  const t = b.t || '';
  T('V03 graffa di chiusura staccata: «Il Lavoratore (PROVA BETA)»', /Il Lavoratore \(PROVA BETA\)  ____/.test(t), (t.match(/Il Lavoratore[^\n]*/) || [''])[0]);
  T('V04 graffa d\'apertura staccata: «Gentile Sig.ra Prova Beta,»', /Gentile Sig\.ra Prova Beta,/.test(t), (t.match(/Gentile[^\n]*/) || [''])[0]);
  T('V05 persona: «PROVA BETA, nata in PROVOPOLI l\'8 marzo 1980, residente in PROVOPOLI – VIA UNO 1», intestazione maiuscola', /PROVA BETA, nata in PROVOPOLI l'8 marzo 1980, residente in PROVOPOLI – VIA UNO 1, c\.f\. PRVBTE80C48F205X/.test(t) && /PROVOPOLI – VIA UNO 1\n/.test(t), (t.match(/PROVA BETA, nata[^\n]*/) || [''])[0]);
  T('V06 rapporto: «A TEMPO DETERMINATO», «Decorrenza: dal 15 settembre 2025 al 31 dicembre 2026.», livello D2', /A TEMPO DETERMINATO/.test(t) && /Decorrenza: dal 15 settembre 2025 al 31 dicembre 2026\./.test(t) && /Livello: D2\./.test(t));
  T('V07 «Tipologia di assunzione: PART TIME ORIZZONTALE.», «Sede di lavoro: SCUOLA PROVA.», qualifica', /Tipologia di assunzione: PART TIME ORIZZONTALE\./.test(t) && /Sede di lavoro: SCUOLA PROVA\./.test(t) && /Qualifica e mansioni: EDUCATORE\./.test(t));
  T('V08 orario dalle celle: «19 ore settimanali. Orario: lunedì 9.00-13.00; mercoledì 14.00-18.00; venerdì 9.00-12.00.»', /fissato in 19 ore settimanali\. Orario: lunedì 9\.00-13\.00; mercoledì 14\.00-18\.00; venerdì 9\.00-12\.00\. Fine\./.test(t), (t.match(/fissato[^\n]*/) || [''])[0]);
  T('V09 prova 30 giorni, € 9,92, «l\'8° giorno», fogli ore entro il 5, email', /prova: 30 giorni/.test(t) && /€ 9,92 \(paga base\), corrisposta l'8° giorno/.test(t) && /entro il giorno 5 del/.test(t) && /beta@esempio\.it/.test(t));
  T('V10 firma «Milano, 11 settembre 2025», «sottoscritto l\'11 settembre 2025», [ ] tutti · [X] comuni, riga del corso GDPR da compilare', /Milano, 11 settembre 2025/.test(t) && /sottoscritto l'11 settembre 2025/.test(t) && /\[ \] a tutti/.test(t) && /\[X\] esclusivamente/.test(t) && /altra prova\): ______________________________/.test(t));
  T('V11 graffe sole restano come sono; XML con <w:t> bilanciati', /graffe sole: \{ e \} restano/.test(t) && (b.xml.match(/<w:t[ >]/g) || []).length === (b.xml.match(/<\/w:t>/g) || []).length);
  pg._dialoghi = []; const c = await lettera(pg, NUOVO, 'c'); const tc = c.t || ''; const dc = pg._dialoghi.join(' | ');
  T('V12 GAMMA (tempo indeterminato, senza orari): la domanda nomina solo FRASE_ORARIO, non la data di conclusione né le crocette', /FRASE_ORARIO/.test(dc) && !/CONCLUSIONE|ACCESSO_/.test(dc) && !resti(tc).length, dc.slice(0, 200) + resti(tc).join(' '));
  T('V13 GAMMA: «A TEMPO INDETERMINATO», «Decorrenza: dal 1° marzo 2021 .», «nato», «Gentile Sig. Prova Gamma»', /A TEMPO INDETERMINATO/.test(tc) && /Decorrenza: dal 1° marzo 2021 \./.test(tc) && /PROVA GAMMA, nato in ESEMPIO il 1° gennaio 1970/.test(tc) && /Gentile Sig\. Prova Gamma,/.test(tc), (tc.match(/Decorrenza[^\n]*/) || [''])[0]);
  T('V14 GAMMA full time: «Tipologia di assunzione: FULL TIME.» (senza la voce verticale); paga «l\'11°», fogli entro il 10', /Tipologia di assunzione: FULL TIME\./.test(tc) && /corrisposta l'11° giorno/.test(tc) && /entro il giorno 10 del/.test(tc));
  T('V15 GAMMA: [X] tutti · [ ] comuni, motivazione del corso GDPR; senza orari la frase dell\'orario è vuota', /\[X\] a tutti/.test(tc) && /\[ \] esclusivamente/.test(tc) && /altra prova\): ATTESTATO IN ARRIVO/.test(tc) && /fissato in 15 ore settimanali\.  Fine\./.test(tc));
  pg._dialoghi = []; const a = await lettera(pg, NUOVO, 'a'); const ta = a.t || ''; const da = pg._dialoghi.join(' | ');
  T('V16 ALFA: «PART TIME VERTICALE CON SOSPENSIONE RETRIBUTIVA MESI DI LUGLIO E AGOSTO»; senza sesso «nato/a» e «Sig./Sig.ra»', /Tipologia di assunzione: PART TIME VERTICALE CON SOSPENSIONE RETRIBUTIVA MESI DI LUGLIO E AGOSTO\./.test(ta) && /nato\/a in PROVOPOLI/.test(ta) && /Gentile Sig\.\/Sig\.ra Prova Alfa,/.test(ta));
  T('V17 ALFA senza struttura scritta: «Sede di lavoro» = l\'ambito (come {{STRUTTURA_EO_LOCALITA_EO_INDIRIZZO}}); senza orari la domanda nomina FRASE_ORARIO, non le crocette', /Sede di lavoro: CENTRO\/I DI AGGREGAZIONE\./.test(ta) && /FRASE_ORARIO/.test(da) && !/ACCESSO_/.test(da), da.slice(0, 260));
  const o1 = await lettera(pg, VECCHIO, 'b');
  T('V18 modello coi nomi di prima di Dipendenti: lettera identica alla ver240', o0.t && o0.t === o1.t, (o1.t || '').slice(0, 160));
  /* ANAGRAFICA: sezione nuova */
  await C.vai(pg, 'ana'); await pg.locator('.ana-list button, .ana-list .ana-item, .ana-wrap button').filter({ hasText: 'GAMMA' }).first().click(); await pg.waitForTimeout(600);
  const txt = await pg.locator('body').innerText();
  T('V19 ANAGRAFICA: sezione «Lettera del contratto» con paga, foglio ore, accesso ai dati, corso GDPR', /LETTERA DEL CONTRATTO/i.test(txt) && /Paga: giorno del mese dopo/.test(txt) && /Foglio ore: consegna entro il giorno/.test(txt) && /Accesso ai dati \(atto di nomina\)/.test(txt) && /Corso GDPR: motivazione/.test(txt));
  const sel = pg.locator('select').filter({ has: pg.locator('option[value="tutti"]') }).first();
  const st1 = await sel.evaluate(e => e.value + ' · ' + getComputedStyle(e).backgroundColor + ' · ' + getComputedStyle(e).borderTopColor);
  T('V20 tendina dell\'accesso: «tutti» per GAMMA, giallina col bordo ambra', /^tutti · rgb\(255, 253, 231\) · rgb\(245, 158, 11\)/.test(st1), st1);
  await sel.selectOption(''); await pg.waitForTimeout(300); await pg.locator('.btn-save').first().click(); await pg.waitForTimeout(900);
  const s = await C.statoLS(pg); const g = s.dipendenti.find(d => d.id === 'c');
  T('V21 scelta «solo dati comuni» salvata col 💾', g.ana.accessoDati === '', JSON.stringify(g.ana.accessoDati));
  const opz = await pg.evaluate(() => [...document.querySelectorAll('datalist#dl_orizz option')].map(o => o.value).join(' | '));
  T('V22 «Orizzontale / Verticale / Misto»: c\'è la voce «VERTICALE CON SOSPENSIONE RETRIBUTIVA MESI DI LUGLIO E AGOSTO»', /VERTICALE CON SOSPENSIONE RETRIBUTIVA MESI DI LUGLIO E AGOSTO/.test(opz), opz);
  const m = await C.misura(pg);
  T('V23 grafica: niente scorrimento laterale a 1500px', !m.lato, JSON.stringify(m).slice(0, 200));
  T('V24 zero errori di pagina', A.E.length === 0 && V.E.length === 0, A.E.concat(V.E).join(' | '));
  await br.close(); R.fine();
})();
