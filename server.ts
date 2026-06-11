import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import multer from "multer";
import apiRoutes from './src/api/routes';

const upload = multer({ storage: multer.memoryStorage() });

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use('/api', apiRoutes);

  app.post("/api/chat", async (req, res) => {
    try {
      const { prompt } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;
      
      if (!apiKey) {
        return res.status(500).json({ error: "GEMINI_API_KEY is not configured" });
      }

      // Using Fetch to call Gemini API directly if SDK setup is tricky,
      // but guidelines recommend @google/genai.
      // Let's use standard fetch for simplicity in proxying if SDK isn't initialized here yet.
      
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `You are an offline-first crisis assistant. Provide brief, actionable, life-saving advice for the following: ${prompt}. Keep responses short.`
            }]
          }]
        })
      });

      const data = await response.json();
      res.json({ text: data.candidates[0].content.parts[0].text });
    } catch (error) {
      console.error("Error calling Gemini AI:", error);
      res.status(500).json({ error: "Failed to get AI assistance" });
    }
  });

  // API route for ASR
  app.post("/api/asr", upload.single("audio"), async (req, res) => {
    // NOTE: Proxy to Sarvam's Speech-to-Text API
    res.json({ text: "[Transcript based on audio - Implement Sarvam ASR call]" });
  });

  // Vite middleware for development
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
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
