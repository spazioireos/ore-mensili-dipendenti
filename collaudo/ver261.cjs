/* Collaudo ver261 (dati INVENTATI): nei tre report paghe la colonna «Totale giorno» = ordinarie + supplementari + assenze
   giustificate, verdino se il giorno ha ore lavorate, azzurrino se ha solo assenze giustificate (Christian, 01/01/2027).
   Confronto con la ver260 congelata: stesse colonne di prima, stesso schema del cedolino, stessi fogli.
   Banco: bash collaudo/prepara-banco.sh ver260 (server 8300). Poi: node collaudo/ver261.cjs [cartella-png] */
const { chromium } = (function(){ try { return require('playwright'); } catch(e) { return require('/opt/node-tools/node_modules/playwright'); } })();
const cp=require('child_process'); const sh=(c)=>cp.execSync(c,{encoding:'utf8'});
const PNG=process.argv[2]||'';
let P=0,F=0; const T=(n,c,d)=>{(c?P++:F++);console.log((c?'  OK  ':'  NO  ')+n+(d!==undefined?'  -> '+d:''));};
function ott(fn){ const g={}; let k=0; for(let d=1;d<=31;d++){ const wd=new Date(2026,9,d).getDay(); if(wd===0) continue; const v=fn(k++,d); if(v!=null) g[d]=v; } return g; }
const dp=(id,nome,ore)=>({id,nome,oreSett:ore,livello:'D1',tipoContratto:'indeterminato',mensilizzato:true,mensilizzatoDal:'01/10/2026',dataAssunzione:'01/01/2020'});
/* A: giorni da 5 h (supplementari), FERIE il 6 e 7, MAL 0h il 9, ASS.ING il 12, permesso EXF 1 h il 13 (giorno lavorato) */
const gA=ott((k,d)=>d===6||d===7?'FERIE':(d===9?'MAL 0h':(d===12?'ASS.ING':(k<12?'5':'3'))));
const gB=ott((k,d)=>d<=10?'MAL':'3');
const ST={ anni:[2026], dipendenti:[dp('a','PROVA TOTALE',18), dp('b','PROVA MALATTIA',18), dp('c','PROVA SEMPLICE',18)],
  dati:{'2026-10':{ a:{giorni:gA, permessi:{13:{ore:1,tipo:'EXF'}}}, b:{giorni:gB}, c:{giorni:ott(()=> '3')} }}, costoComune:{} };
const BTN=['🖨️ Report paghe: straordinari sui giorni con più ore','🖨️ Report paghe: straordinari divisi in proporzione','🖨️ Report paghe: straordinari a inizio settimana'];
async function apri(br,url,w){ const ctx=await br.newContext({viewport:{width:w||1500,height:1100},acceptDownloads:true}); const pg=await ctx.newPage(); const E=[]; pg.on('pageerror',e=>E.push(e.message.slice(0,200)));
  await pg.addInitScript(x=>{ if(!sessionStorage.getItem('_s')){ localStorage.setItem('spazioireos_reportore_v1',JSON.stringify(x)); sessionStorage.setItem('_s','1'); } },ST); await pg.goto(url,{waitUntil:'domcontentloaded'}); await pg.waitForTimeout(4500);
  const pins=pg.locator('input[type=password]'); if(await pins.count()>=2){ await pins.nth(0).fill('1234'); await pins.nth(1).fill('1234'); await pg.getByRole('button',{name:/Crea PIN/i}).first().click(); await pg.waitForTimeout(1800); }
  return {ctx,pg,E}; }
async function pdf(pg,nome,tag){ await pg.getByRole('button',{name:nome,exact:true}).first().click(); await pg.waitForTimeout(700);
  const sel=pg.locator('.modal select'); await sel.nth(0).selectOption('10'); await sel.nth(1).selectOption('2026');
  const dlP=pg.waitForEvent('download',{timeout:30000}).catch(()=>null); await pg.getByRole('button',{name:/^Genera /}).first().click(); const dl=await dlP; if(!dl) return null;
  const out=__dirname+'/out/'+tag+'.pdf'; await dl.saveAs(out); const pagine=+(/^Pages:\s+(\d+)/m.exec(sh('pdfinfo '+JSON.stringify(out)))||[0,0])[1];
  const meta=(n,x)=>sh('pdftotext -layout -f '+n+' -l '+n+' -x '+x+' -y 0 -W 421 -H 595 '+JSON.stringify(out)+' -');
  const fogli=[]; for(let i=1;i<=pagine;i++) fogli.push(meta(i,0),meta(i,421));
  return {out,pagine,fogli,tutto:sh('pdftotext -layout '+JSON.stringify(out)+' -')}; }
