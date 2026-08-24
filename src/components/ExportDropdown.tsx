import React, { useState, useRef, useEffect } from 'react';
import { 
  Download, 
  FileText, 
  FileSpreadsheet, 
  FileCode, 
  Copy, 
  Check, 
  ChevronDown,
  FileCheck
} from 'lucide-react';
import { 
  exportToWord, 
  exportToPdf, 
  exportToExcel, 
  exportToMarkdown 
} from '../utils/exportUtils';
import { trackEvent } from '../lib/analytics';

interface ExportDropdownProps {
  content: string;
  title?: string;
  filenamePrefix?: string;
  className?: string;
}

export const ExportDropdown: React.FC<ExportDropdownProps> = ({
  content,
  title = 'Báo Cáo Omni Cowork Studio',
  filenamePrefix = 'omni-cowork',
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    trackEvent('copy_analysis_text', 'export', filenamePrefix);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExportWord = () => {
    exportToWord(content, { title, filenamePrefix });
    trackEvent('export_word_docx', 'export', filenamePrefix);
    setIsOpen(false);
  };

  const handleExportPdf = () => {
    exportToPdf(content, { title, filenamePrefix });
    trackEvent('export_pdf', 'export', filenamePrefix);
    setIsOpen(false);
  };

  const handleExportExcel = () => {
    exportToExcel(content, { title, filenamePrefix });
    trackEvent('export_excel_xlsx', 'export', filenamePrefix);
    setIsOpen(false);
  };

  const handleExportMarkdown = () => {
    exportToMarkdown(content, { title, filenamePrefix });
    trackEvent('export_markdown', 'export', filenamePrefix);
    setIsOpen(false);
  };

  return (
    <div className={`relative inline-block ${className}`} ref={dropdownRef}>
      <div className="flex items-center gap-1">
        {/* Quick Copy Button */}
        <button
          type="button"
          onClick={handleCopy}
          className="px-2.5 py-1.5 rounded-l-xl text-xs font-medium bg-[#FFFFFF] border border-[#EAE6DF] text-[#6B665F] hover:text-[#1F1E1D] hover:bg-[#F3EFEA] flex items-center gap-1.5 transition-colors cursor-pointer"
          title="Sao chép toàn bộ"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-emerald-700 font-semibold">Đã chép</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Sao chép</span>
            </>
          )}
        </button>

        {/* Dropdown Toggle for Formats */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="px-2.5 py-1.5 rounded-r-xl text-xs font-medium bg-[#CC6B49] text-white hover:bg-[#B85B3A] border border-[#CC6B49] flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
          title="Xuất file DOCX, PDF, EXCEL, MD"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Xuất file</span>
          <ChevronDown className={`w-3 h-3 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {/* Menu dropdown options */}
      {isOpen && (
        <div className="absolute right-0 mt-1.5 w-56 bg-[#FFFFFF] border border-[#E5DFD5] rounded-2xl shadow-lg z-50 py-1.5 animate-in fade-in zoom-in-95 duration-100">
          <div className="px-3 py-1 text-[10px] font-semibold text-[#8C8780] uppercase tracking-wider border-b border-[#F0ECE4] mb-1">
            Chọn định dạng xuất file
          </div>

          {/* Word Document */}
          <button
            type="button"
            onClick={handleExportWord}
            className="w-full text-left px-3.5 py-2 text-xs text-[#2D2B28] hover:bg-[#FAF8F5] hover:text-[#CC6B49] flex items-center gap-2.5 transition-colors cursor-pointer group"
          >
            <div className="p-1 rounded-md bg-blue-50 text-blue-700 group-hover:bg-blue-100">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <div className="font-medium">Microsoft Word (.doc/.docx)</div>
              <div className="text-[10px] text-[#8C8780]">Định dạng văn bản chuẩn Microsoft Office</div>
            </div>
          </button>

          {/* PDF Document */}
          <button
            type="button"
            onClick={handleExportPdf}
            className="w-full text-left px-3.5 py-2 text-xs text-[#2D2B28] hover:bg-[#FAF8F5] hover:text-[#CC6B49] flex items-center gap-2.5 transition-colors cursor-pointer group"
          >
            <div className="p-1 rounded-md bg-rose-50 text-rose-700 group-hover:bg-rose-100">
              <FileCheck className="w-4 h-4" />
            </div>
            <div>
              <div className="font-medium">Tài liệu PDF (.pdf)</div>
              <div className="text-[10px] text-[#8C8780]">Bản in ấn & lưu trữ phong cách trang trọng</div>
            </div>
          </button>

          {/* Excel Spreadsheet */}
          <button
            type="button"
            onClick={handleExportExcel}
            className="w-full text-left px-3.5 py-2 text-xs text-[#2D2B28] hover:bg-[#FAF8F5] hover:text-[#CC6B49] flex items-center gap-2.5 transition-colors cursor-pointer group"
          >
            <div className="p-1 rounded-md bg-emerald-50 text-emerald-700 group-hover:bg-emerald-100">
              <FileSpreadsheet className="w-4 h-4" />
            </div>
            <div>
              <div className="font-medium">Bảng tính Excel (.xlsx)</div>
              <div className="text-[10px] text-[#8C8780]">Trích xuất bảng dữ liệu & tóm tắt sang sheet</div>
            </div>
          </button>

          {/* Markdown */}
          <button
            type="button"
            onClick={handleExportMarkdown}
            className="w-full text-left px-3.5 py-2 text-xs text-[#2D2B28] hover:bg-[#FAF8F5] hover:text-[#CC6B49] flex items-center gap-2.5 transition-colors cursor-pointer group border-t border-[#F0ECE4] mt-1"
          >
            <div className="p-1 rounded-md bg-amber-50 text-amber-700 group-hover:bg-amber-100">
              <FileCode className="w-4 h-4" />
            </div>
            <div>
              <div className="font-medium">Markdown (.md)</div>
              <div className="text-[10px] text-[#8C8780]">Mã nguồn định dạng Markdown nguyên bản</div>
            </div>
          </button>
        </div>
      )}
    </div>
  );
};
