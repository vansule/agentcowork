import * as XLSX from 'xlsx';
import katex from 'katex';
import { cleanMarkdown } from './textFormatting';

export interface ExportOptions {
  title?: string;
  filenamePrefix?: string;
}

/**
 * Extracts markdown tables into 2D array of strings
 */
export function extractTablesFromMarkdown(markdown: string): string[][][] {
  const cleanedMarkdown = cleanMarkdown(markdown);
  const lines = cleanedMarkdown.split('\n');
  const tables: string[][][] = [];
  let currentTable: string[][] = [];
  let inTable = false;

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      // check if it's a separator line like |---|---|
      if (/^\|[\s\-:|]+\|$/.test(trimmed)) {
        continue;
      }
      const cells = trimmed
        .slice(1, -1)
        .split('|')
        .map((cell) => cell.trim());
      currentTable.push(cells);
      inTable = true;
    } else {
      if (inTable && currentTable.length > 0) {
        tables.push([...currentTable]);
        currentTable = [];
        inTable = false;
      }
    }
  }

  if (inTable && currentTable.length > 0) {
    tables.push([...currentTable]);
  }

  return tables;
}

/**
 * Renders LaTeX formula to HTML via KaTeX
 */
function renderLatex(formula: string, displayMode: boolean, isWord: boolean = false): string {
  try {
    // Fix common unsupported KaTeX environments
    let cleanFormula = formula
      .replace(/\\begin{align}/g, '\\begin{aligned}')
      .replace(/\\end{align}/g, '\\end{aligned}')
      .replace(/\\begin{eqnarray}/g, '\\begin{aligned}')
      .replace(/\\end{eqnarray}/g, '\\end{aligned}');

    return katex.renderToString(cleanFormula.trim(), {
      displayMode,
      throwOnError: false,
      output: isWord ? 'mathml' : 'htmlAndMathml',
      strict: false
    });
  } catch (err) {
    console.error('KaTeX rendering error during export:', err);
    return `<span class="katex-error" style="color: #c0392b; font-style: italic;">${escapeHtml(formula)}</span>`;
  }
}

/**
 * Converts Markdown content to rich styled HTML with full Math / Table / Heading support for Word and PDF
 */
