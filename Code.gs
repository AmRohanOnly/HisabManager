/**
 * Account Hisab Manager — Google Sheet Sync Backend
 * ---------------------------------------------------
 * YE SARA CODE Google Sheet ke Apps Script mein paste karna hai.
 *
 * Steps (sirf ek baar):
 * 1) Google Drive mein ek nayi Google Sheet banao.
 * 2) Upar menu: Extensions -> Apps Script
 * 3) Purana code delete karke ye poora code paste karo aur Save karo.
 * 4) Upar function dropdown mein "setup" chuno aur Run dabao. Permission maange to Allow karo.
 *    (Sheet mein Persons, Accounts, Payments, Meta tabs ban jayenge.)
 * 5) Deploy -> New deployment -> Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 *    Deploy dabao aur Web app URL (.../exec wala) copy karo.
 * 6) Account Hisab Manager software mein Dashboard -> Google Sheet Sync box mein
 *    wo URL paste karke "Connect Karo" dabao.
 *
 * WARNING: Web app URL kisi ke saath share mat karna — ye aapke data ki chaabi hai.
 */

var SHEET_DEFS = {
  Persons: ["id", "name", "mobile", "type", "note", "createdAt"],
  Accounts: ["id", "personId", "name", "platform", "username", "direction", "billing",
             "cycleAmount", "cycles", "totalAmount", "startDate", "endDate", "note", "createdAt"],
  Payments: ["id", "personId", "accountId", "amount", "date", "type", "mode", "note"]
};

function jsonOutput(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function ensureSheets() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(SHEET_DEFS).forEach(function (name) {
    var sheet = ss.getSheetByName(name);
    if (!sheet) sheet = ss.insertSheet(name);
    var headers = SHEET_DEFS[name];
    var firstCell = sheet.getRange(1, 1).getValue();
    if (!firstCell) {
      var hr = sheet.getRange(1, 1, 1, headers.length);
      hr.setNumberFormat("@");
      hr.setValues([headers]);
      sheet.setFrozenRows(1);
    }
  });
  var meta = ss.getSheetByName("Meta");
  if (!meta) meta = ss.insertSheet("Meta");
  if (!meta.getRange(1, 1).getValue()) {
    meta.getRange(1, 1).setValue("updatedAt");
  }
  return ss;
}

function setup() {
  ensureSheets();
  return "Sheets ready hain: Persons, Accounts, Payments, Meta";
}

function onOpen(e) {
  ensureSheets();
  SpreadsheetApp.getUi()
    .createMenu("Account Hisab")
    .addItem("Sheets Setup Karo", "setup")
    .addToUi();
}

function fmtVal(v) {
  if (v === null || v === undefined) return "";
  if (v instanceof Date) {
    return Utilities.formatDate(v, Session.getScriptTimeZone(), "yyyy-MM-dd");
  }
  return v;
}

function readSheet(name) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(name);
  if (!sheet) return [];
  var values = sheet.getDataRange().getValues();
  if (!values || values.length < 2) return [];
  var headers = values[0].map(function (h) { return String(h); });
  var out = [];
  for (var i = 1; i < values.length; i++) {
    var row = values[i];
    var hasData = row.some(function (c) { return c !== "" && c !== null && c !== undefined; });
    if (!hasData) continue;
    var obj = {};
    headers.forEach(function (h, idx) { obj[h] = fmtVal(row[idx]); });
    out.push(obj);
  }
  return out;
}

function writeSheet(name, records) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(name);
  var headers = SHEET_DEFS[name];
  if (!sheet.getRange(1, 1).getValue()) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  }
  var lastRow = sheet.getLastRow();
  if (lastRow > 1) {
    sheet.deleteRows(2, lastRow - 1);
  }
  records = records || [];
  if (!records.length) return;
  var rows = records.map(function (rec) {
    return headers.map(function (h) {
      var v = rec[h];
      return (v === null || v === undefined) ? "" : v;
    });
  });
  var range = sheet.getRange(2, 1, rows.length, headers.length);
  range.setNumberFormat("@"); // sab kuch text rahe — date/mobile kharab nahi hoga
  range.setValues(rows);
}

function readUpdatedAt() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var meta = ss.getSheetByName("Meta");
  if (!meta) return "";
  var v = meta.getRange(1, 2).getValue();
  return v ? String(v) : "";
}

function writeUpdatedAt(iso) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var meta = ss.getSheetByName("Meta");
  var cell = meta.getRange(1, 2);
  cell.setNumberFormat("@");
  cell.setValue(iso);
}

function readAuth() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var meta = ss.getSheetByName("Meta");
  if (!meta) return null;
  var username = meta.getRange(2, 2).getValue();
  var salt = meta.getRange(3, 2).getValue();
  var hash = meta.getRange(4, 2).getValue();
  var algo = meta.getRange(5, 2).getValue();
  if (!hash) return null;
  return {
    username: String(username || "admin"),
    salt: String(salt || ""),
    hash: String(hash),
    algo: String(algo || "sha256")
  };
}

function writeAuth(auth) {
  if (!auth || !auth.hash) return;
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var meta = ss.getSheetByName("Meta");
  var range = meta.getRange(2, 1, 4, 2);
  range.setNumberFormat("@");
  range.setValues([
    ["loginUsername", auth.username || "admin"],
    ["loginSalt", auth.salt || ""],
    ["loginHash", auth.hash],
    ["loginAlgo", auth.algo || "sha256"]
  ]);
}

function doGet(e) {
  try {
    ensureSheets();
    return jsonOutput({
      ok: true,
      updatedAt: readUpdatedAt(),
      auth: readAuth(),
      persons: readSheet("Persons"),
      accounts: readSheet("Accounts"),
      payments: readSheet("Payments")
    });
  } catch (err) {
    return jsonOutput({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  try {
    var payload = JSON.parse(e.postData.contents);
    if (payload.action !== "save") {
      return jsonOutput({ ok: false, error: "unknown action" });
    }
    ensureSheets();
    writeSheet("Persons", payload.persons || []);
    writeSheet("Accounts", payload.accounts || []);
    writeSheet("Payments", payload.payments || []);
    var updatedAt = payload.updatedAt || new Date().toISOString();
    writeUpdatedAt(updatedAt);
    writeAuth(payload.auth);
    return jsonOutput({ ok: true, updatedAt: updatedAt });
  } catch (err) {
    return jsonOutput({ ok: false, error: String(err) });
  }
}
