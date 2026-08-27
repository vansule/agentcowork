const fs = require('fs');
let content = fs.readFileSync('server.ts', 'utf8');

content = content.replace(
/catch \(error: any\) \{\n    console\.error\("Error in \/api\/gemini\/discover-live-tip:", error\);\n    res\.status\(500\)\.json\(\{ error: error\.message \|\| "Error discovering live strategy" \}\);\n  \}/g,
`catch (error: any) {
    console.error("Error in /api/gemini/discover-live-tip:", error?.message || error);
    return handleGeminiApiError(res, error, isEn);
  }`
);

content = content.replace(
/catch \(error: any\) \{\n    console\.error\("Error in \/api\/gemini\/generate-secret-tip:", error\);\n    res\.status\(500\)\.json\(\{ error: error\.message \|\| "Error generating strategy" \}\);\n  \}/g,
`catch (error: any) {
    console.error("Error in /api/gemini/generate-secret-tip:", error?.message || error);
    return handleGeminiApiError(res, error, isEn);
  }`
);

content = content.replace(
/catch \(error: any\) \{\n    console\.error\("Error in \/api\/gemini\/enhance-prompt:", error\);\n    res\.status\(500\)\.json\(\{ error: error\.message \|\| "Error enhancing prompt" \}\);\n  \}/g,
`catch (error: any) {
    console.error("Error in /api/gemini/enhance-prompt:", error?.message || error);
    return handleGeminiApiError(res, error, isEn);
  }`
);

content = content.replace(
/catch \(error: any\) \{\n    console\.error\("Error in \/api\/gemini\/chain-execute:", error\);\n    res\.status\(500\)\.json\(\{ error: error\.message \|\| "Error running workflow chain" \}\);\n  \}/g,
`catch (error: any) {
    console.error("Error in /api/gemini/chain-execute:", error?.message || error);
    return handleGeminiApiError(res, error, isEn);
  }`
);

// We also need to fix /api/gemini/chat because I manually wrote the long block there.
content = content.replace(
/catch \(apiErr: any\) \{\n      console\.error\("Gemini API call failed:", apiErr\?\.message \|\| apiErr\);\n[\s\S]*?return res\.status\(500\)\.json\(\{\n        success: false,\n        error: "API_ERROR",\n        message: apiErr\?\.message \|\| \(isEn \? "Error communicating with Gemini AI\." : "Lỗi kết nối API Gemini\."\)\n      \}\);\n    \}/g,
`catch (apiErr: any) {
      console.error("Gemini API call failed:", apiErr?.message || apiErr);
      return handleGeminiApiError(res, apiErr, isEn);
    }`
);

// And run-tip
content = content.replace(
/catch \(apiErr: any\) \{\n      console\.error\("Gemini API call failed in run-tip:", apiErr\?\.message \|\| apiErr\);\n[\s\S]*?return res\.status\(500\)\.json\(\{\n        success: false,\n        error: "API_ERROR",\n        message: apiErr\?\.message \|\| \(isEn \? "Error communicating with Gemini AI\." : "Lỗi kết nối API Gemini\."\)\n      \}\);\n    \}/g,
`catch (apiErr: any) {
      console.error("Gemini API call failed in run-tip:", apiErr?.message || apiErr);
      return handleGeminiApiError(res, apiErr, isEn);
    }`
);

fs.writeFileSync('server.ts', content);
console.log("Updated endpoints in server.ts");
