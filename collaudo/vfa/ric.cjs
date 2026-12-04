/* V Formule App: ricalcolo INDIPENDENTE contro l'app (uscita di vfa/app.cjs). Uso: node collaudo/vfa/ric.cjs <backup Dipendenti>. 04/12/2026: il 4 ottobre festivo solo dal 2026 (ver211); il 7 dicembre normale per chi ha ana.festa712 «NO» (ver230). */
/* RICALCOLO INDIPENDENTE (scritto dalla specifica di CLAUDE.md, non usa le funzioni dell'app) e confronto con app-out.json */
const fs = require('fs'); const D = process.env.OUT || __dirname + '/../out';
const st = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const APP = JSON.parse(fs.readFileSync(D + '/app-out.json', 'utf8'));
const r = (v, d) => { const p = 10 ** d; const s = v < 0 ? -1 : 1; return s * Math.round(+(Math.abs(v) * p).toPrecision(12)) / p; };
/* codici: pay = retribuito; ero = erosivo anche se non retribuito (SCIOP) */
const NONPAY = { 'ASP 0h': 1, 'ASS.ING': 1, 'SCIOP': 1 };
const CODES = ['--','AN','FERIE','FEST','FESTNG','EXF','FLEX','LUTTO','ELEZ','ESAMI','SIND','MATR','CONGP','MAL','MAL 0h','MALFG','INFOR','RICOV','MAT-OBB','MAT-FC','MAT-ANT','ASP 0h','ASS.ING','SCIOP','CASSA'];
const ISCODE = new Set(CODES), PERM5 = new Set(['EXF','LUTTO','ELEZ','ESAMI','SIND']);
const dim = (y, m) => new Date(y, m, 0).getDate(), wd = (y, m, d) => new Date(y, m - 1, d).getDay();
const dmy = s => { const x = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(String(s || '').trim()); return x ? +x[3] * 10000 + +x[2] * 100 + +x[1] : 0; };
function ore(v) { const s = String(v == null ? '' : v).trim(); if (!s || ISCODE.has(s)) return 0;
  const six = /^(\d+)[.,](17|33|67|83|167|333|667|833)$/.exec(s); if (six) return +six[1] + ({ 17: 1, 33: 2, 67: 4, 83: 5, 167: 1, 333: 2, 667: 4, 833: 5 }[six[2]]) / 6;
  const n = parseFloat(s.replace(',', '.')); return isNaN(n) ? 0 : n; }
function pasquetta(y) { const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, mm = Math.floor((a + 11 * h + 22 * l) / 451); const mo = Math.floor((h + l - 7 * mm + 114) / 31), da = ((h + l - 7 * mm + 114) % 31) + 1; const t = new Date(y, mo - 1, da + 1); return [t.getMonth() + 1, t.getDate()]; }
function festivo(y, m, d, dp) { const fuori = dp && dp.ana && dp.ana.festa712 === 'NO'; /* ver230: 7/12 normale per chi lavora fuori Milano */ const F = [[1,1],[1,6],[4,25],[5,1],[6,2],[8,15]].concat(y >= 2026 ? [[10,4]] : []).concat([[11,1]].concat(fuori ? [] : [[12,7]]).concat([[12,8],[12,25],[12,26], pasquetta(y)])); return F.some(f => f[0] === m && f[1] === d); }
/* contratto */
function oreSett(dp, y, m) { let o = +dp.oreSett || 0; const ref = y * 10000 + m * 100 + 1;
  (dp.trasformazioni || []).filter(t => t && dmy(t.data)).sort((a, b) => dmy(a.data) - dmy(b.data)).forEach(t => { if (dmy(t.data) <= ref && t.oreSett !== undefined && t.oreSett !== '' && !isNaN(+t.oreSett)) o = +t.oreSett; });
  (dp.orariTemp || []).forEach(w => { const i = dmy(w.inizio), f = dmy(w.fine); if (!i || !f) return; const ym = y * 100 + m; if (ym >= Math.floor(i / 100) && ym <= Math.floor(f / 100) && w.oreSett !== '' && !isNaN(+w.oreSett)) o = +w.oreSett; });
  return o; }
