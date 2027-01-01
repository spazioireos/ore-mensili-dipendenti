/* V Formule App — REPORT PAGHE (ver261-263), dati veri: uso  OUT=<cartella> node collaudo/vfa/report.cjs <backup Dipendenti>
   (prima: vfa/app.cjs e vfa/ric.cjs nella stessa OUT; banco 8300). Per ottobre-dicembre 2026 e per i tre report:
   (1) ogni giorno: ordinarie + supplementari = ore scritte nel Tabellone, lette con un lettore INDIPENDENTE (non parseHour);
   (2) «Totale giorno» = ordinarie + supplementari, vuoto senza ore lavorate; (3) TOTALE della colonna = somma dei giorni;
   (4) TOTALE DEFINITIVO = ordinarie a cedolino + supplementari del RICALCOLO indipendente (ric-out.json, cedP), al centesimo;
   (5) supplementari del report = somma delle colonne; (6) nessuna riga di piede dell'arrotondamento (ver263). Nessun dato qui. */
const { chromium } = require('/opt/node-tools/node_modules/playwright'); const fs = require('fs');
const D = process.env.OUT || __dirname + '/../out', st = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')); delete st.modelli;
const RIC = JSON.parse(fs.readFileSync(D + '/ric-out.json', 'utf8')).out;
const CODES = new Set(['--','AN','FERIE','FEST','FESTNG','EXF','FLEX','LUTTO','ELEZ','ESAMI','SIND','MATR','CONGP','MAL','MAL 0h','MALFG','INFOR','RICOV','MAT-OBB','MAT-FC','MAT-ANT','ASP 0h','ASS.ING','SCIOP','CASSA']);
function ore(v) { const s = String(v == null ? '' : v).trim(); if (!s || CODES.has(s)) return 0;
  const six = /^(\d+)[.,](17|33|67|83|167|333|667|833)$/.exec(s); if (six) return +six[1] + ({ 17: 1, 33: 2, 67: 4, 83: 5, 167: 1, 333: 2, 667: 4, 833: 5 }[six[2]]) / 6;
  const n = parseFloat(s.replace(',', '.')); return isNaN(n) ? 0 : n; }
