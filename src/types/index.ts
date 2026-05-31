export interface ScheduleTask {
  date: string;
  day: string;
  subject: string;
  topic: string;
  focus: string;
  status: 'pending' | 'completed';
}

export interface TargetItem {
  subject: string;
  bg: string;
  min: string;
  optimal: string;
  icon: React.ReactNode;
}

export interface QuizQuestion {
  q: string;
  options: { A: string; B: string; C: string; D: string };
  ans: string;
  exp: string;
}

export interface QuizSettings {
  countdownEnabled: boolean;
  countdownMinutes: number;
  perQuestionTimerEnabled: boolean;
}

export interface ScoreBreakdown {
  correctCount: number;
  totalCount: number;
  accuracyScore: number;
  timeBonus: number;
  speedBonus: number;
  finalScore: number;
  totalTimeTaken: number;
  countdownTotal: number;
  countdownRemaining: number;
  averageTimePerQuestion: number;
  questionTimes: Record<number, number>;
}

export interface QuizState {
  mode: 'import' | 'settings' | 'playing' | 'result';
  rawText: string;
  questions: QuizQuestion[];
  detectedSubject: string;
  currentIndex: number;
  answers: Record<number, string>;
  settings: QuizSettings;
  countdownRemaining: number;
  questionTimes: Record<number, number>;
  startedAt: number;
  totalTimeTaken: number;
  scoreBreakdown: ScoreBreakdown | null;
}
