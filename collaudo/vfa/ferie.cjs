/* V Formule App — FERIE (ver256-259): ricalcolo INDIPENDENTE del residuo ferie e permessi (ferieSaldoAl, «Ferie da smaltire», saldo del
   Tabellone) e della liquidazione alla cessazione (datiCosto → ferieLiq), sul backup vero più righe «al 31/12» INVENTATE aggiunte in memoria.
   Uso: node collaudo/vfa/ferie.cjs <backup Dipendenti> ; banco 8300 (python3 collaudo/rigenera.py). Nessun dato qui, niente si salva. */
const { chromium } = require('/opt/node-tools/node_modules/playwright'); const fs = require('fs');
const st0 = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
/* righe inventate: a tutti 2024 (5 gg + 7 h), a uno su due anche 2025 (3,5 gg) */
const st = JSON.parse(JSON.stringify(st0));
/* caso INVENTATO «PROVA SMALTISCE»: 18 h su 6 gg, in forza dal 2020, residuo al 31/12/2025 = 10 gg; nel 2026 (gennaio-novembre) 3 FERIE al mese
   e 3 h negli altri giorni feriali: godute 33 > maturate 27,5 → saldo alla cessazione 10 + 27,5 − 33 = 4,5 gg */
(function(){ const dp = { id: 'zzprova', nome: 'PROVA SMALTISCE', oreSett: 18, livello: 'D1', tipoContratto: 'indeterminato', dataAssunzione: '01/01/2020', ana: { ggSettCosto: '6' }, costo: {} };
  st.dipendenti.push(dp); for (let m = 1; m <= 12; m++) { const k = '2026-' + String(m).padStart(2, '0'); st.dati[k] = st.dati[k] || {}; const g = {}; let f = 0;
    for (let d = 1; d <= new Date(2026, m, 0).getDate(); d++) { const w = new Date(2026, m - 1, d).getDay(); if (w === 0) continue; g[d] = (m <= 11 && f < 3 && d > 9) ? (f++, 'FERIE') : '3'; }
    st.dati[k][dp.id] = { giorni: g }; } })();
st.dipendenti.forEach((dp, i) => { if (dp.id === 'zzprova') { dp.ana.ferieAnni = [{ id: 'zz', anno: '2025', ferieGG: '10', permH: '' }]; return; } dp.ana = dp.ana || {}; dp.ana.ferieAnni = [{ id: 'a' + i, anno: '2024', ferieGG: '5', permH: '7' }].concat(i % 2 ? [{ id: 'b' + i, anno: '2025', ferieGG: '3,5', permH: '' }] : []); });
/* ---------- ricalcolo indipendente (dalla specifica: CLAUDE.md ver129, ver182, ver256) ---------- */
const NONPAY = new Set(['ASP 0h', 'ASS.ING', 'SCIOP']);
const dim = (y, m) => new Date(y, m, 0).getDate(), wd = (y, m, d) => new Date(y, m - 1, d).getDay();
const dmy = s => { const x = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(String(s || '').trim()); return x ? +x[3] * 10000 + +x[2] * 100 + +x[1] : 0; };
function pasquetta(y) { const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, mm = Math.floor((a + 11 * h + 22 * l) / 451); const mo = Math.floor((h + l - 7 * mm + 114) / 31), da = ((h + l - 7 * mm + 114) % 31) + 1; const t = new Date(y, mo - 1, da + 1); return [t.getMonth() + 1, t.getDate()]; }
function festivo(y, m, d, dp) { const fuori = dp && dp.ana && dp.ana.festa712 === 'NO'; const F = [[1,1],[1,6],[4,25],[5,1],[6,2],[8,15]].concat(y >= 2026 ? [[10,4]] : []).concat([[11,1]].concat(fuori ? [] : [[12,7]]).concat([[12,8],[12,25],[12,26], pasquetta(y)])); return F.some(f => f[0] === m && f[1] === d); }
function oreSett(dp, y, m) { let o = +dp.oreSett || 0; const ref = y * 10000 + m * 100 + 1;
  (dp.trasformazioni || []).filter(t => t && dmy(t.data)).sort((a, b) => dmy(a.data) - dmy(b.data)).forEach(t => { if (dmy(t.data) <= ref && t.oreSett !== undefined && t.oreSett !== '' && !isNaN(+t.oreSett)) o = +t.oreSett; });
  (dp.orariTemp || []).forEach(w => { const i = dmy(w.inizio), f = dmy(w.fine); if (!i || !f) return; const ym = y * 100 + m; if (ym >= Math.floor(i / 100) && ym <= Math.floor(f / 100) && w.oreSett !== '' && !isNaN(+w.oreSett)) o = +w.oreSett; });
  return o; }
