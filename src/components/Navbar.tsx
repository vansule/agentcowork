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
  Sliders,
  Settings
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useApiKey } from '../context/ApiKeyContext';
import { GeminiStatusIndicator } from './GeminiStatusIndicator';

export type MainNavTab = 'cowork' | 'saved';

interface NavbarProps {
  activeTab: MainNavTab;
  setActiveTab: (tab: MainNavTab) => void;
  savedCount?: number;
  onlineCount?: number;
  isConnected?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  activeTab, 
  setActiveTab,
  onlineCount = 1,
  isConnected = true
}) => {
  const { lang, setLang, t } = useLanguage();
  const { hasCustomKey, openModal } = useApiKey();
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const moreMenuRef = useRef<HTMLDivElement>(null);
  const settingsRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (moreMenuRef.current && !moreMenuRef.current.contains(event.target as Node)) {
        setIsMoreMenuOpen(false);
      }
      if (settingsRef.current && !settingsRef.current.contains(event.target as Node)) {
        setIsSettingsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isSecondaryActive = ['alchemist', 'workflows', 'saved'].includes(activeTab);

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

          {/* 2. Primary Navigation Tabs (Clean Enterprise Design) */}
          <nav className="flex items-center space-x-1.5 sm:space-x-2 py-1 shrink-0 overflow-visible">
            
            {/* 🔥 COWORK WORKSPACE TAB (Default & Prominent) */}
            <button
              id="nav-cowork-btn"
              onClick={() => setActiveTab('cowork')}
              className={`flex items-center space-x-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 ${
                activeTab === 'cowork'
                  ? 'bg-[#CC6B49] text-white shadow-sm ring-2 ring-[#CC6B49]/20'
                  : 'text-[#8C4A32] bg-[#FAF0EB] hover:bg-[#F5E5DC] border border-[#F0DCD5]'
              }`}
            >
              <FolderTree className="w-4 h-4 shrink-0" />
              <span>{lang === 'en' ? 'Enterprise Workspace' : 'Không Gian Thẩm Định (Workspace)'}</span>
              <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded-md uppercase tracking-wider ${
                activeTab === 'cowork' ? 'bg-white/20 text-white' : 'bg-[#CC6B49] text-white'
              }`}>
                {lang === 'en' ? 'PRO' : 'CHÍNH'}
              </span>
            </button>

            {/* 💼 SAVED REPORTS */}
            <button
              onClick={() => setActiveTab('saved')}
              className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer shrink-0 ${
                activeTab === 'saved'
                  ? 'bg-[#2D2B28] text-white shadow-sm'
                  : 'text-[#6B665F] hover:text-[#1F1E1D] hover:bg-[#EFECE6] bg-[#FFFFFF] border border-[#EAE6DF]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5 shrink-0" />
              <span>{lang === 'en' ? 'Saved Reports' : 'Báo Cáo Đã Lưu'}</span>
            </button>

          </nav>

          {/* 3. Right Action Tools: Settings Dropdown */}
          <div className="flex items-center space-x-1.5 sm:space-x-2 shrink-0 relative" ref={settingsRef}>
            
            <GeminiStatusIndicator />

            <button
              onClick={() => setIsSettingsOpen(!isSettingsOpen)}
              className="p-2 rounded-xl text-[#5C5852] hover:bg-[#EFECE6] hover:text-[#1F1E1D] transition-colors cursor-pointer relative"
              title={lang === 'en' ? 'Settings' : 'Cài đặt'}
            >
              <Settings className="w-5 h-5" />
              {hasCustomKey && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-500 border border-white"></span>
              )}
            </button>

            {isSettingsOpen && (
              <div className="absolute right-0 top-full mt-2 w-64 bg-[#FFFFFF] rounded-2xl border border-[#EAE6DF] shadow-2xl py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className="px-4 py-2 text-[10px] font-bold text-[#8C8780] uppercase tracking-wider border-b border-[#F0ECE6] mb-1">
                  {lang === 'en' ? 'Preferences' : 'Tùy chỉnh hệ thống'}
                </div>
                
                {/* Language Selection */}
                <div className="px-4 py-2.5">
                  <div className="text-xs font-semibold text-[#4A463F] mb-2">{lang === 'en' ? 'Language / Ngôn ngữ' : 'Ngôn ngữ / Language'}</div>
                  <div className="flex items-center bg-[#EFECE6] p-1 rounded-xl border border-[#E5DFD5] text-[11px] font-semibold select-none">
                    <button
                      type="button"
                      onClick={() => { setLang('vi'); setIsSettingsOpen(false); }}
                      className={`flex-1 py-1.5 px-2 rounded-lg transition-all cursor-pointer text-center ${
                        lang === 'vi' 
                          ? 'bg-[#FFFFFF] text-[#CC6B49] shadow-2xs font-bold' 
                          : 'text-[#7A7670] hover:text-[#1F1E1D]'
                      }`}
                    >
                      🇻🇳 Tiếng Việt
                    </button>
                    <button
                      type="button"
                      onClick={() => { setLang('en'); setIsSettingsOpen(false); }}
                      className={`flex-1 py-1.5 px-2 rounded-lg transition-all cursor-pointer text-center ${
                        lang === 'en' 
                          ? 'bg-[#FFFFFF] text-[#CC6B49] shadow-2xs font-bold' 
                          : 'text-[#7A7670] hover:text-[#1F1E1D]'
                      }`}
                    >
                      🇬🇧 English
                    </button>
                  </div>
                </div>

                <div className="border-t border-[#F0ECE6] my-1"></div>

                {/* API Key BYOK Menu Item */}
                <button
                  type="button"
                  onClick={() => { openModal(); setIsSettingsOpen(false); }}
                  className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-[#FAF8F5] transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-1.5 rounded-lg ${hasCustomKey ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                      <Key className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-[#1F1E1D]">
                        {lang === 'en' ? 'API Configuration' : 'Cấu hình API Key'}
                      </div>
                      <div className="text-[10px] text-[#8C8780]">
                        {hasCustomKey 
                          ? (lang === 'en' ? 'Using custom key' : 'Đang dùng key cá nhân')
                          : (lang === 'en' ? 'Using default key' : 'Đang dùng key mặc định')
                        }
                      </div>
                    </div>
                  </div>
                  <div className={`w-2 h-2 rounded-full ${hasCustomKey ? 'bg-emerald-500' : 'bg-slate-300'}`}></div>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
