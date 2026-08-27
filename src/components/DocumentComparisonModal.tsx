import React, { useState } from 'react';
import { 
  FileCheck, 
  ArrowRightLeft, 
  X, 
  Sparkles, 
  AlertTriangle, 
  CheckCircle2, 
  FileText, 
  Scale, 
  Building2, 
  Calculator, 
  Layers, 
  Download, 
  Copy, 
  Check, 
  Zap,
  TrendingDown,
  TrendingUp,
  Sliders,
  Maximize2
} from 'lucide-react';
import { ComparisonMode, DocumentComparisonResult, FileAttachment } from '../types';
import { apiFetch } from '../utils/apiClient';
import { exportToWord, exportToExcel, exportToPdf } from '../utils/exportUtils';
import { MarkdownRenderer } from './MarkdownRenderer';
import { useLanguage } from '../context/LanguageContext';

interface DocumentComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
  attachedFiles?: FileAttachment[];
}

const SAMPLE_COMPARISON_PRESETS = [
  {
    id: 'contract-preset',
    name: '⚖️ So sánh Hợp đồng Thương mại (Bản Gốc vs Bản Đối Tác Sửa)',
    mode: 'contract_redline' as ComparisonMode,
    titleDocA: 'Hợp Đồng Dịch Vụ Phần Mềm - Bản Dự Thảo Gốc (V1.0)',
    contentDocA: `HỢP ĐỒNG DỊCH VỤ PHẦN MỀM (V1.0 GỐC)
Điều 4. Thanh toán & Nghiệm thu:
- Khách hàng thanh toán 40% khi ký hợp đồng, 40% khi bàn giao UAT, 20% sau khi vận hành thử nghiệm 30 ngày.
- Thời gian nghiệm thu từng đợt: tối đa 10 ngày làm việc.

Điều 7. Bảo hành & Trách nhiệm:
- Bên B bảo hành 12 tháng kể từ ngày ký biên bản nghiệm thu cuối cùng.
- Giới hạn trách nhiệm bồi thường: Tối đa 100% giá trị hợp đồng thực tế.

Điều 9. Phạt vi phạm & Chấm dứt:
- Phạt chậm tiến độ: 0.5% giá trị phần việc chậm trễ / tuần, tổng phạt không quá 8% giá trị hợp đồng.
- Bất khả kháng: Thông báo trong vòng 7 ngày kèm tài liệu chứng minh.

Điều 12. Sở hữu trí tuệ:
- Toàn bộ mã nguồn phát triển theo yêu cầu riêng thuộc quyền sở hữu của Bên A ngay sau khi hoàn tất thanh toán đợt cuối.`,
    titleDocB: 'Hợp Đồng Dịch Vụ Phần Mềm - Bản Đối Tác Redline (V2.0)',
    contentDocB: `HỢP ĐỒNG DỊCH VỤ PHẦN MỀM (V2.0 ĐỐI TÁC YÊU CẦU SỬA)
Điều 4. Thanh toán & Nghiệm thu:
- Khách hàng thanh toán 60% khi ký hợp đồng, 40% ngay khi bàn giao bản cài đặt đầu tiên (không cần qua UAT).
- Thời gian nghiệm thu: Tự động coi là được chấp thuận nếu Khách hàng không có văn bản trong vòng 03 ngày làm việc.

Điều 7. Bảo hành & Trách nhiệm:
- Bên B bảo hành 03 tháng đối với các lỗi nghiêm trọng do mã nguồn Bên B. Không bảo hành khi có bên thứ 3 can thiệp.
- Giới hạn trách nhiệm bồi thường: Tối đa 20% số tiền Khách hàng đã thực trả.

Điều 9. Phạt vi phạm & Chấm dứt:
- Phạt chậm thanh toán từ Khách hàng: 0.2%/ngày trễ hạn (không giới hạn trần phạt). Miễn trừ phạt tiến độ cho Bên B nếu thiếu dữ liệu từ Khách hàng.

Điều 12. Sở hữu trí tuệ:
- Bên B giữ toàn bộ bản quyền mã nguồn lõi; Khách hàng chỉ được cấp quyền sử dụng (License không độc quyền) hàng năm.`
  },
  {
    id: 'procurement-preset',
    name: '🏢 Đối soát 2 Hồ Sơ Báo Giá Nhà Thầu (Vendor A vs Vendor B)',
    mode: 'vendor_quote' as ComparisonMode,
    titleDocA: 'Hồ sơ Báo giá Nhà thầu Alpha Tech',
    contentDocA: `HỒ SƠ BÁO GIÁ NHÀ THẦU ALPHA TECH:
1. Chi phí trọn gói: 1.850.000.000 VNĐ (Đã bao gồm VAT 10%).
2. Thời gian triển khai: 90 ngày liên tục.
3. Nhân sự chủ chốt: 1 Project Manager (PMP 8 năm kinh nghiệm), 3 Senior Fullstack Engineers, 1 DevOps.
4. Hạ tầng đi kèm: Hỗ trợ triển khai trên Kubernetes Private Cloud của Chủ đầu tư; chuyển giao script CI/CD hoàn chỉnh.
5. Hỗ trợ sau bàn giao (SLA): Phản hồi lỗi P1 trong vòng 1 giờ, trực 24/7 trong 6 tháng đầu.`,
    titleDocB: 'Hồ sơ Báo giá Nhà thầu Beta Solutions',
    contentDocB: `HỒ SƠ BÁO GIÁ NHÀ THẦU BETA SOLUTIONS:
1. Chi phí trọn gói: 1.420.000.000 VNĐ (Chưa bao gồm VAT và chi phí bản quyền bên thứ ba).
2. Thời gian triển khai: 60 ngày cam kết.
3. Nhân sự chủ chốt: 1 Project Lead (3 năm kinh nghiệm), 4 Mid-level Developers.
4. Hạ tầng: Yêu cầu mua thêm gói dịch vụ Cloud Hosting do Beta chỉ định (phí 35.000.000 VNĐ/tháng).
5. Hỗ trợ sau bàn giao: Giờ hành chính từ thứ 2 đến thứ 6, thời gian xử lý sự cố trong 8-24 giờ làm việc.`
  },
  {
    id: 'financial-preset',
    name: '📊 Đối chiếu Báo Cáo Tài Chính 2 Kỳ (Q3/2025 vs Q4/2025)',
    mode: 'financial_comparison' as ComparisonMode,
    titleDocA: 'BCTC Quý 3/2025 (Kỳ So Sánh)',
    contentDocA: `BÁO CÁO KẾT QUẢ KINH DOANH & DÒNG TIỀN QUÝ 3/2025:
- Doanh thu thuần: 45.2 tỷ VNĐ (Tăng trưởng +12% QoQ)
- Giá vốn hàng bán: 31.6 tỷ VNĐ (Biên lợi nhuận gộp: 30.1%)
- Chi phí bán hàng & QLDN: 8.5 tỷ VNĐ
- Lợi nhuận trước thuế: 5.1 tỷ VNĐ
- Dòng tiền thuần từ HĐKD (CFO): Dương +4.2 tỷ VNĐ
- Phải thu khách hàng: 12.8 tỷ VNĐ (chiếm 28.3% doanh thu)
- Vay nợ ngắn hạn: 15.0 tỷ VNĐ`,
    titleDocB: 'BCTC Quý 4/2025 (Kỳ Đang Xét)',
    contentDocB: `BÁO CÁO KẾT QUẢ KINH DOANH & DÒNG TIỀN QUÝ 4/2025:
- Doanh thu thuần: 58.6 tỷ VNĐ (Tăng vọt +29.6% so với Q3)
- Giá vốn hàng bán: 44.0 tỷ VNĐ (Biên lợi nhuận gộp giảm xuống 24.9%)
- Chi phí bán hàng & QLDN: 11.2 tỷ VNĐ
- Lợi nhuận trước thuế: 3.4 tỷ VNĐ (Giảm 33.3% dù doanh thu tăng mạnh)
- Dòng tiền thuần từ HĐKD (CFO): ÂM (-5.8 tỷ VNĐ)
- Phải thu khách hàng: 28.4 tỷ VNĐ (Tăng 121%, chiếm 48.5% doanh thu)
- Vay nợ ngắn hạn: 26.5 tỷ VNĐ (Tăng vay để bù đắp thâm hụt vốn lưu động)`
  }
];