function ggSett(dp, S) { const a = dp.ana && dp.ana.ggSettCosto; let v = (a != null && String(a).trim() !== '') ? parseFloat(String(a).replace(',', '.')) : (dp.costo && dp.costo.ggSett != null && dp.costo.ggSett !== '' ? parseFloat(String(dp.costo.ggSett).replace(',', '.')) : (S.costoComune && S.costoComune.ggSett ? parseFloat(S.costoComune.ggSett) : 6)); return v > 0 ? Math.min(6, v) : 6; }
function tipoFinale(dp) { let t = dp.tipoContratto || 'indeterminato'; (dp.trasformazioni || []).forEach(x => { if (x && x.toIndet) t = 'indeterminato'; }); return t; }
function fine(dp) { const c = dmy(dp.dataCessazione); if (c) return c; if (tipoFinale(dp) === 'determinato') { let e = dmy(dp.scadenza); (dp.proroghe || []).forEach(p => { if (dmy(p) > e) e = dmy(p); }); return e || 0; } return 0; }
const inForza = (dp, D) => { const a = dmy(dp.dataAssunzione), e = fine(dp); return !!a && a <= D && (!e || e >= D); };
const ggForza = (dp, y, m) => { let n = 0; for (let d = 1; d <= dim(y, m); d++) if (inForza(dp, y * 10000 + m * 100 + d)) n++; return n; };
const rec = (S, dp, y, m) => ((S.dati[y + '-' + String(m).padStart(2, '0')] || {})[dp.id]) || null;
function tuttoNR(S, dp, y, m) { const r = rec(S, dp, y, m); if (!r || !r.giorni) return false; let v = 0;
  for (let d = 1; d <= dim(y, m); d++) { if (festivo(y, m, d, dp) || wd(y, m, d) === 0) continue; const c = String(r.giorni[d] == null ? '' : r.giorni[d]).trim(); if (!(c === 'AN' || NONPAY.has(c))) return false; v++; } return v > 0; }
const quota = (S, dp, y, m) => oreSett(dp, y, m) / ggSett(dp, S);
const GGANNO = S => { const c = S.costoComune || {}; const t = (parseFloat(String(c.ferie == null ? '' : c.ferie).replace(',', '.')) || 0) + (parseFloat(String(c.altriPermessi == null ? '' : c.altriPermessi).replace(',', '.')) || 0); return t > 0 ? t : 30; };
function godMese(S, dp, y, m) { const r = rec(S, dp, y, m); if (!r || !r.giorni) return 0; let g = 0; for (let d = 1; d <= dim(y, m); d++) { const c = String(r.giorni[d] == null ? '' : r.giorni[d]).trim(); if (c === 'FERIE' || c === 'EXF') g++; }
  const q = quota(S, dp, y, m); Object.keys(r.permessi || {}).forEach(d => { const p = r.permessi[d]; const o = +(p && p.ore) || 0; if (o > 0 && String(p.tipo || '').trim().toUpperCase() === 'EXF' && q > 0) g += o / q; }); return g; }
/* A — «Ferie da smaltire»: maturano i mesi CON DATI, con almeno 15 giorni in forza (se c'è l'assunzione), non tutti AN / non retribuiti */
function matA(S, dp, y, fino) { let n = 0; for (let m = 1; m <= fino; m++) { const r = rec(S, dp, y, m); if (!r || !r.giorni) continue;
  if (!Object.keys(r.giorni).some(d => String(r.giorni[d] == null ? '' : r.giorni[d]).trim() !== '')) continue;
  if (dmy(dp.dataAssunzione) && ggForza(dp, y, m) < 15) continue; if (tuttoNR(S, dp, y, m)) continue; n++; } return GGANNO(S) / 12 * n; }
const godA = (S, dp, y, fino) => { let g = 0; for (let m = 1; m <= fino; m++) g += godMese(S, dp, y, m); return g; };
const num = s => { const t = String(s == null ? '' : s).trim(); if (!t) return 0; const v = parseFloat(t.replace(/\./g, '').replace(',', '.')); return isNaN(v) ? 0 : v; };
function rigaGG(S, dp, r) { const a = parseInt(r.anno, 10); if (!a) return null; if (String(r.ferieGG || '').trim() === '' && String(r.permH || '').trim() === '') return null;
  let q = quota(S, dp, a, 12); if (!(q > 0)) q = quota(S, dp, a + 1, 1); return { anno: a, gg: num(r.ferieGG) + (q > 0 ? num(r.permH) / q : 0) }; }
const base = (S, dp, Y) => { let b = null; ((dp.ana || {}).ferieAnni || []).forEach(r => { const g = rigaGG(S, dp, r); if (g && g.anno <= Y && (!b || g.anno > b.anno)) b = g; }); return b; };
function saldo(S, dp, Y, fino) { const b = base(S, dp, Y); if (b && b.anno === Y && fino === 12) return b.gg;
  const p = (b && b.anno < Y) ? b : base(S, dp, Y - 1); let s = p ? p.gg : 0; if (p) for (let y = p.anno + 1; y < Y; y++) s += matA(S, dp, y, 12) - godA(S, dp, y, 12);
  return s + matA(S, dp, Y, fino) - godA(S, dp, Y, fino); }
/* B — liquidazione alla cessazione (cessazione INVENTATA il 30/11/2026, riga del 31/12/2025): residuo del cedolino + maturate − godute
   dal gennaio dopo la riga al mese della cessazione; maturano i mesi con almeno 15 giorni in forza, non tutti AN; se il totale è negativo, 0. */
