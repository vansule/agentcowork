import { useState, useEffect, useRef, useCallback } from 'react';
import { GeminiTip } from '../types';
import { getCuratedTips } from '../data/curatedTips';
import { Language } from '../context/LanguageContext';

export interface RealtimeMessage {
  type: 'init' | 'presence:update' | 'tip:new' | 'tip:voted';
  tips?: GeminiTip[];
  tip?: GeminiTip;
  onlineCount?: number;
  tipId?: string;
  votesCount?: number;
  rating?: number;
  timestamp?: number;
  author?: string;
  source?: string;
}

export function useRealtimeTips(lang: Language = 'vi') {
  const [tips, setTips] = useState<GeminiTip[]>(() => getCuratedTips(lang));
  const [onlineCount, setOnlineCount] = useState<number>(1);
  const [isConnected, setIsConnected] = useState<boolean>(true);
  const [latestLiveTip, setLatestLiveTip] = useState<{ tip: GeminiTip; timestamp: number; author?: string } | null>(null);
  const [liveEvents, setLiveEvents] = useState<Array<{ id: string; text: string; time: string; tipId?: string }>>([]);

  const eventSourceRef = useRef<EventSource | null>(null);
  const wsRef = useRef<WebSocket | null>(null);

  // Sync tips on language change
  useEffect(() => {
    setTips(getCuratedTips(lang));
  }, [lang]);

  const handleIncomingMessage = useCallback((data: RealtimeMessage) => {
    if (data.type === 'init' && data.tips) {
      if (data.tips.length > 0) {
        setTips(data.tips);
      }
      if (data.onlineCount !== undefined) {
        setOnlineCount(data.onlineCount);
      }
    }

    if (data.type === 'presence:update' && data.onlineCount !== undefined) {
      setOnlineCount(data.onlineCount);
    }

    if (data.type === 'tip:new' && data.tip) {
      const newTip = data.tip;
      // Idempotent addition
      setTips((prev) => {
        if (prev.some((t) => t.id === newTip.id)) {
          return prev;
        }
        return [newTip, ...prev];
      });

      setLatestLiveTip({
        tip: newTip,
        timestamp: data.timestamp || Date.now(),
        author: data.author,
      });

      // Add to live activity feed
      const timeLocale = lang === 'en' ? 'en-US' : 'vi-VN';
      const eventText = lang === 'en'
        ? `Discovered new AI framework: "${newTip.title}"`
        : `Phát hiện bí quyết mới: "${newTip.title}"`;

      setLiveEvents((prev) => [
        {
          id: 'evt-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6),
          text: eventText,
          time: new Date().toLocaleTimeString(timeLocale, { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          tipId: newTip.id,
        },
        ...prev.slice(0, 19),
      ]);
    }

    if (data.type === 'tip:voted' && data.tipId) {
      setTips((prev) =>
        prev.map((t) =>
          t.id === data.tipId
            ? { ...t, votesCount: data.votesCount ?? (t.votesCount || 0) + 1, rating: data.rating ?? t.rating }
            : t
        )
      );
    }
  }, [lang]);

  // Connect via SSE (Server-Sent Events)
  useEffect(() => {
    let sse: EventSource | null = null;
    try {
      sse = new EventSource('/api/realtime/stream');
      eventSourceRef.current = sse;

      sse.onopen = () => {
        setIsConnected(true);
      };

      sse.onmessage = (event) => {
        try {
          const data: RealtimeMessage = JSON.parse(event.data);
          handleIncomingMessage(data);
        } catch (e) {
          // Ignore ping or keep-alive lines
        }
      };

      sse.onerror = () => {
        setIsConnected(false);
      };
    } catch (err) {
      console.warn('[Realtime SSE] Error setting up EventSource:', err);
    }

    // Also fetch initial tips via REST as initial bootstrap
    fetch('/api/tips')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (data && data.success && Array.isArray(data.tips)) {
          setTips(data.tips);
          if (data.onlineCount) setOnlineCount(data.onlineCount);
        }
      })
      .catch((err) => {
        console.warn('[Realtime Tips] Gracefully using local curated dataset:', err?.message || err);
      });

    return () => {
      if (sse) {
        sse.close();
      }
    };
  }, [handleIncomingMessage]);

  // Send upvote
  const sendUpvote = useCallback(async (tipId: string) => {
    // Optimistic local update
    setTips((prev) =>
      prev.map((t) =>
        t.id === tipId ? { ...t, votesCount: (t.votesCount || 0) + 1 } : t
      )
    );

    try {
      await fetch('/api/tips/upvote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tipId }),
      });
    } catch (err) {
      console.error('Error upvoting tip:', err);
    }
  }, []);

  // Broadcast newly created tip
  const broadcastTip = useCallback(async (tip: GeminiTip) => {
    // Optimistic local add
    setTips((prev) => {
      if (prev.some((t) => t.id === tip.id)) return prev;
      return [tip, ...prev];
    });

    try {
      await fetch('/api/tips/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tip, author: 'Thành viên cộng đồng' }),
      });
    } catch (err) {
      console.error('Error broadcasting created tip:', err);
    }
  }, []);

  const dismissToast = useCallback(() => {
    setLatestLiveTip(null);
  }, []);

  return {
    tips,
    onlineCount,
    isConnected,
    latestLiveTip,
    liveEvents,
    sendUpvote,
    broadcastTip,
    dismissToast,
  };
}
