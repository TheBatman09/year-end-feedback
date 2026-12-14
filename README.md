# Feedback de fin d'année

- Questions : éditer `lib/questions.ts` (types `scale` avec smileys, `text`; `comment: true` ajoute un commentaire).
- Brouillon : localStorage. Envoi : ajoute une ligne dans un Google Sheet.

## Google Sheet (sans credentials)
1. Créer un Sheet, puis *Extensions → Apps Script* et coller :
```js
function doPost(e) {
  const sh = SpreadsheetApp.getActiveSheet();
  const d = JSON.parse(e.postData.contents);
  const keys = Object.keys(d);
  if (sh.getLastRow() === 0) sh.appendRow(keys);
  sh.appendRow(keys.map(k => d[k]));
  return ContentService.createTextOutput("ok");
}
```
2. *Déployer → Application web* (exécuter en tant que moi, accès : tout le monde) et copier l'URL.
3. `cp .env.example .env.local`, y coller l'URL, puis `npm install && npm run dev`.

Note : si vous changez les questions, utilisez un nouvel onglet/Sheet (les en-têtes sont écrits à la première ligne).
