import { useState, useRef, useEffect } from 'react';
import type { QuizState, QuizQuestion, QuizSettings, ScoreBreakdown } from '../types';

// ────────────────────────────────────────────
// Defaults
// ────────────────────────────────────────────

const defaultSettings: QuizSettings = {
  countdownEnabled: false,
  countdownMinutes: 10,
  perQuestionTimerEnabled: false,
};

const initialQuizState: QuizState = {
  mode: 'import',
  rawText: '',
  questions: [],
  detectedSubject: '',
  currentIndex: 0,
  answers: {},
  settings: { ...defaultSettings },
  countdownRemaining: 0,
  questionTimes: {},
  startedAt: 0,
  totalTimeTaken: 0,
  scoreBreakdown: null,
};

// ────────────────────────────────────────────
// Subject detection (keyword scoring)
// ────────────────────────────────────────────

const detectSubject = (text: string): string => {
  const txt = text.toLowerCase();
  const scores: Record<string, number> = {
    Fisika: 0, Matematika: 0, 'Dasar TI': 0, 'Bahasa Inggris': 0,
  };
  const keywords: Record<string, string[]> = {
    Fisika: ['gaya', 'newton', 'glb', 'glbb', 'kecepatan', 'arus', 'tegangan', 'ohm', 'fluida', 'termodinamika', 'massa', 'percepatan', 'energi', 'usaha', 'daya', 'kalor'],
    Matematika: ['aljabar', 'persamaan', 'kuadrat', 'trigonometri', 'sin', 'cos', 'tan', 'akar', 'logika', 'faktorisasi', 'geometri', 'luas', 'keliling', 'matriks', 'fungsi'],
    'Dasar TI': ['biner', 'heksadesimal', 'algoritma', 'flowchart', 'jaringan', 'topologi', 'looping', 'pseudocode', 'array', 'database', 'server'],
    'Bahasa Inggris': ['tense', 'grammar', 'passive', 'reading', 'skimming', 'vocabulary', 'noun', 'verb', 'adjective', 'clause'],
  };

  for (const [subject, words] of Object.entries(keywords)) {
    words.forEach(word => {
      if (txt.includes(word)) scores[subject] += 1;
    });
  }

  let detected = 'Campuran / Umum';
  let maxScore = 0;
  for (const [subject, score] of Object.entries(scores)) {
    if (score > maxScore) { maxScore = score; detected = subject; }
  }
  return detected;
};

// ────────────────────────────────────────────
// Score calculation
// ────────────────────────────────────────────

function calculateScore(
  state: QuizState,
  questionTimes: Record<number, number>,
  totalTimeTaken: number,
): ScoreBreakdown {
  let correctCount = 0;
  state.questions.forEach((q, idx) => {
    if (state.answers[idx] === q.ans) correctCount++;
  });

  const totalCount = state.questions.length;
  const accuracyScore = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

  // Time bonus: up to +15 based on remaining countdown percentage
  let timeBonus = 0;
  const countdownTotal = state.settings.countdownEnabled
    ? state.settings.countdownMinutes * 60
    : 0;
  if (state.settings.countdownEnabled && countdownTotal > 0) {
    const efficiency = state.countdownRemaining / countdownTotal;
    timeBonus = Math.round(efficiency * 15);
  }

  // Speed bonus: up to +10 based on average time per question
  let speedBonus = 0;
  const times = Object.values(questionTimes);
  const avgTime = times.length > 0
    ? times.reduce((a, b) => a + b, 0) / times.length
    : 0;
  if (state.settings.perQuestionTimerEnabled && times.length > 0) {
    if (avgTime < 15) speedBonus = 10;
    else if (avgTime < 30) speedBonus = 7;
    else if (avgTime < 45) speedBonus = 4;
    else if (avgTime < 60) speedBonus = 2;
  }

  return {
    correctCount,
    totalCount,
    accuracyScore,
    timeBonus,
    speedBonus,
    finalScore: Math.min(100, accuracyScore + timeBonus + speedBonus),
    totalTimeTaken,
    countdownTotal,
    countdownRemaining: state.countdownRemaining,
    averageTimePerQuestion: Math.round(avgTime),
    questionTimes,
  };
}

// ────────────────────────────────────────────
// Hook
// ────────────────────────────────────────────

