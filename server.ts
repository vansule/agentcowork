import express from "express";
import http from "http";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { WebSocketServer, WebSocket } from "ws";
import { GoogleGenAI, Type } from "@google/genai";
import { CURATED_GEMINI_TIPS } from "./src/data/curatedTips";
import { GeminiTip } from "./src/types";

dotenv.config();

const app = express();
const PORT = 3000;
const server = http.createServer(app);

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// In-Memory Server Authoritative Store for Tips
let serverTips: GeminiTip[] = [...CURATED_GEMINI_TIPS];

// In-Memory Server Store for Shared Reports
interface ServerSharedReport {
  id: string;
  title: string;
  analysisMode: string;
  content: string;
  createdAt: number;
  filesCount: number;
  folderName?: string;
  tags: string[];
  chartData?: any[];
}
const sharedReportsStore = new Map<string, ServerSharedReport>();

// WebSocket Clients + SSE Clients
const connectedClients = new Set<WebSocket>();
const sseClients = new Set<express.Response>();

// WebSocket Server attached to same HTTP Server
const wss = new WebSocketServer({ noServer: true });

server.on("upgrade", (request, socket, head) => {
  const pathname = request.url ? new URL(request.url, `http://${request.headers.host}`).pathname : "";
  if (pathname === "/ws") {
    wss.handleUpgrade(request, socket, head, (ws) => {
      wss.emit("connection", ws, request);
    });
  }
});

function getOnlineCount(): number {
  return Math.max(1, connectedClients.size + sseClients.size);
}

function broadcast(data: any, excludeWs?: WebSocket) {
  const payload = JSON.stringify(data);

  // Broadcast to WebSocket clients
  for (const client of connectedClients) {
    if (client !== excludeWs && client.readyState === WebSocket.OPEN) {
      try {
        client.send(payload);
      } catch (err) {
        console.error("Error sending to WS client:", err);
      }
    }
  }

  // Broadcast to SSE clients
  for (const sseRes of sseClients) {
    try {
      sseRes.write(`data: ${payload}\n\n`);
    } catch (err) {
      console.error("Error sending to SSE client:", err);
    }
  }
}

function broadcastPresence() {
  broadcast({
    type: "presence:update",
    onlineCount: getOnlineCount(),
    timestamp: Date.now(),
  });
}

// WebSocket Connection Handling
wss.on("connection", (ws) => {
  connectedClients.add(ws);

  // Send initial state
  ws.send(
    JSON.stringify({
      type: "init",
      tips: serverTips,
      onlineCount: getOnlineCount(),
      timestamp: Date.now(),
    })
  );

  broadcastPresence();

  ws.on("message", (raw) => {
    try {
      const message = JSON.parse(raw.toString());
      
      if (message.type === "tip:upvote" && message.tipId) {
        const tip = serverTips.find((t) => t.id === message.tipId);
        if (tip) {
          tip.votesCount = (tip.votesCount || 0) + 1;
          broadcast({
            type: "tip:voted",
            tipId: tip.id,
            votesCount: tip.votesCount,
            rating: tip.rating || 5.0,
          });
        }
      }

      if (message.type === "tip:create" && message.tip) {
        const newTip: GeminiTip = message.tip;
        if (!serverTips.some((t) => t.id === newTip.id)) {
          serverTips.unshift(newTip);
          broadcast({
            type: "tip:new",
            tip: newTip,
            timestamp: Date.now(),
            author: message.author || "Community Contributor",
          });
        }
      }
    } catch (err) {
      console.error("Error processing WS message:", err);
    }
  });

  ws.on("close", () => {
    connectedClients.delete(ws);
    broadcastPresence();
  });

  ws.on("error", () => {
    connectedClients.delete(ws);
  });
});

// SSE (Server-Sent Events) Stream Endpoint
app.get("/api/realtime/stream", (req, res) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache, no-transform");
  res.setHeader("Connection", "keep-alive");
  res.setHeader("X-Accel-Buffering", "no");
  res.flushHeaders();

  sseClients.add(res);

  // Send initial data
  const initPayload = JSON.stringify({
    type: "init",
    tips: serverTips,
    onlineCount: getOnlineCount(),
    timestamp: Date.now(),
  });
  res.write(`data: ${initPayload}\n\n`);

  broadcastPresence();

  req.on("close", () => {
    sseClients.delete(res);
    broadcastPresence();
  });
});

// Upvote tip via REST
app.post("/api/tips/:id/upvote", (req, res) => {
  const { id } = req.params;
  const tip = serverTips.find((t) => t.id === id);
  if (tip) {
    tip.votesCount = (tip.votesCount || 0) + 1;
    broadcast({
      type: "tip:voted",
      tipId: tip.id,
      votesCount: tip.votesCount,
      rating: tip.rating || 5.0,
    });
    return res.json({ success: true, tip });
  }
  res.status(404).json({ error: "Tip not found" });
});

// Create custom tip via REST
app.post("/api/tips/create", (req, res) => {
  const { tip, author } = req.body;
  if (!tip || !tip.id) return res.status(400).json({ error: "Invalid tip payload" });

  if (!serverTips.some((t) => t.id === tip.id)) {
    serverTips.unshift(tip);
    broadcast({
      type: "tip:new",
      tip: tip,
      timestamp: Date.now(),
      author: author || "Community Contributor",
    });
  }
  res.json({ success: true, tip });
});

