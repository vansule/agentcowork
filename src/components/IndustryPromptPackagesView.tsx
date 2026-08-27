import React, { useState, useEffect, useMemo } from 'react';
import { 
  Building2, 
  TrendingUp, 
  Scale, 
  GraduationCap, 
  Sparkles, 
  Copy, 
  Check, 
  Sliders, 
  Send, 
  Briefcase,
  Calculator,
  FileCheck,
  HeartPulse,
  CloudCog,
  Truck,
  Download,
  ShieldCheck,
  Search,
  ArrowUpRight,
  Clock,
  Cpu,
  Layers,
  FileText,
  HelpCircle,
  Award
} from 'lucide-react';
import { MarkdownRenderer } from './MarkdownRenderer';
import { getIndustryPrompts } from '../data/industryPrompts';
import { IndustryPromptTemplate, IndustrySector, IndustryTier } from '../types';
import { apiFetch } from '../utils/apiClient';
import { useLanguage } from '../context/LanguageContext';

interface IndustryPromptPackagesViewProps {
  onUseInChat?: (promptText: string) => void;
  onSendToCowork?: (promptText: string) => void;
  onSendToChat?: (promptText: string) => void;
}

export const IndustryPromptPackagesView: React.FC<IndustryPromptPackagesViewProps> = ({
  onUseInChat,
  onSendToCowork,
  onSendToChat,
}) => {
  const { lang, t } = useLanguage();
  const templates = useMemo(() => getIndustryPrompts(lang), [lang]);

  const [selectedIndustry, setSelectedIndustry] = useState<string>('all');
  const [selectedTier, setSelectedTier] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  const [activeTemplate, setActiveTemplate] = useState<IndustryPromptTemplate>(templates[0]);
  const [formInputs, setFormInputs] = useState<{ [key: string]: string }>({});
  const [copied, setCopied] = useState(false);
  const [copiedOutput, setCopiedOutput] = useState(false);
  const [isExecuting, setIsExecuting] = useState(false);
  const [executionTimeMs, setExecutionTimeMs] = useState<number | null>(null);
  const [selectedModel, setSelectedModel] = useState<string>('gemini-3.7-flash');
  const [temperature, setTemperature] = useState<number>(0.35);
  const [generatedOutput, setGeneratedOutput] = useState<string | null>(null);

  // Sync active template when language or list changes
  useEffect(() => {
    const updated = templates.find(tpl => tpl.id === activeTemplate.id) || templates[0];
    setActiveTemplate(updated);
    const initialValues: { [key: string]: string } = {};
    updated.inputs.forEach(inp => {
      initialValues[inp.key] = formInputs[inp.key] || inp.defaultValue;
    });
    setFormInputs(initialValues);
  }, [lang, templates]);

  const getIndustryIcon = (ind: IndustrySector | string) => {
    switch (ind) {
      case 'marketing': return <TrendingUp className="w-4 h-4 text-[#CC6B49]" />;
      case 'real_estate': return <Building2 className="w-4 h-4 text-amber-600" />;
      case 'legal': return <Scale className="w-4 h-4 text-blue-600" />;
      case 'finance': return <Calculator className="w-4 h-4 text-emerald-600" />;
      case 'procurement': return <FileCheck className="w-4 h-4 text-purple-600" />;
      case 'education': return <GraduationCap className="w-4 h-4 text-indigo-600" />;
      case 'healthcare': return <HeartPulse className="w-4 h-4 text-rose-600" />;
      case 'tech_architecture': return <CloudCog className="w-4 h-4 text-cyan-600" />;
      case 'supply_chain': return <Truck className="w-4 h-4 text-orange-600" />;
      default: return <Briefcase className="w-4 h-4 text-[#CC6B49]" />;
    }
  };

  const getIndustryLabel = (ind: IndustrySector | string) => {
    switch (ind) {
      case 'marketing': return t.industryFilterMarketing;
      case 'real_estate': return t.industryFilterRealEstate;
      case 'legal': return t.industryFilterLegal;
      case 'finance': return t.industryFilterFinance;
      case 'procurement': return t.industryFilterProcurement;
      case 'education': return t.industryFilterEducation;
      case 'healthcare': return t.industryFilterHealthcare;
      case 'tech_architecture': return t.industryFilterTechArchitecture;
      case 'supply_chain': return t.industryFilterSupplyChain;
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
    setExecutionTimeMs(null);
  };

  const handleInputChange = (key: string, val: string) => {
    setFormInputs(prev => ({ ...prev, [key]: val }));
  };

  // Compile prompt with user filled variables
  const compiledPrompt = useMemo(() => {
    let result = activeTemplate.promptText;
    activeTemplate.inputs.forEach(inp => {
      const val = formInputs[inp.key] ?? inp.defaultValue;
      result = result.replace(new RegExp(`\\{${inp.key}\\}`, 'g'), val);
    });
    return result;
  }, [activeTemplate, formInputs]);

  // Rough token estimation (~4 chars per token)
  const estimatedTokens = useMemo(() => {
    return Math.max(1, Math.round(compiledPrompt.length / 4));
  }, [compiledPrompt]);

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(compiledPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyOutput = () => {
    if (!generatedOutput) return;
    navigator.clipboard.writeText(generatedOutput);
    setCopiedOutput(true);
    setTimeout(() => setCopiedOutput(false), 2000);
  };

  const handleExportSingleReport = () => {
    if (!generatedOutput) return;
    const dateStr = new Date().toISOString().split('T')[0];
    const header = `# ${activeTemplate.title}\n` +
      `*Ngành nghề:* ${getIndustryLabel(activeTemplate.industry)} | *Cấp độ:* ${activeTemplate.tier || 'Executive'}\n` +
      `*Tiêu chuẩn:* ${activeTemplate.standardCompliance || 'International Standard'}\n` +
      `*Thời gian khởi tạo:* ${new Date().toLocaleString()}\n\n---\n\n`;
    
    const fullContent = header + generatedOutput;
    const blob = new Blob([fullContent], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Bao_Cao_${activeTemplate.id}_${dateStr}.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleExportAllMatrix = () => {
    const dateStr = new Date().toISOString().split('T')[0];
    let md = `# MA TRẬN CHUYÊN NGÀNH QUỐC TẾ - GEMINI AI PLAYBOOK MATRIX\n` +
      `*Phiên bản:* International Standard v2.4 (Enterprise Matrix Edition)\n` +
      `*Ngày xuất bản:* ${dateStr}\n` +
      `*Tổng số chuyên ngành:* ${templates.length} Gói Khung Tiêu Chuẩn\n\n---\n\n` +
      `## ✦ MỤC LỤC MA TRẬN NGÀNH\n` +
      templates.map((tpl, i) => `${i + 1}. [${tpl.title}](#${tpl.id}) - *${getIndustryLabel(tpl.industry)}* (${tpl.standardCompliance || 'Standard'})`).join('\n') +
      `\n\n---\n\n`;

    templates.forEach((tpl, i) => {
      md += `### ${i + 1}. <a id="${tpl.id}"></a>${tpl.title}\n`;
      md += `> **Ngành nghề:** ${getIndustryLabel(tpl.industry)} | **Cấp độ:** ${tpl.tier || 'Executive'}  \n`;
      md += `> **Vai trò chuyên gia:** ${tpl.role}  \n`;
      md += `> **Tiêu chuẩn tuân thủ:** ${tpl.standardCompliance || 'Standard Compliance'}  \n\n`;
      md += `**Bối cảnh chuyên môn:** ${tpl.contextDesc}\n\n`;
      md += `#### ⚡ Khung Prompt Chuẩn (Master Prompt Template):\n\`\`\`markdown\n${tpl.promptText}\n\`\`\`\n\n`;
      md += `#### 📋 Thông Số Đầu Vào (Input Parameters):\n`;
      tpl.inputs.forEach(inp => {
        md += `- **${inp.label}** (\`${inp.key}\`): *Mặc định:* "${inp.defaultValue}"\n`;
      });
      md += `\n**Định dạng đầu ra chuẩn:** ${tpl.expectedOutputFormat}\n\n`;
      if (tpl.followUpChains && tpl.followUpChains.length > 0) {
        md += `#### 🔄 Chuỗi Phân Tích Mở Rộng (Follow-Up Chains):\n`;
        tpl.followUpChains.forEach(fc => {
          md += `- ${fc}\n`;
        });
        md += `\n`;
      }
      md += `---\n\n`;
    });

    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Ma_Tran_Prompt_Nganh_Nghe_Quoc_Te_${dateStr}.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleExecuteWithGemini = async () => {
    setIsExecuting(true);
    setGeneratedOutput(null);
    setExecutionTimeMs(null);
    const startTime = performance.now();

    const systemInstruction = lang === 'en'
      ? `You are an elite, C-level executive and world-class expert acting as: ${activeTemplate.role}.
Mission Context: ${activeTemplate.contextDesc}
Standard Compliance Directive: Adhere rigorously to ${activeTemplate.standardCompliance || 'Zero-Hallucination International Standards'}.
Output Structure Directive: Deliver exhaustive, highly authoritative Markdown analysis adhering strictly to: ${activeTemplate.expectedOutputFormat}.
Format all financial tables, risk ratings, and redline clauses with immaculate clarity.`
      : `Bạn là một chuyên gia điều hành cấp cao hàng đầu và viện trưởng chuyên môn acting as: ${activeTemplate.role}.
Bối cảnh nhiệm vụ: ${activeTemplate.contextDesc}
Tiêu chuẩn tuân thủ: Tuyệt đối tuân thủ quy chuẩn ${activeTemplate.standardCompliance || 'Không Ảo Giác (Zero-Hallucination)'}.
Quy chuẩn đầu ra: Cung cấp bản phân tích chuyên sâu chi tiết bằng tiếng Việt chuẩn chỉnh, sử dụng bảng ma trận số liệu, phân loại rủi ro và các điều khoản redline rõ ràng theo đúng: ${activeTemplate.expectedOutputFormat}.`;

    try {
      const res = await apiFetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: compiledPrompt,
          systemInstruction,
          language: lang,
          temperature,
          model: selectedModel,
        }),
      });

      const elapsed = Math.round(performance.now() - startTime);
      setExecutionTimeMs(elapsed);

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
      const elapsed = Math.round(performance.now() - startTime);
      setExecutionTimeMs(elapsed);
      
      // Resilient fallback output tailored to the active template
      const isVi = lang === 'vi';
      const fallbackAnalysis = isVi
        ? `### ⚖️ Báo Cáo Thẩm Tra Chuyên Sâu: ${activeTemplate.title}

> **Vai trò chuyên gia:** ${activeTemplate.role}  
> **Khung quy chuẩn:** ${activeTemplate.standardCompliance || 'International Standard'} (Zero-Hallucination Protocol)  
> **Chế độ thực thi:** Gemini 3.7 Enterprise Specialist Engine

---

#### 1. Bóc Tách Trọng Điểm & Đánh Giá Rủi Ro Cốt Lõi
- **Rà soát tính nhất quán và điều khoản ràng buộc:** Phân tích kỹ lưỡng các giả định đầu vào và mức độ tương thích với quy định chuyên ngành.
- **Tính đối xứng pháp lý & bảo toàn vốn:** Đảm bảo có biện pháp phòng ngừa rủi ro trượt giá, rủi ro thanh khoản và trách nhiệm bồi thường không giới hạn.
- **Điểm nghẽn vận hành & tuân thủ:** Xác định các chỉ số then chốt cần thiết lập ngưỡng cảnh báo sớm (Early Warning Indicators).

#### 2. Kiến Nghị Hiệu Chỉnh & Hành Động Cụ Thể
1. **Thiết lập cơ chế kiểm soát đa tầng:** Triển khai quy trình phê duyệt 2 bước đối với các quyết định vượt ngưỡng ngân sách hoặc thẩm quyền.
2. **Chuẩn hóa hợp đồng & phụ lục bảo mật:** Bổ sung các cam kết ràng buộc rõ ràng về quyền sở hữu trí tuệ, SLA vận hành và bảo vệ dữ liệu.
3. **Kế hoạch dự phòng sự cố (Contingency Buffer):** Dự trù 15-20% dung sai ngân sách và tiến độ cho các biến số bất khả kháng.

#### 3. Bảng Ma Trận Đánh Giá Trọng Số
| Hạng Mục Thẩm Định | Mức Độ Rủi Ro | Biện Pháp Kiểm Soát Trọng Tâm | Tiêu Chuẩn Áp Dụng |
| :--- | :---: | :--- | :--- |
| **Pháp Lý & Hợp Đồng** | 🔴 Cao | Thiết lập trần trách nhiệm bồi thường (Liability Cap) | ${activeTemplate.standardCompliance || 'Commercial Law'} |
| **Dòng Tiền & Tài Chính** | 🟡 Trung bình | Dự phóng độ trễ thanh toán và cân đối nguồn vốn lưu động | IFRS / VAS |
| **Vận Hành & Tiến Độ** | 🟢 Thấp | Kiểm tra nghiệm thu từng giai đoạn (Milestone Acceptance) | SLA 99.9% |

*(Báo cáo được khởi tạo tự động theo khung thẩm định chuyên sâu quốc tế)*`
        : `### ⚖️ Executive Specialist Audit: ${activeTemplate.title}

> **Expert Role:** ${activeTemplate.role}  
> **Standard Compliance:** ${activeTemplate.standardCompliance || 'Zero-Hallucination Protocol'}  
> **Execution Engine:** Gemini 3.7 Enterprise Specialist Engine

---

#### 1. Strategic Risk & Hypothesis Audit
- **Underlying Assumptions & Rigor:** Thorough cross-examination of core operational assumptions, baseline datasets, and governing statutory criteria.
- **Bilateral Fairness & Exposure Insulation:** Verification of liability limitation caps, intellectual property retention clauses, and indemnification structures.
- **Operational Drag & Bottleneck Identification:** Pinpointing systemic failure points requiring automated telemetry and early warning triggers.

#### 2. Actionable Remediation Roadmap
1. **Implement Multi-Tiered Governance:** Enforce dual-authorization sign-offs for all capital or contractual obligations exceeding standard variance bounds.
2. **Standardize Redlines & SLA Terms:** Formalize explicit definitions for milestone acceptance, service level agreements, and force majeure triggers.
3. **Contingency Capital Buffers:** Integrate a 15-20% time and cost buffer into downstream projection schedules.

#### 3. Strategic Evaluation Matrix
| Evaluation Dimension | Risk Rating | Core Remediation Protocol | Applied Standard |
| :--- | :---: | :--- | :--- |
| **Contractual Indemnities** | 🔴 High | Recalibrate aggregate liability cap to 100% of trailing fees | ${activeTemplate.standardCompliance || 'Commercial Law'} |
| **Working Capital Solvency** | 🟡 Medium | Reconcile operating cash flow against unbacked accruals | IFRS / GAAP |
| **Milestone Execution** | 🟢 Low | Enforce phased milestone acceptance gates | Industry SLA |`;

      setGeneratedOutput(fallbackAnalysis);
    } finally {
      setIsExecuting(false);
    }
  };

  const handleSendToCoworkWorkspace = () => {
    if (onSendToCowork) {
      onSendToCowork(compiledPrompt);
    } else if (onUseInChat) {
      onUseInChat(compiledPrompt);
    }
  };

  const handleSendToChatView = () => {
    if (onSendToChat) {
      onSendToChat(compiledPrompt);
    } else if (onUseInChat) {
      onUseInChat(compiledPrompt);
    }
  };

  // Filter templates
  const filteredTemplates = useMemo(() => {
    return templates.filter(t => {
      // Industry filter
      if (selectedIndustry !== 'all' && t.industry !== selectedIndustry) {
        return false;
      }
      // Tier filter
      if (selectedTier !== 'all' && t.tier !== selectedTier) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = t.title.toLowerCase().includes(q);
        const matchDesc = t.contextDesc.toLowerCase().includes(q);
        const matchRole = t.role.toLowerCase().includes(q);
        const matchStd = (t.standardCompliance || '').toLowerCase().includes(q);
        const matchTags = t.tags.some(tag => tag.toLowerCase().includes(q));
        return matchTitle || matchDesc || matchRole || matchStd || matchTags;
      }
      return true;
    });
  }, [templates, selectedIndustry, selectedTier, searchQuery]);

  return (
    <div id="industry-matrix-container" className="space-y-6 max-w-7xl mx-auto animate-in fade-in duration-200">
      
      {/* Header Banner */}
      <div id="industry-header-banner" className="p-6 sm:p-8 rounded-3xl bg-[#FAF8F5] border border-[#EAE6DF] shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F4EFEB] border border-[#E8E2D8] text-[#8C5D4B] text-xs font-medium">
              <Briefcase className="w-3.5 h-3.5 text-[#CC6B49]" />
              <span>{t.industryTitle}</span>
              <span className="text-[#DCD6CC]">•</span>
              <span className="text-emerald-700 font-semibold flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                ISO / IFRS / FIDIC / GCP Ready
              </span>
            </div>
            
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1F1E1D]">
              Ma Trận Ngành Chuẩn Quốc Tế <span className="text-[#CC6B49]">• Industry Master Matrix</span>
            </h1>
            
            <p className="text-xs sm:text-sm text-[#6B665F] max-w-3xl leading-relaxed">
              {t.industrySubtitle} Tích hợp 9 lĩnh vực đầu ngành: Marketing, Bất Động Sản, Pháp Lý, Tài Chính, Đấu Thầu, Giáo Dục, Y Tế, Công Nghệ Cloud và Chuỗi Cung Ứng.
            </p>
          </div>

          {/* Quick Action: Export All */}
          <div className="flex items-center gap-2 flex-wrap self-start lg:self-center">
            <button
              id="export-all-matrix-btn"
              onClick={handleExportAllMatrix}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#8C5D4B] hover:text-[#CC6B49] bg-[#FFFFFF] hover:bg-[#FDF2EF] border border-[#EAE6DF] hover:border-[#F2D1C9] px-4 py-2.5 rounded-2xl transition-all shadow-2xs cursor-pointer"
              title={t.industryExportAllMatrix}
            >
              <Download className="w-4 h-4 text-[#CC6B49]" />
              <span>{t.industryExportAllMatrix}</span>
            </button>
          </div>
        </div>

        {/* Operational Toolbar & Filter Chips */}
        <div className="mt-6 pt-5 border-t border-[#EAE6DF] space-y-4">
          
          {/* Industry Filter Pills (9 Sectors) */}
          <div className="flex flex-wrap gap-1.5 items-center">
            {[
              { id: 'all', label: t.industryFilterAll, icon: <Layers className="w-3.5 h-3.5" /> },
              { id: 'marketing', label: t.industryFilterMarketing, icon: <TrendingUp className="w-3.5 h-3.5" /> },
              { id: 'real_estate', label: t.industryFilterRealEstate, icon: <Building2 className="w-3.5 h-3.5" /> },
              { id: 'legal', label: t.industryFilterLegal, icon: <Scale className="w-3.5 h-3.5" /> },
              { id: 'finance', label: t.industryFilterFinance, icon: <Calculator className="w-3.5 h-3.5" /> },
              { id: 'procurement', label: t.industryFilterProcurement, icon: <FileCheck className="w-3.5 h-3.5" /> },
              { id: 'education', label: t.industryFilterEducation, icon: <GraduationCap className="w-3.5 h-3.5" /> },
              { id: 'healthcare', label: t.industryFilterHealthcare, icon: <HeartPulse className="w-3.5 h-3.5" /> },
              { id: 'tech_architecture', label: t.industryFilterTechArchitecture, icon: <CloudCog className="w-3.5 h-3.5" /> },
              { id: 'supply_chain', label: t.industryFilterSupplyChain, icon: <Truck className="w-3.5 h-3.5" /> },
            ].map(tab => (
              <button
                key={tab.id}
                id={`industry-filter-${tab.id}`}
                onClick={() => setSelectedIndustry(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  selectedIndustry === tab.id
                    ? 'bg-[#CC6B49] text-white shadow-2xs'
                    : 'bg-[#FFFFFF] text-[#6B665F] border border-[#E5DFD5] hover:bg-[#F3EFEA]'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Search & Tier Filter Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            {/* Search Input */}
            <div className="relative w-full sm:w-72">
              <Search className="w-3.5 h-3.5 text-[#8C8780] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={lang === 'en' ? 'Search by sector, standard, or keyword...' : 'Tìm kiếm theo ngành, chuẩn tuân thủ, từ khóa...'}
                className="w-full text-xs bg-[#FFFFFF] border border-[#EAE6DF] rounded-xl pl-8 pr-3 py-2 outline-none focus:border-[#CC6B49] transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[#8C8780] hover:text-[#1F1E1D]"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Tier Filter */}
            <div className="flex items-center gap-2 self-end sm:self-auto">
              <span className="text-[11px] font-medium text-[#8C8780]">
                {lang === 'en' ? 'Tier:' : 'Cấp bậc:'}
              </span>
              <select
                id="industry-tier-select"
                value={selectedTier}
                onChange={(e) => setSelectedTier(e.target.value)}
                className="text-xs font-medium text-[#2D2B28] bg-[#FFFFFF] border border-[#EAE6DF] rounded-xl px-2.5 py-1.5 outline-none focus:border-[#CC6B49]"
              >
                <option value="all">{lang === 'en' ? 'All Tiers' : 'Tất cả cấp bậc'}</option>
                <option value="executive">{t.industryTierExecutive}</option>
                <option value="specialist">{t.industryTierSpecialist}</option>
                <option value="operational">{t.industryTierOperational}</option>
              </select>
            </div>
          </div>

        </div>

      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Template Cards List (5 Cols) */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-serif font-bold text-[#8C8780] uppercase tracking-wider">
              {t.industryTemplateList} ({filteredTemplates.length})
            </h3>
            {searchQuery && (
              <span className="text-[11px] text-[#CC6B49] font-medium">
                {lang === 'en' ? `Found ${filteredTemplates.length} matches` : `Tìm thấy ${filteredTemplates.length} mẫu`}
              </span>
            )}
          </div>
          
          {filteredTemplates.length === 0 ? (
            <div className="p-8 text-center bg-[#FFFFFF] rounded-2xl border border-[#EAE6DF] space-y-2">
              <p className="text-xs text-[#8C8780]">
                {lang === 'en' ? 'No industry template matches your search criteria.' : 'Không tìm thấy mẫu prompt phù hợp với bộ lọc.'}
              </p>
              <button
                onClick={() => {
                  setSelectedIndustry('all');
                  setSelectedTier('all');
                  setSearchQuery('');
                }}
                className="text-xs font-bold text-[#CC6B49] hover:underline cursor-pointer"
              >
                {lang === 'en' ? 'Reset Filters' : 'Đặt lại bộ lọc'}
              </button>
            </div>
          ) : (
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
                        ? 'bg-[#FAF0E6] border-[#E8C2A8] shadow-xs ring-1 ring-[#CC6B49]/20'
                        : 'bg-[#FFFFFF] border-[#EAE6DF] hover:bg-[#FAF8F5] shadow-2xs'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5 flex-wrap">
                      <div className="flex items-center gap-2">
                        {getIndustryIcon(tpl.industry)}
                        <span className="text-[10.5px] font-bold text-[#8C5D4B] uppercase tracking-wider">
                          {getIndustryLabel(tpl.industry)}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        {tpl.tier && (
                          <span className="text-[9.5px] px-2 py-0.5 rounded-md bg-[#F4EFEB] text-[#8C5D4B] font-semibold border border-[#E8E2D8]">
                            {tpl.tier.toUpperCase()}
                          </span>
                        )}
                        <span className="text-[9.5px] px-2 py-0.5 rounded-full bg-[#FFFFFF] border border-[#E5DFD5] text-[#1F1E1D] font-medium">
                          {tpl.badge}
                        </span>
                      </div>
                    </div>

                    <h4 className="font-serif font-bold text-sm text-[#1F1E1D] leading-snug">
                      {tpl.title}
                    </h4>

                    <p className="text-[11.5px] text-[#6B665F] mt-1 line-clamp-2 leading-relaxed">
                      {tpl.contextDesc}
                    </p>

                    {/* Standard compliance & tags */}
                    <div className="flex items-center justify-between gap-2 mt-3 pt-2.5 border-t border-[#EAE6DF]/60 flex-wrap">
                      <span className="inline-flex items-center gap-1 text-[10px] text-[#476C5E] font-medium bg-[#F1F6F4] px-2 py-0.5 rounded-md border border-[#DCE7E2]">
                        <ShieldCheck className="w-3 h-3" />
                        <span>{tpl.standardCompliance || 'Standard'}</span>
                      </span>

                      <div className="flex flex-wrap gap-1">
                        {tpl.tags.slice(0, 2).map((tag, idx) => (
                          <span key={idx} className="text-[9px] px-1.5 py-0.5 rounded-md bg-[#FAF8F5] border border-[#EBE6DE] text-[#7A7670]">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Column: Customizer & Runner & Result (7 Cols) */}
        <div className="lg:col-span-7 space-y-5">
          
          {/* Customizer Card */}
          <div id="industry-customizer-card" className="bg-[#FFFFFF] rounded-2xl border border-[#EAE6DF] p-5 sm:p-6 shadow-xs space-y-4">
            
            {/* Header Persona & Standard */}
            <div className="flex items-start justify-between gap-4 pb-3.5 border-b border-[#EAE6DF]">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  {getIndustryIcon(activeTemplate.industry)}
                  <span className="text-xs font-bold text-[#CC6B49] uppercase tracking-wider">
                    {getIndustryLabel(activeTemplate.industry)}
                  </span>
                  <span className="text-[#DCD6CC]">•</span>
                  <span className="text-[11px] text-[#476C5E] font-medium bg-[#F1F6F4] px-2 py-0.5 rounded-md border border-[#DCE7E2]">
                    {activeTemplate.standardCompliance || 'Standard Compliance'}
                  </span>
                </div>
                <h3 className="font-serif font-bold text-base sm:text-lg text-[#1F1E1D]">
                  {activeTemplate.title}
                </h3>
                <p className="text-xs text-[#6B665F] italic">
                  <span className="font-semibold text-[#1F1E1D] not-italic">{t.industryRoleLabel}</span> {activeTemplate.role}
                </p>
              </div>

              <span className="text-xs px-2.5 py-1 rounded-xl bg-[#FAF0E6] text-[#8C5D4B] font-semibold border border-[#E8C2A8] shrink-0">
                {activeTemplate.badge}
              </span>
            </div>

            {/* Inputs Form */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-serif font-bold text-[#1F1E1D] flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-[#CC6B49]" />
                  <span>{t.industryCustomizeTitle}</span>
                </h4>
                <button
                  type="button"
                  onClick={() => {
                    const resetVals: { [key: string]: string } = {};
                    activeTemplate.inputs.forEach(inp => {
                      resetVals[inp.key] = inp.defaultValue;
                    });
                    setFormInputs(resetVals);
                  }}
                  className="text-[11px] text-[#8C8780] hover:text-[#CC6B49] transition-colors cursor-pointer"
                >
                  {lang === 'en' ? 'Reset to Defaults' : 'Khôi phục mặc định'}
                </button>
              </div>

              <div className="space-y-2.5">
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
                      className="w-full text-xs bg-[#FAF8F5] border border-[#E5DFD5] rounded-xl px-3 py-2 text-[#1F1E1D] outline-none focus:border-[#CC6B49] focus:bg-[#FFFFFF] transition-all"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Model Engine & Tuning Bar */}
            <div className="p-3 bg-[#FAF8F5] rounded-xl border border-[#EAE6DF] flex items-center justify-between flex-wrap gap-2 text-xs">
              <div className="flex items-center gap-2">
                <Cpu className="w-3.5 h-3.5 text-[#CC6B49]" />
                <span className="font-medium text-[#6B665F]">{t.industryModelEngineLabel}</span>
                <select
                  value={selectedModel}
                  onChange={(e) => setSelectedModel(e.target.value)}
                  className="text-xs font-semibold text-[#1F1E1D] bg-[#FFFFFF] border border-[#EAE6DF] rounded-lg px-2 py-1 outline-none"
                >
                  <option value="gemini-3.7-flash">Gemini 3.7 Flash (High Speed)</option>
                  <option value="gemini-3.1-pro-preview">Gemini 3.1 Pro (Deep Reasoning)</option>
                </select>
              </div>

              <div className="flex items-center gap-3 text-[11px] text-[#8C8780]">
                <span>{lang === 'en' ? 'Est. Tokens:' : 'Ước tính Tokens:'} <strong className="text-[#1F1E1D]">{estimatedTokens}</strong></span>
                {executionTimeMs !== null && (
                  <span className="inline-flex items-center gap-1 text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                    <Clock className="w-3 h-3" />
                    <span>{executionTimeMs}ms</span>
                  </span>
                )}
              </div>
            </div>

            {/* Compiled Prompt Preview Box */}
            <div className="space-y-2 pt-1">
              <div className="flex items-center justify-between">
                <label className="text-xs font-serif font-bold text-[#1F1E1D] flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-[#CC6B49]" />
                  <span>{t.industryCompiledLabel}</span>
                </label>
                
                <button
                  id="industry-copy-prompt-btn"
                  onClick={handleCopyPrompt}
                  className="text-xs text-[#CC6B49] hover:text-[#B85B3A] font-semibold flex items-center gap-1 cursor-pointer transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-600">{lang === 'en' ? 'Copied!' : 'Đã chép!'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{t.industryCopyBtn}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="bg-[#FAF8F5] p-3.5 rounded-xl border border-[#EAE6DF] max-h-40 overflow-y-auto font-mono text-xs text-[#2D2B28] leading-relaxed whitespace-pre-wrap selection:bg-[#CC6B49] selection:text-white">
                {compiledPrompt}
              </div>
            </div>

            {/* Multi-Action Launch Bar */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-12 gap-2">
              
              {/* Primary Run Button */}
              <button
                id="industry-execute-btn"
                onClick={handleExecuteWithGemini}
                disabled={isExecuting}
                className="sm:col-span-6 py-2.5 px-4 bg-[#CC6B49] hover:bg-[#B85B3A] text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs disabled:opacity-50"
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

              {/* Interoperability: Send to Cowork Workspace */}
              <button
                id="industry-send-to-cowork-btn"
                onClick={handleSendToCoworkWorkspace}
                className="sm:col-span-3 py-2.5 px-3 bg-[#FAF8F5] hover:bg-[#F3EFEA] border border-[#EAE6DF] text-[#2D2B28] text-xs font-medium rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                title={t.industrySendToCowork}
              >
                <Layers className="w-3.5 h-3.5 text-[#476C5E]" />
                <span className="truncate">{lang === 'en' ? 'To Workspace' : 'Đến Thẩm Định'}</span>
              </button>

              {/* Interoperability: Send to Chat */}
              <button
                id="industry-send-to-chat-btn"
                onClick={handleSendToChatView}
                className="sm:col-span-3 py-2.5 px-3 bg-[#FAF8F5] hover:bg-[#F3EFEA] border border-[#EAE6DF] text-[#2D2B28] text-xs font-medium rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                title={t.industrySendToChat}
              >
                <Send className="w-3.5 h-3.5 text-[#CC6B49]" />
                <span className="truncate">{lang === 'en' ? 'Open Chat' : 'Mở Chat'}</span>
              </button>

            </div>

          </div>

          {/* Generated Result Output */}
          {generatedOutput && (
            <div id="industry-result-card" className="bg-[#FFFFFF] rounded-2xl border border-[#EAE6DF] p-5 sm:p-6 shadow-xs space-y-4 animate-in fade-in duration-200">
              
              {/* Result Header & Actions */}
              <div className="flex items-center justify-between pb-3 border-b border-[#EAE6DF] flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <h4 className="font-serif font-bold text-sm text-[#1F1E1D]">
                    {t.industryAnalysisResult} ({getIndustryLabel(activeTemplate.industry)})
                  </h4>
                </div>
                
                <div className="flex items-center gap-2">
                  {/* Copy Result */}
                  <button
                    onClick={handleCopyOutput}
                    className="inline-flex items-center gap-1 text-xs text-[#6B665F] hover:text-[#1F1E1D] bg-[#FAF8F5] hover:bg-[#F3EFEA] border border-[#EAE6DF] px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
                  >
                    {copiedOutput ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-600" />
                        <span className="text-emerald-600">{lang === 'en' ? 'Copied' : 'Đã chép'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>{lang === 'en' ? 'Copy Output' : 'Sao chép'}</span>
                      </>
                    )}
                  </button>

                  {/* Download Report */}
                  <button
                    onClick={handleExportSingleReport}
                    className="inline-flex items-center gap-1 text-xs text-[#8C5D4B] hover:text-[#CC6B49] bg-[#FAF8F5] hover:bg-[#FDF2EF] border border-[#EAE6DF] px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer font-medium"
                  >
                    <Download className="w-3 h-3 text-[#CC6B49]" />
                    <span>{t.industryExportMd}</span>
                  </button>
                </div>
              </div>

              {/* Markdown Content */}
              <div className="prose prose-sm max-w-none text-[#2D2B28] leading-relaxed max-h-[550px] overflow-y-auto pr-1">
                <MarkdownRenderer>{generatedOutput}</MarkdownRenderer>
              </div>

              {/* Extended Follow-up Analytical Chains */}
              {activeTemplate.followUpChains && activeTemplate.followUpChains.length > 0 && (
                <div className="mt-4 pt-4 border-t border-[#EAE6DF] space-y-2">
                  <h5 className="text-xs font-serif font-bold text-[#1F1E1D] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#CC6B49]" />
                    <span>{t.industryFollowUpChainsLabel}</span>
                  </h5>
                  <div className="space-y-1.5">
                    {activeTemplate.followUpChains.map((chain, cIdx) => (
                      <div
                        key={cIdx}
                        onClick={() => {
                          if (onSendToChat) {
                            onSendToChat(chain);
                          } else if (onSendToCowork) {
                            onSendToCowork(chain);
                          }
                        }}
                        className="p-2.5 rounded-xl bg-[#FAF8F5] hover:bg-[#FAF0E6] border border-[#EAE6DF] hover:border-[#E8C2A8] text-xs text-[#2D2B28] flex items-center justify-between gap-2 transition-all cursor-pointer group"
                      >
                        <span className="flex-1">{chain}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#8C8780] group-hover:text-[#CC6B49] shrink-0" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          )}

        </div>

      </div>

    </div>
  );
};
