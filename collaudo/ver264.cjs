/* Collaudo ver264 (dati INVENTATI), Christian 02/01/2027: «sii più chiaro e usa sempre almeno 3 decimali», «metti in giorni e verifica che,
   al variare del monte ore contrattuale, tutti i calcoli si adeguino: se ho 18 ore contrattuali un giorno vale 3 ore, ma se me lo trasformano a
   24, un giorno varrà da quel momento 4 ore». Persona a 18 h su 6 giorni, trasformata a 24 h dal 01/07/2026. Confronto con la ver263 congelata.
   Banco: bash collaudo/prepara-banco.sh ver263 (server 8300). Poi: node collaudo/ver264.cjs [cartella-png] */
const { chromium } = (function(){ try { return require('playwright'); } catch(e) { return require('/opt/node-tools/node_modules/playwright'); } })();
const fs = require('fs'); const K = require('./a00-comune.cjs'); const PNG = process.argv[2] || '';
let P=0,F=0; const T=(n,c,d)=>{(c?P++:F++);console.log((c?'  OK  ':'  NO  ')+n+(d!==undefined?'  -> '+d:''));};
/* 2026: ogni giorno feriale 3 h fino a giugno, 4 h da luglio; a giugno il 10 MAL e il 12 FERIE, a luglio il 10 MAL e il 13 FERIE;
   permesso EXF di 4 h il 15 giugno e il 17 agosto (giorni lavorati) */
function mese(m, fn){ const g = {}; for (let d = 1; d <= new Date(2026, m, 0).getDate(); d++){ const wd = new Date(2026, m-1, d).getDay(); if (wd === 0) continue; const v = fn(d); if (v != null) g[d] = v; } return g; }
const festivi = { '1-1':1,'1-6':1,'4-6':1,'4-25':1,'5-1':1,'6-2':1,'8-15':1,'11-1':1,'12-7':1,'12-8':1,'12-25':1,'12-26':1,'10-4':1 };
const dati = {};
for (let m = 1; m <= 12; m++){ dati['2026-' + String(m).padStart(2,'0')] = { t: { giorni: mese(m, d => festivi[m+'-'+d] ? null : (m===6&&d===10 || m===7&&d===10 ? 'MAL' : (m===6&&d===12 || m===7&&d===13 ? 'FERIE' : (m<=6 ? '3' : '4')))),
  permessi: m===6 ? {15:{ore:4,tipo:'EXF'}} : (m===8 ? {17:{ore:4,tipo:'EXF'}} : undefined) } }; }
Object.keys(dati).forEach(k => { if (!dati[k].t.permessi) delete dati[k].t.permessi; });
const dpT = { id:'t', nome:'PROVA TRASFORMATA', oreSett:18, livello:'D1', tipoContratto:'indeterminato', dataAssunzione:'01/09/2025', mensilizzato:true, mensilizzatoDal:'01/10/2026',
  proroghe:[], orariTemp:[], trasformazioni:[{ data:'01/07/2026', oreSett:24 }], ana:{ ggSettCosto:'6', ferieAnni:[{ id:'r1', anno:'2025', ferieGG:'0,33', permH:'2' }] }, costo:{} };
const ST = { version:4, anni:[2026], locked:{}, costoComune:{}, dipendenti:[dpT], dati };
async function apri(br, url, w){ const ctx = await br.newContext({ viewport:{ width:w||1500, height:1100 } }); const pg = await ctx.newPage(); const E = []; pg.on('pageerror', e => E.push(e.message.slice(0,200))); pg.on('dialog', d => d.accept());
  await pg.addInitScript(x => { if (!sessionStorage.getItem('_s')){ localStorage.setItem('spazioireos_reportore_v1', JSON.stringify(x)); sessionStorage.setItem('_s','1'); } }, ST);
  await pg.goto(url, { waitUntil:'domcontentloaded' }); await pg.waitForTimeout(4500);
  const pins = pg.locator('input[type=password]'); if (await pins.count() >= 2){ await pins.nth(0).fill('1234'); await pins.nth(1).fill('1234'); await pg.getByRole('button',{ name:/Crea PIN/i }).first().click(); await pg.waitForTimeout(1800); }
  return { ctx, pg, E }; }
