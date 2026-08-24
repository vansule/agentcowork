import React, { useState } from 'react';
import { 
  Wand2, 
  Sparkles, 
  Loader2, 
  Copy, 
  Check, 
  Play, 
  ShieldAlert, 
  CheckCircle2, 
  ArrowRight,
  Zap,
  Sliders
} from 'lucide-react';
import { MarkdownRenderer } from './MarkdownRenderer';
import confetti from 'canvas-confetti';
import { PromptEnhanceResult } from '../types';
import { apiFetch } from '../utils/apiClient';
import { useLanguage } from '../context/LanguageContext';

interface PromptAlchemistProps {
  onRunPromptDirectly: (prompt: string, title?: string) => void;
}

const SAMPLE_RAW_PROMPTS_VI = [
  { raw: 'Viết email từ chối ứng viên phỏng vấn trượt nhưng giữ được thiện cảm.', goal: 'Ứng viên cảm thấy được tôn trọng, muốn ứng tuyển lại trong tương lai' },
  { raw: 'Tóm tắt bài phân tích thị trường chứng khoán hôm nay.', goal: 'Trích xuất đúng các cổ phiếu dẫn dắt và chỉ số rủi ro vĩ mô mà không dài dòng' },
  { raw: 'Viết bài đăng LinkedIn chia sẻ kinh nghiệm quản lý đội ngũ từ xa.', goal: 'Có cấu trúc Hook mạnh, bài học thực tế, không dùng từ sáo rỗng AI' },
  { raw: 'Tạo kế hoạch ăn kiêng giảm 3kg trong 1 tháng.', goal: 'Cân bằng macro, dùng nguyên liệu Việt Nam dễ mua, an toàn cho người đau dạ dày' }
];

const SAMPLE_RAW_PROMPTS_EN = [
  { raw: 'Draft a polite candidate rejection email that preserves strong goodwill.', goal: 'Candidate feels valued and eager to reapply for future openings' },
  { raw: 'Summarize today\'s equity market intelligence report.', goal: 'Extract sector leaders and macroeconomic risk indicators without fluff' },
  { raw: 'Write a LinkedIn thought-leadership post on managing distributed engineering teams.', goal: 'Strong narrative hook, actionable playbook, zero generic corporate AI buzzwords' },
  { raw: 'Formulate a 4-week executive meal and workout plan for sustainable weight loss.', goal: 'Macro-balanced, easily accessible ingredients, optimized for busy professionals' }
];

