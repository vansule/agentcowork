import React, { useState } from 'react';
import { 
  Lightbulb, 
  Sparkles, 
  Loader2, 
  ArrowRight, 
  Check, 
  Bookmark, 
  Play, 
  Zap, 
  Sliders, 
  RotateCcw, 
  Tag 
} from 'lucide-react';
import { MarkdownRenderer } from './MarkdownRenderer';
import confetti from 'canvas-confetti';
import { GeminiTip } from '../types';
import { apiFetch } from '../utils/apiClient';
import { useLanguage } from '../context/LanguageContext';

interface AiSecretTipGeneratorProps {
  onAddCustomTip: (tip: GeminiTip) => void;
  onOpenTipModal: (tip: GeminiTip) => void;
}

const PRESET_TOPICS_VI = [
  { label: '🧑‍💻 Kỹ sư phần mềm: Tối ưu Big-O & Debug ngầm', topic: 'Kỹ sư phần mềm', goal: 'Truy quét lỗi race condition và tối ưu hóa bộ nhớ RAM/CPU' },
  { label: '📊 Giám đốc Marketing: Đột phá tỷ lệ chuyển đổi ROI', topic: 'Giám đốc Marketing B2B', goal: 'Xây dựng phễu chuyển đổi tự động với chi phí CAC giảm 50%' },
  { label: '🎓 Học viên IELTS: Phản xạ Speaking 8.0 tự nhiên', topic: 'Luyện thi IELTS', goal: 'Mô phỏng giám khảo bản xứ sửa lỗi phát âm và nâng cấp từ vựng C1/C2' },
  { label: '💰 Quản lý tài chính cá nhân: Bẫy chi tiêu vi mô', topic: 'Tài chính gia đình & Đầu tư', goal: 'Triệt tiêu rò rỉ dòng tiền và mô phỏng danh mục sinh lời tự động' },
  { label: '🧘 Sức khỏe & Giấc ngủ: Tối ưu nhịp sinh học', topic: 'Sức khỏe & Biohacking', goal: 'Lập phác đồ tối ưu hóa giấc ngủ sâu và giảm cortisol căng thẳng' },
];

const PRESET_TOPICS_EN = [
  { label: '🧑‍💻 Senior Architect: Distributed Systems & Concurrency', topic: 'Principal Software Engineer', goal: 'Eliminate race conditions, isolate distributed deadlocks, and optimize p99 latency' },
  { label: '📊 VP of Growth: B2B Pipeline & CAC Reduction', topic: 'B2B Growth Director', goal: 'Construct autonomous acquisition funnels that reduce customer acquisition cost by 45%' },
  { label: '🎓 Global Executive: Cross-Border Negotiation', topic: 'International Business Executive', goal: 'Simulate high-stakes deal negotiations with adversarial cognitive game theory' },
  { label: '💰 Portfolio Manager: Quantitative Risk Assessment', topic: 'Wealth & Asset Allocation', goal: 'Detect macro tail-risk factors and construct dynamic hedge allocations' },
  { label: '🧘 Peak Performance: Circadian & Cognitive Energy', topic: 'Biohacking & Focus Optimization', goal: 'Design personalized protocol to eliminate brain fog and sustain deep work cycles' },
];

