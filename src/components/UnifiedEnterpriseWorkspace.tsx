import React, { useState, useEffect } from 'react';
import { 
  FolderTree, 
  UploadCloud, 
  Sparkles, 
  Scale, 
  Code, 
  BarChart2, 
  ShieldAlert, 
  FileText, 
  Copy, 
  Check, 
  Share2, 
  ArrowRightLeft, 
  Send, 
  Trash2, 
  FileCheck, 
  Layers, 
  Cpu, 
  Globe, 
  Download, 
  Maximize2,
  Minimize2,
  RefreshCw,
  FolderPlus,
  Zap,
  Info,
  CheckCircle2,
  FileCode2,
  FileSpreadsheet,
  Shield,
  ShieldCheck,
  Printer,
  Award,
  Eye,
  Lock,
  Key,
  Save
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useApiKey } from '../context/ApiKeyContext';
import { FileAttachment } from '../types';
import { getCoworkSkills, CoworkSkill } from '../data/coworkSkills';
import { apiFetch } from '../utils/apiClient';
import { MarkdownRenderer } from './MarkdownRenderer';
import { DocumentComparisonModal } from './DocumentComparisonModal';
import { parseUploadedFile } from '../utils/documentParser';
import { maskPiiData, PiiMaskResult } from '../utils/piiMasker';
import { trackEvent } from '../lib/analytics';

