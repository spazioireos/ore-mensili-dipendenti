/* Collaudo ver256 (30/12/2026, dati INVENTATI). Christian: «in DIPENDENTI vorrei poter caricare il residuo ferie e permessi al 31 12
   dell'anno prima, come i tfr» → «1, il primo. 2, tutti e tre». Elenco «Residuo ferie e permessi al 31/12, anno per anno» in ANAGRAFICA
   (ferie in giorni, permessi ex festività in ore), usato in: liquidazione alla cessazione (Costo orario), «🏖️ Ferie da smaltire» e fascia
   di aprile, saldo nel Tabellone accanto alla richiesta di ferie/permessi a completamento (la pastiglia si prova in ver256b.cjs, banco comune).
   Confronto con la ver255 (banco: bash collaudo/prepara-banco.sh ver255). Uso: node collaudo/ver256.cjs [cartella-png] */
const K=require('./a00-comune.cjs'); const R=K.contatore('ver256'); const T=R.T;
const PNG=process.argv[2]||'';
const num=s=>parseFloat(String(s).replace(/\./g,'').replace(',','.'));
function stato(conRighe){ const s=K.statoBase();
  s.dati['2026-04']={ a:{giorni:K.giorniFeriali(2026,4,'6')} };
  s.dipendenti[2].dataCessazione='30/11/2026';                                  /* GAMMA cessa il 30/11/2026 */
  if(conRighe){
    s.dipendenti[0].ana.ferieAnni=[{id:'f1',anno:'2025',ferieGG:'10',permH:'19'}];   /* ALFA 38 h/6 gg: 19 h = 3 gg → 13 gg */
    s.dipendenti[2].ana.ferieAnni=[{id:'f2',anno:'2025',ferieGG:'5',permH:''}];      /* GAMMA: 5 gg */
  }
  return s; }
async function query(pg,anno){ await K.vai(pg,'query'); await pg.getByRole('button',{name:/Ferie da smaltire/}).first().click(); await pg.waitForTimeout(300);
  const inp=pg.locator('input[inputmode="numeric"]').first(); await inp.fill(String(anno)); await pg.waitForTimeout(500);
  return pg.evaluate(()=>{ const t=[...document.querySelectorAll('table')].find(x=>/Residuo da smaltire/.test(x.innerText)); if(!t) return null;
    const h=[...t.querySelectorAll('thead th')].map(x=>x.innerText.trim()); const r={}; t.querySelectorAll('tbody tr').forEach(tr=>{ const c=[...tr.querySelectorAll('td')].map(x=>x.innerText.replace(/\s+/g,' ').trim()); r[c[0]]=c; }); return {h,r}; }); }
async function costoLiq(pg){ await K.vai(pg,'costo');
  const S=pg.locator('.content select'); await S.nth(0).selectOption('1'); await S.nth(1).selectOption('2026'); await S.nth(2).selectOption('11'); await S.nth(3).selectOption('2026'); await pg.waitForTimeout(600);
  await pg.locator('.content button').filter({hasText:'GAMMA PROVA'}).first().click(); await pg.waitForTimeout(600);
  return (await pg.locator('.content').innerText()).replace(/\s+/g,' '); }
