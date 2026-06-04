import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const isProd = process.env.NODE_ENV === "production";
const PORT = 3000;

async function start() {
  const app = express();
  app.use(express.json());

  // 1. Initialize Gemini with correct settings
  const apiKey = process.env.GEMINI_API_KEY || "";
  let ai: GoogleGenAI | null = null;
  if (apiKey) {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build"
        }
      }
    });
  }

  // 2. Chat Endpoint Proxy to securely query Gemini
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: "No query message was specified." });
      }

      if (!ai) {
        // Safe mock fallback response if user has not yet configured their key, to prevent crash
        return res.json({
          response: `Thank you for your inquiry about Brandfra! I am currently running in offline mock demo mode until your process.env.GEMINI_API_KEY secret is configured. 

We are "The Complete Visibility & Growth Partner" specializing in personal brand engineering, corporate authority pipelines, and high-conversion client acquisition. Please use the scheduling widget on page to book your complimentary 1-on-1 strategy audit directly!`
        });
      }

      // Configure system prompt and model params
      const systemInstruction = 
        `You are the official Brandfra AI Agent representing Brandfra, a premium hyper-growth visibility consultancy.
Our Positioning:
- We are 'The Complete Visibility & Growth Partner' (not a traditional digital marketing agency). We reject standard industry fluff and keyword stuffing.
- We help founders, elite executives, and businesses become completely impossible to ignore.
- We focus on: Personal Branding Strategy, Corporate PR Matchmaking, Search Dominance (SEO), Conversion-Optimized Web App Engineering, and Paid Campaigns (calculating real ROAS/CPL).
- Always recommend scheduling a live strategic consult using the calendar booking widget on the page if they seek customized briefings or premium pricing!
- Keep response length minimal and highly readable, speaking in an elite, objective, and authoritative tone of voice.`;

      // Formulate query structure incorporating user history
      const contents = [];
      if (history && Array.isArray(history)) {
        for (const msg of history) {
          contents.push({
            role: msg.role === "user" ? "user" : "model",
            parts: [{ text: msg.text }]
          });
        }
      }
      contents.push({
        role: "user",
        parts: [{ text: message }]
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contents,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.65,
          maxOutputTokens: 600
        }
      });

      const textResponse = response.text || "I was unable to compile a suitable response. Please connect using our active briefing schedulers!";
      return res.json({ response: textResponse });
    } catch (err: any) {
      console.error("Gemini server endpoint error:", err);
      return res.status(500).json({ error: "Failed to compile AI response from server." });
    }
  });

  // 3. Mount Vite Dev Middleware / Static file routing
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
    console.log("Vite dev server middleware successfully mounted.");
  } else {
    // Production serving from compiled dist directory
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Brandfra Server executing cleanly on http://localhost:${PORT} in ${isProd ? "production" : "development"} mode.`);
  });
}

start().catch((err) => {
  console.error("Error starting fullstack server:", err);
});
