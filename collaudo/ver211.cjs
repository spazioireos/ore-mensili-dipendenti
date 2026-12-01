// ver211 — il 4 ottobre (San Francesco) è festivo solo dal 2026 (Christian, 29/11/2026: «Il 4 ottobre e' festivo solo dal 2026, memorizza»).
// Banco COMUNE con finta Firebase (porta 8340); confronto con la ver210 congelata in /dip210/. SOLO DATI INVENTATI.
// NODE_PATH=/opt/node-tools/node_modules node collaudo/ver211.cjs
const K = require('/home/user/rendicontazione-usoint/collaudo/interconnessioni/ic-01-comune.cjs');
const { FO, ADMIN, PWD, ADMIN_UID, chk } = K;
const ST = { version: 4, anni: [2025, 2026], locked: {}, costoComune: {},
  dipendenti: [K.dipendente('d1', 'ROSSI MARIO', { oreSett: 38, dataAssunzione: '01/01/2024', tipoContratto: 'indeterminato', livello: 'D1' })],
  dati: { '2025-10': { d1: { giorni: K.giorniFeriali(2025, 10, '6') } }, '2026-10': { d1: { giorni: K.giorniFeriali(2026, 10, '6') } } } };
const docs = Object.assign({}, K.utenteFO(ADMIN_UID, ADMIN, 'AMMINISTRAZIONE', 'PROVA', 'admin'), { ['report-ore-mensile/' + ADMIN_UID]: ST });
const seed = (id) => ({ id, [FO]: { reset: true, users: [{ email: ADMIN, password: PWD, uid: ADMIN_UID }], docs } });
async function entra(page, cartella) {
  await page.goto(K.URL + cartella + '/');
  await page.waitForSelector('.login-box input, .app-header', { timeout: 40000 });
  if (await page.$('.login-box input[type=password]')) { const i = page.locator('.login-box input'); await i.nth(0).fill(ADMIN); await i.nth(1).fill(PWD); await page.click('.login-box button'); }
  await page.waitForSelector('.app-header', { timeout: 40000 }); await K.attesa(1500);
}
const misura = (page) => page.evaluate(() => {
  const st = JSON.parse(localStorage.getItem('spazioireos_reportore_v1') || 'null') || window.__statoProva;
  const f25 = festivitaSet(2025), f26 = festivitaSet(2026), f27 = festivitaSet(2027);
  const p25 = []; for (let m = 1; m <= 12; m++) p25.push({ y: 2025, m });
  const p26 = []; for (let m = 1; m <= 12; m++) p26.push({ y: 2026, m });
  const dp = { id: 'd1', nome: 'ROSSI MARIO', oreSett: 38, dataAssunzione: '01/01/2024', tipoContratto: 'indeterminato', livello: 'D1' };
  const c25 = contaFestivita(p25, dp), c26 = contaFestivita(p26, dp);
  return { f25: !!f25['10-4'], f26: !!f26['10-4'], f27: !!f27['10-4'], r25: isRosso(f25, 2025, 10, 4), r26: isRosso(f26, 2026, 10, 4),
    g25: c25.godute != null ? c25.godute : c25.god, g26: c26.godute != null ? c26.godute : c26.god, c25: JSON.stringify(c25), c26: JSON.stringify(c26), ver: APP_VER };
});
(async () => {
  const browser = await K.chromium.launch();
  const c0 = await K.contesto(browser, { seed: seed('v211-old') }); const d0 = await K.pagina(c0); await entra(d0, 'dip210'); const a = await misura(d0); await c0.close();
  chk('F00', 'ver210 (confronto)', '4/10/2025', 'festivo e rosso in tutti gli anni', 'festivo 2025', `festivo 2025 ${a.f25} · rosso ${a.r25}`, a.f25 && a.r25);
  const c1 = await K.contesto(browser, { seed: seed('v211-new') }); const d = await K.pagina(c1); await entra(d, 'dip'); const b = await misura(d);
  { const V = (require('fs').readFileSync(__dirname + '/../index.html', 'utf8').match(/const APP_VER = "(ver\d+)"/) || [])[1]; chk('F01', 'Dipendenti', 'targhetta', V + ' (letta dal file)', V, b.ver, b.ver === V); }
  chk('F02', 'Dipendenti', '4/10/2025', 'giorno normale (non festivo, non rosso)', 'non festivo', `festivo ${b.f25} · rosso ${b.r25}`, !b.f25 && !b.r25);
  chk('F03', 'Dipendenti', '4/10/2026 e 4/10/2027', 'festivo', 'festivo', `2026 ${b.f26} · 2027 ${b.f27} · rosso 2026 ${b.r26}`, b.f26 && b.f27 && b.r26);
  chk('F04', 'Costo orario', 'festività del 2025 (calendario)', 'una in meno della ver210 (il 4/10/2025 era sabato: goduta)', a.c25, b.c25, a.c25 !== b.c25);
  chk('F05', 'Costo orario', 'festività del 2026', 'identiche alla ver210', a.c26, b.c26, a.c26 === b.c26);
  chk('F06', 'Dipendenti', 'errori di pagina', '0', '0', d.__errori.length, d.__errori.length === 0);
  await c1.close(); await browser.close(); K.riepilogo('ver211');
})();