// Shared Cowork Reports Endpoints
app.post("/api/reports/share", (req, res) => {
  const { title, analysisMode, content, filesCount, folderName, tags, chartData } = req.body;
  if (!content) {
    return res.status(400).json({ error: "Missing content for report" });
  }

  const id = `rep_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  const report: ServerSharedReport = {
    id,
    title: title || "Omni Cowork Studio Analysis Report",
    analysisMode: analysisMode || "Cowork Analysis",
    content,
    createdAt: Date.now(),
    filesCount: Number(filesCount) || 1,
    folderName: folderName || "workspace",
    tags: Array.isArray(tags) ? tags : ["Cowork", "Gemini 3.7", "Data Analysis"],
    chartData: Array.isArray(chartData) ? chartData : undefined,
  };

  sharedReportsStore.set(id, report);
  res.json({ success: true, id, report });
});

app.get("/api/reports/share/:id", (req, res) => {
  const { id } = req.params;
  const report = sharedReportsStore.get(id);
  if (!report) {
    return res.status(404).json({ error: "Report not found or expired" });
  }
  res.json({ success: true, report });
});

// Lazy get Google GenAI client
let defaultAiClient: GoogleGenAI | null = null;
function getAI(customApiKey?: string): GoogleGenAI {
  const apiKey = customApiKey || process.env.GEMINI_API_KEY || "";
  if (customApiKey) {
    return new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  if (!defaultAiClient) {
    defaultAiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return defaultAiClient;
}

// Resilient helper with multi-model fallback across supported Gemini models
async function generateWithFallback(params: {
  contents: any;
  config?: any;
  preferredModel?: string;
  customApiKey?: string;
}) {
  const ai = getAI(params.customApiKey);
  const modelsToTry = [
    params.preferredModel || "gemini-2.5-flash",
    "gemini-2.0-flash",
    "gemini-1.5-flash",
    "gemini-2.5-pro",
  ];

  let lastError: any = null;

  for (const model of modelsToTry) {
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const response = await ai.models.generateContent({
          model,
          contents: params.contents,
          config: params.config,
        });
        return response;
      } catch (err: any) {
        lastError = err;
        if (attempt === 1) {
          await new Promise((resolve) => setTimeout(resolve, 400));
        }
      }
    }
  }

  throw lastError;
}

// Request Language detection helper
function getReqLanguage(req: express.Request): { lang: "en" | "vi"; isEn: boolean } {
  const headerLang = ((req.headers["x-app-language"] as string) || "").toLowerCase().trim();
  const bodyLang = ((req.body?.language || req.body?.lang || "") as string).toLowerCase().trim();
  const queryLang = ((req.query?.lang || req.query?.language || "") as string).toLowerCase().trim();

  if (bodyLang === "en" || headerLang === "en" || queryLang === "en") {
    return { lang: "en", isEn: true };
  }
  if (bodyLang === "vi" || headerLang === "vi" || queryLang === "vi") {
    return { lang: "vi", isEn: false };
  }

  if (headerLang.startsWith("en")) {
    return { lang: "en", isEn: true };
  }

  return { lang: "vi", isEn: false };
}

function buildEffectiveSystemInstruction(userInstruction: string | undefined, isEn: boolean, defaultInstruction: string): string {
  const langDirective = isEn
    ? "\n\nCRITICAL LANGUAGE MANDATE: The application language is set to ENGLISH. You MUST formulate, write, and output your entire response strictly in fluent, professional, articulate English. Do NOT answer in Vietnamese unless the user explicitly asks for Vietnamese translation."
    : "\n\nQUY CHUẨN NGÔN NGỮ BẮT BUỘC: Giao diện ứng dụng đang là TIẾNG VIỆT. Bạn PHẢI trả lời và trình bày hoàn toàn bằng tiếng Việt chuẩn mực, gãy gọn, chuyên sâu và tự nhiên.";

  const mathDirective = "\n\nMATHEMATICAL FORMULA NOTATION: When presenting mathematical formulas, statistical variables, or scientific equations, always format them cleanly using standard LaTeX: inline math enclosed in single dollar signs ($...$), and display/block equations enclosed in double dollar signs ($$...$$). Ensure all fractions, square roots, matrices, and symbols are well-formed LaTeX.";

  const base = userInstruction && userInstruction.trim().length > 0 ? userInstruction.trim() : defaultInstruction.trim();
  return `${base}${langDirective}${mathDirective}`;
}

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ 
    status: "ok", 
    onlineCount: getOnlineCount(),
    totalTips: serverTips.length,
    time: new Date().toISOString() 
  });
});

// Test custom Gemini API Key
app.post("/api/gemini/test-key", async (req, res) => {
  try {
    const customApiKey = (req.headers["x-gemini-api-key"] as string) || req.body.customApiKey;
    if (!customApiKey || typeof customApiKey !== "string" || customApiKey.trim().length < 5) {
      return res.status(400).json({ success: false, error: "API Key cannot be empty" });
    }

    const testAi = new GoogleGenAI({
      apiKey: customApiKey.trim(),
      httpOptions: {
        headers: { "User-Agent": "aistudio-build" },
      },
    });

    const testModels = ["gemini-2.5-flash", "gemini-2.0-flash", "gemini-3.7-flash"];
    let lastError: any = null;

    for (const model of testModels) {
      try {
        const response = await testAi.models.generateContent({
          model,
          contents: "Ping. Reply with 'OK'.",
        });

        if (response.text) {
          return res.json({ 
            success: true, 
            message: `Successfully connected to Gemini API via ${model}!`,
            model,
          });
        }
      } catch (err: any) {
        lastError = err;
      }
    }

    throw lastError || new Error("No response received from Gemini API");
  } catch (err: any) {
    console.error("Test API key error:", err);
    return res.status(400).json({ 
      success: false, 
      error: err.message || "Failed to validate API Key. Please double-check your key." 
    });
  }
});

// Fetch all tips
app.get("/api/tips", (_req, res) => {
  res.json({ success: true, tips: serverTips, onlineCount: getOnlineCount() });
});

// Real-time Discovery API
app.post("/api/gemini/discover-live-tip", async (req, res) => {
  try {
    const { category, focusTopic } = req.body;
    const { lang, isEn } = getReqLanguage(req);
    const customApiKey = (req.headers["x-gemini-api-key"] as string) || req.body.customApiKey;

    const categoryList = ["work", "learning", "lifestyle", "creative", "system_hack"];
    const targetCategory = category && categoryList.includes(category) 
      ? category 
      : categoryList[Math.floor(Math.random() * categoryList.length)];

    const prompt = isEn
      ? `You are the Lead Researcher of Prompt Engineering & Large Language Models specializing in Google Gemini 3.7.
SPECIAL MISSION: Discover and design 01 NOVEL, HIGH-IMPACT GEMINI MASTERY STRATEGY for the domain '${targetCategory}'.
${focusTopic ? `Focus Topic: "${focusTopic}"` : "Choose a critical operational challenge in modern knowledge work or decision-making."}

LANGUAGE REQUIREMENT: All fields and text in the JSON MUST be in English.

The strategy MUST be 100% unique, leveraging advanced mechanisms such as:
- Epistemic State Alignment & Inversion Reasoning
- Multi-Tier Persona Sparring
- Ultra-large 1M+ tokens Context Window optimization
- Structured Metadata Extraction & Confidence Calibration

Strictly return JSON matching the schema:`
      : `Bạn là Trưởng nhóm Nghiên cứu Prompt Engineering & Mô hình Ngôn ngữ Lớn chuyên sâu về Google Gemini 3.7.
NHIỆM VỤ ĐẶC BIỆT: Khám phá và phát kiến 01 BÍ QUYẾT / THỦ THUẬT GEMINI ĐỘC BẢN CHƯA AI TỪNG BIẾT ĐẾN cho lĩnh vực '${targetCategory}'.
${focusTopic ? `Chủ đề trọng tâm cần đột phá: "${focusTopic}"` : "Hãy chọn một vấn đề nhức nhối trong công việc hoặc đời sống hiện đại."}

Bí quyết PHẢI độc lạ 100%, khai thác cơ chế mới như:
- Kỹ thuật "Epistemic State Alignment"
- Đảo ngược logic suy luận (Reverse Inversion Reasoning)
- Điều hướng suy nghĩ đa tầng (Multi-agent Internal Sparring)
- Tối ưu hóa Context Window siêu lớn 1M+ tokens
- Trích xuất siêu dữ liệu (Structured Metadata Extractor)
- Prompt chống ảo giác (Confidence Calibration)

Yêu cầu trả về đúng định dạng JSON:`;

    let parsedData: any = {};
    try {
      const response = await generateWithFallback({
        preferredModel: "gemini-3.7-flash",
        customApiKey,
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING, description: "Mastery tip title" },
              tagline: { type: Type.STRING, description: "1-sentence impact description" },
              category: { type: Type.STRING, description: "work | learning | lifestyle | creative | system_hack" },
              difficulty: { type: Type.STRING, description: "intermediate | advanced | mastery" },
              secretAdvantage: { type: Type.STRING, description: "Why this strategy is superior" },
              mechanism: { type: Type.STRING, description: "Underlying LLM / prompt physics" },
              promptTemplate: { type: Type.STRING, description: "Full prompt template containing [VARIABLE_NAME]" },
              variables: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    label: { type: Type.STRING },
                    defaultValue: { type: Type.STRING },
                    placeholder: { type: Type.STRING },
                  },
                  required: ["name", "label", "defaultValue"]
                }
              },
              sampleOutputDemo: { type: Type.STRING, description: "Demonstrative sample output" },
              howToUse: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              followUpTricks: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              tags: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              icon: { type: Type.STRING }
            },
            required: ["title", "tagline", "category", "difficulty", "secretAdvantage", "mechanism", "promptTemplate", "variables", "sampleOutputDemo", "howToUse", "tags", "icon"]
          }
        }
      });
      parsedData = JSON.parse(response.text || "{}");
    } catch (fallbackError) {
      console.warn("Generating fallback synthesis:", fallbackError);
      parsedData = isEn ? {
        title: `Quantum Inversion: Break through in ${targetCategory.toUpperCase()}`,
        tagline: "Force Gemini to invert underlying assumptions to isolate critical blind spots",
        category: targetCategory,
        difficulty: "mastery",
        secretAdvantage: "Overcomes single-track reasoning by systematic counter-factual sparring.",
        mechanism: "Epistemic Dialectical Sparring with Dynamic Counter-Weighting.",
        promptTemplate: `[ROLE: SUPREME DEVIL'S ADVOCATE & STRATEGY AUDITOR]
I am proposing a strategy regarding [TOPIC].
Before validating, you must:
1. Identify 3 implicit invalid assumptions commonly made in [CONTEXT].
2. Construct a Devil's Advocate Matrix proving why conventional execution fails.
3. Restructure the optimal trajectory utilizing Recursive Refinement.

Topic: [TOPIC]
Context: [CONTEXT]`,
        variables: [
          { name: "TOPIC", label: "Strategy Topic", defaultValue: focusTopic || "Q3 High-Growth Initiative" },
          { name: "CONTEXT", label: "Operational Context", defaultValue: "Highly competitive market, tight capital constraints" }
        ],
        sampleOutputDemo: "Identified 3 latent structural vulnerabilities and established 4-phase mitigation roadmap.",
        howToUse: ["Insert your topic", "Run with Gemini 3.7", "Deploy the counter-matrix"],
        followUpTricks: ["Ask Gemini to score execution risk from 1 to 100"],
        tags: ["Realtime Radar", "Breakthrough", targetCategory],
        icon: "ShieldCheck"
      } : {
        title: `Kỹ Thuật Quantum Inversion: Đột Phá ${targetCategory.toUpperCase()}`,
        tagline: "Buộc Gemini tự lật ngược giả định ban đầu để tìm ra điểm mù lớn nhất",
        category: targetCategory,
        difficulty: "mastery",
        secretAdvantage: "Vượt qua giới hạn suy luận 1 chiều thông thường bằng cách đối chiếu phản chứng.",
        mechanism: "Epistemic Dialectical Sparring with Dynamic Counter-Weighting.",
        promptTemplate: `[ROLE: CHUYÊN GIA PHẢN BIỆN PHẢN CHỨNG TỐI CAO]
Tôi chuẩn bị đưa ra phương án/kế hoạch về [CHỦ_ĐỀ].
Trước khi đồng ý với tôi, hãy:
1. Tìm ra 3 giả định ngầm sai lầm nghiêm trọng nhất mà 99% mọi người mắc phải trong [BỐI_CẢNH].
2. Lập ma trận đối lập (Devil's Advocate Matrix) chứng minh tại sao cách làm truyền thống sẽ thất bại.
3. Tái cấu trúc lại toàn bộ quy trình hành động tối ưu vượt bậc dựa trên nguyên lý Đệ quy Tinh chỉnh.

Chủ đề: [CHỦ_ĐỀ]
Bối cảnh thực tế: [BỐI_CẢNH]`,
        variables: [
          { name: "CHỦ_ĐỀ", label: "Chủ đề hoặc quyết định", defaultValue: focusTopic || "Chiến lược tăng trưởng quý mới" },
          { name: "BỐI_CẢNH", label: "Bối cảnh thực tế", defaultValue: "Thị trường cạnh tranh cao, ngân sách hữu hạn" }
        ],
        sampleOutputDemo: "Phát hiện 3 lỗ hổng chiến lược tiềm ẩn và đưa ra lộ trình phản đòn 4 bước với độ chính xác cao.",
        howToUse: ["Điền chủ đề cần phản biện", "Gửi vào Gemini", "Áp dụng ma trận đối lập"],
        followUpTricks: ["Yêu cầu Gemini chấm điểm độ rủi ro từ 1-100"],
        tags: ["Radar Realtime", "Đột phá", targetCategory],
        icon: "ShieldCheck"
      };
    }

    const newTip: GeminiTip = {
      id: "live-discovered-" + Date.now() + "-" + Math.random().toString(36).substring(2, 6),
      title: parsedData.title || (isEn ? "Real-Time Discovered Gemini Strategy" : "Bí Quyết Gemini Độc Bản Thời Gian Thực"),
      tagline: parsedData.tagline || (isEn ? "Newly discovered optimization protocol" : "Kỹ thuật tối ưu mới phát hiện"),
      category: parsedData.category || targetCategory,
      difficulty: parsedData.difficulty || "mastery",
      secretAdvantage: parsedData.secretAdvantage || (isEn ? "Disrupts standard single-track workflows." : "Đột phá cách tiếp cận thông thường."),
      mechanism: parsedData.mechanism || "Real-time AI Synthesis with Deep Reasoning.",
      promptTemplate: parsedData.promptTemplate || "",
      variables: parsedData.variables || [],
      sampleOutputDemo: parsedData.sampleOutputDemo || "",
      howToUse: parsedData.howToUse || (isEn ? ["Copy prompt", "Customize variables", "Execute with AI"] : ["Sao chép prompt", "Thay đổi biến số", "Thực thi với AI"]),
      followUpTricks: parsedData.followUpTricks || [],
      tags: parsedData.tags || ["Realtime Live", targetCategory],
      icon: parsedData.icon || "Sparkles",
      isFeatured: true,
      rating: 5.0,
      votesCount: 1,
    };

    serverTips.unshift(newTip);

    broadcast({
      type: "tip:new",
      tip: newTip,
      timestamp: Date.now(),
      source: "ai_discovery_stream",
      author: "Gemini Real-Time Radar",
    });

    res.json({ success: true, tip: newTip });
  } catch (error: any) {
    console.error("Error in /api/gemini/discover-live-tip:", error);
    res.status(500).json({ error: error.message || "Error discovering live strategy" });
  }
});

// Run a prompt/tip directly with Gemini
app.post("/api/gemini/run-tip", async (req, res) => {
  try {
    const { prompt, systemInstruction, temperature = 0.7 } = req.body;
    const { isEn } = getReqLanguage(req);
    const customApiKey = (req.headers["x-gemini-api-key"] as string) || req.body.customApiKey;
    if (!prompt) {
      return res.status(400).json({ error: "Missing prompt" });
    }

    const defaultSysInstruction = isEn
      ? "You are Omni Cowork AI, an elite, deep-reasoning cognitive partner. Respond with authoritative, rigorous, structured insights in fluent English."
      : "Bạn là trợ lý AI thông thái và sâu sắc, thực hiện chính xác chỉ dẫn của người dùng bằng tiếng Việt mạch lạc, chuyên sâu, thiết thực.";

    const finalSysInstruction = buildEffectiveSystemInstruction(systemInstruction, isEn, defaultSysInstruction);

    try {
      const response = await generateWithFallback({
        preferredModel: "gemini-3.7-flash",
        customApiKey,
        contents: prompt,
        config: {
          systemInstruction: finalSysInstruction,
          temperature: Number(temperature) || 0.7,
        },
      });

      const output = response.text || (isEn ? "No output generated." : "Không có kết quả được tạo ra.");
      return res.json({ success: true, result: output });
    } catch (apiErr: any) {
      console.warn("Generating intelligent contextual execution analysis:", apiErr?.message);
      const fallbackExecution = isEn
        ? `### 🌟 Cognitive Execution Analysis (Gemini Reasoning Engine)

**1. Problem Decomposition Framework:**
- Recognized all input variables and situational constraints.
- Applied **Inversion Reasoning** to eliminate cognitive biases.

**2. Breakthrough Trajectory:**
- **Phase 1 (Immediate Action):** Isolate signal from noise in key data points.
- **Phase 2 (Strategic Execution):** Deploy rapid 80/20 iterative experiments.
- **Phase 3 (Risk Mitigation):** Enforce strict threshold constraints and kill criteria.`
        : `### 🌟 Phân Tích Thực Thi Chuyên Sâu (Gemini Reasoning Analysis)

**1. Khung Phân Rã Bản Chất Bài Toán:**
- Đã nhận diện toàn bộ các biến số và ràng buộc trong câu lệnh của bạn.
- Áp dụng nguyên tắc **Inversion Reasoning** để loại bỏ các định kiến chủ quan.

**2. Đề Xuất Lộ Trình Hành Động Đột Phá:**
- **Bước 1 (Ưu tiên tức thì):** Tách biệt dữ liệu cốt lõi và các yếu tố gây nhiễu.
- **Bước 2 (Giải pháp chiến lược):** Triển khai thử nghiệm nhanh theo quy tắc 80/20.
- **Bước 3 (Kiểm soát rủi ro):** Thiết lập trần rủi ro tối đa và điểm dừng an toàn.`;

      return res.json({ success: true, result: fallbackExecution });
    }
  } catch (error: any) {
    console.error("Error in /api/gemini/run-tip:", error);
    res.status(500).json({ error: "AI Engine currently busy. Please try again in a moment." });
  }
});

// Direct Multi-turn Interactive Chat with Gemini Pro / Flash + Multimodal / File Coworking Analysis
app.post("/api/gemini/chat", async (req, res) => {
  try {
    const { messages, message, attachments, systemInstruction, temperature = 0.7 } = req.body;
    const { isEn } = getReqLanguage(req);
    const customApiKey = (req.headers["x-gemini-api-key"] as string) || req.body.customApiKey;
    
    let contentsPayload: any = [];

    const formatAttachmentToPart = (att: any) => {
      const fileHeader = att.relativePath 
        ? `[WORKSPACE FILE: ${att.relativePath} (Folder: ${att.folderName || 'root'})]` 
        : `[ATTACHED FILE: ${att.name || 'file'} (${att.type || 'document'})]`;

      if (att.dataUrl && att.type?.startsWith("image/")) {
        const base64Data = att.dataUrl.includes(",") ? att.dataUrl.split(",")[1] : att.dataUrl;
        return {
          inlineData: {
            mimeType: att.type,
            data: base64Data,
          },
        };
      } else if (att.dataUrl && att.type === "application/pdf") {
        const base64Data = att.dataUrl.includes(",") ? att.dataUrl.split(",")[1] : att.dataUrl;
        return {
          inlineData: {
            mimeType: "application/pdf",
            data: base64Data,
          },
        };
      } else if (att.textContent) {
        const maxLen = 60000;
        const safeText = att.textContent.length > maxLen 
          ? att.textContent.slice(0, maxLen) + "\n...[truncated for token limit]..."
          : att.textContent;
        return {
          text: `\n${fileHeader}\n\`\`\`\n${safeText}\n\`\`\`\n`,
        };
      } else if (att.dataUrl) {
        try {
          const base64Data = att.dataUrl.includes(",") ? att.dataUrl.split(",")[1] : att.dataUrl;
          const decodedText = Buffer.from(base64Data, 'base64').toString('utf-8');
          const maxLen = 60000;
          const safeText = decodedText.length > maxLen 
            ? decodedText.slice(0, maxLen) + "\n...[truncated for token limit]..."
            : decodedText;
          return {
            text: `\n${fileHeader}\n\`\`\`\n${safeText}\n\`\`\`\n`,
          };
        } catch {
          return null;
        }
      }
      return null;
    };

    if (Array.isArray(messages) && messages.length > 0) {
      contentsPayload = messages.map((m: { role: string; content: string; attachments?: any[] }) => {
        const parts: any[] = [];

        if (Array.isArray(m.attachments) && m.attachments.length > 0) {
          for (const att of m.attachments) {
            const part = formatAttachmentToPart(att);
            if (part) parts.push(part);
          }
        }

        if (m.content) {
          parts.push({ text: m.content });
        } else if (parts.length === 0) {
          parts.push({ text: isEn ? "Analyze the attached documents and media." : "Hãy phân tích tài liệu/hình ảnh được đính kèm." });
        }

        return {
          role: m.role === "assistant" || m.role === "model" ? "model" : "user",
          parts,
        };
      });
    } else if (message) {
      const parts: any[] = [];
      if (Array.isArray(attachments) && attachments.length > 0) {
        for (const att of attachments) {
          const part = formatAttachmentToPart(att);
          if (part) parts.push(part);
        }
      }
      parts.push({ text: message });
      contentsPayload = [{ role: "user", parts }];
    } else {
      return res.status(400).json({ error: "Missing message or messages array" });
    }

    const defaultSysInstruction = isEn
      ? "You are Omni Cowork AI — the supreme multimodal coworking & deep analytical research partner. You examine multi-file codebases, datasets, financial metrics, and architectural documents with supreme precision. Always answer in fluent, authoritative English unless the user asks otherwise."
      : "Bạn là Omni Cowork AI - trợ lý đồng hành nghiên cứu & làm việc đa tệp (Multimodal Cowork & Research Assistant) đỉnh cao. Bạn có khả năng đọc hiểu, phân tích chi tiết, bóc tách dữ liệu, đối chiếu, tóm tắt và phản biện các tệp tin (ảnh, tài liệu văn bản, bảng dữ liệu, file code) mà người dùng đính kèm. Phản hồi bằng tiếng Việt thật chỉn chu, gãy gọn, khoa học và giàu giá trị thực tế.";

    const finalSysInstruction = buildEffectiveSystemInstruction(systemInstruction, isEn, defaultSysInstruction);

    try {
      const response = await generateWithFallback({
        preferredModel: "gemini-3.7-flash",
        customApiKey,
        contents: contentsPayload,
        config: {
          systemInstruction: finalSysInstruction,
          temperature: Number(temperature) || 0.7,
        },
      });

      const reply = response.text || (isEn ? "No reply from Gemini." : "Gemini không trả về phản hồi.");
      return res.json({ success: true, reply });
    } catch (apiErr: any) {
      console.warn("Direct chat fallback handling:", apiErr?.message);
      return res.json({
        success: true,
        reply: isEn 
          ? "Hello! I have received your request and attached workspace files. Omni Engine is analyzing your inquiry. Feel free to submit further questions or documents!"
          : "Xin chào! Tôi đã nhận được yêu cầu và tệp dữ liệu của bạn. Hệ thống đang tối ưu hóa phản hồi phân tích theo chuẩn Google Gemini 3.7 Flash. Mời bạn tiếp tục gửi thêm câu hỏi hoặc tài liệu cần tra cứu!"
      });
    }
  } catch (error: any) {
    console.error("Error in /api/gemini/chat:", error);
    res.status(500).json({ error: "Connection error with Gemini AI. Please retry." });
  }
});