const hm = s => { const m = /^[-+]?(\d+),(\d{2})/.exec(String(s || '')); return m ? +m[1] + (+m[2]) / 60 : 0; };
const dec = x => parseFloat(String(x).split(' ')[0].replace(',', '.'));
(async () => { const br = await chromium.launch(); const pg = await (await br.newContext()).newPage(); const E = []; pg.on('pageerror', e => E.push(e.message));
  await pg.addInitScript(x => { if (!sessionStorage.getItem('_s')) { localStorage.clear(); localStorage.setItem('spazioireos_reportore_v1', JSON.stringify(x)); sessionStorage.setItem('_s', '1'); } }, st);
  await pg.goto('http://127.0.0.1:8300/dip/index.html'); await pg.waitForFunction(() => typeof esportaPDFPaghe === 'function' && window.jspdf, null, { timeout: 60000 }); await pg.waitForTimeout(1500);
  const T = await pg.evaluate(() => { const st = JSON.parse(localStorage.getItem('spazioireos_reportore_v1')); const J = window.jspdf.jsPDF.API; const orig = J.autoTable; const out = []; let cur = null, nome = null;
    const O = window.jspdf.jsPDF; const NOMI = new Set(st.dipendenti.map(d => d.nome));
    const F = function () { const d = new (Function.prototype.bind.apply(O, [null].concat([].slice.call(arguments))))(); const t = d.text;
      d.text = function (s) { if (typeof s === 'string' && NOMI.has(s)) out.forEach(o => { if (!o.nome) o.nome = s; }); return t.apply(this, arguments); }; return d; };
    F.API = O.API; F.prototype = O.prototype; window.jspdf.jsPDF = F;
    J.autoTable = function (o) { if (o && o.head && o.head[0] && o.head[0][5] === 'Totale giorno') out.push({ mode: cur.mode, m: cur.m, nome: null, body: o.body, foot: o.foot.map(f => f.map(c => c && typeof c === 'object' ? c.content : c)) }); return orig.apply(this, arguments); };
    const sv = window.jspdf.jsPDF.prototype.save; window.jspdf.jsPDF.prototype.save = function () {};
    [[0, undefined], [1, { spalma: true }], [2, { inizio: true }]].forEach(([i, z]) => [10, 11, 12].forEach(m => { cur = { mode: i, m }; esportaPDFPaghe(st, [{ y: 2026, m }], z); out.forEach(o => { if (!o.nome) o.nome = '?'; }); }));
    window.jspdf.jsPDF.prototype.save = sv; window.jspdf.jsPDF = O; J.autoTable = orig; return out; });
  await br.close();
  /* il nome si scrive DOPO la tabella (va alle tabelle ancora senza nome); la prova di misura disegna ogni persona più volte: tengo l'ultima */
  const U = {}; T.filter(t => t.nome !== '?').forEach(t => { U[t.mode + '|' + t.m + '|' + t.nome] = t; }); const tabs = Object.values(U);
  const fail = { giorni: [], cella: [], totale: [], def: [], piede: [], persona: [] }; let nGiorni = 0;
  tabs.forEach(t => { const dp = st.dipendenti.find(d => d.nome === t.nome); if (!dp) { fail.persona.push(t.nome); return; }
    const k = '2026-' + String(t.m).padStart(2, '0'); const g = ((st.dati[k] || {})[dp.id] || {}).giorni || {};
    t.body.forEach(r => { const d = parseInt(r[0], 10); const scr = ore(g[d]); const os = hm(r[1]) + hm(r[2]); nGiorni++;
      if (Math.abs(os - scr) > 0.0085) fail.giorni.push(t.nome + ' ' + k + ' g' + d + ': report ' + os.toFixed(3) + ' scritto ' + scr);
      if (Math.abs(hm(r[5]) - os) > 0.0085 || (os < 0.004 && r[5])) fail.cella.push(t.nome + ' g' + d); });
    const f = t.foot; const som = t.body.reduce((a, r) => a + hm(r[5]), 0);
    if (Math.abs(dec(f[0][5]) - som) > 0.011) fail.totale.push(t.nome + ' ' + k + ' ' + f[0][5] + ' vs ' + som.toFixed(3));
    if (f.length !== 2 || !/^TOTALE DEFINITIVO/.test(f[1][0])) fail.piede.push(t.nome + ' ' + k + ' righe ' + f.length);
    const ric = RIC.find(x => x.k === k && x.id === dp.id); const D2 = dec(f[f.length - 1][1]);
    if (!ric || ric.cedP == null || Math.abs(D2 - Math.round(ric.cedP * 100) / 100) > 0.0101) fail.def.push(t.nome + ' ' + k + ' modo ' + t.mode + ': report ' + D2 + ' ricalcolo ' + (ric && ric.cedP)); });
  const cnt = {}; tabs.forEach(t => { const q = t.mode + '|' + t.m; cnt[q] = (cnt[q] || 0) + 1; }); console.log('tabelle per modo|mese', JSON.stringify(cnt), '· schede-mese a cedolino nel ricalcolo (ott-dic)', ['10','11','12'].map(m => RIC.filter(x => x.k === '2026-' + m && x.M && x.cedP != null).length).join('/'));
  console.log('tabelle controllate', tabs.length, '· giorni', nGiorni, '· errori di pagina', E.length);
  Object.keys(fail).forEach(x => console.log((fail[x].length ? 'FALLITO ' : 'SUPERATO') + ' ' + x + ' ' + fail[x].length + (fail[x].length ? ' → ' + fail[x].slice(0, 6).join(' ; ') : '')));
})();
