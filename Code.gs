/**
 * RK Financeiro: endpoint para receber diagnósticos do site e salvar no Sheets.
 * Crie uma planilha, abra Extensões > Apps Script, cole este arquivo e implante
 * como Aplicativo da Web com acesso para qualquer pessoa.
 */
function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents || '{}');
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName('Diagnósticos') || ss.insertSheet('Diagnósticos');
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Enviado em', 'Nome', 'E-mail', 'Telefone', 'Renda fixa', 'Renda variável', 'Renda eventual', 'Gastos fixos', 'Gastos variáveis', 'Aportes mensais', 'Investido acumulado', 'Respostas completas (JSON)']);
      sheet.setFrozenRows(1);
    }
    var s = data.summary || {};
    sheet.appendRow([
      new Date(), data.contact && data.contact.name || '', data.contact && data.contact.email || '',
      data.contact && data.contact.phone || '', Number(s.incomeFixed || 0), Number(s.incomeVar || 0),
      Number(s.incomeOnce || 0), Number(s.fixedTotal || 0), Number(s.variableTotal || 0),
      Number(s.investMonthly || 0), Number(s.investTotal || 0), JSON.stringify(data)
    ]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) })).setMimeType(ContentService.MimeType.JSON);
  }
}
