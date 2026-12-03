# Foglio anagrafiche — BOZZA della Fase 1 (03/12/2026)

Archivio unico delle anagrafiche di dipendenti e collaboratori (Christian, 03/12/2026: «1b, 2a, 3 Nu* per la Fase 1»).
⚠️ **Sta qui solo di passaggio**: la sua casa è un **repository nuovo** (scelta 1b) che deve creare Christian; appena esiste,
i file si spostano lì e questa cartella si toglie, **prima** del prossimo passaggio su `main` di Dipendenti.
Nessun dato personale nei file: i dati stanno su Firebase (collection `anagrafiche`), dopo l'accesso dell'amministratore.

- `index.html` — l'app (si rifà con `bash build.sh` da `testa.html` + `corpo.js` + `belfiore.txt`).
- `fa-fase1.cjs` — collaudo su banco comune con finta Firebase (porta 8340, cartella `/anag/` passata da `localizza.py`). **40/0**.
- Regole: `regole-firestore/regole-03dic26.rules` nel repository di Fogli ore (= 29nov26 + `anagrafiche` solo admin), prove
  `test-anagrafiche.mjs` **12/0** e `test-regole.mjs` **60/60**. **Da pubblicare in console** (le pubblica Christian).
