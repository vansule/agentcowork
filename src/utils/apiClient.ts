// API Client with automatic Custom API Key injection and utilities

export const API_KEY_STORAGE_KEY = 'user_custom_gemini_api_key';

export function getCustomApiKey(): string {
  try {
    return localStorage.getItem(API_KEY_STORAGE_KEY) || '';
  } catch (e) {
    return '';
  }
}

export function setCustomApiKey(key: string): void {
  try {
    if (key.trim()) {
      localStorage.setItem(API_KEY_STORAGE_KEY, key.trim());
    } else {
      localStorage.removeItem(API_KEY_STORAGE_KEY);
    }
  } catch (e) {}
}

export function removeCustomApiKey(): void {
  try {
    localStorage.removeItem(API_KEY_STORAGE_KEY);
  } catch (e) {}
}

export function getAppLanguage(): string {
  try {
    return localStorage.getItem('gem_app_lang') || 'vi';
  } catch (e) {
    return 'vi';
  }
}

export async function apiFetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
  const customKey = getCustomApiKey();
  const currentLang = getAppLanguage();
  const headers = new Headers(init?.headers || {});
  
  if (customKey && !headers.has('x-gemini-api-key')) {
    headers.set('x-gemini-api-key', customKey);
  }

  if (!headers.has('x-app-language')) {
    headers.set('x-app-language', currentLang);
  }

  return fetch(input, {
    ...init,
    headers,
  });
}

export async function testGeminiApiKey(keyToTest: string): Promise<{ success: boolean; message: string }> {
  try {
    const res = await fetch('/api/gemini/test-key', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'x-gemini-api-key': keyToTest.trim(),
      },
      body: JSON.stringify({ customApiKey: keyToTest.trim() }),
    });
    const data = await res.json();
    if (res.ok && data.success) {
      return { success: true, message: data.message || 'API Key hợp lệ và hoạt động tốt!' };
    }
    return { success: false, message: data.error || 'API Key không hợp lệ hoặc đã hết hạn.' };
  } catch (err: any) {
    return { success: false, message: err.message || 'Không thể kết nối đến máy chủ để xác thực.' };
  }
}