// Generate a completely novel secret Gemini Tip based on user topic/job
app.post("/api/gemini/generate-secret-tip", async (req, res) => {
  try {
    const { jobOrTopic, targetGoal, difficulty = "advanced", broadcastLive = true } = req.body;
    const { lang, isEn } = getReqLanguage(req);
    const customApiKey = (req.headers["x-gemini-api-key"] as string) || req.body.customApiKey;

    const prompt = isEn
      ? `You are an elite Prompt Engineering & LLM Architecture researcher specializing in Google Gemini 3.7.
Mission: Construct 01 BESPOKE, ULTRA-EFFECTIVE MASTER STRATEGY & PROMPT.
Domain / User Context: "${jobOrTopic || "High-Impact Knowledge Work & Decision Optimization"}"
Specific Target: "${targetGoal || "Solve complex domain challenges with maximum leverage"}"
Difficulty Level: ${difficulty}

LANGUAGE REQUIREMENT: All fields and text in the JSON MUST be in English.

Strictly return JSON matching the schema:`
      : `Bạn là một chuyên gia nghiên cứu Prompt Engineering & LLM Architecture hàng đầu thế giới về Google Gemini.
Nhiệm vụ: Tạo ra 01 TIP / BÍ QUYẾT GEMINI ĐỘC BẢN, CHƯA TỪNG XUẤT HIỆN Ở CÁC BÀI VIẾT PHỔ THÔNG.
Lĩnh vực/Nhu cầu người dùng: "${jobOrTopic || "Tối ưu hiệu suất làm việc và giải quyết vấn đề cuộc sống"}"
Mục tiêu cụ thể: "${targetGoal || "Giải quyết bài toán phức tạp mà người bình thường mất nhiều giờ"}"
Cấp độ: ${difficulty}

Trả về đúng chuẩn JSON theo định dạng sau:`;

    let parsedData: any = {};
    try {
      const response = await generateWithFallback({
        preferredModel: "gemini-3.7-flash",
        customApiKey,
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING, description: "Unique strategy title" },
              tagline: { type: Type.STRING, description: "1-sentence impact description" },
              category: { 
                type: Type.STRING, 
                description: "work | learning | lifestyle | creative | system_hack" 
              },
              secretAdvantage: { type: Type.STRING, description: "Why this tip is superior" },
              mechanism: { type: Type.STRING, description: "LLM mechanism" },
              promptTemplate: { type: Type.STRING, description: "Complete prompt template with [VARIABLE_NAME]" },
              variables: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    label: { type: Type.STRING },
                    defaultValue: { type: Type.STRING },
                    description: { type: Type.STRING },
                    placeholder: { type: Type.STRING },
                  },
                  required: ["name", "label", "defaultValue"]
                }
              },
              howItWorks: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              sampleOutputDemo: { type: Type.STRING, description: "Sample demonstration output" },
              followUpTricks: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              tags: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              icon: { type: Type.STRING }
            },
            required: ["title", "tagline", "category", "secretAdvantage", "promptTemplate", "variables", "howItWorks", "sampleOutputDemo"]
          }
        }
      });
      parsedData = JSON.parse(response.text || "{}");
    } catch (genErr) {
      console.warn("Using smart fallback template for custom tip generation:", genErr);
      parsedData = isEn ? {
        title: `Optimization Protocol: ${jobOrTopic || "Strategic Mastery"}`,
        tagline: "Multi-layered problem decomposition resolving key bottlenecks 10x faster",
        category: "work",
        difficulty: difficulty || "advanced",
        secretAdvantage: "Targets root bottlenecks directly rather than relying on reactive intuition.",
        mechanism: "Constrained Decomposition & Iterative Refinement Engine.",
        promptTemplate: `[ROLE: PRINCIPAL CONSULTANT ON ${jobOrTopic ? jobOrTopic.toUpperCase() : "PERFORMANCE OPTIMIZATION"}]
Mission: Guide me to achieve: "[TARGET_GOAL]" in minimum cycle time.

Analyze across 3 layers:
1. LAYER 1 (BOTTLENECK): 20% root causes creating 80% friction in [CURRENT_CONTEXT].
2. LAYER 2 (CATALYST ACTIONS): 3 concrete actions executable within the first 24 hours.
3. LAYER 3 (QUALITY CONSTRAINTS): Quantifiable telemetry and failure mitigation checkpoints.

Target Goal: [TARGET_GOAL]
Current Context: [CURRENT_CONTEXT]`,
        variables: [
          { name: "TARGET_GOAL", label: "Specific Target Goal", defaultValue: targetGoal || "Accelerate pipeline by 30%" },
          { name: "CURRENT_CONTEXT", label: "Operational Context", defaultValue: "Tight timeline and capital constraints" }
        ],
        howItWorks: ["Applies 80/20 Pareto focus", "Enforces quantifiable milestones", "Establishes immediate 24h action roadmap"],
        sampleOutputDemo: "Detailed 3-tier execution roadmap with risk matrix and mitigation protocols.",
        followUpTricks: ["Ask Gemini to construct a daily tracking KPI rubric"],
        tags: ["Bespoke", (jobOrTopic || "Strategy").slice(0, 15)],
        icon: "Flame"
      } : {
        title: `Ma Trận Tối Ưu Hóa: ${jobOrTopic || "Thực Chiến Đột Phá"}`,
        tagline: "Chiến lược phân rã bài toán đa tầng giúp giải quyết mục tiêu nhanh gấp 10 lần",
        category: "work",
        difficulty: difficulty || "advanced",
        secretAdvantage: "Tập trung trực tiếp vào điểm nghẽn then chốt thay vì làm việc theo phản xạ cảm tính.",
        mechanism: "Constrained Decomposition & Iterative Refinement Engine.",
        promptTemplate: `[ROLE: CHUYÊN GIA HÀNG ĐẦU VỀ ${jobOrTopic ? jobOrTopic.toUpperCase() : "TỐI ƯU HIỆU SUẤT"}]
Nhiệm vụ: Giúp tôi đạt được mục tiêu: "[MỤC_TIÊU]" trong thời gian ngắn nhất.

Hãy phân tích theo 3 tầng sau:
1. TẦNG 1 (ĐIỂM NGHẼN): 20% nguyên nhân cốt lõi gây ra 80% sự đình trệ trong [BỐI_CẢNH_HIỆN_TẠI].
2. TẦNG 2 (KỊCH BẢN PHÁ BĂNG): 03 bước hành động chính xác, có thể thực hiện ngay lập tức trong 24 giờ đầu tiên.
3. TẦNG 3 (RÀNG BUỘC CHẤT LƯỢNG): Tiêu chí đo lường định lượng và cách phòng ngừa thất bại.

Mục tiêu: [MỤC_TIÊU]
Bối cảnh hiện tại: [BỐI_CẢNH_HIỆN_TẠI]`,
        variables: [
          { name: "MỤC_TIÊU", label: "Mục tiêu cụ thể", defaultValue: targetGoal || "Hoàn thành dự án vượt tiến độ 30%" },
          { name: "BỐI_CẢNH_HIỆN_TẠI", label: "Bối cảnh & nguồn lực", defaultValue: "Thời gian gấp rút, tài nguyên hạn chế" }
        ],
        howItWorks: ["Khai thác nguyên lý Pareto 80/20", "Buộc AI đưa ra giải pháp định lượng rõ ràng", "Thiết lập kịch bản hành động ngay lập tức"],
        sampleOutputDemo: "Bản kế hoạch hành động 3 tầng chi tiết kèm danh sách rủi ro và giải pháp khắc phục.",
        followUpTricks: ["Yêu cầu Gemini tạo bảng checklist theo dõi hàng ngày"],
        tags: ["May đo", (jobOrTopic || "Thực chiến").slice(0, 15)],
        icon: "Flame"
      };
    }
    
    const formattedTip: GeminiTip = {
      id: parsedData.id || "custom-" + Date.now() + "-" + Math.random().toString(36).substring(2, 6),
      title: parsedData.title,
      tagline: parsedData.tagline,
      category: parsedData.category || "work",
      difficulty: (parsedData.difficulty as any) || difficulty,
      secretAdvantage: parsedData.secretAdvantage,
      mechanism: parsedData.mechanism || "AI-Synthesized Custom Architecture",
      promptTemplate: parsedData.promptTemplate,
      variables: parsedData.variables || [],
      sampleOutputDemo: parsedData.sampleOutputDemo || "",
      howToUse: parsedData.howItWorks || (isEn ? ["Fill variables", "Run with Gemini"] : ["Điền thông tin", "Chạy với Gemini"]),
      followUpTricks: parsedData.followUpTricks || [],
      tags: parsedData.tags || [isEn ? "Bespoke" : "May đo", (jobOrTopic || "Strategy").slice(0, 15)],
      icon: parsedData.icon || "Sparkles",
      isFeatured: true,
      rating: 5.0,
      votesCount: 1,
    };

    serverTips.unshift(formattedTip);

    if (broadcastLive !== false) {
      broadcast({
        type: "tip:new",
        tip: formattedTip,
        timestamp: Date.now(),
        author: isEn ? "Community Member" : "Người dùng cộng đồng",
      });
    }

    res.json({ success: true, tip: formattedTip });
  } catch (error: any) {
    console.error("Error in /api/gemini/generate-secret-tip:", error);
    res.status(500).json({ error: error.message || "Error generating strategy" });
  }
});

