import { CurrentAffairsArticle } from '../types';

const GROQ_CHAT_ENDPOINT = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_MODELS_ENDPOINT = 'https://api.groq.com/openai/v1/models';

const FALLBACK_GROQ_MODELS = [
  'llama-3.1-8b-instant',
  'openai/gpt-oss-120b',
  'openai/gpt-oss-20b',
  'qwen/qwen3-32b',
  'meta-llama/llama-4-scout-17b-16e-instruct',
];

const NON_CHAT_MODEL_PATTERNS = [
  'whisper',
  'tts',
  'playai',
  'guard',
  'distil-whisper',
  'embedding',
  'orpheus',
];

let cachedWorkingModel: string | null = null;
let cachedLiveModels: string[] | null = null;
let cachedModelsFetchedAt = 0;
const MODEL_CACHE_TTL_MS = 5 * 60 * 1000;

function getGroqApiKey(): string | null {
  const key = import.meta.env.VITE_GROQ_API_KEY;
  if (!key || typeof key !== 'string') return null;
  const trimmed = key.trim();
  if (!trimmed || trimmed === 'MY_GROQ_API_KEY') return null;
  return trimmed;
}

interface GroqChatResponse {
  choices?: Array<{
    message?: {
      content?: string | null;
    };
  }>;
  error?: {
    message?: string;
    code?: string;
    type?: string;
  };
}

interface GroqModelsResponse {
  data?: Array<{
    id?: string;
    active?: boolean;
    object?: string;
  }>;
}

function isLikelyChatModel(modelId: string): boolean {
  const lower = modelId.toLowerCase();
  return !NON_CHAT_MODEL_PATTERNS.some((pattern) => lower.includes(pattern));
}

function isModelUnavailableError(status: number, message: string, code?: string): boolean {
  if (status === 404) return true;
  const lowerMsg = message.toLowerCase();
  const lowerCode = (code || '').toLowerCase();
  if (
    lowerCode.includes('model_not_found') ||
    lowerCode.includes('model_decommissioned') ||
    lowerMsg.includes('does not exist') ||
    lowerMsg.includes('do not have access to it') ||
    lowerMsg.includes('decommissioned') ||
    lowerMsg.includes('model_not_found') ||
    lowerMsg.includes('model not found')
  ) {
    return true;
  }
  if (status === 403 && lowerMsg.includes('model')) {
    return true;
  }
  return false;
}

function isJsonFormatUnsupportedError(status: number, message: string): boolean {
  if (status !== 400) return false;
  const lower = message.toLowerCase();
  return lower.includes('response_format') || lower.includes('json_object');
}

async function fetchLiveGroqModels(apiKey: string, forceRefresh = false): Promise<string[]> {
  if (
    !forceRefresh &&
    cachedLiveModels &&
    cachedLiveModels.length > 0 &&
    Date.now() - cachedModelsFetchedAt < MODEL_CACHE_TTL_MS
  ) {
    return cachedLiveModels;
  }

  try {
    const response = await fetch(GROQ_MODELS_ENDPOINT, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${apiKey}`,
      },
    });
    if (!response.ok) return [];

    const payload = (await response.json().catch(() => ({}))) as GroqModelsResponse;
    const rawIds = (payload.data || [])
      .filter((item) => item && typeof item.id === 'string' && item.active !== false)
      .map((item) => String(item.id).trim())
      .filter((id) => id.length > 0 && isLikelyChatModel(id));

    if (rawIds.length === 0) return [];

    // Prioritize our tested active chat models first, then append remaining live models
    const preferredOrder = FALLBACK_GROQ_MODELS.filter((m) => rawIds.includes(m));
    const remaining = rawIds.filter((id) => !preferredOrder.includes(id));
    const ordered = [...preferredOrder, ...remaining];

    cachedLiveModels = ordered;
    cachedModelsFetchedAt = Date.now();
    return ordered;
  } catch {
    return [];
  }
}

async function requestGroqCompletion(params: {
  apiKey: string;
  model: string;
  messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>;
  temperature?: number;
  jsonMode?: boolean;
}): Promise<{ ok: true; content: string } | { ok: false; status: number; message: string; code?: string }> {
  let response: Response;
  try {
    response = await fetch(GROQ_CHAT_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${params.apiKey}`,
      },
      body: JSON.stringify({
        model: params.model,
        messages: params.messages,
        temperature: params.temperature ?? 0.4,
        ...(params.jsonMode ? { response_format: { type: 'json_object' } } : {}),
      }),
    });
  } catch {
    throw new Error('Unable to reach Groq API right now. Please check your network connection and retry.');
  }

  if (response.status === 429) {
    throw new Error(
      'Groq API rate limit reached. Please wait a few seconds and try your request again.'
    );
  }

  const data = (await response.json().catch(() => ({}))) as GroqChatResponse;

  if (!response.ok) {
    return {
      ok: false,
      status: response.status,
      message: data.error?.message || `Groq API returned an error (${response.status}).`,
      code: data.error?.code,
    };
  }

  const rawContent = data.choices?.[0]?.message?.content?.trim();
  if (!rawContent) {
    return {
      ok: false,
      status: 500,
      message: 'Groq returned an empty response.',
    };
  }

  const cleanedContent = rawContent.replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
  return { ok: true, content: cleanedContent || rawContent };
}

