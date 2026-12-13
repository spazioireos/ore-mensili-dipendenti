/* ver237 — audit del sistema contrattuale del 13/12/2026 (Christian: «P1, p2, p3 nu*»), parte Dipendenti:
   P3/M3 lettera Contratto con livello e ore alla data di stipula; M5 segnaposto uniformi (CF = CODICE_FISCALE, DATA_nascita = DATA_NASCITA…,
   SESSO, CAP_RESIDENZA, EMAIL); M4 segnaposto spezzati da Word, dati vuoti e segnaposto sconosciuti → domanda con scelta; M9 avviso sul modello di serie.
   Modelli Word INVENTATI costruiti nella pagina. Confronto con la ver236 (.banco/ver236). Uso: node collaudo/ver237.cjs (banco su :8300) */
const C = require('./a00-comune.cjs'); const fs = require('fs'); const path = require('path'); const cp = require('child_process');
const R = C.contatore('ver237'); const T = R.T;
const XML = (corpo) => '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>' + corpo + '</w:body></w:document>';
const P = (t) => '<w:p><w:r><w:t xml:space="preserve">' + t + '</w:t></w:r></w:p>';
const MOD_C = XML(P('Livello {{LIVELLO}} ore {{MONTE_ORE_SETTIMANALE}}') + P('Nata il {{DATA_nascita}} / {{DATA NASCITA}}') +
  '<w:p><w:r><w:t>CF {{CODICE_</w:t></w:r><w:r><w:rPr><w:b/></w:rPr><w:t>FISCALE}} e {{CF}}</w:t></w:r></w:p>' + P('Sesso {{SESSO}} CAP {{CAP_RESIDENZA}} mail {{EMAIL}} / {{INDIRIZZO_EMAIL}}') + P('Ignoto {{PIPPO}} contratto {{DATA_CONTRATTO}}'));
