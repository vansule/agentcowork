import React, { useState, useEffect } from 'react';
import { Key, Check, AlertCircle, ExternalLink, Eye, EyeOff, ShieldCheck, Sparkles, X, RefreshCw, ChevronDown, ChevronUp, MousePointerClick, LogIn, Copy } from 'lucide-react';
import { useApiKey } from '../context/ApiKeyContext';
import { useLanguage } from '../context/LanguageContext';

export const ApiKeyModal: React.FC = () => {
  const { apiKey, hasCustomKey, isModalOpen, closeModal, saveKey, clearKey, testKey } = useApiKey();
  const { t, lang } = useLanguage();
  
  const [inputVal, setInputVal] = useState(apiKey);
  const [showKey, setShowKey] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);
  const [showGuide, setShowGuide] = useState(!hasCustomKey); // Show by default if no key

  useEffect(() => {
    if (isModalOpen) {
      setInputVal(apiKey);
      setTestResult(null);
      if (!apiKey) setShowGuide(true);
    }
  }, [isModalOpen, apiKey]);

  if (!isModalOpen) return null;

  const handleTest = async () => {
    if (!inputVal.trim()) {
      setTestResult({
        success: false,
        message: lang === 'vi' ? 'Vui lòng nhập API Key để kiểm tra' : 'Please enter an API Key to test'
      });
      return;
    }
    setIsTesting(true);
    setTestResult(null);

    try {
      const res = await testKey(inputVal.trim());
      setTestResult(res);
    } catch (err: any) {
      setTestResult({
        success: false,
        message: err.message || (lang === 'vi' ? 'Lỗi kết nối kiểm tra key' : 'Error testing API key')
      });
    } finally {
      setIsTesting(false);
    }
  };

  const handleSave = () => {
    saveKey(inputVal);
    closeModal();
  };

  const handleClear = () => {
    clearKey();
    setInputVal('');
    setTestResult({
      success: true,
      message: lang === 'vi' ? 'Đã gỡ bỏ API key cá nhân. Ứng dụng đã chuyển về dùng Key máy chủ miễn phí.' : 'Custom API key removed. Reverted to shared server key.'
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-[#FFFFFF] border border-[#EAE6DF] rounded-2xl shadow-2xl p-6 space-y-5 text-[#1F1E1D]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-[#CC6B49]/10 text-[#CC6B49] flex items-center justify-center border border-[#CC6B49]/20">
              <Key className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-base text-[#1F1E1D]">
                {t.apiKeyModalTitle}
              </h3>
              <p className="text-xs text-[#7A7670]">
                {t.appName} • Bring Your Own Key (BYOK)
              </p>
            </div>
          </div>
          <button
            onClick={closeModal}
            className="p-1.5 rounded-lg text-[#7A7670] hover:text-[#1F1E1D] hover:bg-[#F3EFEA] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Current Active Status Indicator */}
        <div className={`p-3.5 rounded-xl border flex items-center justify-between text-xs ${
          hasCustomKey 
            ? 'bg-emerald-50/80 border-emerald-200 text-emerald-900' 
            : 'bg-[#FAF8F5] border-[#E5DFD5] text-[#5C5852]'
        }`}>
          <div className="flex items-center space-x-2">
            <span className={`w-2.5 h-2.5 rounded-full ${hasCustomKey ? 'bg-emerald-500 animate-pulse' : 'bg-[#CC6B49]'}`} />
            <span className="font-semibold">
              {hasCustomKey ? t.apiKeyStatusCustom : t.apiKeyStatusServer}
            </span>
          </div>
          <span className="text-[11px] px-2 py-0.5 rounded-full bg-white/80 border border-current/20 font-medium">
            {hasCustomKey ? 'BYOK' : 'Shared Free'}
          </span>
        </div>

        <p className="text-xs text-[#5C5852] leading-relaxed">
          {t.apiKeyModalDesc}
        </p>

        {/* Beginner Guide Section */}
        <div className="border border-[#E5DFD5] rounded-xl overflow-hidden bg-[#FAF8F5]">
          <button 
            onClick={() => setShowGuide(!showGuide)}
            className="w-full flex items-center justify-between p-3.5 bg-white hover:bg-[#F3EFEA] transition-colors cursor-pointer"
          >
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-[#CC6B49]" />
              <span className="font-semibold text-xs text-[#1F1E1D]">{t.apiKeyGuideTitle}</span>
            </div>
            {showGuide ? <ChevronUp className="w-4 h-4 text-[#7A7670]" /> : <ChevronDown className="w-4 h-4 text-[#7A7670]" />}
          </button>
          
          {showGuide && (
            <div className="p-4 space-y-4 border-t border-[#E5DFD5] text-xs">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                  <MousePointerClick className="w-3.5 h-3.5" />
                </div>
                <div>
                  <p className="font-medium text-[#1F1E1D] mb-1">{t.apiKeyGuideStep1}</p>
                  <a
                    href="https://aistudio.google.com/app/apikey"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg transition-colors border border-blue-200 font-semibold"
                  >
                    <span>Google AI Studio</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                  <LogIn className="w-3.5 h-3.5" />
                </div>
                <p className="font-medium text-[#1F1E1D] leading-relaxed pt-1">
                  {t.apiKeyGuideStep2}
                </p>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 rounded-full bg-[#CC6B49]/20 text-[#CC6B49] flex items-center justify-center shrink-0 mt-0.5">
                  <Copy className="w-3 h-3" />
                </div>
                <p className="font-medium text-[#1F1E1D] leading-relaxed pt-1">
                  {t.apiKeyGuideStep3}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Input Field */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-[#1F1E1D] block">
            {t.apiKeyLabel}
          </label>
          <div className="relative flex items-center">
            <input
              type={showKey ? 'text' : 'password'}
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder={t.apiKeyPlaceholder}
              className="w-full text-xs font-mono bg-[#FAF8F5] border border-[#DCD6CC] focus:border-[#CC6B49] focus:ring-1 focus:ring-[#CC6B49] rounded-xl px-3.5 py-2.5 pr-20 outline-none transition-all"
            />
            <div className="absolute right-2 flex items-center space-x-1">
              <button
                type="button"
                onClick={() => setShowKey(!showKey)}
                className="p-1 text-[#7A7670] hover:text-[#1F1E1D] transition-colors"
                title={showKey ? 'Hide' : 'Show'}
              >
                {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Test Result Message */}
        {testResult && (
          <div className={`p-3 rounded-xl text-xs flex items-start space-x-2 ${
            testResult.success 
              ? 'bg-emerald-50 border border-emerald-200 text-emerald-800' 
              : 'bg-rose-50 border border-rose-200 text-rose-800'
          }`}>
            {testResult.success ? (
              <Check className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-600 mt-0.5 shrink-0" />
            )}
            <span className="leading-relaxed">{testResult.message}</span>
          </div>
        )}

        {/* Privacy Note */}
        <div className="p-3 bg-[#FAF8F5] border border-[#EAE6DF] rounded-xl flex items-center space-x-2.5 text-[11px] text-[#7A7670]">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{t.apiKeyHelpText}</span>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-2 border-t border-[#EAE6DF]">
          <div>
            {hasCustomKey && (
              <button
                type="button"
                onClick={handleClear}
                className="text-xs text-rose-600 hover:text-rose-700 hover:underline font-medium cursor-pointer"
              >
                {t.apiKeyRemoveBtn}
              </button>
            )}
          </div>
          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={handleTest}
              disabled={isTesting || !inputVal.trim()}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold border border-[#DCD6CC] bg-[#FAF8F5] hover:bg-[#EFECE6] text-[#1F1E1D] transition-all disabled:opacity-40 cursor-pointer flex items-center space-x-1.5"
            >
              {isTesting ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#CC6B49]" />
                  <span>{t.apiKeyTesting}</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5 text-[#CC6B49]" />
                  <span>{t.apiKeyTestBtn}</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#CC6B49] hover:bg-[#B85B3A] text-white shadow-xs transition-all cursor-pointer"
            >
              {t.apiKeySaveBtn}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
