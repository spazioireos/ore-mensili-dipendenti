/* V Formule App (dati veri): uso  node collaudo/vfa/app.cjs <backup Dipendenti> ; banco 8300 (python3 collaudo/rigenera.py). Nessun dato qui. */
/* Valori prodotti dall'APP VERA (ver210, banco locale con le funzioni originali) sul backup vero. Solo lettura. */
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const fs = require('fs');
const D = process.env.OUT || __dirname + '/../out', BK = process.argv[2];
(async () => {
  const st = JSON.parse(fs.readFileSync(BK, 'utf8'));
  const br = await chromium.launch();
  const ctx = await br.newContext({ viewport: { width: 1500, height: 1000 } });
  const pg = await ctx.newPage(); const E = [];
  pg.on('pageerror', e => E.push(e.message)); pg.on('dialog', d => d.accept());
  await pg.addInitScript(x => { if (!sessionStorage.getItem('_s')) { localStorage.clear(); localStorage.setItem('spazioireos_reportore_v1', JSON.stringify(x)); sessionStorage.setItem('_s', '1'); } }, st);
  await pg.goto('http://127.0.0.1:8300/dip/index.html', { waitUntil: 'domcontentloaded' });
  await pg.waitForFunction(() => document.querySelector('.login-box,.app-header'), null, { timeout: 60000 });
  const pins = pg.locator('.login-box input[type=password]'); const n = await pins.count();
  if (n) { await pins.nth(0).fill('1234'); if (n >= 2) await pins.nth(1).fill('1234'); await pg.locator('.login-box button').first().click(); await pg.waitForTimeout(2500); }
  const out = await pg.evaluate((state) => {
    ggComuneAggiorna(state);
    const righe = [];
    Object.keys(state.dati).sort().forEach(k => {
      const [y, m] = k.split('-').map(Number);
      state.dipendenti.forEach(dp => {
        const rec = state.dati[k][dp.id]; if (!rec) return;
        if (!recHasData(rec)) { righe.push({ k, id: dp.id, vuoto: true }); return; }
        const tot = totOfRec(rec, y, m);
        const B = R2(monteFissoMese(dp, y, m), 6), C = oreRetribuibili(dp, y, m, rec);
        const ris = bancaMeseA(state, dp, y, m);
        const G = R2(tot + oreEroseMese(rec, dp, y, m) + permOreEroseMese(rec) + festOreEroseMese(state, dp, y, m), 3);
        const F = R2(G + oreNonEroseMese(rec, dp, y, m) + permOreNonEroseMese(rec) + festOreNonEroseMese(state, dp, y, m), 3);
        const H = prodottoMese(rec, dp, y, m, state);
        const cmm = consumoMassimaleMese(state, dp, y, m);
        const T = tsMese(state, dp, y, m);
        righe.push({ k, id: dp.id, tot, B, C, ris, G, F, H: H == null ? null : R2(H, 3), cmm,
          mens: meseCedolinoTetto(dp, y, m), fr: meseFrazione(dp, y, m),
          ts: T ? { ordC: T.ordC, supp: T.supp, tratt: T.tratt, trattNR: T.trattNR, trattNL: T.trattNL, ced: R2(T.ordC + T.supp, 2), eroTot: T.eroTot, monte: T.monte } : null });
      });
    });
    const ced = cedOrePubblica(state);
    const res = [];
    state.dipendenti.forEach(dp => {
      if (!tettiList(dp).length) return;
      const tetto = tettoForPeriod(dp, 2026, 11), usate = consumoTetto(state, dp, 2026, 11);
      res.push({ nome: dp.nome, foUid: dp.foUid || '', periodo: dp.tettoPeriodo === 'civile' ? 'civile' : 'scolastico', annoRif: tettoStartYear(dp, 2026, 11), tetto: R2(tetto, 3), usate: R2(usate, 3), restano: R2(tetto - usate, 3) });
    });
    return { righe, ced, res, ver: APP_VER };
  }, st);
  /* controllo a video: Tabellone di novembre 2026 (pillole e totali) */
  const vid = await pg.evaluate(() => [...document.querySelectorAll('.emp-card')].map(c => ({ nome: (c.querySelector('.emp-head .nome') || {}).innerText, txt: c.innerText.replace(/\s+/g, ' ').slice(0, 3000) })));
  fs.writeFileSync(D + '/app-out.json', JSON.stringify(out));
  fs.writeFileSync(D + '/app-video.json', JSON.stringify(vid));
  const nome = {}; st.dipendenti.forEach(d => nome[d.id] = d.nome);
  const cn = {}; Object.keys(out.ced).sort().forEach(k => { cn[k] = {}; Object.keys(out.ced[k]).forEach(id => cn[k][nome[id]] = out.ced[k][id]); });
  fs.writeFileSync(D + '/cedOre-app.json', JSON.stringify(cn, null, 1));
  const rr = {}; out.res.forEach(r => { rr[r.foUid || ('(senza foUid) ' + r.nome)] = { nome: r.nome, periodo: r.periodo, anno: r.annoRif, tetto: r.tetto, usate: r.usate, restano: r.restano, dip: true }; });
  fs.writeFileSync(D + '/residui-app.json', JSON.stringify(rr, null, 1));
  console.log('ver', out.ver, 'righe', out.righe.length, 'errori pagina', E.length, E.slice(0, 3));
  await br.close();
})();