const conti = () => { const st = JSON.parse(localStorage.getItem('spazioireos_reportore_v1')); ggComuneAggiorna(st); const dp = st.dipendenti[0]; const o = {};
  const rec = m => st.dati['2026-' + String(m).padStart(2,'0')].t;
  o.q6 = quotaGiorno(dp,2026,6); o.q7 = quotaGiorno(dp,2026,7); o.B6 = monteFissoMese(dp,2026,6); o.B7 = monteFissoMese(dp,2026,7);
  o.mal6 = assMese(rec(6),dp,2026,6).cop.ore; o.mal7 = assMese(rec(7),dp,2026,7).cop.ore;
  o.god6 = ferieGodute(st,dp,2026,6) - ferieGodute(st,dp,2026,5); o.god7 = ferieGodute(st,dp,2026,7) - ferieGodute(st,dp,2026,6); o.god8 = ferieGodute(st,dp,2026,8) - ferieGodute(st,dp,2026,7);
  o.C6 = oreRetribuibili(dp,2026,6,rec(6)); o.C7 = oreRetribuibili(dp,2026,7,rec(7));
  const t10 = tsMese(st,dp,2026,10); o.ts6 = null; o.ts7 = t10 ? t10.monte : null;
  o.riga = ferieRigaGG(dp, dp.ana.ferieAnni[0]); o.saldo = ferieSaldoAl(st,dp,2026,12);
  const S = JSON.parse(JSON.stringify(st)); S.dipendenti[0].dataCessazione = '30/11/2026'; const pairs = []; for (let m = 1; m <= 11; m++) pairs.push({ y:2026, m });
  const d = datiCosto(S, S.dipendenti[0], pairs); o.liq = d.ferieLiq ? d.ferieLiq.gg : null; o.J13 = d.res.J13; o.blocchi = (d.blocchi||[]).map(b => b.oreSett);
  return o; };
