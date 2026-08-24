import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, 
  Bookmark, 
  Wand2, 
  Compass, 
  GitBranch, 
  Lightbulb, 
  Radio, 
  MessageSquareText, 
  Layers, 
  Briefcase,
  Key,
  Globe,
  ChevronDown,
  FolderTree,
  Zap,
  Sliders
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useApiKey } from '../context/ApiKeyContext';

interface NavbarProps {
  activeTab: 'library' | 'chat' | 'cowork' | 'industry_prompts' | 'generator' | 'alchemist' | 'workflows' | 'saved' | 'live_feed';
  setActiveTab: (tab: 'library' | 'chat' | 'cowork' | 'industry_prompts' | 'generator' | 'alchemist' | 'workflows' | 'saved' | 'live_feed') => void;
  savedCount: number;
  onlineCount?: number;
  isConnected?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  activeTab, 
  setActiveTab, 
  savedCount,
  onlineCount = 1,
  isConnected = true
}) => {
  const { lang, setLang, t } = useLanguage();
  const { hasCustomKey, openModal } = useApiKey();
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);
  const moreMenuRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (moreMenuRef.current && !moreMenuRef.current.contains(event.target as Node)) {
        setIsMoreMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isSecondaryActive = ['alchemist', 'workflows', 'generator', 'live_feed', 'saved'].includes(activeTab);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#EAE6DF] bg-[#FAF8F5]/95 backdrop-blur-md transition-all">
      <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6">
        <div className="flex items-center justify-between h-16 gap-2 sm:gap-4">
          
          {/* 1. Brand Logo & Title */}
          <div 
            id="brand-logo"
            onClick={() => setActiveTab('cowork')}
            className="flex items-center space-x-2 cursor-pointer group select-none shrink-0"
            title="Omni Cowork Studio"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#CC6B49] text-white flex items-center justify-center shadow-xs group-hover:bg-[#B85B3A] transition-colors">
              <Layers className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-serif font-bold text-sm sm:text-base text-[#1F1E1D] tracking-tight">
                  Omni Cowork
                </span>
                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-[#FAF0EB] text-[#CC6B49] border border-[#F0DCD5]">
                  PRO
                </span>
              </div>
              <p className="text-[10px] text-[#7A7670] hidden lg:block leading-tight">
                {lang === 'en' ? 'Multimodal Workspace & AI Intelligence' : 'Không Gian Trí Tuệ AI & Đa Tệp'}
              </p>
            </div>
          </div>

          {/* 2. Primary Navigation Tabs (High Visibility & Never Clipped) */}
          <nav className="flex items-center space-x-1 sm:space-x-1.5 py-1 shrink-0 overflow-visible">
            
            {/* 🔥 COWORK WORKSPACE TAB (Prominently Highlighted) */}
            <button
              id="nav-cowork-btn"
              onClick={() => setActiveTab('cowork')}
              className={`flex items-center space-x-1.5 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer shrink-0 ${
                activeTab === 'cowork'
                  ? 'bg-[#CC6B49] text-white shadow-sm ring-2 ring-[#CC6B49]/20'
                  : 'text-[#8C4A32] bg-[#FAF0EB] hover:bg-[#F5E5DC] border border-[#F0DCD5]'
              }`}
            >
              <FolderTree className="w-4 h-4 shrink-0" />
              <span>{lang === 'en' ? 'Cowork Workspace' : 'Không Gian Cowork'}</span>
              <span className={`text-[9px] font-extrabold px-1.5 py-0.2 rounded-full uppercase tracking-wider ${
                activeTab === 'cowork' ? 'bg-white/20 text-white' : 'bg-[#CC6B49] text-white'
              }`}>
                {lang === 'en' ? 'FILES' : 'ĐA TỆP'}
              </span>
            </button>

            {/* 💬 CHAT OMNI TAB */}
            <button
              id="nav-chat-btn"
              onClick={() => setActiveTab('chat')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 sm:py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer shrink-0 ${
                activeTab === 'chat'
                  ? 'bg-[#2D2B28] text-white shadow-sm'
                  : 'text-[#4A463F] bg-[#FFFFFF] hover:bg-[#F5F2EB] border border-[#EAE6DF]'
              }`}
            >
              <MessageSquareText className="w-4 h-4 shrink-0" />
              <span>{lang === 'en' ? 'Chat & Artifacts' : 'Omni Chat & Artifacts'}</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            </button>

            {/* 💼 INDUSTRY MATRIX PROMPTS */}
            <button
              id="nav-industry-prompts-btn"
              onClick={() => setActiveTab('industry_prompts')}
              className={`flex items-center space-x-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl text-xs font-medium transition-all cursor-pointer shrink-0 ${
                activeTab === 'industry_prompts'
                  ? 'bg-[#2D2B28] text-white font-semibold shadow-sm'
                  : 'text-[#6B665F] hover:text-[#1F1E1D] hover:bg-[#EFECE6]'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">{lang === 'en' ? 'Industry Matrix' : 'Ma Trận Ngành'}</span>
              <span className="sm:hidden">{lang === 'en' ? 'Matrix' : 'Ngành'}</span>
            </button>

            {/* 📚 KHO TRI THỨC (PLAYBOOK) */}
            <button
              id="nav-library-btn"
              onClick={() => setActiveTab('library')}
              className={`flex items-center space-x-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl text-xs font-medium transition-all cursor-pointer shrink-0 ${
                activeTab === 'library'
                  ? 'bg-[#2D2B28] text-white font-semibold shadow-sm'
                  : 'text-[#6B665F] hover:text-[#1F1E1D] hover:bg-[#EFECE6]'
              }`}
            >
              <Compass className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden md:inline">{lang === 'en' ? 'Playbook Library' : 'Kho Tri Thức'}</span>
              <span className="md:hidden">{lang === 'en' ? 'Library' : 'Kho Tip'}</span>
            </button>

            {/* ✨ MORE TOOLS DROPDOWN (Lò Luyện Prompt, Workflows, Sinh Tip, Radar, Đã Lưu) */}
            <div className="relative shrink-0" ref={moreMenuRef}>
              <button
                id="nav-more-tools-btn"
                type="button"
                onClick={() => setIsMoreMenuOpen(prev => !prev)}
                className={`flex items-center space-x-1 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                  isSecondaryActive
                    ? 'bg-[#FAF0E6] text-[#8C5D4B] font-semibold border border-[#E8C2A8]'
                    : 'text-[#6B665F] hover:text-[#1F1E1D] hover:bg-[#EFECE6] border border-transparent'
                }`}
              >
                <Sliders className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden sm:inline">{lang === 'en' ? 'Deep Tools' : 'Công Cụ'}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isMoreMenuOpen ? 'rotate-180' : ''}`} />
                {savedCount > 0 && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#CC6B49]"></span>
                )}
              </button>

              {/* Dropdown Menu */}
              {isMoreMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-64 bg-[#FFFFFF] rounded-2xl border border-[#EAE6DF] shadow-2xl py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="px-3.5 py-1.5 text-[10px] font-bold text-[#8C8780] uppercase tracking-wider border-b border-[#F0ECE6]">
                    {lang === 'en' ? 'AI Engineering Suite' : 'Bộ Công Cụ Chuyên Sâu'}
                  </div>

                  <button
                    id="nav-alchemist-dropdown-item"
                    onClick={() => { setActiveTab('alchemist'); setIsMoreMenuOpen(false); }}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 text-xs text-left cursor-pointer transition-colors ${
                      activeTab === 'alchemist' ? 'bg-[#FAF0EB] text-[#CC6B49] font-bold' : 'text-[#4A463F] hover:bg-[#FAF8F5]'
                    }`}
                  >
                    <Wand2 className="w-4 h-4 text-[#CC6B49] shrink-0" />
                    <div>
                      <div className="font-semibold">{t.navAlchemist}</div>
                      <div className="text-[10px] text-[#8C8780]">{lang === 'en' ? 'Prompt optimization & synthesis' : 'Tối ưu hóa câu lệnh chuẩn quốc tế'}</div>
                    </div>
                  </button>

                  <button
                    id="nav-workflows-dropdown-item"
                    onClick={() => { setActiveTab('workflows'); setIsMoreMenuOpen(false); }}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 text-xs text-left cursor-pointer transition-colors ${
                      activeTab === 'workflows' ? 'bg-[#FAF0EB] text-[#CC6B49] font-bold' : 'text-[#4A463F] hover:bg-[#FAF8F5]'
                    }`}
                  >
                    <GitBranch className="w-4 h-4 text-[#CC6B49] shrink-0" />
                    <div>
                      <div className="font-semibold">{t.navWorkflows}</div>
                      <div className="text-[10px] text-[#8C8780]">{lang === 'en' ? 'Multi-step reasoning pipelines' : 'Quy trình thực thi đa bước tự động'}</div>
                    </div>
                  </button>

                  <button
                    id="nav-generator-dropdown-item"
                    onClick={() => { setActiveTab('generator'); setIsMoreMenuOpen(false); }}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 text-xs text-left cursor-pointer transition-colors ${
                      activeTab === 'generator' ? 'bg-[#FAF0EB] text-[#CC6B49] font-bold' : 'text-[#4A463F] hover:bg-[#FAF8F5]'
                    }`}
                  >
                    <Lightbulb className="w-4 h-4 text-[#CC6B49] shrink-0" />
                    <div>
                      <div className="font-semibold">{t.navGenerator}</div>
                      <div className="text-[10px] text-[#8C8780]">{lang === 'en' ? 'Custom bespoke playbook generator' : 'Sinh bí quyết may đo theo ngành'}</div>
                    </div>
                  </button>

                  <button
                    id="nav-live-feed-dropdown-item"
                    onClick={() => { setActiveTab('live_feed'); setIsMoreMenuOpen(false); }}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 text-xs text-left cursor-pointer transition-colors ${
                      activeTab === 'live_feed' ? 'bg-[#FAF0EB] text-[#CC6B49] font-bold' : 'text-[#4A463F] hover:bg-[#FAF8F5]'
                    }`}
                  >
                    <Radio className="w-4 h-4 text-emerald-600 shrink-0" />
                    <div>
                      <div className="font-semibold flex items-center gap-1.5">
                        <span>{t.navRadar}</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      </div>
                      <div className="text-[10px] text-[#8C8780]">{lang === 'en' ? 'Live stream & community discovery' : 'Dòng chảy tri thức thời gian thực'}</div>
                    </div>
                  </button>

                  <div className="border-t border-[#F0ECE6] my-1"></div>

                  <button
                    id="nav-saved-dropdown-item"
                    onClick={() => { setActiveTab('saved'); setIsMoreMenuOpen(false); }}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 text-xs text-left cursor-pointer transition-colors ${
                      activeTab === 'saved' ? 'bg-[#FAF0EB] text-[#CC6B49] font-bold' : 'text-[#4A463F] hover:bg-[#FAF8F5]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Bookmark className="w-4 h-4 text-[#CC6B49] shrink-0" />
                      <span className="font-semibold">{t.navSaved}</span>
                    </div>
                    {savedCount > 0 && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] bg-[#FAF0EB] text-[#CC6B49] font-bold">
                        {savedCount}
                      </span>
                    )}
                  </button>
                </div>
              )}
            </div>

          </nav>

          {/* 3. Right Action Tools: Language Selector + API Key (BYOK) */}
          <div className="flex items-center space-x-1.5 sm:space-x-2 shrink-0">
            
            {/* Language Switcher Pill */}
            <div className="flex items-center bg-[#EFECE6] p-0.5 rounded-xl border border-[#E5DFD5] text-[11px] font-semibold select-none">
              <button
                type="button"
                id="lang-vi-btn"
                onClick={() => setLang('vi')}
                className={`px-2 py-1 rounded-lg transition-all cursor-pointer ${
                  lang === 'vi' 
                    ? 'bg-[#FFFFFF] text-[#CC6B49] shadow-2xs font-bold' 
                    : 'text-[#7A7670] hover:text-[#1F1E1D]'
                }`}
                title="Tiếng Việt"
              >
                🇻🇳 VI
              </button>
              <button
                type="button"
                id="lang-en-btn"
                onClick={() => setLang('en')}
                className={`px-2 py-1 rounded-lg transition-all cursor-pointer ${
                  lang === 'en' 
                    ? 'bg-[#FFFFFF] text-[#CC6B49] shadow-2xs font-bold' 
                    : 'text-[#7A7670] hover:text-[#1F1E1D]'
                }`}
                title="English"
              >
                🇬🇧 EN
              </button>
            </div>

            {/* API Key BYOK Button */}
            <button
              id="api-key-config-btn"
              type="button"
              onClick={openModal}
              className={`flex items-center space-x-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                hasCustomKey
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100 shadow-2xs'
                  : 'bg-[#FAF8F5] text-[#5C5852] border-[#DCD6CC] hover:bg-[#EFECE6] hover:text-[#1F1E1D]'
              }`}
              title={t.apiKeyBtnTooltip}
            >
              <div className="relative">
                <Key className="w-3.5 h-3.5 text-current" />
                <span className={`absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full ${hasCustomKey ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
              </div>
              <span className="hidden md:inline font-medium">
                {hasCustomKey ? t.apiKeyUsingCustom : t.apiKeyUsingDefault}
              </span>
            </button>

          </div>

        </div>
      </div>
    </header>
  );
};