async function cattura(pg){ return await pg.evaluate(()=>{ const st=JSON.parse(localStorage.getItem('spazioireos_reportore_v1')); const J=window.jspdf.jsPDF.API; const orig=J.autoTable; const out=[[],[],[]]; let k=0;
    J.autoTable=function(o){ if(o && o.head && o.head[0] && o.head[0][0]==='Giorno') out[k].push(JSON.stringify({b:o.body.map(r=>r.slice(0,5)),f:o.foot[0].slice(0,5),h:o.head[0].slice(0,5)}));
      else if(o && o.body) out[k].push(JSON.stringify(o.body)); return orig.apply(this,arguments); };
    const sv=window.jspdf.jsPDF.prototype.save; window.jspdf.jsPDF.prototype.save=function(){};
    [undefined,{spalma:true},{inizio:true}].forEach(function(z,i){ k=i; esportaPDFPaghe(st,[{y:2026,m:10}],z); });
    window.jspdf.jsPDF.prototype.save=sv; J.autoTable=orig; return out.map(a=>Array.from(new Set(a)).sort()); }); }
const per=(R,n)=>R.fogli.find(t=>t.indexOf(n)!==-1)||'';
const schema=t=>{ const i=t.indexOf('ORE DOVUTE'); return i<0?'':t.slice(i).replace(/\s+/g,' '); };
(async()=>{ sh('mkdir -p '+JSON.stringify(__dirname+'/out')); const br=await chromium.launch({args:['--no-sandbox']});
  const V={}; { const {ctx,pg,E}=await apri(br,'http://127.0.0.1:8300/ver260/index.html'); for(let i=0;i<3;i++) V[i]=await pdf(pg,BTN[i],'v260-'+i); V.cap=await cattura(pg); V.E=E; await ctx.close(); }
  const N={}; const {ctx,pg,E}=await apri(br,'http://127.0.0.1:8300/dip/index.html');
  for(let i=0;i<3;i++) N[i]=await pdf(pg,BTN[i],'v261-'+i);
  /* il conto atteso, fatto qui a mano dai dati inventati: quota 3 h; A lavora 5 h × 12 giorni (meno i 4 di assenza) poi 3 h */
  const eng=await pg.evaluate(()=>{ const st=JSON.parse(localStorage.getItem('spazioireos_reportore_v1')); const o={}; st.dipendenti.forEach(dp=>{ const T=tsMese(st,dp,2026,10); o[dp.nome]={ordC:T.ordC,supp:T.supp,monte:T.monte,tratt:T.trattNR}; }); return o; });
  T('T00 i sei PDF si generano', [0,1,2].every(i=>V[i]&&N[i]));
  for(let i=0;i<3;i++){
    T('T01.'+i+' «Totale giorno» nell\'intestazione solo nella ver261', N[i].tutto.indexOf('Totale giorno')!==-1 && V[i].tutto.indexOf('Totale giorno')===-1);
    T('T02.'+i+' stessi fogli della ver260', N[i].pagine===V[i].pagine, N[i].pagine+' / '+V[i].pagine);
    for (const nome of ['PROVA TOTALE','PROVA MALATTIA','PROVA SEMPLICE']) T('T03.'+i+' '+nome+': schema del cedolino identico alla ver260', schema(per(N[i],nome))===schema(per(V[i],nome)) && schema(per(N[i],nome)).length>50);
  }
  /* celle: dalla tabella letta col motore di autotable (hook), non dal testo: si rigenera il report catturando le celle */
  const celle=await pg.evaluate(async()=>{ const st=JSON.parse(localStorage.getItem('spazioireos_reportore_v1')); const J=window.jspdf.jsPDF.API; const orig=J.autoTable; const tab=[];
    J.autoTable=function(o){ if(o && o.head && o.head[0] && o.head[0][5]==='Totale giorno'){ const fill={}; const dpc=o.didParseCell; o.didParseCell=function(d){ if(dpc) dpc(d); if(d.section==='body'&&d.column.index===5) fill[d.row.index]=d.cell.styles.fillColor; };
      const r=orig.apply(this,arguments); tab.push({body:o.body,foot:o.foot,fill}); return r; } return orig.apply(this,arguments); };
    const sv=window.jspdf.jsPDF.prototype.save; window.jspdf.jsPDF.prototype.save=function(){};
    esportaPDFPaghe(st,[{y:2026,m:10}]); window.jspdf.jsPDF.prototype.save=sv; J.autoTable=orig;
    /* ultima stampa per persona (le prove di misura disegnano prima su pagine buttate) */
    return tab; });
  const ultime={}; celle.forEach(t=>{ const k=t.body.map(r=>r[5]).join('|')+'#'+t.foot[0][5]; ultime[t.foot[0][1]+t.foot[0][5]]=t; });
  const tabs=Object.values(ultime);
  const hm=s=>{ const m=/^(\d+),(\d{2})/.exec(String(s||'')); return m? +m[1]+(+m[2])/60 : 0; };
  const verde=[220,252,231], azz=[224,242,254], ug=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  let errT=[], errC=[], nV=0, nA=0;
  tabs.forEach(t=>{ t.body.forEach((r,i)=>{ const o=hm(r[1]), s=hm(r[2]); let a=0; String(r[3]||'').split(' · ').forEach(p=>{ if(/MAL 0h/.test(p)) return; const m=/ (\d+,\d{2}) \(/.exec(p); if(m) a+=hm(m[1]); });
      const atteso=o+s+a; const v=hm(r[5]); if(Math.abs(v-atteso)>0.01 || (atteso<0.004 && r[5])) errT.push(r[0]+': '+r[5]+' ≠ '+atteso.toFixed(3));
      if(r[5]){ const f=t.fill[i]; if(o+s>0.004){ nV++; if(!ug(f,verde)) errC.push(r[0]+' verde? '+JSON.stringify(f)); } else { nA++; if(!ug(f,azz)) errC.push(r[0]+' azzurro? '+JSON.stringify(f)); } } }); });
  T('T04 ogni giorno: Totale giorno = ordinarie + supplementari + assenze giustificate (MAL 0h esclusa)', tabs.length>=3 && errT.length===0, tabs.length+' tabelle · '+errT.slice(0,4).join(' ; '));
  T('T05 verdino sui giorni lavorati, azzurrino sui giorni di sole assenze', errC.length===0 && nV>0 && nA>0, 'verdi '+nV+' · azzurri '+nA+' '+errC.slice(0,3).join(' ; '));
  const tA=tabs.find(t=>t.body.some(r=>/ASS\.ING/.test(r[4]||'')));
  const riga=d=>tA&&tA.body.find(r=>new RegExp('^'+d+' ').test(r[0]));
  T('T06 PROVA TOTALE: il 9 (MAL 0h) e il 12 (ASS.ING) senza totale; il 6 (FERIE) azzurrino 3,00', !!tA && !riga(9)[5] && !riga(12)[5] && /^3,00/.test(riga(6)[5]), tA? [riga(6)[5],riga(9)[5],riga(12)[5]].join(' | '):'-');
  T('T07 PROVA TOTALE: il 13 (lavorato + permesso EXF 1 h) verdino con le ore sommate', !!tA && hm(riga(13)[5])>hm(riga(13)[1])+hm(riga(13)[2])+0.9, tA? riga(13).join(' | '):'-');
  let errF=[]; tabs.forEach(t=>{ const f=t.foot[0]; const malo=t.body.reduce((a,r)=>{ const m=/MAL 0h/.test(r[3]||'')?1:0; return a+m; },0);
    const dec=x=>parseFloat(String(x).split(' ')[0].replace(',','.')); const som=t.body.reduce((a,r)=>a+hm(r[5]),0); const g=dec(f[5]); const arr=dec(f[1])-t.body.reduce((a,r)=>a+hm(r[1]),0);
    if(Math.abs(g-(som+arr))>0.011) errF.push(f[5]+' vs giorni '+som.toFixed(3)+' + arr '+arr.toFixed(3)); });
  T('T08 TOTALE della colonna = somma dei giorni (+ l\'arrotondamento delle ore mensili, se c\'è)', errF.length===0 && tabs.length>=3, errF.join(' ; ')||tabs.map(t=>t.foot[0][5].split(' ')[0]).join(' · '));
  const Ncap=await cattura(pg);
  [0,1,2].forEach(i=>T('T10.'+i+' '+BTN[i].slice(16)+': le cinque colonne di prima, i totali, lo schema e le note identici alla ver260 (cella per cella, tabelle distinte)', V.cap[i].length>0 && JSON.stringify(V.cap[i])===JSON.stringify(Ncap[i]), V.cap[i].length+' tabelle'+(JSON.stringify(V.cap[i])===JSON.stringify(Ncap[i])?'':' DIFF '+(function(){ for(let j=0;j<V.cap[i].length;j++){ if(V.cap[i][j]!==Ncap[i][j]){ const a=V.cap[i][j],b=Ncap[i][j]; let x=0; while(a[x]===b[x]) x++; return j+': '+a.slice(x-80,x+80)+' ### '+b.slice(x-80,x+80); } } return 'len'; })())));
  T('T09 zero errori di pagina', E.length===0 && V.E.length===0, JSON.stringify(E));
  if (PNG){ sh('mkdir -p '+JSON.stringify(PNG)); sh('pdftoppm -png -r 110 -f 1 -l 1 '+JSON.stringify(N[0].out)+' '+JSON.stringify(PNG+'/ver261-report')); sh('pdftoppm -png -r 110 -f 1 -l 1 '+JSON.stringify(V[0].out)+' '+JSON.stringify(PNG+'/ver260-report')); }
  await ctx.close(); console.log('\nver261: '+P+' superati, '+F+' falliti'); await br.close(); process.exit(F?1:0); })();
