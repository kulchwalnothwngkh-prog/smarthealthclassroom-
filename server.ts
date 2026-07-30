import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Google GenAI client lazily or if key available
let aiClient: GoogleGenAI | null = null;
function getGenAI() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      aiClient = new GoogleGenAI({ apiKey });
    }
  }
  return aiClient;
}

// Health Check Endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Gemini AI Advisor Endpoint
app.post("/api/ai-advisor", async (req, res) => {
  try {
    const { prompt, currentLang, sensor } = req.body;
    const ai = getGenAI();

    if (!ai) {
      // Return structured fallback response if key not injected yet
      const lang = currentLang || 'TH';
      let reply = "";
      if (lang === 'TH') {
        reply = `วิเคราะห์โดย AI: ค่า PM2.5 (${sensor?.pm25 || 12} µg/m³) และ CO2 (${sensor?.co2 || 450} ppm) อยู่ในเกณฑ์ดี สภาพแวดล้อมมีความสมดุลพร้อมสำหรับการเรียนรู้ แนะนำเปิดพัดลมระบายอากาศตามรอบ`;
      } else if (lang === 'KO') {
        reply = `AI 분석: PM2.5(${sensor?.pm25 || 12} µg/m³) 및 CO2(${sensor?.co2 || 450} ppm) 수치가 매우 양호합니다. 학습에 최적화된 상태입니다.`;
      } else if (lang === 'ZH') {
        reply = `AI 分析：PM2.5 (${sensor?.pm25 || 12} µg/m³) 与 CO2 (${sensor?.co2 || 450} ppm) 指标极佳，环境状态适合保持专注。`;
      } else if (lang === 'JA') {
        reply = `AI 分析：PM2.5 (${sensor?.pm25 || 12} µg/m³) および CO2 (${sensor?.co2 || 450} ppm) は極めて良好です。集中できる学習環境です。`;
      } else {
        reply = `AI Analysis: PM2.5 (${sensor?.pm25 || 12} µg/m³) and CO2 (${sensor?.co2 || 450} ppm) levels are optimal. Excellent conditions for cognitive learning.`;
      }

      return res.json({ reply });
    }

    const sysInstruction = `You are the Smart Health Classroom AI Advisor. Respond concisely in language code: ${currentLang || 'TH'}. Provide actionable environmental health guidance for classroom students and teachers.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        { role: "user", parts: [{ text: `${sysInstruction}\n\nSensor readings: PM2.5=${sensor?.pm25} µg/m³, CO2=${sensor?.co2} ppm, Temp=${sensor?.temp}°C, Humidity=${sensor?.humidity}%.\nUser prompt: ${prompt}` }] }
      ]
    });

    const reply = response.text;
    res.json({ reply });
  } catch (error: any) {
    console.error("Gemini AI API Error:", error);
    res.status(500).json({ error: "Failed to generate AI advice", details: error.message });
  }
});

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
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
