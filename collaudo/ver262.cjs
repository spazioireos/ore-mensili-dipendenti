/* Collaudo ver262 (dati INVENTATI): nei tre report paghe la colonna «Totale giorno» ha solo le ore lavorate (ordinarie +
   supplementari, verdino), niente azzurrino; sotto il TOTALE dei giorni la riga dell'arrotondamento delle ore mensili e il
   TOTALE DEFINITIVO = ordinarie a cedolino + supplementari (Christian, 01/01/2027).
   Confronto con la ver261 congelata. Banco: bash collaudo/prepara-banco.sh ver261 (server 8300). Poi: node collaudo/ver262.cjs [png] */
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
  const V={}; { const {ctx,pg,E}=await apri(br,'http://127.0.0.1:8300/ver261/index.html'); for(let i=0;i<3;i++) V[i]=await pdf(pg,BTN[i],'v261-'+i); V.cap=await cattura(pg); V.E=E; await ctx.close(); }
  const N={}; const {ctx,pg,E}=await apri(br,'http://127.0.0.1:8300/dip/index.html');
  for(let i=0;i<3;i++) N[i]=await pdf(pg,BTN[i],'v262-'+i);
  const eng=await pg.evaluate(()=>{ const st=JSON.parse(localStorage.getItem('spazioireos_reportore_v1')); const o={}; st.dipendenti.forEach(dp=>{ const T=tsMese(st,dp,2026,10); o[dp.nome]={ordC:T.ordC,supp:T.supp}; }); return o; });
  T('T00 i sei PDF si generano', [0,1,2].every(i=>V[i]&&N[i]));
  for(let i=0;i<3;i++){
    T('T01.'+i+' «TOTALE DEFINITIVO» solo nella ver262', N[i].tutto.indexOf('TOTALE DEFINITIVO')!==-1 && V[i].tutto.indexOf('TOTALE DEFINITIVO')===-1);
    T('T02.'+i+' stessi fogli della ver261', N[i].pagine===V[i].pagine, N[i].pagine+' / '+V[i].pagine);
    for (const nome of ['PROVA TOTALE','PROVA MALATTIA','PROVA SEMPLICE']) T('T03.'+i+' '+nome+': schema del cedolino identico alla ver261', schema(per(N[i],nome))===schema(per(V[i],nome)) && schema(per(N[i],nome)).length>50);
  }
  const celle=await pg.evaluate(async()=>{ const st=JSON.parse(localStorage.getItem('spazioireos_reportore_v1')); const J=window.jspdf.jsPDF.API; const orig=J.autoTable; const tab=[];
    J.autoTable=function(o){ if(o && o.head && o.head[0] && o.head[0][5]==='Totale giorno'){ const fill={}, ffill={}; const dpc=o.didParseCell; o.didParseCell=function(d){ if(dpc) dpc(d); if(d.section==='body'&&d.column.index===5) fill[d.row.index]=d.cell.styles.fillColor; if(d.section==='foot'&&d.row.index>0) ffill[d.row.index+'-'+d.column.index]=d.cell.styles.fillColor; };
      const r=orig.apply(this,arguments); tab.push({body:o.body,foot:o.foot.map(f=>f.map(c=>typeof c==='object'&&c?c.content:c)),fill,ffill}); return r; } return orig.apply(this,arguments); };
    const sv=window.jspdf.jsPDF.prototype.save; window.jspdf.jsPDF.prototype.save=function(){};
    esportaPDFPaghe(st,[{y:2026,m:10}]); window.jspdf.jsPDF.prototype.save=sv; J.autoTable=orig; return tab; });
  const ultime={}; celle.forEach(t=>{ ultime[t.foot[0][1]+t.foot[0][5]]=t; });
  const tabs=Object.values(ultime);
  const hm=s=>{ const m=/^(\d+),(\d{2})/.exec(String(s||'')); return m? +m[1]+(+m[2])/60 : 0; };
  const dec=x=>parseFloat(String(x).split(' ')[0].replace(',','.'));
  const verde=[220,252,231], ug=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  let errT=[], errC=[], nV=0;
  tabs.forEach(t=>{ t.body.forEach((r,i)=>{ const o=hm(r[1]), s=hm(r[2]); const v=hm(r[5]);
      if(Math.abs(v-(o+s))>0.01 || (o+s<0.004 && r[5])) errT.push(r[0]+': '+r[5]+' ≠ '+(o+s).toFixed(3));
      if(r[5]){ nV++; if(!ug(t.fill[i],verde)) errC.push(r[0]+' '+JSON.stringify(t.fill[i])); } }); });
  T('T04 ogni giorno: Totale giorno = ordinarie + supplementari, vuoto se non ci sono ore lavorate', tabs.length>=3 && errT.length===0, tabs.length+' tabelle · '+errT.slice(0,4).join(' ; '));
  T('T05 tutte le celle del totale verdine, nessun azzurrino', errC.length===0 && nV>0, 'verdi '+nV+' '+errC.slice(0,3).join(' ; '));
  const tA=tabs.find(t=>t.body.some(r=>/ASS\.ING/.test(r[4]||'')));
  const riga=d=>tA&&tA.body.find(r=>new RegExp('^'+d+' ').test(r[0]));
  T('T06 PROVA TOTALE: il 6 (FERIE), il 9 (MAL 0h) e il 12 (ASS.ING) senza totale', !!tA && !riga(6)[5] && !riga(9)[5] && !riga(12)[5], tA? [riga(6)[5],riga(9)[5],riga(12)[5]].join(' | '):'-');
  T('T07 PROVA TOTALE: il 13 (lavorato + permesso EXF 1 h) = solo le ore lavorate', !!tA && Math.abs(hm(riga(13)[5])-hm(riga(13)[1])-hm(riga(13)[2]))<0.01, tA? riga(13).join(' | '):'-');
  let errF=[]; tabs.forEach(t=>{ const f=t.foot; const som=t.body.reduce((a,r)=>a+hm(r[5]),0); const g=dec(f[0][5]);
    if(Math.abs(g-som)>0.011) errF.push('TOTALE '+f[0][5]+' vs giorni '+som.toFixed(3));
    const def=f[f.length-1]; if(!/^TOTALE DEFINITIVO/.test(def[0])) errF.push('manca la riga definitiva');
    const D=dec(def[1]); const att=dec(f[0][1])+dec(f[0][2]); if(Math.abs(D-att)>0.011) errF.push('DEF '+def[1]+' ≠ ord+supp '+att.toFixed(2));
    const arr=dec(f[0][1])-t.body.reduce((a,r)=>a+hm(r[1]),0);
    if(Math.abs(arr)>0.004){ if(f.length!==3 || !/arrotondamento delle ore mensili/.test(f[1][0])) errF.push('manca la riga dell\'arrotondamento');
      else { const a=(f[1][1][0]==='-'?-1:1)*hm(f[1][1].slice(1)); if(Math.abs(a-arr)>0.011) errF.push('arr '+f[1][1]+' vs '+arr.toFixed(3)); if(Math.abs(g+a-D)>0.011) errF.push('giorni+arr ≠ DEF'); } }
    else if(f.length!==2) errF.push('riga dell\'arrotondamento senza arrotondamento'); });
  T('T08 TOTALE = somma dei giorni verdini; arrotondamento (se c\'è) e TOTALE DEFINITIVO = ordinarie a cedolino + supplementari = giorni + arrotondamento', errF.length===0 && tabs.length>=3, errF.join(' ; ')||tabs.map(t=>t.foot.map(f=>String(f[f.length-1]).split(' ')[0]).join('/')).join(' · '));
  const conArr=tabs.filter(t=>t.foot.length===3);
  T('T08b almeno una persona col riquadro dell\'arrotondamento, colori arancio e verde', conArr.length>0 && conArr.every(t=>ug(t.ffill['1-0'],[255,243,223])&&ug(t.ffill['2-5'],[187,247,208])), conArr.length+' con arrotondamento');
  const defN={}; tabs.forEach(t=>{ defN[dec(t.foot[t.foot.length-1][1])]=1; });
  T('T08c il TOTALE DEFINITIVO di ogni persona = ordinarie + supplementari del cedolino (tsMese)', Object.values(eng).every(e=>defN[Math.round((e.ordC+e.supp)*100)/100]), JSON.stringify(eng));
  const Ncap=await cattura(pg);
  [0,1,2].forEach(i=>T('T10.'+i+' '+BTN[i].slice(16)+': le cinque colonne di prima, il TOTALE, lo schema e le note identici alla ver261', V.cap[i].length>0 && JSON.stringify(V.cap[i])===JSON.stringify(Ncap[i]), V.cap[i].length+' tabelle'));
  T('T09 zero errori di pagina', E.length===0 && V.E.length===0, JSON.stringify(E));
  if (PNG){ sh('mkdir -p '+JSON.stringify(PNG)); sh('pdftoppm -png -r 110 -f 1 -l 1 '+JSON.stringify(N[0].out)+' '+JSON.stringify(PNG+'/ver262-report')); }
  await ctx.close(); console.log('\nver262: '+P+' superati, '+F+' falliti'); await br.close(); process.exit(F?1:0); })();
