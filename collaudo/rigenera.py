# Costruisce collaudo/.banco/dip (l'app di oggi) e, se richiesta, collaudo/.banco/<ver> (una versione vecchia
# presa dalla storia git cercando il commit che la introduce). Va rieseguito DOPO OGNI MODIFICA a index.html.
import io, os, re, subprocess, sys, shutil
QUI = os.path.dirname(os.path.abspath(__file__)); REPO = os.path.dirname(QUI)
B = os.path.join(QUI, '.banco'); N = os.path.join(QUI, '.strumenti', 'node_modules')
LIB = {'react.js':'react/umd/react.production.min.js','react-dom.js':'react-dom/umd/react-dom.production.min.js',
       'babel.js':'@babel/standalone/babel.min.js','xlsx.js':'xlsx/dist/xlsx.full.min.js',
       'jspdf.js':'jspdf/dist/jspdf.umd.min.js','autotable.js':'jspdf-autotable/dist/jspdf.plugin.autotable.min.js'}
# ver236: pdf.js 3.11.174 (si carica solo quando serve, per leggere il prospetto TFR): se non c'è in .strumenti si salta
LIB_OPZ = {'pdfjs.js':'pdfjs-dist/build/pdf.min.js','pdfjs.worker.js':'pdfjs-dist/build/pdf.worker.min.js'}
os.makedirs(os.path.join(B,'lib'), exist_ok=True)
for k,v in LIB.items(): shutil.copy(os.path.join(N,v), os.path.join(B,'lib',k))
for k,v in LIB_OPZ.items():
    if os.path.exists(os.path.join(N,v)): shutil.copy(os.path.join(N,v), os.path.join(B,'lib',k))
io.open(os.path.join(B,'lib','stub.js'),'w').write('window.firebase=window.firebase||{};\n')
MAP=[('react-dom','../lib/react-dom.js'),('/react@','../lib/react.js'),('babel','../lib/babel.js'),('xlsx','../lib/xlsx.js'),
     ('autotable','../lib/autotable.js'),('jspdf/','../lib/jspdf.js'),('jszip','../lib/jszip.js')]
# ver237: JSZip (lettere .docx) dal banco comune, se c'e'
_JZ='/home/user/rendicontazione-usoint/collaudo/comune/.banco/lib/jszip.js'
if os.path.exists(_JZ): shutil.copy(_JZ, os.path.join(B,'lib','jszip.js'))
# ver238: ExcelJS 4.4.0 (Excel A4, caricata solo quando serve) dal banco comune, se c'e'
_EJ='/home/user/rendicontazione-usoint/collaudo/comune/.banco/lib/exceljs.js'
if os.path.exists(_EJ): shutil.copy(_EJ, os.path.join(B,'lib','exceljs.js'))
def localizza(src):
    out=[]; stub=False
    for ln in src.split('\n'):
        m=re.match(r'^\s*<script\b[^>]*src="(https?://[^"]+)"',ln)
        if m:
            u=m.group(1); r=next((l for p,l in MAP if p in u),None)
            if r: out.append('<script src="%s"></script>'%r)
            elif not stub: out.append('<script src="../lib/stub.js"></script>'); stub=True
            else: out.append('')
            continue
        out.append(ln)
    d='\n'.join(out)
    # modalità locale con PIN, senza Firebase: i dati di prova si mettono in localStorage
    d=d.replace('https://cdn.jsdelivr.net/npm/exceljs@4.4.0/dist/exceljs.min.js','../lib/exceljs.js')
    d=d.replace('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js','../lib/pdfjs.js').replace('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js','../lib/pdfjs.worker.js')
    return d.replace('const FB_READY = firebaseConfig.projectId && firebaseConfig.apiKey;','const FB_READY = false; // BANCO DI PROVA')
def scrivi(nome, src):
    os.makedirs(os.path.join(B,nome), exist_ok=True)
    io.open(os.path.join(B,nome,'index.html'),'w',encoding='utf-8').write(localizza(src)); print('banco:', nome)
scrivi('dip', io.open(os.path.join(REPO,'index.html'),encoding='utf-8').read())
ver = sys.argv[1] if len(sys.argv)>1 else ''
if ver:
    # 25/11/2026: si prende l'ULTIMO commit che contiene quella versione (la stesura finale), non il primo che la introduce:
    # la ver208 ha due commit e il primo («in prova») faceva fallire ver209.cjs S05 su un confronto sbagliato.
    tutti = subprocess.run(['git','-C',REPO,'log','--format=%H','--','index.html'],capture_output=True,text=True).stdout.split()
    ref = None
    for c in tutti:
        src = subprocess.run(['git','-C',REPO,'show',c+':index.html'],capture_output=True,text=True).stdout
        if ('const APP_VER = "%s"' % ver) in src: ref = c; break
    if not ref: sys.exit('versione %s non trovata nella storia git' % ver)
    scrivi(ver, src)
