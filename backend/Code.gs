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
// Onglet « Bloqués » : colle ici (colonne A) l'identifiant d'un joueur à bannir (colonne « id » de l'onglet Classement).
function banned_() {
  const sh = sheet_('Bloqués', ['id à bloquer (colle ici les id du classement)']);
  const v = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues() : [];
  const set = {}; v.forEach(r => { const k = String(r[0]).trim(); if (k) set[k] = true; });
  return set;
}
// Un vrai joueur a toujours un nom du type « Société · Patron »
function validName_(n) {
  const s = String(n || '').trim();
  return s.length >= 3 && s.indexOf(' · ') > 0 && s.toLowerCase() !== 'anonyme';
}
function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

// Onglet « Annonce » : écris ton message en A2 et mets « oui » en B2 pour l'afficher chez tous les joueurs.
function announce_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName('Annonce');
  if (!sh) {
    sh = ss.insertSheet('Annonce');
    sh.appendRow(['message (cellule A2)', 'actif ? (oui / non, cellule B2)']);
    sh.appendRow(['Écris ici ton message pour tous les joueurs', 'non']);
    sh.setFrozenRows(1); sh.setColumnWidth(1, 520);
  }
  const v = sh.getRange(2, 1, 1, 2).getValues()[0];
  const text = String(v[0] || '').trim().slice(0, 600), on = String(v[1] || '').trim().toLowerCase() === 'oui';
  if (!on || !text) return null;
  let h = 0; for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) | 0;
  return { id: 'a' + (h >>> 0).toString(36), text: text };
}

// Classement des colonies : onglet « Planètes » (même format que « Classement », la colonne « record » = points coloniaux)
function list_(name, ban) {
  const sh = sheet_(name, ['id', 'nom', 'record', 'titre', 'stats', 'maj']);
  const rows = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, 6).getValues() : [];
  return rows.filter(r => !ban[String(r[0])] && validName_(r[1])).map(r => {
    let st = null; try { st = JSON.parse(r[4]); } catch (err) {}
    return { id: String(r[0]), name: String(r[1]), best: Number(r[2]) || 0, title: String(r[3]), st: st };
  }).sort((a, b) => b.best - a.best).slice(0, 30);
}

function doGet(e) {
  const sh = sheet_('Classement', ['id', 'nom', 'record', 'titre', 'stats', 'maj']);
  const rows = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, 6).getValues() : [];
  const ban = banned_();
  const list = rows.filter(r => !ban[String(r[0])] && validName_(r[1])).map(r => {
    let st = null; try { st = JSON.parse(r[4]); } catch (err) {}
    return { id: String(r[0]), name: String(r[1]), best: Number(r[2]) || 0, title: String(r[3]), st: st };
  }).sort((a, b) => b.best - a.best).slice(0, 100);
  return json_({ ok: true, v: 2, list: list, listP: list_('Planètes', ban), announce: announce_() });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const d = JSON.parse(e.postData.contents);
    const id = clean_(d.id, 40);
    if (!id) return json_({ ok: false });
    if (d.action === 'score') {
      if (banned_()[id] || !validName_(d.name)) return json_({ ok: false });
      const best = Number(d.best);
      if (!isFinite(best) || best < 0 || best > 1e30) return json_({ ok: false });
      const st = JSON.stringify(d.st || {}).slice(0, 1500);
      const sus = Math.max(0, Math.min(999, Math.round(Number(d.sus) || 0)));
      const row = [id, clean_(d.name, 60), Math.round(best), clean_(d.title, 40), st, new Date(), sus];
      const isP = d.board === 'pl';
      const sh = sheet_(isP ? 'Planètes' : 'Classement', ['id', 'nom', 'record', 'titre', 'stats', 'maj', 'suspicion auto-clic']);
      if (!sh.getRange(1, 7).getValue()) sh.getRange(1, 7).setValue('suspicion auto-clic');
      const ids = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues().map(r => String(r[0])) : [];
      const i = ids.indexOf(id);
      if (i >= 0) sh.getRange(i + 2, 1, 1, 7).setValues([row]);
      else if (sh.getLastRow() < MAX_ROWS) sh.appendRow(row);
      return json_({ ok: true });
    }
    if (d.action === 'delete') {
      ['Classement', 'Planètes'].forEach(n => {
        const sh = sheet_(n, ['id', 'nom', 'record', 'titre', 'stats', 'maj']);
        const ids = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues().map(r => String(r[0])) : [];
        const i = ids.indexOf(id);
        if (i >= 0) sh.deleteRow(i + 2);
      });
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
