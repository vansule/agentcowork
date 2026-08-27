// Google Analytics 4 & Traffic Surge Monitoring Engine
// Configured to send custom events for traction detection and alert triggers

declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
  }
}

// Default GA4 Measurement ID
export const GA_MEASUREMENT_ID = (import.meta as any).env?.VITE_GA_MEASUREMENT_ID || 'G-Z554Q6109X';

export function trackPageView(pagePath: string, pageTitle?: string) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', 'page_view', {
      page_path: pagePath,
      page_title: pageTitle || document.title,
    });
  }
}

export function initGA(measurementId: string = GA_MEASUREMENT_ID) {
  if (typeof window === 'undefined' || !measurementId) return;

  // Prevent duplicate script injection
  if (document.getElementById('ga4-script')) return;

  const script = document.createElement('script');
  script.id = 'ga4-script';
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', measurementId, {
    send_page_view: true,
    anonymize_ip: true,
  });
}

// Track specific high-value user milestones (Key signals for app traction)
export function trackEvent(action: string, categoryOrParams?: string | Record<string, any>, label?: string, value?: number) {
  try {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      if (typeof categoryOrParams === 'object' && categoryOrParams !== null) {
        window.gtag('event', action, categoryOrParams);
      } else {
        window.gtag('event', action, {
          event_category: categoryOrParams || 'general',
          event_label: label,
          value: value,
        });
      }
    }
    // Also record local engagement telemetry for surge calculation
    const category = typeof categoryOrParams === 'string' ? categoryOrParams : 'general';
    recordLocalMilestone(action, category);
  } catch (e) {
    // Silent fail if adblocker or offline
  }
}

// Track traction & viral surge signals locally
export interface TractionMetrics {
  totalSessions: number;
  totalAnalyses: number;
  totalExports: number;
  byokUsersCount: number;
  firstSeen: number;
  lastActive: number;
  surgeStatus: 'normal' | 'growing' | 'viral_surge';
}

const STORAGE_KEY = 'omni_traction_metrics_v1';

export function getLocalTractionMetrics(): TractionMetrics {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    // ignore
  }

  const initial: TractionMetrics = {
    totalSessions: 1,
    totalAnalyses: 0,
    totalExports: 0,
    byokUsersCount: 0,
    firstSeen: Date.now(),
    lastActive: Date.now(),
    surgeStatus: 'normal',
  };
  saveTractionMetrics(initial);
  return initial;
}

function saveTractionMetrics(metrics: TractionMetrics) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(metrics));
  } catch (e) {
    // ignore
  }
}

export function recordLocalMilestone(action: string, _category: string) {
  const metrics = getLocalTractionMetrics();
  metrics.lastActive = Date.now();

  if (action === 'run_deep_analysis') {
    metrics.totalAnalyses += 1;
  } else if (action.startsWith('export_')) {
    metrics.totalExports += 1;
  } else if (action === 'save_custom_byok_key') {
    metrics.byokUsersCount += 1;
  }

  // Calculate surge status
  if (metrics.totalAnalyses >= 50 || metrics.totalExports >= 20 || metrics.byokUsersCount >= 1) {
    metrics.surgeStatus = 'viral_surge';
  } else if (metrics.totalAnalyses >= 10 || metrics.totalExports >= 5) {
    metrics.surgeStatus = 'growing';
  } else {
    metrics.surgeStatus = 'normal';
  }

  saveTractionMetrics(metrics);
}

// Function to dispatch a test alert verification to server / email webhook
export async function sendTestAlertNotification(recipientEmail: string = "vansu2012@gmail.com") {
  const metrics = getLocalTractionMetrics();
  try {
    const res = await fetch("/api/analytics/test-alert", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        recipientEmail,
        metrics,
        source: "client_test_trigger"
      })
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}
