import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/doubt-solver', async (req, res) => {
    try {
      const { question, targetExam, language, history } = req.body as {
        question?: string;
        targetExam?: string;
        language?: 'en' | 'hi' | 'bilingual';
        history?: Array<{ role: 'user' | 'assistant'; content: string }>;
      };

      if (!question || typeof question !== 'string' || !question.trim()) {
        return res.status(400).json({ error: 'Please enter a valid doubt or question.' });
      }

      const ai = getGeminiClient();
      if (!ai) {
        return res.status(503).json({
          error: 'GEMINI_API_KEY is not configured. Please set it in Settings > Secrets to enable live AI Doubt Solver.',
        });
      }

      const safeHistory = Array.isArray(history)
        ? history
            .slice(-6)
            .map((m) => `${m.role === 'user' ? 'Student' : 'Tutor'}: ${String(m.content || '').slice(0, 600)}`)
            .join('\n')
        : '';

      const langDirective =
        language === 'hi'
          ? 'Respond primarily in clear Hindi (Devanagari script) with key English exam terms in brackets.'
          : language === 'en'
            ? 'Respond in crisp, structured English suitable for RPSC/RSSB exam revision.'
            : 'Respond in clear bilingual format (concise explanation with Hindi/English key terms) tailored for Rajasthan exam aspirants.';

      const systemInstruction = [
        'You are the MaruLakshya Subject Mentor, an expert faculty member for Rajasthan competitive examinations (RPSC RAS, REET Level 1 & 2, Rajasthan Police Constable, Patwari, VDO, and RSSB CET).',
        `The student is currently preparing for: ${targetExam || 'Rajasthan Competitive Exams'}.`,
        langDirective,
        'Always verify Rajasthan-specific facts carefully (districts, rivers, Aravalli geography, Mewar/Marwar/Amber history, Art & Culture, State Polity, Budget & Economic Survey, and Child Development/Pedagogy for REET).',
        'Structure answers cleanly with a direct answer, 2-4 crisp bullet points for exam relevance, and a quick memory tip or PYQ note where helpful.',
      ].join(' ');

      const promptInput = safeHistory
        ? `Previous conversation:\n${safeHistory}\n\nCurrent Student Doubt: ${question.trim()}`
        : question.trim();

      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        input: promptInput,
        system_instruction: systemInstruction,
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        return res.status(502).json({ error: 'No response text was returned by the model. Please try rephrasing.' });
      }

      return res.json({ reply });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Failed to process doubt resolution request.';
      console.error('AI Doubt Solver error:', message);
      return res.status(500).json({ error: message });
    }
  });

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`MaruLakshya server listening on port ${PORT}`);
  });
}

startServer();