function liq(S, dp) { const b = base(S, dp, 2025); const ass = dmy(dp.dataAssunzione); if (!b || (ass && ass > b.anno * 10000 + 1231)) return null;
  let n = 0, g = 0; for (let y = b.anno + 1; y <= 2026; y++) for (let m = 1; m <= (y === 2026 ? 11 : 12); m++) { if (ggForza(dp, y, m) >= 15 && !tuttoNR(S, dp, y, m)) n++; if (!tuttoNR(S, dp, y, m)) g += godMese(S, dp, y, m); }
  return Math.max(0, b.gg + GGANNO(S) / 12 * n - g); }
(async () => {
  const br = await chromium.launch(); const pg = await (await br.newContext()).newPage(); const E = [];
  pg.on('pageerror', e => E.push(e.message)); pg.on('dialog', d => d.accept());
  await pg.addInitScript(x => { if (!sessionStorage.getItem('_s')) { localStorage.clear(); localStorage.setItem('spazioireos_reportore_v1', JSON.stringify(x)); sessionStorage.setItem('_s', '1'); } }, st0);
  await pg.goto('http://127.0.0.1:8300/dip/index.html', { waitUntil: 'domcontentloaded' });
  await pg.waitForFunction(() => document.querySelector('.login-box,.app-header'), null, { timeout: 60000 });
  const pins = pg.locator('.login-box input[type=password]'); const n = await pins.count();
  if (n) { await pins.nth(0).fill('1234'); if (n >= 2) await pins.nth(1).fill('1234'); await pg.locator('.login-box button').first().click(); await pg.waitForTimeout(2500); }
  const app = await pg.evaluate(([s0, s1]) => { ggComuneAggiorna(s0); const out = { senza: [], con: [], liq: [] };
    [[s0, out.senza], [s1, out.con]].forEach(([S, L]) => S.dipendenti.forEach(dp => [2025, 2026].forEach(Y => [3, 6, 11, 12].forEach(f => { const r = ferieSaldoAl(S, dp, Y, f); L.push({ id: dp.id, Y, f, res: r.res, mat: r.mat, god: r.god }); }))));
    s1.dipendenti.forEach(dp0 => { const S = JSON.parse(JSON.stringify(s1)); const dp = S.dipendenti.find(x => x.id === dp0.id); dp.dataCessazione = '30/11/2026';
      const pairs = []; for (let m = 1; m <= 11; m++) pairs.push({ y: 2026, m }); let o = null; try { o = datiCosto(S, dp, pairs); } catch (e) { o = { err: e.message }; }
      out.liq.push({ id: dp.id, gg: o && o.ferieLiq ? o.ferieLiq.gg : (o && o.err ? 'ERR ' + o.err : null), dalCed: !!(o && o.ferieLiq && o.ferieLiq.dalCedolino), J13: o && o.res ? o.res.J13 : null, H5: o && o.res ? o.res.H5 : null }); });
    return out; }, [st0, st]);
  const nm = id => (st.dipendenti.find(d => d.id === id) || {}).nome || id;
  let diff = 0, tot = 0; const D = [];
  [['senza righe', st0, app.senza], ['con righe inventate', st, app.con]].forEach(([lab, S, L]) => L.forEach(a => { tot++; const dp = S.dipendenti.find(d => d.id === a.id); const r = Math.round(saldo(S, dp, a.Y, a.f) * 1000) / 1000;
    if (Math.abs(r - a.res) > 0.0015) { diff++; D.push([lab, nm(a.id), a.Y, a.f, 'app', a.res, 'ric', r]); } }));
  console.log('residuo ferie (ferieSaldoAl) confronti:', tot, 'differenze > 0,001 gg:', diff); D.slice(0, 15).forEach(x => console.log('  ', JSON.stringify(x)));
  let dl = 0, nl = 0; app.liq.forEach(a => { const dp = st.dipendenti.find(d => d.id === a.id); const S2 = JSON.parse(JSON.stringify(st)); const d2 = S2.dipendenti.find(d => d.id === a.id); d2.dataCessazione = '30/11/2026';
    const r = liq(S2, d2); if (r == null) { console.log('  liq', nm(a.id).padEnd(26), 'app', a.gg, 'ric — (riga non valida per l’assunzione)', a.dalCed ? '⚠ app usa la riga' : ''); return; } nl++;
    const ok = Math.abs(Math.round(r * 100) / 100 - (a.gg || 0)) <= 0.011; if (!ok) dl++;
    const j13 = a.H5 != null ? Math.abs(a.J13 - a.H5 / 26 * (a.gg || 0)) < 0.005 : null;
    console.log('  liq', nm(a.id).padEnd(26), 'app', a.gg, 'ric', Math.round(r * 100) / 100, ok ? 'OK' : 'DIVERSO', 'J13=H5/26×gg', j13); });
  console.log('liquidazioni confrontate:', nl, 'diverse:', dl, '· errori di pagina:', E.length, E.slice(0, 2).join(' | '));
  await br.close(); })();
