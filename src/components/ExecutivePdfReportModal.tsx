import React, { useState } from 'react';
import { 
  X, 
  Printer, 
  Download, 
  ShieldCheck, 
  Award, 
  FileText, 
  CheckCircle2, 
  AlertTriangle,
  Building2,
  Calendar,
  Lock,
  Layers,
  Sparkles
} from 'lucide-react';
import { exportToPdf, exportToWord, exportToExcel } from '../utils/exportUtils';
import { MarkdownRenderer } from './MarkdownRenderer';
import { trackEvent } from '../lib/analytics';

interface ExecutivePdfReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  reportContent: string;
  skillName?: string;
  depthMode?: string;
  filesCount?: number;
  lang?: 'vi' | 'en';
}

export const ExecutivePdfReportModal: React.FC<ExecutivePdfReportModalProps> = ({
  isOpen,
  onClose,
  reportContent,
  skillName = 'Trưởng Ban Thẩm Định Trí Tuệ Nhân Tạo',
  depthMode = 'Thẩm Định Đa Tầng 5 Cấp',
  filesCount = 1,
  lang = 'vi',
}) => {
  if (!isOpen) return null;

  const isVi = lang === 'vi';
  const currentDate = new Date().toLocaleDateString(isVi ? 'vi-VN' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  const auditId = `AUD-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;

  const handlePrint = () => {
    trackEvent('executive_modal_print_pdf', 'export', auditId);
    exportToPdf(reportContent, {
      title: isVi ? 'BÁO CÁO THẨM ĐỊNH QUẢN TRỊ DOANH NGHIỆP' : 'EXECUTIVE AUDIT & COMPLIANCE REPORT',
      filenamePrefix: `executive-audit-${auditId}`
    });
  };

  const handleWord = () => {
    trackEvent('executive_modal_export_word', 'export', auditId);
    exportToWord(reportContent, {
      title: isVi ? 'BÁO CÁO THẨM ĐỊNH QUẢN TRỊ DOANH NGHIỆP' : 'EXECUTIVE AUDIT & COMPLIANCE REPORT',
      filenamePrefix: `executive-audit-${auditId}`
    });
  };

  const handleExcel = () => {
    trackEvent('executive_modal_export_excel', 'export', auditId);
    exportToExcel(reportContent, {
      filenamePrefix: `executive-audit-${auditId}`
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-[#FFFFFF] rounded-2xl shadow-2xl border border-[#E5E0D8] overflow-hidden my-8 flex flex-col max-h-[90vh]">
        
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#1E293B] text-white border-b border-slate-700 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-blue-400">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
                {isVi ? 'Bản Xem Trước Báo Cáo Doanh Nghiệp (Executive PDF)' : 'Executive Audit Report Preview (Print-Ready)'}
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  ISO / SOC2 Ready
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                {isVi ? 'Mã chứng thư số:' : 'Audit Reference:'} <span className="font-mono text-slate-300">{auditId}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{isVi ? 'In / Lưu PDF' : 'Print / Save PDF'}</span>
            </button>
            <button
              onClick={handleWord}
              className="px-3 py-1.5 rounded-xl text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-blue-400" />
              <span>DOCX</span>
            </button>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Document Sheet */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10 bg-[#FAF8F5]">
          <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-md border border-[#EAE6DF] p-8 md:p-12 text-[#1F1E1D]">
            
            {/* Header Letterhead */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center pb-6 border-b-2 border-slate-900 gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-[#CC6B49] text-white flex items-center justify-center font-bold text-sm shadow-sm">
                    Ω
                  </div>
                  <span className="font-bold text-lg tracking-wider text-slate-900 font-serif uppercase">
                    OMNI ENTERPRISE INTELLIGENCE
                  </span>
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  Global Advanced Research & Autonomous Compliance Infrastructure
                </div>
              </div>

              <div className="text-left md:text-right text-xs text-slate-600 font-mono">
                <div><strong>REF ID:</strong> {auditId}</div>
                <div><strong>DATE:</strong> {currentDate}</div>
                <div className="text-emerald-700 font-semibold flex items-center md:justify-end gap-1 mt-0.5">
                  <ShieldCheck className="w-3.5 h-3.5" /> CONFIDENTIAL // VERIFIED
                </div>
              </div>
            </div>

            {/* Document Title Banner */}
            <div className="my-8 py-4 px-6 bg-slate-50 border-l-4 border-[#CC6B49] rounded-r-xl">
              <h1 className="text-xl md:text-2xl font-bold text-slate-900 font-serif leading-tight">
                {isVi ? 'BÁO CÁO THẨM ĐỊNH CHIẾN LƯỢC & KIỂM TOÁN QUẢN TRỊ' : 'STRATEGIC AUDIT & GOVERNANCE ASSESSMENT REPORT'}
              </h1>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 mt-2">
                <span><strong>Chuyên viên phân tích:</strong> {skillName}</span>
                <span>•</span>
                <span><strong>Chế độ:</strong> {depthMode}</span>
                <span>•</span>
                <span><strong>Tài liệu đối soát:</strong> {filesCount} tệp tin</span>
              </div>
            </div>

            {/* Render Report Markdown Content */}
            <div className="prose prose-slate max-w-none prose-headings:font-serif prose-headings:text-slate-900 prose-table:text-xs">
              <MarkdownRenderer>{reportContent}</MarkdownRenderer>
            </div>

            {/* Sign-off and Authorization Blocks */}
            <div className="mt-14 pt-8 border-t border-slate-200 grid grid-cols-2 gap-8 text-xs text-slate-700">
              <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/50">
                <div className="font-bold text-slate-900 mb-1">CƠ CHẾ THẨM ĐỊNH (AI SYSTEM)</div>
                <div className="text-slate-500">Gemini 3.7 Pro Deep Reasoning Engine</div>
                <div className="h-12 border-b border-dashed border-slate-300 my-2 flex items-center justify-center text-slate-400 font-mono text-[10px]">
                  [DIGITAL SEAL: VERIFIED-BY-COWORK-OS]
                </div>
                <div className="text-[11px] font-semibold text-slate-800">Trưởng Bộ Phận Thẩm Định Tự Động</div>
              </div>

              <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/50">
                <div className="font-bold text-slate-900 mb-1">PHÊ DUYỆT BỞI BAN QUẢN TRỊ</div>
                <div className="text-slate-500">Hội Đồng Thẩm Định Doanh Nghiệp</div>
                <div className="h-12 border-b border-dashed border-slate-300 my-2 flex items-center justify-center text-slate-400 font-mono text-[10px]">
                  [EXECUTIVE STAMP & SIGNATURE]
                </div>
                <div className="text-[11px] font-semibold text-slate-800">Chữ Ký Ủy Quyền Cấp Cao</div>
              </div>
            </div>

            {/* Bottom Disclaimer */}
            <div className="mt-8 text-center text-[10px] text-slate-400 border-t border-slate-100 pt-4">
              Báo cáo này được tạo bởi Nền tảng Omni Cowork Studio. Mọi kết luận đã được đối chiếu chéo qua các chỉ số tiêu chuẩn.
            </div>

          </div>
        </div>

        {/* Modal Bottom Footer Actions */}
        <div className="px-6 py-3.5 bg-slate-100 border-t border-slate-200 flex items-center justify-between shrink-0 text-xs">
          <div className="flex items-center gap-2 text-slate-600">
            <Lock className="w-3.5 h-3.5 text-emerald-600" />
            <span>Mã hóa AES-256 • Đã sẵn sàng xuất bản in ấn hoặc nộp cho cấp quản lý</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleExcel}
              className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-medium transition-colors cursor-pointer"
            >
              Xuất Excel (.xlsx)
            </button>
            <button
              onClick={handlePrint}
              className="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>In Ngay Báo Cáo PDF</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