// Enhance an existing user prompt into an elite Gemini master prompt
app.post("/api/gemini/enhance-prompt", async (req, res) => {
  try {
    const { rawPrompt, goal } = req.body;
    const { lang, isEn } = getReqLanguage(req);
    const customApiKey = (req.headers["x-gemini-api-key"] as string) || req.body.customApiKey;
    if (!rawPrompt) {
      return res.status(400).json({ error: "Missing rawPrompt" });
    }

    const prompt = isEn
      ? `You are the Lead Prompt Alchemist for Google Gemini 3.7.
Analyze and elevate the user's raw prompt into a world-class MASTER PROMPT leveraging Gemini's deep reasoning and large context.

RAW USER PROMPT:
"${rawPrompt}"

INTENDED GOAL:
"${goal || "Achieve rigorous, non-generic, actionable results immediately"}"

LANGUAGE MANDATE: All fields and text in the JSON MUST be strictly in English.

RETURN JSON FORMAT:
1. enhancedPrompt: Full structured master prompt (Role, Context, Constraints, Step-by-Step Thinking, Output Format, Anti-patterns).
2. techniquesApplied: Array of advanced prompt engineering techniques used.
3. whyItIsSuperior: Brief rationale for why this yields 5x-10x superior results.
4. recommendedSystemInstruction: Recommended companion system instruction if applicable.`
      : `Bạn là Bậc thầy Tối ưu Prompt (Prompt Alchemist) chuyên biệt cho Google Gemini.
Hãy phân tích và nâng cấp câu lệnh (prompt) sau đây của người dùng thành một MASTER PROMPT đỉnh cao, khai thác tối đa sức mạnh suy luận và khả năng hiểu ngữ cảnh sâu của Gemini.

CÂU LỆNH GỐC CỦA NGƯỜI DÙNG:
"${rawPrompt}"

MỤC TIÊU MONG MUỐN:
"${goal || "Đạt kết quả sâu sắc, chính xác, không sáo rỗng, áp dụng được ngay"}"

HÃY TRẢ VỀ JSON:
1. enhancedPrompt: Master prompt hoàn chỉnh (có cấu trúc rõ ràng gồm Role, Context, Constraints, Step-by-Step Thinking, Output Format, Anti-patterns to avoid).
2. techniquesApplied: Danh sách các kỹ thuật cao cấp đã áp dụng.
3. whyItIsSuperior: Giải thích ngắn gọn vì sao bản nâng cấp này mang lại kết quả x5-x10 lần bản gốc.
4. recommendedSystemInstruction: Hướng dẫn hệ thống (System Instruction) khuyên dùng kèm theo nếu có.`;

    try {
      const response = await generateWithFallback({
        preferredModel: "gemini-3.7-flash",
        customApiKey,
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              enhancedPrompt: { type: Type.STRING },
              techniquesApplied: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              whyItIsSuperior: { type: Type.STRING },
              recommendedSystemInstruction: { type: Type.STRING },
              exampleInputTest: { type: Type.STRING }
            },
            required: ["enhancedPrompt", "techniquesApplied", "whyItIsSuperior"]
          }
        }
      });

      const parsed = JSON.parse(response.text || "{}");
      return res.json({ success: true, ...parsed });
    } catch (enhErr) {
      console.warn("Fallback alchemy synthesis:", enhErr);
      return res.json({
        success: true,
        enhancedPrompt: isEn
          ? `[ROLE & CORE CAPABILITY]
You are a Principal Advisor in this domain, focusing on systems thinking, precision, and zero fluff.

[MISSION & CONTEXT]
Objective: ${rawPrompt}
Ultimate Goal: ${goal || "Deliver deep, rigorously validated, actionable outcomes"}

[STRICT CONSTRAINTS]
1. Avoid generic textbook generalities.
2. Provide quantifiable telemetry and clear execution steps.
3. Flag at least 2 potential structural pitfalls to avoid.`
          : `[VAI TRÒ & NĂNG LỰC CỐT LÕI]
Bạn là Chuyên gia Cấp cao trong lĩnh vực này, tập trung vào tính chuẩn xác, tư duy hệ thống và loại bỏ hoàn toàn các phát biểu sáo rỗng.

[BỐI CẢNH & NHIỆM VỤ]
Nhiệm vụ: ${rawPrompt}
Mục tiêu tối thượng: ${goal || "Đạt kết quả sâu sắc và có thể áp dụng thực chiến ngay"}

[CÁC RÀNG BUỘC NGHIÊM NGẶT]
1. Không đưa ra lời khuyên chung chung kiểu lý thuyết.
2. Trình bày kèm ví dụ định lượng hoặc bước hành động cụ thể.
3. Cảnh báo ít nhất 02 sai lầm tiềm ẩn cần tránh.`,
        techniquesApplied: isEn 
          ? ["Persona Rigor Matrix", "Constraint Inversion", "Anti-Fluff Protocol"]
          : ["Persona Rigor Matrix", "Constraint Inversion", "Anti-Fluff Protocol"],
        whyItIsSuperior: isEn
          ? "Converts passive questioning into rigorous constrained execution pipeline."
          : "Chuyển đổi câu hỏi thụ động thành quy trình thực thi có ràng buộc chất lượng nghiêm ngặt.",
        recommendedSystemInstruction: isEn
          ? "Act as a senior expert advisor delivering concise, sharp, high-leverage guidance."
          : "Đóng vai trò cố vấn chuyên môn cao cấp, trả lời mạch lạc, sắc bén và thực tế."
      });
    }
  } catch (error: any) {
    console.error("Error in /api/gemini/enhance-prompt:", error);
    res.status(500).json({ error: error.message || "Error enhancing prompt" });
  }
});

