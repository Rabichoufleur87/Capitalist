/**
 * Mini-serveur du classement et des avis pour « Mon Entreprise ».
 * À coller dans Google Apps Script (Extensions → Apps Script) depuis un Google Sheet,
 * puis Déployer → Nouveau déploiement → Application Web
 *   - Exécuter en tant que : Moi
 *   - Qui a accès : Tout le monde
 * Les données sont stockées dans le tableur : onglets « Classement » et « Avis ».
 */
const MAX_ROWS = 2000;

function sheet_(name, header) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); sh.appendRow(header); sh.setFrozenRows(1); }
  return sh;
}
function clean_(v, max) {
  let s = String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').slice(0, max);
  if (/^[=+\-@]/.test(s)) s = "'" + s; // empêche les formules dans le tableur
  return s;
}
function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  const sh = sheet_('Classement', ['id', 'nom', 'record', 'titre', 'stats', 'maj']);
  const rows = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, 6).getValues() : [];
  const list = rows.map(r => {
    let st = null; try { st = JSON.parse(r[4]); } catch (err) {}
    return { id: String(r[0]), name: String(r[1]), best: Number(r[2]) || 0, title: String(r[3]), st: st };
  }).sort((a, b) => b.best - a.best).slice(0, 30);
  return json_({ ok: true, list: list });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const d = JSON.parse(e.postData.contents);
    const id = clean_(d.id, 40);
    if (!id) return json_({ ok: false });
    if (d.action === 'score') {
      const best = Number(d.best);
      if (!isFinite(best) || best < 0 || best > 1e30) return json_({ ok: false });
      const st = JSON.stringify(d.st || {}).slice(0, 1500);
      const row = [id, clean_(d.name, 60), Math.round(best), clean_(d.title, 40), st, new Date()];
      const sh = sheet_('Classement', ['id', 'nom', 'record', 'titre', 'stats', 'maj']);
      const ids = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues().map(r => String(r[0])) : [];
      const i = ids.indexOf(id);
      if (i >= 0) sh.getRange(i + 2, 1, 1, 6).setValues([row]);
      else if (sh.getLastRow() < MAX_ROWS) sh.appendRow(row);
      return json_({ ok: true });
    }
    if (d.action === 'delete') {
      const sh = sheet_('Classement', ['id', 'nom', 'record', 'titre', 'stats', 'maj']);
      const ids = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues().map(r => String(r[0])) : [];
      const i = ids.indexOf(id);
      if (i >= 0) sh.deleteRow(i + 2);
      return json_({ ok: true });
    }
    if (d.action === 'avis') {
      const sh = sheet_('Avis', ['date', 'joueur', 'id', 'message', 'infos']);
      if (sh.getLastRow() < MAX_ROWS) sh.appendRow([new Date(), clean_(d.name, 60), id, clean_(d.text, 1500), clean_(d.info, 200)]);
      return json_({ ok: true });
    }
    return json_({ ok: false });
  } catch (err) {
    return json_({ ok: false });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}
