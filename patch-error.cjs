const fs = require('fs');
let content = fs.readFileSync('server.ts', 'utf8');

const helper = `// Helper for standard API error handling
function handleGeminiApiError(res, apiErr, isEn) {
  const isAuthErr = 
    apiErr?.status === 401 || 
    apiErr?.status === "UNAUTHENTICATED" || 
    apiErr?.message?.includes("UNAUTHENTICATED") || 
    apiErr?.message?.includes("authentication") ||
    apiErr?.message?.includes("API_KEY_INVALID") ||
    apiErr?.message?.includes("API key not valid") ||
    apiErr?.message?.includes("ACCESS_TOKEN_TYPE_UNSUPPORTED");

  const isQuotaErr = 
    apiErr?.status === 429 || 
    apiErr?.status === "RESOURCE_EXHAUSTED" || 
    apiErr?.message?.includes("429") || 
    apiErr?.message?.includes("RESOURCE_EXHAUSTED");

  if (isAuthErr) {
    return res.status(401).json({
      success: false,
      error: "API_KEY_REQUIRED",
      message: isEn
        ? "A valid Google Gemini API Key is required to run live analysis."
        : "Yêu cầu Google Gemini API Key hợp lệ để phân tích trực tiếp dữ liệu thực tế."
    });
  }

  if (isQuotaErr) {
    return res.status(429).json({
      success: false,
      error: "QUOTA_EXHAUSTED",
      message: isEn
        ? "API rate limit reached. Please wait a few seconds or use your own custom Gemini API Key."
        : "Hạn mức API tạm thời bị giới hạn. Vui lòng thử lại sau vài giây hoặc kết nối API Key riêng của bạn."
    });
  }

  return res.status(500).json({
    success: false,
    error: "API_ERROR",
    message: apiErr?.message || (isEn ? "Error communicating with Gemini AI." : "Lỗi kết nối API Gemini.")
  });
}

// Request Language detection helper`;

content = content.replace('// Request Language detection helper', helper);

fs.writeFileSync('server.ts', content);
console.log("Helper added to server.ts");
