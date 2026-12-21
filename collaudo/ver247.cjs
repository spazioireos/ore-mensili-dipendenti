/* ver247 (21/12/2026, Christian: «ok ver 247»): la lettera «📄 Trasformazione» conosce i nomi del «Modello variazione contratto
   dipendenti con segnaposto - 19dic26 - ver1» (NUMERO_MODIFICA, DATA_CONTRATTO_ORIGINARIO, DATA_SCADENZA_ORIGINARIO, NOME_COGNOME,
   INDIRIZZO_VIA, INDIRIZZO_CAP_CITTA, DATA_NASCITA_CON_ARTICOLO, RESIDENZA, TIPO_RAPPORTO prima della variazione, CORPO_MODIFICA,
   LAVORATORE_QUALIFICA dal sesso, LUOGO_FIRMA = Milano, DATA_FIRMA_ESTESA = data dell'atto). Indirizzo = domicilio, se vuoto residenza;
   a tempo indeterminato la scadenza originaria resta vuota senza domanda. Modello e dati INVENTATI (stessi segnaposto del modello vero).
   Confronto con la ver246 (.banco/ver246: bash collaudo/prepara-banco.sh ver246). Uso: node collaudo/ver247.cjs (banco su :8300).
   Facoltativo: MODVERO=<percorso del .docx vero, solo nello scratchpad> OUT=<cartella> per provare anche il modello vero. */
const C = require('./a00-comune.cjs'); const fs = require('fs'); const path = require('path');
const R = C.contatore('ver247'); const T = R.T;
const p = t => '<w:p><w:r><w:t xml:space="preserve">' + t + '</w:t></w:r></w:p>';
const doc = b => '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>' + b + '</w:body></w:document>';
const NUOVO = doc(
  p('Modifica contrattuale nr. {{NUMERO_MODIFICA}} / contratto stipulato in data {{DATA_CONTRATTO_ORIGINARIO}} e con scadenza in data: {{DATA_SCADENZA_ORIGINARIO}}') +
  p('Gent.') + p('{{NOME_COGNOME}}') + p('{{INDIRIZZO_VIA}}') + p('{{INDIRIZZO_CAP_CITTA}}') +
  p('{{NOME_COGNOME}}, n. in {{LUOGO_NASCITA}} {{DATA_NASCITA_CON_ARTICOLO}} e residente in {{RESIDENZA}} - C.F. {{CODICE_FISCALE}}') +
  p('a tempo {{TIPO_RAPPORTO}} stipulato in data {{DATA_CONTRATTO_ORIGINARIO}} e con scadenza in data {{DATA_SCADENZA_ORIGINARIO}}.') +
  p('modificato come segue: {{CORPO_MODIFICA}}') + p('{{LAVORATORE_QUALIFICA}} dichiara di accettare') +
  p('{{LUOGO_FIRMA}}, {{DATA_FIRMA_ESTESA}}') + p('{{NOME_COGNOME}} firmare qui'));
const VECCHIO = doc(p('Mod. {{MOD_NR}} del {{DATA_ATTO}} · contratto {{DATA_CONTRATTO}} scad. {{SCAD_PRECEDENTE}}') +
  p('{{NOME}} {{COGNOME}} {{IND_DOM}} {{CAP_DOM}} {{LUOGO_DOM}} nato a {{LUOGO_NASCITA}} il {{DATA_NASCITA}} CF {{CF}}') +
  p('{{IND_RESIDENZA}} {{LUOGO_RESIDENZA}} tempo {{DETERMINATO}}: {{CONTENUTO_MODIFICA}}'));