async function callGroqChat(params: {
  messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>;
  temperature?: number;
  jsonMode?: boolean;
}): Promise<string> {
  const apiKey = getGroqApiKey();
  if (!apiKey) {
    throw new Error(
      'VITE_GROQ_API_KEY is missing. Please add VITE_GROQ_API_KEY in your environment variables to enable AI features.'
    );
  }

  const triedModels = new Set<string>();
  const initialCandidates = Array.from(
    new Set([
      ...(cachedWorkingModel ? [cachedWorkingModel] : []),
      ...(cachedLiveModels || []),
      ...FALLBACK_GROQ_MODELS,
    ])
  );

  let lastModelError = '';

  const tryCandidateList = async (candidates: string[]): Promise<string | null> => {
    for (const model of candidates) {
      if (triedModels.has(model)) continue;
      triedModels.add(model);

      let result = await requestGroqCompletion({
        apiKey,
        model,
        messages: params.messages,
        temperature: params.temperature,
        jsonMode: params.jsonMode,
      });

      if (!result.ok && params.jsonMode && isJsonFormatUnsupportedError(result.status, result.message)) {
        result = await requestGroqCompletion({
          apiKey,
          model,
          messages: params.messages,
          temperature: params.temperature,
          jsonMode: false,
        });
      }

      if (result.ok) {
        cachedWorkingModel = model;
        return result.content;
      }

      if (result.status === 401) {
        throw new Error('Invalid VITE_GROQ_API_KEY. Please verify your Groq API key in environment settings.');
      }

      if (isModelUnavailableError(result.status, result.message, result.code)) {
        if (cachedWorkingModel === model) {
          cachedWorkingModel = null;
        }
        lastModelError = result.message;
        continue;
      }

      if (result.status === 403) {
        throw new Error('Invalid or unauthorized VITE_GROQ_API_KEY. Please verify your Groq API key permissions.');
      }

      throw new Error(result.message || 'Groq API returned an error. Please try again.');
    }
    return null;
  };

  const firstPass = await tryCandidateList(initialCandidates);
  if (firstPass !== null) {
    return firstPass;
  }

  // Fallback: fetch live models enabled on this Groq API key and try any untried chat models
  const liveModels = await fetchLiveGroqModels(apiKey, true);
  if (liveModels.length > 0) {
    const secondPass = await tryCandidateList(liveModels);
    if (secondPass !== null) {
      return secondPass;
    }
  }

  throw new Error(
    lastModelError
      ? `No accessible Groq chat model found (${lastModelError}). Please verify active models in your Groq Console.`
      : 'No accessible Groq chat model was found for your API key. Please check your Groq Console.'
  );
}

export async function askGroqDoubt(params: {
  question: string;
  targetExam: string;
  language: 'en' | 'hi' | 'bilingual';
  history: Array<{ role: 'user' | 'assistant'; content: string }>;
}): Promise<string> {
  const langDirective =
    params.language === 'hi'
      ? 'Respond primarily in clear Hindi (Devanagari script) with key English exam terms in brackets.'
      : params.language === 'en'
        ? 'Respond in crisp, structured English suitable for RPSC/RSSB exam revision.'
        : 'Respond in clear bilingual Hindi & English format tailored for Rajasthan competitive exam aspirants.';

  const systemPrompt = [
    'You are the MaruLakshya Subject Mentor, an expert faculty member for Rajasthan competitive examinations (RPSC RAS, SI, 1st/2nd Grade, APO, JLO, REET Level 1 & 2, Rajasthan Police Constable, Patwari, VDO, and RSSB CET).',
    `The student is currently preparing for: ${params.targetExam || 'Rajasthan Competitive Exams'}.`,
    langDirective,
    'Verify Rajasthan-specific facts carefully (districts, rivers, Aravalli geography, Mewar/Marwar/Amber history, Art & Culture, State Polity, Budget & Economic Survey, BNS/BNSS/BSA where relevant, and Child Development/Pedagogy for REET).',
    'Structure answers cleanly with a direct answer, 2–4 crisp bullet points for exam relevance, and a quick memory tip or PYQ note where helpful.',
  ].join(' ');

  const messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }> = [
    { role: 'system', content: systemPrompt },
    ...params.history.slice(-6).map((m) => ({
      role: m.role,
      content: String(m.content || '').slice(0, 800),
    })),
    { role: 'user', content: params.question.trim() },
  ];

  return callGroqChat({
    messages,
    temperature: 0.4,
    jsonMode: false,
  });
}