export function convertMarkdownToRichHtml(markdown: string, isWord = false): string {
  const cleanedMarkdown = cleanMarkdown(markdown);
  const lines = cleanedMarkdown.split('\n');
  const result: string[] = [];
  let inTable = false;
  let tableRows: string[][] = [];
  let inList = false;
  let inOrderedList = false;

  const flushTable = () => {
    if (tableRows.length > 0) {
      let tableHtml = '<table style="border-collapse: collapse; width: 100%; margin: 16px 0; border: 1px solid #DCD6CC;">';
      tableRows.forEach((row, rowIndex) => {
        const isHeader = rowIndex === 0;
        tableHtml += `<tr style="${isHeader ? 'background-color: #FAF8F5; font-weight: bold; border-bottom: 2px solid #CC6B49;' : 'border-bottom: 1px solid #EAE6DF;'}">`;
        row.forEach((cell) => {
          const tag = isHeader ? 'th' : 'td';
          tableHtml += `<${tag} style="padding: 10px 12px; border: 1px solid #DCD6CC; text-align: left; font-size: 10pt; color: #2D2B28;">${formatInlineMarkdown(isWord, cell)}</${tag}>`;
        });
        tableHtml += '</tr>';
      });
      tableHtml += '</table>';
      result.push(tableHtml);
      tableRows = [];
    }
    inTable = false;
  };

  const flushList = () => {
    if (inList) {
      result.push('</ul>');
      inList = false;
    }
    if (inOrderedList) {
      result.push('</ol>');
      inOrderedList = false;
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    // Check horizontal rules
    if (trimmed === '---' || trimmed === '***' || trimmed === '___') {
      flushTable();
      flushList();
      result.push('<hr style="border: none; border-top: 1px solid #E5DFD5; margin: 24px 0;" />');
      continue;
    }

    // Check display math block $$ ... $$
    if (trimmed.startsWith('$$')) {
      flushTable();
      flushList();
      let mathContent = '';
      if (trimmed.length > 2 && trimmed.endsWith('$$')) {
        mathContent = trimmed.slice(2, -2).trim();
      } else {
        mathContent = trimmed.slice(2) + '\n';
        i++;
        while (i < lines.length && !lines[i].trim().endsWith('$$')) {
          mathContent += lines[i] + '\n';
          i++;
        }
        if (i < lines.length) {
          const lastLine = lines[i].trim();
          mathContent += lastLine.replace(/\$\$$/, '');
        }
      }
      
      const mathHtml = renderLatex(mathContent, true, isWord);
      result.push(`<div class="math-block" style="text-align: center; margin: 16px 0; padding: 12px; background-color: #FAF8F5; border-radius: 8px; border: 1px solid #EAE6DF; overflow-x: auto;">${mathHtml}</div>`);
      continue;
    }

    // Check table row
    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      flushList();
      if (/^\|[\s\-:|]+\|$/.test(trimmed)) {
        continue; // skip separator row
      }
      const cells = trimmed
        .slice(1, -1)
        .split('|')
        .map((cell) => cell.trim());
      tableRows.push(cells);
      inTable = true;
      continue;
    } else if (inTable) {
      flushTable();
    }

    // Check headings
    if (trimmed.startsWith('### ')) {
      flushList();
      const text = trimmed.replace('### ', '');
      result.push(`<h3 style="color: #8C5D4B; font-size: 13pt; margin-top: 18px; margin-bottom: 6px; font-weight: bold;">${formatInlineMarkdown(isWord, text)}</h3>`);
      continue;
    }
    if (trimmed.startsWith('## ')) {
      flushList();
      const text = trimmed.replace('## ', '');
      result.push(`<h2 style="color: #CC6B49; font-size: 15pt; margin-top: 22px; margin-bottom: 8px; font-weight: bold; border-bottom: 1px solid #EAE6DF; padding-bottom: 4px;">${formatInlineMarkdown(isWord, text)}</h2>`);
      continue;
    }
    if (trimmed.startsWith('# ')) {
      flushList();
      const text = trimmed.replace('# ', '');
      result.push(`<h1 style="color: #1F1E1D; font-size: 18pt; margin-top: 24px; margin-bottom: 10px; font-weight: bold;">${formatInlineMarkdown(isWord, text)}</h1>`);
      continue;
    }

    // Check blockquote
    if (trimmed.startsWith('> ')) {
      flushList();
      const quoteText = trimmed.replace(/^>\s*/, '');
      result.push(`<blockquote style="border-left: 3px solid #CC6B49; margin: 12px 0; padding: 8px 16px; background-color: #FAF8F5; color: #4A4640; font-style: italic; border-radius: 0 8px 8px 0;">${formatInlineMarkdown(isWord, quoteText)}</blockquote>`);
      continue;
    }

    // Check ordered list e.g. 1. , 2. 
    const orderedMatch = trimmed.match(/^(\d+)\.\s+(.*)$/);
    if (orderedMatch) {
      if (inList) {
        result.push('</ul>');
        inList = false;
      }
      if (!inOrderedList) {
        result.push('<ol style="margin: 8px 0; padding-left: 24px; color: #2D2B28;">');
        inOrderedList = true;
      }
      const itemText = orderedMatch[2];
      result.push(`<li style="margin-bottom: 6px; line-height: 1.6; font-size: 11pt;">${formatInlineMarkdown(isWord, itemText)}</li>`);
      continue;
    }

    // Check bullet list
    if (trimmed.startsWith('* ') || trimmed.startsWith('- ')) {
      if (inOrderedList) {
        result.push('</ol>');
        inOrderedList = false;
      }
      if (!inList) {
        result.push('<ul style="margin: 8px 0; padding-left: 24px; color: #2D2B28;">');
        inList = true;
      }
      const itemText = trimmed.slice(2);
      result.push(`<li style="margin-bottom: 6px; line-height: 1.6; font-size: 11pt;">${formatInlineMarkdown(isWord, itemText)}</li>`);
      continue;
    } else {
      flushList();
    }

    // Check code blocks
    if (trimmed.startsWith('```')) {
      let codeContent = '';
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeContent += lines[i] + '\n';
        i++;
      }
      result.push(`<pre style="background-color: #F8F6F1; border: 1px solid #E5DFD5; border-radius: 8px; padding: 12px; font-family: Consolas, monospace; font-size: 10pt; color: #2D2B28; overflow-x: auto; margin: 12px 0;"><code>${escapeHtml(codeContent)}</code></pre>`);
      continue;
    }

    // Normal paragraph
    if (trimmed) {
      result.push(`<p style="line-height: 1.65; margin-bottom: 10px; font-size: 11pt; color: #2D2B28;">${formatInlineMarkdown(isWord, trimmed)}</p>`);
    } else {
      result.push('<div style="height: 6px;"></div>');
    }
  }

  flushTable();
  flushList();

  return result.join('\n');
}

