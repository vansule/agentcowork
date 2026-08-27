const { GoogleGenAI } = require('@google/genai');
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
async function test() {
  try {
    const res = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: 'hello'
    });
    console.log("SUCCESS:", res.text);
  } catch (e) {
    console.log("FAIL:", e.status, e.message);
  }
}
test();
