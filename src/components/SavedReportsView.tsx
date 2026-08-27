import React, { useState, useEffect } from 'react';
import { FileText, Trash2, Eye, Download, Copy, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { MarkdownRenderer } from './MarkdownRenderer';

interface SavedReport {
  id: string;
  title: string;
  timestamp: number;
  content: string;
}

export const SavedReportsView: React.FC = () => {
  const { lang } = useLanguage();
  const [reports, setReports] = useState<SavedReport[]>([]);
  const [selectedReport, setSelectedReport] = useState<SavedReport | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('omni_saved_reports');
      if (stored) {
        setReports(JSON.parse(stored));
      }
    } catch (e) {}
  }, []);

  const handleDelete = (id: string) => {
    const updated = reports.filter(r => r.id !== id);
    setReports(updated);
    localStorage.setItem('omni_saved_reports', JSON.stringify(updated));
    if (selectedReport?.id === id) {
      setSelectedReport(null);
    }
  };

  const handleCopy = (content: string) => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = (report: SavedReport) => {
    const blob = new Blob([report.content], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `report-${report.id}.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start h-[calc(100vh-8rem)]">
      
      {/* List of Reports */}
      <div className="lg:col-span-4 bg-[#FFFFFF] rounded-2xl border border-[#EAE6DF] shadow-xs h-full flex flex-col overflow-hidden">
        <div className="p-4 border-b border-[#EAE6DF] bg-[#FAF8F5]">
          <h2 className="font-serif font-bold text-[#1F1E1D] text-lg">
            {lang === 'en' ? 'Saved Reports' : 'Báo Cáo Đã Lưu'}
          </h2>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {reports.length === 0 ? (
            <div className="text-center text-[#8C8780] py-10 text-sm">
              {lang === 'en' ? 'No saved reports yet.' : 'Chưa có báo cáo nào được lưu.'}
            </div>
          ) : (
            reports.map(report => (
              <div 
                key={report.id} 
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  selectedReport?.id === report.id 
                    ? 'bg-[#FAF0E6] border-[#CC6B49] shadow-sm' 
                    : 'bg-[#FAF8F5] border-[#EAE6DF] hover:border-[#DCD6CC]'
                }`}
                onClick={() => setSelectedReport(report)}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-[#1F1E1D] line-clamp-1">{report.title}</h3>
                    <p className="text-[10px] text-[#8C8780]">
                      {new Date(report.timestamp).toLocaleString(lang === 'en' ? 'en-US' : 'vi-VN')}
                    </p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(report.id);
                    }}
                    className="p-1.5 rounded-lg text-[#8C8780] hover:bg-rose-50 hover:text-rose-600 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Report Viewer */}
      <div className="lg:col-span-8 bg-[#FFFFFF] rounded-2xl border border-[#EAE6DF] shadow-xs h-full flex flex-col overflow-hidden">
        {selectedReport ? (
          <>
            <div className="p-4 border-b border-[#EAE6DF] bg-[#FAF8F5] flex flex-wrap items-center justify-between gap-3 shrink-0">
              <h3 className="font-serif font-bold text-sm text-[#1F1E1D] line-clamp-1 flex-1">
                {selectedReport.title}
              </h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleCopy(selectedReport.content)}
                  className="py-1.5 px-3 rounded-xl bg-[#FFFFFF] hover:bg-[#FAF0E6] border border-[#EAE6DF] hover:border-[#CC6B49] text-xs font-semibold text-[#2D2B28] hover:text-[#CC6B49] flex items-center gap-1.5 transition-all cursor-pointer shadow-2xs"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span className="hidden sm:inline">{lang === 'en' ? 'Copy Markdown' : 'Sao chép MD'}</span>
                </button>
                <button
                  onClick={() => handleDownload(selectedReport)}
                  className="px-3 py-1.5 bg-[#FFFFFF] border border-[#EAE6DF] hover:bg-[#F3EFEA] hover:border-[#DCD6CC] text-[#6B665F] hover:text-[#1F1E1D] rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm text-xs font-semibold"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{lang === 'en' ? 'Download .md' : 'Tải về (.md)'}</span>
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-6 sm:p-8">
              <div className="prose prose-sm max-w-none text-[#2D2B28] leading-relaxed">
                <MarkdownRenderer>{selectedReport.content}</MarkdownRenderer>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-[#8C8780]">
            <FileText className="w-12 h-12 mb-4 text-[#EAE6DF]" />
            <p className="text-sm">
              {lang === 'en' ? 'Select a report to view details' : 'Chọn báo cáo để xem chi tiết'}
            </p>
          </div>
        )}
      </div>

    </div>
  );
};