const liqGG=t=>{ const m=/([\d.,]+) giornate × /.exec(t); return m?num(m[1]):null; };
(async()=>{ const br=await K.chromium.launch({args:['--no-sandbox']});
  /* ---- confronto con la ver255, stessi dati (con le righe: la ver255 le ignora) ---- */
  const A=await K.apri(br,{ver:'ver255',stato:stato(true)});
  await K.vai(A.pg,'ana'); await A.pg.locator('.ana-wrap button').filter({hasText:'ALFA PROVA'}).first().click(); await A.pg.waitForTimeout(400);
  T('V00 ver255: nessun elenco del residuo ferie e permessi', await A.pg.locator('.fa-anni').count()===0);
  const qa26=await query(A.pg,2026), qa25=await query(A.pg,2025);
  const ta=await costoLiq(A.pg); const la=liqGG(ta);
  T('V01 ver255: ALFA 2026 residuo = maturate − godute dell\'anno (10 − 1 = 9)', qa26 && num(qa26.r['ALFA PROVA'][3])===9, qa26&&qa26.r['ALFA PROVA'].join(' | '));
  T('V02 ver255: liquidazione di GAMMA = 30 gg (12 mesi dal primo dato, residuo a mano 0)', la===30, la);
  await A.ctx.close();

  const B=await K.apri(br,{stato:stato(true)}); const pg=B.pg;
  T('V10 targhetta '+K.APPV, new RegExp(K.APPV).test(await pg.locator('.app-rev').innerText()));
  /* funzione del saldo, ricalcolata a mano: 13 + 30/12×mesi − godute */
  const fz=await pg.evaluate(()=>{ try{ const st=JSON.parse(localStorage.getItem('spazioireos_reportore_v1')); const a=st.dipendenti[0];
    return { y25:ferieSaldoAl(st,a,2025), y26:ferieSaldoAl(st,a,2026), ott26:ferieSaldoAl(st,a,2026,10), b26:ferieSaldoAl(st,st.dipendenti[1],2026) }; }catch(e){ return {err:e.message}; } });
  T('V11 al 31/12/2025 vale la riga del cedolino: 10 gg + 19 h ÷ 6,333 = 13 gg', fz.y25 && fz.y25.cedolino && Math.abs(fz.y25.res-13)<0.001, JSON.stringify(fz.y25||fz));
  T('V12 al 31/12/2026: 13 + 2,5 × 4 mesi − 1 FERIE = 22', fz.y26 && !fz.y26.cedolino && Math.abs(fz.y26.riporto-13)<0.001 && Math.abs(fz.y26.res-22)<0.001, JSON.stringify(fz.y26));
  T('V13 a fine ottobre 2026: 13 + 2,5 × 3 mesi (apr, set, ott) − 1 = 19,5', fz.ott26 && Math.abs(fz.ott26.res-19.5)<0.001, JSON.stringify(fz.ott26));
  T('V14 BETA senza elenco: come prima (nessun riporto)', fz.b26 && fz.b26.riporto===null && !fz.b26.base, JSON.stringify(fz.b26));
  /* ---- Ferie da smaltire ---- */
  const q26=await query(pg,2026), q25=await query(pg,2025);
  T('V20 colonna nuova «Residuo al 31/12/2025 (GG)»', q26 && q26.h.some(x=>/Residuo al 31\/12\/2025/.test(x)), q26&&q26.h.join(' | '));
  T('V21 ALFA 2026: riporto 13,00 e residuo 22,00', q26 && num(q26.r['ALFA PROVA'][1])===13 && num(q26.r['ALFA PROVA'][4])===22, q26&&q26.r['ALFA PROVA'].join(' | '));
  const ug=(r,o)=>r && o && num(r[2])===num(o[1]) && num(r[3])===num(o[2]) && num(r[4])===num(o[3]) && r[1]==='—';
  T('V22 BETA senza elenco: identica alla ver255 e senza riporto', ug(q26.r['BETA PROVA'],qa26.r['BETA PROVA']), q26.r['BETA PROVA'].join(' | ')+' // '+qa26.r['BETA PROVA'].join(' | '));
  T('V23 ALFA 2025: vale il cedolino (13,00 «dal cedolino»)', q25 && num(q25.r['ALFA PROVA'][4])===13 && /dal cedolino/.test(q25.r['ALFA PROVA'][4]), q25&&q25.r['ALFA PROVA'].join(' | '));
  if(PNG) await pg.locator('.content').screenshot({path:PNG+'/ant-dip-ferie-smaltire.png'});
  /* ---- fascia di aprile ---- */
  await K.vai(pg,'Apr'); await K.annoA(pg,2026); await pg.waitForTimeout(500);
  const fa=(await K.carta(pg,'ALFA PROVA').innerText()).replace(/\s+/g,' ');
  T('V30 fascia di aprile 2026: «FERIE DA SMALTIRE (anno 2025): 13,00 GG … residuo al 31/12/2025 dal cedolino»', /FERIE DA SMALTIRE \(anno 2025\): 13,00 GG/.test(fa) && /residuo al 31\/12\/2025 dal cedolino/.test(fa), (fa.match(/FERIE DA SMALTIRE[^.]*\./)||[''])[0]);
  /* ---- liquidazione ---- */
  const tb=await costoLiq(pg); const lb=liqGG(tb);
  T('V40 GAMMA: 5 dal cedolino + 2,5 × 11 mesi (gen→nov 2026) = 32,5 giornate', lb===32.5, lb);
  T('V41 la nota dice «residuo al 31/12/2025 dal cedolino» e la casella grigia lo mostra', /residuo al 31\/12\/2025 dal cedolino/.test(tb) && /Residuo ferie e permessi al 31\/12\/2025/.test(tb));
  await B.ctx.close();
  /* ---- senza righe: tutto come la ver255 ---- */
  const C=await K.apri(br,{stato:stato(false)}); const qc=await query(C.pg,2026); const tc=await costoLiq(C.pg);
  T('V50 senza elenco: Ferie da smaltire identica alla ver255 e senza la colonna nuova', qc && !qc.h.some(x=>/Residuo al 31/.test(x)) && ['ALFA PROVA','BETA PROVA','GAMMA PROVA'].every(n=>qc.r[n].slice(1).join('|')===qa26.r[n].slice(1).join('|')), JSON.stringify(qc&&qc.r));
  T('V51 senza elenco: liquidazione di GAMMA identica alla ver255 (30)', liqGG(tc)===30, liqGG(tc));
  await C.ctx.close();
  /* ---- anagrafica: aggiungere una riga ---- */
  for(const w of [1500,390]){
    const D=await K.apri(br,{stato:stato(false),w}); const p=D.pg; await K.vai(p,'ana'); await p.locator('.ana-wrap button').filter({hasText:'BETA PROVA'}).first().click(); await p.waitForTimeout(400);
    const box=p.locator('.fa-anni'); T('V60 ['+w+'] il riquadro c\'è', await box.count()===1);
    await box.getByRole('button',{name:/Aggiungi anno/}).click(); await p.waitForTimeout(200);
    const ins=box.locator('.fa-riga input'); await ins.nth(0).fill('2025'); await ins.nth(1).fill('4'); await ins.nth(2).fill('6,3333'); await p.waitForTimeout(300);
    const tx=(await box.innerText()).replace(/\s+/g,' ');
    T('V61 ['+w+'] BETA 19 h/6 gg: 4 gg + 6,3333 h = «= 6,00 gg in tutto»', /= 6,00 gg in tutto/.test(tx), tx.slice(0,200));
    const bc=await ins.nth(1).evaluate(e=>getComputedStyle(e).borderTopColor+' '+getComputedStyle(e).backgroundColor);
    T('V62 ['+w+'] caselle giallino con bordo verde (dato da aggiornare)', /71, 184, 42/.test(bc) && /255, 253, 231/.test(bc), bc);
    await ins.nth(1).fill('-3'); T('V63 ['+w+'] il meno non entra', (await ins.nth(1).inputValue())==='3'); await ins.nth(1).fill('4');
    const pre=(await K.statoLS(p)).dipendenti.find(d=>d.id==='b');
    T('V64 ['+w+'] prima del 💾 niente in archivio', !(pre.ana&&pre.ana.ferieAnni&&pre.ana.ferieAnni.length));
    await p.locator('.btn-save').first().click(); await p.waitForTimeout(500);
    const post=(await K.statoLS(p)).dipendenti.find(d=>d.id==='b');
    T('V65 ['+w+'] col 💾 la riga arriva in archivio', JSON.stringify(post.ana.ferieAnni.map(r=>[r.anno,r.ferieGG,r.permH]))==='[["2025","4","6,3333"]]', JSON.stringify(post.ana.ferieAnni));
    const m=await K.misura(p); T('V66 ['+w+'] nessuno scorrimento laterale', !m.lato, m.SW+'/'+m.W);
    if(PNG && w===1500) await box.screenshot({path:PNG+'/ant-dip-ferie-anni.png'});
    if(PNG && w===390) await box.screenshot({path:PNG+'/ant-dip-ferie-anni-390.png'});
    p._risposta=false; await box.locator('.fa-riga button').first().click(); await p.waitForTimeout(200);
    T('V67 ['+w+'] la ✕ chiede conferma e annullando la riga resta', (p._dialoghi||[]).some(x=>/Togliere la riga del residuo ferie e permessi al 31\/12\/2025/.test(x)) && await box.locator('.fa-riga').count()===1);
    T('V68 ['+w+'] nessun errore di pagina', D.E.length===0, D.E.join(' | ')); await D.ctx.close();
  }
  T('V99 nessun errore di pagina (confronti)', A.E.length+B.E.length+C.E.length===0, A.E.concat(B.E,C.E).join(' | '));
  await br.close(); R.fine();
})();