export type WorkspaceDepthMode = 'ultra_deep' | 'red_team' | 'full_refactor' | 'executive_brief';
export type WorkspaceOutputLang = 'vi' | 'en' | 'bilingual';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export const UnifiedEnterpriseWorkspace: React.FC = () => {
  const { lang, setLang, t } = useLanguage();
  const { hasCustomKey, openModal } = useApiKey();

  // State Management
  const [attachments, setAttachments] = useState<FileAttachment[]>([]);
  const [selectedSkillId, setSelectedSkillId] = useState<string>('cfo_finance');
  const [depthMode, setDepthMode] = useState<WorkspaceDepthMode>('ultra_deep');
  const [outputLang, setOutputLang] = useState<WorkspaceOutputLang>(lang === 'en' ? 'en' : 'vi');
  
  // Interactive Chat / Directives State
  const [userPrompt, setUserPrompt] = useState<string>(() => {
    const saved = localStorage.getItem('omni_workspace_prompt');
    return saved || '';
  });
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [executionError, setExecutionError] = useState<{ type: 'API_KEY_REQUIRED' | 'QUOTA' | 'GENERAL'; message: string } | null>(null);
  const [analysisResult, setAnalysisResult] = useState<string>(() => {
    const saved = localStorage.getItem('omni_workspace_result');
    if (saved && (
      saved.includes('Tăng trưởng Khách Hàng') ||
      saved.includes('Lộ Trình Triển Khai 3 Giai Đoạn') ||
      saved.includes('CAC / Acquisition Efficiency') ||
      (saved.includes('Mức cơ sở') && saved.includes('LTV/CAC'))
    )) {
      try { localStorage.removeItem('omni_workspace_result'); } catch(e) {}
      return '';
    }
    return saved || '';
  });
  const [copied, setCopied] = useState<boolean>(false);
  const [dragOver, setDragOver] = useState<boolean>(false);
  const [isParsingFiles, setIsParsingFiles] = useState<boolean>(false);

  // Auto clean stale local storage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('omni_workspace_result');
      if (saved && (saved.includes('Tăng trưởng Khách Hàng') || saved.includes('Lộ Trình Triển Khai 3 Giai Đoạn') || saved.includes('Mức cơ sở'))) {
        localStorage.removeItem('omni_workspace_result');
      }
    } catch (e) {}
  }, []);

  // Auto-save State to LocalStorage
  useEffect(() => {
    localStorage.setItem('omni_workspace_prompt', userPrompt);
  }, [userPrompt]);

  useEffect(() => {
    if (analysisResult) {
      localStorage.setItem('omni_workspace_result', analysisResult);
    } else {
      localStorage.removeItem('omni_workspace_result');
    }
  }, [analysisResult]);

  // Global-tier Feature States
  const [isPiiShieldActive, setIsPiiShieldActive] = useState<boolean>(true);
  const [piiStats, setPiiStats] = useState<PiiMaskResult['details'] | null>(null);

  // Modals
  const [isCompareModalOpen, setIsCompareModalOpen] = useState<boolean>(false);

  // Sync outputLang when system language changes
  useEffect(() => {
    setOutputLang(lang === 'en' ? 'en' : 'vi');
  }, [lang]);

  // Listen for prompts forwarded from Kho Tri Thuc (Playbook Library)
  useEffect(() => {
    const handleSetPrompt = (e: CustomEvent<string>) => {
      if (typeof e.detail === 'string' && e.detail.trim()) {
        setUserPrompt(e.detail);
      }
    };
    window.addEventListener('omni_set_prompt' as any, handleSetPrompt);
    return () => window.removeEventListener('omni_set_prompt' as any, handleSetPrompt);
  }, []);

  const coworkSkills = getCoworkSkills(lang);
  const activeSkill = coworkSkills.find(s => s.id === selectedSkillId) || coworkSkills.find(s => s.id === 'cfo_finance') || coworkSkills[0];

  // Quick Preset Sample Projects
  const handleLoadSample = (type: 'contract' | 'finance' | 'code') => {
    if (type === 'contract') {
      setSelectedSkillId('legal_auditor');
      setAttachments([
        {
          name: lang === 'en' ? 'master_services_agreement_v1.md' : 'commercial_contract_v1.md',
          relativePath: lang === 'en' ? 'legal-docs/master_services_agreement_v1.md' : 'legal-docs/commercial_contract_v1.md',
          folderName: 'legal-docs',
          type: 'text/markdown',
          size: 4200,
          category: 'document',
          textContent: lang === 'en' ? `# MASTER SERVICES & SOFTWARE LICENSE AGREEMENT
Section 4. Penalties for Breach: The defaulting party shall pay a liquidated damages penalty of 15% of the total contract value if closing is delayed past 5 business days.
Section 6. Limitation of Liability: Vendor shall not be liable for any consequential or indirect damages, except in cases of gross negligence or willful misconduct.
Section 9. Intellectual Property: All background and foreground IP shall remain the exclusive property of Vendor until Customer completes 100% of its financial obligations.
Section 14. Dispute Resolution: Any dispute arising out of or in connection with this contract shall be submitted to the Singapore International Arbitration Centre (SIAC) in accordance with the Arbitration Rules of the SIAC.` : `# HỢP ĐỒNG CUNG CẤP DỊCH VỤ & BẢN QUYỀN PHẦN MỀM
Điều 4. Phạt vi phạm: Bên vi phạm chịu phạt 15% tổng giá trị hợp đồng nếu trễ hạn giao dịch quá 5 ngày làm việc.
Điều 6. Giới hạn trách nhiệm: Bên B không chịu trách nhiệm đối với bất kỳ thiệt hại gián tiếp nào, trừ trường hợp lỗi cố ý.
Điều 9. Quyền sở hữu trí tuệ: Toàn bộ quyền sở hữu trí tuệ và tài sản phái sinh phát sinh trong dự án thuộc về Bên B cho đến khi Bên A hoàn tất 100% nghĩa vụ tài chính.
Điều 14. Giải quyết tranh chấp: Mọi tranh chấp phát sinh sẽ được giải quyết chung thẩm tại Trung tâm Trọng tài Quốc tế Việt Nam (VIAC) theo Quy tắc tố tụng trọng tài của VIAC.`
        },
        {
          name: lang === 'en' ? 'service_level_agreement_sla.md' : 'appendix_sla.md',
          relativePath: lang === 'en' ? 'legal-docs/service_level_agreement_sla.md' : 'legal-docs/appendix_sla.md',
          folderName: 'legal-docs',
          type: 'text/markdown',
          size: 1800,
          category: 'document',
          textContent: lang === 'en' ? `# APPENDIX A: SERVICE LEVEL AGREEMENT (SLA)
1. Monthly Service Uptime Commitment: 99.9% availability per calendar month.
2. Critical Incident Response Time: Under 30 minutes (24/7/365 dedicated on-call).
3. Service Credits for Breach: 5% invoice rebate for every 0.1% outage below baseline.` : `# PHỤ LỤC SLA & CAM KẾT MỨC ĐỘ DỊCH VỤ
1. Cam kết thời gian hoạt động (Uptime SLA): 99.9% hàng tháng.
2. Thời gian phản hồi sự cố khẩn cấp: Trong vòng 30 phút (24/7).
3. Bồi thường vi phạm SLA: Giảm trừ 5% phí duy trì hàng tháng cho mỗi 0.1% uptime bị hụt.`
        }
      ]);
    } else if (type === 'finance') {
      setSelectedSkillId('data_scientist');
      setAttachments([
        {
          name: 'financial_q3_summary.csv',
          relativePath: 'reports/financial_q3_summary.csv',
          folderName: 'reports',
          type: 'text/csv',
          size: 3200,
          category: 'data',
          textContent: lang === 'en' 
            ? `Branch_Region,Gross_Revenue_USD_k,Operating_Expense_USD_k,Net_Income_USD_k,Operating_Margin
North_America,1850,1120,730,39.46%
APAC_Singapore,3420,1980,1440,42.10%
EMEA_London,980,640,340,34.69%
LATAM_Brazil,620,410,210,33.87%`
            : `Chi_Nhanh,Doanh_Thu_Trieu_VND,Chi_Phi_Trieu_VND,Loi_Nhuan_Trieu_VND,Ty_Suat_Margin
Ha_Noi,1850,1120,730,39.46%
TP_HCM,3420,1980,1440,42.10%
Da_Nang,980,640,340,34.69%
Can_Tho,620,410,210,33.87%`
        }
      ]);
    } else if (type === 'code') {
      setSelectedSkillId('lead_architect');
      setAttachments([
        {
          name: 'auth_service.py',
          relativePath: 'backend/src/auth_service.py',
          folderName: 'backend',
          type: 'text/x-python',
          size: 1540,
          category: 'code',
          textContent: `from fastapi import APIRouter, HTTPException, Depends
import jwt, hashlib

router = APIRouter(prefix="/auth")

@router.post("/login")
def login(username: str, password_hash: str):
    # Potential flaw: Weak hardcoded secret & missing rate limiting
    if username == "admin" and password_hash == hashlib.md5(b"admin123").hexdigest():
        token = jwt.encode({"sub": username, "role": "superadmin"}, "SECRET_JWT_KEY_999", algorithm="HS256")
        return {"token": token, "expires_in": 3600}
    raise HTTPException(status_code=401, detail="Invalid credentials")`
        }
      ]);
    }
  };

  // Drag and Drop Traversal
  const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(false);

    if (e.dataTransfer.items && e.dataTransfer.items.length > 0) {
      const newAttachments: FileAttachment[] = [];
      const items = e.dataTransfer.items;

      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        if (item.webkitGetAsEntry) {
          const entry = item.webkitGetAsEntry();
          if (entry) {
            await traverseEntry(entry, '', newAttachments);
          }
        }
      }

      if (newAttachments.length > 0) {
        setAttachments(prev => [...prev, ...newAttachments]);
      }
    } else if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleDirectFileInput(e.dataTransfer.files);
    }
  };

  const traverseEntry = async (entry: any, path = '', collected: FileAttachment[], rootName?: string) => {
    if (['node_modules', '.git', '.next', 'dist', '.DS_Store', '__pycache__'].includes(entry.name)) return;

    if (entry.isFile) {
      const file: File = await new Promise((res, rej) => entry.file(res, rej));
      if (file.size > 20 * 1024 * 1024) return;

      const fullPath = path ? `${path}/${file.name}` : file.name;
      const parsed = await parseUploadedFile(file);

      collected.push({
        name: file.name,
        relativePath: fullPath,
        folderName: rootName || path.split('/')[0] || entry.name,
        type: parsed.type,
        size: parsed.size,
        textContent: parsed.textContent,
        category: parsed.category,
      });
    } else if (entry.isDirectory) {
      const currentRoot = rootName || entry.name;
      const reader = entry.createReader();
      const entries: any[] = await new Promise((res, rej) => reader.readEntries(res, rej));
      for (const child of entries) {
        const nextPath = path ? `${path}/${entry.name}` : entry.name;
        await traverseEntry(child, nextPath, collected, currentRoot);
      }
    }
  };

  const handleDirectFileInput = async (files: FileList) => {
    setIsParsingFiles(true);
    try {
      const fileList = Array.from(files);
      const parsedResults = await Promise.all(fileList.map(file => parseUploadedFile(file)));
      
      setAttachments(prev => [
        ...prev,
        ...parsedResults.map(p => ({
          name: p.name,
          relativePath: p.name,
          folderName: 'root',
          type: p.type,
          size: p.size,
          textContent: p.textContent,
          category: p.category,
        }))
      ]);
      trackEvent('upload_enterprise_files', 'workspace', `${fileList.length}_files`);
    } catch (err) {
      console.error('Error parsing files:', err);
    } finally {
      setIsParsingFiles(false);
    }
  };

  // Execution Handler: Unified Core
  const handleExecuteAudit = async (customInstruction?: string) => {
    if (isProcessing) return;
    const query = customInstruction || userPrompt.trim() || (outputLang === 'en' ? 'Perform an exhaustive enterprise audit across all workspace files.' : 'Thực hiện thẩm định toàn diện cho toàn bộ tài liệu trong không gian làm việc.');
    
    setIsProcessing(true);

    if (query.toUpperCase().includes('STRESS_TEST_MODE')) {
      import('../data/stressTestPayload').then((module) => {
        setTimeout(() => {
          setAnalysisResult(module.STRESS_TEST_PAYLOAD);
          setIsProcessing(false);
          trackEvent('execute_stress_test', 'workspace', 'stress_test');
        }, 3000);
      });
      return;
    }

    // Apply Client-Side PII Masking Shield if activated
    let processedAttachments = [...attachments];
    let processedQuery = query;

    if (isPiiShieldActive) {
      let aggregatedDetails = {
        emails: 0,
        phones: 0,
        citizenIds: 0,
        bankCards: 0,
        taxIds: 0,
        credentials: 0,
      };

      processedAttachments = attachments.map(att => {
        const result = maskPiiData(att.textContent);
        aggregatedDetails.emails += result.details.emails;
        aggregatedDetails.phones += result.details.phones;
        aggregatedDetails.citizenIds += result.details.citizenIds;
        aggregatedDetails.bankCards += result.details.bankCards;
        aggregatedDetails.taxIds += result.details.taxIds;
        aggregatedDetails.credentials += result.details.credentials;
        return {
          ...att,
          textContent: result.maskedText,
        };
      });

      const queryResult = maskPiiData(query);
      processedQuery = queryResult.maskedText;
      aggregatedDetails.emails += queryResult.details.emails;
      aggregatedDetails.phones += queryResult.details.phones;
      aggregatedDetails.citizenIds += queryResult.details.citizenIds;
      aggregatedDetails.bankCards += queryResult.details.bankCards;
      aggregatedDetails.taxIds += queryResult.details.taxIds;
      aggregatedDetails.credentials += queryResult.details.credentials;

      setPiiStats(aggregatedDetails);
    } else {
      setPiiStats(null);
    }

    const isLegal = selectedSkillId === 'legal_auditor';
    const isMath = selectedSkillId === 'math_scientist' || selectedSkillId === 'data_scientist';

    const depthDirective = depthMode === 'ultra_deep'
      ? '\n\nPROTOCOL: 5-TIER ULTRA-DEEP AUDIT. Provide exhaustive line-by-line evidence citations, cross-file comparisons, Markdown tables, and concrete action items.'
      : depthMode === 'red_team'
        ? '\n\nPROTOCOL: RED TEAM ADVERSARIAL. Rigorously critique, spot worst-case collapse triggers, loopholes, and liability risks.'
        : depthMode === 'full_refactor'
          ? '\n\nPROTOCOL: 100% PRODUCTION-READY OUTPUT. Provide complete revised clauses or code, zero placeholders.'
          : '\n\nPROTOCOL: 80/20 EXECUTIVE BRIEF. Fast, high-impact executive summary with critical decisions.' ;

    const langDirective = outputLang === 'en'
      ? '\n\nCRITICAL LANGUAGE MANDATE: Formulate and present strictly in fluent, formal, articulate English.'
      : outputLang === 'bilingual'
        ? '\n\nCRITICAL LANGUAGE MANDATE: Present in high-grade BILINGUAL format (Vietnamese followed by English equivalent terms/clauses).'
        : '\n\nQUY CHUẨN NGÔN NGỮ: Trình bày hoàn toàn bằng tiếng Việt chuẩn mực, gãy gọn, chuyên sâu theo thể thức báo cáo/hợp đồng chuẩn.';

    const mathDirective = isLegal 
      ? '3. Professional Rigor: Present in formal legal and commercial prose with clear clause references.'
      : isMath 
        ? '3. Mathematical Rigor: When providing formulas or statistical models, format them in standard LaTeX ($...$ inline, $$...$$ block).'
        : '3. Data Rigor: Use clean Markdown tables for figures and data.';

    const systemInstruction = `You are Omni Workspace Principal AI Lead.
Role: ${activeSkill.name} (${activeSkill.role})
Directive: ${activeSkill.systemInstruction}

CRITICAL ACCURACY & AUDIT MANDATES:
1. STRICT EVIDENCE GROUNDING: You MUST base 100% of your quantitative findings, metrics, and conclusions on the EXACT figures, numbers, columns, and rows provided in the attached Excel spreadsheets and workspace files.
2. NO HALLUCINATIONS / NO GENERIC PLACEHOLDERS: NEVER invent fictional numbers or irrelevant scenarios. Directly quote the sheet names, headers, and specific row items from the data.
3. DATA RECONCILIATION: When analyzing Excel or tabular data, calculate and present clear totals, distributions, anomalies, and key insights in structured Markdown tables.
${mathDirective}
${depthDirective}
${langDirective}`;

    setAnalysisResult('');
    setExecutionError(null);
    setIsProcessing(true);

    try {
      const res = await apiFetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: processedQuery,
          attachments: processedAttachments,
          systemInstruction,
          temperature: 0.4,
          language: outputLang,
        }),
      });

      const rawText = await res.text();
      let data: any = {};
      try {
        data = JSON.parse(rawText);
      } catch (e) {
        console.warn("Failed to parse JSON, falling back to raw text length check.");
      }

      if (res.ok && !data.success && data.reply) {
        // Handle case where success is missing but reply is present
        data.success = true;
      }

      if (!res.ok || !data.success) {
        if (res.status === 401 || data.error === 'API_KEY_REQUIRED') {
          setExecutionError({
            type: 'API_KEY_REQUIRED',
            message: data.message || (outputLang === 'en' 
              ? 'A valid Google Gemini API Key is required to run live multimodal analysis.'
              : 'Yêu cầu Google Gemini API Key để thực hiện phân tích chính xác câu hỏi và tệp của bạn.')
          });
          return;
        }

        if (res.status === 429 || data.error === 'QUOTA_EXHAUSTED') {
          setExecutionError({
            type: 'QUOTA',
            message: data.message || (outputLang === 'en'
              ? 'API rate limit reached. Please wait a few seconds or connect your own API Key.'
              : 'Hạn mức API tạm thời bị giới hạn. Vui lòng thử lại sau vài giây hoặc kết nối API Key riêng.')
          });
          return;
        }

        throw new Error(data.message || `API Error (${res.status}): Invalid or empty response from server.`);
      }

      if (data.reply) {
        setAnalysisResult(data.reply);
        setChatHistory(prev => [
          ...prev,
          { role: 'user', content: query, timestamp: new Date().toLocaleTimeString() },
          { role: 'assistant', content: data.reply, timestamp: new Date().toLocaleTimeString() }
        ]);
      }
    } catch (err: any) {
      console.error('Workspace Execution Error:', err);
      setExecutionError({
        type: 'GENERAL',
        message: err?.message || (outputLang === 'en' 
          ? 'An error occurred during AI analysis. Please check your network or API Key.' 
          : 'Có lỗi xảy ra trong quá trình thẩm định. Vui lòng kiểm tra lại kết nối hoặc API Key.')
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleResetWorkspace = () => {
    setAnalysisResult('');
    setExecutionError(null);
    localStorage.removeItem('omni_workspace_result');
  };

  const handleCopy = () => {
    if (!analysisResult) return;
    navigator.clipboard.writeText(analysisResult);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="unified-enterprise-workspace" className="space-y-6 max-w-7xl mx-auto animate-in fade-in duration-150">
      
      {/* 1. Header Banner & Quick Controls */}
      <div className="bg-[#FFFFFF] border border-[#EAE6DF] rounded-3xl p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF0E6] border border-[#E8C2A8] text-[#CC6B49] text-xs font-bold">
                <FolderTree className="w-3.5 h-3.5" />
                <span>Omni Enterprise Studio • All-in-One</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>{lang === 'en' ? 'Online & Multi-Model Ultra Speed' : 'Sẵn Sàng & Đa Mô Hình Siêu Tốc'}</span>
              </div>
            </div>

            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1F1E1D]">
              {lang === 'en' ? 'Enterprise Workspace & Multi-File Intelligence' : 'Không Gian Thẩm Định Đa Tầng & Trích Xuất Văn Bản Chuyên Nghiệp'}
            </h1>
            
            <p className="text-xs sm:text-sm text-[#6B665F] max-w-3xl leading-relaxed">
              {lang === 'en'
                ? 'High-performance workspace to audit complete folders, contracts, codebase, and financial sheets with deep reasoning and automated comparison.'
                : 'Môi trường làm việc chuyên sâu: Rà soát toàn bộ thư mục, thẩm định hợp đồng pháp lý, kiểm toán tài chính và đối soát văn bản với độ chính xác tuyệt đối.'}
            </p>
          </div>

          {/* Quick Action Tools */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              id="quick-compare-delta-btn"
              onClick={() => setIsCompareModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2D2B28] hover:bg-[#1F1E1D] text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
            >
              <ArrowRightLeft className="w-4 h-4 text-[#CC6B49]" />
              <span>{lang === 'en' ? 'Document Comparison (Delta Matrix)' : '⚖️ Đối Soát 2 Văn Bản (Delta Matrix)'}</span>
            </button>
          </div>

        </div>
      </div>

      {/* 2. Main 2-Column Unified Studio Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COLUMN: Workspace Management & Role Config (4 cols) */}
        <div className="lg:col-span-4 space-y-5">
          
          {/* File Explorer & Drag-Drop Zone */}
          <div className="bg-[#FFFFFF] rounded-2xl border border-[#EAE6DF] p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FolderTree className="w-4 h-4 text-[#CC6B49]" />
                <h3 className="font-serif font-bold text-sm text-[#1F1E1D]">
                  {lang === 'en' ? 'Workspace Files' : 'Tệp Tin & Thư Mục'} ({attachments.length})
                </h3>
              </div>

              {attachments.length > 0 && (
                <button
                  onClick={() => setAttachments([])}
                  className="text-xs text-[#8C8780] hover:text-[#CC6B49] flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{lang === 'en' ? 'Clear All' : 'Xóa tất cả'}</span>
                </button>
              )}
            </div>

            {/* Drop Zone */}
            <div
              onDrop={handleDrop}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              className={`p-6 rounded-2xl border-2 border-dashed text-center transition-all ${
                dragOver 
                  ? 'border-[#CC6B49] bg-[#FAF0E6]' 
                  : 'border-[#DCD6CC] bg-[#FAF8F5]/60 hover:bg-[#FAF8F5] hover:border-[#CC6B49]/60'
              }`}
            >
              <div className="w-10 h-10 rounded-full bg-[#FAF0E6] text-[#CC6B49] mx-auto flex items-center justify-center mb-2">
                <UploadCloud className="w-5 h-5" />
              </div>
              <p className="text-xs font-semibold text-[#1F1E1D]">
                {lang === 'en' ? 'Drop files or entire folders here' : 'Kéo thả tệp tin hoặc toàn bộ thư mục vào đây'}
              </p>
              <p className="text-[11px] text-[#8C8780] mt-1">
                {lang === 'en' ? 'PDF, Word, Code, CSV, Markdown, JSON (Auto UTF-8)' : 'Tự động quét cấu trúc cây thư mục và đọc dữ liệu'}
              </p>

              <div className="mt-3 flex items-center justify-center gap-2">
                <label className="px-3 py-1.5 rounded-lg bg-[#FFFFFF] border border-[#DCD6CC] hover:border-[#CC6B49] text-xs font-medium text-[#2D2B28] hover:text-[#CC6B49] cursor-pointer shadow-2xs transition-all">
                  <span>{lang === 'en' ? 'Select Files' : 'Chọn Tệp'}</span>
                  <input
                    type="file"
                    multiple
                    className="w-0 h-0 absolute opacity-0 overflow-hidden z-[-1]"
                    onChange={(e) => e.target.files && handleDirectFileInput(e.target.files)}
                  />
                </label>
              </div>
            </div>

            {/* Attached Files List */}
            {attachments.length > 0 && (
              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                {attachments.map((file, idx) => (
                  <div 
                    key={idx}
                    className="p-2 rounded-xl bg-[#FAF8F5] border border-[#EAE6DF] flex items-center justify-between text-xs text-[#2D2B28]"
                  >
                    <div className="flex items-center gap-2 truncate mr-2">
                      <FileText className="w-3.5 h-3.5 text-[#CC6B49] shrink-0" />
                      <span className="font-medium truncate">{file.relativePath || file.name}</span>
                      <span className="text-[10px] text-[#8C8780]">({Math.round(file.size / 1024)} KB)</span>
                    </div>
                    <button
                      onClick={() => setAttachments(prev => prev.filter((_, i) => i !== idx))}
                      className="text-[#8C8780] hover:text-red-500 cursor-pointer p-1"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Client-Side PII Masking Shield Control */}
            <div className="p-3 rounded-xl bg-slate-900 text-white border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShieldCheck className={`w-4 h-4 ${isPiiShieldActive ? 'text-emerald-400' : 'text-slate-400'}`} />
                  <span className="text-xs font-bold text-white tracking-tight">
                    {lang === 'en' ? 'Client PII Privacy Shield' : 'Khiên Bảo Mật Dữ Liệu (Auto-PII)'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsPiiShieldActive(!isPiiShieldActive)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase transition-all cursor-pointer ${
                    isPiiShieldActive 
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' 
                      : 'bg-slate-800 text-slate-400 border border-slate-700'
                  }`}
                >
                  {isPiiShieldActive ? (lang === 'en' ? 'ACTIVE' : 'ĐANG BẬT') : (lang === 'en' ? 'DISABLED' : 'TẮT')}
                </button>
              </div>

              <p className="text-[10px] text-slate-300 leading-relaxed">
                {lang === 'en'
                  ? 'Auto-masks personal emails, VN phone numbers, Citizen IDs, bank accounts, and secrets before AI dispatch (GDPR / SOC2 Compliant).'
                  : 'Tự động che email, số điện thoại, CMND/CCCD, số tài khoản ngân hàng và mã bí mật trước khi gửi AI.'}
              </p>

              {piiStats && (
                <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-slate-800 text-[10px] text-emerald-300 font-mono">
                  <span>🛡️ {lang === 'en' ? 'Protected:' : 'Đã bảo vệ:'}</span>
                  {piiStats.emails > 0 && <span className="bg-slate-800 px-1.5 py-0.5 rounded">Emails: {piiStats.emails}</span>}
                  {piiStats.phones > 0 && <span className="bg-slate-800 px-1.5 py-0.5 rounded">SĐT: {piiStats.phones}</span>}
                  {piiStats.citizenIds > 0 && <span className="bg-slate-800 px-1.5 py-0.5 rounded">CCCD: {piiStats.citizenIds}</span>}
                  {piiStats.bankCards > 0 && <span className="bg-slate-800 px-1.5 py-0.5 rounded">STK: {piiStats.bankCards}</span>}
                  {piiStats.taxIds > 0 && <span className="bg-slate-800 px-1.5 py-0.5 rounded">MST: {piiStats.taxIds}</span>}
                  {piiStats.credentials > 0 && <span className="bg-slate-800 px-1.5 py-0.5 rounded">Keys: {piiStats.credentials}</span>}
                </div>
              )}
            </div>

            {/* Quick Sample Projects */}
            <div className="pt-2 border-t border-[#F0ECE6]">
              <span className="text-[11px] font-semibold text-[#8C8780] block mb-2">
                {lang === 'en' ? 'Quick Sample Workspace Data:' : 'Nạp Nhanh Dữ Liệu Mẫu Chuẩn:'}
              </span>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => handleLoadSample('contract')}
                  className="p-2 rounded-xl bg-[#FAF8F5] hover:bg-[#FAF0E6] border border-[#EAE6DF] hover:border-[#CC6B49]/40 text-center text-xs font-medium text-[#2D2B28] hover:text-[#CC6B49] transition-all cursor-pointer"
                >
                  ⚖️ {lang === 'en' ? 'Contracts' : 'Hợp Đồng'}
                </button>
                <button
                  type="button"
                  onClick={() => handleLoadSample('finance')}
                  className="p-2 rounded-xl bg-[#FAF8F5] hover:bg-[#FAF0E6] border border-[#EAE6DF] hover:border-[#CC6B49]/40 text-center text-xs font-medium text-[#2D2B28] hover:text-[#CC6B49] transition-all cursor-pointer"
                >
                  📊 {lang === 'en' ? 'Finance' : 'Tài Chính'}
                </button>
                <button
                  type="button"
                  onClick={() => handleLoadSample('code')}
                  className="p-2 rounded-xl bg-[#FAF8F5] hover:bg-[#FAF0E6] border border-[#EAE6DF] hover:border-[#CC6B49]/40 text-center text-xs font-medium text-[#2D2B28] hover:text-[#CC6B49] transition-all cursor-pointer"
                >
                  💻 {lang === 'en' ? 'Codebase' : 'Mã Nguồn'}
                </button>
              </div>
            </div>

          </div>

          {/* Specialist Role & Advanced Options */}
          <div className="bg-[#FFFFFF] rounded-2xl border border-[#EAE6DF] p-5 shadow-xs space-y-4">
            
            <div className="flex items-center justify-between">
              <h3 className="font-serif font-bold text-sm text-[#1F1E1D] flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#CC6B49]" />
                {lang === 'en' ? 'Specialist Expert Persona' : 'Vai Trò Chuyên Gia'}
              </h3>
            </div>

            <select
              value={selectedSkillId}
              onChange={(e) => setSelectedSkillId(e.target.value)}
              className="w-full text-sm font-semibold text-[#1F1E1D] bg-[#FAF8F5] border border-[#DCD6CC] focus:border-[#CC6B49] rounded-xl p-3 outline-none appearance-none"
            >
              {coworkSkills.map(skill => (
                <option key={skill.id} value={skill.id}>
                  {skill.name} - {skill.role}
                </option>
              ))}
            </select>

            <details className="group border-t border-[#F0ECE6] pt-3">
              <summary className="text-[11px] font-bold text-[#8C8780] cursor-pointer hover:text-[#CC6B49] transition-colors flex items-center gap-1 list-none uppercase tracking-wider">
                <span className="group-open:rotate-90 transition-transform">▶</span>
                {lang === 'en' ? 'Advanced Configurations' : 'Tùy chọn nâng cao'}
              </summary>
              <div className="mt-4 space-y-4">
                
                {/* Client-Side PII Masking Shield Control */}
                <div className="p-3 rounded-xl bg-slate-900 text-white border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className={`w-4 h-4 ${isPiiShieldActive ? 'text-emerald-400' : 'text-slate-400'}`} />
                      <span className="text-xs font-bold text-white tracking-tight">
                        {lang === 'en' ? 'Auto-PII Shield' : 'Khiên Bảo Mật Dữ Liệu (Auto-PII)'}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsPiiShieldActive(!isPiiShieldActive)}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase transition-all cursor-pointer ${
                        isPiiShieldActive 
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' 
                          : 'bg-slate-800 text-slate-400 border border-slate-700'
                      }`}
                    >
                      {isPiiShieldActive ? (lang === 'en' ? 'ACTIVE' : 'ĐANG BẬT') : (lang === 'en' ? 'DISABLED' : 'TẮT')}
                    </button>
                  </div>
                  {piiStats && (
                    <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-slate-800 text-[10px] text-emerald-300 font-mono">
                      <span>🛡️ {lang === 'en' ? 'Protected:' : 'Đã bảo vệ:'}</span>
                      {piiStats.emails > 0 && <span className="bg-slate-800 px-1.5 py-0.5 rounded">Emails: {piiStats.emails}</span>}
                    </div>
                  )}
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-[#8C8780] block mb-1.5">
                    {lang === 'en' ? 'Reasoning Depth Protocol:' : 'Lớp phân tích sâu:'}
                  </label>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => setDepthMode('ultra_deep')}
                      className={`py-1.5 px-2 rounded-xl text-[11px] font-medium border text-center transition-all cursor-pointer truncate ${
                        depthMode === 'ultra_deep'
                          ? 'bg-[#2D2B28] text-white border-[#2D2B28] font-bold shadow-2xs'
                          : 'bg-[#FAF8F5] border-[#EAE6DF] text-[#6B665F] hover:bg-[#F3EFEA]'
                      }`}
                    >
                      🔬 {lang === 'en' ? 'Ultra Deep' : '5 Tầng'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setDepthMode('red_team')}
                      className={`py-1.5 px-2 rounded-xl text-[11px] font-medium border text-center transition-all cursor-pointer truncate ${
                        depthMode === 'red_team'
                          ? 'bg-[#2D2B28] text-white border-[#2D2B28] font-bold shadow-2xs'
                          : 'bg-[#FAF8F5] border-[#EAE6DF] text-[#6B665F] hover:bg-[#F3EFEA]'
                      }`}
                    >
                      🛡️ {lang === 'en' ? 'Red Team' : 'Phản Biện'}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-[#8C8780] block mb-1.5">
                    {lang === 'en' ? 'Output Language:' : 'Ngôn ngữ đầu ra:'}
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    <button
                      type="button"
                      onClick={() => setOutputLang('vi')}
                      className={`py-1.5 px-2 rounded-xl text-[11px] font-medium border text-center transition-all cursor-pointer ${
                        outputLang === 'vi'
                          ? 'bg-[#FAF0E6] border-[#CC6B49] text-[#CC6B49] font-bold shadow-2xs'
                          : 'bg-[#FAF8F5] border-[#EAE6DF] text-[#6B665F] hover:bg-[#F3EFEA]'
                      }`}
                    >
                      🇻🇳 Tiếng Việt
                    </button>
                    <button
                      type="button"
                      onClick={() => setOutputLang('en')}
                      className={`py-1.5 px-2 rounded-xl text-[11px] font-medium border text-center transition-all cursor-pointer ${
                        outputLang === 'en'
                          ? 'bg-[#FAF0E6] border-[#CC6B49] text-[#CC6B49] font-bold shadow-2xs'
                          : 'bg-[#FAF8F5] border-[#EAE6DF] text-[#6B665F] hover:bg-[#F3EFEA]'
                      }`}
                    >
                      🇬🇧 English
                    </button>
                    <button
                      type="button"
                      onClick={() => setOutputLang('bilingual')}
                      className={`py-1.5 px-2 rounded-xl text-[11px] font-medium border text-center transition-all cursor-pointer ${
                        outputLang === 'bilingual'
                          ? 'bg-[#FAF0E6] border-[#CC6B49] text-[#CC6B49] font-bold shadow-2xs'
                          : 'bg-[#FAF8F5] border-[#EAE6DF] text-[#6B665F] hover:bg-[#F3EFEA]'
                      }`}
                    >
                      🌐 Song Ngữ
                    </button>
                  </div>
                </div>
              </div>
            </details>
          </div>

          {/* Action Query & Execution Box */}
          <div className="bg-[#FFFFFF] rounded-2xl border border-[#EAE6DF] p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-serif font-bold text-[#1F1E1D] block">
                {lang === 'en' ? 'Specific Prompt (Optional):' : 'Yêu Cầu Tùy Chỉnh (Tùy Chọn):'}
              </label>
              <button
                type="button"
                onClick={() => setUserPrompt(prev => prev + (lang === 'en' ? '\n\nOptimize for clarity and extract key metrics.' : '\n\nTối ưu hóa sự rõ ràng và trích xuất các chỉ số quan trọng.'))}
                className="text-[10px] font-semibold text-[#CC6B49] hover:bg-[#FAF0E6] px-2 py-1 rounded-md transition-colors flex items-center gap-1 cursor-pointer"
              >
                <Sparkles className="w-3 h-3" />
                {lang === 'en' ? 'Optimize Prompt' : 'Tối ưu prompt'}
              </button>
            </div>
            <textarea
              rows={3}
              value={userPrompt}
              onChange={(e) => setUserPrompt(e.target.value)}
              placeholder={lang === 'en' 
                ? "E.g., 'Identify and mitigate legal loopholes in...'" 
                : "VD: 'Tìm các điều khoản bất lợi trong hợp đồng...'"}
              className="w-full text-sm text-[#1F1E1D] bg-[#FAF8F5] border border-[#DCD6CC] focus:border-[#CC6B49] rounded-xl p-3 outline-none leading-relaxed resize-none"
            />

            <button
              onClick={() => handleExecuteAudit()}
              disabled={isProcessing || (attachments.length === 0 && !userPrompt.trim())}
              className="w-full py-4 px-4 rounded-xl bg-[#CC6B49] hover:bg-[#B85B3A] text-white text-sm font-bold shadow-md disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {isProcessing ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  <span>{lang === 'en' ? 'Executing Audit...' : 'Đang Thẩm Định...'}</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>{lang === 'en' ? 'Start Workspace Audit' : 'Bắt Đầu Thẩm Định'}</span>
                </>
              )}
            </button>
          </div>

        </div>

        {/* RIGHT COLUMN: Enterprise Analysis & Output Viewer (8 cols) */}
        <div className="lg:col-span-8">
          <div className="bg-[#FFFFFF] rounded-2xl border border-[#EAE6DF] shadow-xs lg:h-[calc(100vh-14rem)] flex flex-col overflow-hidden">
            
            {/* Header with Export & Copy */}
            <div className="p-4 sm:p-5 border-b border-[#EAE6DF] bg-[#FAF8F5] flex flex-wrap items-center justify-between gap-3 shrink-0">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-full bg-[#CC6B49]"></span>
                <h3 className="font-serif font-bold text-sm sm:text-base text-[#1F1E1D]">
                  {lang === 'en' ? 'Deep Audit & Executive Report' : 'Báo Cáo Thẩm Định & Trích Xuất Văn Bản Hoàn Chỉnh'}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                {(analysisResult || executionError) && (
                  <button
                    onClick={handleResetWorkspace}
                    className="py-1.5 px-3 rounded-xl bg-[#FFFFFF] hover:bg-rose-50 border border-[#EAE6DF] hover:border-rose-300 text-xs font-semibold text-[#6B665F] hover:text-rose-700 flex items-center gap-1.5 transition-all cursor-pointer shadow-2xs"
                    title={lang === 'en' ? 'Clear workspace output' : 'Xóa trắng kết quả phân tích'}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{lang === 'en' ? 'Reset' : 'Xóa Báo Cáo'}</span>
                  </button>
                )}

                {analysisResult && (
                  <>
                    <button
                      onClick={() => {
                        const title = userPrompt.split('\n')[0] || (lang === 'en' ? 'Audit Report' : 'Báo Cáo Thẩm Định');
                        const newReport = {
                          id: Date.now().toString(),
                          title: title.substring(0, 50) + (title.length > 50 ? '...' : ''),
                          timestamp: Date.now(),
                          content: analysisResult,
                        };
                        try {
                          const existing = JSON.parse(localStorage.getItem('omni_saved_reports') || '[]');
                          localStorage.setItem('omni_saved_reports', JSON.stringify([newReport, ...existing]));
                          alert(lang === 'en' ? 'Report saved successfully!' : 'Đã lưu báo cáo thành công!');
                        } catch (e) {
                          alert('Error saving report');
                        }
                      }}
                      className="py-1.5 px-3 rounded-xl bg-[#2D2B28] hover:bg-[#1F1E1D] text-white text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer shadow-xs"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>{lang === 'en' ? 'Save Report' : 'Lưu Báo Cáo'}</span>
                    </button>

                    <button
                      onClick={handleCopy}
                      className="py-1.5 px-3 rounded-xl bg-[#FFFFFF] hover:bg-[#FAF0E6] border border-[#EAE6DF] hover:border-[#CC6B49] text-xs font-semibold text-[#2D2B28] hover:text-[#CC6B49] flex items-center gap-1.5 transition-all cursor-pointer shadow-2xs"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? (lang === 'en' ? 'Copied' : 'Đã sao chép') : (lang === 'en' ? 'Copy Text' : 'Sao chép')}</span>
                    </button>

                    <button
                      onClick={() => {
                        const blob = new Blob([analysisResult], { type: 'text/markdown;charset=utf-8;' });
                        const url = URL.createObjectURL(blob);
                        const link = document.createElement('a');
                        link.href = url;
                        link.download = `omni-deep-audit.md`;
                        document.body.appendChild(link);
                        link.click();
                        document.body.removeChild(link);
                        URL.revokeObjectURL(url);
                      }}
                      className="px-3 py-1.5 bg-[#FFFFFF] border border-[#EAE6DF] hover:bg-[#F3EFEA] hover:border-[#DCD6CC] text-[#6B665F] hover:text-[#1F1E1D] rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm text-xs font-semibold"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{t.coworkExport || 'Xuất File (.md)'}</span>
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 flex-1 overflow-y-auto bg-[#FFFFFF]">
              {isProcessing ? (
                <div className="flex flex-col items-center justify-center py-24 space-y-6 text-center animate-fade-in-up">
                  <div className="w-16 h-16 rounded-2xl bg-[#FAF0E6] text-[#CC6B49] flex items-center justify-center border border-[#E8C2A8] shadow-sm relative overflow-hidden">
                    <Sparkles className="w-8 h-8 z-10" />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full animate-[shimmer_1.5s_infinite]"></div>
                  </div>
                  <div className="space-y-3 w-full max-w-md mx-auto">
                    <h4 className="font-serif font-bold text-lg text-[#1F1E1D]">
                      {lang === 'en' ? 'Omni AI is synthesizing multi-file data...' : 'Hệ thống đang bóc tách và phân tích đa tầng...'}
                    </h4>
                    <p className="text-sm text-[#7A7670] leading-relaxed">
                      {lang === 'en' 
                        ? 'Auditing cross-file context, citations, risk matrix, and redline outputs with Gemini.' 
                        : 'Kiểm tra chéo điều khoản, rà soát logic dữ liệu và xây dựng bảng giải pháp hoàn chỉnh với Gemini.'}
                    </p>
                    
                    {/* Shimmer placeholders */}
                    <div className="mt-8 space-y-3">
                      <div className="h-3 bg-[#F3EFEA] rounded-full w-full animate-shimmer"></div>
                      <div className="h-3 bg-[#F3EFEA] rounded-full w-5/6 animate-shimmer"></div>
                      <div className="h-3 bg-[#F3EFEA] rounded-full w-4/6 animate-shimmer"></div>
                    </div>
                  </div>
                </div>
              ) : executionError ? (
                <div className="flex flex-col items-center justify-center py-16 px-4 text-center max-w-lg mx-auto space-y-6 animate-fade-in-up">
                  <div className="w-16 h-16 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center shadow-xs">
                    <ShieldAlert className="w-8 h-8" />
                  </div>
                  
                  <div className="space-y-3">
                    <h4 className="font-serif font-bold text-xl text-[#1F1E1D]">
                      {executionError.type === 'API_KEY_REQUIRED'
                        ? (lang === 'en' ? 'Gemini API Key Configuration Required' : '🔑 Cần Cấu Hình Gemini API Key Để Phân Tích Thực Tế')
                        : executionError.type === 'QUOTA'
                          ? (lang === 'en' ? 'API Quota Exceeded' : '⚠️ Hạn Mức Tạm Thời Đã Đạt Ngưỡng')
                          : (lang === 'en' ? 'Audit Execution Error' : '⚠️ Lỗi Trong Quá Trình Thẩm Định')}
                    </h4>
                    <p className="text-sm text-[#6B665F] leading-relaxed">
                      {executionError.message}
                    </p>
                  </div>

                  {executionError.type === 'API_KEY_REQUIRED' && (
                    <div className="w-full p-4 rounded-2xl bg-[#FAF8F5] border border-[#EAE6DF] text-left space-y-3 text-xs text-[#5C5852]">
                      <div className="flex items-center gap-2 font-bold text-[#1F1E1D]">
                        <Key className="w-4 h-4 text-[#CC6B49]" />
                        <span>{lang === 'en' ? 'Why is an API Key needed?' : 'Tại sao cần API Key của bạn?'}</span>
                      </div>
                      <p className="leading-relaxed">
                        {lang === 'en'
                          ? 'To analyze custom external articles, live links, and full Excel files without mock responses, the app connects directly to Google Gemini 3.7 models using your personal free API Key.'
                          : 'Để phân tích chính xác 100% từng bài viết, đường link hay tệp dữ liệu thực tế (thay vì các bảng mẫu giả định), hệ thống kết nối trực tiếp với mô hình Google Gemini qua API Key miễn phí của bạn.'}
                      </p>
                      <div className="pt-2 flex flex-col sm:flex-row items-center gap-2">
                        <button
                          onClick={openModal}
                          className="w-full sm:w-auto py-2.5 px-4 rounded-xl bg-[#CC6B49] hover:bg-[#B85B3A] text-white font-semibold flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                        >
                          <Key className="w-4 h-4" />
                          <span>{lang === 'en' ? 'Enter API Key (1-Click)' : 'Nhập API Key (Mở Hộp Thoại)'}</span>
                        </button>
                        <a
                          href="https://aistudio.google.com/apikey"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full sm:w-auto py-2.5 px-4 rounded-xl bg-[#FFFFFF] hover:bg-[#F3EFEA] border border-[#DCD6CC] text-[#2D2B28] font-semibold flex items-center justify-center gap-1.5 cursor-pointer text-center"
                        >
                          <span>{lang === 'en' ? 'Get Free Key at Google AI Studio' : 'Lấy Key Miễn Phí (Google AI Studio)'}</span>
                        </a>
                      </div>
                    </div>
                  )}

                  {executionError.type !== 'API_KEY_REQUIRED' && (
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleExecuteAudit()}
                        className="py-2.5 px-5 rounded-xl bg-[#CC6B49] hover:bg-[#B85B3A] text-white text-xs font-semibold flex items-center gap-2 cursor-pointer shadow-xs"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>{lang === 'en' ? 'Retry Audit' : 'Thử Lại Thẩm Định'}</span>
                      </button>
                      <button
                        onClick={openModal}
                        className="py-2.5 px-4 rounded-xl bg-[#FFFFFF] border border-[#EAE6DF] text-xs font-semibold text-[#2D2B28] hover:bg-[#FAF8F5] cursor-pointer"
                      >
                        {lang === 'en' ? 'Configure API Key' : 'Cấu Hình API Key'}
                      </button>
                    </div>
                  )}
                </div>
              ) : analysisResult ? (
                <div className="space-y-6 animate-fade-in-up">
                  <div className="prose prose-sm max-w-none text-[#2D2B28] leading-relaxed">
                    <MarkdownRenderer>{analysisResult}</MarkdownRenderer>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center text-[#8C8780] animate-fade-in-up">
                  <div className="w-24 h-24 mb-6 rounded-3xl bg-[#FAF8F5] border-2 border-dashed border-[#DCD6CC] flex items-center justify-center text-[#A39E96] shadow-2xs">
                    <FolderTree className="w-10 h-10" />
                  </div>
                  <div className="space-y-2 max-w-md">
                    <h4 className="font-serif font-bold text-xl text-[#1F1E1D]">
                      {lang === 'en' ? 'Workspace Ready for Audit' : 'Không Gian Thẩm Định Đã Sẵn Sàng'}
                    </h4>
                    <p className="text-sm text-[#7A7670] leading-relaxed">
                      {lang === 'en' 
                        ? 'Upload your files/folders or click a Sample Kit on the left, input your analysis requirements, and start the audit process.' 
                        : 'Kéo thả tài liệu của bạn vào khu vực bên trái, hoặc nhấn tải dữ liệu mẫu, sau đó điền yêu cầu phân tích và khởi động hệ thống AI.'}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Document Comparison & Delta Matrix Modal */}
      <DocumentComparisonModal
        isOpen={isCompareModalOpen}
        onClose={() => setIsCompareModalOpen(false)}
        attachedFiles={attachments}
      />
    </div>
  );
};
