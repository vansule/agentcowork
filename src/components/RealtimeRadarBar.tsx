import React, { useState, useEffect } from 'react';
import { 
  Radio, 
  Sparkles, 
  Users, 
  Loader2, 
  Zap, 
  Activity, 
  RefreshCw, 
  BellRing,
  CheckCircle2
} from 'lucide-react';
import { GeminiTip } from '../types';
import { apiFetch } from '../utils/apiClient';
import { useLanguage } from '../context/LanguageContext';

interface RealtimeRadarBarProps {
  isConnected: boolean;
  onlineCount: number;
  onTipDiscovered?: (tip: GeminiTip) => void;
  onOpenTipModal: (tip: GeminiTip) => void;
}

export const RealtimeRadarBar: React.FC<RealtimeRadarBarProps> = ({
  isConnected,
  onlineCount,
  onOpenTipModal
}) => {
  const { lang, t } = useLanguage();
  const [isScanning, setIsScanning] = useState(false);
  const [scanMessage, setScanMessage] = useState<string | null>(null);
  const [autoRadarEnabled, setAutoRadarEnabled] = useState(false);

  const handleScanNewTip = async () => {
    setIsScanning(true);
    setScanMessage(lang === 'en' 
      ? 'Radar connecting to Gemini 3.7 to discover unpublished strategies...' 
      : 'Radar đang kết nối Gemini 3.7 để truy quét kỹ thuật chưa công bố...');

    try {
      const res = await apiFetch('/api/gemini/discover-live-tip', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ language: lang })
      });

      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || (lang === 'en' ? 'Error scanning new strategy' : 'Lỗi khi quét bí quyết mới'));
      }

      setScanMessage(lang === 'en' 
        ? `Discovered & Broadcast Realtime: "${data.tip.title}"` 
        : `Đã phát hiện & đẩy Realtime: "${data.tip.title}"`);
      setTimeout(() => {
        setScanMessage(null);
      }, 4000);
    } catch (err: any) {
      console.error(err);
      setScanMessage(lang === 'en' ? `Scan error: ${err.message}` : `Lỗi quét: ${err.message}`);
      setTimeout(() => setScanMessage(null), 4000);
    } finally {
      setIsScanning(false);
    }
  };

  // Auto-radar timer if enabled
  useEffect(() => {
    if (!autoRadarEnabled) return;
    const interval = setInterval(() => {
      if (!isScanning) {
        handleScanNewTip();
      }
    }, 60000); // every 60s
    return () => clearInterval(interval);
  }, [autoRadarEnabled, isScanning, lang]);

  return (
    <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-950 text-white rounded-2xl p-4 border border-blue-500/20 shadow-md">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Left: Real-time Status Badge */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center">
            <span className={`w-3 h-3 rounded-full ${isConnected ? 'bg-emerald-400' : 'bg-amber-400'}`}></span>
            {isConnected && (
              <span className="absolute w-4 h-4 rounded-full bg-emerald-400/40 animate-ping"></span>
            )}
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-100 flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                <span>Real-Time Discovery Radar</span>
              </span>
              <span className="text-[10px] font-semibold bg-blue-500/20 text-blue-300 border border-blue-400/30 px-2 py-0.5 rounded-full flex items-center gap-1">
                <Users className="w-3 h-3 text-cyan-300" />
                <span>{onlineCount} {lang === 'en' ? 'online' : 'đang online'}</span>
              </span>
            </div>
            <p className="text-[11px] text-slate-300 mt-0.5">
              {scanMessage || (lang === 'en' 
                ? 'System continuously scans & broadcasts newly discovered Gemini strategies' 
                : 'Hệ thống tự động đồng bộ & đẩy ngay mẹo Gemini mới khi được phát hiện')}
            </p>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            id="toggle-auto-radar-btn"
            onClick={() => setAutoRadarEnabled(!autoRadarEnabled)}
            className={`text-xs px-3 py-1.5 rounded-xl font-semibold border transition-all flex items-center gap-1.5 cursor-pointer ${
              autoRadarEnabled
                ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-300'
                : 'bg-white/5 border-white/15 text-slate-300 hover:bg-white/10'
            }`}
          >
            <Activity className={`w-3.5 h-3.5 ${autoRadarEnabled ? 'text-emerald-400' : 'text-slate-400'}`} />
            <span>
              {autoRadarEnabled 
                ? (lang === 'en' ? 'Auto-Radar: ACTIVE' : 'Auto-Radar: ĐANG BẬT') 
                : (lang === 'en' ? 'Enable Auto-Scan' : 'Bật Auto-Quét')}
            </span>
          </button>

          <button
            id="manual-scan-radar-btn"
            onClick={handleScanNewTip}
            disabled={isScanning}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold text-xs shadow-md shadow-cyan-500/20 disabled:opacity-50 transition-all cursor-pointer"
          >
            {isScanning ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>{lang === 'en' ? 'Scanning AI...' : 'Đang quét AI...'}</span>
              </>
            ) : (
              <>
                <Zap className="w-3.5 h-3.5 fill-current text-amber-300" />
                <span>{lang === 'en' ? 'Scan & Broadcast Strategy' : 'Quét & Đẩy Tip Mới Ngay'}</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
