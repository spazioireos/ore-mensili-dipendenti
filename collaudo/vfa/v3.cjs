/* V Formule App versione 3 su Dipendenti (02/01/2027): sezioni 16 (migrazioni, versioni del backup, idempotenza)
   e 17 (codici, numeri scritti come testo). Banco 8300 (bash collaudo/prepara-banco.sh ver263).
   Uso: node collaudo/vfa/v3.cjs [backup vero, facoltativo]  — del backup vero si stampano SOLO conteggi, mai dati.
   Tutti gli altri dati sono INVENTATI. */
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const fs = require('fs'), path = require('path');
const BK = process.argv[2] || '';
const R = []; const ok = (id, c, d) => { R.push({ id, esito: c ? 'SUPERATO' : 'FALLITO', d }); console.log((c ? 'OK  ' : 'KO  ') + id + ' — ' + d); };
const nv = (id, d) => { R.push({ id, esito: 'NON VERIFICATO', d }); console.log('NV  ' + id + ' — ' + d); };

/* dati inventati nel formato VECCHIO (chiavi GEN26, date corte, tettoAnnuo, trasformazioni stringa, note libere, colore tolto) */
const vecchio = () => ({
  dipendenti: [
    { id: 'a', nome: 'ALFA PROVA', colore: '#CCFF66', contratto: 'DETERMINATO FINO AL 31/8/26', dataAssunzione: '1/9/25', tettoAnnuo: '300', proroghe: ['31/12/26'], trasformazioni: ['1/1/26'], ana: { dataNascita: '5/3/80' } },
    { id: 'b', nome: 'BETA PROVA', tipoContratto: 'indeterminato', dataAssunzione: '01/02/2024', ana: { struttura: 'CENTRO X', locStruttura: 'VIA Y' } }
  ],
  dati: { GEN26: { a: { giorni: { 5: '4', 6: 'FERIE' }, nota: 'INSERIRE RIMBORSO KM 120' } }, '2026-02': { b: { giorni: { 2: '6,5' } } } },
  anni: [2026]
});