export function useQuiz() {
  const [quizState, setQuizState] = useState<QuizState>(() => {
    const saved = localStorage.getItem('poltek_quiz_state');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return initialQuizState;
      }
    }
    return initialQuizState;
  });
  const [questionElapsed, setQuestionElapsed] = useState(0);

  // Refs for timer management (not part of render cycle)
  const questionStartRef = useRef<number>(quizState.mode === 'playing' ? Date.now() : 0);
  const questionTimesRef = useRef<Record<number, number>>(quizState.questionTimes || {});

  // Save to local storage on state change
  useEffect(() => {
    localStorage.setItem('poltek_quiz_state', JSON.stringify({
      ...quizState,
      questionTimes: questionTimesRef.current
    }));
  }, [quizState]);

  // ── Countdown timer ──────────────────────
  useEffect(() => {
    if (quizState.mode !== 'playing' || !quizState.settings.countdownEnabled) return;

    const interval = setInterval(() => {
      setQuizState(prev => {
        if (prev.mode !== 'playing') { clearInterval(interval); return prev; }

        if (prev.countdownRemaining <= 1) {
          clearInterval(interval);

          // Record last question time
          if (prev.settings.perQuestionTimerEnabled && questionStartRef.current > 0) {
            const elapsed = Math.round((Date.now() - questionStartRef.current) / 1000);
            questionTimesRef.current[prev.currentIndex] =
              (questionTimesRef.current[prev.currentIndex] || 0) + elapsed;
          }

          const totalTime = Math.round((Date.now() - prev.startedAt) / 1000);
          const stateForScore = { ...prev, countdownRemaining: 0 };
          const breakdown = calculateScore(stateForScore, { ...questionTimesRef.current }, totalTime);

          return {
            ...prev,
            countdownRemaining: 0,
            mode: 'result' as const,
            questionTimes: { ...questionTimesRef.current },
            totalTimeTaken: totalTime,
            scoreBreakdown: breakdown,
          };
        }

        return { ...prev, countdownRemaining: prev.countdownRemaining - 1 };
      });
    }, 1000);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quizState.mode, quizState.settings.countdownEnabled]);

  // ── Per-question elapsed display ─────────
  useEffect(() => {
    if (quizState.mode !== 'playing' || !quizState.settings.perQuestionTimerEnabled) {
      setQuestionElapsed(0);
      return;
    }

    setQuestionElapsed(0);
    const interval = setInterval(() => setQuestionElapsed(prev => prev + 1), 1000);
    return () => clearInterval(interval);
  }, [quizState.mode, quizState.settings.perQuestionTimerEnabled, quizState.currentIndex]);

  // ── Handlers ─────────────────────────────

  const handleParseQuiz = () => {
    const text = quizState.rawText;
    if (!text.trim()) return alert('Teks tidak boleh kosong!');

    const blocks = text.split('---').map(b => b.trim()).filter(b => b.length > 0);
    const parsed: QuizQuestion[] = [];

    blocks.forEach(block => {
      const lines = block.split('\n').map(l => l.trim());
      let q = '', a = '', b = '', c = '', d = '', ans = '', exp = '';

      lines.forEach(line => {
        if (line.startsWith('Q:')) q = line.substring(2).trim();
        else if (line.startsWith('A)')) a = line.substring(2).trim();
        else if (line.startsWith('B)')) b = line.substring(2).trim();
        else if (line.startsWith('C)')) c = line.substring(2).trim();
        else if (line.startsWith('D)')) d = line.substring(2).trim();
        else if (line.startsWith('ANS:')) ans = line.substring(4).trim().toUpperCase();
        else if (line.startsWith('EXP:')) exp = line.substring(4).trim();
      });

      if (q && a && b && c && d && ans) {
        parsed.push({ q, options: { A: a, B: b, C: c, D: d }, ans, exp });
      }
    });

    if (parsed.length === 0) {
      alert('Gagal memproses soal. Pastikan format sesuai (Q:, A), B), ANS:, dsb).');
      return;
    }

    const detected = detectSubject(text);
    setQuizState({
      ...quizState,
      questions: parsed,
      detectedSubject: detected,
      mode: 'settings',
      currentIndex: 0,
      answers: {},
      scoreBreakdown: null,
    });
  };

  const updateSettings = (partial: Partial<QuizSettings>) => {
    setQuizState({
      ...quizState,
      settings: { ...quizState.settings, ...partial },
    });
  };

  const startQuiz = () => {
    questionTimesRef.current = {};
    questionStartRef.current = Date.now();
    setQuizState({
      ...quizState,
      mode: 'playing',
      currentIndex: 0,
      answers: {},
      questionTimes: {},
      countdownRemaining: quizState.settings.countdownEnabled
        ? quizState.settings.countdownMinutes * 60
        : 0,
      startedAt: Date.now(),
      totalTimeTaken: 0,
      scoreBreakdown: null,
    });
  };

  const handleSelectAnswer = (optionKey: string) => {
    setQuizState({
      ...quizState,
      answers: { ...quizState.answers, [quizState.currentIndex]: optionKey },
    });
  };

  const goToQuestion = (index: number) => {
    // Accumulate time for current question
    if (quizState.settings.perQuestionTimerEnabled && questionStartRef.current > 0) {
      const elapsed = Math.round((Date.now() - questionStartRef.current) / 1000);
      questionTimesRef.current[quizState.currentIndex] =
        (questionTimesRef.current[quizState.currentIndex] || 0) + elapsed;
    }
    questionStartRef.current = Date.now();

    const clamped = Math.max(0, Math.min(quizState.questions.length - 1, index));
    setQuizState({ ...quizState, currentIndex: clamped });
  };

  const handleFinishQuiz = () => {
    // Record final question time
    if (quizState.settings.perQuestionTimerEnabled && questionStartRef.current > 0) {
      const elapsed = Math.round((Date.now() - questionStartRef.current) / 1000);
      questionTimesRef.current[quizState.currentIndex] =
        (questionTimesRef.current[quizState.currentIndex] || 0) + elapsed;
    }

    const totalTime = Math.round((Date.now() - quizState.startedAt) / 1000);
    const breakdown = calculateScore(quizState, { ...questionTimesRef.current }, totalTime);

    setQuizState({
      ...quizState,
      mode: 'result',
      questionTimes: { ...questionTimesRef.current },
      totalTimeTaken: totalTime,
      scoreBreakdown: breakdown,
    });
  };

  const setRawText = (text: string) => {
    setQuizState({ ...quizState, rawText: text });
  };

  const resetQuiz = () => {
    questionTimesRef.current = {};
    questionStartRef.current = 0;
    setQuizState({ ...quizState, mode: 'import', scoreBreakdown: null, rawText: '' });
  };

  return {
    quizState,
    questionElapsed,
    handleParseQuiz,
    handleSelectAnswer,
    handleFinishQuiz,
    setRawText,
    goToQuestion,
    resetQuiz,
    startQuiz,
    updateSettings,
  };
}