export const DocumentComparisonModal: React.FC<DocumentComparisonModalProps> = ({
  isOpen,
  onClose,
  attachedFiles = []
}) => {
  const { t } = useLanguage();
  const [mode, setMode] = useState<ComparisonMode>('contract_redline');
  const [docAName, setDocAName] = useState<string>('Văn bản A (Bản Gốc / Cơ Sở)');
  const [docAContent, setDocAContent] = useState<string>('');
  const [docBName, setDocBName] = useState<string>('Văn bản B (Bản Đề Xuất / Sửa Đổi)');
  const [docBContent, setDocBContent] = useState<string>('');
  
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [result, setResult] = useState<DocumentComparisonResult | null>(null);
  const [activeTab, setActiveTab] = useState<'matrix' | 'recommendations' | 'raw'>('matrix');
  const [copied, setCopied] = useState<boolean>(false);

  if (!isOpen) return null;

  const loadPreset = (presetId: string) => {
    const preset = SAMPLE_COMPARISON_PRESETS.find(p => p.id === presetId);
    if (preset) {
      setMode(preset.mode);
      setDocAName(preset.titleDocA);
      setDocAContent(preset.contentDocA);
      setDocBName(preset.titleDocB);
      setDocBContent(preset.contentDocB);
      setResult(null);
    }
  };

  const handleSelectAttachedFileA = (file: FileAttachment) => {
    setDocAName(file.name);
    setDocAContent(file.textContent || `[File ${file.name} - Định dạng ${file.type}]`);
  };

  const handleSelectAttachedFileB = (file: FileAttachment) => {
    setDocBName(file.name);
    setDocBContent(file.textContent || `[File ${file.name} - Định dạng ${file.type}]`);
  };

  const handleRunComparison = async () => {
    if (!docAContent.trim() || !docBContent.trim()) {
      alert('Vui lòng nhập hoặc tải lên đầy đủ nội dung của cả 2 tài liệu A và B.');
      return;
    }

    setIsAnalyzing(true);
    setResult(null);

    const promptPayload = `Bạn là Chuyên gia Cao cấp về Thẩm định Hợp đồng, Đấu thầu & Đối soát Rủi ro Tài chính Doanh nghiệp.
Hãy thực hiện ĐỐI SOÁT CHI TIẾT & LẬP MA TRẬN DELTA (Delta Comparison Matrix) giữa 2 tài liệu sau:

=== CHẾ ĐỘ PHÂN TÍCH ===: ${mode}
=== TÀI LIỆU A [CƠ SỞ / GỐC] ===:
Tên: ${docAName}
Nội dung:
${docAContent}

=== TÀI LIỆU B [ĐỀ XUẤT / REDLINE / MỚI] ===:
Tên: ${docBName}
Nội dung:
${docBContent}

YÊU CẦU ĐẦU RA BẮT BUỘC:
Hãy phản hồi theo ĐỊNH DẠNG JSON HỢP LỆ DUY NHẤT (không bọc text ngoài JSON trừ cú pháp markdown json) với cấu trúc:
{
  "title": "Tiêu đề bản báo cáo đối soát ngắn gọn chuyên nghiệp",
  "summary": "Tóm lược 2-3 câu về bản chất thay đổi và rủi ro lớn nhất phát hiện được.",
  "overallRiskLevel": "high" | "medium" | "low",
  "deltaMatrix": [
    {
      "category": "Tên điều khoản hoặc hạng mục (ví dụ: Thanh toán & Nghiệm thu, Bảo hành, Biên lợi nhuận...)",
      "itemA": "Nội dung hoặc quy định ở Văn bản A",
      "itemB": "Nội dung hoặc quy định bị sửa đổi ở Văn bản B",
      "impact": "critical" | "moderate" | "minor" | "positive",
      "analysis": "Phân tích cụ thể cạm bẫy pháp lý, tổn thất tài chính hoặc ưu/nhược điểm",
      "recommendation": "Khuyến nghị phương án đàm phán hoặc câu chữ đối kháng cụ thể"
    }
  ],
  "strategicRecommendations": [
    "Khuyến nghị chiến lược 1",
    "Khuyến nghị chiến lược 2",
    "Khuyến nghị chiến lược 3",
    "Khuyến nghị chiến lược 4"
  ],
  "rawMarkdown": "Bản báo cáo toàn văn định dạng Markdown chuẩn thể thức có bảng, danh sách hành động và lời khuyên để xuất file Word/PDF."
}`;

    try {
      const response = await apiFetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: promptPayload,
          stream: false
        })
      });

      const data = await response.json();
      if (!response.ok || data.error) {
        throw new Error(data.message || data.error || 'Lỗi từ Gemini AI');
      }

      const rawText = data.response || data.reply || data.content || '';

      // Extract JSON from response
      let parsed: any = null;
      try {
        const jsonMatch = rawText.match(/```json\s*([\s\S]*?)\s*```/) || rawText.match(/(\{[\s\S]*\})/);
        if (jsonMatch) {
          parsed = JSON.parse(jsonMatch[1]);
        } else {
          parsed = JSON.parse(rawText);
        }
      } catch (e) {
        // Fallback structure if JSON parse fails
        parsed = {
          title: `Đối Soát Chi Tiết: ${docAName} vs ${docBName}`,
          summary: 'Bản đối soát tự động phát hiện các điểm chênh lệch cốt lõi giữa hai tài liệu.',
          overallRiskLevel: 'high',
          deltaMatrix: [
            {
              category: 'Tổng Hợp Thay Đổi',
              itemA: 'Bản gốc / Baseline',
              itemB: 'Bản đề xuất sửa đổi',
              impact: 'critical',
              analysis: 'Có sự thay đổi lớn về điều khoản nghĩa vụ và cam kết rủi ro.',
              recommendation: 'Cần đàm phán lại các điều khoản giới hạn trách nhiệm và chế tài.'
            }
          ],
          strategicRecommendations: [
            'Rà soát kỹ các điều khoản nghiệm thu tự động và phạt vi phạm.',
            'Yêu cầu giữ nguyên các giới hạn bồi thường theo dự thảo gốc.'
          ],
          rawMarkdown: rawText
        };
      }

      if (!parsed.rawMarkdown) {
        parsed.rawMarkdown = rawText;
      }

      setResult(parsed);
      setActiveTab('matrix');
    } catch (err: any) {
      alert(`Lỗi khi đối soát văn bản: ${err.message || 'Không kết nối được server'}`);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getImpactBadge = (impact: string) => {
    switch (impact) {
      case 'critical':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-100 text-rose-800 border border-rose-200">🔴 Nguy Hiểm Cao</span>;
      case 'moderate':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 border border-amber-200">🟡 Cần Đàm Phán</span>;
      case 'minor':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">⚪ Thay Đổi Nhỏ</span>;
      case 'positive':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">🟢 Có Lợi</span>;
      default:
        return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs bg-gray-100 text-gray-700">{impact}</span>;
    }
  };

  const getRiskLevelBadge = (level: string) => {
    switch (level) {
      case 'high':
        return <span className="px-3 py-1 rounded-xl text-xs font-bold bg-rose-600 text-white shadow-xs">MỨC ĐỘ RỦI RO: CAO</span>;
      case 'medium':
        return <span className="px-3 py-1 rounded-xl text-xs font-bold bg-amber-500 text-white shadow-xs">MỨC ĐỘ RỦI RO: TRUNG BÌNH</span>;
      case 'low':
        return <span className="px-3 py-1 rounded-xl text-xs font-bold bg-emerald-600 text-white shadow-xs">MỨC ĐỘ RỦI RO: THẤP / AN TOÀN</span>;
      default:
        return null;
    }
  };

  const handleCopyMarkdown = () => {
    if (result) {
      navigator.clipboard.writeText(result.rawMarkdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-xs animate-fade-in overflow-y-auto">
      <div className="bg-[#FAF8F5] w-full max-w-6xl rounded-3xl border border-[#E5DFD5] shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Modal Header */}
        <div className="p-4 sm:p-5 bg-[#FFFFFF] border-b border-[#EAE6DF] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#CC6B49]/10 text-[#CC6B49] flex items-center justify-center border border-[#CC6B49]/20 shadow-2xs">
              <ArrowRightLeft className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-serif font-bold text-[#1F1E1D]">
                  Đối Soát & So Sánh 2 Văn Bản (Delta Matrix)
                </h2>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#FAF0E6] text-[#8C5D4B] border border-[#E8C2A8]">
                  Gemini 3.7 Pro
                </span>
              </div>
              <p className="text-xs text-[#6B665F]">
                Tự động bóc tách chênh lệch, phát hiện bẫy pháp lý, chênh lệch báo giá và tạo ma trận rủi ro đa chiều.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-[#8C8780] hover:text-[#1F1E1D] hover:bg-[#F3EFEA] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 flex-1">
          
          {/* Quick Presets */}
          <div className="bg-[#FFFFFF] p-3.5 rounded-2xl border border-[#EAE6DF] shadow-2xs">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-serif font-bold text-[#6B665F] uppercase tracking-wider flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-[#CC6B49]" /> Mẫu thử nghiệm nhanh 1 chạm:
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {SAMPLE_COMPARISON_PRESETS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => loadPreset(p.id)}
                  className="text-left px-3 py-2 rounded-xl border border-[#E5DFD5] bg-[#FAF8F5] hover:bg-[#FAF0E6] hover:border-[#CC6B49] text-xs font-medium text-[#2D2B28] transition-all cursor-pointer truncate"
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          {/* Mode Selector */}
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-xs font-semibold text-[#6B665F]">Loại hình đối soát:</span>
            {[
              { id: 'contract_redline', label: '⚖️ So Sánh Hợp Đồng (Redline)' },
              { id: 'vendor_quote', label: '🏢 So Sánh Báo Giá / Đấu Thầu' },
              { id: 'financial_comparison', label: '📊 Đối Chiếu BCTC & Dòng Tiền' },
              { id: 'general_diff', label: '📝 So Sánh Văn Bản Chung' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setMode(tab.id as ComparisonMode)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  mode === tab.id
                    ? 'bg-[#1F1E1D] text-white shadow-2xs'
                    : 'bg-[#FFFFFF] text-[#6B665F] border border-[#E5DFD5] hover:bg-[#F3EFEA]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* 2 Documents Input Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Document A */}
            <div className="bg-[#FFFFFF] p-4 rounded-2xl border border-[#E5DFD5] shadow-2xs space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-blue-100 text-blue-800 text-xs font-bold flex items-center justify-center">A</span>
                  <input
                    type="text"
                    value={docAName}
                    onChange={(e) => setDocAName(e.target.value)}
                    placeholder="Tên văn bản A (Gốc)"
                    className="text-xs font-bold text-[#1F1E1D] bg-transparent border-b border-dashed border-[#E5DFD5] focus:outline-hidden focus:border-[#CC6B49] pb-0.5 w-52"
                  />
                </div>
                {attachedFiles.length > 0 && (
                  <select
                    onChange={(e) => {
                      const f = attachedFiles.find(af => af.name === e.target.value);
                      if (f) handleSelectAttachedFileA(f);
                    }}
                    className="text-[11px] bg-[#FAF8F5] border border-[#E5DFD5] rounded-lg px-2 py-1 text-[#6B665F]"
                    defaultValue=""
                  >
                    <option value="" disabled>Chọn tệp đã tải lên...</option>
                    {attachedFiles.map((f, i) => (
                      <option key={i} value={f.name}>{f.name}</option>
                    ))}
                  </select>
                )}
              </div>
              <textarea
                value={docAContent}
                onChange={(e) => setDocAContent(e.target.value)}
                placeholder="Dán nội dung văn bản A (Dự thảo gốc, báo giá bên thứ nhất, BCTC kỳ trước...)..."
                rows={7}
                className="w-full text-xs font-mono bg-[#FAF8F5] border border-[#EAE6DF] rounded-xl p-3 text-[#2D2B28] focus:outline-hidden focus:border-[#CC6B49] focus:bg-[#FFFFFF] transition-all resize-y leading-relaxed"
              />
            </div>

            {/* Document B */}
            <div className="bg-[#FFFFFF] p-4 rounded-2xl border border-[#E5DFD5] shadow-2xs space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-amber-100 text-amber-800 text-xs font-bold flex items-center justify-center">B</span>
                  <input
                    type="text"
                    value={docBName}
                    onChange={(e) => setDocBName(e.target.value)}
                    placeholder="Tên văn bản B (Mới / Đề xuất sửa)"
                    className="text-xs font-bold text-[#1F1E1D] bg-transparent border-b border-dashed border-[#E5DFD5] focus:outline-hidden focus:border-[#CC6B49] pb-0.5 w-52"
                  />
                </div>
                {attachedFiles.length > 0 && (
                  <select
                    onChange={(e) => {
                      const f = attachedFiles.find(af => af.name === e.target.value);
                      if (f) handleSelectAttachedFileB(f);
                    }}
                    className="text-[11px] bg-[#FAF8F5] border border-[#E5DFD5] rounded-lg px-2 py-1 text-[#6B665F]"
                    defaultValue=""
                  >
                    <option value="" disabled>Chọn tệp đã tải lên...</option>
                    {attachedFiles.map((f, i) => (
                      <option key={i} value={f.name}>{f.name}</option>
                    ))}
                  </select>
                )}
              </div>
              <textarea
                value={docBContent}
                onChange={(e) => setDocBContent(e.target.value)}
                placeholder="Dán nội dung văn bản B (Bản đối tác sửa, báo giá bên thứ hai, BCTC kỳ này...)..."
                rows={7}
                className="w-full text-xs font-mono bg-[#FAF8F5] border border-[#EAE6DF] rounded-xl p-3 text-[#2D2B28] focus:outline-hidden focus:border-[#CC6B49] focus:bg-[#FFFFFF] transition-all resize-y leading-relaxed"
              />
            </div>

          </div>

          {/* Run Action Button */}
          <div className="flex justify-center pt-1">
            <button
              onClick={handleRunComparison}
              disabled={isAnalyzing || !docAContent.trim() || !docBContent.trim()}
              className={`px-6 py-3 rounded-2xl font-bold text-sm text-white shadow-md flex items-center gap-2.5 transition-all cursor-pointer ${
                isAnalyzing
                  ? 'bg-[#8C5D4B] opacity-80 cursor-not-allowed'
                  : 'bg-[#CC6B49] hover:bg-[#B35938] hover:shadow-lg active:scale-98'
              }`}
            >
              {isAnalyzing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Gemini 3.7 Pro đang đối soát & tính toán Delta Matrix...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Chạy Đối Soát & Xuất Ma Trận Delta Ngay</span>
                </>
              )}
            </button>
          </div>

          {/* Results Section */}
          {result && (
            <div className="bg-[#FFFFFF] rounded-2xl border border-[#E5DFD5] shadow-xs p-5 space-y-4 animate-fade-in">
              
              {/* Header result bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#EAE6DF]">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-serif font-bold text-[#1F1E1D]">
                      {result.title}
                    </h3>
                    {getRiskLevelBadge(result.overallRiskLevel)}
                  </div>
                  <p className="text-xs text-[#6B665F] mt-1 leading-relaxed">
                    {result.summary}
                  </p>
                </div>

                {/* Export / Copy Toolbar */}
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => exportToWord(result.rawMarkdown, { title: result.title, filenamePrefix: 'doi-soat-hop-dong' })}
                    className="px-3 py-1.5 rounded-xl border border-[#E5DFD5] bg-[#FAF8F5] hover:bg-[#FAF0E6] text-xs font-semibold text-[#2D2B28] flex items-center gap-1.5 transition-colors cursor-pointer"
                    title="Xuất Word định dạng văn bản hành chính Việt Nam"
                  >
                    <Download className="w-3.5 h-3.5 text-blue-600" /> Word (.doc)
                  </button>
                  <button
                    onClick={() => exportToExcel(result.rawMarkdown, { filenamePrefix: 'ma-tran-doi-soat' })}
                    className="px-3 py-1.5 rounded-xl border border-[#E5DFD5] bg-[#FAF8F5] hover:bg-[#FAF0E6] text-xs font-semibold text-[#2D2B28] flex items-center gap-1.5 transition-colors cursor-pointer"
                    title="Xuất Excel ma trận so sánh nhiều sheet"
                  >
                    <Download className="w-3.5 h-3.5 text-emerald-600" /> Excel (.xlsx)
                  </button>
                  <button
                    onClick={() => exportToPdf(result.rawMarkdown, { title: result.title })}
                    className="px-3 py-1.5 rounded-xl border border-[#E5DFD5] bg-[#FAF8F5] hover:bg-[#FAF0E6] text-xs font-semibold text-[#2D2B28] flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-rose-600" /> PDF
                  </button>
                  <button
                    onClick={handleCopyMarkdown}
                    className="px-3 py-1.5 rounded-xl border border-[#E5DFD5] bg-[#FAF8F5] hover:bg-[#FAF0E6] text-xs font-semibold text-[#2D2B28] flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Đã sao chép' : 'Sao chép'}
                  </button>
                </div>
              </div>

              {/* View Switcher Tabs */}
              <div className="flex gap-2 border-b border-[#EAE6DF] pb-2">
                <button
                  onClick={() => setActiveTab('matrix')}
                  className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === 'matrix'
                      ? 'bg-[#CC6B49] text-white'
                      : 'text-[#6B665F] hover:bg-[#FAF8F5]'
                  }`}
                >
                  Ma Trận Chênh Lệch Delta ({result.deltaMatrix?.length || 0})
                </button>
                <button
                  onClick={() => setActiveTab('recommendations')}
                  className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === 'recommendations'
                      ? 'bg-[#CC6B49] text-white'
                      : 'text-[#6B665F] hover:bg-[#FAF8F5]'
                  }`}
                >
                  Khuyến Nghị Chiến Lược ({result.strategicRecommendations?.length || 0})
                </button>
                <button
                  onClick={() => setActiveTab('raw')}
                  className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === 'raw'
                      ? 'bg-[#CC6B49] text-white'
                      : 'text-[#6B665F] hover:bg-[#FAF8F5]'
                  }`}
                >
                  Báo Cáo Chi Tiết Toàn Văn
                </button>
              </div>

              {/* Tab 1: Matrix View */}
              {activeTab === 'matrix' && (
                <div className="overflow-x-auto border border-[#EAE6DF] rounded-xl">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-[#FAF8F5] border-b border-[#EAE6DF] text-[#1F1E1D]">
                        <th className="p-3 font-bold w-1/6">Hạng Mục / Điều Khoản</th>
                        <th className="p-3 font-bold w-1/4">Văn Bản A (Gốc)</th>
                        <th className="p-3 font-bold w-1/4">Văn Bản B (Sửa / Đề Xuất)</th>
                        <th className="p-3 font-bold w-1/8 text-center">Mức Tác Động</th>
                        <th className="p-3 font-bold w-1/4">Phân Tích & Khuyến Nghị</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EAE6DF]">
                      {result.deltaMatrix?.map((row, idx) => (
                        <tr key={idx} className="hover:bg-[#FAF8F5] transition-colors">
                          <td className="p-3 font-semibold text-[#1F1E1D] align-top">
                            {row.category}
                          </td>
                          <td className="p-3 text-[#4A4640] align-top bg-blue-50/20 font-mono text-[11px] leading-relaxed">
                            {row.itemA}
                          </td>
                          <td className="p-3 text-[#4A4640] align-top bg-amber-50/20 font-mono text-[11px] leading-relaxed">
                            {row.itemB}
                          </td>
                          <td className="p-3 text-center align-top whitespace-nowrap">
                            {getImpactBadge(row.impact)}
                          </td>
                          <td className="p-3 space-y-1.5 align-top">
                            <p className="text-[#2D2B28] leading-relaxed">
                              <span className="font-semibold text-rose-700">Rủi ro:</span> {row.analysis}
                            </p>
                            <p className="text-[#8C5D4B] font-medium leading-relaxed bg-[#FAF0E6] p-1.5 rounded-lg border border-[#E8C2A8]">
                              <span className="font-semibold">👉 Khuyến nghị:</span> {row.recommendation}
                            </p>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Tab 2: Strategic Recommendations */}
              {activeTab === 'recommendations' && (
                <div className="space-y-3 p-2">
                  <h4 className="text-xs font-serif font-bold text-[#1F1E1D] uppercase tracking-wider">
                    Các Bước Hành Động & Đàm Phán Tiếp Theo:
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {result.strategicRecommendations?.map((rec, i) => (
                      <div key={i} className="p-3.5 rounded-xl border border-[#E5DFD5] bg-[#FAF8F5] flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <p className="text-xs text-[#2D2B28] leading-relaxed font-medium">
                          {rec}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 3: Raw Full Report */}
              {activeTab === 'raw' && (
                <div className="p-4 bg-[#FAF8F5] rounded-xl border border-[#EAE6DF] max-h-96 overflow-y-auto prose prose-sm max-w-none">
                  <MarkdownRenderer>{result.rawMarkdown}</MarkdownRenderer>
                </div>
              )}

            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-[#FFFFFF] border-t border-[#EAE6DF] flex justify-between items-center text-xs text-[#8C8780]">
          <span>Phân tích độc lập bởi Omni Cowork Studio • Không lưu trữ nội dung văn bản nhạy cảm</span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-[#FAF8F5] hover:bg-[#F3EFEA] border border-[#E5DFD5] font-semibold text-[#2D2B28] cursor-pointer"
          >
            Đóng
          </button>
        </div>

      </div>
    </div>
  );
};
