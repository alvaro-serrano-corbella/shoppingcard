import { AfterAll } from '@cucumber/cucumber';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

AfterAll(async function () {
  // Find the latest execution directory
  const screenshotsDir = path.join(__dirname, '../../reports/screenshots');

  if (!fs.existsSync(screenshotsDir)) {
    return;
  }

  const executions = fs.readdirSync(screenshotsDir)
    .filter(f => fs.statSync(path.join(screenshotsDir, f)).isDirectory())
    .sort()
    .reverse();

  if (executions.length === 0) {
    return;
  }

  const latestExecution = executions[0];
  const executionPath = path.join(screenshotsDir, latestExecution);

  // Collect all test reports
  const features = fs.readdirSync(executionPath)
    .filter(f => fs.statSync(path.join(executionPath, f)).isDirectory());

  const allReports = [];

  for (const feature of features) {
    const reportPath = path.join(executionPath, feature, 'test-report.json');
    if (fs.existsSync(reportPath)) {
      const report = JSON.parse(fs.readFileSync(reportPath, 'utf8'));
      allReports.push(report);
    }
  }

  // Generate HTML report
  const htmlReport = generateHTMLReport(latestExecution, allReports);
  const htmlPath = path.join(executionPath, 'execution-summary.html');
  fs.writeFileSync(htmlPath, htmlReport);

  console.log(`\n✅ Execution report generated: ${htmlPath}`);
});

function generateHTMLReport(executionId, reports) {
  const passedCount = reports.filter(r => r.status === 'passed').length;
  const failedCount = reports.filter(r => r.status === 'failed').length;
  const totalDuration = reports.reduce((sum, r) => sum + r.duration, 0);

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Test Execution Report - ${executionId}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 20px;
      min-height: 100vh;
    }
    .container {
      max-width: 1200px;
      margin: 0 auto;
      background: white;
      border-radius: 15px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      overflow: hidden;
    }
    .header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 30px;
      text-align: center;
    }
    .header h1 {
      font-size: 2.5em;
      margin-bottom: 10px;
    }
    .header .execution-id {
      opacity: 0.9;
      font-size: 0.9em;
    }
    .summary {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
      padding: 30px;
      background: #f8f9fa;
    }
    .summary-card {
      background: white;
      padding: 20px;
      border-radius: 10px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
      text-align: center;
    }
    .summary-card h3 {
      color: #6c757d;
      font-size: 0.9em;
      margin-bottom: 10px;
      text-transform: uppercase;
    }
    .summary-card .value {
      font-size: 2.5em;
      font-weight: bold;
    }
    .summary-card.passed .value { color: #28a745; }
    .summary-card.failed .value { color: #dc3545; }
    .summary-card.total .value { color: #667eea; }
    .summary-card.duration .value { font-size: 1.8em; color: #6c757d; }

    .results {
      padding: 30px;
    }
    .results h2 {
      margin-bottom: 20px;
      color: #333;
    }
    .test-item {
      background: white;
      border: 2px solid #e9ecef;
      border-radius: 10px;
      padding: 20px;
      margin-bottom: 15px;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .test-item:hover {
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    }
    .test-item.passed {
      border-left: 5px solid #28a745;
    }
    .test-item.failed {
      border-left: 5px solid #dc3545;
    }
    .test-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
    }
    .test-title {
      font-size: 1.2em;
      font-weight: bold;
      color: #333;
    }
    .test-status {
      padding: 5px 15px;
      border-radius: 20px;
      font-weight: bold;
      font-size: 0.85em;
      text-transform: uppercase;
    }
    .test-status.passed {
      background: #d4edda;
      color: #155724;
    }
    .test-status.failed {
      background: #f8d7da;
      color: #721c24;
    }
    .test-meta {
      color: #6c757d;
      font-size: 0.9em;
      margin-bottom: 10px;
    }
    .test-steps {
      background: #f8f9fa;
      padding: 15px;
      border-radius: 5px;
      margin-top: 10px;
    }
    .test-steps h4 {
      font-size: 0.9em;
      color: #6c757d;
      margin-bottom: 10px;
    }
    .test-steps ol {
      margin-left: 20px;
    }
    .test-steps li {
      margin-bottom: 5px;
      color: #495057;
    }
    .screenshots-link {
      display: inline-block;
      margin-top: 10px;
      padding: 8px 15px;
      background: #667eea;
      color: white;
      text-decoration: none;
      border-radius: 5px;
      font-size: 0.9em;
      transition: background 0.2s;
    }
    .screenshots-link:hover {
      background: #764ba2;
    }
    .footer {
      background: #f8f9fa;
      padding: 20px;
      text-align: center;
      color: #6c757d;
      font-size: 0.9em;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🎯 Test Execution Report</h1>
      <div class="execution-id">Execution: ${executionId}</div>
    </div>

    <div class="summary">
      <div class="summary-card total">
        <h3>Total Tests</h3>
        <div class="value">${reports.length}</div>
      </div>
      <div class="summary-card passed">
        <h3>Passed</h3>
        <div class="value">${passedCount}</div>
      </div>
      <div class="summary-card failed">
        <h3>Failed</h3>
        <div class="value">${failedCount}</div>
      </div>
      <div class="summary-card duration">
        <h3>Duration</h3>
        <div class="value">${(totalDuration / 1000).toFixed(2)}s</div>
      </div>
    </div>

    <div class="results">
      <h2>📋 Test Results</h2>
      ${reports.map(report => `
        <div class="test-item ${report.status}">
          <div class="test-header">
            <div class="test-title">${report.scenario}</div>
            <div class="test-status ${report.status}">${report.status}</div>
          </div>
          <div class="test-meta">
            📁 Feature: ${report.feature} | ⏱ Duration: ${(report.duration / 1000).toFixed(2)}s | 🕒 ${new Date(report.timestamp).toLocaleString('es-ES')}
          </div>
          <div class="test-steps">
            <h4>Test Steps:</h4>
            <ol>
              ${report.steps.map(step => `<li>${step}</li>`).join('')}
            </ol>
          </div>
          <a href="${report.feature}/" class="screenshots-link">📸 View Screenshots</a>
        </div>
      `).join('')}
    </div>

    <div class="footer">
      Generated on ${new Date().toLocaleString('es-ES')} | Desserts Shopping Cart - BDD Test Suite
    </div>
  </div>
</body>
</html>`;
}