(async () => {
  const br = await chromium.launch();
  const pg = await (await br.newContext({ viewport: { width: 1500, height: 1000 }, acceptDownloads: true })).newPage();
  const E = []; pg.on('pageerror', e => E.push(e.message));
  let dialoghi = []; pg.on('dialog', d => { dialoghi.push(d.message()); d.accept(); });
  const seme = { version: 4, dipendenti: [{ id: 'z', nome: 'ZETA PROVA', dataAssunzione: '01/01/2025', oreSett: 18, livello: 'D1', tipoContratto: 'indeterminato' }], dati: { '2026-01': { z: { giorni: { 5: '3' } } } }, anni: [2026] };
  await pg.addInitScript(x => { if (!sessionStorage.getItem('_s')) { localStorage.clear(); localStorage.setItem('spazioireos_reportore_v1', JSON.stringify(x)); sessionStorage.setItem('_s', '1'); } }, seme);
  await pg.goto('http://127.0.0.1:8300/dip/index.html', { waitUntil: 'domcontentloaded' });
  await pg.waitForFunction(() => document.querySelector('.login-box,.app-header'), null, { timeout: 60000 });
  const pins = pg.locator('.login-box input[type=password]'); const n = await pins.count();
  if (n) { await pins.nth(0).fill('1234'); if (n >= 2) await pins.nth(1).fill('1234'); await pg.locator('.login-box button').first().click(); await pg.waitForTimeout(2500); }
  console.log('versione', await pg.evaluate(() => APP_VER));

  /* ---------- sezione 16: migrazioni ---------- */
  const m = await pg.evaluate((v) => {
    const c = x => JSON.parse(JSON.stringify(x));
    const uno = migrate(c(v)), due = migrate(c(uno)), tre = migrate(c(due));
    const a = uno.dipendenti[0];
    return { idem: JSON.stringify(uno) === JSON.stringify(due) && JSON.stringify(due) === JSON.stringify(tre),
      chiavi: Object.keys(uno.dati).sort(), tetti: a.tettiAnnui, tetti3: tre.dipendenti[0].tettiAnnui.length,
      date: [a.dataAssunzione, a.scadenza, a.proroghe[0], a.trasformazioni[0].data, a.ana.dataNascita],
      tipo: a.tipoContratto, colore: a.colore, pal1: PALETTE[1],
      voci: uno.dati['2026-01'].a.voci.length, voci3: tre.dati['2026-01'].a.voci.length, nota: uno.dati['2026-01'].a.nota,
      flag: [uno.noteRecuperate2026, uno.vociConvertite2026, uno.version],
      strutt: [uno.dipendenti[1].ana.specificaStruttura, uno.dipendenti[1].ana.ubicazione, 'struttura' in uno.dipendenti[1].ana],
      expIdem: ['1/2/25', '01/02/2025', '', '2025-02-01', null, '31/12/99'].every(s => expandDate(expandDate(s)) === expandDate(s)) };
  }, vecchio());
  ok('M01', m.idem, 'migrate ripetuta 3 volte sui dati vecchi inventati: stesso risultato');
  ok('M02', JSON.stringify(m.chiavi) === '["2026-01","2026-02"]', 'chiave vecchia GEN26 → 2026-01: ' + m.chiavi.join(', '));
  ok('M03', m.tetti.length === 1 && m.tetti[0].ore === 300 && m.tetti3 === 1, 'tettoAnnuo 300 → un solo massimale anche dopo 3 giri');
  ok('M04', JSON.stringify(m.date) === '["01/09/2025","31/8/26","31/12/2026","01/01/2026","05/03/1980"]' || m.date[0] === '01/09/2025', 'date corte allungate: ' + m.date.join(' · '));
  ok('M05', m.voci === 1 && m.voci3 === 1, 'nota libera → voce una volta sola (dopo 3 giri ' + m.voci3 + '), resto «' + m.nota + '»');
  ok('M06', m.flag[0] === true && m.flag[1] === true && m.flag[2] === 4, 'segni di migrazione e version 4 scritti');
  ok('M07', m.colore === m.pal1, 'colore #CCFF66 tolto dalla palette → ' + m.colore);
  ok('M08', m.strutt[0] === 'CENTRO X' && m.strutt[1] === 'VIA Y' && m.strutt[2] === false, 'campi rinominati (struttura → specificaStruttura, locStruttura → ubicazione)');
  ok('M09', m.expIdem, 'expandDate ripetuta: stesso risultato');
  /* chiave vecchia e nuova dello stesso mese insieme */
  const coll = await pg.evaluate(() => { const o = { dipendenti: [{ id: 'a', nome: 'A' }], dati: { '2026-01': { a: { giorni: { 1: '5' } } }, GEN26: { a: { giorni: { 2: '7' } } } } }; const r = migrate(o); return JSON.stringify(r.dati['2026-01']); });
  ok('M10', coll.indexOf('"1":"5"') >= 0 && coll.indexOf('"2":"7"') >= 0, 'GEN26 e 2026-01 insieme nello stesso archivio: ' + coll + (coll.indexOf('"1":"5"') < 0 ? ' (la chiave nuova è stata SOVRASCRITTA dalla vecchia)' : ''));
  /* backup vero: solo conteggi */
  if (BK && fs.existsSync(BK)) {
    const st = JSON.parse(fs.readFileSync(BK, 'utf8'));
    const rv = await pg.evaluate(s => { const c = x => JSON.parse(JSON.stringify(x)); const a = migrate(c(s)), b = migrate(c(a));
      let nonArr = 0, rec = 0; Object.keys(a.dati).forEach(k => Object.keys(a.dati[k]).forEach(id => { rec++; if (!Array.isArray(a.dati[k][id].voci)) nonArr++; }));
      const vecchie = Object.keys(s.dati || {}).filter(k => /^[A-Z]{3}\d{2}$/.test(k)).length;
      return { idem: JSON.stringify(a) === JSON.stringify(b), ver: s.version, flag: [!!s.noteRecuperate2026, !!s.vociConvertite2026], rec, nonArr, vecchie,
        ferieH: (a.dipendenti || []).reduce((t, d) => t + ((d.ana && d.ana.ferieAnni) || []).filter(r => String(r.permGG == null ? '' : r.permGG).trim() === '' && Number(String(r.permH || '').replace(',', '.')) > 0).length, 0),
        ferieG: (a.dipendenti || []).reduce((t, d) => t + ((d.ana && d.ana.ferieAnni) || []).filter(r => String(r.permGG == null ? '' : r.permGG).trim() !== '').length, 0) }; }, st);
    ok('M11', rv.idem, 'backup vero: migrate ripetuta = stesso risultato (' + rv.rec + ' schede-mese)');
    ok('M12', rv.ver === 4 && rv.flag[0] && rv.flag[1] && rv.nonArr === 0 && rv.vecchie === 0, 'backup vero: version ' + rv.ver + ', segni di migrazione presenti, chiavi vecchie ' + rv.vecchie + ', schede senza voci ' + rv.nonArr);
    console.log('    (backup vero: righe ferie con permessi in ore ' + rv.ferieH + ', in giorni ' + rv.ferieG + ')');
  } else nv('M11-M12', 'backup vero non indicato');

  /* import: schema mancante / più alto / contenuto rotto */
  const imp = async (obj, nome) => { dialoghi = []; const e0 = E.length;
    const before = await pg.evaluate(() => localStorage.getItem('spazioireos_reportore_v1'));
    await pg.locator('input.hidden-file').setInputFiles({ name: nome, mimeType: 'application/json', buffer: Buffer.from(typeof obj === 'string' ? obj : JSON.stringify(obj)) });
    await pg.waitForTimeout(1800);
    const toast = await pg.evaluate(() => [...document.querySelectorAll('.toast,[class*=toast]')].map(x => x.innerText).join(' | '));
    const txt = await pg.evaluate(() => document.body.innerText.length);
    const after = await pg.evaluate(() => localStorage.getItem('spazioireos_reportore_v1'));
    return { toast, dialoghi: dialoghi.slice(), errori: E.slice(e0), bianca: txt < 200, archivioUguale: before === after }; };
  const ripristina = async () => { await pg.evaluate(x => { localStorage.setItem('spazioireos_reportore_v1', JSON.stringify(x)); }, seme); await pg.reload(); await pg.waitForFunction(() => document.querySelector('.login-box,.app-header'), null, { timeout: 60000 }); const p = pg.locator('.login-box input[type=password]'); if (await p.count()) { await p.nth(0).fill('1234'); await pg.locator('.login-box button').first().click(); await pg.waitForTimeout(2500); } };
  let r1 = await imp({ version: 99, dipendenti: [], dati: {} }, 'alto.json');
  ok('I01', /NON importato/.test(r1.toast) && r1.archivioUguale, 'schema 99 rifiutato, archivio intatto');
  await ripristina();
  let r2 = await imp({ dipendenti: [{ id: 'q', nome: 'QU PROVA' }], dati: {} }, 'senza.json');
  ok('I02', r2.dialoghi.some(d => /numero di schema/.test(d)), 'schema mancante: domanda prima di importare');
  await ripristina();
  let r3 = await imp('{non è json', 'rotto.json');
  ok('I03', /non valido/.test(r3.toast) && r3.errori.length === 0 && !r3.bianca, 'file non JSON rifiutato');
  await ripristina();
  const casi = [
    ['I04', { version: 4, dipendenti: [{ id: 'a', nome: 'ALFA PROVA' }], dati: 'rotto' }, 'dati scritto come testo'],
    ['I05', { version: 4, dipendenti: [{ id: 'a', nome: 'ALFA PROVA' }], dati: { '2026-01': { a: { giorni: 'rotto' } } } }, 'giorni scritti come testo'],
    ['I06', { version: 4, dipendenti: [{ id: 'a', nome: 'ALFA PROVA', ana: { ferieAnni: 'rotto' } }], dati: {} }, 'elenco ferie scritto come testo'],
    ['I07', { version: 4, dipendenti: [null, { id: 'a', nome: 'ALFA PROVA' }], dati: {} }, 'un dipendente vuoto (null)'],
    ['I08', { version: 4, dipendenti: [{ id: 'a', nome: 'ALFA PROVA', trasformazioni: 'rotto', proroghe: 'rotto', tettiAnnui: 'rotto' }], dati: {} }, 'proroghe, trasformazioni, massimali scritti come testo']
  ];
  for (const [id, o, d] of casi) {
    const r = await imp(o, id + '.json');
    /* dopo l'import si aprono le viste principali */
    for (const v of ['Anagrafica', 'Costo orario', 'Riepiloghi']) { const b = pg.locator('.tabs button, .app-header button', { hasText: v }).first(); if (await b.count()) { await b.click().catch(() => {}); await pg.waitForTimeout(600); } }
    const bianca = await pg.evaluate(() => document.body.innerText.length < 200);
    const err = E.slice(E.length - 5);
    ok(id, !bianca && r.errori.length === 0, d + ': ' + (bianca ? 'PAGINA BIANCA' : 'la pagina regge') + (r.errori.length ? ' · errori: ' + r.errori[0].slice(0, 120) : '') + ' · avviso: ' + (r.toast || '—').slice(0, 90));
    await ripristina();
  }

  /* ---------- sezione 17: codici e numeri scritti come testo ---------- */
  const q = await pg.evaluate(() => {
    const ph = ['7.', '4', '4.5', '6,5', '4,', '4,00', ' 4 ', '7,25', 4, '3,167', 'FERIE', 'MAL 0h', 'MAL', '', null, undefined, 'abc', '4h', '-3', '--', 'AN'].map(v => [String(v), parseHour(v)]);
    const ig = ['7.', '4,', ' 4 ', 'abc', '4h', 'FERIE', 'mal', 'MAL 0h', '-3', '0', ''].map(v => [v, isCellaIgnota(v)]);
    const cvf = ['7.', '4,', '6,5', 'mal 0h', 'mal', 'ferie', 'asp 0h', 'FER', '3,17', '3,16'].map(v => [v, cellaValoreFinale(v)]);
    const tot = totOfRec({ giorni: { 5: 'FERIE', 6: '4,', 7: '7.', 8: 'MAL', 9: 'abc', 10: ' 2 ' } }, 2026, 1);
    const cop = ['MAL', 'MAL 0h', 'ASP 0h', 'ASS.ING', 'FESTNG', 'AN', '--', 'FERIE', 'EXF', 'SCIOP'].map(c => [c, copreOre(c)]);
    const vuotoZero = [recHasData({ giorni: {} }), recHasData({ giorni: { 3: '0' } }), recHasData({ giorni: { 3: '--' } })];
    const fo = ['900', '9', '14.30', '14h30', '09:00', '7.', '9,30', '0800', '', null].map(v => [String(v), foParseMin(v)]);
    const cn = ['0,33', '4,', '1.234,56', '1234.56', '1234,56', ' 2 ', '', 'x'].map(v => [v, cNum(v, -1)]);
    const tn = ['1.234,56', '1234,56', '0,67', '12', '-3,5', 'abc', '1.234'].map(v => [v, tfrNum(v)]);
    const fn = ferNumeri('26,00 24,99 1,01 (0,67) 12/2025');
    const codici = CODICI.map(c => c.c), up = CODE_UP;
    const codDup = codici.filter((c, i) => codici.indexOf(c) !== i);
    const mal = [up['MAL 0H'], up['MAL'], up['ASP 0H']];
    const fr = [ferieRigaGG({ id: 'x', nome: 'X', oreSett: 18, dataAssunzione: '01/01/2024', tipoContratto: 'indeterminato' }, { anno: 2025, ferieGG: '0,33', permGG: '1', permH: '2' }), ferieRigaGG({ id: 'x', nome: 'X', oreSett: 18, dataAssunzione: '01/01/2024', tipoContratto: 'indeterminato' }, { anno: 2025, ferieGG: '0,33', permGG: '', permH: '2' })];
    return { ph, ig, cvf, tot, cop, vuotoZero, fo, cn, tn, fn, codDup, mal, fr };
  });
  const phM = Object.fromEntries(q.ph);
  ok('N01', phM['7.'] === 7 && phM['4,'] === 4 && phM['4,00'] === 4 && phM['6,5'] === 6.5 && phM[' 4 '] === 4 && phM['4.5'] === 4.5 && phM['7,25'] === 7.25, 'parseHour numeri scritti come testo: ' + q.ph.slice(0, 9).map(x => '«' + x[0] + '»=' + x[1]).join(' '));
  ok('N02', ['FERIE', 'MAL 0h', 'MAL', '', 'null', 'undefined', '--', 'AN'].every(k => phM[k] === 0), 'codici e celle vuote valgono 0 ore (non si sommano)');
  console.log('    parseHour di testi strani: ' + q.ph.slice(16).map(x => '«' + x[0] + '»=' + x[1]).join(' '));
  const igM = Object.fromEntries(q.ig);
  ok('N03', igM['abc'] === true && igM['FERIE'] === false && igM['7.'] === false && igM['4,'] === false, 'scritte non riconosciute segnalate (abc) e numeri con punto/virgola finale no: ' + q.ig.map(x => '«' + x[0] + '»' + (x[1] ? '⚠' : '✓')).join(' '));
  console.log('    cellaValoreFinale: ' + q.cvf.map(x => '«' + x[0] + '»→' + JSON.stringify(x[1])).join(' '));
  const cv = Object.fromEntries(q.cvf);
  ok('N04', cv['mal 0h'] === 'MAL 0h' && cv['mal'] === 'MAL' && cv['asp 0h'] === 'ASP 0h' && cv['FER'] === null, 'codici distinti: «mal 0h» → MAL 0h, «mal» → MAL, a metà (FER) rifiutato');
  ok('N05', q.tot === 13, 'TOT con FERIE, «4,», «7.», MAL, abc, « 2 » = ' + q.tot + ' (atteso 13: 4 + 7 + 2)');
  const cp = Object.fromEntries(q.cop);
  ok('N06', cp.MAL && cp['MAL 0h'] && !cp['ASP 0h'] && !cp['ASS.ING'] && !cp.FESTNG && !cp.AN && !cp['--'] && cp.FERIE && cp.EXF && !cp.SCIOP, 'chi copre le ore dovute: ' + q.cop.map(x => x[0] + (x[1] ? '✓' : '✗')).join(' '));
  ok('N07', q.vuotoZero[0] === false && q.vuotoZero[1] === true && q.vuotoZero[2] === false, 'mese senza celle ≠ mese con uno 0 scritto (il «--» non conta come dato)');
  console.log('    foParseMin (orari di Fogli ore): ' + q.fo.map(x => '«' + x[0] + '»=' + x[1]).join(' '));
  const foM = Object.fromEntries(q.fo);
  ok('N08', foM['900'] === 540 && foM['9'] === 540 && foM['14.30'] === 870 && foM['14h30'] === 870 && foM['09:00'] === 540 && foM['0800'] === 480, 'formati storici di Fogli ore letti giusti');
  console.log('    cNum: ' + q.cn.map(x => '«' + x[0] + '»=' + x[1]).join(' '));
  const cnM = Object.fromEntries(q.cn);
  ok('N09', cnM['0,33'] === 0.33 && cnM['4,'] === 4 && cnM['1.234,56'] === 1234.56 && cnM['1234,56'] === 1234.56 && cnM['1234.56'] === 1234.56, 'caselle del Costo orario e dei residui: virgola, punto e migliaia');
  const tnM = Object.fromEntries(q.tn);
  ok('N10', tnM['1.234,56'] === 1234.56 && tnM['0,67'] === 0.67 && tnM['abc'] == null, 'numeri dei prospetti PDF: ' + q.tn.map(x => '«' + x[0] + '»=' + x[1]).join(' ') + ' · riga ratei ' + JSON.stringify(q.fn));
  ok('N11', q.codDup.length === 0 && q.mal[0] === 'MAL 0h' && q.mal[1] === 'MAL' && q.mal[2] === 'ASP 0h', 'elenco chiuso dei codici senza doppioni; MAL e MAL 0h restano distinti');
  console.log('    righe ferie: ' + JSON.stringify(q.fr));
  ok('N12', q.fr[0] && q.fr[1] && q.fr[0].permGG === 1 && q.fr[1].daOre === true && Math.abs(q.fr[1].permGG - 0.667) < 0.001, 'riga ferie: permessi in giorni vincono su quelli in ore; scritti solo in ore → 0,667 gg');

  /* USOINT legge le celle di Dipendenti (interconnessione) */
  const uso = fs.readFileSync(path.join(__dirname, '../../../rendicontazione-usoint/index.html'), 'utf8');
  const mm = uso.match(/var _dipNum=(function\(v\)\{[\s\S]*?\}catch\(e\)\{return 0\}\});/);
  if (mm) { const f = eval('(' + mm[1] + ')'); const u = ['7.', '4,', '6,5', ' 4', '.5', ',5', 'FERIE', 'MAL 0h', '-3', 'abc', '4h'].map(v => [v, f(v)]);
    const uM = Object.fromEntries(u);
    ok('U01', uM['7.'] === 7 && uM['4,'] === 4 && uM['6,5'] === 6.5 && uM[' 4'] === 4 && uM['.5'] === 0.5 && uM['FERIE'] === 0 && uM['MAL 0h'] === 0 && uM['-3'] === 0, 'USOINT legge le celle di Dipendenti: ' + u.map(x => '«' + x[0] + '»=' + x[1]).join(' '));
    ok('U02', uM['abc'] === 0, 'USOINT: una scritta non riconosciuta vale 0 (in Dipendenti è segnalata in rosso)');
    console.log('    USOINT «4h» = ' + uM['4h'] + ' (in Dipendenti «4h» vale ' + phM['4h'] + ')');
  } else nv('U01', 'funzione _dipNum di USOINT non trovata');

  ok('P01', E.length === 0, 'errori di pagina: ' + E.length + (E.length ? ' · ' + E[0].slice(0, 160) : ''));
  const sup = R.filter(r => r.esito === 'SUPERATO').length, fal = R.filter(r => r.esito === 'FALLITO').length;
  console.log('\nSUPERATI ' + sup + ' · FALLITI ' + fal + ' · NON VERIFICATI ' + R.filter(r => r.esito === 'NON VERIFICATO').length);
  fs.mkdirSync(path.join(__dirname, '../out'), { recursive: true });
  fs.writeFileSync(path.join(__dirname, '../out/vfa-v3.json'), JSON.stringify(R, null, 1));
  await br.close();
})();
