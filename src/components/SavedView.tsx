import React, { useState } from 'react';
import { Bookmark, Download, Trash2, ArrowRight, Play, Copy, Check, Sparkles } from 'lucide-react';
import { GeminiTip } from '../types';
import { TipCard } from './TipCard';
import { useLanguage } from '../context/LanguageContext';

interface SavedViewProps {
  savedTips: GeminiTip[];
  onToggleSave: (tipId: string) => void;
  onSelectTip: (tip: GeminiTip) => void;
  onQuickRun: (tip: GeminiTip) => void;
  onClearAllSaved: () => void;
}

export const SavedView: React.FC<SavedViewProps> = ({
  savedTips,
  onToggleSave,
  onSelectTip,
  onQuickRun,
  onClearAllSaved
}) => {
  const { lang, t } = useLanguage();
  const [copiedAll, setCopiedAll] = useState(false);

  const handleExportMarkdown = () => {
    if (savedTips.length === 0) return;
    
    let content = lang === 'en'
      ? `# MY MASTER GEMINI PROMPT PLAYBOOK (${savedTips.length} Strategies)\n\n`
      : `# BỘ BÍ QUYẾT GEMINI ĐỘC BẢN CỦA TÔI (${savedTips.length} Tips)\n\n`;
    
    content += `${lang === 'en' ? 'Published' : 'Xuất bản ngày'}: ${new Date().toLocaleDateString(lang === 'en' ? 'en-US' : 'vi-VN')}\n\n---\n\n`;

    savedTips.forEach((tip, idx) => {
      content += `## ${idx + 1}. ${tip.title}\n`;
      content += `**Tagline:** ${tip.tagline}\n`;
      content += `**Category:** ${tip.category} | **Difficulty:** ${tip.difficulty}\n\n`;
      content += `### 💡 ${lang === 'en' ? 'Core Secret Advantage' : 'Điểm Độc Lạ'}:\n${tip.secretAdvantage}\n\n`;
      content += `### 📜 Master Prompt Template:\n\`\`\`text\n${tip.promptTemplate}\n\`\`\`\n\n`;
      content += `---\n\n`;
    });

    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `OmniCowork_Strategies_${Date.now()}.md`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyAllPrompts = () => {
    if (savedTips.length === 0) return;
    const text = savedTips.map((t, i) => `=== STRATEGY ${i+1}: ${t.title} ===\n${t.promptTemplate}`).join('\n\n');
    navigator.clipboard.writeText(text);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  };

  if (savedTips.length === 0) {
    return (
      <div id="saved-empty-state" className="max-w-md mx-auto text-center py-16 space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center mx-auto border border-amber-200">
          <Bookmark className="w-8 h-8" />
        </div>
        <h3 className="text-lg font-bold text-slate-900 font-serif">
          {t.savedEmptyTitle}
        </h3>
        <p className="text-xs text-slate-500 leading-relaxed">
          {t.savedEmptyDesc}
        </p>
      </div>
    );
  }

  return (
    <div id="saved-view-container" className="max-w-7xl mx-auto space-y-6 py-2">
      
      {/* Header Actions */}
      <div id="saved-header-card" className="flex items-center justify-between flex-wrap gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2 font-serif">
            <Bookmark className="w-5 h-5 text-amber-500 fill-amber-500" />
            {t.savedTitle} ({savedTips.length})
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {t.savedSubtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            id="saved-copy-all-btn"
            onClick={handleCopyAllPrompts}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
          >
            {copiedAll ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700">{lang === 'en' ? 'All Copied' : 'Đã chép tất cả'}</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>{t.savedCopyAll}</span>
              </>
            )}
          </button>

          <button
            id="saved-export-md-btn"
            onClick={handleExportMarkdown}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#CC6B49] hover:bg-[#B85B3A] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{t.savedExportMd}</span>
          </button>

          <button
            id="saved-clear-all-btn"
            onClick={onClearAllSaved}
            className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-200 transition-colors cursor-pointer"
            title={lang === 'en' ? 'Clear all saved' : 'Xóa tất cả'}
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Grid */}
      <div id="saved-tips-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {savedTips.map((tip) => (
          <TipCard
            key={tip.id}
            tip={tip}
            isSaved={true}
            onToggleSave={onToggleSave}
            onSelectTip={onSelectTip}
            onQuickRun={onQuickRun}
          />
        ))}
      </div>

    </div>
  );
};
