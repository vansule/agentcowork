import React, { useState } from 'react';
import { 
  ShieldCheck, 
  MessageSquareShare, 
  Flame, 
  Layers, 
  UtensilsCrossed, 
  GraduationCap, 
  Users, 
  Scale, 
  Sparkles, 
  Terminal, 
  Copy, 
  Check, 
  Play, 
  Bookmark,
  Star,
  Zap,
  Tag,
  ThumbsUp
} from 'lucide-react';
import { GeminiTip, TipCategory, TipDifficulty } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface TipCardProps {
  tip: GeminiTip;
  isSaved: boolean;
  onToggleSave: (tipId: string) => void;
  onSelectTip: (tip: GeminiTip) => void;
  onQuickRun: (tip: GeminiTip) => void;
  onUpvote?: (tipId: string) => void;
}

export const getTipIcon = (iconName: string, className: string = 'w-4 h-4') => {
  switch (iconName) {
    case 'ShieldCheck': return <ShieldCheck className={className} />;
    case 'MessageSquareShare': return <MessageSquareShare className={className} />;
    case 'Flame': return <Flame className={className} />;
    case 'Layers': return <Layers className={className} />;
    case 'UtensilsCrossed': return <UtensilsCrossed className={className} />;
    case 'GraduationCap': return <GraduationCap className={className} />;
    case 'Users': return <Users className={className} />;
    case 'Scale': return <Scale className={className} />;
    case 'Terminal': return <Terminal className={className} />;
    case 'Sparkles': return <Sparkles className={className} />;
    default: return <Zap className={className} />;
  }
};