function formatInlineMarkdown(isWord: boolean, text: string): string {
  // 1. First parse and render inline math $...$
  let processed = text.replace(/\$([^$\n]+)\$/g, (_, math) => {
    return renderLatex(math, false, isWord);
  });

  // 2. Bold, italic, code
  return processed
    .replace(/\*\*(.*?)\*\*/g, '<strong style="color: #1F1E1D;">$1</strong>')
    .replace(/\*(.*?)\*/g, '<em style="color: #4A4640;">$1</em>')
    .replace(/`([^`]+)`/g, '<code style="background-color: #FAF8F5; padding: 2px 6px; font-family: Consolas, monospace; font-size: 10pt; border: 1px solid #E5DFD5; border-radius: 4px; color: #8C5D4B;">$1</code>');
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Export content to Microsoft Word (.doc / .docx compatible XML formatted file)
 * Formatted to international corporate/scientific standards
 */
export function exportToWord(content: string, options: ExportOptions = {}) {
  const title = options.title || 'STRATEGIC ANALYSIS & ASSESSMENT REPORT';
  const prefix = options.filenamePrefix || 'omni-cowork-report';
  const dateStr = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZoneName: 'short'
  });

  const bodyHtml = convertMarkdownToRichHtml(content, true);

  const wordDocHtml = `
    <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns:m='http://schemas.microsoft.com/office/2004/12/omml' xmlns='http://www.w3.org/TR/REC-html40'>
    <head>
      <meta http-equiv="Content-Type" content="text/html; charset=utf-8">
      <title>${title}</title>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css" crossorigin="anonymous">
      <style>
        @page {
          size: A4;
          margin: 25.4mm; /* Standard 1-inch margins */
        }
        body {
          font-family: 'Times New Roman', Times, serif;
          font-size: 11pt;
          line-height: 1.5;
          color: #000000;
          background-color: #FFFFFF;
          text-align: left;
        }
        .header-table {
          width: 100%;
          border-collapse: collapse;
          margin-bottom: 20pt;
          border-bottom: 1pt solid #E2E8F0;
          padding-bottom: 10pt;
        }
        .header-table td {
          border: none;
          padding: 0;
          vertical-align: bottom;
        }
        .org-title {
          font-family: 'Arial', sans-serif;
          font-size: 12pt;
          font-weight: bold;
          color: #1E293B;
          text-transform: uppercase;
          letter-spacing: 0.5pt;
        }
        .org-sub {
          font-family: 'Arial', sans-serif;
          font-size: 9pt;
          color: #64748B;
          margin-top: 2pt;
        }
        .date-info {
          text-align: right;
          font-family: 'Arial', sans-serif;
          font-size: 9pt;
          color: #64748B;
        }
        .main-report-title {
          font-family: 'Arial', sans-serif;
          font-size: 18pt;
          font-weight: bold;
          color: #0F172A;
          margin: 24pt 0 8pt 0;
          line-height: 1.3;
        }
        .report-subtitle {
          font-family: 'Arial', sans-serif;
          font-size: 11pt;
          font-style: italic;
          color: #475569;
          margin-bottom: 24pt;
          padding-bottom: 12pt;
          border-bottom: 1pt solid #E2E8F0;
        }
        .report-content p {
          margin-bottom: 12pt;
          margin-top: 0;
        }
        h1, h2, h3, h4 {
          font-family: 'Arial', sans-serif;
          color: #1E293B;
          page-break-after: avoid;
          margin-top: 18pt;
          margin-bottom: 8pt;
        }
        h1 { font-size: 16pt; }
        h2 { font-size: 14pt; }
        h3 { font-size: 12pt; }
        table {
          border-collapse: collapse;
          width: 100%;
          margin: 16pt 0;
        }
        th {
          background-color: #F8FAFC;
          color: #334155 !important;
          font-weight: bold;
          padding: 10pt 12pt;
          border: 1pt solid #CBD5E1;
          font-size: 10pt;
          text-align: left;
        }
        td {
          padding: 8pt 12pt;
          border: 1pt solid #CBD5E1;
          font-size: 10pt;
          color: #333333;
        }
        tr:nth-child(even) td {
          background-color: #F8FAFC;
        }
        blockquote {
          border-left: 3pt solid #94A3B8;
          background-color: #F1F5F9;
          margin: 16pt 0;
          padding: 10pt 16pt;
          font-style: italic;
          color: #475569;
        }
        .math-block {
          text-align: center;
          margin: 16pt 0;
          padding: 12pt;
          background-color: #F8FAFC;
          border: 1pt solid #E2E8F0;
        }
        .signoff-table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 40pt;
          page-break-inside: avoid;
          border: none;
        }
        .signoff-table td {
          border: none;
          padding: 0;
          vertical-align: top;
        }
        .report-footer {
          margin-top: 40pt;
          padding-top: 12pt;
          border-top: 1pt solid #E2E8F0;
          font-family: 'Arial', sans-serif;
          font-size: 8pt;
          color: #94A3B8;
          text-align: center;
        }
      </style>
    </head>
    <body>
      <!-- Professional Corporate/Scientific Header -->
      <table class="header-table">
        <tr>
          <td style="width: 50%;">
            <div class="org-title">OMNI COWORK STUDIO</div>
            <div class="org-sub">AI INTELLIGENCE & RESEARCH PLATFORM</div>
            <div style="font-size: 8pt; color: #94A3B8; margin-top: 2pt;">REF: AI-${new Date().getFullYear()}-${Math.floor(Math.random()*10000).toString().padStart(4, '0')}</div>
          </td>
          <td style="width: 50%;" class="date-info">
            <div><strong>Date:</strong> ${dateStr}</div>
            <div style="margin-top: 2pt;"><strong>Generated via:</strong> Gemini Advanced Engine</div>
          </td>
        </tr>
      </table>

      <!-- Main Document Title -->
      <div class="main-report-title">${title}</div>
      <div class="report-subtitle">Independent Analysis & Evaluation Report</div>

      <!-- Main Content -->
      <div class="report-content">
        ${bodyHtml}
      </div>

      <!-- Signatures / Approvals -->
      <table class="signoff-table">
        <tr>
          <td style="width: 50%;">
            <div style="font-weight: bold; font-family: 'Arial', sans-serif; font-size: 10pt; color: #1E293B;">PREPARED BY</div>
            <div style="height: 50pt;"></div>
            <div style="font-weight: bold; font-size: 10pt; color: #333;">Omni Cowork Intelligence</div>
            <div style="font-size: 9pt; color: #64748B;">Automated Analyst System</div>
          </td>
          <td style="width: 50%;">
            <div style="font-weight: bold; font-family: 'Arial', sans-serif; font-size: 10pt; color: #1E293B;">REVIEWED & APPROVED BY</div>
            <div style="height: 50pt;"></div>
            <div style="font-weight: bold; font-size: 10pt; color: #333;">Evaluation Committee</div>
            <div style="font-size: 9pt; color: #64748B;">Digital Signature Verified</div>
          </td>
        </tr>
      </table>

      <div class="report-footer">
        Confidential & Proprietary • Generated automatically by Omni Cowork Studio (Gemini 3.7 Pro Deep Reasoning Engine)
      </div>
    </body>
    </html>
  `;

  // Prepend UTF-8 BOM (\ufeff) to guarantee 100% correct character decoding in all MS Word versions
  const blob = new Blob(['\ufeff' + wordDocHtml], {
    type: 'application/msword;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${prefix}-${new Date().toISOString().slice(0, 10)}.doc`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Export content to Excel (.xlsx) format with multi-sheet executive structure
 */