export const PromptAlchemist: React.FC<PromptAlchemistProps> = ({ onRunPromptDirectly }) => {
  const { lang, t } = useLanguage();
  const samplePrompts = lang === 'en' ? SAMPLE_RAW_PROMPTS_EN : SAMPLE_RAW_PROMPTS_VI;

  const [rawPrompt, setRawPrompt] = useState('');
  const [goal, setGoal] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<PromptEnhanceResult | null>(null);
  const [copiedEnhanced, setCopiedEnhanced] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Live execute state
  const [isRunningEnhanced, setIsRunningEnhanced] = useState(false);
  const [enhancedOutput, setEnhancedOutput] = useState<string | null>(null);

  const handleEnhance = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!rawPrompt.trim()) return;

    setIsLoading(true);
    setErrorMsg(null);
    setResult(null);
    setEnhancedOutput(null);

    try {
      const res = await apiFetch('/api/gemini/enhance-prompt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rawPrompt, goal, language: lang })
      });

      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || (lang === 'en' ? 'Error enhancing prompt' : 'Lỗi khi tối ưu prompt'));
      }

      setResult({
        enhancedPrompt: data.enhancedPrompt,
        techniquesApplied: data.techniquesApplied || [],
        whyItIsSuperior: data.whyItIsSuperior || '',
        recommendedSystemInstruction: data.recommendedSystemInstruction
      });

      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.7 }
        });
      } catch (err) {}
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || (lang === 'en' ? 'Unable to enhance prompt at this moment.' : 'Không thể nâng cấp prompt lúc này.'));
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyEnhanced = () => {
    if (!result) return;
    navigator.clipboard.writeText(result.enhancedPrompt);
    setCopiedEnhanced(true);
    setTimeout(() => setCopiedEnhanced(false), 2000);
  };

  const handleRunEnhancedDirect = async () => {
    if (!result) return;
    setIsRunningEnhanced(true);
    setEnhancedOutput(null);
    try {
      const res = await apiFetch('/api/gemini/run-tip', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: result.enhancedPrompt,
          systemInstruction: result.recommendedSystemInstruction,
          language: lang
        })
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || (lang === 'en' ? 'Error running prompt' : 'Lỗi khi chạy prompt'));
      }
      setEnhancedOutput(data.result);
    } catch (err: any) {
      console.error(err);
      setEnhancedOutput(`${lang === 'en' ? 'Error' : 'Lỗi'}: ${err.message}`);
    } finally {
      setIsRunningEnhanced(false);
    }
  };

  return (
    <div id="prompt-alchemist-container" className="max-w-4xl mx-auto space-y-8 py-2">
      
      {/* Header */}
      <div id="alchemist-header-card" className="bg-gradient-to-br from-violet-950 via-purple-900 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-violet-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/20 border border-violet-400/30 text-violet-200 text-xs font-semibold">
            <Wand2 className="w-3.5 h-3.5 text-violet-300" />
            <span>Prompt Alchemist Engine</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-serif">
            {t.alchemistTitle}
          </h1>
          <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
            {t.alchemistSubtitle}
          </p>
        </div>
      </div>

      {/* Preset Raw Samples */}
      <div id="alchemist-samples-panel" className="space-y-2">
        <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
          {t.alchemistSamplePresets}
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {samplePrompts.map((sample, idx) => (
            <button
              key={idx}
              id={`alchemist-sample-btn-${idx}`}
              onClick={() => {
                setRawPrompt(sample.raw);
                setGoal(sample.goal);
              }}
              className="text-left text-xs p-3 rounded-xl bg-white hover:bg-violet-50/70 border border-slate-200 hover:border-violet-300 transition-all shadow-2xs group cursor-pointer"
            >
              <p className="font-semibold text-slate-900 group-hover:text-violet-700 line-clamp-1">
                "{sample.raw}"
              </p>
              <p className="text-[11px] text-slate-500 mt-1 line-clamp-1">
                🎯 {sample.goal}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleEnhance} id="alchemist-input-form" className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-800">
            {t.alchemistRawLabel} <span className="text-rose-500">*</span>
          </label>
          <textarea
            id="raw-prompt-input"
            rows={3}
            required
            value={rawPrompt}
            onChange={(e) => setRawPrompt(e.target.value)}
            placeholder={t.alchemistRawPlaceholder}
            className="w-full text-xs text-slate-900 bg-slate-50 rounded-xl border border-slate-300 p-3 focus:bg-white focus:border-violet-500 focus:ring-1 focus:ring-violet-500 outline-none leading-relaxed resize-y"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-800">
            {t.alchemistGoalLabel}
          </label>
          <input
            id="raw-goal-input"
            type="text"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            placeholder={t.alchemistGoalPlaceholder}
            className="w-full text-xs text-slate-900 bg-slate-50 rounded-xl border border-slate-300 p-3 focus:bg-white focus:border-violet-500 focus:ring-1 focus:ring-violet-500 outline-none"
          />
        </div>

        <div className="pt-2 flex justify-end">
          <button
            id="alchemist-submit-btn"
            type="submit"
            disabled={isLoading || !rawPrompt.trim()}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white font-semibold text-xs shadow-md shadow-violet-500/20 disabled:opacity-50 transition-all cursor-pointer"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{t.alchemistEnhancingBtn}</span>
              </>
            ) : (
              <>
                <Wand2 className="w-4 h-4" />
                <span>{t.alchemistEnhanceBtn}</span>
              </>
            )}
          </button>
        </div>
      </form>

      {errorMsg && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700">
          {errorMsg}
        </div>
      )}

      {/* Enhancement Result */}
      {result && (
        <div id="alchemist-result-card" className="bg-white rounded-2xl p-6 border-2 border-violet-200/80 shadow-lg space-y-6 animate-in fade-in duration-300">
          
          {/* Header */}
          <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-violet-50 text-violet-700 border border-violet-200">
                  {lang === 'en' ? 'Enhanced Master Prompt' : 'Master Prompt Đã Nâng Cấp'}
                </span>
                <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                  {lang === 'en' ? '10x Performance' : 'Hiệu Suất x10'}
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 font-serif">
                {lang === 'en' ? 'Optimized Spec for Gemini 3.7' : 'Phiên Bản Hoàn Hảo Cho Gemini 3.7'}
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <button
                id="copy-enhanced-btn"
                onClick={handleCopyEnhanced}
                className="flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
              >
                {copiedEnhanced ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700">{lang === 'en' ? 'Copied' : 'Đã chép'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{t.alchemistCopy}</span>
                  </>
                )}
              </button>

              <button
                id="run-enhanced-btn"
                onClick={handleRunEnhancedDirect}
                disabled={isRunningEnhanced}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
              >
                {isRunningEnhanced ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>{lang === 'en' ? 'Running...' : 'Đang chạy...'}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>{t.alchemistRun}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Techniques Applied Pills */}
          {result.techniquesApplied.length > 0 && (
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                {t.alchemistTechniques}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {result.techniquesApplied.map((tech, idx) => (
                  <span key={idx} className="text-xs bg-violet-50 text-violet-800 border border-violet-200/70 px-2.5 py-0.5 rounded-md font-medium">
                    ✨ {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Enhanced Prompt Textarea */}
          <div className="space-y-1.5">
            <span className="text-xs font-bold text-slate-900">
              {lang === 'en' ? 'Master Prompt Body:' : 'Nội dung Master Prompt:'}
            </span>
            <div className="p-4 rounded-xl bg-slate-900 text-slate-100 text-xs font-mono leading-relaxed max-h-80 overflow-y-auto whitespace-pre-wrap border border-slate-800">
              {result.enhancedPrompt}
            </div>
          </div>

          {/* Why Superior */}
          <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200/80 text-xs text-emerald-950 space-y-1">
            <div className="font-bold flex items-center gap-1.5 text-emerald-900">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              {t.alchemistWhySuperior}
            </div>
            <p className="leading-relaxed font-medium">{result.whyItIsSuperior}</p>
          </div>

          {/* Live Execution Output if Run */}
          {enhancedOutput && (
            <div id="alchemist-output-card" className="p-5 rounded-2xl bg-white border-2 border-violet-200 shadow-md space-y-3">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                <Sparkles className="w-4 h-4 text-violet-600" />
                <span className="text-xs font-bold text-slate-900">
                  {lang === 'en' ? 'Empirical Execution from Gemini 3.7:' : 'Kết Quả Thực Nghiệm Từ Gemini 3.7:'}
                </span>
              </div>
              <div className="text-xs text-slate-800 leading-relaxed max-h-96 overflow-y-auto space-y-2">
                <MarkdownRenderer>{enhancedOutput}</MarkdownRenderer>
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
};