export async function generateGroqCurrentAffairs(params: {
  topicHint?: string;
  targetDate?: string;
}): Promise<CurrentAffairsArticle> {
  const displayDate =
    (params.topicHint !== undefined && params.targetDate?.trim()) ||
    params.targetDate?.trim() ||
    new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });

  const systemPrompt = [
    'You are the Senior Rajasthan Current Affairs Editor for MaruLakshya.',
    'Return strictly valid JSON only (no markdown code fences) matching this exact structure:',
    '{',
    '  "title": "English headline",',
    '  "titleHi": "Hindi Devanagari headline",',
    '  "category": "State Policy | Economy & Energy | Art & Culture | State Infrastructure | Environment & Geography",',
    '  "readTime": "4 min read",',
    '  "summary": "2-sentence English summary",',
    '  "summaryHi": "2-sentence Hindi summary",',
    '  "fullContent": ["English paragraph 1", "English paragraph 2", "English paragraph 3"],',
    '  "fullContentHi": ["Hindi paragraph 1", "Hindi paragraph 2", "Hindi paragraph 3"],',
    '  "examRelevance": "RAS Pre & Mains, CET, Patwari, VDO",',
    '  "keyFacts": ["Fact 1", "Fact 2", "Fact 3"],',
    '  "mcqs": [',
    '    {',
    '      "questionEn": "...",',
    '      "questionHi": "...",',
    '      "optionsEn": ["A", "B", "C", "D"],',
    '      "optionsHi": ["अ", "ब", "स", "द"],',
    '      "correctIndex": 0,',
    '      "explanationEn": "...",',
    '      "explanationHi": "..."',
    '    }',
    '  ]',
    '}',
    'Generate exactly 3 practice MCQs in the mcqs array with valid Hindi Devanagari unicode and clear RPSC/RSSB exam alignment.',
  ].join('\n');

  const userPrompt = [
    `Generate a high-yield Daily Rajasthan Current Affairs & Exam Brief draft for ${displayDate} tailored for RPSC (RAS, 1st/2nd Grade, SI) and RSSB (CET, Patwari, VDO, REET) aspirants.`,
    params.topicHint && params.topicHint.trim()
      ? `Focus topic requested by Admin: "${params.topicHint.trim()}".`
      : 'Select an important Rajasthan State Policy, Governance, Renewable Energy, Economy, Infrastructure, or Art & Culture topic relevant to competitive exams.',
    'Important accuracy rule: Do NOT invent fake official exam dates, vacancy counts, or unverified budget numbers. Flag any figure requiring editorial verification clearly for the Admin reviewer.',
  ].join('\n');

  const rawText = await callGroqChat({
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ],
    temperature: 0.35,
    jsonMode: true,
  });

  const stripped = rawText
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  const jsonStart = stripped.indexOf('{');
  const jsonEnd = stripped.lastIndexOf('}');
  const cleanJson =
    jsonStart !== -1 && jsonEnd > jsonStart ? stripped.slice(jsonStart, jsonEnd + 1) : stripped;

  let parsed: {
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

  try {
    parsed = JSON.parse(cleanJson);
  } catch {
    throw new Error('Groq returned malformed JSON for the Current Affairs draft. Please try generating again.');
  }

  const category = (parsed.category || 'State Policy').trim();
  const catLower = category.toLowerCase();
  const imageUrl =
    catLower.includes('energy') || catLower.includes('econ')
      ? '/src/assets/images/ca_solar_bhadla_1797591835439.jpg'
      : catLower.includes('culture') || catLower.includes('heritage') || catLower.includes('art')
        ? '/src/assets/images/ca_desert_festival_1797591835671.jpg'
        : '/src/assets/images/ca_jaipur_metro_1797591835090.jpg';

  const nowId = `ca-ai-${Date.now()}`;
  const normalizeOptions = (
    arr: string[] | undefined,
    fallbackPrefix: string
  ): [string, string, string, string] => {
    const clean = Array.isArray(arr) ? arr.map((s) => String(s || '').trim()).filter(Boolean) : [];
    while (clean.length < 4) {
      clean.push(`${fallbackPrefix} ${clean.length + 1}`);
    }
    return [clean[0], clean[1], clean[2], clean[3]];
  };

  const normalizedMcqs = (Array.isArray(parsed.mcqs) ? parsed.mcqs : [])
    .slice(0, 3)
    .map((m, idx) => {
      const rawIdx = typeof m.correctIndex === 'number' ? Math.round(m.correctIndex) : 0;
      const clampedIdx = (rawIdx >= 0 && rawIdx <= 3 ? rawIdx : 0) as 0 | 1 | 2 | 3;
      return {
        id: `${nowId}-mcq-${idx + 1}`,
        questionEn:
          String(m.questionEn || '').trim() ||
          `Rajasthan Current Affairs Practice Question ${idx + 1}`,
        questionHi: String(m.questionHi || m.questionEn || '').trim(),
        optionsEn: normalizeOptions(m.optionsEn, 'Option'),
        optionsHi: normalizeOptions(m.optionsHi || m.optionsEn, 'विकल्प'),
        correctIndex: clampedIdx,
        explanationEn:
          String(m.explanationEn || '').trim() ||
          'Review the full article brief above for context.',
        explanationHi: String(m.explanationHi || m.explanationEn || '').trim(),
      };
    });

  return {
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
    status: 'draft',
    aiGenerated: true,
    isSample: false,
  };
}
