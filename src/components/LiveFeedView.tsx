import React, { useState } from 'react';
import { 
  Radio, 
  Sparkles, 
  Users, 
  Loader2, 
  Zap, 
  Activity, 
  TrendingUp, 
  Clock, 
  Play, 
  Bookmark,
  CheckCircle2,
  RefreshCw,
  BellRing
} from 'lucide-react';
import { GeminiTip } from '../types';
import { TipCard } from './TipCard';
import confetti from 'canvas-confetti';

interface LiveFeedViewProps {
  tips: GeminiTip[];
  onlineCount: number;
  isConnected: boolean;
  liveEvents: Array<{ id: string; text: string; time: string; tipId?: string }>;
  savedTipIds: string[];
  onToggleSave: (tipId: string) => void;
  onSelectTip: (tip: GeminiTip) => void;
  onQuickRun: (tip: GeminiTip) => void;
  onUpvote: (tipId: string) => void;
}

export const LiveFeedView: React.FC<LiveFeedViewProps> = ({
  tips,
  onlineCount,
  isConnected,
  liveEvents,
  savedTipIds,
  onToggleSave,
  onSelectTip,
  onQuickRun,
  onUpvote,
}) => {
  const [isScanning, setIsScanning] = useState(false);
  const [scanCategory, setScanCategory] = useState<string>('work');
  const [scanFocus, setScanFocus] = useState<string>('');
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const handleTriggerDiscovery = async () => {
    setIsScanning(true);
    setStatusNotice('Đang kích hoạt Gemini 3.7 Radar để trích xuất bí quyết độc bản...');

    try {
      const res = await fetch('/api/gemini/discover-live-tip', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: scanCategory,
          focusTopic: scanFocus.trim() || undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || 'Lỗi khi quét bí quyết mới');
      }

      setStatusNotice(`Thành công! Đã phát hiện và đẩy bí quyết: "${data.tip.title}" tới toàn bộ người dùng!`);
      try {
        confetti({
          particleCount: 80,
          spread: 80,
          origin: { y: 0.6 }
        });
      } catch (e) {}
      setTimeout(() => setStatusNotice(null), 5000);
    } catch (err: any) {
      console.error(err);
      setStatusNotice(`Lỗi: ${err.message}`);
      setTimeout(() => setStatusNotice(null), 5000);
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 py-2">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-cyan-950 via-slate-900 to-indigo-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden border border-cyan-500/30">
        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          
          <div className="lg:col-span-8 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-400/30 text-cyan-200 text-xs font-semibold">
              <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span>Real-Time Push Broadcast Network</span>
            </div>
            
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Radar Trực Tuyến & Cập Nhật Mẹo Thời Gian Thực
            </h1>
            
            <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
              Mỗi khi một người dùng tạo tip may đo hoặc hệ thống AI phát hiện thủ thuật mới, dữ liệu sẽ được <strong>đẩy tức thì qua WebSockets</strong> tới toàn bộ thành viên đang kết nối mà không cần tải lại trang.
            </p>
          </div>

          {/* Quick Metrics Badge */}
          <div className="lg:col-span-4 bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15 space-y-3">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
              <span className="flex items-center gap-1.5">
                <span className={`w-2.5 h-2.5 rounded-full ${isConnected ? 'bg-emerald-400 animate-ping' : 'bg-amber-400'}`}></span>
                Trạng Thái WebSocket
              </span>
              <span className={isConnected ? 'text-emerald-300 font-bold' : 'text-amber-300 font-bold'}>
                {isConnected ? 'Đang Trực Tuyến' : 'Đang Kết Nối Lại...'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1 border-t border-white/10 text-center">
              <div className="p-2.5 rounded-xl bg-black/30">
                <span className="block text-lg font-black text-cyan-300">{onlineCount}</span>
                <span className="text-[10px] text-slate-300 font-medium">Người Đang Online</span>
              </div>
              <div className="p-2.5 rounded-xl bg-black/30">
                <span className="block text-lg font-black text-white">{tips.length}</span>
                <span className="text-[10px] text-slate-300 font-medium">Tổng Bí Quyết Live</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Discovery Action Card */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-5">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-cyan-600" />
            <h3 className="font-bold text-slate-900 text-sm">
              Kích Hoạt AI Radar Quét & Đẩy Bí Quyết Mới Thời Gian Thực
            </h3>
          </div>
          <span className="text-xs text-slate-500 font-medium">
            Phát hiện thủ thuật chưa từng công bố trên Internet
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          
          <div className="md:col-span-4 space-y-1">
            <label className="text-xs font-bold text-slate-700">Lĩnh vực cần quét:</label>
            <select
              value={scanCategory}
              onChange={(e) => setScanCategory(e.target.value)}
              className="w-full text-xs font-medium text-slate-800 bg-slate-50 border border-slate-300 rounded-xl p-2.5 outline-none focus:border-cyan-500"
            >
              <option value="work">💼 Công Việc & Năng Suất Đỉnh Cao</option>
              <option value="learning">🧠 Tư Duy, Trí Nhớ & Học Siêu Tốc</option>
              <option value="lifestyle">🏡 Cuộc Sống, Sức Khỏe & Ẩm Thực</option>
              <option value="creative">🎨 Sáng Tạo Nội Dung & Visual</option>
              <option value="system_hack">⚡ System Prompt & LLM Engineering</option>
            </select>
          </div>

          <div className="md:col-span-5 space-y-1">
            <label className="text-xs font-bold text-slate-700">Chủ đề mong muốn (Tùy chọn):</label>
            <input
              type="text"
              value={scanFocus}
              onChange={(e) => setScanFocus(e.target.value)}
              placeholder="VD: Chống kiệt sức, đàm phán hợp đồng, gỡ bug logic..."
              className="w-full text-xs text-slate-900 bg-slate-50 border border-slate-300 rounded-xl p-2.5 outline-none focus:border-cyan-500"
            />
          </div>

          <div className="md:col-span-3 flex items-end">
            <button
              onClick={handleTriggerDiscovery}
              disabled={isScanning}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-bold text-xs shadow-md shadow-cyan-500/20 disabled:opacity-50 transition-all cursor-pointer"
            >
              {isScanning ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Đang Quét AI...</span>
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4 text-amber-300 fill-current" />
                  <span>Quét & Đẩy Live Ngay</span>
                </>
              )}
            </button>
          </div>

        </div>

        {statusNotice && (
          <div className="p-3.5 rounded-xl bg-cyan-50 border border-cyan-200 text-xs text-cyan-900 flex items-center gap-2 animate-in fade-in duration-200">
            <CheckCircle2 className="w-4 h-4 text-cyan-600 shrink-0" />
            <span className="font-medium">{statusNotice}</span>
          </div>
        )}
      </div>

      {/* Live Stream Grid + Activity Log */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Main Feed: Live Tips List */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-500 animate-ping"></span>
              Luồng Bí Quyết Mới Nhất ({tips.length})
            </h3>
            <span className="text-xs text-slate-500 font-medium">
              Tự động cập nhật thời gian thực
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {tips.slice(0, 8).map((tip) => (
              <TipCard
                key={tip.id}
                tip={tip}
                isSaved={savedTipIds.includes(tip.id)}
                onToggleSave={onToggleSave}
                onSelectTip={onSelectTip}
                onQuickRun={onQuickRun}
                onUpvote={onUpvote}
              />
            ))}
          </div>
        </div>

        {/* Sidebar: Live Activity Events Stream */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-cyan-600" />
              Nhật Ký Hoạt Động Trực Tiếp
            </h3>
            <span className="text-[10px] text-slate-400">Realtime logs</span>
          </div>

          <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-3 max-h-[600px] overflow-y-auto">
            {liveEvents.length === 0 ? (
              <div className="text-center py-8 text-xs text-slate-400 space-y-1">
                <Clock className="w-5 h-5 mx-auto text-slate-300" />
                <p>Đang lắng nghe các sự kiện trực tiếp...</p>
              </div>
            ) : (
              liveEvents.map((evt) => (
                <div key={evt.id} className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1 text-xs transition-colors hover:bg-cyan-50/50">
                  <div className="flex items-center justify-between text-[10px] text-slate-400">
                    <span className="font-semibold text-cyan-700">⚡ Live Event</span>
                    <span>{evt.time}</span>
                  </div>
                  <p className="font-medium text-slate-800 leading-snug">
                    {evt.text}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
