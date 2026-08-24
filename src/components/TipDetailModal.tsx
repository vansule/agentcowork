import React, { useState, useEffect } from 'react';
import { 
  X, 
  Copy, 
  Check, 
  Play, 
  Sparkles, 
  Zap, 
  Bookmark, 
  ArrowRight, 
  Terminal, 
  Layers, 
  HelpCircle, 
  RotateCcw, 
  Send, 
  Loader2 
} from 'lucide-react';
import { MarkdownRenderer } from './MarkdownRenderer';
import confetti from 'canvas-confetti';
import { GeminiTip } from '../types';
import { getTipIcon } from './TipCard';
import { apiFetch } from '../utils/apiClient';
import { useLanguage } from '../context/LanguageContext';

interface TipDetailModalProps {
  tip: GeminiTip | null;
  isOpen: boolean;
  onClose: () => void;
  isSaved: boolean;
  onToggleSave: (tipId: string) => void;
}

export const TipDetailModal: React.FC<TipDetailModalProps> = ({
  tip,
  isOpen,
  onClose,
  isSaved,
  onToggleSave
}) => {
  const { lang, t } = useLanguage();

  const [variableValues, setVariableValues] = useState<Record<string, string>>({});
  const [livePrompt, setLivePrompt] = useState<string>('');
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [copiedOutput, setCopiedOutput] = useState(false);
  
  // AI Execution state
  const [isRunning, setIsRunning] = useState(false);
  const [aiOutput, setAiOutput] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'playground' | 'mechanics' | 'demo'>('playground');

  // Initialize variables when tip changes
  useEffect(() => {
    if (tip) {
      const initialVars: Record<string, string> = {};
      tip.variables.forEach(v => {
        initialVars[v.name] = v.defaultValue;
      });
      setVariableValues(initialVars);
      setAiOutput(null);
      setErrorMessage(null);
      setActiveTab('playground');
    }
  }, [tip]);

  // Compute live prompt with variable replacements
  useEffect(() => {
    if (!tip) return;
    let computed = tip.promptTemplate;
    Object.entries(variableValues).forEach(([key, val]) => {
      computed = computed.replaceAll(`[${key}]`, val || `[${key}]`);
    });
    setLivePrompt(computed);
  }, [tip, variableValues]);

  if (!isOpen || !tip) return null;

  const handleVariableChange = (name: string, value: string) => {
    setVariableValues(prev => ({ ...prev, [name]: value }));
  };

  const handleResetVariables = () => {
    if (!tip) return;
    const initialVars: Record<string, string> = {};
    tip.variables.forEach(v => {
      initialVars[v.name] = v.defaultValue;
    });
    setVariableValues(initialVars);
  };

  const handleCopyLivePrompt = () => {
    navigator.clipboard.writeText(livePrompt);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
  };

  const handleCopyOutput = () => {
    if (!aiOutput) return;
    navigator.clipboard.writeText(aiOutput);
    setCopiedOutput(true);
    setTimeout(() => setCopiedOutput(false), 2000);
  };

  const handleRunAi = async () => {
    setIsRunning(true);
    setErrorMessage(null);
    try {
      const res = await apiFetch('/api/gemini/run-tip', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: livePrompt,
          temperature: 0.7,
          language: lang,
        }),
      });

      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || (lang === 'en' ? 'Error calling Gemini API' : 'Lỗi khi gọi Gemini API'));
      }

      setAiOutput(data.result);
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.8 }
        });
      } catch (e) {
        // ignore
      }
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || (lang === 'en' ? 'Unable to connect to Gemini AI.' : 'Không thể kết nối đến Gemini AI.'));
    } finally {
      setIsRunning(false);
    }
  };

  const handleApplyFollowUp = (followUpPrompt: string) => {
    setLivePrompt(prev => `${prev}\n\n--- ${lang === 'en' ? 'FOLLOW-UP' : 'TIẾP NỐI'} ---\n${followUpPrompt}`);
  };

  return (
    <div id="tip-detail-modal-overlay" className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5">
      <div 
        id="tip-detail-modal"
        className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-[#EAE6DF] bg-[#FAF8F5] flex items-start justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-xl bg-[#F4EFEB] text-[#CC6B49] border border-[#E8E2D8] shrink-0 mt-0.5">
              {getTipIcon(tip.icon, 'w-5 h-5')}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <span className="text-[11px] font-medium text-[#8C5D4B] bg-[#F9F5F0] px-2.5 py-0.5 rounded-full border border-[#E8DFD5]">
                  {tip.category}
                </span>
                <span className="text-[11px] font-medium text-[#6B665F] bg-[#FFFFFF] px-2 py-0.5 rounded-full border border-[#EAE6DF]">
                  {lang === 'en' ? 'Level' : 'Cấp độ'}: {tip.difficulty}
                </span>
              </div>
              <h2 className="font-serif font-bold text-lg sm:text-xl text-[#1F1E1D] leading-snug">
                {tip.title}
              </h2>
              <p className="text-xs text-[#6B665F] mt-1 leading-relaxed">
                {tip.tagline}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              id="modal-bookmark-btn"
              onClick={() => onToggleSave(tip.id)}
              className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                isSaved
                  ? 'bg-[#FDF2EF] text-[#CC6B49] border-[#F2D1C9]'
                  : 'bg-[#FFFFFF] text-[#6B665F] border-[#EAE6DF] hover:bg-[#FAF8F5]'
              }`}
              title={isSaved ? (lang === 'en' ? 'Saved' : 'Đã lưu') : (lang === 'en' ? 'Bookmark' : 'Lưu bí quyết')}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-[#CC6B49]' : ''}`} />
            </button>
            <button
              id="modal-close-btn"
              onClick={onClose}
              className="p-2 rounded-xl bg-[#FFFFFF] text-[#6B665F] border border-[#EAE6DF] hover:bg-[#FAF8F5] hover:text-[#1F1E1D] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs in Modal */}
        <div className="flex items-center px-6 border-b border-[#EAE6DF] bg-[#FAF8F5]">
          <button
            id="tab-playground"
            onClick={() => setActiveTab('playground')}
            className={`py-3 px-4 text-xs font-medium border-b-2 transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'playground'
                ? 'border-[#CC6B49] text-[#CC6B49] font-semibold'
                : 'border-transparent text-[#7A7670] hover:text-[#1F1E1D]'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>{t.tipTabPlayground}</span>
          </button>

          <button
            id="tab-mechanics"
            onClick={() => setActiveTab('mechanics')}
            className={`py-3 px-4 text-xs font-medium border-b-2 transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'mechanics'
                ? 'border-[#CC6B49] text-[#CC6B49] font-semibold'
                : 'border-transparent text-[#7A7670] hover:text-[#1F1E1D]'
            }`}
          >
            <Zap className="w-3.5 h-3.5 text-[#CC6B49]" />
            <span>{t.tipTabMechanics}</span>
          </button>

          <button
            id="tab-demo"
            onClick={() => setActiveTab('demo')}
            className={`py-3 px-4 text-xs font-medium border-b-2 transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'demo'
                ? 'border-[#CC6B49] text-[#CC6B49] font-semibold'
                : 'border-transparent text-[#7A7670] hover:text-[#1F1E1D]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#CC6B49]" />
            <span>{t.tipTabDemo}</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          
          {/* TAB 1: INTERACTIVE PLAYGROUND */}
          {activeTab === 'playground' && (
            <div className="space-y-6">
              
              {/* Dynamic Variables Form */}
              <div className="bg-slate-50/80 rounded-xl p-4 border border-slate-200">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                      {t.tipVariablesTitle}
                    </h4>
                  </div>
                  <button
                    onClick={handleResetVariables}
                    className="text-[11px] font-medium text-slate-500 hover:text-slate-800 flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" /> {lang === 'en' ? 'Reset to Default' : 'Mặc định ban đầu'}
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-3.5">
                  {tip.variables.map((variable) => (
                    <div key={variable.name} className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 flex items-center justify-between">
                        <span>{variable.label} <code className="text-[10px] text-blue-600 font-mono bg-blue-50 px-1 py-0.5 rounded">[{variable.name}]</code></span>
                      </label>
                      
                      {variable.type === 'textarea' || (variable.defaultValue.length > 50) ? (
                        <textarea
                          id={`input-var-${variable.name}`}
                          rows={2}
                          value={variableValues[variable.name] ?? variable.defaultValue}
                          onChange={(e) => handleVariableChange(variable.name, e.target.value)}
                          placeholder={variable.placeholder}
                          className="w-full text-xs text-slate-900 bg-white rounded-lg border border-slate-300 p-2.5 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none leading-relaxed resize-y"
                        />
                      ) : (
                        <input
                          id={`input-var-${variable.name}`}
                          type="text"
                          value={variableValues[variable.name] ?? variable.defaultValue}
                          onChange={(e) => handleVariableChange(variable.name, e.target.value)}
                          placeholder={variable.placeholder}
                          className="w-full text-xs text-slate-900 bg-white rounded-lg border border-slate-300 px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Prompt Preview and Action */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-blue-600" />
                    {t.tipPromptReadyLabel}:
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      id="copy-live-prompt-btn"
                      onClick={handleCopyLivePrompt}
                      className="text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/80 px-2.5 py-1 rounded-md flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      {copiedPrompt ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-700 font-semibold">{lang === 'en' ? 'Copied' : 'Đã chép'}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>{lang === 'en' ? 'Copy' : 'Sao chép'}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="relative">
                  <textarea
                    id="live-prompt-textarea"
                    rows={6}
                    value={livePrompt}
                    onChange={(e) => setLivePrompt(e.target.value)}
                    className="w-full text-xs font-mono text-slate-100 bg-slate-900 rounded-xl p-3.5 border border-slate-800 focus:border-blue-500 outline-none leading-relaxed resize-y"
                  />
                </div>

                {/* Main Trigger Button */}
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] text-slate-500">
                    {lang === 'en' ? 'Model Engine:' : 'Sử dụng model'} <code className="font-semibold text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded">gemini-3.7-flash</code>
                  </span>
                  <button
                    id="trigger-run-gemini-btn"
                    onClick={handleRunAi}
                    disabled={isRunning}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold text-xs shadow-md shadow-blue-500/20 hover:shadow-lg disabled:opacity-50 transition-all cursor-pointer"
                  >
                    {isRunning ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>{t.tipRunningBtn}</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 fill-current" />
                        <span>{t.tipRunBtn}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Error Message */}
              {errorMessage && (
                <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700">
                  <p className="font-semibold mb-0.5">{lang === 'en' ? 'Unable to complete request:' : 'Không thể hoàn thành yêu cầu:'}</p>
                  <p>{errorMessage}</p>
                </div>
              )}

              {/* Real AI Output Window */}
              {aiOutput && (
                <div className="mt-4 p-5 rounded-2xl bg-white border-2 border-blue-200/80 shadow-md space-y-3">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                        <Sparkles className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-xs font-bold text-slate-900">
                        {lang === 'en' ? 'Gemini 3.7 Response Output:' : 'Kết Quả Phản Hồi Từ Gemini 3.7:'}
                      </span>
                    </div>
                    <button
                      id="copy-ai-output-btn"
                      onClick={handleCopyOutput}
                      className="text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-2.5 py-1 rounded-md flex items-center gap-1 cursor-pointer"
                    >
                      {copiedOutput ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-700 font-semibold">{lang === 'en' ? 'Copied' : 'Đã chép'}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>{lang === 'en' ? 'Copy Output' : 'Chép kết quả'}</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="text-xs text-slate-800 leading-relaxed max-h-96 overflow-y-auto space-y-2 pr-1">
                    <MarkdownRenderer>{aiOutput}</MarkdownRenderer>
                  </div>

                  {/* Follow Up Chain Prompt Actions */}
                  {tip.followUpTricks.length > 0 && (
                    <div className="pt-3 border-t border-slate-100">
                      <p className="text-[11px] font-bold text-slate-600 mb-2">
                        {t.tipFollowUpChains}:
                      </p>
                      <div className="flex flex-col gap-1.5">
                        {tip.followUpTricks.map((trick, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleApplyFollowUp(trick)}
                            className="text-left text-xs text-blue-700 hover:text-blue-900 bg-blue-50/60 hover:bg-blue-100/70 p-2 rounded-lg transition-colors flex items-center justify-between group cursor-pointer"
                          >
                            <span>{trick}</span>
                            <ArrowRight className="w-3 h-3 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

            </div>
          )}

          {/* TAB 2: MECHANICS & DEEP ADVANTAGE */}
          {activeTab === 'mechanics' && (
            <div className="space-y-4">
              
              <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200/80 space-y-2">
                <div className="flex items-center gap-2 font-bold text-xs text-amber-900 uppercase">
                  <Zap className="w-4 h-4 text-amber-600" />
                  {t.tipCoreAdvantage}:
                </div>
                <p className="text-xs text-amber-950 leading-relaxed font-medium">
                  {tip.secretAdvantage}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                  <Layers className="w-4 h-4 text-blue-600" />
                  {t.tipMechanicsHeader}:
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {tip.mechanism}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  {t.tipHowToUseHeader}:
                </h4>
                <ol className="list-decimal list-inside space-y-2 text-xs text-slate-700">
                  {tip.howToUse.map((step, idx) => (
                    <li key={idx} className="leading-relaxed">
                      <span className="font-medium text-slate-900">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

            </div>
          )}

          {/* TAB 3: SAMPLE OUTPUT DEMO */}
          {activeTab === 'demo' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold text-slate-800">
                  {t.tipSampleOutputHeader}:
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-900 text-slate-100 text-xs font-mono leading-relaxed max-h-96 overflow-y-auto space-y-2 border border-slate-800">
                <MarkdownRenderer>{tip.sampleOutputDemo}</MarkdownRenderer>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-xs text-slate-500">
          <span>Tip ID: <code className="font-mono">{tip.id}</code></span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 font-medium transition-colors cursor-pointer"
          >
            {t.modalClose}
          </button>
        </div>

      </div>
    </div>
  );
};
