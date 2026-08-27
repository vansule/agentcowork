import React, { useEffect, useState } from 'react';
import { 
  FileText, 
  Share2, 
  Calendar, 
  Folder, 
  ArrowLeft, 
  Sparkles, 
  Copy, 
  Check, 
  ShieldCheck,
  Download
} from 'lucide-react';
import { MarkdownRenderer } from './MarkdownRenderer';
import { SharedReport } from '../types';

interface SharedReportViewerProps {
  reportId: string;
  onBackToApp: () => void;
}

export const SharedReportViewer: React.FC<SharedReportViewerProps> = ({
  reportId,
  onBackToApp,
}) => {
  const [report, setReport] = useState<SharedReport | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchReport = async () => {
      setIsLoading(true);
      try {
        const res = await fetch(`/api/reports/share/${reportId}`);
        const data = await res.json();
        if (data.success && data.report) {
          setReport(data.report);
        } else {
          setError(data.error || 'Báo cáo không tồn tại hoặc đã hết hạn.');
        }
      } catch (err) {
        setError('Không thể kết nối đến máy chủ để tải báo cáo.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchReport();
  }, [reportId]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-12 h-12 rounded-2xl bg-[#FAF0E6] text-[#CC6B49] flex items-center justify-center border border-[#E8C2A8] mb-4">
          <Sparkles className="w-6 h-6 animate-spin" />
        </div>
        <h3 className="font-serif font-bold text-lg text-[#1F1E1D]">
          Đang nạp báo cáo chia sẻ từ Omni Cowork Studio...
        </h3>
        <p className="text-xs text-[#7A7670] mt-1">
          Vui lòng đợi giây lát trong khi hệ thống đồng bộ hóa dữ liệu.
        </p>
      </div>
    );
  }

  if (error || !report) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex flex-col items-center justify-center p-6 text-center">
        <div className="max-w-md bg-[#FFFFFF] p-8 rounded-3xl border border-[#EAE6DF] shadow-sm space-y-4">
          <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-600 mx-auto flex items-center justify-center">
            <FileText className="w-6 h-6" />
          </div>
          <h3 className="font-serif font-bold text-lg text-[#1F1E1D]">
            Không tìm thấy báo cáo
          </h3>
          <p className="text-xs text-[#6B665F]">
            {error || 'Đường link này có thể đã bị xóa hoặc không hợp lệ.'}
          </p>
          <button
            onClick={onBackToApp}
            className="w-full py-2.5 px-4 bg-[#CC6B49] text-white text-xs font-semibold rounded-xl hover:bg-[#B85B3A] transition-colors cursor-pointer"
          >
            Quay Về Trang Chủ Omni Cowork Studio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1F1E1D] pb-16">
      {/* Top Header Navigation Bar */}
      <header className="sticky top-0 z-30 bg-[#FFFFFF]/90 backdrop-blur-md border-b border-[#EAE6DF]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button
              onClick={onBackToApp}
              className="p-2 rounded-xl text-[#6B665F] hover:text-[#1F1E1D] hover:bg-[#F3EFEA] transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Vào Ứng Dụng Omni Cowork</span>
            </button>
            <div className="h-4 w-px bg-[#E5DFD5]"></div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-serif font-bold text-[#CC6B49]">Omni Cowork</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#FAF0E6] text-[#8C5D4B] border border-[#E8C2A8] font-mono">
                Shared Report
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyLink}
              className="px-3 py-1.5 rounded-xl bg-[#FAF8F5] hover:bg-[#F3EFEA] border border-[#EAE6DF] text-xs text-[#2D2B28] font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Đã chép link</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#6B665F]" />
                  <span>Sao chép link</span>
                </>
              )}
            </button>

            <button
              onClick={() => {
                const blob = new Blob([report.content], { type: 'text/markdown;charset=utf-8;' });
                const url = URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = url;
                link.download = `gem-cowork-shared-report.md`;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                URL.revokeObjectURL(url);
              }}
              className="px-3 py-1.5 rounded-xl bg-[#FAF8F5] hover:bg-[#F3EFEA] border border-[#EAE6DF] text-xs text-[#2D2B28] font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#6B665F]" />
              <span className="hidden sm:inline">Tải về (.md)</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 space-y-6">
        
        {/* Report Overview Meta Box */}
        <div className="bg-[#FFFFFF] border border-[#EAE6DF] rounded-3xl p-6 sm:p-8 shadow-2xs space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#8C8780]">
            <span className="px-2.5 py-0.5 rounded-full bg-[#FAF0E6] text-[#8C5D4B] font-semibold border border-[#E8C2A8]">
              {report.analysisMode}
            </span>
            <span>•</span>
            <div className="flex items-center gap-1">
              <Folder className="w-3.5 h-3.5" />
              <span>{report.folderName} ({report.filesCount} tệp tin)</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>{new Date(report.createdAt).toLocaleDateString('vi-VN')}</span>
            </div>
          </div>

          <h1 className="font-serif font-bold text-2xl sm:text-3xl text-[#1F1E1D] leading-tight">
            {report.title}
          </h1>

          <div className="flex items-center gap-2 pt-1">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span className="text-xs text-[#6B665F]">
              Bản báo cáo chính thức được tổng hợp và thẩm định tự động bởi AI Gemini 3.7 Pro.
            </span>
          </div>
        </div>

        {/* Markdown Detailed Report Content */}
        <div className="bg-[#FFFFFF] border border-[#EAE6DF] rounded-3xl p-6 sm:p-10 shadow-2xs">
          <div className="prose prose-sm sm:prose-base max-w-none text-[#2D2B28] leading-relaxed">
            <MarkdownRenderer>{report.content}</MarkdownRenderer>
          </div>
        </div>

      </main>
    </div>
  );
};
