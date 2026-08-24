import React, { useState, useEffect, useMemo } from 'react';
import { 
  Search, 
  Sparkles, 
  Filter, 
  Lightbulb, 
  Wand2, 
  GitBranch, 
  Bookmark, 
  Zap, 
  Play, 
  Star,
  Layers,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  Check,
  Radio,
  MessageSquareText,
  Bot
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { TipCard } from './components/TipCard';
import { TipDetailModal } from './components/TipDetailModal';
import { ApiKeyModal } from './components/ApiKeyModal';
import { AiSecretTipGenerator } from './components/AiSecretTipGenerator';
import { PromptAlchemist } from './components/PromptAlchemist';
import { WorkflowChainsView } from './components/WorkflowChainsView';
import { SavedView } from './components/SavedView';
import { LiveFeedView } from './components/LiveFeedView';
import { GeminiChatView } from './components/GeminiChatView';
import { CoworkWorkspaceView } from './components/CoworkWorkspaceView';
import { IndustryPromptPackagesView } from './components/IndustryPromptPackagesView';
import { SharedReportViewer } from './components/SharedReportViewer';
import { RealtimeRadarBar } from './components/RealtimeRadarBar';

import { LiveToastNotification } from './components/LiveToastNotification';
import { useRealtimeTips } from './hooks/useRealtimeTips';
import { useLanguage } from './context/LanguageContext';
import { GeminiTip, TipCategory, TipDifficulty } from './types';

export default function App() {
  const { lang, t } = useLanguage();
  const [activeNavTab, setActiveNavTab] = useState<'library' | 'chat' | 'cowork' | 'industry_prompts' | 'generator' | 'alchemist' | 'workflows' | 'saved' | 'live_feed'>('chat');
  const [selectedCategory, setSelectedCategory] = useState<TipCategory | 'all'>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<TipDifficulty | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categoryTabs: Array<{ key: TipCategory | 'all'; label: string; icon: string }> = [
    { key: 'all', label: t.catAll, icon: '✨' },
    { key: 'work', label: t.catWork, icon: '💼' },
    { key: 'learning', label: t.catLearning, icon: '🧠' },
    { key: 'lifestyle', label: t.catLifestyle, icon: '🏡' },
    { key: 'creative', label: t.catCreative, icon: '🎨' },
    { key: 'system_hack', label: t.catSystemHack, icon: '⚡' },
  ];
  
  // URL Parameter Detection for Shared Report link (?report=id)
  const [sharedReportId, setSharedReportId] = useState<string | null>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('report');
    } catch (e) {
      return null;
    }
  });

  
  // Real-Time WebSocket hook with language parameter
  const {
    tips,
    onlineCount,
    isConnected,
    latestLiveTip,
    liveEvents,
    sendUpvote,
    broadcastTip,
    dismissToast,
  } = useRealtimeTips(lang);

  // Saved bookmark IDs persisted in localStorage
  const [savedTipIds, setSavedTipIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem('gemini_arcana_saved_ids');
      if (stored) return JSON.parse(stored);
    } catch (e) {}
    return ['anti-hallucination-audit', 'reverse-interrogation-engine'];
  });

  // Modal State
  const [selectedTipForModal, setSelectedTipForModal] = useState<GeminiTip | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Sync saved to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('gemini_arcana_saved_ids', JSON.stringify(savedTipIds));
    } catch (e) {}
  }, [savedTipIds]);

  const handleToggleSave = (tipId: string) => {
    setSavedTipIds(prev => 
      prev.includes(tipId) 
        ? prev.filter(id => id !== tipId)
        : [...prev, tipId]
    );
  };

  const handleAddCustomTip = (newTip: GeminiTip) => {
    broadcastTip(newTip);
  };

  const handleOpenTipModal = (tip: GeminiTip) => {
    setSelectedTipForModal(tip);
    setIsModalOpen(true);
  };

  const handleQuickRun = (tip: GeminiTip) => {
    setSelectedTipForModal(tip);
    setIsModalOpen(true);
  };

  const handleClearAllSaved = () => {
    const confirmText = lang === 'en'
      ? 'Are you sure you want to clear all saved playbooks?'
      : 'Bạn có chắc muốn xóa danh sách bí quyết đã lưu?';
    if (window.confirm(confirmText)) {
      setSavedTipIds([]);
    }
  };

  // Filtered tips
  const filteredTips = useMemo(() => {
    return tips.filter(tip => {
      // Category filter
      if (selectedCategory !== 'all' && tip.category !== selectedCategory) {
        return false;
      }
      // Difficulty filter
      if (selectedDifficulty !== 'all' && tip.difficulty !== selectedDifficulty) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = tip.title.toLowerCase().includes(q);
        const matchTagline = tip.tagline.toLowerCase().includes(q);
        const matchAdvantage = tip.secretAdvantage.toLowerCase().includes(q);
        const matchTags = tip.tags.some(t => t.toLowerCase().includes(q));
        const matchPrompt = tip.promptTemplate.toLowerCase().includes(q);
        return matchTitle || matchTagline || matchAdvantage || matchTags || matchPrompt;
      }
      return true;
    });
  }, [tips, selectedCategory, selectedDifficulty, searchQuery]);

  const savedTipsList = useMemo(() => {
    return tips.filter(tip => savedTipIds.includes(tip.id));
  }, [tips, savedTipIds]);

  // Featured tip
  const dailyFeaturedTip = useMemo(() => {
    return tips.find(t => t.isFeatured) || tips[0];
  }, [tips]);

  // If user opened a shared report URL directly (?report=id)
  if (sharedReportId) {
    return (
      <SharedReportViewer
        reportId={sharedReportId}
        onBackToApp={() => {
          setSharedReportId(null);
          window.history.replaceState({}, '', window.location.pathname);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1F1E1D] flex flex-col font-sans selection:bg-[#CC6B49] selection:text-white">

      
      {/* Top Navigation */}
      <Navbar
        activeTab={activeNavTab}
        setActiveTab={setActiveNavTab}
        savedCount={savedTipIds.length}
        onlineCount={onlineCount}
        isConnected={isConnected}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* VIEW 1: LIBRARY */}
        {activeNavTab === 'library' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            
            {/* Real-time Discovery Radar Bar */}
            <RealtimeRadarBar
              isConnected={isConnected}
              onlineCount={onlineCount}
              onOpenTipModal={handleOpenTipModal}
            />

            {/* Hero Banner with Featured Tip */}
            <div className="relative overflow-hidden rounded-3xl bg-[#FAF8F5] border border-[#EAE6DF] p-6 sm:p-9 shadow-xs">
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                
                {/* Left col: Title & Search */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F4EFEB] border border-[#E8E2D8] text-[#8C5D4B] text-xs font-medium">
                    <Sparkles className="w-3.5 h-3.5 text-[#CC6B49]" />
                    <span>{t.appName} Studio • {t.appSubtitle}</span>
                  </div>
                  
                  <h1 className="text-2xl sm:text-4xl font-serif font-bold tracking-tight text-[#1F1E1D] leading-tight">
                    Mẹo & Bí Quyết Prompt Gemini <span className="text-[#CC6B49]">Độc Bản</span>
                  </h1>
                  
                  <p className="text-xs sm:text-sm text-[#6B665F] leading-relaxed max-w-xl font-normal">
                    Khai phá 100% tiềm năng của Google Gemini trong nghiên cứu, tóm lược học thuật, viết bài chuyên sâu và sáng tạo visual kịch bản video.
                  </p>

                  {/* Search Bar in Hero and Quick Chat Launcher */}
                  <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <div className="relative flex-1 max-w-xl">
                      <Search className="w-4 h-4 text-[#A39E96] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="hero-search-input"
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Tìm kiếm bí quyết: 'tăng lương', 'chống ảo giác', 'nấu ăn', 'tóm tắt'..."
                        className="w-full text-xs text-[#1F1E1D] bg-[#FFFFFF] placeholder-[#A39E96] rounded-xl pl-10 pr-4 py-3 border border-[#DCD6CC] focus:outline-none focus:border-[#CC6B49] focus:ring-1 focus:ring-[#CC6B49]/20 transition-all shadow-xs"
                      />
                      {searchQuery && (
                        <button
                          onClick={() => setSearchQuery('')}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#8C8780] hover:text-[#1F1E1D] cursor-pointer"
                        >
                          Xóa
                        </button>
                      )}
                    </div>

                    <button
                      id="hero-open-chat-btn"
                      onClick={() => setActiveNavTab('chat')}
                      className="px-4.5 py-3 rounded-xl bg-[#CC6B49] hover:bg-[#B85B3A] text-white font-medium text-xs flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer whitespace-nowrap"
                    >
                      <MessageSquareText className="w-4 h-4" />
                      <span>Mở Khung Chat AI</span>
                    </button>
                  </div>
                </div>

                {/* Right col: Daily Secret Spotlight Card */}
                {dailyFeaturedTip && (
                  <div className="lg:col-span-5 bg-[#FFFFFF] rounded-2xl p-5 border border-[#EAE6DF] shadow-xs space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-semibold uppercase px-2.5 py-0.5 rounded-full bg-[#FAF0E6] text-[#A0522D] border border-[#F0D5C0] flex items-center gap-1">
                        <Star className="w-3 h-3 fill-[#CC6B49] text-[#CC6B49]" /> Bí Quyết Trong Ngày
                      </span>
                      <span className="text-[10px] text-[#7A7670] font-medium">
                        {dailyFeaturedTip.difficulty.toUpperCase()}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-serif font-bold text-base text-[#1F1E1D] line-clamp-1">
                        {dailyFeaturedTip.title}
                      </h3>
                      <p className="text-xs text-[#6B665F] mt-1 line-clamp-2 leading-relaxed">
                        {dailyFeaturedTip.tagline}
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#EAE6DF] text-xs text-[#4A463F] space-y-1">
                      <span className="font-medium text-[#1F1E1D] block">Điểm độc lạ:</span>
                      <p className="line-clamp-2 text-[11px] text-[#6B665F] leading-relaxed">
                        {dailyFeaturedTip.secretAdvantage}
                      </p>
                    </div>

                    <button
                      id="hero-try-featured-btn"
                      onClick={() => handleOpenTipModal(dailyFeaturedTip)}
                      className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#2D2B28] hover:bg-[#1F1E1D] text-white text-xs font-medium shadow-xs transition-all cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Thử Nghiệm Với AI</span>
                    </button>
                  </div>
                )}

              </div>
            </div>

            {/* Category Filter Chips */}
            <div className="space-y-3">
              <div className="flex items-center justify-between flex-wrap gap-3">
                
                {/* Categories */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
                  {categoryTabs.map((tab) => (
                    <button
                      key={tab.key}
                      id={`category-tab-${tab.key}`}
                      onClick={() => setSelectedCategory(tab.key)}
                      className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                        selectedCategory === tab.key
                          ? 'bg-[#CC6B49] text-white shadow-2xs'
                          : 'bg-[#FFFFFF] text-[#6B665F] hover:text-[#1F1E1D] hover:bg-[#FAF8F5] border border-[#EAE6DF]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Difficulty Filter */}
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] font-medium text-[#8C8780]">
                    Cấp độ:
                  </span>
                  <select
                    id="difficulty-filter-select"
                    value={selectedDifficulty}
                    onChange={(e) => setSelectedDifficulty(e.target.value as any)}
                    className="text-xs font-medium text-[#2D2B28] bg-[#FFFFFF] border border-[#EAE6DF] rounded-xl px-2.5 py-1.5 outline-none focus:border-[#CC6B49]"
                  >
                    <option value="all">Tất cả cấp độ</option>
                    <option value="beginner">Cơ bản</option>
                    <option value="intermediate">Trung cấp</option>
                    <option value="advanced">Nâng cao</option>
                    <option value="mastery">Bậc Thầy (Mastery)</option>
                  </select>
                </div>

              </div>
            </div>

            {/* Tips Grid */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                  Danh sách bí quyết ({filteredTips.length})
                </span>
                {searchQuery && (
                  <span className="text-xs text-blue-600 font-medium">
                    Kết quả tìm kiếm cho: "{searchQuery}"
                  </span>
                )}
              </div>

              {filteredTips.length === 0 ? (
                <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 p-8 space-y-3">
                  <p className="text-sm font-semibold text-slate-700">
                    Không tìm thấy bí quyết phù hợp với bộ lọc hiện tại.
                  </p>
                  <p className="text-xs text-slate-500">
                    Hãy thử thay đổi từ khóa hoặc chuyển sang tab "Sinh Tip May Đo" để AI thiết kế riêng cho bạn.
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                      setSelectedDifficulty('all');
                    }}
                    className="text-xs font-bold text-blue-600 hover:text-blue-700 underline pt-1 cursor-pointer"
                  >
                    Đặt lại toàn bộ bộ lọc
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filteredTips.map((tip) => (
                    <TipCard
                      key={tip.id}
                      tip={tip}
                      isSaved={savedTipIds.includes(tip.id)}
                      onToggleSave={handleToggleSave}
                      onSelectTip={handleOpenTipModal}
                      onQuickRun={handleQuickRun}
                      onUpvote={sendUpvote}
                    />
                  ))}
                </div>
              )}
            </div>

          </div>
        )}

        {/* VIEW 1.5: DIRECT GEMINI AI CHAT */}
        {activeNavTab === 'chat' && (
          <GeminiChatView onSwitchToCowork={() => setActiveNavTab('cowork')} />
        )}

        {/* VIEW 1.8: COWORK WORKSPACE FILE ANALYSIS */}
        {activeNavTab === 'cowork' && (
          <CoworkWorkspaceView />
        )}

        {/* VIEW 1.9: INDUSTRY PROMPT PACKAGES */}
        {activeNavTab === 'industry_prompts' && (
          <IndustryPromptPackagesView
            onUseInChat={(prompt) => {
              setActiveNavTab('chat');
            }}
          />
        )}


        {/* VIEW 2: LIVE FEED & RADAR STREAM */}
        {activeNavTab === 'live_feed' && (
          <LiveFeedView
            tips={tips}
            onlineCount={onlineCount}
            isConnected={isConnected}
            liveEvents={liveEvents}
            savedTipIds={savedTipIds}
            onToggleSave={handleToggleSave}
            onSelectTip={handleOpenTipModal}
            onQuickRun={handleQuickRun}
            onUpvote={sendUpvote}
          />
        )}

        {/* VIEW 3: AI SECRET GENERATOR */}
        {activeNavTab === 'generator' && (
          <AiSecretTipGenerator
            onAddCustomTip={handleAddCustomTip}
            onOpenTipModal={handleOpenTipModal}
          />
        )}

        {/* VIEW 4: PROMPT ALCHEMIST */}
        {activeNavTab === 'alchemist' && (
          <PromptAlchemist
            onRunPromptDirectly={(prompt, title) => {
              setSelectedTipForModal({
                id: `enhanced-${Date.now()}`,
                title: title || (lang === 'en' ? 'Synthesized Master Prompt' : 'Master Prompt Tinh Chế'),
                tagline: lang === 'en' ? 'Engineered prompt via Prompt Alchemist framework' : 'Prompt đã được tối ưu hóa qua Prompt Alchemist',
                category: 'system_hack',
                difficulty: 'advanced',
                secretAdvantage: lang === 'en'
                  ? 'Optimized cognitive reasoning structure with strict negative constraints and elimination of AI fluff.'
                  : 'Tối ưu hóa cấu trúc suy luận và loại bỏ hoàn toàn các lỗi sáo rỗng.',
                mechanism: 'Persona Inversion & Explicit Constraints Matrix',
                promptTemplate: prompt,
                variables: [],
                sampleOutputDemo: lang === 'en' ? 'Inspect live execution response' : 'Xem kết quả thực nghiệm trực tiếp',
                howToUse: [lang === 'en' ? 'Send directly to Gemini' : 'Gửi trực tiếp vào Gemini'],
                followUpTricks: [],
                tags: lang === 'en' ? ['Prompt Alchemist', 'Refined'] : ['Prompt Alchemist', 'Tinh chế'],
                icon: 'Wand2'
              });
              setIsModalOpen(true);
            }}
          />
        )}

        {/* VIEW 5: WORKFLOW CHAINS */}
        {activeNavTab === 'workflows' && (
          <WorkflowChainsView />
        )}

        {/* VIEW 6: SAVED TIPS */}
        {activeNavTab === 'saved' && (
          <SavedView
            savedTips={savedTipsList}
            onToggleSave={handleToggleSave}
            onSelectTip={handleOpenTipModal}
            onQuickRun={handleQuickRun}
            onClearAllSaved={handleClearAllSaved}
          />
        )}

      </main>

      {/* Real-time Toast Banner upon new broadcasted tip */}
      <LiveToastNotification
        latestLiveTip={latestLiveTip}
        onDismiss={dismissToast}
        onOpenTip={handleOpenTipModal}
      />

      {/* Tip Detail & Live Interactive AI Modal */}
      <TipDetailModal
        tip={selectedTipForModal}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        isSaved={selectedTipForModal ? savedTipIds.includes(selectedTipForModal.id) : false}
        onToggleSave={handleToggleSave}
      />

      {/* Global API Key Configuration (BYOK) Modal */}
      <ApiKeyModal />

      {/* Footer */}
      <footer className="mt-12 border-t border-[#EAE6DF] bg-[#FFFFFF] py-7 text-xs text-[#7A7670]">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
            <span className="font-serif font-bold text-[#1F1E1D]">{t.appName}</span>
            <span className="text-[#C4BEB4]">•</span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FAF0EB] text-[#A24E33] border border-[#F0DCD5] font-medium text-[11px]">
              <span>🇻🇳</span>
              <span>{t.authorBadge}</span>
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 text-[#8C877E] text-[11px]">
            <span>{t.poweredByGemini}</span>
            <span className="text-[#DCD6CC]">•</span>
            <span>Real-time Workspace Hub</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