export const TipCard: React.FC<TipCardProps> = ({
  tip,
  isSaved,
  onToggleSave,
  onSelectTip,
  onQuickRun,
  onUpvote
}) => {
  const { lang, t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [voted, setVoted] = useState(false);

  const getCategoryMeta = (cat: TipCategory) => {
    switch (cat) {
      case 'work':
        return { label: t.categoryWork, color: 'text-[#8C5D4B]', bg: 'bg-[#F9F5F0] border-[#E8DFD5]' };
      case 'learning':
        return { label: t.categoryLearning, color: 'text-[#6D5D7A]', bg: 'bg-[#F6F3F8] border-[#E5DEE9]' };
      case 'lifestyle':
        return { label: t.categoryLifestyle, color: 'text-[#7D6B42]', bg: 'bg-[#F8F6ED] border-[#E7E2CE]' };
      case 'creative':
        return { label: t.categoryCreative, color: 'text-[#8A5167]', bg: 'bg-[#F9F1F4] border-[#EADBE2]' };
      case 'system_hack':
        return { label: t.categorySystemHack, color: 'text-[#476C5E]', bg: 'bg-[#F1F6F4] border-[#DCE7E2]' };
      default:
        return { label: cat, color: 'text-[#5C5852]', bg: 'bg-[#F5F2EB] border-[#E5DFD5]' };
    }
  };

  const getDifficultyMeta = (diff: TipDifficulty) => {
    switch (diff) {
      case 'beginner':
        return { label: lang === 'en' ? 'Beginner' : 'Cơ bản', color: 'text-[#476C5E]', bg: 'bg-[#F1F6F4]' };
      case 'intermediate':
        return { label: lang === 'en' ? 'Intermediate' : 'Trung cấp', color: 'text-[#4A6478]', bg: 'bg-[#F0F5F8]' };
      case 'advanced':
        return { label: lang === 'en' ? 'Advanced' : 'Nâng cao', color: 'text-[#6D5D7A]', bg: 'bg-[#F6F3F8]' };
      case 'mastery':
        return { label: lang === 'en' ? 'Mastery' : 'Bậc Thầy', color: 'text-[#964734]', bg: 'bg-[#FDF2EF] border border-[#F2D1C9]' };
      default:
        return { label: diff, color: 'text-[#5C5852]', bg: 'bg-[#F5F2EB]' };
    }
  };

  const categoryMeta = getCategoryMeta(tip.category);
  const difficultyMeta = getDifficultyMeta(tip.difficulty);

  const handleCopyPrompt = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(tip.promptTemplate);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleBookmark = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleSave(tip.id);
  };

  const handleUpvoteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!voted && onUpvote) {
      onUpvote(tip.id);
      setVoted(true);
    }
  };

  return (
    <div
      id={`tip-card-${tip.id}`}
      onClick={() => onSelectTip(tip)}
      className="group relative flex flex-col justify-between bg-[#FFFFFF] rounded-2xl p-5 border border-[#EAE6DF] hover:border-[#CC6B49]/40 hover:shadow-sm transition-all duration-200 cursor-pointer"
    >
      {/* Top badges */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full border ${categoryMeta.bg} ${categoryMeta.color}`}>
              {categoryMeta.label}
            </span>
            <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${difficultyMeta.bg} ${difficultyMeta.color}`}>
              {difficultyMeta.label}
            </span>
            {tip.isFeatured && (
              <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#FAF0E6] text-[#A0522D] border border-[#F0D5C0] flex items-center gap-1">
                <Star className="w-3 h-3 fill-[#CC6B49] text-[#CC6B49]" /> Hot
              </span>
            )}
          </div>

          {/* Right actions: Upvote & Bookmark */}
          <div className="flex items-center gap-1">
            {onUpvote && (
              <button
                id={`upvote-btn-${tip.id}`}
                onClick={handleUpvoteClick}
                title={lang === 'en' ? 'Upvote strategy' : 'Bình chọn bí quyết'}
                className={`flex items-center gap-1 px-2 py-0.8 rounded-lg text-xs font-medium transition-all ${
                  voted
                    ? 'bg-[#FDF2EF] text-[#CC6B49] border border-[#F2D1C9]'
                    : 'text-[#8C8780] hover:text-[#2D2B28] hover:bg-[#F5F2EB]'
                }`}
              >
                <ThumbsUp className={`w-3.5 h-3.5 ${voted ? 'fill-[#CC6B49]' : ''}`} />
                <span>{tip.votesCount || 0}</span>
              </button>
            )}

            <button
              id={`bookmark-btn-${tip.id}`}
              onClick={handleBookmark}
              title={isSaved ? (lang === 'en' ? 'Remove bookmark' : 'Bỏ lưu') : (lang === 'en' ? 'Bookmark strategy' : 'Lưu bí quyết')}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                isSaved 
                  ? 'text-[#CC6B49] bg-[#FDF2EF]' 
                  : 'text-[#A39E96] hover:text-[#2D2B28] hover:bg-[#F5F2EB]'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-[#CC6B49]' : ''}`} />
            </button>
          </div>
        </div>

        {/* Title and Icon */}
        <div className="flex items-start gap-3 mb-2">
          <div className="p-2 rounded-xl bg-[#FAF8F5] text-[#7A7670] border border-[#EAE6DF] group-hover:bg-[#FDF2EF] group-hover:text-[#CC6B49] group-hover:border-[#F2D1C9] transition-colors shrink-0 mt-0.5">
            {getTipIcon(tip.icon, 'w-4 h-4')}
          </div>
          <div>
            <h3 className="font-serif font-bold text-[15px] text-[#1F1E1D] leading-snug group-hover:text-[#CC6B49] transition-colors">
              {tip.title}
            </h3>
            <p className="text-xs text-[#6B665F] mt-1 line-clamp-2 leading-relaxed">
              {tip.tagline}
            </p>
          </div>
        </div>

        {/* Secret Advantage Box */}
        <div className="mt-3 p-3 rounded-xl bg-[#FAF8F5] border border-[#EAE6DF] text-xs text-[#4A463F] leading-relaxed">
          <div className="flex items-center gap-1.5 font-medium text-[#1F1E1D] mb-0.5">
            <span className="text-[#CC6B49] text-xs font-serif">✦</span>
            <span>{t.tipCoreAdvantage}:</span>
          </div>
          <p className="text-[#6B665F] line-clamp-2">
            {tip.secretAdvantage}
          </p>
        </div>

        {/* Tags */}
        <div className="flex items-center gap-1.5 flex-wrap mt-3">
          {tip.tags.slice(0, 3).map((tag, idx) => (
            <span key={idx} className="inline-flex items-center text-[10px] text-[#7A7670] bg-[#FAF8F5] px-2 py-0.5 rounded-md border border-[#EAE6DF]">
              <Tag className="w-2.5 h-2.5 mr-1 opacity-50" />
              {tag}
            </span>
          ))}
          {tip.tags.length > 3 && (
            <span className="text-[10px] text-[#A39E96]">+{tip.tags.length - 3}</span>
          )}
        </div>
      </div>

      {/* Card Actions */}
      <div className="mt-4 pt-3 border-t border-[#F0EBE3] flex items-center justify-between gap-2">
        <button
          id={`copy-prompt-btn-${tip.id}`}
          onClick={handleCopyPrompt}
          className="inline-flex items-center gap-1 text-xs font-medium text-[#6B665F] hover:text-[#1F1E1D] py-1.5 px-2.5 rounded-lg hover:bg-[#F5F2EB] transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-emerald-700 font-medium">{lang === 'en' ? 'Copied' : 'Đã chép'}</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-[#8C8780]" />
              <span>{t.tipCopyPrompt}</span>
            </>
          )}
        </button>

        <button
          id={`run-now-btn-${tip.id}`}
          onClick={(e) => {
            e.stopPropagation();
            onQuickRun(tip);
          }}
          className="inline-flex items-center gap-1.5 text-xs font-medium px-3.5 py-1.5 rounded-lg bg-[#2D2B28] hover:bg-[#1F1E1D] text-white transition-all cursor-pointer"
        >
          <Play className="w-3 h-3 fill-current" />
          <span>{t.tipTestWithAi}</span>
        </button>
      </div>
    </div>
  );
};
