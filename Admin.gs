// Este arquivo pertence a um SEGUNDO projeto Apps Script, separado do endpoint público.
// Configure RK_SPREADSHEET_ID e RK_ADMIN_PASSWORD nas propriedades do script.
const SESSION_SECONDS = 1800;

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Admin').setTitle('RK Invest Plus | Painel administrativo');
}

function login(password) {
  const expected = PropertiesService.getScriptProperties().getProperty('RK_ADMIN_PASSWORD');
  if (!expected) throw new Error('A senha administrativa ainda não foi configurada nas propriedades do Apps Script.');
  if (String(password || '') !== expected) {
    const cache = CacheService.getScriptCache();
    const attempts = Number(cache.get('rk_admin_failed_attempts') || 0) + 1;
    cache.put('rk_admin_failed_attempts', String(attempts), 300);
    if (attempts >= 8) throw new Error('Muitas tentativas. Aguarde cinco minutos e tente novamente.');
    throw new Error('Senha incorreta. Confira e tente novamente.');
  }
  CacheService.getScriptCache().remove('rk_admin_failed_attempts');
  const token = Utilities.getUuid() + Utilities.getUuid();
  CacheService.getScriptCache().put('rk_admin_session_' + token, 'ok', SESSION_SECONDS);
  return { token: token, expiresIn: SESSION_SECONDS };
}

function logout(token) {
  if (token) CacheService.getScriptCache().remove('rk_admin_session_' + token);
  return true;
}

function getAdminData(token) {
  assertSession_(token);
  const spreadsheetId = PropertiesService.getScriptProperties().getProperty('RK_SPREADSHEET_ID');
  if (!spreadsheetId) throw new Error('Configure a propriedade RK_SPREADSHEET_ID no Apps Script.');
  const ss = SpreadsheetApp.openById(spreadsheetId);
  const summary = ss.getSheetByName('Resumo');
  const full = ss.getSheetByName('Diagnósticos');
  if (!summary || !full || summary.getLastRow() < 2) return { clients: [], totals: {} };

  const summaryRows = summary.getDataRange().getValues().slice(1);
  const rawRows = full.getDataRange().getValues().slice(1);
  const dataById = {};
  rawRows.forEach(row => { try { dataById[String(row[0])] = JSON.parse(row[4] || '{}'); } catch (_) {} });
  const clients = summaryRows.map(row => ({
    id: String(row[0]), submitted: row[1] instanceof Date ? row[1].toISOString() : String(row[1]),
    name: String(row[2] || ''), email: String(row[3] || ''), phone: String(row[4] || ''), profile: String(row[5] || ''),
    incomeFixed: Number(row[6]) || 0, incomeVariable: Number(row[7]) || 0, incomeOnce: Number(row[8]) || 0,
    fixed: Number(row[9]) || 0, variable: Number(row[10]) || 0, investMonthly: Number(row[11]) || 0,
    invested: Number(row[12]) || 0, balance: Number(row[13]) || 0, data: dataById[String(row[0])] || {}
  }));
  const totals = clients.reduce((a, c) => {
    a.count++; a.incomeFixed += c.incomeFixed; a.incomeVariable += c.incomeVariable;
    a.fixed += c.fixed; a.variable += c.variable; a.investMonthly += c.investMonthly;
    a.profiles[c.profile] = (a.profiles[c.profile] || 0) + 1; return a;
  }, { count: 0, incomeFixed: 0, incomeVariable: 0, fixed: 0, variable: 0, investMonthly: 0, profiles: {} });
  return { clients: clients.reverse(), totals: totals };
}

function assertSession_(token) {
  if (!token || CacheService.getScriptCache().get('rk_admin_session_' + token) !== 'ok') {
    throw new Error('Sessão encerrada. Entre novamente com sua senha administrativa.');
  }
}
