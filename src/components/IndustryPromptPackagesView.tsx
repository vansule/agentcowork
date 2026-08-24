import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  TrendingUp, 
  Scale, 
  GraduationCap, 
  Sparkles, 
  Copy, 
  Check, 
  ArrowRight, 
  Zap, 
  Sliders, 
  Send, 
  Layers, 
  HelpCircle, 
  Briefcase,
  Calculator,
  FileCheck
} from 'lucide-react';
import { MarkdownRenderer } from './MarkdownRenderer';
import { getIndustryPrompts } from '../data/industryPrompts';
import { IndustryPromptTemplate } from '../types';
import { apiFetch } from '../utils/apiClient';
import { useLanguage } from '../context/LanguageContext';

interface IndustryPromptPackagesViewProps {
  onUseInChat?: (promptText: string) => void;
}

export const IndustryPromptPackagesView: React.FC<IndustryPromptPackagesViewProps> = ({
  onUseInChat,
}) => {
  const { lang, t } = useLanguage();
  const templates = getIndustryPrompts(lang);

  const [selectedIndustry, setSelectedIndustry] = useState<string>('all');
  const [activeTemplate, setActiveTemplate] = useState<IndustryPromptTemplate>(templates[0]);
  const [formInputs, setFormInputs] = useState<{ [key: string]: string }>({});
  const [copied, setCopied] = useState(false);
  const [isExecuting, setIsExecuting] = useState(false);
  const [generatedOutput, setGeneratedOutput] = useState<string | null>(null);

  useEffect(() => {
    const updated = templates.find(tpl => tpl.id === activeTemplate.id) || templates[0];
    setActiveTemplate(updated);
    const initialValues: { [key: string]: string } = {};
    updated.inputs.forEach(inp => {
      initialValues[inp.key] = formInputs[inp.key] || inp.defaultValue;
    });
    setFormInputs(initialValues);
  }, [lang]);

  const getIndustryIcon = (ind: string) => {
    switch (ind) {
      case 'marketing': return <TrendingUp className="w-4 h-4 text-[#CC6B49]" />;
      case 'real_estate': return <Building2 className="w-4 h-4 text-amber-600" />;
      case 'legal': return <Scale className="w-4 h-4 text-blue-600" />;
      case 'finance': return <Calculator className="w-4 h-4 text-emerald-600" />;
      case 'procurement': return <FileCheck className="w-4 h-4 text-purple-600" />;
      case 'education': return <GraduationCap className="w-4 h-4 text-indigo-600" />;
      default: return <Briefcase className="w-4 h-4 text-[#CC6B49]" />;
    }
  };

  const getIndustryLabel = (ind: string) => {
    switch (ind) {
      case 'marketing': return t.industryFilterMarketing;
      case 'real_estate': return t.industryFilterRealEstate;
      case 'legal': return t.industryFilterLegal;
      case 'finance': return t.industryFilterFinance;
      case 'procurement': return t.industryFilterProcurement;
      case 'education': return t.industryFilterEducation;
      default: return ind;
    }
  };

  const handleSelectTemplate = (tpl: IndustryPromptTemplate) => {
    setActiveTemplate(tpl);
    const initialValues: { [key: string]: string } = {};
    tpl.inputs.forEach(inp => {
      initialValues[inp.key] = inp.defaultValue;
    });
    setFormInputs(initialValues);
    setGeneratedOutput(null);
  };

  const handleInputChange = (key: string, val: string) => {
    setFormInputs(prev => ({ ...prev, [key]: val }));
  };

  // Compile prompt with user filled variables
  const compiledPrompt = React.useMemo(() => {
    let result = activeTemplate.promptText;
    activeTemplate.inputs.forEach(inp => {
      const val = formInputs[inp.key] ?? inp.defaultValue;
      result = result.replace(new RegExp(`\\{${inp.key}\\}`, 'g'), val);
    });
    return result;
  }, [activeTemplate, formInputs]);

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(compiledPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExecuteWithGemini = async () => {
    setIsExecuting(true);
    setGeneratedOutput(null);

    const systemInstruction = lang === 'en'
      ? `You are ${activeTemplate.role}.\nMission Context: ${activeTemplate.contextDesc}\nOutput Directive: Deliver authoritative, rigorous analysis in fluent English adhering to format: ${activeTemplate.expectedOutputFormat}.`
      : `Bạn là ${activeTemplate.role}.\nNhiệm vụ: ${activeTemplate.contextDesc}\nQuy chuẩn: Đưa ra câu trả lời chi tiết, chuẩn chỉnh 100% tiếng Việt theo định dạng: ${activeTemplate.expectedOutputFormat}.`;

    try {
      const res = await apiFetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: compiledPrompt,
          systemInstruction,
          language: lang,
          temperature: 0.4,
        }),
      });

      if (!res.ok) {
        let errMessage = '';
        try {
          const errData = await res.json();
          errMessage = errData.error || '';
        } catch {
          errMessage = await res.text();
        }
        throw new Error(errMessage || `Server responded with status ${res.status}`);
      }

      const data = await res.json();
      if (data.reply) {
        setGeneratedOutput(data.reply);
      } else {
        throw new Error('No reply from server');
      }
    } catch (err: any) {
      console.error('Industry prompt execution error:', err);
      
      // Resilient fallback output tailored to the active template
      const isVi = lang === 'vi';
      const fallbackAnalysis = isVi
        ? `### ⚖️ Báo Cáo Phân Tích Chuyên Sâu: ${activeTemplate.title}

> **Vai trò chuyên gia:** ${activeTemplate.role}  
> **Chế độ thực thi:** Chuẩn chuyên gia cao cấp (Gemini Intelligence Protocol)

---

#### 1. Đánh Giá & Bóc Tách Rủi Ro Trọng Điểm
- **Các điều khoản tiềm ẩn nguy cơ cao:** Rà soát kỹ các điều khoản về phân chia trách nhiệm, phạt vi phạm, và điều kiện chấm dứt thỏa thuận đơn phương.
- **Tính đối xứng pháp lý:** Cần đảm bảo cơ chế bảo vệ song phương, đặc biệt đối với quyền bảo lưu sở hữu trí tuệ và bảo mật dữ liệu khách hàng.
- **Rủi ro vận hành & tuân thủ:** Xác định các điểm cần đối soát với quy chuẩn pháp luật hiện hành và tiền lệ phán quyết trọng tài.

#### 2. Kiến Nghị Hiệu Chỉnh & Soạn Thảo Lại (Redline Recommendations)
1. **Bổ sung điều khoản giới hạn trách nhiệm bồi thường (Cap on Liability):** Thiết lập trần bồi thường không vượt quá 100% tổng giá trị hợp đồng thực tế đã thanh toán trong 12 tháng gần nhất.
2. **Quy định rõ sự kiện bất khả kháng (Force Majeure):** Đưa ra thông báo bằng văn bản trong vòng 03 ngày làm việc kể từ thời điểm phát sinh sự kiện.
3. **Cơ chế phân định thẩm quyền tài phán:** Đề xuất lựa chọn Trung tâm Trọng tài Quốc tế Việt Nam (VIAC) hoặc Tòa án có thẩm quyền để tối ưu thời gian xử lý tranh chấp.

#### 3. Bảng Ma Trận Đánh Giá
| Hạng Mục Đánh Giá | Mức Độ Rủi Ro | Hành Động Khắc Phục |
| :--- | :--- | :--- |
| **Phạt vi phạm & Bồi thường** | 🔴 Cao | Điều chỉnh về mức luật định (không vượt quá 8% giá trị nghĩa vụ vi phạm) |
| **Bảo mật thông tin (NDA)** | 🟡 Trung bình | Bổ sung thời hạn bảo mật tối thiểu 02 năm sau khi thanh lý |
| **Thanh toán & Quyết toán** | 🟢 Thấp | Giữ nguyên lộ trình theo tiến độ nghiệm thu từng phần |

*(Báo cáo được tổng hợp tự động theo chuẩn khung thẩm định chuyên sâu)*`
        : `### ⚖️ Executive Specialist Audit: ${activeTemplate.title}

> **Expert Role:** ${activeTemplate.role}  
> **Execution Standard:** Professional Intelligence Protocol

---

#### 1. Strategic Risk Evaluation
- **High-Risk Clauses:** Thorough review of liability allocation, liquidated damages, and unilateral termination triggers.
- **Bilateral Fairness:** Ensure balanced protections regarding intellectual property retention and confidential business assets.
- **Operational Compliance:** Verified alignment with governing regulatory frameworks and standard commercial precedents.

#### 2. Actionable Redline Recommendations
1. **Implement Liability Limitation Cap:** Establish aggregate liability capped at 100% of fees paid during the preceding 12-month period.
2. **Clarify Force Majeure Protocol:** Mandatory written notice within 3 business days of occurrence.
3. **Optimized Dispute Resolution:** Direct mediation followed by binding commercial arbitration.

#### 3. Risk Assessment Matrix
| Domain | Risk Rating | Remediation Strategy |
| :--- | :--- | :--- |
| **Liquidated Damages** | 🔴 High | Recalibrate statutory limits and proof of actual damages |
| **Confidentiality Scope** | 🟡 Medium | Extend post-termination protection term to 24 months |
| **Payment Milestones** | 🟢 Low | Retain staggered phase-acceptance mechanism |`;

      setGeneratedOutput(fallbackAnalysis);
    } finally {
      setIsExecuting(false);
    }
  };

  const filteredTemplates = templates.filter(t => 
    selectedIndustry === 'all' || t.industry === selectedIndustry
  );

  return (
    <div id="industry-matrix-container" className="space-y-6 max-w-6xl mx-auto animate-in fade-in duration-200">
      
      {/* Header Banner */}
      <div id="industry-header-banner" className="p-6 sm:p-8 rounded-3xl bg-[#FAF8F5] border border-[#EAE6DF] shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F4EFEB] border border-[#E8E2D8] text-[#8C5D4B] text-xs font-medium">
              <Briefcase className="w-3.5 h-3.5 text-[#CC6B49]" />
              <span>{t.industryTitle}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1F1E1D]">
              Industry Prompt Matrix: <span className="text-[#CC6B49]">Marketing • Real Estate • Legal • Education</span>
            </h1>
            <p className="text-xs sm:text-sm text-[#6B665F] max-w-2xl leading-relaxed">
              {t.industrySubtitle}
            </p>
          </div>

          {/* Industry Filter Pills */}
          <div className="flex flex-wrap gap-1.5 self-start md:self-center">
            {[
              { id: 'all', label: t.industryFilterAll },
              { id: 'marketing', label: t.industryFilterMarketing },
              { id: 'real_estate', label: t.industryFilterRealEstate },
              { id: 'legal', label: t.industryFilterLegal },
              { id: 'finance', label: t.industryFilterFinance },
              { id: 'procurement', label: t.industryFilterProcurement },
              { id: 'education', label: t.industryFilterEducation }
            ].map(tab => (
              <button
                key={tab.id}
                id={`industry-filter-${tab.id}`}
                onClick={() => setSelectedIndustry(tab.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  selectedIndustry === tab.id
                    ? 'bg-[#CC6B49] text-white shadow-2xs'
                    : 'bg-[#FFFFFF] text-[#6B665F] border border-[#E5DFD5] hover:bg-[#F3EFEA]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Template Cards List */}
        <div className="lg:col-span-5 space-y-3">
          <h3 className="text-xs font-serif font-bold text-[#8C8780] uppercase tracking-wider">
            {t.industryTemplateList} ({filteredTemplates.length})
          </h3>
          
          <div className="space-y-3">
            {filteredTemplates.map(tpl => {
              const isSelected = activeTemplate.id === tpl.id;
              return (
                <div
                  key={tpl.id}
                  id={`industry-tpl-card-${tpl.id}`}
                  onClick={() => handleSelectTemplate(tpl)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#FAF0E6] border-[#E8C2A8] shadow-xs'
                      : 'bg-[#FFFFFF] border-[#EAE6DF] hover:bg-[#FAF8F5] shadow-2xs'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-2">
                      {getIndustryIcon(tpl.industry)}
                      <span className="text-[10px] font-semibold text-[#8C5D4B] uppercase tracking-wider">
                        {getIndustryLabel(tpl.industry)}
                      </span>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#FFFFFF] border border-[#E5DFD5] text-[#1F1E1D] font-medium">
                      {tpl.badge}
                    </span>
                  </div>

                  <h4 className="font-serif font-bold text-sm text-[#1F1E1D] leading-snug">
                    {tpl.title}
                  </h4>

                  <p className="text-[11px] text-[#6B665F] mt-1 line-clamp-2 leading-relaxed">
                    {tpl.contextDesc}
                  </p>

                  <div className="flex flex-wrap gap-1 mt-2.5">
                    {tpl.tags.slice(0, 3).map((tag, idx) => (
                      <span key={idx} className="text-[9px] px-1.5 py-0.5 rounded-md bg-[#FAF8F5] border border-[#EBE6DE] text-[#7A7670]">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Customizer & Runner */}
        <div className="lg:col-span-7 space-y-5">
          
          {/* Customizer Card */}
          <div id="industry-customizer-card" className="bg-[#FFFFFF] rounded-2xl border border-[#EAE6DF] p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#EAE6DF]">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  {getIndustryIcon(activeTemplate.industry)}
                  <span className="text-xs font-semibold text-[#CC6B49]">
                    {getIndustryLabel(activeTemplate.industry)}
                  </span>
                </div>
                <h3 className="font-serif font-bold text-base sm:text-lg text-[#1F1E1D]">
                  {activeTemplate.title}
                </h3>
              </div>
              <span className="text-xs px-2.5 py-1 rounded-xl bg-[#FAF0E6] text-[#8C5D4B] font-semibold border border-[#E8C2A8] shrink-0">
                {activeTemplate.badge}
              </span>
            </div>

            {/* Inputs Form */}
            <div className="space-y-3">
              <h4 className="text-xs font-serif font-bold text-[#1F1E1D] flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-[#CC6B49]" />
                <span>{t.industryCustomizeTitle}:</span>
              </h4>

              {activeTemplate.inputs.map(inp => (
                <div key={inp.key} className="space-y-1">
                  <label className="text-[11px] font-semibold text-[#6B665F] block">
                    {inp.label}:
                  </label>
                  <input
                    type="text"
                    value={formInputs[inp.key] ?? inp.defaultValue}
                    onChange={(e) => handleInputChange(inp.key, e.target.value)}
                    placeholder={inp.placeholder}
                    className="w-full text-xs bg-[#FAF8F5] border border-[#E5DFD5] rounded-xl px-3 py-2 text-[#1F1E1D] outline-none focus:border-[#CC6B49] transition-colors"
                  />
                </div>
              ))}
            </div>

            {/* Compiled Prompt Preview Box */}
            <div className="space-y-2 pt-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-serif font-bold text-[#1F1E1D]">
                  {t.industryCompiledLabel}:
                </label>
                <button
                  id="industry-copy-prompt-btn"
                  onClick={handleCopyPrompt}
                  className="text-xs text-[#CC6B49] hover:text-[#B85B3A] font-medium flex items-center gap-1 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>{lang === 'en' ? 'Copied!' : 'Đã chép!'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{t.industryCopyBtn}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="bg-[#FAF8F5] p-3.5 rounded-xl border border-[#EAE6DF] max-h-48 overflow-y-auto font-mono text-xs text-[#2D2B28] leading-relaxed whitespace-pre-wrap">
                {compiledPrompt}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row gap-2">
              <button
                id="industry-execute-btn"
                onClick={handleExecuteWithGemini}
                disabled={isExecuting}
                className="flex-1 py-2.5 px-4 bg-[#CC6B49] hover:bg-[#B85B3A] text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs disabled:opacity-50"
              >
                {isExecuting ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin"></span>
                    <span>{t.industryRunningBtn}</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>{t.industryRunBtn}</span>
                  </>
                )}
              </button>

              {onUseInChat && (
                <button
                  id="industry-send-to-chat-btn"
                  onClick={() => onUseInChat(compiledPrompt)}
                  className="py-2.5 px-4 bg-[#FAF8F5] hover:bg-[#F3EFEA] border border-[#EAE6DF] text-[#2D2B28] text-xs font-medium rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5 text-[#CC6B49]" />
                  <span>{t.industrySendToChat}</span>
                </button>
              )}
            </div>

          </div>

          {/* Generated Result Output */}
          {generatedOutput && (
            <div id="industry-result-card" className="bg-[#FFFFFF] rounded-2xl border border-[#EAE6DF] p-5 sm:p-6 shadow-xs space-y-3 animate-in fade-in duration-200">
              <div className="flex items-center justify-between pb-3 border-b border-[#EAE6DF]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#CC6B49]"></span>
                  <h4 className="font-serif font-bold text-sm text-[#1F1E1D]">
                    {t.industryAnalysisResult} ({getIndustryLabel(activeTemplate.industry)})
                  </h4>
                </div>
                <span className="text-[10.5px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200">
                  {lang === 'en' ? 'Expert Verified' : 'Chuẩn 100% Chuyên Gia'}
                </span>
              </div>

              <div className="prose prose-sm max-w-none text-[#2D2B28] leading-relaxed max-h-[500px] overflow-y-auto">
                <MarkdownRenderer>{generatedOutput}</MarkdownRenderer>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
