import React, { useState } from 'react';
import { 
  Share2, 
  Copy, 
  Check, 
  ExternalLink, 
  Globe, 
  QrCode, 
  ShieldCheck, 
  X, 
  Sparkles,
  Layers,
  FileSpreadsheet
} from 'lucide-react';
import { SharedReport } from '../types';

interface ShareReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  reportContent: string;
  reportTitle?: string;
  analysisMode?: string;
  filesCount?: number;
  folderName?: string;
  chartData?: any[];
}

export const ShareReportModal: React.FC<ShareReportModalProps> = ({
  isOpen,
  onClose,
  reportContent,
  reportTitle = 'Báo Cáo Phân Tích Omni Cowork Studio',
  analysisMode = 'Cowork Analysis',
  filesCount = 1,
  folderName = 'workspace',
  chartData,
}) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [shareUrl, setShareUrl] = useState<string | null>(null);
  const [reportId, setReportId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [customTitle, setCustomTitle] = useState(reportTitle);

  if (!isOpen) return null;

  const handleGenerateShareLink = async () => {
    setIsGenerating(true);
    try {
      const res = await fetch('/api/reports/share', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: customTitle,
          analysisMode,
          content: reportContent,
          filesCount,
          folderName,
          tags: ['Cowork', 'Gemini 3.7', 'Report'],
          chartData,
        }),
      });
      const data = await res.json();
      if (data.success && data.id) {
        setReportId(data.id);
        const origin = window.location.origin;
        const generatedLink = `${origin}?report=${data.id}`;
        setShareUrl(generatedLink);
      }
    } catch (err) {
      console.error('Failed to share report:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyLink = () => {
    if (!shareUrl) return;
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-[#FFFFFF] border border-[#EAE6DF] rounded-3xl max-w-lg w-full shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-5 border-b border-[#EAE6DF] bg-[#FAF8F5] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#FAF0E6] text-[#CC6B49] border border-[#E8C2A8]">
              <Share2 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-sm sm:text-base text-[#1F1E1D]">
                Chia Sẻ Báo Cáo Qua Link Cho Đồng Nghiệp
              </h3>
              <p className="text-[11px] text-[#7A7670]">
                Tạo link xem trực tiếp báo cáo kèm biểu đồ số liệu mà không cần tải file.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-[#8C8780] hover:text-[#1F1E1D] hover:bg-[#EFECE6] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#1F1E1D]">Tiêu đề báo cáo chia sẻ:</label>
            <input
              type="text"
              value={customTitle}
              onChange={(e) => setCustomTitle(e.target.value)}
              className="w-full text-xs bg-[#FAF8F5] border border-[#E5DFD5] rounded-xl px-3 py-2 text-[#1F1E1D] outline-none focus:border-[#CC6B49]"
            />
          </div>

          <div className="p-3.5 bg-[#FAF8F5] border border-[#EAE6DF] rounded-2xl space-y-2 text-xs text-[#6B665F]">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-[#8C8780]">Định dạng phân tích:</span>
              <span className="font-semibold text-[#1F1E1D]">{analysisMode}</span>
            </div>
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-[#8C8780]">Dữ liệu đính kèm:</span>
              <span className="font-semibold text-[#1F1E1D]">{filesCount} tệp • Thư mục: {folderName}</span>
            </div>
            <div className="flex items-center gap-1.5 text-[10.5px] text-emerald-700 pt-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Link được bảo mật, bất kỳ ai có link đều có thể xem nhanh bản báo cáo hoàn chỉnh.</span>
            </div>
          </div>

          {/* Generated Share Link Box */}
          {shareUrl ? (
            <div className="space-y-2 pt-2 animate-in fade-in duration-200">
              <label className="text-xs font-semibold text-[#1F1E1D] flex items-center justify-between">
                <span>Đường link xem nhanh báo cáo:</span>
                <span className="text-[10.5px] text-emerald-600 font-medium">✓ Đã sẵn sàng</span>
              </label>
              
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={shareUrl}
                  className="flex-1 text-xs bg-[#F4EFEB] border border-[#E8E2D8] rounded-xl px-3 py-2 text-[#1F1E1D] font-mono select-all outline-none"
                />
                <button
                  onClick={handleCopyLink}
                  className="px-4 py-2 bg-[#CC6B49] hover:bg-[#B85B3A] text-white text-xs font-semibold rounded-xl flex items-center gap-1.5 transition-all cursor-pointer shadow-xs shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Đã Copy!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Sao Chép</span>
                    </>
                  )}
                </button>
              </div>

              <div className="pt-2 flex justify-end">
                <a
                  href={shareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#CC6B49] hover:text-[#B85B3A] font-medium flex items-center gap-1 hover:underline"
                >
                  <span>Mở xem thử trong tab mới</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ) : (
            <div className="pt-2">
              <button
                onClick={handleGenerateShareLink}
                disabled={isGenerating}
                className="w-full py-2.5 px-4 bg-[#CC6B49] hover:bg-[#B85B3A] text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin"></span>
                    <span>Đang tạo link chia sẻ trực tuyến...</span>
                  </>
                ) : (
                  <>
                    <Globe className="w-3.5 h-3.5" />
                    <span>Tạo Đường Link Chia Sẻ Báo Cáo</span>
                  </>
                )}
              </button>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#EAE6DF] bg-[#FAF8F5] flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-[#EBE6DE] hover:bg-[#DCD6CC] text-[#2D2B28] text-xs font-medium transition-colors cursor-pointer"
          >
            Đóng
          </button>
        </div>

      </div>
    </div>
  );
};
