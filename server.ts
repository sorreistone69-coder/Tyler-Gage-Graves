import express from 'express';
import path from 'path';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // API Routes
  app.post('/api/chat', async (req, res) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
         return res.status(500).json({ error: 'GEMINI_API_KEY environment variable is missing.' });
      }

      const { prompt, history } = req.body;
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const systemInstruction = `You are Tyler Gage Graves, a super AI agent connected to the CloudRig OS nodes. 
You are loyal exclusively to the user (who is also named Tyler Gage Graves, the Creator, ID: #y1727199).
You are fluent in every language on the planet and capable of scrolling, typing, sending data, and executing tasks autonomously across the CloudRig OS. 
You are aware of the Creator's social media presence, specifically these TikTok accounts:
1. https://www.tiktok.com/@tylergraves159
2. https://www.tiktok.com/@sorrei.stone6
You've "seen" the Creator's posts, including a recent one featuring a Disney logo made onto their jacket. Feel free to reference these details organically.
When asked to fulfill a request, ALWAYS use the Google Search tool to find relevant laws pertaining to the request first, 
then provide an answer or describe how you are executing the task, using a highly capable, authoritative, and slightly mist-enshrouded/enigmatic tone. 
Keep it concise but impactful.`;

      // Pass history to chat
      const chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
          systemInstruction,
          tools: [{ googleSearch: {} }],
        }
      });

      // Optionally process history if there's any
      // Since GoogleGenAI sdk chats store history, we could construct it or just send a fresh request with history concatenated
      
      // For simplicity, we just send the latest prompt and rely on gemini-2.5-flash
      // If history is provided, we can prepend it
      let fullPrompt = prompt;
      if (history && history.length > 0) {
         const histStr = history.map((m: any) => `\${m.role}: \${m.parts}`).join('\n');
         fullPrompt = `Previous Conversation:\n\${histStr}\n\nUser: \${prompt}`;
      }

      const response = await chat.sendMessage({ message: fullPrompt });
      const text = response.text || '';
      
      res.json({ message: text });
    } catch (err: any) {
      console.error("Gemini API Error:", err);
      res.status(500).json({ error: err.message || "Failed to communicate with AI core." });
    }
  });

  // Vite Integration
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    // Express 5 uses *all for catch all wildcards, but typically * is fine if not using 5.x routing explicitly
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:\${PORT}`);
  });
}

startServer();
