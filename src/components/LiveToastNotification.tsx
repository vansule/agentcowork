import React from 'react';
import { Sparkles, X, ArrowRight, Zap, Play } from 'lucide-react';
import { GeminiTip } from '../types';

interface LiveToastNotificationProps {
  latestLiveTip: { tip: GeminiTip; timestamp: number; author?: string } | null;
  onDismiss: () => void;
  onOpenTip: (tip: GeminiTip) => void;
}

export const LiveToastNotification: React.FC<LiveToastNotificationProps> = ({
  latestLiveTip,
  onDismiss,
  onOpenTip
}) => {
  if (!latestLiveTip) return null;

  const { tip, author } = latestLiveTip;

  return (
    <div className="fixed bottom-5 right-5 z-50 max-w-md w-full animate-in slide-in-from-bottom-5 fade-in duration-300">
      <div className="bg-slate-900/95 backdrop-blur-md text-white rounded-2xl p-4 shadow-2xl border-2 border-cyan-400/50 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
            </span>
            <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/30">
              ⚡ Real-Time Push Update
            </span>
          </div>

          <button
            onClick={onDismiss}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div>
          <h4 className="text-sm font-bold text-white line-clamp-1">
            {tip.title}
          </h4>
          <p className="text-xs text-slate-300 mt-0.5 line-clamp-2 leading-relaxed">
            {tip.tagline}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1">
          <span className="text-[10px] text-slate-400">
            {author ? `Phát hiện bởi: ${author}` : 'Vừa cập nhật thời gian thực'}
          </span>
          <button
            onClick={() => {
              onOpenTip(tip);
              onDismiss();
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold text-xs shadow-md transition-all cursor-pointer"
          >
            <Play className="w-3 h-3 fill-current" />
            <span>Mở & Chạy Thử Ngay</span>
          </button>
        </div>
      </div>
    </div>
  );
};
