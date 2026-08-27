const fs = require('fs');
let content = fs.readFileSync('server.ts', 'utf8');

// Fix run-tip
content = content.replace(
/catch \(apiErr: any\) \{\n      console\.info\("Contextual execution analysis active"\);\n      const fallbackExecution[\s\S]*?return res\.json\(\{ success: true, result: fallbackExecution \}\);\n    \}/,
`catch (apiErr: any) {
      console.error("Gemini API call failed in run-tip:", apiErr?.message || apiErr);
      return res.status(500).json({ error: "AI Engine currently busy. Please try again in a moment." });
    }`
);

// Fix discover-live-tip
content = content.replace(
/catch \(fallbackError\) \{\n      console\.info\("Discovery fallback protocol engaged"\);\n      parsedData = isEn \? \{[\s\S]*?return res\.json\(\{ success: true, tip: parsedData \}\);\n    \}/,
`catch (fallbackError: any) {
      console.error("Gemini API call failed in discover-live-tip:", fallbackError?.message || fallbackError);
      throw fallbackError;
    }`
);

// Fix generate-secret-tip
content = content.replace(
/catch \(genErr\) \{\n      console\.info\("Custom tip fallback protocol engaged"\);\n      parsedData = isEn \? \{[\s\S]*?return res\.json\(\{ success: true, tip: parsedData \}\);\n    \}/,
`catch (genErr: any) {
      console.error("Gemini API call failed in generate-secret-tip:", genErr?.message || genErr);
      throw genErr;
    }`
);

// Fix enhance-prompt
content = content.replace(
/catch \(enhErr\) \{\n      console\.info\("Prompt enhancer fallback protocol engaged"\);\n      return res\.json\(\{[\s\S]*?\}\);\n    \}/,
`catch (enhErr: any) {
      console.error("Gemini API call failed in enhance-prompt:", enhErr?.message || enhErr);
      throw enhErr;
    }`
);

fs.writeFileSync('server.ts', content);
console.log("Replaced fallbacks in server.ts");
