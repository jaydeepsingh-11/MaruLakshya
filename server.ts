import 'dotenv/config';
import crypto from 'crypto';
import express, { Request } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';
const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const TOKEN_TTL_MS = 1000 * 60 * 60 * 12;

interface ServerUserRecord {
  id: string;
  name: string;
  email: string;
  city: string;
  activeExamId: string;
  targetExam: string;
  role: 'student' | 'admin';
  plan: 'free' | 'single' | 'bundle';
  testsAttempted: number;
  averageScore: number;
  rank: number | null;
  streakDays: number;
  joinedAt: string;
}

interface AuthTokenPayload {
  sub: string;
  email: string;
  role: 'student' | 'admin';
  exp: number;
}

const registeredUsers = new Map<string, { profile: ServerUserRecord; salt: string; passwordHash: string }>();

function hashPassword(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}

function safeEqualStrings(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function signAuthToken(user: ServerUserRecord): string {
  const payload: AuthTokenPayload = {
    sub: user.id,
    email: user.email,
    role: user.role,
    exp: Date.now() + TOKEN_TTL_MS,
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sigB64 = crypto.createHmac('sha256', SESSION_SECRET).update(payloadB64).digest('base64url');
  return `${payloadB64}.${sigB64}`;
}

function verifyBearerToken(req: Request): AuthTokenPayload | null {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) return null;
  const token = header.slice('Bearer '.length).trim();
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payloadB64, sigB64] = parts;
  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(payloadB64).digest('base64url');
  const a = Buffer.from(sigB64, 'utf8');
  const b = Buffer.from(expectedSig, 'utf8');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return null;
  }
  try {
    const decoded = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8')) as AuthTokenPayload;
    if (!decoded || typeof decoded.exp !== 'number' || decoded.exp < Date.now()) {
      return null;
    }
    if (decoded.role !== 'admin' && decoded.role !== 'student') {
      return null;
    }
    return decoded;
  } catch {
    return null;
  }
}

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

  app.post('/api/auth/register', (req, res) => {
    const { name, email, password, city, activeExamId, targetExam } = (req.body || {}) as {
      name?: string;
      email?: string;
      password?: string;
      city?: string;
      activeExamId?: string;
      targetExam?: string;
    };

    const cleanName = typeof name === 'string' ? name.trim() : '';
    const cleanEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
    const cleanPassword = typeof password === 'string' ? password : '';
    const cleanCity = typeof city === 'string' && city.trim() ? city.trim() : 'Jaipur';
    const cleanExamId = typeof activeExamId === 'string' && activeExamId.trim() ? activeExamId.trim() : 'rpsc-ras';
    const cleanTargetExam = typeof targetExam === 'string' && targetExam.trim() ? targetExam.trim() : 'RAS';

    if (!cleanName || !cleanEmail || !cleanEmail.includes('@') || cleanPassword.length < 4) {
      return res.status(400).json({ error: 'Please provide valid name, email, and a password of at least 4 characters.' });
    }

    const configuredAdminEmail = (process.env.ADMIN_EMAIL || process.env.VITE_ADMIN_EMAIL || '').trim().toLowerCase();
    if ((configuredAdminEmail && cleanEmail === configuredAdminEmail) || registeredUsers.has(cleanEmail)) {
      return res.status(409).json({ error: 'An account with this email already exists. Please use Login instead.' });
    }

    const salt = crypto.randomBytes(16).toString('hex');
    const passwordHash = hashPassword(cleanPassword, salt);
    const profile: ServerUserRecord = {
      id: `stu-${Date.now()}`,
      name: cleanName,
      email: cleanEmail,
      city: cleanCity,
      activeExamId: cleanExamId,
      targetExam: cleanTargetExam,
      role: 'student',
      plan: 'free',
      testsAttempted: 0,
      averageScore: 0,
      rank: null,
      streakDays: 1,
      joinedAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };

    registeredUsers.set(cleanEmail, { profile, salt, passwordHash });
    const token = signAuthToken(profile);
    return res.status(201).json({ user: profile, token });
  });

  app.post('/api/auth/login', (req, res) => {
    const { email, password } = (req.body || {}) as {
      email?: string;
      password?: string;
    };

    const cleanEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
    const cleanPassword = typeof password === 'string' ? password : '';

    if (!cleanEmail || !cleanEmail.includes('@') || !cleanPassword) {
      return res.status(400).json({ error: 'Please enter both email and password.' });
    }

    const configuredAdminEmail = (process.env.ADMIN_EMAIL || process.env.VITE_ADMIN_EMAIL || '').trim().toLowerCase();
    const configuredAdminPassword = process.env.ADMIN_PASSWORD || process.env.VITE_ADMIN_PASSWORD || '';

    if (
      configuredAdminEmail &&
      configuredAdminPassword &&
      safeEqualStrings(cleanEmail, configuredAdminEmail) &&
      safeEqualStrings(cleanPassword, configuredAdminPassword)
    ) {
      const adminProfile: ServerUserRecord = {
        id: 'adm-1',
        name: 'Platform Admin',
        email: configuredAdminEmail,
        city: 'Jaipur',
        activeExamId: 'rpsc-ras',
        targetExam: 'RAS',
        role: 'admin',
        plan: 'bundle',
        testsAttempted: 0,
        averageScore: 0,
        rank: null,
        streakDays: 1,
        joinedAt: 'Admin',
      };
      const token = signAuthToken(adminProfile);
      return res.json({ user: adminProfile, token });
    }

    const record = registeredUsers.get(cleanEmail);
    if (!record) {
      return res.status(401).json({ error: 'Invalid email or password. New aspirants can register for free.' });
    }

    const computedHash = hashPassword(cleanPassword, record.salt);
    if (!safeEqualStrings(computedHash, record.passwordHash)) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const token = signAuthToken(record.profile);
    return res.json({ user: record.profile, token });
  });

  app.post('/api/doubt-solver', async (req, res) => {
    try {
      const auth = verifyBearerToken(req);
      if (!auth) {
        return res.status(401).json({ error: 'Please log in to use the AI Doubt Solver.' });
      }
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

  app.post('/api/current-affairs/generate', async (req, res) => {
    try {
      const auth = verifyBearerToken(req);
      if (!auth) {
        return res.status(401).json({ error: 'Authentication required.' });
      }
      if (auth.role !== 'admin') {
        return res.status(403).json({ error: 'Admin access required to generate Current Affairs drafts.' });
      }

      const { topicHint, targetDate } = (req.body || {}) as {
        topicHint?: string;
        targetDate?: string;
      };

      const ai = getGeminiClient();
      if (!ai) {
        return res.status(503).json({
          error: 'GEMINI_API_KEY is not configured. Please add it in environment secrets to generate AI Current Affairs drafts.',
        });
      }

      const displayDate =
        (typeof targetDate === 'string' && targetDate.trim()) ||
        new Date().toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        });

      const promptInput = [
        `Generate a high-yield Daily Rajasthan Current Affairs & Exam Brief draft for ${displayDate} tailored for RPSC (RAS, 1st/2nd Grade, SI) and RSSB (CET, Patwari, VDO, REET) aspirants.`,
        topicHint && topicHint.trim()
          ? `Focus topic requested by Admin: "${topicHint.trim()}".`
          : 'Select an important Rajasthan State Policy, Governance, Renewable Energy, Economy, Infrastructure, or Art & Culture topic relevant to competitive exams.',
        'Important accuracy rule: Do NOT invent fake official exam dates, vacancy counts, or unverified budget numbers. Keep facts grounded in verifiable Rajasthan administrative/policy/syllabus context and flag any date/figure needing verification clearly for the Admin reviewer.',
        'Provide:',
        '1. Bilingual headline (title in English, titleHi in clean Hindi Devanagari)',
        '2. Category (e.g., State Policy, Economy & Energy, Art & Culture, State Infrastructure, Environment & Geography)',
        '3. Bilingual short summary (summary in English, summaryHi in Hindi)',
        '4. Full detailed article paragraphs (fullContent: 3-4 informative paragraphs in English; fullContentHi: 3-4 corresponding paragraphs in Hindi Devanagari)',
        '5. examRelevance string and keyFacts array (3-4 crisp revision bullet points)',
        '6. Exactly 3 bilingual practice MCQs (questionEn, questionHi, 4 optionsEn, 4 optionsHi, correctIndex 0-3, explanationEn, explanationHi).',
      ].join('\n');

      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        input: promptInput,
        system_instruction:
          'You are the Senior Rajasthan Current Affairs Editor for MaruLakshya. Return strictly valid JSON matching the requested schema, with accurate Hindi Devanagari unicode and clear RPSC/RSSB exam alignment.',
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              title: { type: 'string' },
              titleHi: { type: 'string' },
              category: { type: 'string' },
              readTime: { type: 'string' },
              summary: { type: 'string' },
              summaryHi: { type: 'string' },
              fullContent: {
                type: 'array',
                items: { type: 'string' },
              },
              fullContentHi: {
                type: 'array',
                items: { type: 'string' },
              },
              examRelevance: { type: 'string' },
              keyFacts: {
                type: 'array',
                items: { type: 'string' },
              },
              mcqs: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    questionEn: { type: 'string' },
                    questionHi: { type: 'string' },
                    optionsEn: { type: 'array', items: { type: 'string' } },
                    optionsHi: { type: 'array', items: { type: 'string' } },
                    correctIndex: { type: 'integer' },
                    explanationEn: { type: 'string' },
                    explanationHi: { type: 'string' },
                  },
                  required: [
                    'questionEn',
                    'questionHi',
                    'optionsEn',
                    'optionsHi',
                    'correctIndex',
                    'explanationEn',
                    'explanationHi',
                  ],
                },
              },
            },
            required: [
              'title',
              'titleHi',
              'category',
              'summary',
              'summaryHi',
              'fullContent',
              'fullContentHi',
              'examRelevance',
              'keyFacts',
              'mcqs',
            ],
          },
        },
      });

      const rawText = interaction.output_text?.trim();
      if (!rawText) {
        return res.status(502).json({ error: 'Gemini API returned an empty response. Please try again.' });
      }

      const parsed = JSON.parse(rawText) as {
        title?: string;
        titleHi?: string;
        category?: string;
        readTime?: string;
        summary?: string;
        summaryHi?: string;
        fullContent?: string[];
        fullContentHi?: string[];
        examRelevance?: string;
        keyFacts?: string[];
        mcqs?: Array<{
          questionEn?: string;
          questionHi?: string;
          optionsEn?: string[];
          optionsHi?: string[];
          correctIndex?: number;
          explanationEn?: string;
          explanationHi?: string;
        }>;
      };

      const category = (parsed.category || 'State Policy').trim();
      const catLower = category.toLowerCase();
      const imageUrl =
        catLower.includes('energy') || catLower.includes('econ')
          ? '/src/assets/images/ca_solar_bhadla_1797591835439.jpg'
          : catLower.includes('culture') || catLower.includes('heritage') || catLower.includes('art')
            ? '/src/assets/images/ca_desert_festival_1797591835671.jpg'
            : '/src/assets/images/ca_jaipur_metro_1797591835090.jpg';

      const nowId = `ca-ai-${Date.now()}`;
      const normalizeOptions = (arr: string[] | undefined, fallbackPrefix: string): [string, string, string, string] => {
        const clean = Array.isArray(arr) ? arr.map((s) => String(s || '').trim()).filter(Boolean) : [];
        while (clean.length < 4) {
          clean.push(`${fallbackPrefix} ${clean.length + 1}`);
        }
        return [clean[0], clean[1], clean[2], clean[3]];
      };

      const normalizedMcqs = (Array.isArray(parsed.mcqs) ? parsed.mcqs : []).slice(0, 3).map((m, idx) => {
        const rawIdx = typeof m.correctIndex === 'number' ? Math.round(m.correctIndex) : 0;
        const clampedIdx = (rawIdx >= 0 && rawIdx <= 3 ? rawIdx : 0) as 0 | 1 | 2 | 3;
        return {
          id: `${nowId}-mcq-${idx + 1}`,
          questionEn: String(m.questionEn || '').trim() || `Rajasthan Current Affairs Practice Question ${idx + 1}`,
          questionHi: String(m.questionHi || m.questionEn || '').trim(),
          optionsEn: normalizeOptions(m.optionsEn, 'Option'),
          optionsHi: normalizeOptions(m.optionsHi || m.optionsEn, 'विकल्प'),
          correctIndex: clampedIdx,
          explanationEn: String(m.explanationEn || '').trim() || 'Review the full article brief above for context.',
          explanationHi: String(m.explanationHi || m.explanationEn || '').trim(),
        };
      });

      const draftArticle = {
        id: nowId,
        title: String(parsed.title || '').trim() || `Rajasthan Current Affairs Brief (${displayDate})`,
        titleHi: String(parsed.titleHi || parsed.title || '').trim(),
        category,
        date: displayDate,
        readTime: String(parsed.readTime || '4 min read').trim(),
        imageUrl,
        summary: String(parsed.summary || '').trim(),
        summaryHi: String(parsed.summaryHi || parsed.summary || '').trim(),
        fullContent:
          Array.isArray(parsed.fullContent) && parsed.fullContent.length > 0
            ? parsed.fullContent.map((p) => String(p || '').trim()).filter(Boolean)
            : [String(parsed.summary || '').trim()],
        fullContentHi:
          Array.isArray(parsed.fullContentHi) && parsed.fullContentHi.length > 0
            ? parsed.fullContentHi.map((p) => String(p || '').trim()).filter(Boolean)
            : [String(parsed.summaryHi || parsed.summary || '').trim()],
        examRelevance: String(parsed.examRelevance || 'RAS Pre & Mains, CET, Patwari, VDO').trim(),
        keyFacts:
          Array.isArray(parsed.keyFacts) && parsed.keyFacts.length > 0
            ? parsed.keyFacts.map((f) => String(f || '').trim()).filter(Boolean)
            : ['Verify key dates & official notification before publishing'],
        mcqs: normalizedMcqs,
        status: 'draft' as const,
        aiGenerated: true,
        isSample: false,
      };

      return res.json({ articleDraft: draftArticle });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Failed to generate AI Current Affairs draft.';
      console.error('AI Current Affairs generator error:', message);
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