(async () => { const br = await chromium.launch({ args:['--no-sandbox'] });
  const V = await apri(br, 'http://127.0.0.1:8300/ver263/index.html'); const v = await V.pg.evaluate(conti); await V.ctx.close();
  const N = await apri(br, 'http://127.0.0.1:8300/dip/index.html'); const pg = N.pg; const n = await pg.evaluate(conti);
  const near = (a, b, e) => Math.abs(a - b) <= (e || 0.0005);
  T('T01 un giorno vale 3 h a giugno (18 h) e 4 h da luglio (24 h)', near(n.q6,3) && near(n.q7,4), n.q6 + ' / ' + n.q7);
  T('T02 B (ore mensili): 165 × 18 ÷ 38 = 78,158 a giugno, 165 × 24 ÷ 38 = 104,211 a luglio', near(n.B6,78.158,0.001) && near(n.B7,104.211,0.001), n.B6.toFixed(3) + ' / ' + n.B7.toFixed(3));
  T('T03 un giorno di MAL + uno di FERIE valgono 6 h a giugno e 8 h a luglio', near(n.mal6,6) && near(n.mal7,8), n.mal6 + ' / ' + n.mal7);
  T('T04 ferie godute: giugno 1 FERIE + 4 h EXF ÷ 3 = 2,333 gg · luglio 1 FERIE = 1 gg · agosto 4 h EXF ÷ 4 = 1,000 gg', near(n.god6,2.333,0.001) && near(n.god7,1,0.001) && near(n.god8,1,0.001), [n.god6,n.god7,n.god8].map(x=>x.toFixed(3)).join(' / '));
  T('T05 C (ore che devono risultare, mesi prima della mensilizzazione) = B ÷ 26 × giorni non domenicali: giugno 78,158 ÷ 26 × 26, luglio 104,211 ÷ 26 × 27', near(n.C6, 165*18/38, 0.001) && near(n.C7, 165*24/38/26*27, 0.001), n.C6 + ' / ' + n.C7);
  T('T06 ottobre (mensilizzato): le ore mensili a cedolino sono quelle a 24 h (104,211)', near(n.ts7,104.211,0.01), n.ts7);
  T('T07 numeri identici alla ver263 (quote, ore mensili, assenze, godute, C)', ['q6','q7','B6','B7','mal6','mal7','god6','god7','god8','C6','C7','ts6','ts7'].every(k => JSON.stringify(n[k]) === JSON.stringify(v[k])));
  T('T08 residuo al 31/12/2025 scritto in ore (2 h): portato in giorni con la quota di dicembre 2025 (3 h) = 0,667 gg; in tutto 0,997 gg, come la ver263', near(n.riga.permGG,0.667,0.001) && near(n.riga.gg,0.997) && near(v.riga.gg,n.riga.gg) && n.riga.daOre === true, JSON.stringify(n.riga));
  T('T09 il periodo si taglia alla trasformazione e la liquidazione usa il mensile a 24 h: ferie liquidate × mensile fisso ÷ 26', n.blocchi.length >= 2 && near(n.J13, 1637.57/38*24/26*n.liq, 0.02), 'gg ' + n.liq + ' · J13 ' + n.J13.toFixed(2) + ' · pezzi ' + n.blocchi.join('/'));
  T('T10 giornate liquidate a 3 decimali (ver263 arrotondava ai centesimi)', String(n.liq).split('.')[1] ? String(n.liq).split('.')[1].length <= 3 : true, 'ver263 ' + v.liq + ' · ver264 ' + n.liq);
  /* ANAGRAFICA: la riga in giorni */
  await K.vai(pg, 'ana'); await pg.locator('.ana-wrap button').filter({ hasText:'PROVA TRASFORMATA' }).first().click(); await pg.waitForTimeout(900);
  const riga = pg.locator('.fa-riga').first(); const txt = (await riga.innerText()).replace(/\s+/g,' ');
  T('T11 la riga dice tutto in giorni e a 3 decimali', /ferie residue/.test(txt) && /permessi ex festività residui/.test(txt) && /0,330 gg di ferie \+ 0,667 gg di permessi = 0,997 gg in tutto/.test(txt), txt.slice(0,260));
  T('T12 riga scritta in ore: dice da dove viene il numero (2,000 h ÷ 3,000 h al giorno)', /erano scritti in ore: 2,000 h ÷ 3,000 h al giorno/.test(txt));
  const box = riga.locator('input').nth(2); const val0 = await box.inputValue();
  T('T13 la casella dei permessi mostra i giorni (0,667), non le ore', val0 === '0,667', val0);
  if (PNG){ fs.mkdirSync(PNG, { recursive:true }); await riga.screenshot({ path: PNG + '/ver264-riga-prima.png' }); }
  await box.fill('1'); await pg.waitForTimeout(500);
  const txt2 = (await riga.innerText()).replace(/\s+/g,' ');
  T('T14 scrivendo 1 giorno: 0,330 + 1,000 = 1,330 gg, senza la nota delle ore', /0,330 gg di ferie \+ 1,000 gg di permessi = 1,330 gg in tutto/.test(txt2) && !/erano scritti in ore/.test(txt2), txt2.slice(0,200));
  if (PNG){ fs.mkdirSync(PNG, { recursive:true }); await riga.screenshot({ path: PNG + '/ver264-riga.png' }); }
  /* 390 px */
  const M = await apri(br, 'http://127.0.0.1:8300/dip/index.html', 390); await K.vai(M.pg, 'ana'); await M.pg.locator('.ana-wrap button').filter({ hasText:'PROVA TRASFORMATA' }).first().click(); await M.pg.waitForTimeout(900);
  const sw = await M.pg.evaluate(() => document.documentElement.scrollWidth); T('T15 a 390 px la pagina non scorre di lato', sw <= 391, sw);
  T('T16 zero errori di pagina', N.E.length === 0 && V.E.length === 0 && M.E.length === 0, JSON.stringify(N.E.concat(M.E)));
  await M.ctx.close(); await N.ctx.close(); fs.writeFileSync(__dirname + '/out/ver264-stato.json', JSON.stringify(ST));
  console.log('\nver264: ' + P + ' superati, ' + F + ' falliti'); await br.close(); process.exit(F ? 1 : 0); })();
