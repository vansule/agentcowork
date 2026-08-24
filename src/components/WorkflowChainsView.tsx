import React, { useState, useEffect } from 'react';
import { 
  GitBranch, 
  Play, 
  Loader2, 
  CheckCircle2, 
  ArrowRight, 
  Copy, 
  Check, 
  RotateCcw, 
  Sparkles, 
  Layers 
} from 'lucide-react';
import { MarkdownRenderer } from './MarkdownRenderer';
import confetti from 'canvas-confetti';
import { getWorkflowChains } from '../data/curatedTips';
import { WorkflowChain } from '../types';
import { apiFetch } from '../utils/apiClient';
import { useLanguage } from '../context/LanguageContext';

export const WorkflowChainsView: React.FC = () => {
  const { lang, t } = useLanguage();
  const chains = getWorkflowChains(lang);

  const [selectedChain, setSelectedChain] = useState<WorkflowChain>(chains[0]);
  const [initialInput, setInitialInput] = useState<string>(chains[0]?.initialSampleInput || '');
  const [isRunning, setIsRunning] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(-1);
  const [stepResults, setStepResults] = useState<Array<{ stepIndex: number; title: string; output: string }>>([]);
  const [finalOutput, setFinalOutput] = useState<string | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  useEffect(() => {
    const updated = chains.find(c => c.id === selectedChain.id) || chains[0];
    setSelectedChain(updated);
    setInitialInput(updated.initialSampleInput);
  }, [lang]);

  const handleSelectChain = (chain: WorkflowChain) => {
    setSelectedChain(chain);
    setInitialInput(chain.initialSampleInput);
    setStepResults([]);
    setFinalOutput(null);
    setCurrentStepIndex(-1);
  };

  const handleRunChain = async () => {
    if (!initialInput.trim()) return;
    setIsRunning(true);
    setStepResults([]);
    setFinalOutput(null);
    setCurrentStepIndex(0);

    try {
      const res = await apiFetch('/api/gemini/chain-execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          steps: selectedChain.steps,
          initialInput: initialInput,
          language: lang,
        })
      });

      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || (lang === 'en' ? 'Error running workflow pipeline' : 'Lỗi khi chạy chuỗi lệnh'));
      }

      setStepResults(data.stepResults || []);
      setFinalOutput(data.finalOutput || '');
      setCurrentStepIndex(selectedChain.steps.length);
      try {
        confetti({
          particleCount: 60,
          spread: 70,
          origin: { y: 0.7 }
        });
      } catch (e) {}
    } catch (err: any) {
      console.error(err);
      alert(`${lang === 'en' ? 'Pipeline error' : 'Lỗi khi chạy chuỗi'}: ${err.message}`);
    } finally {
      setIsRunning(false);
    }
  };

  const handleCopyStepOutput = (output: string, idx: number) => {
    navigator.clipboard.writeText(output);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div id="workflow-chains-container" className="max-w-5xl mx-auto space-y-8 py-2">
      
      {/* Header */}
      <div id="workflow-header-card" className="bg-gradient-to-br from-emerald-950 via-teal-900 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 text-xs font-semibold">
            <GitBranch className="w-3.5 h-3.5 text-emerald-300" />
            <span>Multi-Step Workflow Pipelines</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-serif">
            {t.chainsTitle}
          </h1>
          <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
            {t.chainsSubtitle}
          </p>
        </div>
      </div>

      {/* Select Chain Selector */}
      <div id="workflow-chain-cards-grid" className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {chains.map((chain) => (
          <div
            key={chain.id}
            id={`workflow-chain-card-${chain.id}`}
            onClick={() => handleSelectChain(chain)}
            className={`p-5 rounded-2xl border-2 transition-all cursor-pointer ${
              selectedChain.id === chain.id
                ? 'bg-emerald-50/40 border-emerald-500 shadow-md'
                : 'bg-white border-slate-200 hover:border-slate-300'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100/70 px-2.5 py-0.5 rounded-full">
                {chain.badge || (lang === 'en' ? '3-Step Pipeline' : 'Pipeline 3 bước')}
              </span>
              <span className="text-xs text-slate-500 font-medium">
                {chain.steps.length} {lang === 'en' ? 'Sequential Steps' : 'Bước liên hoàn'}
              </span>
            </div>
            <h3 className="font-bold text-slate-900 text-sm font-serif">
              {chain.title}
            </h3>
            <p className="text-xs text-slate-600 mt-1">
              {chain.description}
            </p>
          </div>
        ))}
      </div>

      {/* Chain Runner Area */}
      <div id="workflow-runner-card" className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-6">
        
        {/* Steps Visualizer */}
        <div>
          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
            {t.chainsStepsProcess}:
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {selectedChain.steps.map((step, idx) => (
              <div 
                key={idx}
                id={`workflow-step-box-${idx}`}
                className={`p-3.5 rounded-xl border text-xs space-y-1.5 transition-colors ${
                  stepResults.length > idx
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                    : isRunning && currentStepIndex === idx
                    ? 'bg-blue-50 border-blue-400 text-blue-950 animate-pulse'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <div className="flex items-center justify-between font-bold">
                  <span>{t.chainsStepPrefix} {idx + 1}</span>
                  {stepResults.length > idx ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  ) : isRunning && currentStepIndex === idx ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-600" />
                  ) : (
                    <span className="text-[10px] text-slate-400">{lang === 'en' ? 'Pending' : 'Chờ'}</span>
                  )}
                </div>
                <p className="font-semibold text-slate-900 line-clamp-1">{step.title}</p>
                <p className="text-[11px] text-slate-600 line-clamp-2">{step.instruction}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Input Textarea */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-bold text-slate-800">
            <span>{t.chainsInputLabel}:</span>
            <button
              id="workflow-reset-sample-btn"
              onClick={() => setInitialInput(selectedChain.initialSampleInput)}
              className="text-[11px] font-medium text-slate-500 hover:text-slate-800 flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" /> {lang === 'en' ? 'Reset Sample' : 'Mẫu ban đầu'}
            </button>
          </div>
          <textarea
            id="workflow-initial-input"
            rows={3}
            value={initialInput}
            onChange={(e) => setInitialInput(e.target.value)}
            placeholder={lang === 'en' ? 'Enter challenge or topic context...' : 'Nhập tình huống hoặc chủ đề cần giải quyết...'}
            className="w-full text-xs text-slate-900 bg-slate-50 rounded-xl border border-slate-300 p-3 focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none resize-y"
          />
        </div>

        {/* Run Button */}
        <div className="flex justify-end">
          <button
            id="workflow-run-chain-btn"
            onClick={handleRunChain}
            disabled={isRunning || !initialInput.trim()}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold text-xs shadow-md shadow-emerald-500/20 disabled:opacity-50 transition-all cursor-pointer"
          >
            {isRunning ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{t.chainsRunningBtn}</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                <span>{t.chainsRunBtn}</span>
              </>
            )}
          </button>
        </div>

        {/* Results Area */}
        {stepResults.length > 0 && (
          <div id="workflow-step-results" className="space-y-6 pt-4 border-t border-slate-200">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 font-serif">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              {t.chainsStepResultsHeader}:
            </h3>

            <div className="space-y-4">
              {stepResults.map((res, idx) => (
                <div key={idx} className="bg-slate-50 rounded-xl p-5 border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <span className="text-xs font-bold text-emerald-800 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      {t.chainsStepPrefix} {res.stepIndex}: {res.title}
                    </span>
                    <button
                      id={`workflow-copy-step-btn-${idx}`}
                      onClick={() => handleCopyStepOutput(res.output, idx)}
                      className="text-xs text-slate-600 hover:text-slate-900 bg-white border border-slate-200 hover:bg-slate-50 px-2.5 py-1 rounded-md flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      {copiedIndex === idx ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-600" />
                          <span className="text-emerald-700 font-semibold">{lang === 'en' ? 'Copied' : 'Đã chép'}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>{t.chainsCopyStep}</span>
                        </>
                      )}
                    </button>
                  </div>
                  <div className="text-xs text-slate-800 leading-relaxed max-h-80 overflow-y-auto space-y-2 pt-1">
                    <MarkdownRenderer>{res.output}</MarkdownRenderer>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

    </div>
  );
};