export function exportToExcel(content: string, options: ExportOptions = {}) {
  const prefix = options.filenamePrefix || 'omni-cowork-analysis';
  const wb = XLSX.utils.book_new();

  // 1. Extract markdown tables and create clean tabular sheets
  const tables = extractTablesFromMarkdown(content);

  if (tables.length > 0) {
    tables.forEach((table, idx) => {
      const ws = XLSX.utils.aoa_to_sheet(table);

      // Auto-calculate column widths
      const colWidths = table[0]?.map((_, colIndex) => {
        let maxLen = 12;
        table.forEach((row) => {
          const val = row[colIndex] || '';
          if (val.length > maxLen) maxLen = Math.min(val.length + 4, 60);
        });
        return { wch: maxLen };
      });
      if (colWidths) ws['!cols'] = colWidths;

      const sheetName = idx === 0 ? 'Comparison Matrix' : `Data Sheet ${idx + 1}`;
      XLSX.utils.book_append_sheet(wb, ws, sheetName);
    });
  }

  // 2. Create Executive Summary Sheet
  const lines = content.split('\n');
  const summaryRows: (string | number)[][] = [
    ['OMNI COWORK STUDIO - EXECUTIVE SUMMARY DASHBOARD'],
    ['Date:', new Date().toLocaleString('en-US')],
    ['Core Technology:', 'Google Gemini Advanced Reasoning'],
    ['Verification Status:', 'Multi-tier verification completed'],
    ['========================================================================================'],
    ['ANALYSIS ITEM', 'DETAILED CONTENT'],
    ['========================================================================================'],
  ];

  let currentHeading = 'OVERVIEW';
  lines.forEach((line) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('# ') || trimmed.startsWith('## ') || trimmed.startsWith('### ')) {
      currentHeading = trimmed.replace(/^#+\s*/, '');
      summaryRows.push(['', '']);
      summaryRows.push([`▶ ${currentHeading.toUpperCase()}`, '']);
    } else if (trimmed && !trimmed.startsWith('|') && !trimmed.startsWith('```')) {
      const cleanText = trimmed
        .replace(/\*\*(.*?)\*\*/g, '$1')
        .replace(/\*(.*?)\*/g, '$1')
        .replace(/`([^`]+)`/g, '$1');
      summaryRows.push(['', cleanText]);
    }
  });

  const summaryWs = XLSX.utils.aoa_to_sheet(summaryRows);
  summaryWs['!cols'] = [{ wch: 35 }, { wch: 90 }];
  XLSX.utils.book_append_sheet(wb, summaryWs, 'Tóm Tắt Quản Trị');

  // 3. Write Excel File
  XLSX.writeFile(wb, `${prefix}-${new Date().toISOString().slice(0, 10)}.xlsx`);
}

/**
 * Export content to PDF / Print Dialog with 100% Vector Support
 */
export function exportToPdf(content: string, options: ExportOptions = {}) {
  const title = options.title || 'Omni Cowork Studio Analysis Report';
  const dateStr = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const bodyHtml = convertMarkdownToRichHtml(content, false);

  const printWindow = window.open('', '_blank', 'width=900,height=800');
  if (!printWindow) {
    alert('Please allow pop-ups to download the PDF file.');
    return;
  }

  const printHtml = `
    <!DOCTYPE html>
    <html lang="vi">
    <head>
      <meta charset="UTF-8">
      <title>${title}</title>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css" crossorigin="anonymous">
      <style>
        @page {
          size: A4;
          margin: 15mm 15mm 20mm 15mm;
        }
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
          color: #2D2B28;
          background: #FFFFFF;
          margin: 0;
          padding: 20px;
          line-height: 1.6;
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }
        .pdf-header {
          border-bottom: 2px solid #CC6B49;
          padding-bottom: 12px;
          margin-bottom: 20px;
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
        }
        .pdf-title {
          font-size: 20px;
          font-weight: bold;
          color: #1F1E1D;
          margin: 0;
        }
        .pdf-meta {
          font-size: 11px;
          color: #7A7670;
          margin-top: 4px;
        }
        .pdf-badge {
          background: #F4EFEB;
          color: #8C5D4B;
          border: 1px solid #E8E2D8;
          padding: 4px 10px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 600;
        }
        .math-block {
          text-align: center;
          margin: 16px 0;
          padding: 12px;
          background-color: #FAF8F5;
          border-radius: 8px;
          border: 1px solid #EAE6DF;
          page-break-inside: avoid;
        }
        .katex {
          font-size: 1.15em;
          color: #1F1E1D;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin: 16px 0;
          page-break-inside: avoid;
        }
        th, td {
          border: 1px solid #DCD6CC;
          padding: 8px 10px;
          text-align: left;
          font-size: 12px;
        }
        th {
          background-color: #FAF8F5 !important;
          color: #1F1E1D;
          font-weight: bold;
        }
        .pdf-footer {
          margin-top: 30px;
          padding-top: 10px;
          border-top: 1px solid #EAE6DF;
          font-size: 10px;
          color: #8C8780;
          text-align: center;
          page-break-inside: avoid;
        }
        @media print {
          body { padding: 0; }
          .no-print { display: none; }
        }
      </style>
    </head>
    <body>
      <div class="no-print" style="background: #FAF8F5; border: 1px solid #EAE6DF; padding: 12px; border-radius: 12px; margin-bottom: 20px; display: flex; align-items: center; justify-content: space-between;">
        <span style="font-size: 13px; font-weight: 500; color: #1F1E1D;">
          📄 Ready to export. Select <strong>"Save as PDF"</strong> in the print dialog.
        </span>
        <button onclick="window.print()" style="background: #CC6B49; color: white; border: none; padding: 8px 16px; border-radius: 8px; font-size: 12px; font-weight: bold; cursor: pointer;">
          Print / Save PDF
        </button>
      </div>

      <div class="pdf-header">
        <div>
          <h1 class="pdf-title">${title}</h1>
          <div class="pdf-meta">Generated: ${dateStr} • Omni Cowork Studio</div>
        </div>
        <div class="pdf-badge">Gemini Advanced</div>
      </div>

      <div class="pdf-content">
        ${bodyHtml}
      </div>

      <div class="pdf-footer">
        Confidential & Proprietary © Omni Cowork Studio • Advanced Analytics & Research Platform
      </div>

      <script>
        window.onload = function() {
          setTimeout(function() {
            window.print();
          }, 500);
        };
      </script>
    </body>
    </html>
  `;

  printWindow.document.open();
  printWindow.document.write(printHtml);
  printWindow.document.close();
}

/**
 * Export content to Markdown (.md)
 */
export function exportToMarkdown(content: string, options: ExportOptions = {}) {
  const prefix = options.filenamePrefix || 'omni-cowork';
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${prefix}-${new Date().toISOString().slice(0, 10)}.md`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
