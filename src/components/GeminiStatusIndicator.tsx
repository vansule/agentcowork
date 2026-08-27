import React, { useState, useEffect } from 'react';
import { apiFetch } from '../utils/apiClient';
import { useLanguage } from '../context/LanguageContext';

export const GeminiStatusIndicator: React.FC = () => {
  const { lang } = useLanguage();
  const [status, setStatus] = useState<'checking' | 'green' | 'yellow' | 'red'>('checking');
  const [latency, setLatency] = useState<number | null>(null);

  useEffect(() => {
    let isMounted = true;
    const checkHealth = async () => {
      try {
        const res = await apiFetch('/api/gemini/health');
        if (res.ok) {
          const data = await res.json();
          if (isMounted) {
            setLatency(data.latency);
            if (data.latency < 800) setStatus('green');
            else if (data.latency < 2000) setStatus('yellow');
            else setStatus('red');
          }
        } else {
          if (isMounted) setStatus('red');
        }
      } catch (err) {
        if (isMounted) setStatus('red');
      }
    };

    checkHealth();
    const intervalId = setInterval(checkHealth, 30000); // Check every 30 seconds

    return () => {
      isMounted = false;
      clearInterval(intervalId);
    };
  }, []);

  const getStatusColor = () => {
    switch (status) {
      case 'green': return 'bg-emerald-500';
      case 'yellow': return 'bg-amber-400';
      case 'red': return 'bg-rose-500';
      default: return 'bg-gray-300';
    }
  };

  const getTooltip = () => {
    if (status === 'checking') return lang === 'en' ? 'Checking Gemini API Status...' : 'Đang kiểm tra trạng thái Gemini API...';
    if (status === 'red') return lang === 'en' ? 'Gemini API Error / Offline' : 'Gemini API Lỗi / Offline';
    const msStr = latency ? `${latency}ms` : '';
    return lang === 'en' ? `Gemini API Online (${msStr})` : `Gemini API Trực tuyến (${msStr})`;
  };

  return (
    <div 
      className="flex items-center space-x-1.5 px-2 py-1.5 rounded-lg border border-[#EAE6DF] bg-white cursor-help"
      title={getTooltip()}
    >
      <div className={`w-2 h-2 rounded-full ${getStatusColor()} ${status === 'checking' ? 'animate-pulse' : ''}`}></div>
      <span className="text-[10px] font-medium text-[#6B665F]">
        {status === 'checking' ? '...' : latency ? `${latency}ms` : 'Err'}
      </span>
    </div>
  );
};