const MOD_P = XML(P('Proroga di {{COGNOME}} {{NOME}} CF {{CODICE_FISCALE}} / {{CF}} sesso {{SESSO}} res {{INDIRIZZO_RESIDENZA}} / {{IND_RESIDENZA}} nuova scadenza {{SCAD_NUOVA}}'));
function stato(){
  const st = C.statoBase(); const b = st.dipendenti[1];
  b.ana = Object.assign(b.ana, { dataContratto: '10/09/2025', cf: 'BTAPRV80A01F205X', dataNascita: '01/01/1980', sesso: 'F', capRes: '20100', indRes: 'VIA UNO 1', email: 'beta@prova.it' });
  b.trasformazioni = [{ data: '01/03/2026', livello: 'D3', oreSett: 25 }]; b.proroghe = ['31/08/2027'];
  return st;
}
async function lettera(pg, quale, modello, risposta){
  await pg.evaluate(([q, m]) => { const z = new JSZip(); z.file('[Content_Types].xml', '<Types/>'); z.file('word/document.xml', m);
    return z.generateAsync({ type: 'base64' }).then(b => localStorage.setItem(q === 'c' ? 'spazioireos_contratto_template_v1' : 'spazioireos_proroga_template_v1', b)); }, [quale, modello]);
  pg._dialoghi = []; pg._risposta = risposta;
  const p = pg.waitForEvent('download', { timeout: 8000 }).catch(() => null);
  const msg = await pg.evaluate(q => new Promise(res => { const st = JSON.parse(localStorage.getItem('spazioireos_reportore_v1')); const dp = st.dipendenti.find(d => d.id === 'b');
    (q === 'c' ? generaContratto : generaProroga)(dp, e => res('ERR ' + (e && e.message)), av => res('OK' + (av || ''))); setTimeout(() => res('TIMEOUT'), 6000); }), quale);
  const dl = await p; let testo = '';
  if (dl){ const f = path.join(C.OUT, 'v237-' + quale + '.docx'); await dl.saveAs(f); testo = cp.execSync('unzip -p "' + f + '" word/document.xml').toString().replace(/<[^>]*>/g, ''); }
  return { msg, testo, dialoghi: pg._dialoghi.slice(), nome: dl ? dl.suggestedFilename() : '' };
}
(async () => {
  const br = await C.chromium.launch();
  { const V = await C.apri(br, { ver: 'ver236', stato: stato() });
    const r = await lettera(V.pg, 'c', MOD_C, true);
    T('V00 ver236 (prima): livello e ore di OGGI (D3, 25) con la data del contratto 2025; CF spezzato e DATA NASCITA a parole non compilati; nessuna domanda', /Livello D3 ore 25,00/.test(r.testo) && /\{\{CODICE_FISCALE\}\}|CODICE_FISCALE/.test(r.testo) && r.dialoghi.length === 0, r.testo.slice(0, 220));
    await V.ctx.close(); }
  const A = await C.apri(br, { stato: stato() }); const pg = A.pg;
  const VERF = (fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8').match(/APP_VER = "(ver\d+)"/) || [])[1];
  T('V01 targhetta ' + VERF + ' (letta dal file)', /^ver\d+$/.test(VERF) && new RegExp(VERF).test(await pg.evaluate(() => document.querySelector('.app-rev').textContent)));
  /* P3 */
  let r = await lettera(pg, 'c', MOD_C, true);
  T('V02 P3: lettera Contratto con D2 e 19 ore (valori alla stipula del 10/09/2025), non D3/25', /Livello D2 ore 19,00/.test(r.testo), r.testo.slice(0, 120));
  T('V03 M5: DATA_nascita e «DATA NASCITA» a parole compilati uguali', /Nata il 1 gennaio 1980 \/ 1 gennaio 1980/.test(r.testo), r.testo);
  T('V04 M4/M5: CODICE_FISCALE spezzato da Word ricomposto; {{CF}} = CODICE_FISCALE', /CF BTAPRV80A01F205X e BTAPRV80A01F205X/.test(r.testo));
  T('V05 M5: SESSO, CAP_RESIDENZA, EMAIL e INDIRIZZO_EMAIL compilati', /Sesso F CAP 20100 mail beta@prova\.it \/ beta@prova\.it/.test(r.testo));
  T('V06 M4: domanda prima di scaricare con il segnaposto sconosciuto {{PIPPO}}; con OK si scarica e {{PIPPO}} resta', r.dialoghi.length === 1 && /\{\{PIPPO\}\}/.test(r.dialoghi[0]) && /Ignoto \{\{PIPPO\}\}/.test(r.testo) && new RegExp('^Contratto - BETA PROVA - .* - ' + VERF + ' - ').test(r.nome), (r.dialoghi[0] || '').slice(0, 200));
  r = await lettera(pg, 'c', MOD_C, false);
  T('V07 M4: con Annulla la lettera non si scarica e il messaggio lo dice', r.testo === '' && /^ERR Lettera non generata \(annullata da te\)/.test(r.msg), r.msg);
  /* dati vuoti */
  await pg.evaluate(() => { const st = JSON.parse(localStorage.getItem('spazioireos_reportore_v1')); st.dipendenti[1].ana.email = ''; localStorage.setItem('spazioireos_reportore_v1', JSON.stringify(st)); });
  r = await lettera(pg, 'c', MOD_C.replace('{{PIPPO}}', 'niente'), true);
  T('V08 M4: dato vuoto usato dal modello (EMAIL) → domanda «Dati vuoti…: EMAIL»', r.dialoghi.length === 1 && /Dati vuoti[^\n]*EMAIL/.test(r.dialoghi[0]) && !/non conosce/.test(r.dialoghi[0]), r.dialoghi[0]);
  await pg.evaluate(() => { const st = JSON.parse(localStorage.getItem('spazioireos_reportore_v1')); st.dipendenti[1].ana.email = 'beta@prova.it'; localStorage.setItem('spazioireos_reportore_v1', JSON.stringify(st)); });
  r = await lettera(pg, 'c', MOD_C.replace('{{PIPPO}}', 'niente'), true);
  T('V09 modello completo: nessuna domanda; messaggio senza avvisi sul modello (personalizzato)', r.dialoghi.length === 0 && r.msg === 'OK', r.msg);
  /* Proroga */
  r = await lettera(pg, 'p', MOD_P, true);
  T('V10 Proroga: CODICE_FISCALE/CF, SESSO, INDIRIZZO_RESIDENZA/IND_RESIDENZA compilati; scadenza nuova dell\'evento', /CF BTAPRV80A01F205X \/ BTAPRV80A01F205X sesso F res VIA UNO 1 \/ VIA UNO 1 nuova scadenza 31 agosto 2027/.test(r.testo) && r.dialoghi.length === 0, r.testo);
  /* M9 modello di serie */
  await pg.evaluate(() => localStorage.removeItem('spazioireos_contratto_template_v1'));
  pg._risposta = true;
  const ser = await pg.evaluate(() => new Promise(res => { const st = JSON.parse(localStorage.getItem('spazioireos_reportore_v1')); const dp = st.dipendenti.find(d => d.id === 'b');
    generaContratto(dp, e => res('ERR ' + e.message), av => res('OK' + (av || ''))); setTimeout(() => res('TIMEOUT'), 6000); }));
  T('V11 M9: con il modello di serie il messaggio lo dice', /Usato il modello di serie/.test(ser), ser);
  await pg.evaluate(() => { _modelliFuoriCloud = ['c']; localStorage.setItem('spazioireos_contratto_template_v1', localStorage.getItem('spazioireos_proroga_template_v1')); });
  const fuori = await pg.evaluate(() => avvisoModello('c', true));
  T('V12 M9: modello personalizzato rimasto fuori dal cloud → avviso', /troppo grande per il cloud/.test(fuori));
  /* il pulsante vero nella scheda */
  await C.vai(pg, 'ana'); await pg.locator('button', { hasText: 'BETA PROVA' }).first().click().catch(() => {}); await pg.waitForTimeout(400);
  pg._risposta = true; const d0 = pg.waitForEvent('download', { timeout: 8000 }).catch(() => null);
  await pg.locator('button', { hasText: '📄 Contratto' }).first().click().catch(() => {}); const dd = await d0;
  T('V13 il pulsante «📄 Contratto» della scheda scarica la lettera', !!dd, dd ? dd.suggestedFilename() : 'nessun download');
  T('V14 nessun errore di pagina', A.E.length === 0, A.E.join(' | '));
  await br.close(); console.log(`\nver237: ${R.P} superati, ${R.F} falliti`); process.exit(R.F ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
