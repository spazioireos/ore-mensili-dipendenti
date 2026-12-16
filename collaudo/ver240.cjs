/* ver240 (16/12/2026, Christian: «procedi» dopo l'errore «Failed to execute 'setItem' on 'Storage': Setting the value of
   'spazioireos_contratto_template_v1' exceeded the quota»): i modelli Word (contratto, proroga, trasformazione) si salvano
   COMPRESSI; con la memoria del browser piena l'avviso è in italiano e dice quanto occupa ogni app. Modelli INVENTATI.
   Confronto con la ver239 (.banco/ver239: python3 collaudo/rigenera.py ver239). Uso: node collaudo/ver240.cjs (banco su :8300) */
const C = require('./a00-comune.cjs'); const fs = require('fs'); const path = require('path'); const cp = require('child_process');
const R = C.contatore('ver240'); const T = R.T;
let corpo = ''; for (let i = 0; i < 1500; i++) corpo += '<w:p><w:r><w:t xml:space="preserve">Paragrafo ' + i + ' del contratto di {{NOME}} {{COGNOME}}, codice fiscale {{CODICE_FISCALE}}.</w:t></w:r></w:p>';
const XML = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>' + corpo + '</w:body></w:document>';
/* carica il modello con la funzione dell'app (file .docx costruito nella pagina) e torna lunghezza salvata ed esito */
async function carica(pg, fn, chiave, xml){
  return pg.evaluate(([fn, chiave, xml]) => { const z = new JSZip(); z.file('[Content_Types].xml', '<Types/>'); z.file('word/document.xml', xml);
    return z.generateAsync({ type: 'blob', compression: 'DEFLATE' }).then(b => new Promise(res => {
      window[fn](new File([b], 'modello.docx'), (err, n) => { const v = localStorage.getItem(chiave); res({ err: err ? String(err.message || err) : '', n, len: v ? v.length : 0, file: b.size }); }); })); }, [fn, chiave, xml]);
}
async function riempi(pg){ /* riempie la memoria fino in fondo con dati finti di «Collaboratori» */
  return pg.evaluate(() => { let n = 0; const pezzi = [500000, 50000, 5000, 500, 50]; for (const p of pezzi){ const s = 'x'.repeat(p); for (;;){ try{ localStorage.setItem('spazioireos_opoc_prova_' + (n++), s); }catch(e){ break; } } } return n; });
}
(async () => {
  const br = await C.chromium.launch();
  /* ver239: senza compressione e messaggio inglese */
  let s239;
  { const V = await C.apri(br, { ver: 'ver239' });
    s239 = await carica(V.pg, 'aggiornaModello', 'spazioireos_contratto_template_v1', XML);
    await V.pg.evaluate(() => localStorage.removeItem('spazioireos_contratto_template_v1'));
    await riempi(V.pg); const q = await carica(V.pg, 'aggiornaModello', 'spazioireos_contratto_template_v1', XML);
    T('V00 ver239 (prima): modello salvato senza compressione; memoria piena → messaggio tecnico in inglese', s239.len > 0 && /exceeded the quota/.test(q.err), 'len ' + s239.len + ' · ' + q.err.slice(0, 120));
    await V.ctx.close(); }
  const A = await C.apri(br, {}); const pg = A.pg;
  const VERF = (fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8').match(/APP_VER = "(ver\d+)"/) || [])[1];
  T('V01 targhetta ' + VERF + ' (letta dal file)', /^ver\d+$/.test(VERF) && new RegExp(VERF).test(await pg.evaluate(() => document.querySelector('.app-rev').textContent)));
  const sc = await carica(pg, 'aggiornaModello', 'spazioireos_contratto_template_v1', XML);
  T('V02 contratto: salvato compresso, molto più piccolo della ver239 (' + sc.len + ' contro ' + s239.len + ' caratteri)', !sc.err && sc.len > 0 && sc.len < s239.len * 0.5, JSON.stringify(sc));
  const sp = await carica(pg, 'aggiornaModelloProroga', 'spazioireos_proroga_template_v1', XML);
  const st = await carica(pg, 'aggiornaModelloTrasformazione', 'spazioireos_trasformazione_template_v1', XML);
  T('V03 proroga e trasformazione: salvati compressi', !sp.err && !st.err && sp.len > 0 && sp.len < s239.len * 0.5 && st.len < s239.len * 0.5, sp.len + ' / ' + st.len);
  /* la lettera si genera ancora dal modello compresso */
  pg._risposta = true;
  const dlp = pg.waitForEvent('download', { timeout: 10000 }).catch(() => null);
  const msg = await pg.evaluate(() => new Promise(res => { const s = JSON.parse(localStorage.getItem('spazioireos_reportore_v1')); const dp = s.dipendenti[0];
    generaContratto(dp, e => res('ERR ' + (e && e.message)), av => res('OK')); setTimeout(() => res('TIMEOUT'), 8000); }));
  const dl = await dlp; let testo = '';
  if (dl){ const f = path.join(C.OUT, 'v240-c.docx'); await dl.saveAs(f); testo = cp.execSync('unzip -p "' + f + '" word/document.xml', { maxBuffer: 50e6 }).toString().replace(/<[^>]*>/g, ''); }
  T('V04 la lettera Contratto si genera dal modello compresso (1500 paragrafi, segnaposto compilati)', msg === 'OK' && /Paragrafo 1499 del contratto/.test(testo) && !/\{\{NOME\}\}/.test(testo), msg + ' · ' + testo.slice(0, 100));
  /* memoria piena */
  const datiPrima = await pg.evaluate(() => localStorage.getItem('spazioireos_reportore_v1'));
  const modPrima = await pg.evaluate(() => localStorage.getItem('spazioireos_contratto_template_v1'));
  await riempi(pg);
  let casuale = ''; for (let i = 0; i < 3000; i++) casuale += Math.random().toString(36).slice(2); /* testo che non si comprime: più grande del modello di prima */
  const XML2 = XML.replace('</w:body>', '<w:p><w:r><w:t>' + casuale + '</w:t></w:r></w:p></w:body>');
  const q = await carica(pg, 'aggiornaModello', 'spazioireos_contratto_template_v1', XML2);
  T('V05 memoria piena: avviso in italiano «NON è stato salvato … è piena», con il peso del modello', /^Il modello del contratto NON è stato salvato: la memoria di questo browser/.test(q.err) && /Il modello pesa \d+,\d\d MB/.test(q.err) && !/exceeded/.test(q.err), q.err.slice(0, 160));
  T('V06 l\'avviso dice quanto occupa ogni app (Collaboratori per prima) e il totale', /Adesso la memoria è occupata così: Collaboratori — dati e backup \d+,\d\d MB/.test(q.err) && /Dipendenti — modello contratto/.test(q.err) && /Dipendenti — dati/.test(q.err) && /\(in tutto \d+,\d\d MB\)/.test(q.err), q.err.slice(160, 520));
  const datiDopo = await pg.evaluate(() => localStorage.getItem('spazioireos_reportore_v1'));
  const modDopo = await pg.evaluate(() => localStorage.getItem('spazioireos_contratto_template_v1'));
  T('V07 il modello di prima e i dati sono rimasti com\'erano', datiDopo === datiPrima && modDopo === modPrima && /non ho cancellato niente/.test(q.err));
  const qp = await carica(pg, 'aggiornaModelloProroga', 'spazioireos_proroga_template_v1', XML2);
  T('V08 stesso avviso per la proroga', /^Il modello della proroga NON è stato salvato/.test(qp.err), qp.err.slice(0, 80));
  /* messaggio a video: la casella del modello in Anagrafica mostra l'avviso */
  await C.vai(pg, 'ana'); await pg.waitForTimeout(600);
  const inp = pg.locator('input[type=file][accept=".docx"]').first(); let avvisoVideo = ''; const nInp = await inp.count();
  if (await inp.count()){
    const f = path.join(C.OUT, 'v240-grande.docx'); await pg.evaluate(x => x, 0);
    const b64 = await pg.evaluate(x => { const z = new JSZip(); z.file('[Content_Types].xml', '<Types/>'); z.file('word/document.xml', x); return z.generateAsync({ type: 'base64', compression: 'DEFLATE' }); }, XML2);
    fs.writeFileSync(f, Buffer.from(b64, 'base64')); await inp.setInputFiles(f); await pg.waitForTimeout(2500);
    avvisoVideo = await pg.evaluate(() => document.body.innerText.match(/⚠️ Il modello [^\n]*/) ? document.body.innerText.match(/⚠️ Il modello [^\n]*/)[0] : '');
  }
  T('V09 a video, caricando il file dall\'Anagrafica, compare l\'avviso in italiano', /NON è stato salvato/.test(avvisoVideo), avvisoVideo.slice(0, 120) || ('(caselle del file: ' + nInp + ')'));
  await pg.evaluate(() => { const k = []; for (let i = 0; i < localStorage.length; i++){ const x = localStorage.key(i); if (/^spazioireos_opoc_prova_/.test(x)) k.push(x); } k.forEach(x => localStorage.removeItem(x)); });
  T('V10 zero errori di pagina', A.E.length === 0, A.E.join(' | '));
  await br.close(); R.fine();
})().catch(e => { console.error(e); process.exit(1); });
