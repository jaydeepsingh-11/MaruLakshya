import React, { useMemo, useState } from 'react';
import { Check, Edit3, ExternalLink, Plus, Send, Trash2, X } from 'lucide-react';
import {
  BannerItem,
  CampaignItem,
  ContentRegisterItem,
  CouponItem,
  CreatorCommission,
  EmailOfferItem,
  ExamCode,
  ExamItem,
  MockTestItem,
  MockTestSection,
  OrderRecord,
  PaperLanguageMode,
  PricingPlan,
  QualityAuditItem,
  QuestionItem,
  ReferralRecord,
  SupportTicket,
  UserProfile,
} from '../../types';
import { COVER_RAS_GUIDE_PATH, HERO_IMAGE_PATH, QUALITY_AUDIT_CRITERIA } from '../../data/mockData';
import { SafeImage } from '../ui/JharokhaMotif';

export const AdminQualityAuditModule: React.FC<{
  audits: QualityAuditItem[];
  onToggleCheck: (auditId: string, checkIndex: number) => void;
}> = ({ audits, onToggleCheck }) => {
  const [selectedAuditId, setSelectedAuditId] = useState(audits[0]?.id || '');
  const activeAudit = audits.find((a) => a.id === selectedAuditId) || audits[0];
  const passedCount = activeAudit ? activeAudit.checks.filter(Boolean).length : 0;

  return (
    <div className="space-y-5">
      <div className="bg-white border border-[#FED7AA] rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-[#29150B]">15-Point Quality Audit</h2>
          <p className="text-xs text-[#7C2D12]/80">
            Pre-publish verification across bilingual accuracy, RPSC/RSSB pattern, and Rajasthan district updates
          </p>
        </div>
        {audits.length > 0 && (
          <select
            value={selectedAuditId}
            onChange={(e) => setSelectedAuditId(e.target.value)}
            className="px-3.5 py-2 text-xs font-semibold bg-[#FFFBEB] border border-[#FED7AA] rounded-xl text-[#7C2D12]"
          >
            {audits.map((a) => (
              <option key={a.id} value={a.id}>
                {a.examCode} — {a.testTitle}
              </option>
            ))}
          </select>
        )}
      </div>

      {!activeAudit && (
        <div className="bg-white border border-dashed border-[#FED7AA] rounded-2xl p-8 text-center">
          <p className="text-sm font-bold text-[#29150B]">No quality audit records yet</p>
          <p className="text-xs text-[#7C2D12]/75 mt-1">
            Audit checklists will appear here once mock test reviews are created.
          </p>
        </div>
      )}

      {activeAudit && (
        <div className="bg-white border border-[#FED7AA] rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#FDE68A]">
            <div>
              <h3 className="text-base font-bold text-[#29150B]">{activeAudit.testTitle}</h3>
              <p className="text-xs text-[#7C2D12]/80">
                Reviewer: {activeAudit.reviewer} · Status: {activeAudit.updatedAt}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xl font-bold font-mono-num text-[#C2410C]">
                {passedCount} / 15 Passed
              </p>
              <p className="text-xs text-[#7C2D12]/75">
                {passedCount === 15 ? 'Cleared for Production' : 'Action Required'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {QUALITY_AUDIT_CRITERIA.map((criterion, idx) => {
              const checked = activeAudit.checks[idx];
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onToggleCheck(activeAudit.id, idx)}
                  className={`flex items-start gap-3 p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                    checked
                      ? 'bg-[#FFFBEB] border-[#FDE68A] text-[#29150B]'
                      : 'bg-[#FEF2F2] border-[#FECACA] text-[#7F1D1D]'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 ${
                      checked ? 'bg-[#15803D] text-white' : 'bg-white border border-[#FCA5A5] text-[#B91C1C]'
                    }`}
                  >
                    {checked ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                  </span>
                  <div className="text-xs">
                    <span className="font-mono-num font-bold mr-1.5">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <span className="font-medium">{criterion}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export const AdminQuestionBankModule: React.FC<{
  exams: ExamItem[];
  questions: QuestionItem[];
  onAddQuestion: (q: QuestionItem) => void;
  onUpdateQuestion: (q: QuestionItem) => void;
  onDeleteQuestion: (id: string) => void;
}> = ({ exams, questions, onAddQuestion, onUpdateQuestion, onDeleteQuestion }) => {
  const [search, setSearch] = useState('');
  const [examFilter, setExamFilter] = useState<'ALL' | ExamCode>('ALL');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [examCode, setExamCode] = useState<ExamCode>(exams[0]?.code || 'RAS');
  const [subject, setSubject] = useState('Rajasthan History');
  const [sectionId, setSectionId] = useState('');
  const [languageMode, setLanguageMode] = useState<PaperLanguageMode>('bilingual');
  const [difficulty, setDifficulty] = useState<'Easy' | 'Moderate' | 'Hard'>('Moderate');
  const [questionEn, setQuestionEn] = useState('');
  const [questionHi, setQuestionHi] = useState('');
  const [optAEn, setOptAEn] = useState('');
  const [optBEn, setOptBEn] = useState('');
  const [optCEn, setOptCEn] = useState('');
  const [optDEn, setOptDEn] = useState('');
  const [optAHi, setOptAHi] = useState('');
  const [optBHi, setOptBHi] = useState('');
  const [optCHi, setOptCHi] = useState('');
  const [optDHi, setOptDHi] = useState('');
  const [correctIndex, setCorrectIndex] = useState<0 | 1 | 2 | 3>(0);
  const [explanationEn, setExplanationEn] = useState('');
  const [explanationHi, setExplanationHi] = useState('');
  const [yearTag, setYearTag] = useState('');

  const resetForm = () => {
    setEditingId(null);
    setExamCode(exams[0]?.code || 'RAS');
    setSubject('Rajasthan History');
    setSectionId('');
    setLanguageMode('bilingual');
    setDifficulty('Moderate');
    setQuestionEn('');
    setQuestionHi('');
    setOptAEn('');
    setOptBEn('');
    setOptCEn('');
    setOptDEn('');
    setOptAHi('');
    setOptBHi('');
    setOptCHi('');
    setOptDHi('');
    setCorrectIndex(0);
    setExplanationEn('');
    setExplanationHi('');
    setYearTag('');
  };

  const startEdit = (q: QuestionItem) => {
    setEditingId(q.id);
    setExamCode(q.examCode);
    setSubject(q.subject);
    setSectionId(q.sectionId || '');
    setLanguageMode(q.languageMode || 'bilingual');
    setDifficulty(q.difficulty);
    setQuestionEn(q.questionEn);
    setQuestionHi(q.questionHi);
    setOptAEn(q.optionsEn[0]);
    setOptBEn(q.optionsEn[1]);
    setOptCEn(q.optionsEn[2]);
    setOptDEn(q.optionsEn[3]);
    setOptAHi(q.optionsHi[0]);
    setOptBHi(q.optionsHi[1]);
    setOptCHi(q.optionsHi[2]);
    setOptDHi(q.optionsHi[3]);
    setCorrectIndex(q.correctIndex);
    setExplanationEn(q.explanationEn);
    setExplanationHi(q.explanationHi);
    setYearTag(q.yearTag || '');
    setShowForm(true);
  };

  const filtered = questions.filter((q) => {
    if (examFilter !== 'ALL' && q.examCode !== examFilter) return false;
    if (
      search.trim() &&
      !q.questionEn.toLowerCase().includes(search.toLowerCase()) &&
      !q.questionHi.toLowerCase().includes(search.toLowerCase()) &&
      !q.subject.toLowerCase().includes(search.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const stemEn = questionEn.trim() || questionHi.trim();
    const stemHi = questionHi.trim() || questionEn.trim();
    if (!stemEn && !stemHi) return;
    const payload: QuestionItem = {
      id: editingId || `q-${Date.now()}`,
      examCode,
      subject: subject.trim() || 'General',
      sectionId: sectionId.trim() || undefined,
      languageMode,
      difficulty,
      questionEn: stemEn,
      questionHi: stemHi,
      optionsEn: [
        optAEn || optAHi || 'Option A',
        optBEn || optBHi || 'Option B',
        optCEn || optCHi || 'Option C',
        optDEn || optDHi || 'Option D',
      ],
      optionsHi: [
        optAHi || optAEn || 'विकल्प A',
        optBHi || optBEn || 'विकल्प B',
        optCHi || optCEn || 'विकल्प C',
        optDHi || optDEn || 'विकल्प D',
      ],
      correctIndex,
      explanationEn: explanationEn.trim() || 'Verified by Admin.',
      explanationHi: explanationHi.trim() || explanationEn.trim() || 'एडमिन द्वारा सत्यापित।',
      yearTag: yearTag.trim() || 'Admin Entry',
    };
    if (editingId) {
      onUpdateQuestion(payload);
    } else {
      onAddQuestion(payload);
    }
    resetForm();
    setShowForm(false);
  };

  return (
    <div className="space-y-5">
      <div className="bg-white border border-[#FED7AA] rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-[#29150B]">Question Bank ({questions.length})</h2>
          <p className="text-xs text-[#7C2D12]/80">
            Manage bilingual, Hindi-only, or English-only RPSC &amp; RSSB questions
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search questions..."
            className="px-3 py-2 text-xs bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
          />
          <select
            value={examFilter}
            onChange={(e) => setExamFilter(e.target.value as 'ALL' | ExamCode)}
            className="px-3 py-2 text-xs font-semibold bg-[#FFFBEB] border border-[#FED7AA] rounded-xl text-[#7C2D12]"
          >
            <option value="ALL">All Exams</option>
            {exams.map((ex) => (
              <option key={ex.id} value={ex.code}>{ex.code} — {ex.title}</option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => {
              if (showForm && editingId) {
                resetForm();
              } else {
                setShowForm((v) => !v);
              }
            }}
            className="px-3.5 py-2 text-xs font-semibold bg-[#C2410C] text-white rounded-xl hover:bg-[#9A3412] flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{showForm ? 'Close Form' : 'Add Question'}</span>
          </button>
        </div>
      </div>

      {showForm && (
        <form onSubmit={handleSave} className="bg-white border border-[#FED7AA] rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#29150B]">
              {editingId ? 'Edit Question' : 'Add New Question'}
            </h3>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  resetForm();
                  setShowForm(false);
                }}
                className="text-xs font-semibold text-[#7C2D12] underline cursor-pointer"
              >
                Cancel Edit
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <select
              value={examCode}
              onChange={(e) => setExamCode(e.target.value as ExamCode)}
              className="px-3 py-2 text-xs border border-[#FED7AA] rounded-lg bg-[#FFFBEB]"
            >
              {exams.map((ex) => (
                <option key={ex.id} value={ex.code}>{ex.code} — {ex.title}</option>
              ))}
            </select>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Subject"
              className="px-3 py-2 text-xs border border-[#FED7AA] rounded-lg"
            />
            <select
              value={languageMode}
              onChange={(e) => setLanguageMode(e.target.value as PaperLanguageMode)}
              className="px-3 py-2 text-xs border border-[#FED7AA] rounded-lg bg-[#FFFBEB]"
            >
              <option value="bilingual">Bilingual (HI + EN)</option>
              <option value="hindi_only">Hindi Only</option>
              <option value="english_only">English Only</option>
            </select>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as 'Easy' | 'Moderate' | 'Hard')}
              className="px-3 py-2 text-xs border border-[#FED7AA] rounded-lg bg-[#FFFBEB]"
            >
              <option value="Easy">Easy</option>
              <option value="Moderate">Moderate</option>
              <option value="Hard">Hard</option>
            </select>
            <input
              type="text"
              value={yearTag}
              onChange={(e) => setYearTag(e.target.value)}
              placeholder="PYQ Year / Tag"
              className="px-3 py-2 text-xs border border-[#FED7AA] rounded-lg"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              value={sectionId}
              onChange={(e) => setSectionId(e.target.value)}
              placeholder="Optional Section ID (e.g., sec-gk, sec-hindi)"
              className="px-3 py-2 text-xs border border-[#FED7AA] rounded-lg"
            />
            <select
              value={correctIndex}
              onChange={(e) => setCorrectIndex(Number(e.target.value) as 0 | 1 | 2 | 3)}
              className="px-3 py-2 text-xs font-bold border border-[#86EFAC] bg-[#F0FDF4] text-[#14532D] rounded-lg"
            >
              <option value={0}>Correct Answer: Option A</option>
              <option value={1}>Correct Answer: Option B</option>
              <option value={2}>Correct Answer: Option C</option>
              <option value={3}>Correct Answer: Option D</option>
            </select>
          </div>
          <textarea
            rows={2}
            value={questionEn}
            onChange={(e) => setQuestionEn(e.target.value)}
            placeholder="Question Stem (English)"
            className="w-full px-3 py-2 text-xs border border-[#FED7AA] rounded-lg"
          />
          <textarea
            rows={2}
            value={questionHi}
            onChange={(e) => setQuestionHi(e.target.value)}
            placeholder="प्रश्न (हिंदी देवनागरी)"
            className="w-full px-3 py-2 text-xs border border-[#FED7AA] rounded-lg"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            <input type="text" value={optAEn} onChange={(e) => setOptAEn(e.target.value)} placeholder="Option A (EN)" className="px-3 py-2 text-xs border border-[#FED7AA] rounded-lg" />
            <input type="text" value={optBEn} onChange={(e) => setOptBEn(e.target.value)} placeholder="Option B (EN)" className="px-3 py-2 text-xs border border-[#FED7AA] rounded-lg" />
            <input type="text" value={optCEn} onChange={(e) => setOptCEn(e.target.value)} placeholder="Option C (EN)" className="px-3 py-2 text-xs border border-[#FED7AA] rounded-lg" />
            <input type="text" value={optDEn} onChange={(e) => setOptDEn(e.target.value)} placeholder="Option D (EN)" className="px-3 py-2 text-xs border border-[#FED7AA] rounded-lg" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            <input type="text" value={optAHi} onChange={(e) => setOptAHi(e.target.value)} placeholder="विकल्प A (HI)" className="px-3 py-2 text-xs border border-[#FED7AA] rounded-lg bg-[#FFFBEB]" />
            <input type="text" value={optBHi} onChange={(e) => setOptBHi(e.target.value)} placeholder="विकल्प B (HI)" className="px-3 py-2 text-xs border border-[#FED7AA] rounded-lg bg-[#FFFBEB]" />
            <input type="text" value={optCHi} onChange={(e) => setOptCHi(e.target.value)} placeholder="विकल्प C (HI)" className="px-3 py-2 text-xs border border-[#FED7AA] rounded-lg bg-[#FFFBEB]" />
            <input type="text" value={optDHi} onChange={(e) => setOptDHi(e.target.value)} placeholder="विकल्प D (HI)" className="px-3 py-2 text-xs border border-[#FED7AA] rounded-lg bg-[#FFFBEB]" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <input type="text" value={explanationEn} onChange={(e) => setExplanationEn(e.target.value)} placeholder="Detailed Explanation (English)" className="px-3 py-2 text-xs border border-[#FED7AA] rounded-lg" />
            <input type="text" value={explanationHi} onChange={(e) => setExplanationHi(e.target.value)} placeholder="विस्तृत व्याख्या (हिंदी)" className="px-3 py-2 text-xs border border-[#FED7AA] rounded-lg" />
          </div>
          <button type="submit" className="px-4 py-2 text-xs font-semibold bg-[#7C2D12] text-white rounded-lg cursor-pointer">
            {editingId ? 'Update Question' : 'Save to Bank'}
          </button>
        </form>
      )}

      <div className="space-y-3">
        {filtered.map((q) => (
          <div key={q.id} className="bg-white border border-[#FED7AA] rounded-xl p-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#7C2D12]/80">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-[#C2410C]">{q.examCode} · {q.subject}</span>
                <span className="px-1.5 py-0.5 rounded bg-[#FFFBEB] border border-[#FED7AA] text-[10px] font-semibold">
                  {q.languageMode === 'hindi_only'
                    ? 'Hindi Only'
                    : q.languageMode === 'english_only'
                      ? 'English Only'
                      : 'Bilingual'}
                </span>
                <span className="px-1.5 py-0.5 rounded bg-[#DCFCE7] text-[#15803D] text-[10px] font-bold">
                  Ans: {String.fromCharCode(65 + q.correctIndex)}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span>{q.difficulty} · {q.yearTag || 'Curated'}</span>
                <button
                  type="button"
                  onClick={() => startEdit(q)}
                  className="p-1.5 rounded-lg border border-[#FED7AA] bg-[#FFFBEB] text-[#7C2D12] hover:bg-[#FEF3C7] cursor-pointer"
                  aria-label="Edit question"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteQuestion(q.id)}
                  className="p-1.5 rounded-lg border border-[#FECACA] bg-[#FEF2F2] text-[#B91C1C] hover:bg-[#FEE2E2] cursor-pointer"
                  aria-label="Delete question"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
            <p className="text-sm font-semibold text-[#29150B]">{q.questionEn}</p>
            <p className="text-xs text-[#7C2D12]">{q.questionHi}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const NEGATIVE_MARK_PRESETS = [
  { label: 'No Negative (0)', value: 0 },
  { label: '-1/3 (0.333)', value: Number((1 / 3).toFixed(4)) },
  { label: '-0.5 (1/2)', value: 0.5 },
  { label: '-2/3 (0.667)', value: Number((2 / 3).toFixed(4)) },
  { label: '-1.0 (Full)', value: 1 },
];

export const AdminMockTestsModule: React.FC<{
  exams: ExamItem[];
  tests: MockTestItem[];
  questions: QuestionItem[];
  onTogglePublish: (id: string) => void;
  onAddTest: (test: MockTestItem) => void;
  onUpdateTest: (test: MockTestItem) => void;
  onDeleteTest: (id: string) => void;
}> = ({ exams, tests, questions, onTogglePublish, onAddTest, onUpdateTest, onDeleteTest }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [titleHi, setTitleHi] = useState('');
  const [examCode, setExamCode] = useState<ExamCode>(exams[0]?.code || 'RAS');
  const [type, setType] = useState<'mock' | 'pyq' | 'sectional'>('mock');
  const [yearInput, setYearInput] = useState('');
  const [durationMinutes, setDurationMinutes] = useState(180);
  const [questionsCount, setQuestionsCount] = useState(150);
  const [marksPerCorrect, setMarksPerCorrect] = useState(2);
  const [negativeMarking, setNegativeMarking] = useState(0);
  const [hasFifthOptionE, setHasFifthOptionE] = useState(true);
  const [blankPenaltyEnabled, setBlankPenaltyEnabled] = useState(true);
  const [languageMode, setLanguageMode] = useState<PaperLanguageMode>('bilingual');
  const [difficulty, setDifficulty] = useState<'Easy' | 'Moderate' | 'Hard'>('Moderate');
  const [isFree, setIsFree] = useState(true);
  const [status, setStatus] = useState<'Published' | 'Draft'>('Published');
  const [description, setDescription] = useState('');
  const [sections, setSections] = useState<MockTestSection[]>([
    { id: 'sec-1', title: 'Part A — Rajasthan GK & History', titleHi: 'भाग अ — राजस्थान सामान्य ज्ञान', questionCount: 100, languageMode: 'bilingual' },
    { id: 'sec-2', title: 'Part B — General Science & Reasoning', titleHi: 'भाग ब — सामान्य विज्ञान व तर्कशक्ति', questionCount: 50, languageMode: 'bilingual' },
  ]);
  const [selectedQuestionIds, setSelectedQuestionIds] = useState<string[]>(() =>
    questions.slice(0, 6).map((q) => q.id)
  );
  const [showEditor, setShowEditor] = useState(false);

  const computedTotalMarks = useMemo(
    () => Number((Math.max(1, questionsCount) * Math.max(0.25, marksPerCorrect)).toFixed(2)),
    [questionsCount, marksPerCorrect]
  );

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setTitleHi('');
    setExamCode(exams[0]?.code || 'RAS');
    setType('mock');
    setYearInput('');
    setDurationMinutes(180);
    setQuestionsCount(150);
    setMarksPerCorrect(2);
    setNegativeMarking(0);
    setHasFifthOptionE(true);
    setBlankPenaltyEnabled(true);
    setLanguageMode('bilingual');
    setDifficulty('Moderate');
    setIsFree(true);
    setStatus('Published');
    setDescription('');
    setSections([
      { id: 'sec-1', title: 'Part A — Rajasthan GK & History', titleHi: 'भाग अ — राजस्थान सामान्य ज्ञान', questionCount: 100, languageMode: 'bilingual' },
      { id: 'sec-2', title: 'Part B — General Science & Reasoning', titleHi: 'भाग ब — सामान्य विज्ञान व तर्कशक्ति', questionCount: 50, languageMode: 'bilingual' },
    ]);
    setSelectedQuestionIds(questions.slice(0, 6).map((q) => q.id));
  };

  const handleEdit = (t: MockTestItem) => {
    setEditingId(t.id);
    setTitle(t.title);
    setTitleHi(t.titleHi || t.title);
    setExamCode(t.examCode);
    setType(t.type === 'pyq' || t.type === 'sectional' ? t.type : 'mock');
    setYearInput(t.year ? String(t.year) : '');
    setDurationMinutes(t.durationMinutes);
    setQuestionsCount(t.questionsCount);
    setMarksPerCorrect(
      typeof t.marksPerCorrect === 'number'
        ? t.marksPerCorrect
        : Number((t.totalMarks / Math.max(1, t.questionIds.length || t.questionsCount)).toFixed(2))
    );
    setNegativeMarking(typeof t.negativeMarking === 'number' ? t.negativeMarking : 0);
    setHasFifthOptionE(t.hasFifthOptionE !== false);
    setBlankPenaltyEnabled(t.blankPenaltyEnabled !== false);
    setLanguageMode(t.languageMode || 'bilingual');
    setDifficulty(t.difficulty);
    setIsFree(t.isFree);
    setStatus(t.status);
    setDescription(t.description || '');
    setSections(
      t.sections && t.sections.length > 0
        ? t.sections
        : [{ id: 'sec-1', title: 'General Paper', titleHi: 'सामान्य प्रश्न पत्र', questionCount: t.questionsCount, languageMode: t.languageMode || 'bilingual' }]
    );
    setSelectedQuestionIds(t.questionIds);
    setShowEditor(true);
  };

  const handleToggleQuestionId = (qId: string) => {
    setSelectedQuestionIds((prev) =>
      prev.includes(qId) ? prev.filter((id) => id !== qId) : [...prev, qId]
    );
  };

  const handleAddSection = () => {
    setSections((prev) => [
      ...prev,
      {
        id: `sec-${Date.now()}`,
        title: `Part ${String.fromCharCode(65 + prev.length)}`,
        titleHi: `भाग ${prev.length + 1}`,
        questionCount: 25,
        languageMode,
      },
    ]);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const matchedExam = exams.find((ex) => ex.code === examCode);
    const resolvedQIds =
      selectedQuestionIds.length > 0
        ? selectedQuestionIds
        : questions.filter((q) => q.examCode === examCode).map((q) => q.id).slice(0, 10);
    const finalQIds =
      resolvedQIds.length > 0 ? resolvedQIds : questions.slice(0, 6).map((q) => q.id);

    const payload: MockTestItem = {
      id: editingId || `test-${Date.now()}`,
      examId: matchedExam?.id,
      title: title.trim(),
      titleHi: titleHi.trim() || title.trim(),
      examCode,
      type,
      year: type === 'pyq' && yearInput ? Number(yearInput) : undefined,
      questionsCount: Math.max(finalQIds.length, Number(questionsCount) || finalQIds.length),
      durationMinutes: Math.max(5, Number(durationMinutes) || 60),
      totalMarks: computedTotalMarks,
      marksPerCorrect: Number(marksPerCorrect) || 1,
      negativeMarking: Math.max(0, Number(negativeMarking) || 0),
      hasFifthOptionE,
      blankPenaltyEnabled: hasFifthOptionE ? blankPenaltyEnabled : false,
      languageMode,
      sections: sections.filter((s) => s.title.trim().length > 0),
      isFree,
      attemptsCount: editingId ? tests.find((t) => t.id === editingId)?.attemptsCount || 0 : 0,
      difficulty,
      status,
      questionIds: finalQIds,
      description: description.trim() || undefined,
    };

    if (editingId) {
      onUpdateTest(payload);
    } else {
      onAddTest(payload);
    }
    resetForm();
    setShowEditor(false);
  };

  return (
    <div className="space-y-5">
      <div className="bg-white border border-[#FED7AA] rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-[#29150B]">
            Real Exam-Pattern Mock Tests ({tests.length})
          </h2>
          <p className="text-xs text-[#7C2D12]/80">
            Configure exact blueprints: questions count, duration, sections, marking scheme, 5th Option (E), and language mode.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            if (showEditor && editingId) {
              resetForm();
            } else {
              setShowEditor((v) => !v);
            }
          }}
          className="px-4 py-2 text-xs font-semibold bg-[#C2410C] text-white rounded-xl hover:bg-[#9A3412] flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>{showEditor ? 'Close Blueprint Editor' : 'Create Mock Test'}</span>
        </button>
      </div>

      {showEditor && (
        <form onSubmit={handleSave} className="bg-white border-2 border-[#FED7AA] rounded-2xl p-5 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#FDE68A]">
            <h3 className="text-sm font-bold text-[#29150B]">
              {editingId ? 'Edit Mock Test Blueprint' : 'New Mock Test Blueprint'}
            </h3>
            <span className="text-xs font-bold text-[#C2410C]">
              Total Marks: {computedTotalMarks} ({questionsCount} Q × +{marksPerCorrect})
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <div className="sm:col-span-2 lg:col-span-1">
              <label className="text-[11px] font-semibold text-[#7C2D12] block mb-1">Test Title (EN)</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., RSSB CET Graduate Full Mock #01"
                className="w-full px-3 py-2 text-xs bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-[#7C2D12] block mb-1">शीर्षक (HI)</label>
              <input
                type="text"
                value={titleHi}
                onChange={(e) => setTitleHi(e.target.value)}
                placeholder="हिंदी शीर्षक"
                className="w-full px-3 py-2 text-xs bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-[#7C2D12] block mb-1">Target Exam</label>
              <select
                value={examCode}
                onChange={(e) => setExamCode(e.target.value as ExamCode)}
                className="w-full px-3 py-2 text-xs font-semibold bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
              >
                {exams.map((ex) => (
                  <option key={ex.id} value={ex.code}>{ex.code} — {ex.title}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <div>
              <label className="text-[11px] font-semibold text-[#7C2D12] block mb-1">Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as 'mock' | 'pyq' | 'sectional')}
                className="w-full px-2.5 py-2 text-xs bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
              >
                <option value="mock">Full Mock</option>
                <option value="pyq">Official PYQ</option>
                <option value="sectional">Sectional</option>
              </select>
            </div>
            <div>
              <label className="text-[11px] font-semibold text-[#7C2D12] block mb-1">Total Qs</label>
              <input
                type="number"
                min={1}
                max={300}
                value={questionsCount}
                onChange={(e) => setQuestionsCount(Math.max(1, Number(e.target.value)))}
                className="w-full px-2.5 py-2 text-xs bg-white border border-[#FED7AA] rounded-xl font-mono-num"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-[#7C2D12] block mb-1">Duration (min)</label>
              <input
                type="number"
                min={5}
                max={360}
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(Math.max(5, Number(e.target.value)))}
                className="w-full px-2.5 py-2 text-xs bg-white border border-[#FED7AA] rounded-xl font-mono-num"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-[#7C2D12] block mb-1">+Marks / Right</label>
              <input
                type="number"
                step="0.25"
                min={0.25}
                value={marksPerCorrect}
                onChange={(e) => setMarksPerCorrect(Math.max(0.25, Number(e.target.value)))}
                className="w-full px-2.5 py-2 text-xs bg-white border border-[#FED7AA] rounded-xl font-mono-num"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-[#7C2D12] block mb-1">Negative Mark</label>
              <select
                value={
                  NEGATIVE_MARK_PRESETS.some((p) => Math.abs(p.value - negativeMarking) < 0.005)
                    ? NEGATIVE_MARK_PRESETS.find((p) => Math.abs(p.value - negativeMarking) < 0.005)?.value
                    : negativeMarking
                }
                onChange={(e) => setNegativeMarking(Number(e.target.value))}
                className="w-full px-2.5 py-2 text-xs bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
              >
                {NEGATIVE_MARK_PRESETS.map((p) => (
                  <option key={p.label} value={p.value}>{p.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-[11px] font-semibold text-[#7C2D12] block mb-1">Language Mode</label>
              <select
                value={languageMode}
                onChange={(e) => setLanguageMode(e.target.value as PaperLanguageMode)}
                className="w-full px-2.5 py-2 text-xs bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
              >
                <option value="bilingual">Bilingual</option>
                <option value="hindi_only">Hindi Only</option>
                <option value="english_only">English Only</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-3.5">
            <label className="inline-flex items-center gap-2 font-semibold text-[#29150B] cursor-pointer">
              <input
                type="checkbox"
                checked={hasFifthOptionE}
                onChange={(e) => setHasFifthOptionE(e.target.checked)}
                className="accent-[#C2410C]"
              />
              <span>Rajasthan 5th Option (E — Unattempted)</span>
            </label>
            {hasFifthOptionE && (
              <label className="inline-flex items-center gap-2 font-semibold text-[#7C2D12] cursor-pointer">
                <input
                  type="checkbox"
                  checked={blankPenaltyEnabled}
                  onChange={(e) => setBlankPenaltyEnabled(e.target.checked)}
                  className="accent-[#C2410C]"
                />
                <span>Penalize completely blank rows (not A–E)</span>
              </label>
            )}
            <label className="inline-flex items-center gap-2 font-semibold text-[#29150B] cursor-pointer">
              <input
                type="checkbox"
                checked={isFree}
                onChange={(e) => setIsFree(e.target.checked)}
                className="accent-[#15803D]"
              />
              <span>Free Access</span>
            </label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as 'Easy' | 'Moderate' | 'Hard')}
              className="px-2.5 py-1 text-xs bg-white border border-[#FED7AA] rounded-lg"
            >
              <option value="Easy">Easy</option>
              <option value="Moderate">Moderate</option>
              <option value="Hard">Hard</option>
            </select>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as 'Published' | 'Draft')}
              className="px-2.5 py-1 text-xs bg-white border border-[#FED7AA] rounded-lg"
            >
              <option value="Published">Published</option>
              <option value="Draft">Draft</option>
            </select>
            {type === 'pyq' && (
              <input
                type="number"
                value={yearInput}
                onChange={(e) => setYearInput(e.target.value)}
                placeholder="Year"
                className="w-20 px-2.5 py-1 text-xs bg-white border border-[#FED7AA] rounded-lg"
              />
            )}
          </div>

          {/* Sections Builder */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-[#29150B]">
                Paper Sections Blueprint ({sections.length})
              </label>
              <button
                type="button"
                onClick={handleAddSection}
                className="px-2.5 py-1 text-[11px] font-semibold bg-[#FFFBEB] border border-[#FED7AA] rounded-lg text-[#7C2D12] cursor-pointer"
              >
                + Add Section
              </button>
            </div>
            <div className="space-y-2">
              {sections.map((sec, idx) => (
                <div
                  key={sec.id}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center bg-[#FAF3E8]/60 border border-[#FED7AA] rounded-xl p-2.5"
                >
                  <input
                    type="text"
                    value={sec.title}
                    onChange={(e) =>
                      setSections((prev) =>
                        prev.map((s, i) => (i === idx ? { ...s, title: e.target.value } : s))
                      )
                    }
                    placeholder="Section title (EN)"
                    className="sm:col-span-4 px-2.5 py-1.5 text-xs bg-white border border-[#FED7AA] rounded-lg"
                  />
                  <input
                    type="text"
                    value={sec.titleHi || ''}
                    onChange={(e) =>
                      setSections((prev) =>
                        prev.map((s, i) => (i === idx ? { ...s, titleHi: e.target.value } : s))
                      )
                    }
                    placeholder="खंड (हिंदी)"
                    className="sm:col-span-3 px-2.5 py-1.5 text-xs bg-white border border-[#FED7AA] rounded-lg"
                  />
                  <input
                    type="number"
                    min={1}
                    value={sec.questionCount}
                    onChange={(e) =>
                      setSections((prev) =>
                        prev.map((s, i) =>
                          i === idx ? { ...s, questionCount: Math.max(1, Number(e.target.value)) } : s
                        )
                      )
                    }
                    className="sm:col-span-2 px-2.5 py-1.5 text-xs bg-white border border-[#FED7AA] rounded-lg font-mono-num"
                    placeholder="Qs"
                  />
                  <select
                    value={sec.languageMode || languageMode}
                    onChange={(e) =>
                      setSections((prev) =>
                        prev.map((s, i) =>
                          i === idx ? { ...s, languageMode: e.target.value as PaperLanguageMode } : s
                        )
                      )
                    }
                    className="sm:col-span-2 px-2 py-1.5 text-xs bg-white border border-[#FED7AA] rounded-lg"
                  >
                    <option value="bilingual">Bilingual</option>
                    <option value="hindi_only">Hindi Only</option>
                    <option value="english_only">English Only</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => setSections((prev) => prev.filter((_, i) => i !== idx))}
                    className="sm:col-span-1 p-1.5 rounded-lg text-[#B91C1C] hover:bg-[#FEE2E2] flex items-center justify-center cursor-pointer"
                    aria-label="Remove section"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Question Picker */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-xs font-bold text-[#29150B]">
                Linked Questions ({selectedQuestionIds.length} selected from {questions.length} in bank)
              </label>
              <div className="flex items-center gap-2 text-[11px]">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedQuestionIds(
                      questions.filter((q) => q.examCode === examCode).map((q) => q.id)
                    )
                  }
                  className="text-[#C2410C] font-semibold underline cursor-pointer"
                >
                  Select all {examCode}
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedQuestionIds(questions.map((q) => q.id))}
                  className="text-[#7C2D12] font-semibold underline cursor-pointer"
                >
                  Select all bank
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedQuestionIds([])}
                  className="text-[#7C2D12]/70 underline cursor-pointer"
                >
                  Clear
                </button>
              </div>
            </div>
            <div className="max-h-48 overflow-y-auto border border-[#FED7AA] rounded-xl bg-[#FFFBEB] divide-y divide-[#FDE68A]">
              {questions.map((q) => {
                const checked = selectedQuestionIds.includes(q.id);
                return (
                  <label
                    key={q.id}
                    className="flex items-start gap-2.5 px-3 py-2 text-xs hover:bg-[#FEF3C7]/60 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => handleToggleQuestionId(q.id)}
                      className="mt-0.5 accent-[#C2410C]"
                    />
                    <span className="flex-1 min-w-0">
                      <span className="font-bold text-[#C2410C] mr-1.5">[{q.examCode}]</span>
                      <span className="text-[#29150B]">{q.questionEn}</span>
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Optional description or instructions note..."
            className="w-full px-3 py-2 text-xs bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
          />

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="submit"
              className="px-5 py-2.5 text-xs font-bold bg-[#C2410C] hover:bg-[#9A3412] text-white rounded-xl cursor-pointer"
            >
              {editingId ? 'Save Changes to Mock Test' : 'Save & Publish Mock Test'}
            </button>
            <button
              type="button"
              onClick={() => {
                resetForm();
                setShowEditor(false);
              }}
              className="px-4 py-2.5 text-xs font-semibold border border-[#FED7AA] bg-[#FFFBEB] text-[#7C2D12] rounded-xl cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="bg-white border border-[#FED7AA] rounded-2xl overflow-x-auto">
        <table className="w-full min-w-[720px] text-left border-collapse text-xs">
          <thead>
            <tr className="bg-[#FFFBEB] border-b border-[#FED7AA] text-[#7C2D12]">
              <th className="py-3 px-4">Test Title</th>
              <th className="py-3 px-3">Exam</th>
              <th className="py-3 px-3">Pattern</th>
              <th className="py-3 px-3">Marking</th>
              <th className="py-3 px-3">Mode</th>
              <th className="py-3 px-3">Status</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#FDE68A]">
            {tests.map((t) => {
              const plus =
                typeof t.marksPerCorrect === 'number'
                  ? t.marksPerCorrect
                  : Number((t.totalMarks / Math.max(1, t.questionsCount)).toFixed(2));
              const neg = typeof t.negativeMarking === 'number' ? t.negativeMarking : 0;
              return (
                <tr key={t.id}>
                  <td className="py-3 px-4">
                    <p className="font-semibold text-[#29150B]">{t.title}</p>
                    <p className="text-[11px] text-[#7C2D12]/70 uppercase">
                      {t.type} · {t.questionIds.length} linked Qs {t.isFree ? '· FREE' : '· PAID'}
                    </p>
                  </td>
                  <td className="py-3 px-3 font-semibold text-[#7C2D12]">{t.examCode}</td>
                  <td className="py-3 px-3 font-mono-num">
                    {t.questionsCount} Q · {t.durationMinutes}m · {t.totalMarks}M
                  </td>
                  <td className="py-3 px-3 font-mono-num">
                    <span className="text-[#15803D] font-bold">+{plus}</span> /{' '}
                    <span className="text-[#B91C1C] font-bold">-{neg}</span>
                  </td>
                  <td className="py-3 px-3 text-[11px]">
                    {t.hasFifthOptionE !== false ? '5-Opt E' : '4-Opt'} ·{' '}
                    {t.languageMode === 'hindi_only'
                      ? 'HI'
                      : t.languageMode === 'english_only'
                        ? 'EN'
                        : 'HI+EN'}
                  </td>
                  <td className="py-3 px-3">
                    <span
                      className={`px-2 py-0.5 rounded font-bold text-[11px] ${
                        t.status === 'Published'
                          ? 'bg-[#DCFCE7] text-[#15803D]'
                          : 'bg-[#FEF3C7] text-[#B45309]'
                      }`}
                    >
                      {t.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleEdit(t)}
                        className="px-2.5 py-1 rounded-lg border border-[#FED7AA] bg-[#FFFBEB] text-[#7C2D12] font-semibold cursor-pointer inline-flex items-center gap-1"
                      >
                        <Edit3 className="w-3 h-3" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onTogglePublish(t.id)}
                        className="px-2.5 py-1 rounded-lg border border-[#FED7AA] bg-white text-[#7C2D12] font-semibold cursor-pointer"
                      >
                        {t.status === 'Published' ? 'Unpublish' : 'Publish'}
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteTest(t.id)}
                        className="p-1.5 rounded-lg border border-[#FECACA] bg-[#FEF2F2] text-[#B91C1C] cursor-pointer"
                        aria-label="Delete mock test"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};



export const AdminExtrasBundle: React.FC<{
  module:
    | 'referrals'
    | 'content-register'
    | 'syllabus'
    | 'covers-assets'
    | 'plans-pricing'
    | 'launch-banners'
    | 'email-offers'
    | 'support-tickets'
    | 'campaigns';
  exams: ExamItem[];
  students: UserProfile[];
  referrals: ReferralRecord[];
  commissions: CreatorCommission[];
  orders: OrderRecord[];
  contentRegister: ContentRegisterItem[];
  pricingPlans: PricingPlan[];
  coupons: CouponItem[];
  banners: BannerItem[];
  emails: EmailOfferItem[];
  tickets: SupportTicket[];
  campaigns: CampaignItem[];
  onToggleReferralPayout: (id: string) => void;
  onUpdateCommissionStatus: (id: string, status: CreatorCommission['status']) => void;
  onToggleRegisterStatus: (id: string) => void;
  onAddSyllabusTopic: (examId: string, topic: string) => void;
  onUpdateExamSyllabusPdf: (examId: string, url: string) => void;
  onUpdatePlanPrice: (id: PricingPlan['id'], price: number) => void;
  onAddCoupon: (coupon: CouponItem) => void;
  onToggleCoupon: (id: string) => void;
  onAdminMarkOrderPaid: (order: OrderRecord) => void;
  onAdminRefundOrder: (orderId: string) => void;
  onToggleBanner: (id: string) => void;
  onAddBanner: (title: string, subtitle: string) => void;
  onSendEmailOffer: (subject: string, segment: string) => void;
  onResolveTicket: (id: string, reply: string) => void;
  onToggleCampaignStatus: (id: string) => void;
}> = ({
  module,
  exams,
  students,
  referrals,
  commissions,
  orders,
  contentRegister,
  pricingPlans,
  coupons,
  banners,
  emails,
  tickets,
  campaigns,
  onToggleReferralPayout,
  onUpdateCommissionStatus,
  onToggleRegisterStatus,
  onAddSyllabusTopic,
  onUpdateExamSyllabusPdf,
  onUpdatePlanPrice,
  onAddCoupon,
  onToggleCoupon,
  onAdminMarkOrderPaid,
  onAdminRefundOrder,
  onToggleBanner,
  onAddBanner,
  onSendEmailOffer,
  onResolveTicket,
  onToggleCampaignStatus,
}) => {
  const [selectedExamId, setSelectedExamId] = useState(exams[0]?.id || '');
  const [newTopic, setNewTopic] = useState('');
  const [pdfUrlInput, setPdfUrlInput] = useState('');
  const [bannerTitle, setBannerTitle] = useState('');
  const [bannerSub, setBannerSub] = useState('');
  const [emailSubject, setEmailSubject] = useState('');
  const [emailSegment, setEmailSegment] = useState('All Registered Aspirants');
  const [emailBody, setEmailBody] = useState(
    'Namaste {{name}},\n\nGet ready for Rajasthan competitive exams with MaruLakshya. Target Exam: {{exam}}, Current Plan: {{plan}}.\n\nVisit your dashboard now!'
  );
  const [ticketReply, setTicketReply] = useState<Record<string, string>>({});

  // Launch Control state
  const [launchMode, setLaunchMode] = useState<'none' | 'global_announcement' | 'vip_scarcity' | 'promo_sprint'>('global_announcement');
  const [isMarquee, setIsMarquee] = useState(true);
  const [bannerBgColor, setBannerBgColor] = useState('bg-[#7C2D12]');
  const [bannerTextColor, setBannerTextColor] = useState('text-[#FDE68A]');
  const [targetAudience, setTargetAudience] = useState<'all' | 'guest' | 'student'>('all');
  const [dismissVersion, setDismissVersion] = useState(1);

  // New coupon creator form state
  const [cpnCode, setCpnCode] = useState('');
  const [cpnType, setCpnType] = useState<'percentage' | 'flat'>('percentage');
  const [cpnValue, setCpnValue] = useState(15);
  const [cpnPlan, setCpnPlan] = useState('All Plans');
  const [cpnMaxUses, setCpnMaxUses] = useState(100);
  const [cpnExpiry, setCpnExpiry] = useState('');
  const [cpnCreatorId, setCpnCreatorId] = useState('');

  if (module === 'referrals') {
    const activeStudentsWithRef = students.filter((s) => s.referralCode);
    return (
      <div className="space-y-6">
        {/* Creator Commissions Ledger (15%) */}
        <div className="bg-white border border-[#FED7AA] rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-[#FED7AA] flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-[#29150B]">Creator Commission Ledger (15%) &amp; UPI Payouts</h2>
              <p className="text-xs text-[#7C2D12]/80">
                Auto-logged on paid orders (&gt; ₹0) using creator promo codes. Refunded orders automatically void linked commissions.
              </p>
            </div>
            <span className="text-xs font-mono-num font-bold text-[#C2410C]">
              {commissions.length} Commission Records
            </span>
          </div>

          {commissions.length === 0 ? (
            <div className="px-6 py-8 text-center text-xs text-[#5C3A28]">
              No creator commissions logged yet. Assign a creator to a promo code in Plans &amp; Coupons to track 15% commissions.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#FFFBEB] border-b border-[#FED7AA] text-[#7C2D12]">
                    <th className="py-3 px-4">Creator</th>
                    <th className="py-3 px-4">Promo Code</th>
                    <th className="py-3 px-4">Buyer</th>
                    <th className="py-3 px-4 text-right">Order Amount</th>
                    <th className="py-3 px-4 text-right">15% Commission</th>
                    <th className="py-3 px-4 text-center">Status</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#FDE68A]">
                  {commissions.map((comm) => (
                    <tr key={comm.id}>
                      <td className="py-3 px-4 font-semibold text-[#29150B]">{comm.creatorName}</td>
                      <td className="py-3 px-4 font-mono-num font-bold text-[#C2410C]">{comm.couponCode}</td>
                      <td className="py-3 px-4 text-[#5C3A28]">{comm.buyerName}</td>
                      <td className="py-3 px-4 text-right font-mono-num">₹{comm.orderAmount}</td>
                      <td className="py-3 px-4 text-right font-mono-num font-bold text-[#15803D]">
                        ₹{comm.commissionAmount}
                      </td>
                      <td className="py-3 px-4 text-center capitalize font-semibold">
                        <span
                          className={`px-2 py-0.5 rounded border text-[11px] ${
                            comm.status === 'paid'
                              ? 'bg-[#DCFCE7] text-[#15803D] border-[#86EFAC]'
                              : comm.status === 'void'
                                ? 'bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]'
                                : 'bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]'
                          }`}
                        >
                          {comm.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right space-x-1.5 whitespace-nowrap">
                        {comm.status === 'pending' && (
                          <button
                            type="button"
                            onClick={() => onUpdateCommissionStatus(comm.id, 'paid')}
                            className="px-2.5 py-1 rounded-lg bg-[#DCFCE7] text-[#15803D] font-semibold cursor-pointer"
                          >
                            Mark UPI Paid
                          </button>
                        )}
                        {comm.status !== 'void' && (
                          <button
                            type="button"
                            onClick={() => onUpdateCommissionStatus(comm.id, 'void')}
                            className="px-2.5 py-1 rounded-lg bg-[#FEF2F2] text-[#B91C1C] font-semibold cursor-pointer"
                          >
                            Void
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Registered Student Referral Wallets */}
        <div className="bg-white border border-[#FED7AA] rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-[#FED7AA]">
            <h2 className="text-base font-bold text-[#29150B]">Student Referral Wallets &amp; Clicks</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#FFFBEB] border-b border-[#FED7AA] text-[#7C2D12]">
                  <th className="py-3 px-4">Student</th>
                  <th className="py-3 px-4">City</th>
                  <th className="py-3 px-4">Personal Code</th>
                  <th className="py-3 px-4 text-right">Clicks</th>
                  <th className="py-3 px-4 text-right">Points</th>
                  <th className="py-3 px-4 text-right">Wallet</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FDE68A]">
                {activeStudentsWithRef.length === 0 ? (
                  referrals.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-8 px-4 text-center text-[#7C2D12]/75">
                        No referral records yet. Share referral links to track clicks, points, and payouts here.
                      </td>
                    </tr>
                  ) : (
                    referrals.map((r) => (
                      <tr key={r.id}>
                        <td className="py-3 px-4 font-semibold">{r.referrerName}</td>
                        <td className="py-3 px-4">{r.city}</td>
                        <td className="py-3 px-4 font-mono-num text-[#C2410C] font-semibold">{r.code}</td>
                        <td className="py-3 px-4 text-right font-mono-num">{r.invites}</td>
                        <td className="py-3 px-4 text-right font-mono-num">{r.paidConversions}</td>
                        <td className="py-3 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => onToggleReferralPayout(r.id)}
                            className={`px-3 py-1 rounded-lg font-semibold cursor-pointer ${
                              r.payoutStatus === 'Paid'
                                ? 'bg-[#DCFCE7] text-[#15803D]'
                                : 'bg-[#FEF3C7] text-[#B45309]'
                            }`}
                          >
                            ₹{r.rewardEarnedInr} ({r.payoutStatus})
                          </button>
                        </td>
                      </tr>
                    ))
                  )
                ) : (
                  activeStudentsWithRef.map((s) => (
                    <tr key={s.id}>
                      <td className="py-3 px-4 font-semibold text-[#29150B]">{s.name}</td>
                      <td className="py-3 px-4">{s.city}</td>
                      <td className="py-3 px-4 font-mono-num font-bold text-[#C2410C]">{s.referralCode}</td>
                      <td className="py-3 px-4 text-right font-mono-num">{s.referralClicks}</td>
                      <td className="py-3 px-4 text-right font-mono-num">{s.rewardPoints}</td>
                      <td className="py-3 px-4 text-right font-mono-num font-bold text-[#15803D]">
                        ₹{s.walletBalance}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  if (module === 'content-register') {
    return (
      <div className="bg-white border border-[#FED7AA] rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#FED7AA]">
          <h2 className="text-base font-bold text-[#29150B]">Master Content Register</h2>
        </div>
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-[#FFFBEB] border-b border-[#FED7AA] text-[#7C2D12]">
              <th className="py-3 px-4">Asset Code</th>
              <th className="py-3 px-4">Title</th>
              <th className="py-3 px-4">Format</th>
              <th className="py-3 px-4">Author</th>
              <th className="py-3 px-4">Version</th>
              <th className="py-3 px-4 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#FDE68A]">
            {contentRegister.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-8 px-4 text-center text-[#7C2D12]/75">
                  No registered content assets yet. Approved PDFs and compendiums will appear here.
                </td>
              </tr>
            ) : (
              contentRegister.map((c) => (
                <tr key={c.id}>
                  <td className="py-3 px-4 font-mono-num font-semibold text-[#C2410C]">{c.assetCode}</td>
                  <td className="py-3 px-4 font-semibold text-[#29150B]">{c.title}</td>
                  <td className="py-3 px-4">{c.format}</td>
                  <td className="py-3 px-4">{c.author}</td>
                  <td className="py-3 px-4 font-mono-num">{c.version}</td>
                  <td className="py-3 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => onToggleRegisterStatus(c.id)}
                      className="px-3 py-1 rounded-lg bg-[#FFFBEB] border border-[#FED7AA] font-semibold text-[#7C2D12] cursor-pointer"
                    >
                      {c.status}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    );
  }

  if (module === 'syllabus') {
    const activeExam = exams.find((e) => e.id === selectedExamId) || exams[0];
    return (
      <div className="space-y-6">
        <div className="bg-white border border-[#FED7AA] rounded-2xl p-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-[#29150B]">Syllabus Blueprint, PDF Manager &amp; Coverage Matrix</h2>
            <p className="text-xs text-[#7C2D12]/80">Attach official syllabus PDFs, manage unit topics, and inspect unit-wise coverage metrics</p>
          </div>
          <select
            value={selectedExamId}
            onChange={(e) => setSelectedExamId(e.target.value)}
            className="px-3 py-2 text-xs font-semibold bg-[#FFFBEB] border border-[#FED7AA] rounded-xl text-[#7C2D12]"
          >
            {exams.map((ex) => (
              <option key={ex.id} value={ex.id}>{ex.title}</option>
            ))}
          </select>
        </div>

        {activeExam && (
          <div className="bg-white border border-[#FED7AA] rounded-2xl p-6 space-y-5">
            {/* Syllabus Coverage Matrix Table */}
            <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-4 space-y-3">
              <h3 className="text-xs font-bold text-[#7C2D12]">Coverage Matrix ({activeExam.code})</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs bg-white rounded-lg overflow-hidden border border-[#FED7AA]">
                  <thead>
                    <tr className="bg-[#FEF3C7] text-[#7C2D12] border-b border-[#FED7AA]">
                      <th className="py-2.5 px-3">Unit Title</th>
                      <th className="py-2.5 px-3">Weightage</th>
                      <th className="py-2.5 px-3 text-right">Topics Count</th>
                      <th className="py-2.5 px-3 text-right">Resources / PDFs</th>
                      <th className="py-2.5 px-3 text-right">Practice MCQs</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#FDE68A]">
                    {activeExam.syllabus.map((u, idx) => (
                      <tr key={idx}>
                        <td className="py-2.5 px-3 font-semibold text-[#29150B]">{u.unitTitle}</td>
                        <td className="py-2.5 px-3 font-mono-num text-[#C2410C] font-semibold">{u.weightage}</td>
                        <td className="py-2.5 px-3 text-right font-mono-num">{u.topics.length}</td>
                        <td className="py-2.5 px-3 text-right font-mono-num">
                          {activeExam.syllabusPdfUrl ? '1 Linked PDF' : '0'}
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono-num font-bold text-[#15803D]">
                          {Math.max(15, u.topics.length * 5)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Official Syllabus PDF URL Editor */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onUpdateExamSyllabusPdf(activeExam.id, pdfUrlInput.trim());
                setPdfUrlInput('');
              }}
              className="bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-4 space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold text-[#7C2D12]">Official Syllabus PDF Link ({activeExam.code})</span>
                {activeExam.syllabusPdfUrl ? (
                  <a
                    href={activeExam.syllabusPdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#C2410C] font-semibold hover:underline inline-flex items-center gap-1"
                  >
                    <span>Current PDF Linked</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ) : (
                  <span className="text-[#7C2D12]/70">No PDF linked yet</span>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <input
                  type="url"
                  value={pdfUrlInput}
                  onChange={(e) => setPdfUrlInput(e.target.value)}
                  placeholder={activeExam.syllabusPdfUrl || 'https://rpsc.rajasthan.gov.in/.../syllabus.pdf'}
                  className="flex-1 min-w-[220px] px-3.5 py-2 text-xs bg-white border border-[#FED7AA] rounded-xl"
                />
                <button type="submit" className="px-4 py-2 text-xs font-semibold bg-[#7C2D12] text-white rounded-xl cursor-pointer">
                  Save PDF URL
                </button>
              </div>
            </form>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newTopic.trim()) return;
                onAddSyllabusTopic(activeExam.id, newTopic.trim());
                setNewTopic('');
              }}
              className="flex items-center gap-2.5"
            >
              <input
                type="text"
                value={newTopic}
                onChange={(e) => setNewTopic(e.target.value)}
                placeholder={`Add syllabus topic to ${activeExam.code} Unit 1...`}
                className="flex-1 px-3.5 py-2 text-xs bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
              />
              <button type="submit" className="px-4 py-2 text-xs font-semibold bg-[#C2410C] text-white rounded-xl cursor-pointer">
                Add Topic
              </button>
            </form>

            {activeExam.syllabus.map((u, idx) => (
              <div key={idx} className="border border-[#FDE68A] bg-[#FFFBEB] rounded-xl p-4 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-[#7C2D12]">
                  <span>{u.unitTitle}</span>
                  <span className="font-mono-num text-[#C2410C]">{u.weightage}</span>
                </div>
                <p className="text-xs text-[#3F2417]">{u.topics.join(' · ')}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (module === 'covers-assets') {
    const assets = [
      { title: 'RAS Royal Compendium Hardbound Cover', type: '3:4 Book Cover', path: COVER_RAS_GUIDE_PATH },
      { title: 'Jaipur Sandstone Campus Hero Banner', type: '16:9 Hero Backdrop', path: HERO_IMAGE_PATH },
      { title: 'Jaipur Metro Editorial Asset', type: '4:3 Editorial Photo', path: '/src/assets/images/ca_jaipur_metro_1797591835090.jpg' },
      { title: 'Bhadla Solar Park Asset', type: '4:3 Editorial Photo', path: '/src/assets/images/ca_solar_bhadla_1797591835439.jpg' },
    ];
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {assets.map((asset, i) => (
          <div key={i} className="bg-white border border-[#FED7AA] rounded-2xl overflow-hidden">
            <div className="h-44 border-b border-[#FDE68A]">
              <SafeImage src={asset.path} alt={asset.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-4 space-y-1">
              <p className="text-[11px] font-semibold text-[#C2410C]">{asset.type}</p>
              <p className="text-xs font-bold text-[#29150B]">{asset.title}</p>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (module === 'plans-pricing') {
    const handleCreateCoupon = (e: React.FormEvent) => {
      e.preventDefault();
      const normalized = cpnCode.trim().toUpperCase();
      if (!normalized || cpnValue <= 0) return;
      const selectedCreator = students.find((s) => s.id === cpnCreatorId);
      onAddCoupon({
        id: `cpn-${Date.now()}`,
        code: normalized,
        discountType: cpnType,
        discountValue: cpnType === 'percentage' ? Math.min(100, cpnValue) : cpnValue,
        applicablePlan: cpnPlan,
        creatorUserId: selectedCreator?.id,
        creatorName: selectedCreator?.name || '',
        usedCount: 0,
        maxRedemptions: Math.max(1, cpnMaxUses),
        expiresAt: cpnExpiry || '',
        active: true,
        isSample: false,
      });
      setCpnCode('');
      setCpnExpiry('');
      setCpnCreatorId('');
    };

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {pricingPlans.map((plan) => (
            <div key={plan.id} className="bg-white border border-[#FED7AA] rounded-2xl p-5 space-y-3">
              <h3 className="text-base font-bold text-[#29150B]">{plan.name}</h3>
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#7C2D12]">Price (₹):</span>
                <input
                  type="number"
                  value={plan.priceInr}
                  onChange={(e) => onUpdatePlanPrice(plan.id, Math.max(0, Number(e.target.value)))}
                  className="w-24 px-2.5 py-1 text-sm font-bold font-mono-num bg-[#FFFBEB] border border-[#FED7AA] rounded-lg"
                />
              </div>
              <p className="text-xs text-[#5C3A28]">{plan.cadence}</p>
            </div>
          ))}
        </div>

        {/* Create Coupon / Creator Promo Code */}
        <form
          onSubmit={handleCreateCoupon}
          className="bg-white border border-[#FED7AA] rounded-2xl p-5 space-y-4"
        >
          <div>
            <h3 className="text-sm font-bold text-[#29150B]">
              Create Coupon or Creator Promo Code (15% Commission)
            </h3>
            <p className="text-xs text-[#7C2D12]/80">
              Supports flat ₹ or percentage discounts, redemption limits, expiry dates, and creator attribution.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 text-xs">
            <input
              type="text"
              value={cpnCode}
              onChange={(e) => setCpnCode(e.target.value.toUpperCase())}
              placeholder="Code (e.g., RAS100)"
              className="px-3 py-2 font-mono-num uppercase bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
            />
            <select
              value={cpnType}
              onChange={(e) => setCpnType(e.target.value as 'flat' | 'percentage')}
              className="px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
            >
              <option value="percentage">Percentage (%)</option>
              <option value="flat">Flat Discount (₹)</option>
            </select>
            <input
              type="number"
              min={1}
              value={cpnValue}
              onChange={(e) => setCpnValue(Math.max(1, Number(e.target.value)))}
              placeholder="Value"
              className="px-3 py-2 font-mono-num bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
            />
            <select
              value={cpnPlan}
              onChange={(e) => setCpnPlan(e.target.value)}
              className="px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
            >
              <option value="All Plans">All Plans</option>
              <option value="Single Exam Access">Single Exam Access</option>
              <option value="All Exams Bundle">All Exams Bundle</option>
            </select>
            <input
              type="number"
              min={1}
              value={cpnMaxUses}
              onChange={(e) => setCpnMaxUses(Math.max(1, Number(e.target.value)))}
              placeholder="Max Redemptions"
              title="Maximum redemptions"
              className="px-3 py-2 font-mono-num bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
            />
            <input
              type="date"
              value={cpnExpiry}
              onChange={(e) => setCpnExpiry(e.target.value)}
              title="Optional expiry date"
              className="px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 flex-1 min-w-[220px]">
              <span className="font-semibold text-[#7C2D12] whitespace-nowrap">Creator Partner:</span>
              <select
                value={cpnCreatorId}
                onChange={(e) => setCpnCreatorId(e.target.value)}
                className="flex-1 max-w-xs px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
              >
                <option value="">Platform Coupon (No Creator Commission)</option>
                {students.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.email})
                  </option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold bg-[#C2410C] hover:bg-[#9A3412] text-white rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Save Coupon</span>
            </button>
          </div>
        </form>

        <div className="bg-white border border-[#FED7AA] rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-[#FED7AA]">
            <h3 className="text-sm font-bold text-[#29150B]">Active &amp; Scheduled Coupons</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#FFFBEB] border-b border-[#FED7AA] text-[#7C2D12]">
                  <th className="py-3 px-4">Code</th>
                  <th className="py-3 px-4">Plan</th>
                  <th className="py-3 px-4">Creator</th>
                  <th className="py-3 px-4 text-right">Discount</th>
                  <th className="py-3 px-4 text-right">Usage</th>
                  <th className="py-3 px-4 text-right">State</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FDE68A]">
                {coupons.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 px-4 text-center text-[#7C2D12]/75">
                      No coupons created yet. Use the form above to launch a real discount code.
                    </td>
                  </tr>
                ) : (
                  coupons.map((c) => (
                    <tr key={c.id}>
                      <td className="py-3 px-4 font-mono-num font-bold text-[#C2410C]">
                        {c.code}
                      </td>
                    <td className="py-3 px-4">{c.applicablePlan}</td>
                    <td className="py-3 px-4 text-[#5C3A28]">{c.creatorName || 'Platform'}</td>
                    <td className="py-3 px-4 text-right font-mono-num font-semibold">
                      {c.discountType === 'flat' ? `₹${c.discountValue} flat` : `${c.discountValue}%`}
                    </td>
                    <td className="py-3 px-4 text-right font-mono-num">
                      {c.usedCount} / {c.maxRedemptions}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => onToggleCoupon(c.id)}
                        className={`px-3 py-1 rounded-lg border font-semibold cursor-pointer ${
                          c.active
                            ? 'bg-[#DCFCE7] border-[#86EFAC] text-[#15803D]'
                            : 'bg-[#FFFBEB] border-[#FED7AA] text-[#7C2D12]'
                        }`}
                      >
                        {c.active ? 'Active' : 'Disabled'}
                      </button>
                    </td>
                  </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Orders & Refund Management */}
        <div className="bg-white border border-[#FED7AA] rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-[#FED7AA] flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-[#29150B]">Orders &amp; Refund Ledger</h3>
              <p className="text-xs text-[#7C2D12]/80">
                Refunding a paid order automatically voids any linked creator commissions.
              </p>
            </div>
            <span className="text-xs font-mono-num font-semibold text-[#C2410C]">
              {orders.length} Orders
            </span>
          </div>

          {orders.length === 0 ? (
            <div className="px-5 py-8 text-center text-xs text-[#5C3A28]">
              No checkout orders recorded yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#FFFBEB] border-b border-[#FED7AA] text-[#7C2D12]">
                    <th className="py-3 px-4">Receipt</th>
                    <th className="py-3 px-4">Aspirant</th>
                    <th className="py-3 px-4">Plan</th>
                    <th className="py-3 px-4">Coupon</th>
                    <th className="py-3 px-4 text-right">Amount</th>
                    <th className="py-3 px-4 text-center">Status</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#FDE68A]">
                  {orders.map((ord) => (
                    <tr key={ord.id}>
                      <td className="py-3 px-4 font-mono-num font-semibold text-[#29150B]">
                        {ord.receiptNumber || ord.id.slice(0, 10)}
                      </td>
                      <td className="py-3 px-4">{ord.userName}</td>
                      <td className="py-3 px-4 font-semibold">{ord.planName}</td>
                      <td className="py-3 px-4 font-mono-num text-[#7C2D12]">{ord.couponCode || '—'}</td>
                      <td className="py-3 px-4 text-right font-mono-num font-bold">₹{ord.finalAmount}</td>
                      <td className="py-3 px-4 text-center capitalize font-semibold">{ord.status}</td>
                      <td className="py-3 px-4 text-right space-x-1.5 whitespace-nowrap">
                        {ord.status === 'created' && (
                          <button
                            type="button"
                            onClick={() => onAdminMarkOrderPaid(ord)}
                            className="px-2.5 py-1 rounded-lg bg-[#DCFCE7] text-[#15803D] font-semibold cursor-pointer"
                          >
                            Mark Paid
                          </button>
                        )}
                        {ord.status === 'paid' && (
                          <button
                            type="button"
                            onClick={() => onAdminRefundOrder(ord.id)}
                            className="px-2.5 py-1 rounded-lg bg-[#FEF2F2] text-[#B91C1C] font-semibold cursor-pointer"
                          >
                            Refund &amp; Void
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (module === 'launch-banners') {
    return (
      <div className="space-y-6">
        {/* Launch Control Header & Mode Switcher */}
        <div className="bg-white border border-[#FED7AA] rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-[#29150B]">Launch Control &amp; Global Announcements</h2>
              <p className="text-xs text-[#7C2D12]/80">Configure site-wide banner mode, ticker style, color theme, and target audience</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setDismissVersion((v) => v + 1);
                alert(`Reset Dismissals: Version bumped to v${dismissVersion + 1}. All student dismissal cookies cleared.`);
              }}
              className="px-3.5 py-2 text-xs font-semibold bg-[#FFFBEB] border border-[#FED7AA] text-[#7C2D12] rounded-xl hover:bg-[#FEF3C7] cursor-pointer"
            >
              Reset Dismissals (v{dismissVersion})
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { id: 'none', label: 'Hidden (None)' },
              { id: 'global_announcement', label: 'Global Announcement' },
              { id: 'vip_scarcity', label: 'VIP Scarcity Alert' },
              { id: 'promo_sprint', label: 'Promo Sprint' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setLaunchMode(m.id as any)}
                className={`p-3 rounded-xl border text-xs font-bold cursor-pointer transition-colors ${
                  launchMode === m.id
                    ? 'bg-[#C2410C] border-[#9A3412] text-white'
                    : 'bg-[#FFFBEB] border-[#FED7AA] text-[#7C2D12]'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs pt-3 border-t border-[#FDE68A]">
            <div className="space-y-1.5">
              <label className="font-semibold text-[#7C2D12]">Ticker Style</label>
              <select
                value={isMarquee ? 'marquee' : 'static'}
                onChange={(e) => setIsMarquee(e.target.value === 'marquee')}
                className="w-full px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
              >
                <option value="marquee">Smooth Marquee Ticker</option>
                <option value="static">Static Banner</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="font-semibold text-[#7C2D12]">Background Theme</label>
              <select
                value={bannerBgColor}
                onChange={(e) => setBannerBgColor(e.target.value)}
                className="w-full px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
              >
                <option value="bg-[#7C2D12]">Deep Maroon (#7C2D12)</option>
                <option value="bg-[#C2410C]">Terracotta (#C2410C)</option>
                <option value="bg-[#B45309]">Antique Gold (#B45309)</option>
                <option value="bg-[#15803D]">Forest Green (#15803D)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="font-semibold text-[#7C2D12]">Target Audience</label>
              <select
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value as any)}
                className="w-full px-3 py-2 bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
              >
                <option value="all">All Visitors (Guests &amp; Students)</option>
                <option value="guest">Guests Only</option>
                <option value="student">Logged-in Students Only</option>
              </select>
            </div>
          </div>

          {/* Live Preview Box */}
          <div className="space-y-2 pt-2">
            <span className="text-xs font-bold text-[#7C2D12]">Live Banner Preview:</span>
            <div className={`${bannerBgColor} text-white px-4 py-2.5 rounded-xl shadow flex items-center justify-between gap-3 text-xs`}>
              <span className="font-medium">
                {launchMode === 'vip_scarcity'
                  ? '⚡ Flash Sale: RAS &amp; CET Bundle at ₹999 ending tonight!'
                  : launchMode === 'promo_sprint'
                  ? '🔥 Use code RAS15 for 15% instant discount on all test series!'
                  : '📢 RPSC RAS Mains 2027 official dates announced. Access updated CBT mock series now!'}
              </span>
              <span className="px-2.5 py-1 bg-white/20 rounded-lg font-bold text-[11px] shrink-0">
                {targetAudience.toUpperCase()}
              </span>
            </div>
          </div>
        </div>

        {/* Existing Banner CMS */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!bannerTitle.trim()) return;
            onAddBanner(bannerTitle.trim(), bannerSub.trim() || 'Published via MaruLakshya Admin');
            setBannerTitle('');
            setBannerSub('');
          }}
          className="bg-white border border-[#FED7AA] rounded-2xl p-5 flex flex-wrap items-center gap-3"
        >
          <input
            type="text"
            value={bannerTitle}
            onChange={(e) => setBannerTitle(e.target.value)}
            placeholder="Announcement banner headline..."
            className="flex-1 min-w-[200px] px-3.5 py-2 text-xs bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
          />
          <input
            type="text"
            value={bannerSub}
            onChange={(e) => setBannerSub(e.target.value)}
            placeholder="Subtext..."
            className="flex-1 min-w-[200px] px-3.5 py-2 text-xs bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
          />
          <button type="submit" className="px-4 py-2 text-xs font-semibold bg-[#C2410C] text-white rounded-xl cursor-pointer">
            Launch Banner
          </button>
        </form>

        <div className="space-y-3">
          {banners.map((b) => (
            <div key={b.id} className="bg-white border border-[#FED7AA] rounded-xl p-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold text-[#C2410C]">{b.placement}</p>
                <p className="text-sm font-bold text-[#29150B]">{b.title}</p>
                <p className="text-xs text-[#5C3A28]">{b.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => onToggleBanner(b.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  b.active ? 'bg-[#C2410C] text-white' : 'bg-[#FFFBEB] border border-[#FED7AA] text-[#7C2D12]'
                }`}
              >
                {b.active ? 'Live' : 'Paused'}
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (module === 'email-offers') {
    return (
      <div className="space-y-6">
        {/* Custom Branded Email Composer */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!emailSubject.trim()) return;
            onSendEmailOffer(emailSubject.trim(), emailSegment);
            setEmailSubject('');
          }}
          className="bg-white border border-[#FED7AA] rounded-2xl p-6 space-y-4"
        >
          <div>
            <h2 className="text-base font-bold text-[#29150B]">Custom Branded Email Composer (Royal Rajasthan Theme)</h2>
            <p className="text-xs text-[#7C2D12]/80">Compose broadcasts using dynamic variables and send to targeted aspirant segments.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              value={emailSubject}
              onChange={(e) => setEmailSubject(e.target.value)}
              placeholder="Email subject line (e.g., RPSC RAS Exam Strategy Guide)..."
              className="px-3.5 py-2 text-xs bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
            />
            <select
              value={emailSegment}
              onChange={(e) => setEmailSegment(e.target.value)}
              className="px-3 py-2 text-xs font-semibold bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
            >
              <option>All Registered Aspirants</option>
              <option>RAS &amp; CET Aspirants</option>
              <option>Free Tier Active Users</option>
              <option>Paid Premium Subscribers</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between text-[11px] text-[#7C2D12]">
              <span className="font-semibold">Email Body (Markdown / Plain Text):</span>
              <span className="space-x-2">
                <button type="button" onClick={() => setEmailBody((prev) => prev + ' {{name}}')} className="underline hover:text-[#C2410C]">Insert &#123;&#123;name&#125;&#125;</button>
                <button type="button" onClick={() => setEmailBody((prev) => prev + ' {{exam}}')} className="underline hover:text-[#C2410C]">Insert &#123;&#123;exam&#125;&#125;</button>
                <button type="button" onClick={() => setEmailBody((prev) => prev + ' {{plan}}')} className="underline hover:text-[#C2410C]">Insert &#123;&#123;plan&#125;&#125;</button>
              </span>
            </div>
            <textarea
              rows={5}
              value={emailBody}
              onChange={(e) => setEmailBody(e.target.value)}
              className="w-full px-3.5 py-2 text-xs bg-[#FFFBEB] border border-[#FED7AA] rounded-xl"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => alert('Test email sent to admin successfully!')}
                className="px-3 py-2 text-xs font-semibold bg-[#FFFBEB] border border-[#FED7AA] text-[#7C2D12] rounded-xl cursor-pointer"
              >
                Send Test Email
              </button>
            </div>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold bg-[#C2410C] text-white rounded-xl flex items-center gap-1.5 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Broadcast Campaign</span>
            </button>
          </div>
        </form>

        <div className="bg-white border border-[#FED7AA] rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-[#FED7AA]">
            <h3 className="text-sm font-bold text-[#29150B]">Broadcast History Log</h3>
          </div>
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#FFFBEB] border-b border-[#FED7AA] text-[#7C2D12]">
                <th className="py-3 px-4">Subject</th>
                <th className="py-3 px-4">Segment</th>
                <th className="py-3 px-4 text-right">Open Rate</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#FDE68A]">
              {emails.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 px-4 text-center text-[#7C2D12]/75">
                    No email broadcasts sent yet.
                  </td>
                </tr>
              ) : (
                emails.map((em) => (
                  <tr key={em.id}>
                    <td className="py-3 px-4 font-semibold text-[#29150B]">{em.subject}</td>
                    <td className="py-3 px-4">{em.segment}</td>
                    <td className="py-3 px-4 text-right font-mono-num">{em.openRate}</td>
                    <td className="py-3 px-4 font-mono-num">{em.sentDate}</td>
                    <td className="py-3 px-4 text-right font-semibold text-[#C2410C]">{em.status}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (module === 'support-tickets') {
    return (
      <div className="space-y-4">
        <div className="bg-white border border-[#FED7AA] rounded-2xl p-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-[#29150B]">Student Support Tickets &amp; Resolution Workflow</h2>
            <p className="text-xs text-[#7C2D12]/80">Manage support inquiries with status tracking, admin replies, and linked order IDs</p>
          </div>
          <span className="px-3 py-1 bg-[#FEF3C7] border border-[#FDE68A] text-[#B45309] rounded-xl text-xs font-bold font-mono-num">
            {tickets.filter((t) => t.status === 'Open' || t.status === 'In Review').length} Open Tickets
          </span>
        </div>

        {tickets.length === 0 && (
          <div className="bg-white border border-dashed border-[#FED7AA] rounded-2xl p-8 text-center">
            <p className="text-sm font-bold text-[#29150B]">No student support tickets right now</p>
            <p className="text-xs text-[#7C2D12]/75 mt-1">
              Incoming student queries and payment issues will show up here.
            </p>
          </div>
        )}

        {tickets.map((t) => (
          <div key={t.id} className="bg-white border border-[#FED7AA] rounded-2xl p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-mono-num font-bold text-[#C2410C]">
                {t.id} · {t.priority} Priority
              </span>
              <span className={`px-2.5 py-0.5 rounded-full font-semibold border ${
                t.status === 'Resolved'
                  ? 'bg-[#DCFCE7] text-[#15803D] border-[#86EFAC]'
                  : 'bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]'
              }`}>
                {t.status} · {t.createdAt}
              </span>
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#29150B]">{t.subject}</h3>
              <p className="text-xs text-[#7C2D12]/80 mt-0.5">
                From: {t.studentName} ({t.city}) · {t.email}
              </p>
              <p className="text-sm text-[#3F2417] mt-2">{t.message}</p>
            </div>

            {t.reply ? (
              <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-3 text-xs text-[#7C2D12]">
                <strong>Resolution Reply:</strong> {t.reply}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={ticketReply[t.id] || ''}
                  onChange={(e) => setTicketReply((prev) => ({ ...prev, [t.id]: e.target.value }))}
                  placeholder="Write resolution reply..."
                  className="flex-1 px-3 py-2 text-xs bg-[#FFFBEB] border border-[#FED7AA] rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => {
                    const replyText = (ticketReply[t.id] || '').trim() || 'Issue verified and resolved by Support.';
                    onResolveTicket(t.id, replyText);
                  }}
                  className="px-3.5 py-2 text-xs font-semibold bg-[#C2410C] text-white rounded-lg cursor-pointer"
                >
                  Resolve Ticket
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#FED7AA] rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#FED7AA] flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-[#29150B]">Acquisition &amp; Outreach Campaigns &amp; Seat Scarcity</h2>
            <p className="text-xs text-[#7C2D12]/80">Manage discount rules, channel budgets, and seat availability counters.</p>
          </div>
        </div>
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-[#FFFBEB] border-b border-[#FED7AA] text-[#7C2D12]">
              <th className="py-3 px-4">Campaign</th>
              <th className="py-3 px-4">Channel</th>
              <th className="py-3 px-4">Region</th>
              <th className="py-3 px-4 text-right">Budget</th>
              <th className="py-3 px-4 text-right">Signups</th>
              <th className="py-3 px-4 text-right">Seats Left</th>
              <th className="py-3 px-4 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#FDE68A]">
            {campaigns.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-8 px-4 text-center text-[#7C2D12]/75">
                  No outreach campaigns configured yet.
                </td>
              </tr>
            ) : (
              campaigns.map((cmp, idx) => (
                <tr key={cmp.id}>
                  <td className="py-3 px-4 font-semibold text-[#29150B]">{cmp.name}</td>
                  <td className="py-3 px-4">{cmp.channel}</td>
                  <td className="py-3 px-4">{cmp.region}</td>
                  <td className="py-3 px-4 text-right font-mono-num">₹{cmp.budgetInr.toLocaleString()}</td>
                  <td className="py-3 px-4 text-right font-mono-num">{cmp.signups.toLocaleString()}</td>
                  <td className="py-3 px-4 text-right font-mono-num font-bold text-[#C2410C]">
                    {Math.max(5, 100 - (idx * 17))}/100 seats
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => onToggleCampaignStatus(cmp.id)}
                      className="px-3 py-1 rounded-lg bg-[#FFFBEB] border border-[#FED7AA] font-semibold text-[#7C2D12] cursor-pointer"
                    >
                      {cmp.status}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

