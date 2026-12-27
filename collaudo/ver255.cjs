// ver255 (27/12/2026; collaudo del 27/12, B14-C2; Christian: «Nu*»): un secondo clic sul 💾 mentre il primo salvataggio è in corso non fa niente
// (prima: due righe uguali nel registro) + libreria comune v3. Confronto con la ver254 in /dip254/. Banco comune 8340, finta Firebase. SOLO DATI INVENTATI.
//   NODE_PATH=/opt/node-tools/node_modules node collaudo/ver255.cjs [porta]
const K = require('/home/user/rendicontazione-usoint/collaudo/interconnessioni/ic-01-comune.cjs');
const { FO, ADMIN, PWD, ADMIN_UID, chk } = K;
const fs = require('fs');
const VER = (fs.readFileSync(__dirname + '/../index.html', 'utf8').match(/const APP_VER = "(ver\d+)"/) || [])[1];
let nSeme = 0;
async function apri(browser, cartella, cfg) {
  const ST = { version: 4, anni: [2026], locked: {}, costoComune: {}, dipendenti: [K.dipendente('d1', 'BIANCHI ANNA', {})], dati: { '2026-11': { d1: { giorni: K.giorniFeriali(2026, 11, '4') } } } };
  const seed = { id: 'ver255-' + (++nSeme), [FO]: { reset: true, users: [{ email: ADMIN, password: PWD, uid: ADMIN_UID }], docs: Object.assign({}, K.utenteFO(ADMIN_UID, ADMIN, 'A', 'B', 'admin'), { ['report-ore-mensile/' + ADMIN_UID]: ST }) } };
  const ctx = await K.contesto(browser, { seed }); await ctx.clock.setFixedTime(new Date('2026-12-01T09:00:00'));
  const p = await K.pagina(ctx);
  await p.goto(K.URL + cartella + '/'); await p.waitForSelector('.login-box input, .app-header', { timeout: 40000 });
  if (await p.$('.login-box input[type=password]')) { const i = p.locator('.login-box input'); await i.nth(0).fill(ADMIN); await i.nth(1).fill(PWD); await p.click('.login-box button'); }
  await p.waitForSelector('.app-header', { timeout: 40000 }); await K.attesa(800); await K.dipMese(p, 'Nov');
  if (cfg) await p.evaluate(c => Object.assign(window.__fakefb, c), cfg);
  return { ctx, p };
}
async function cella(p, n, v) { const c = p.locator('.emp-card').first().locator('input.cell-in:not([disabled])').nth(n); await c.click(); await c.fill(v); await c.press('Tab'); await K.attesa(400); }
const righe = async p => { const d = await K.dump(p, FO); return Object.keys(d).filter(k => k.startsWith('registro/') && d[k].app === 'Dipendenti').length; };
const valori = async p => { const d = (await K.dump(p, FO))['report-ore-mensile/' + ADMIN_UID] || {}; return Object.values(((d.dati || {})['2026-11'] || {}).d1.giorni).map(String); };
(async () => {
  const browser = await K.chromium.launch();
  /* confronto con la ver254 */
  { const { ctx, p } = await apri(browser, 'dip254'); await cella(p, 0, '6'); await p.locator('button.btn-save').first().dblclick(); await K.attesa(2500);
    chk('V00', 'Dipendenti ver254 (confronto)', 'registro', 'doppio clic sul 💾: allora due righe', '2', await righe(p), await righe(p) === 2); await ctx.close(); }
  const { ctx, p } = await apri(browser, 'dip');
  const tx = await K.testo(p);
  chk('V01', 'Dipendenti', 'testata', 'targhetta della versione letta dal file', VER, (tx.match(/ver\d{3}/) || [''])[0], tx.indexOf(VER) >= 0);
  chk('V02', 'Dipendenti', 'libreria comune', 'carica la v3', 'v3', await p.evaluate(() => window.GSI && GSI.versione), await p.evaluate(() => window.GSI && GSI.versione) === 'v3');
  /* tre cicli di doppio clic, ognuno con una cella diversa */
  for (let n = 1; n <= 3; n++) {
    const r0 = await righe(p); await cella(p, n, String(5 + n));
    await p.locator('button.btn-save').first().dblclick(); await K.attesa(2500);
    const v = await valori(p);
    chk('V1' + n, 'Dipendenti (💾 doppio clic, ciclo ' + n + ')', 'database + registro', 'dato salvato e UNA riga in più', 'cella ' + (5 + n) + ' · +1', 'salvato=' + (v[n] === String(5 + n)) + ' righe +' + ((await righe(p)) - r0), v[n] === String(5 + n) && (await righe(p)) - r0 === 1);
  }
  /* clic singolo: come prima */
  let r0 = await righe(p); await cella(p, 5, '3'); await K.dipSalva(p); await K.attesa(2000);
  chk('V20', 'Dipendenti (💾 clic singolo)', 'database + registro', 'salva e scrive una riga, il 💾 si spegne', 'cella 3 · +1 · spento', 'cella=' + (await valori(p))[5] + ' +' + ((await righe(p)) - r0) + ' spento=' + await p.locator('button.btn-save').first().isDisabled(),
    (await valori(p))[5] === '3' && (await righe(p)) - r0 === 1 && await p.locator('button.btn-save').first().isDisabled());
  /* cloud caduto: salvato nel browser e il segno si toglie (il 💾 dopo funziona) */
  await p.evaluate(() => { window.__fakefb.failWrites = true; }); await cella(p, 6, '2'); await p.locator('button.btn-save').first().click();
  const msg = await K.aspettaTesto(p, /Cloud non raggiungibile — salvato in locale|Registro delle modifiche non scritto/, 5000); await K.attesa(800);
  console.log('   INFO V31: col cloud caduto il messaggio «Cloud non raggiungibile — salvato in locale» viene coperto subito da «✓ Salvato. ⚠️ Registro delle modifiche non scritto…» (uguale nella ver254)');
  await p.evaluate(() => { window.__fakefb.failWrites = false; }); await cella(p, 7, '1'); r0 = await righe(p); await K.dipSalva(p); await K.attesa(2500);
  chk('V30', 'Dipendenti (cloud caduto, poi tornato)', 'database', 'col cloud caduto un avviso; il 💾 dopo salva davvero nel cloud (il segno «in corso» non resta)', 'avviso · cella 1 nel cloud', 'avviso=' + msg + ' cella=' + (await valori(p))[7], msg && (await valori(p))[7] === '1');
  /* scrittura che non risponde: dopo 12 s il 💾 si può premere di nuovo */
  await p.evaluate(() => { window.__fakefb.writeDelayMs = 30000; }); await cella(p, 8, '7');
  const nSet = () => p.evaluate(() => (window.__fakefb.log || []).filter(o => /set/.test(o.op) && /report-ore-mensile/.test(o.path || '')).length);
  await p.locator('button.btn-save').first().click(); await K.attesa(1000);
  const s1 = await nSet();
  await p.locator('button.btn-save').first().click({ force: true }).catch(() => {}); await K.attesa(800);
  const ignorato = (await nSet()) - s1; const bloc = ignorato === 0;
  await K.attesa(12500); await p.evaluate(() => { window.__fakefb.writeDelayMs = 0; });
  await cella(p, 9, '8'); await K.dipSalva(p); await K.attesa(2500);
  chk('V40', 'Dipendenti (scrittura che non risponde)', '💾', 'il secondo clic durante l\'attesa non parte; dopo 12 s il 💾 torna a funzionare', 'cella 8 nel cloud', 'secondo clic ignorato=' + bloc + ' cella=' + (await valori(p))[9], bloc && (await valori(p))[9] === '8');
  const err = p.__errori.filter(e => !/favicon|ERR_FAILED|Failed to load resource|offline|unavailable/i.test(e));
  chk('V50', 'Dipendenti', '—', 'nessun errore di pagina', '0', err.length + ' ' + err.slice(0, 2).join(' | '), err.length === 0);
  await ctx.close(); await browser.close();
  K.riepilogo('ver255');
})().catch(e => { console.error(e); process.exit(1); });
