import React, { useState, useEffect } from 'react';
import { Navbar, MainNavTab } from './components/Navbar';
import { ApiKeyModal } from './components/ApiKeyModal';
import { UnifiedEnterpriseWorkspace } from './components/UnifiedEnterpriseWorkspace';
import { SavedReportsView } from './components/SavedReportsView';
import { SharedReportViewer } from './components/SharedReportViewer';
import { useLanguage } from './context/LanguageContext';
import { trackPageView, trackEvent } from './lib/analytics';

export default function App() {
  const { lang, t } = useLanguage();
  const [activeNavTab, setActiveNavTab] = useState<MainNavTab>('cowork');

  // URL Parameter Detection for Shared Report link (?report=id)
  const [sharedReportId, setSharedReportId] = useState<string | null>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('report');
    } catch (e) {
      return null;
    }
  });

  // Track Google Analytics 4 page views & tab navigation
  useEffect(() => {
    trackPageView(`/${activeNavTab}`, `Omni Cowork Studio - ${activeNavTab.toUpperCase()}`);
    trackEvent('navigate_tab', {
      tab_name: activeNavTab,
      language: lang,
    });
  }, [activeNavTab, lang]);

  const handleSendToCowork = (promptText: string) => {
    try {
      localStorage.setItem('omni_workspace_prompt', promptText);
    } catch (e) {}
    setActiveNavTab('cowork');
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent('omni_set_prompt', { detail: promptText }));
    }, 60);
  };

  const handleSendToChat = (promptText: string) => {
    handleSendToCowork(promptText);
  };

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
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">

        {/* VIEW 1.8: UNIFIED ENTERPRISE COWORK WORKSPACE */}
        {activeNavTab === 'cowork' && (
          <UnifiedEnterpriseWorkspace />
        )}

        {/* VIEW 1.9: SAVED REPORTS */}
        {activeNavTab === 'saved' && (
          <SavedReportsView />
        )}

      </main>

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