export const AiSecretTipGenerator: React.FC<AiSecretTipGeneratorProps> = ({
  onAddCustomTip,
  onOpenTipModal
}) => {
  const { lang, t } = useLanguage();
  const [jobOrTopic, setJobOrTopic] = useState('');
  const [targetGoal, setTargetGoal] = useState('');
  const [difficulty, setDifficulty] = useState<'intermediate' | 'advanced' | 'mastery'>('mastery');
  const [isLoading, setIsLoading] = useState(false);
  const [generatedTip, setGeneratedTip] = useState<GeminiTip | null>(null);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const presets = lang === 'en' ? PRESET_TOPICS_EN : PRESET_TOPICS_VI;

  const handleGenerate = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!jobOrTopic.trim()) return;

    setIsLoading(true);
    setErrorMsg(null);
    setSavedSuccess(false);
    setGeneratedTip(null);

    try {
      const res = await apiFetch('/api/gemini/generate-secret-tip', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobOrTopic,
          targetGoal,
          difficulty,
          language: lang,
        })
      });

      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || (lang === 'en' ? 'Error generating custom strategy from Gemini' : 'Lỗi khi tạo tip từ Gemini'));
      }

      const raw = data.tip;
      const formattedTip: GeminiTip = {
        id: raw.id || `custom-${Date.now()}`,
        title: raw.title || (lang === 'en' ? 'Bespoke Omni Strategy' : 'Bí Quyết Gemini May Đo Độc Bản'),
        tagline: raw.tagline || (lang === 'en' ? 'Custom architectural solution crafted for your objective' : 'Giải pháp đột phá may đo riêng cho bài toán của bạn'),
        category: (raw.category as any) || 'work',
        difficulty: (raw.difficulty as any) || difficulty,
        secretAdvantage: raw.secretAdvantage || (lang === 'en' ? 'Deeply specialized prompt physics.' : 'Tối ưu hóa sâu cho ngữ cảnh chuyên biệt.'),
        mechanism: 'AI-Synthesized Custom Prompt Architecture with Adaptive Dynamic Context.',
        promptTemplate: raw.promptTemplate || '',
        variables: raw.variables || [],
        sampleOutputDemo: raw.sampleOutputDemo || '',
        howToUse: raw.howItWorks || (lang === 'en' ? ['Fill variables', 'Submit to Gemini engine'] : ['Điền thông tin biến số', 'Gửi lệnh vào Gemini']),
        followUpTricks: raw.followUpTricks || [],
        tags: [lang === 'en' ? 'Custom Strategy' : 'May đo AI', lang === 'en' ? 'Unique' : 'Độc bản', jobOrTopic.slice(0, 15)],
        icon: 'Sparkles',
        isFeatured: true,
        rating: 5.0,
        votesCount: 1
      };

      setGeneratedTip(formattedTip);
      try {
        confetti({
          particleCount: 70,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {}
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || (lang === 'en' ? 'Unable to generate strategy at this time.' : 'Không thể tạo bí quyết lúc này.'));
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveToLibrary = () => {
    if (!generatedTip) return;
    onAddCustomTip(generatedTip);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div id="ai-secret-generator-container" className="max-w-4xl mx-auto space-y-8 py-2">
      
      {/* Header Banner */}
      <div id="ai-secret-banner" className="bg-gradient-to-br from-indigo-900 via-blue-900 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-semibold">
            <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
            <span>AI Bespoke Strategy Studio</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-serif">
            {t.generateTitle}
          </h1>
          <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
            {t.generateSubtitle}
          </p>
        </div>
      </div>

      {/* Preset Quick Chips */}
      <div className="space-y-2">
        <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
          {t.generatePresetHeader}:
        </span>
        <div className="flex flex-wrap gap-2">
          {presets.map((preset, idx) => (
            <button
              key={idx}
              id={`preset-topic-btn-${idx}`}
              onClick={() => {
                setJobOrTopic(preset.topic);
                setTargetGoal(preset.goal);
              }}
              className="text-xs text-slate-700 bg-white hover:bg-blue-50 hover:text-blue-700 border border-slate-200 px-3 py-1.5 rounded-xl font-medium transition-all shadow-2xs cursor-pointer"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Generator Form */}
      <form onSubmit={handleGenerate} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-800">
              1. {t.generateTopicLabel} <span className="text-rose-500">*</span>
            </label>
            <input
              id="generator-topic-input"
              type="text"
              required
              value={jobOrTopic}
              onChange={(e) => setJobOrTopic(e.target.value)}
              placeholder={lang === 'en' ? 'e.g. Chief Risk Officer, Lead Architect, Fitness Coach...' : 'VD: Kế toán trưởng, Huấn luyện viên thể hình, Sinh viên Y khoa...'}
              className="w-full text-xs text-slate-900 bg-slate-50 rounded-xl border border-slate-300 p-3 focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-800">
              2. {t.generateGoalLabel}
            </label>
            <input
              id="generator-goal-input"
              type="text"
              value={targetGoal}
              onChange={(e) => setTargetGoal(e.target.value)}
              placeholder={lang === 'en' ? 'e.g. Cut review time by 80%, isolate race conditions, draft high-stakes contracts...' : 'VD: Rút ngắn 80% thời gian đối chiếu dữ liệu, viết kịch bản viral...'}
              className="w-full text-xs text-slate-900 bg-slate-50 rounded-xl border border-slate-300 p-3 focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
            />
          </div>

        </div>

        <div className="flex items-center justify-between flex-wrap gap-4 pt-2 border-t border-slate-100">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-700">{lang === 'en' ? 'Difficulty' : 'Cấp độ'}:</span>
            <div className="flex gap-1.5">
              {(['intermediate', 'advanced', 'mastery'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  id={`diff-btn-${lvl}`}
                  onClick={() => setDifficulty(lvl)}
                  className={`text-xs px-3 py-1 rounded-lg font-medium border transition-all cursor-pointer ${
                    difficulty === lvl
                      ? 'bg-blue-50 text-blue-700 border-blue-300 font-bold'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {lvl === 'intermediate' ? (lang === 'en' ? 'Intermediate' : 'Trung cấp') : lvl === 'advanced' ? (lang === 'en' ? 'Advanced' : 'Nâng cao') : (lang === 'en' ? 'Mastery' : 'Bậc Thầy (Mastery)')}
                </button>
              ))}
            </div>
          </div>

          <button
            id="generator-submit-btn"
            type="submit"
            disabled={isLoading || !jobOrTopic.trim()}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold text-xs shadow-md shadow-blue-500/20 disabled:opacity-50 transition-all cursor-pointer"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{t.generateRunningBtn}</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>{t.generateRunBtn}</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Error Message */}
      {errorMsg && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700">
          {errorMsg}
        </div>
      )}

      {/* Newly Generated Tip Display */}
      {generatedTip && (
        <div id="newly-generated-tip-card" className="bg-white rounded-2xl p-6 border-2 border-indigo-200/80 shadow-lg space-y-5 animate-in fade-in slide-in-from-bottom-4 duration-300">
          
          <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                  {lang === 'en' ? 'Custom Synthesized' : 'Tip Độc Bản Vừa Tạo'}
                </span>
                <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                  100% Unique
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 font-serif">
                {generatedTip.title}
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                {generatedTip.tagline}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                id="save-to-library-btn"
                onClick={handleSaveToLibrary}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
              >
                {savedSuccess ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700">{lang === 'en' ? 'Saved to library' : 'Đã lưu vào thư viện'}</span>
                  </>
                ) : (
                  <>
                    <Bookmark className="w-3.5 h-3.5 text-amber-500" />
                    <span>{t.generateSaveLibBtn}</span>
                  </>
                )}
              </button>

              <button
                id="open-generated-modal-btn"
                onClick={() => onOpenTipModal(generatedTip)}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>{t.generateTestAiBtn}</span>
              </button>
            </div>
          </div>

          {/* Advantage */}
          <div className="p-3.5 rounded-xl bg-amber-50/80 border border-amber-200/60 text-xs text-amber-950 leading-relaxed space-y-1">
            <div className="font-bold flex items-center gap-1.5 text-amber-900">
              <Zap className="w-3.5 h-3.5 text-amber-600" />
              {t.tipCoreAdvantage}
            </div>
            <p>{generatedTip.secretAdvantage}</p>
          </div>

          {/* Master Prompt Code */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold text-slate-800">
              <span>{lang === 'en' ? 'Bespoke Master Prompt:' : 'Nội Dung Master Prompt May Đo:'}</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-900 text-slate-100 text-xs font-mono leading-relaxed max-h-72 overflow-y-auto whitespace-pre-wrap">
              {generatedTip.promptTemplate}
            </div>
          </div>

          {/* Sample Demo */}
          {generatedTip.sampleOutputDemo && (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                {t.tipSampleOutputHeader}:
              </span>
              <div className="text-xs text-slate-700 leading-relaxed">
                <MarkdownRenderer>{generatedTip.sampleOutputDemo}</MarkdownRenderer>
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
};