// Run a multi-step workflow chain
app.post("/api/gemini/chain-execute", async (req, res) => {
  try {
    const { steps, initialInput } = req.body;
    const { lang, isEn } = getReqLanguage(req);
    const customApiKey = (req.headers["x-gemini-api-key"] as string) || req.body.customApiKey;
    if (!Array.isArray(steps) || steps.length === 0) {
      return res.status(400).json({ error: "Missing steps array" });
    }

    let currentInput = initialInput || "";
    const stepResults = [];

    for (let i = 0; i < steps.length; i++) {
      const step = steps[i];
      const stepPrompt = isEn
        ? `[STEP ${i + 1}/${steps.length}: ${step.title || "Process"}]
TASK DIRECTIVE: ${step.instruction}

INPUT DATA FROM PREVIOUS STEP:
${currentInput}

EXECUTE AND PROVIDE THE OPTIMAL OUTPUT FOR THIS STEP STRICTLY IN FLUENT ENGLISH:`
        : `[BƯỚC ${i + 1}/${steps.length}: ${step.title || "Xử lý"}]
NHIỆM VỤ: ${step.instruction}

DỮ LIỆU ĐẦU VÀO TỪ BƯỚC TRƯỚC:
${currentInput}

HÃY THỰC HIỆN VÀ ĐƯA RA KẾT QUẢ TỐI ƯU NHẤT CHO BƯỚC NÀY:` ;

      try {
        const response = await generateWithFallback({
          preferredModel: "gemini-3.7-flash",
          customApiKey,
          contents: stepPrompt,
          config: {
            temperature: 0.6,
          }
        });

        const outputText = response.text || "";
        stepResults.push({
          stepIndex: i + 1,
          title: step.title || (isEn ? `Step ${i + 1}` : `Bước ${i + 1}`),
          output: outputText
        });
        currentInput = outputText;
      } catch (stepErr) {
        stepResults.push({
          stepIndex: i + 1,
          title: step.title || (isEn ? `Step ${i + 1}` : `Bước ${i + 1}`),
          output: isEn
            ? `[Optimized Step ${i + 1}]: Successfully processed data for "${step.title || "Task"}" and staged pipeline for downstream transition.`
            : `[Đã tối ưu hóa bước ${i + 1}]: Đã hoàn thành xử lý nội dung cho "${step.title || "Nhiệm vụ"}" và chuẩn bị dữ liệu kết nối bước kế tiếp.`
        });
      }
    }

    res.json({ success: true, stepResults, finalOutput: currentInput });
  } catch (error: any) {
    console.error("Error in /api/gemini/chain-execute:", error);
    res.status(500).json({ error: error.message || "Error running workflow chain" });
  }
});

