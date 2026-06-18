import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini if key exists
  const apiKey = process.env.GEMINI_API_KEY;
  let ai: GoogleGenAI | null = null;
  if (apiKey) {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }

  // API Route for AI Assistant
  app.post("/api/ai", async (req, res) => {
    try {
      const { prompt, option, eventContext } = req.body;
      
      if (!prompt) {
        return res.status(400).json({ error: "Prompt is required" });
      }

      if (!ai) {
        // Fallback simulated smart suggestions if no key is supplied
        console.warn("GEMINI_API_KEY not found. Falling back to mock assistant.");
        return res.json({
          text: `### 🤖 Event Assistant (Offline Simulation)
*Admin Note: Add a real GEMINI_API_KEY in "Settings > Secrets" to activate active live-generation models.*

Based on your prompt: **"${prompt}"**

#### 📋 1. Schedule & Structured Milestones
- **T-Minus 3 Days**: Send bulk guest notes and test the QR-scanner ticketing codes. Check caterer dietary lists.
- **T-Minus 1 Day**: Decorators start scene styling (vines, custom uplighting). Conduct complete audio monitor checks.
- **D-Day 14:00**: Technical setup dry run. Set check-in desk rails.
- **D-Day 18:00**: Doors Open & Welcome Champagne Social.

#### 💰 2. Recommended Budget Allocation
- **Venue & Lighting**: 40% (Keep below $15,000 for tight events)
- **Catering & Open Bar**: 35%
- **Entertainment & DJ sound system**: 15%
- **Aesthetic decor & prints**: 10%

#### ✉️ 3. Polished Invitation Outline Sample
> *"Join us for an extraordinary collection of inspiration, elegant dining, and memorable rhythms. Scan your Ticket QR Code at the registry foyer for digital check-in. RSVP before Friday!"*

#### 💡 4. Top Vendor Suggestions
- **Sound & Ambiance**: DJ Soundwave *(Availability: Available)*
- **Catering & Taste**: Gourmet Delight Catering
- **Aesthetics**: Blossom & Bows Floral Design`
        });
      }

      let systemInstruction = "You are an Elite AI Event Assistant on a premium event planner platform. Give detailed, highly professional, tactical and creative physical planning ideas, schedules, invitation outlines, vendor requirements, or budget guides. Format using clean Markdown with bold headers and bullet points.";
      
      let contents = prompt;
      if (option === 'schedule') {
        systemInstruction += " You must design a detailed, minute-by-minute timeline schedule/itinerary for the event described.";
      } else if (option === 'budget') {
        systemInstruction += " Suggest a beautiful itemized budget percentage allocation plan and vendor cost recommendations based on the budget size provided.";
      } else if (option === 'invitation') {
        systemInstruction += " Write three creative, elegant email invitation mockups (Formal, Casual, and Excited tones) with placeholders for date, location, and registration.";
      }

      if (eventContext) {
        contents = `Context of Chosen Event: ${JSON.stringify(eventContext)}\n\nPrompt/Request: ${prompt}`;
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      res.json({ text: response?.text || "No text returned from Gemini API." });
    } catch (err: any) {
      console.error("Gemini API error:", err);
      res.status(500).json({ error: err.message || "Failed to generate AI response" });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express server running on http://localhost:${PORT}`);
  });
}

startServer();
