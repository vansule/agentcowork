import React, { useState } from 'react';
import { 
  X, 
  Activity, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  BarChart3, 
  Layers, 
  Flame, 
  Eye, 
  ShieldCheck,
  RefreshCw,
  ExternalLink
} from 'lucide-react';
import { 
  getLocalTractionMetrics, 
  sendTestAlertNotification, 
  GA_MEASUREMENT_ID, 
  TractionMetrics 
} from '../lib/analytics';
import { useLanguage } from '../context/LanguageContext';

interface AnalyticsHealthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AnalyticsHealthModal: React.FC<AnalyticsHealthModalProps> = ({
  isOpen,
  onClose
}) => {
  if (!isOpen) return null;

  const { lang } = useLanguage();
  const isVi = lang === 'vi';

  const [metrics, setMetrics] = useState<TractionMetrics>(() => getLocalTractionMetrics());
  const [recipientEmail, setRecipientEmail] = useState('vansu2012@gmail.com');
  const [isSending, setIsSending] = useState(false);
  const [testResult, setTestResult] = useState<any>(null);

  const handleRefreshMetrics = () => {
    setMetrics(getLocalTractionMetrics());
  };

  const handleTriggerTestAlert = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    setTestResult(null);

    try {
      const res = await sendTestAlertNotification(recipientEmail);
      setTestResult(res);
      setMetrics(getLocalTractionMetrics());
    } catch (err: any) {
      setTestResult({ success: false, error: err.message });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-[#FFFFFF] rounded-2xl shadow-2xl border border-[#E5E0D8] overflow-hidden my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#1E293B] text-white border-b border-slate-700">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/20 border border-cyan-400/30 flex items-center justify-center text-cyan-400">
              <Activity className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                {isVi ? 'Kiểm Tra Luồng Đo Lường & Analytics' : 'Analytics & Telemetry Health Monitor'}
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  GA4 LIVE
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Measurement ID: <span className="font-mono text-cyan-300">{GA_MEASUREMENT_ID}</span>
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6 text-[#2D2B28] max-h-[75vh] overflow-y-auto">
          
          {/* Stream Status Card */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {isVi ? 'Trạng Thái Luồng Dữ Liệu (Data Stream Status)' : 'Data Stream Status'}
              </span>
              <button 
                onClick={handleRefreshMetrics}
                className="text-xs text-slate-500 hover:text-slate-800 flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
                <span>{isVi ? 'Làm mới số liệu' : 'Refresh'}</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xs text-center">
                <div className="text-xl font-bold text-slate-800 font-mono">{metrics.totalSessions}</div>
                <div className="text-[11px] text-slate-500 mt-0.5">{isVi ? 'Phiên truy cập' : 'User Sessions'}</div>
              </div>
              <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xs text-center">
                <div className="text-xl font-bold text-blue-600 font-mono">{metrics.totalAnalyses}</div>
                <div className="text-[11px] text-slate-500 mt-0.5">{isVi ? 'Lượt thẩm định' : 'Audits Executed'}</div>
              </div>
              <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xs text-center">
                <div className="text-xl font-bold text-emerald-600 font-mono">{metrics.totalExports}</div>
                <div className="text-[11px] text-slate-500 mt-0.5">{isVi ? 'Lượt xuất tệp' : 'File Exports'}</div>
              </div>
              <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xs text-center">
                <div className="text-xl font-bold text-[#CC6B49] font-mono capitalize">{metrics.surgeStatus}</div>
                <div className="text-[11px] text-slate-500 mt-0.5">{isVi ? 'Trạng thái traffic' : 'Traction Surge'}</div>
              </div>
            </div>
          </div>

          {/* Test Alert Dispatch Form */}
          <div className="p-4 rounded-xl bg-[#FAF0E6] border border-[#E8C2A8]">
            <div className="flex items-center gap-2 mb-2">
              <Flame className="w-4 h-4 text-[#CC6B49]" />
              <h3 className="text-sm font-bold text-[#8C4A32]">
                {isVi ? 'Mô Phỏng Gửi Tín Hiệu Cảnh Báo (Test Alert Trigger)' : 'Simulate Traction Alert Dispatch'}
              </h3>
            </div>
            <p className="text-xs text-[#6B5045] mb-4">
              {isVi 
                ? 'Nhấn nút bên dưới để hệ thống bắn thử tín hiệu kiểm tra luồng Analytics & gửi gói cảnh báo Telemetry đến địa chỉ email quản trị.' 
                : 'Trigger a test payload across the telemetry pipeline to verify alert connectivity and analytics dispatch.'}
            </p>

            <form onSubmit={handleTriggerTestAlert} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#54382D] mb-1">
                  {isVi ? 'Email nhận cảnh báo kiểm thử:' : 'Target Alert Recipient:'}
                </label>
                <input
                  type="email"
                  value={recipientEmail}
                  onChange={(e) => setRecipientEmail(e.target.value)}
                  required
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-white border border-[#D5B099] focus:outline-none focus:ring-2 focus:ring-[#CC6B49] font-mono"
                  placeholder="vansu2012@gmail.com"
                />
              </div>

              <button
                type="submit"
                disabled={isSending}
                className="w-full py-2.5 px-4 rounded-xl bg-[#CC6B49] hover:bg-[#B85837] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer disabled:opacity-60"
              >
                {isSending ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>{isVi ? 'Đang bắn tín hiệu kiểm tra...' : 'Dispatching test telemetry...'}</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>{isVi ? 'Bắn Tín Hiệu Kiểm Tra Analytics & Alert Ngay' : 'Trigger Telemetry Test Alert'}</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Test Dispatch Result */}
          {testResult && (
            <div className={`p-4 rounded-xl border ${
              testResult.success 
                ? 'bg-emerald-50/80 border-emerald-300 text-emerald-900' 
                : 'bg-rose-50 border-rose-300 text-rose-900'
            }`}>
              <div className="flex items-center gap-2 font-bold text-xs mb-1">
                {testResult.success ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>{isVi ? 'TÍN HIỆU ĐÃ ĐƯỢC BẮN THÀNH CÔNG!' : 'TEST ALERT DISPATCHED SUCCESSFULLY!'}</span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-4 h-4 text-rose-600" />
                    <span>{isVi ? 'LỖI BẮN TÍN HIỆU' : 'DISPATCH FAILED'}</span>
                  </>
                )}
              </div>
              <p className="text-xs text-slate-700 font-mono mt-1 break-all">
                {testResult.alert?.message || testResult.error || 'Done'}
              </p>
              {testResult.alert && (
                <div className="mt-2 text-[11px] bg-white/80 p-2.5 rounded-lg border border-slate-200 font-mono text-slate-600 space-y-0.5">
                  <div><strong>Alert ID:</strong> {testResult.alert.alertId}</div>
                  <div><strong>Timestamp:</strong> {testResult.alert.timestamp}</div>
                  <div><strong>Destination:</strong> {testResult.alert.target}</div>
                  <div><strong>Growth State:</strong> {testResult.alert.summary.growthState}</div>
                </div>
              )}
            </div>
          )}

          {/* Verification Instructions */}
          <div className="text-xs text-slate-600 space-y-1.5 pt-2 border-t border-slate-200">
            <div className="font-bold text-slate-800 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
              <span>{isVi ? 'Cách đối soát trên Google Analytics 4:' : 'How to verify on Google Analytics 4:'}</span>
            </div>
            <ol className="list-decimal list-inside space-y-1 text-[11px] text-slate-500 pl-1">
              <li>Mở trang <strong>Google Analytics (analytics.google.com)</strong>.</li>
              <li>Chọn đúng Luồng dữ liệu (Data Stream) có mã <code>{GA_MEASUREMENT_ID}</code>.</li>
              <li>Vào mục <strong>Báo cáo thời gian thực (Realtime Overview)</strong> để thấy người dùng và sự kiện xuất hiện tức thì.</li>
            </ol>
          </div>

        </div>

      </div>
    </div>
  );
};