function tipoFinale(dp) { let t = dp.tipoContratto || 'indeterminato'; (dp.trasformazioni || []).forEach(x => { if (x && x.toIndet) t = 'indeterminato'; }); return t; }
function fine(dp) { const c = dmy(dp.dataCessazione); if (c) return c; if (tipoFinale(dp) === 'determinato') { let e = dmy(dp.scadenza); (dp.proroghe || []).forEach(p => { if (dmy(p) > e) e = dmy(p); }); return e || 0; } return 0; }
const inizio = dp => dmy(dp.dataAssunzione);
const inForza = (dp, D) => { const a = inizio(dp), e = fine(dp); return !!a && a <= D && (!e || e >= D); };
function ggSett(dp) { const a = dp.ana && dp.ana.ggSettCosto; let v = (a != null && String(a).trim() !== '') ? parseFloat(String(a).replace(',', '.')) : (dp.costo && dp.costo.ggSett != null && dp.costo.ggSett !== '' ? parseFloat(String(dp.costo.ggSett).replace(',', '.')) : (st.costoComune && st.costoComune.ggSett ? parseFloat(st.costoComune.ggSett) : 6)); return v > 0 ? Math.min(6, v) : 6; }
const mensDal = dp => Math.floor(dmy(dp.mensilizzatoDal) / 100);
const mens = (dp, y, m) => (y * 100 + m) >= 202610 && !!dp.mensilizzato && (!mensDal(dp) || y * 100 + m >= mensDal(dp));
/* alPasso indipendente: minuti ammessi 0,10,15,20,30,40,45,50 (60 = ora dopo); pareggio verso l'alto */
function passo(v) { const h = Math.floor(v + 1e-9); const min = Math.round((v - h) * 600) / 10; let best = 0, bd = 1e9; [0,10,15,20,30,40,45,50,60].forEach(x => { const d = Math.abs(min - x); if (d < bd - 1e-7 || (Math.abs(d - bd) <= 1e-7 && x > best)) { bd = d; best = x; } }); return h + best / 60; }
const nome = {}; st.dipendenti.forEach(d => nome[d.id] = d.nome);
const datiAn = []; const out = []; const ced = {};
Object.keys(st.dati).sort().forEach(k => { const [y, m] = k.split('-').map(Number); const nd = dim(y, m);
  st.dipendenti.forEach(dp => { const rec = st.dati[k][dp.id]; if (!rec) return; const g = rec.giorni || {};
    const has = Object.keys(g).some(x => { const v = String(g[x] == null ? '' : g[x]).trim(); return v !== '' && v !== '--'; }); if (!has) return;
    const eroOn = d => !(rec.ero && rec.ero[d] === false);
    const os = oreSett(dp, y, m), q = os / ggSett(dp), B = 165 * os / 38;
    let tot = 0, nCop = 0, nNR = 0, nEro = 0, nNonEro = 0, ggForza = 0, nGiorniC = 0; const perCop = {}, perCopE = {}; let nrE = 0;
    let tuttoNR = true, visti = 0;
    for (let d = 1; d <= nd; d++) { const D = y * 10000 + m * 100 + d; const v = String(g[d] == null ? '' : g[d]).trim(); tot += ore(v);
      if (inForza(dp, D)) ggForza++;
      const a = inizio(dp), e = fine(dp); if (wd(y, m, d) !== 0 && (!a || a <= D) && (!e || e >= D)) nGiorniC++;
      const rosso = festivo(y, m, d, dp) || wd(y, m, d) === 0;
      if (!rosso) { visti++; if (!(v === 'AN' || NONPAY[v])) tuttoNR = false; }
      if (ISCODE.has(v) && v !== '--' && v !== 'AN') { if (eroOn(d)) nEro++; else nNonEro++; }
      if (ISCODE.has(v) && v !== '--' && v !== 'AN' && v !== 'FESTNG' && !NONPAY[v]) { nCop++; perCop[v] = (perCop[v] || 0) + 1; if (eroOn(d)) perCopE[v] = (perCopE[v] || 0) + 1; }
      if (NONPAY[v]) { nNR++; if (v === 'SCIOP' && eroOn(d)) nrE++; }
      /* anomalie dei dati */
      if (v && !ISCODE.has(v)) { if (isNaN(parseFloat(v.replace(',', '.')))) datiAn.push(['cella non ammessa', dp.nome, k, d, v]);
        else { const n = ore(v); const dec = (v.split(/[.,]/)[1] || ''); if (!['', '0', '5', '00', '17', '25', '33', '50', '67', '75', '83', '000', '167', '250', '333', '500', '667', '750', '833'].includes(dec)) datiAn.push(['minuti fuori griglia', dp.nome, k, d, v]);
          if (n > 13) datiAn.push(['oltre 13 h', dp.nome, k, d, v]); if (n > 0 && !inForza(dp, D)) datiAn.push(['ore fuori contratto', dp.nome, k, d, v]); if (n > 0 && rosso) datiAn.push(['ore su giorno rosso', dp.nome, k, d, v]); } }
    }
    if (visti === 0) tuttoNR = false;
    tot = r(tot, 3);
    const fr = ggForza / nd, M = mens(dp, y, m);
    const C = M ? r(B * fr, 3) : B / 26 * nGiorniC;
    /* festività godute (non domenica, in forza, senza codice che non sia --/AN) */
    let fg = 0, fgE = 0, fgNE = 0; for (let d = 1; d <= nd; d++) { if (!festivo(y, m, d, dp) || wd(y, m, d) === 0) continue; if (!inForza(dp, y * 10000 + m * 100 + d)) continue; const v = String(g[d] == null ? '' : g[d]).trim(); if (ISCODE.has(v) && v !== '--' && v !== 'AN') continue; fg++; if (eroOn(d)) fgE++; else fgNE++; }
    let pPag = 0, pE = 0, pNE = 0; const pT = {}, pTE = {}; Object.keys(rec.permessi || {}).forEach(d => { const p = rec.permessi[d]; const o = +(p && p.ore) || 0; if (!(o > 0)) return; const t = String(p.tipo || '').trim().toUpperCase(); if (!PERM5.has(t)) return; pPag += o; pT[t] = (pT[t] || 0) + o; if (eroOn(d)) { pE += o; pTE[t] = (pTE[t] || 0) + o; } else pNE += o; });
    const ris = r(tot + nCop * q + fg * q + pPag - C, 3);
    const fgEv = tuttoNR ? 0 : fgE, fgNEv = tuttoNR ? 0 : fgNE;
    const G = r(tot + nEro * q + pE + fgEv * q, 3);
    const F = r(G + nNonEro * q + pNE + fgNEv * q, 3);
    let H = G, cedEsatto = null, cedP = null, trattP = null, trattEx = null;
    if (M) {
      if (fr > 0) {
        const monteP = r(B * fr, 3), nrOre = nNR * q;
        const cop = tot + nCop * q + pPag + fg * q, dov = monteP - nrOre;
        const suppEx = Math.max(0, cop - dov); trattEx = nrOre + Math.max(0, dov - cop);
        cedEsatto = (monteP - nCop * q - pPag - fg * q - trattEx) + suppEx;   /* = ore rese per costruzione */
        /* al passo, voce per voce (ver184/ver203) */
        const assP = Object.keys(perCop).reduce((a, c) => a + passo(perCop[c] * q), 0) + passo(fg * q) + Object.keys(pT).reduce((a, t) => a + passo(pT[t]), 0);
        const suppP = passo(suppEx), trNR = Math.min(passo(trattEx), passo(nrOre)); let ordC, tr = passo(trattEx);
        if (trattEx - nrOre > 0.0005) { ordC = Math.max(0, passo(Math.max(0, monteP - assP - trattEx))); tr = trNR + Math.max(0, monteP - assP - trNR - ordC); }
        else ordC = Math.max(0, monteP - assP - tr);
        cedP = r(ordC + suppP, 2); trattP = r(tr, 3);
        const eroP = Object.keys(perCopE).reduce((a, c) => a + passo(perCopE[c] * q), 0) + passo((tuttoNR ? 0 : fgE) * q) + Object.keys(pTE).reduce((a, t) => a + passo(pTE[t]), 0) + (nrE ? passo(nrE * q) : 0);
        H = r(ordC + suppP + eroP, 3);
        (ced[k] = ced[k] || {})[dp.nome] = cedP;
      } else { H = 0; datiAn.push(['mese a cedolino con dati ma 0 giorni in forza (H=0, niente cedOre)', dp.nome, k, '', 'TOT ' + tot]); }
    }
    out.push({ k, id: dp.id, nome: dp.nome, M, tot, B: r(B, 6), C: r(C, 6), ris, G, F, H, cedP, cedEsatto, trattP, trattEx, noAss: !inizio(dp) });
  });
});
/* confronto */
const A = {}; APP.righe.forEach(x => A[x.k + '|' + x.id] = x);
const diff = []; let n = 0, nM = 0; const cmp = (lab, o, a, b, tol) => { if (a == null && b == null) return; if (a == null || b == null || Math.abs(a - b) > (tol || 0.005)) diff.push([lab, o.nome, o.k, b, a]); };
out.forEach(o => { const a = A[o.k + '|' + o.id]; n++; if (!a) { diff.push(['manca in app', o.nome, o.k]); return; }
  cmp('TOT', o, a.tot, o.tot); cmp('B', o, a.B, o.B); cmp('C', o, a.C, o.C); cmp('Risultato', o, a.ris, o.ris); cmp('G', o, a.G, o.G); cmp('F', o, a.F, o.F); cmp('H', o, a.H, o.H);
  if (a.cmm) cmp('H=ced+ero (consumoMassimaleMese)', o, R(a.cmm.ced + a.cmm.ero), a.H);
  if (o.M && o.cedP != null) { nM++; cmp('cedOre', o, a.ts && a.ts.ced, o.cedP); cmp('trattenute', o, a.ts && a.ts.tratt, o.trattP); } });