function stato(){
  const st = C.statoBase(); const [a, b, c] = st.dipendenti;
  Object.assign(b.ana, { sesso: 'F', dataNascita: '08/03/1980', luogoNascita: 'PROVOPOLI', cf: 'PRVBTE80C48F205X', indRes: 'VIA UNO 1', capRes: '20100', luogoRes: 'PROVOPOLI',
    indDom: 'VIA DOM 9', capDom: '20121', luogoDom: 'MILANO', dataContratto: '11/09/2025', dataProrogaAtto: '19/12/2026' });
  b.trasformazioni = [{ id: 'tb', data: '01/01/2027', toIndet: true }];
  Object.assign(c.ana, { sesso: 'M', dataNascita: '01/01/1970', luogoNascita: 'ESEMPIO', cf: 'PRVGMM70A01F205X', indRes: 'VIA TRE 3', capRes: '20200', luogoRes: 'ESEMPIO',
    dataContratto: '25/02/2021', dataProrogaAtto: '08/01/2027', contenutoModifica: 'Testo scritto a mano.' });
  c.trasformazioni = [{ id: 'tc', data: '01/02/2027', livello: 'C2' }];
  Object.assign(a.ana, { sesso: '', dataNascita: '05/05/1985', luogoNascita: 'PROVOPOLI', cf: 'LFAPRV85E05F205X', indRes: 'VIA QUATTRO 4', capRes: '20300', luogoRes: 'PROVOPOLI',
    dataContratto: '01/01/2020', dataProrogaAtto: '01/03/2027' });
  a.trasformazioni = [{ id: 'ta', data: '01/03/2027', livello: 'D2' }];
  return st;
}
async function lettera(pg, x, id, b64){
  return pg.evaluate(([x, id, b64]) => { const mk = b64 ? Promise.resolve(Uint8Array.from(atob(b64), ch => ch.charCodeAt(0))) : (() => { const z = new JSZip(); z.file('[Content_Types].xml', '<Types/>'); z.file('word/document.xml', x); return z.generateAsync({ type: 'blob' }); })();
    return Promise.resolve(mk).then(b => new Promise(res => aggiornaModelloTrasformazione(new File([b], 'm.docx'), err => res(err ? String(err.message) : ''))))
      .then(err => new Promise(res => { if (err) return res({ err });
        const orig = URL.createObjectURL; let blob = null; URL.createObjectURL = function(o){ blob = o; return orig.call(URL, o); };
        const dp = JSON.parse(localStorage.getItem('spazioireos_reportore_v1')).dipendenti.find(d => d.id === id);
        generaTrasformazione(dp, e => { URL.createObjectURL = orig; res({ err: 'ERR ' + (e && e.message) }); }, () => { URL.createObjectURL = orig;
          blob.arrayBuffer().then(ab => { const u = new Uint8Array(ab); let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192));
            JSZip.loadAsync(blob).then(zz => zz.file('word/document.xml').async('string')).then(xx => res({ xml: xx, b64: btoa(s), t: xx.replace(/<\/w:p>/g, '\n').replace(/<[^>]+>/g, '').replace(/&apos;/g, "'").replace(/&amp;/g, '&') })); }); }); })); }, [x, id, b64 || '']);
}
const resti = t => (String(t || '').match(/\{\{[^}\n]*\}\}?/g) || []);
(async () => {
  const br = await C.chromium.launch();
  const V = await C.apri(br, { ver: 'ver246', stato: stato() }); V.pg._dialoghi = []; V.pg._risposta = true;
  const v0 = await lettera(V.pg, NUOVO, 'b'); const d0 = V.pg._dialoghi.join(' | ');
  T('W00 ver246 (prima): col modello di variazione restano 13 nomi diversi e c\'è la domanda «non conosce»', new Set(resti(v0.t)).size === 13 && /non conosce/.test(d0), new Set(resti(v0.t)).size + ' nomi rimasti');
  const o0 = await lettera(V.pg, VECCHIO, 'b'); await V.ctx.close();
  const A = await C.apri(br, { stato: stato() }); const pg = A.pg; pg._risposta = true;
  const VERF = (fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8').match(/APP_VER = "(ver\d+)"/) || [])[1];
  T('W01 targhetta ' + VERF + ' (letta dal file)', new RegExp(VERF).test(await pg.evaluate(() => document.querySelector('.app-rev').textContent)));
  pg._dialoghi = []; const b = await lettera(pg, NUOVO, 'b'); const t = b.t || ''; const db = pg._dialoghi.join(' | ');
  T('W02 BETA: nessun segnaposto rimasto, nessuna domanda', !resti(t).length && !db && !b.err, resti(t).join(' ') + ' ' + db.slice(0, 200) + (b.err || ''));
  T('W03 intestazione: «Modifica contrattuale nr. 1 / … 11 settembre 2025 e con scadenza in data: 31 dicembre 2026»', /Modifica contrattuale nr\. 1 \/ contratto stipulato in data 11 settembre 2025 e con scadenza in data: 31 dicembre 2026/.test(t), (t.match(/Modifica[^\n]*/) || [''])[0]);
  T('W04 indirizzo = domicilio: «PROVA BETA / VIA DOM 9 / 20121 MILANO»', /Gent\.\nPROVA BETA\nVIA DOM 9\n20121 MILANO\n/.test(t), (t.match(/Gent\.[\s\S]{0,60}/) || [''])[0]);
  T('W05 «PROVA BETA, n. in PROVOPOLI l\'8 marzo 1980 e residente in PROVOPOLI – VIA UNO 1 - C.F. …»', /PROVA BETA, n\. in PROVOPOLI l'8 marzo 1980 e residente in PROVOPOLI – VIA UNO 1 - C\.F\. PRVBTE80C48F205X/.test(t));
  T('W06 tipo PRIMA della variazione (passaggio a indeterminato): «a tempo DETERMINATO … scadenza in data 31 dicembre 2026.»', /a tempo DETERMINATO stipulato in data 11 settembre 2025 e con scadenza in data 31 dicembre 2026\./.test(t));
  T('W07 corpo automatico: passaggio a indeterminato con la decorrenza', /modificato come segue: Trasformazione del rapporto di lavoro da tempo determinato a tempo indeterminato con decorrenza [^\n]*2027\./.test(t), (t.match(/modificato[^\n]*/) || [''])[0]);
  T('W08 «La Lavoratrice dichiara di accettare»; «Milano, 19 dicembre 2026»', /La Lavoratrice dichiara di accettare/.test(t) && /Milano, 19 dicembre 2026/.test(t));
  pg._dialoghi = []; const c = await lettera(pg, NUOVO, 'c'); const tc = c.t || ''; const dc = pg._dialoghi.join(' | ');
  T('W09 GAMMA (indeterminato): scadenza vuota senza domanda, «a tempo INDETERMINATO»', !dc && !resti(tc).length && /e con scadenza in data: \n/.test(tc) && /a tempo INDETERMINATO stipulato in data 25 febbraio 2021 e con scadenza in data \./.test(tc), dc.slice(0, 200));
  T('W10 GAMMA senza domicilio: indirizzo = residenza «VIA TRE 3 / 20200 ESEMPIO»; testo scritto a mano; «Il Lavoratore»; «Milano, 8 gennaio 2027»', /PROVA GAMMA\nVIA TRE 3\n20200 ESEMPIO\n/.test(tc) && /modificato come segue: Testo scritto a mano\./.test(tc) && /Il Lavoratore dichiara/.test(tc) && /Milano, 8 gennaio 2027/.test(tc));
  pg._dialoghi = []; const a = await lettera(pg, NUOVO, 'a'); const ta = a.t || '';
  T('W11 ALFA senza sesso: «Il Lavoratore / La Lavoratrice»; corpo «Passaggio dal livello D1 al livello D2 …»; «Milano, 1° marzo 2027»', /Il Lavoratore \/ La Lavoratrice dichiara/.test(ta) && /Passaggio dal livello D1 al livello D2 con decorrenza/.test(ta) && /Milano, 1° marzo 2027/.test(ta), (ta.match(/modificato[^\n]*/) || [''])[0]);
  const o1 = await lettera(pg, VECCHIO, 'b');
  T('W12 modello coi nomi di prima: lettera identica alla ver246', o0.t && o0.t === o1.t, (o1.t || '').slice(0, 200));
  T('W13 XML con <w:t> bilanciati', (b.xml.match(/<w:t[ >]/g) || []).length === (b.xml.match(/<\/w:t>/g) || []).length);
  if (process.env.MODVERO){
    pg._dialoghi = []; const vb = fs.readFileSync(process.env.MODVERO).toString('base64');
    for (const id of ['b', 'c']){ const r = await lettera(pg, '', id, vb);
      T('W14' + id + ' modello VERO: nessun segnaposto rimasto (' + id + ')', !r.err && !resti(r.t).length, (r.err || '') + resti(r.t).join(' '));
      if (process.env.OUT) fs.writeFileSync(path.join(process.env.OUT, 'Lettera variazione prova ' + id + '.docx'), Buffer.from(r.b64, 'base64')); }
  }
  T('W15 zero errori di pagina', A.E.length === 0 && V.E.length === 0, A.E.concat(V.E).join(' | '));
  await br.close(); R.fine();
})();