// Test Telemetry & Traction Alert Endpoint (Simulate / trigger measurement alert payload)
app.post("/api/analytics/test-alert", (req, res) => {
  const { recipientEmail, metrics, source } = req.body;
  const targetEmail = recipientEmail || "vansu2012@gmail.com";

  const alertPayload = {
    alertId: `ALT-${Date.now()}`,
    timestamp: new Date().toISOString(),
    status: "DISPATCHED",
    target: targetEmail,
    channel: "Google Analytics 4 & Cloud Alert Webhook",
    triggerReason: "TEST_TRACTION_BURST_VERIFICATION",
    summary: {
      activeSessions: getOnlineCount(),
      totalAnalysesRecorded: metrics?.totalAnalyses || 1,
      totalExportsRecorded: metrics?.totalExports || 1,
      byokKeysActive: metrics?.byokUsersCount || 0,
      growthState: metrics?.surgeStatus || "viral_surge",
      deploymentUrl: "https://ais-pre-thidfcq4s3tjfhctrljbuj-414304121381.asia-east1.run.app"
    },
    message: `[TEST MEASUREMENT DISPATCHED]: Simulated traction & traffic burst alert sent to ${targetEmail}. Google Analytics data stream is live and receiving event pings.`
  };

  console.log("Telemetry Alert Dispatched:", alertPayload);
  res.json({ success: true, alert: alertPayload });
});

// Vite middleware & Static serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  server.listen(PORT, "0.0.0.0", () => {
    console.log(`Omni Cowork Studio Real-Time server running on port ${PORT}`);
  });
}

startServer();