function R(x) { return r(x, 3); }
const appOnly = APP.righe.filter(x => !x.vuoto && !out.find(o => o.k === x.k && o.id === x.id)); appOnly.forEach(x => diff.push(['solo in app', nome[x.id], x.k]));
/* cedOre: app vs ricalcolo vs ore rese esatte vs valore salvato nel backup */
const cedApp = JSON.parse(fs.readFileSync(D + '/cedOre-app.json', 'utf8'));
const cedConf = []; Object.keys(Object.assign({}, cedApp, ced)).forEach(k => { const nn = new Set([...Object.keys(cedApp[k] || {}), ...Object.keys(ced[k] || {})]); nn.forEach(nm => { const o = out.find(x => x.k === k && x.nome === nm); const id = (st.dipendenti.find(d => d.nome === nm) || {}).id; const sal = st.cedOre && st.cedOre[k] ? st.cedOre[k][id] : undefined;
  cedConf.push({ k, nm: nm.split(' ')[0], app: (cedApp[k] || {})[nm], ric: (ced[k] || {})[nm], rese: o ? o.tot : null, esatto: o && o.cedEsatto != null ? r(o.cedEsatto, 3) : null, salvato: sal, tratt: o ? o.trattP : null }); }); });
/* massimali: somma di H nell'a.s. 2026/27 */
const res = []; st.dipendenti.forEach(dp => { const t = (dp.tettiAnnui || []).map(x => ({ a: +x.anno, o: parseFloat(String(x.ore).replace(',', '.')) })).filter(x => x.o > 0).sort((a, b) => a.a - b.a); if (!t.length) return; let tetto = 0; t.forEach(x => { if (x.a <= 2026) tetto = x.o; });
  const mesi = out.filter(o => o.id === dp.id && (+o.k.replace('-', '')) >= 202609 && (+o.k.replace('-', '')) <= 202708); const us = r(mesi.reduce((a, o) => a + o.H, 0), 3);
  res.push({ nome: dp.nome.split(' ')[0], tetto, usate: us, restano: r(tetto - us, 3), mesi: mesi.map(o => o.k + ':' + o.H).join(' ') }); });
fs.writeFileSync(D + '/ric-out.json', JSON.stringify({ out, ced, res, datiAn, diff }, null, 1));
console.log('schede-mese con dati (ricalcolo):', n, ' di cui a cedolino mensilizzato:', nM, ' righe app:', APP.righe.length, '(vuote', APP.righe.filter(x => x.vuoto).length + ')');
console.log('DIFFERENZE > 0,005 h:', diff.length); diff.slice(0, 40).forEach(x => console.log('  ', JSON.stringify(x)));
console.log('cedOre:'); cedConf.forEach(x => console.log('  ', JSON.stringify(x)));
console.log('massimali (ricalcolo):', JSON.stringify(res)); console.log('massimali (app):', JSON.stringify(APP.res.map(x => ({ n: x.nome.split(' ')[0], tetto: x.tetto, usate: x.usate, restano: x.restano }))));
const cnt = {}; datiAn.forEach(x => cnt[x[0]] = (cnt[x[0]] || 0) + 1); console.log('anomalie dati:', JSON.stringify(cnt));
