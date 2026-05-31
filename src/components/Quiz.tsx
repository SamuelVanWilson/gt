import {
  FileText,
  Upload,
  Zap,
  ChevronLeft,
  ChevronRight,
  Award,
  Check,
  X,
  Clock,
  Timer,
  Settings,
  Play,
  BarChart3,
  TrendingUp,
  AlertCircle,
} from 'lucide-react';
import type { QuizState, QuizSettings } from '../types';
import MathText from './MathText';

// ── Helpers ────────────────────────────────

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

function formatTimeLabel(seconds: number): string {
  if (seconds < 60) return `${seconds}d`;
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return s > 0 ? `${m}m ${s}d` : `${m}m`;
}

// ── Toggle switch ──────────────────────────

function Toggle({ enabled, onChange }: { enabled: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!enabled)}
      className={`relative w-12 h-6 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-800 ${
        enabled ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-600'
      }`}
    >
      <span
        className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${
          enabled ? 'translate-x-6' : ''
        }`}
      />
    </button>
  );
}

// ── Props ──────────────────────────────────

interface QuizProps {
  quizState: QuizState;
  questionElapsed: number;
  onParseQuiz: () => void;
  onSelectAnswer: (optionKey: string) => void;
  onFinishQuiz: () => void;
  onSetRawText: (text: string) => void;
  onGoToQuestion: (index: number) => void;
  onResetQuiz: () => void;
  onStartQuiz: () => void;
  onUpdateSettings: (settings: Partial<QuizSettings>) => void;
}

// ── Component ──────────────────────────────

export default function Quiz({
  quizState,
  questionElapsed,
  onParseQuiz,
  onSelectAnswer,
  onFinishQuiz,
  onSetRawText,
  onGoToQuestion,
  onResetQuiz,
  onStartQuiz,
  onUpdateSettings,
}: QuizProps) {

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // MODE: IMPORT
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  if (quizState.mode === 'import') {
    return (
      <div className="animate-fadeIn space-y-4">
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
          <h3 className="font-bold text-blue-800 dark:text-blue-300 mb-2 flex items-center">
            <FileText className="w-5 h-5 mr-2" /> Format Import (Dari ChatGPT)
          </h3>
          <p className="text-sm text-blue-700 dark:text-blue-400 mb-2">
            Mintalah ChatGPT untuk membuat soal dengan prompt berikut, lalu paste hasilnya di bawah:
          </p>
          <div className="bg-white dark:bg-slate-800 p-3 rounded border border-blue-100 dark:border-blue-700 text-xs font-mono text-slate-600 dark:text-slate-300 break-words whitespace-pre-wrap">
            Buatkan 5 soal [Materi Anda]. Gunakan format persis ini, pisahkan dengan tiga strip (---):
{'\n'}
            Q: [Pertanyaan]{'\n'}
            A) [Pilihan A]{'\n'}
            B) [Pilihan B]{'\n'}
            C) [Pilihan C]{'\n'}
            D) [Pilihan D]{'\n'}
            ANS: A{'\n'}
            EXP: [Penjelasan]{'\n'}
            ---
          </div>
          <div className="mt-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-3">
            <p className="text-xs text-amber-700 dark:text-amber-400 flex items-start">
              <AlertCircle className="w-4 h-4 mr-1.5 mt-0.5 flex-shrink-0" />
              <span>
                <strong>Tip Math:</strong> Sistem mendukung notasi LaTeX! Gunakan <code className="bg-amber-100 dark:bg-amber-900/40 px-1 rounded">$...$</code> atau <code className="bg-amber-100 dark:bg-amber-900/40 px-1 rounded">\(...\)</code> untuk rumus.
                Contoh: <code className="bg-amber-100 dark:bg-amber-900/40 px-1 rounded">$x^2 + 5x + 6$</code>, <code className="bg-amber-100 dark:bg-amber-900/40 px-1 rounded">$\frac&#123;1&#125;&#123;2&#125;$</code>
              </span>
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Paste Teks Kuis di Sini:
          </label>
          <textarea
            className="w-full h-48 p-3 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm dark:text-slate-200 mb-4"
            placeholder={"Q: Hukum yang berbunyi F = m.a adalah?\nA) Newton I\n...\nANS: B\nEXP: Penjelasan..."}
            value={quizState.rawText}
            onChange={e => onSetRawText(e.target.value)}
          />
          <button
            onClick={onParseQuiz}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center transition-colors"
          >
            <Upload className="w-5 h-5 mr-2" /> Proses Soal
          </button>
        </div>
      </div>
    );
  }

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // MODE: SETTINGS (NEW)
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  if (quizState.mode === 'settings') {
    return (
      <div className="animate-fadeIn space-y-4 max-w-lg mx-auto">
        {/* Header */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mr-3">
              <Settings className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h2 className="font-bold text-slate-800 dark:text-white text-lg">Pengaturan Simulasi</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Terdeteksi: <span className="font-semibold text-blue-600 dark:text-blue-400">{quizState.questions.length} soal</span> • {quizState.detectedSubject}
              </p>
            </div>
          </div>

          {/* Countdown toggle */}
          <div className="space-y-4">
            <div className="bg-slate-50 dark:bg-slate-900/50 rounded-xl p-4 border border-slate-100 dark:border-slate-700">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center">
                  <Clock className="w-5 h-5 text-orange-500 mr-2.5" />
                  <div>
                    <p className="font-semibold text-sm text-slate-800 dark:text-slate-200">Countdown Timer</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Batas waktu keseluruhan kuis</p>
                  </div>
                </div>
                <Toggle
                  enabled={quizState.settings.countdownEnabled}
                  onChange={v => onUpdateSettings({ countdownEnabled: v })}
                />
              </div>
              {quizState.settings.countdownEnabled && (
                <div className="mt-3 pl-7.5 flex items-center space-x-3 animate-fadeIn">
                  <label className="text-sm text-slate-600 dark:text-slate-400">Waktu:</label>
                  <div className="flex items-center bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg overflow-hidden">
                    <button
                      onClick={() => onUpdateSettings({ countdownMinutes: Math.max(1, quizState.settings.countdownMinutes - 1) })}
                      className="px-3 py-1.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors font-bold"
                    >−</button>
                    <span className="px-3 py-1.5 font-bold text-slate-800 dark:text-white min-w-[40px] text-center text-sm">
                      {quizState.settings.countdownMinutes}
                    </span>
                    <button
                      onClick={() => onUpdateSettings({ countdownMinutes: Math.min(120, quizState.settings.countdownMinutes + 1) })}
                      className="px-3 py-1.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors font-bold"
                    >+</button>
                  </div>
                  <span className="text-sm text-slate-500 dark:text-slate-400">menit</span>
                </div>
              )}
            </div>

            {/* Per-question timer toggle */}
            <div className="bg-slate-50 dark:bg-slate-900/50 rounded-xl p-4 border border-slate-100 dark:border-slate-700">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Timer className="w-5 h-5 text-purple-500 mr-2.5" />
                  <div>
                    <p className="font-semibold text-sm text-slate-800 dark:text-slate-200">Timer Per Soal</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Catat waktu pengerjaan setiap soal</p>
                  </div>
                </div>
                <Toggle
                  enabled={quizState.settings.perQuestionTimerEnabled}
                  onChange={v => onUpdateSettings({ perQuestionTimerEnabled: v })}
                />
              </div>
            </div>
          </div>

          {/* Scoring info */}
          <div className="mt-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/10 dark:to-purple-900/10 rounded-xl p-4 border border-blue-100 dark:border-blue-800/30">
            <h4 className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2 flex items-center">
              <BarChart3 className="w-3.5 h-3.5 mr-1.5" /> Skema Penilaian
            </h4>
            <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
              <div className="flex justify-between">
                <span>📊 Akurasi jawaban</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">0 – 100 poin</span>
              </div>
              {quizState.settings.countdownEnabled && (
                <div className="flex justify-between text-orange-600 dark:text-orange-400">
                  <span>⏱ Bonus sisa waktu</span>
                  <span className="font-semibold">+0 – 15 poin</span>
                </div>
              )}
              {quizState.settings.perQuestionTimerEnabled && (
                <div className="flex justify-between text-purple-600 dark:text-purple-400">
                  <span>⚡ Bonus kecepatan</span>
                  <span className="font-semibold">+0 – 10 poin</span>
                </div>
              )}
            </div>
          </div>

          {/* Start button */}
          <button
            onClick={onStartQuiz}
            className="mt-5 w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-3.5 px-4 rounded-xl flex items-center justify-center transition-all shadow-lg shadow-blue-600/20 active:scale-[0.98]"
          >
            <Play className="w-5 h-5 mr-2" /> Mulai Simulasi!
          </button>

          <button
            onClick={onResetQuiz}
            className="mt-2 w-full text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 text-sm py-2 transition-colors"
          >
            ← Kembali ke Import
          </button>
        </div>
      </div>
    );
  }

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // MODE: PLAYING
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  if (quizState.mode === 'playing') {
    const q = quizState.questions[quizState.currentIndex];
    const isLast = quizState.currentIndex === quizState.questions.length - 1;
    const countdownPct = quizState.settings.countdownEnabled
      ? (quizState.countdownRemaining / (quizState.settings.countdownMinutes * 60)) * 100
      : 100;
    const isLowTime = quizState.settings.countdownEnabled && quizState.countdownRemaining <= 60;
    const isCriticalTime = quizState.settings.countdownEnabled && quizState.countdownRemaining <= 30;

    return (
      <div className="animate-fadeIn space-y-3">
        {/* Timer bar */}
        {(quizState.settings.countdownEnabled || quizState.settings.perQuestionTimerEnabled) && (
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-3">
            <div className="flex items-center justify-between">
              {/* Countdown */}
              {quizState.settings.countdownEnabled ? (
                <div className="flex items-center flex-1 mr-4">
                  <Clock className={`w-4 h-4 mr-2 flex-shrink-0 ${isCriticalTime ? 'text-red-500 animate-pulse' : isLowTime ? 'text-orange-500' : 'text-slate-400'}`} />
                  <div className="flex-1">
                    <div className="flex justify-between items-baseline mb-1">
                      <span className={`text-lg font-mono font-bold ${isCriticalTime ? 'text-red-600 dark:text-red-400' : isLowTime ? 'text-orange-600 dark:text-orange-400' : 'text-slate-800 dark:text-white'}`}>
                        {formatTime(quizState.countdownRemaining)}
                      </span>
                      <span className="text-[10px] text-slate-400">tersisa</span>
                    </div>
                    <div className="h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-1000 ease-linear ${
                          isCriticalTime ? 'bg-red-500' : isLowTime ? 'bg-orange-500' : 'bg-blue-500'
                        }`}
                        style={{ width: `${countdownPct}%` }}
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div />
              )}

              {/* Per-question timer */}
              {quizState.settings.perQuestionTimerEnabled && (
                <div className="flex items-center bg-purple-50 dark:bg-purple-900/20 px-3 py-1.5 rounded-lg">
                  <Timer className="w-3.5 h-3.5 text-purple-500 mr-1.5" />
                  <span className="text-sm font-mono font-bold text-purple-700 dark:text-purple-300">
                    {formatTime(questionElapsed)}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Question card */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-5 md:p-6 relative overflow-hidden">
          <div className="absolute top-0 left-0 bg-blue-600 text-white text-[10px] font-bold px-3 py-1 rounded-br-lg z-10 flex items-center">
            <Zap className="w-3 h-3 mr-1" /> AI Detect: {quizState.detectedSubject}
          </div>

          <div className="mb-6 mt-4">
            <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
              Soal {quizState.currentIndex + 1} dari {quizState.questions.length}
            </span>
            <h3 className="text-lg font-bold text-slate-800 dark:text-white mt-2 leading-relaxed">
              <MathText>{q.q}</MathText>
            </h3>
          </div>

          <div className="space-y-3 mb-8">
            {(['A', 'B', 'C', 'D'] as const).map(opt => (
              <button
                key={opt}
                onClick={() => onSelectAnswer(opt)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${
                  quizState.answers[quizState.currentIndex] === opt
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 font-semibold'
                    : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 text-slate-700 dark:text-slate-300'
                }`}
              >
                <span className="inline-block w-6 font-bold">{opt}.</span>{' '}
                <MathText>{q.options[opt]}</MathText>
              </button>
            ))}
          </div>

          <div className="flex justify-between items-center border-t border-slate-100 dark:border-slate-700 pt-4">
            <button
              onClick={() => onGoToQuestion(quizState.currentIndex - 1)}
              disabled={quizState.currentIndex === 0}
              className="px-4 py-2 text-slate-600 dark:text-slate-400 disabled:opacity-30 font-medium flex items-center"
            >
              <ChevronLeft className="w-5 h-5 mr-1" /> Prev
            </button>

            {isLast ? (
              <button
                onClick={onFinishQuiz}
                disabled={Object.keys(quizState.answers).length !== quizState.questions.length}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Selesai Kuis
              </button>
            ) : (
              <button
                onClick={() => onGoToQuestion(quizState.currentIndex + 1)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-bold transition-colors flex items-center"
              >
                Next <ChevronRight className="w-5 h-5 ml-1" />
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // MODE: RESULT
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  if (quizState.mode === 'result') {
    const bd = quizState.scoreBreakdown;
    const hasTimers = quizState.settings.countdownEnabled || quizState.settings.perQuestionTimerEnabled;

    return (
      <div className="animate-fadeIn space-y-5">
        {/* Final score hero */}
        <div className="bg-gradient-to-br from-green-500 to-emerald-700 rounded-2xl p-8 text-center text-white shadow-lg relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1),transparent)]" />
          <Award className="w-16 h-16 mx-auto mb-2 text-green-100 relative" />
          <h2 className="text-2xl font-bold mb-1 relative">Skor Akhir Anda</h2>
          <div className="text-6xl font-black relative">
            {bd?.finalScore ?? 0}
          </div>
          <p className="mt-3 text-green-100 font-medium relative">Topik: {quizState.detectedSubject}</p>
        </div>

        {/* Score breakdown (when timers are active) */}
        {bd && hasTimers && (
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-5">
            <h3 className="font-bold text-slate-800 dark:text-white mb-4 flex items-center">
              <BarChart3 className="w-5 h-5 mr-2 text-blue-600" /> Rincian Skor
            </h3>
            <div className="space-y-3">
              {/* Accuracy */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mr-3">
                    <span className="text-sm">📊</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">Akurasi</p>
                    <p className="text-xs text-slate-500">{bd.correctCount}/{bd.totalCount} benar</p>
                  </div>
                </div>
                <span className="text-lg font-bold text-slate-800 dark:text-white">{bd.accuracyScore}</span>
              </div>

              {/* Time bonus */}
              {quizState.settings.countdownEnabled && (
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center mr-3">
                      <span className="text-sm">⏱</span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-orange-700 dark:text-orange-400">Bonus Waktu</p>
                      <p className="text-xs text-slate-500">
                        Sisa {formatTime(bd.countdownRemaining)} dari {formatTime(bd.countdownTotal)}
                      </p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-orange-600 dark:text-orange-400">+{bd.timeBonus}</span>
                </div>
              )}

              {/* Speed bonus */}
              {quizState.settings.perQuestionTimerEnabled && (
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mr-3">
                      <span className="text-sm">⚡</span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-purple-700 dark:text-purple-400">Bonus Kecepatan</p>
                      <p className="text-xs text-slate-500">Rata-rata {bd.averageTimePerQuestion}d/soal</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-purple-600 dark:text-purple-400">+{bd.speedBonus}</span>
                </div>
              )}

              {/* Divider & total */}
              <div className="border-t border-slate-200 dark:border-slate-700 pt-3 flex items-center justify-between">
                <p className="font-bold text-slate-800 dark:text-white flex items-center">
                  <TrendingUp className="w-4 h-4 mr-2" /> Total
                </p>
                <span className="text-2xl font-black text-blue-600 dark:text-blue-400">{bd.finalScore}</span>
              </div>
            </div>
          </div>
        )}

        {/* Time stats per question */}
        {bd && quizState.settings.perQuestionTimerEnabled && Object.keys(bd.questionTimes).length > 0 && (
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-5">
            <h3 className="font-bold text-slate-800 dark:text-white mb-3 flex items-center text-sm">
              <Timer className="w-4 h-4 mr-2 text-purple-500" /> Waktu Per Soal
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
              {quizState.questions.map((_, idx) => {
                const t = bd.questionTimes[idx] || 0;
                const isCorrect = quizState.answers[idx] === quizState.questions[idx]?.ans;
                return (
                  <div
                    key={idx}
                    className={`flex items-center justify-between p-2.5 rounded-lg border text-sm ${
                      isCorrect
                        ? 'bg-green-50 dark:bg-green-900/10 border-green-200 dark:border-green-800/30'
                        : 'bg-red-50 dark:bg-red-900/10 border-red-200 dark:border-red-800/30'
                    }`}
                  >
                    <span className="font-semibold text-slate-600 dark:text-slate-400">#{idx + 1}</span>
                    <span className={`font-mono font-bold text-xs ${
                      isCorrect ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'
                    }`}>
                      {formatTimeLabel(t)}
                    </span>
                  </div>
                );
              })}
            </div>
            {bd.totalTimeTaken > 0 && (
              <p className="mt-3 text-xs text-slate-500 dark:text-slate-400 text-right">
                Total waktu: <span className="font-semibold">{formatTime(bd.totalTimeTaken)}</span>
              </p>
            )}
          </div>
        )}

        {/* Answer review */}
        <div className="space-y-4">
          <h3 className="font-bold text-slate-800 dark:text-white text-lg">Review Jawaban</h3>
          {quizState.questions.map((q, idx) => {
            const userAns = quizState.answers[idx];
            const isCorrect = userAns === q.ans;
            return (
              <div
                key={idx}
                className={`p-4 rounded-xl border ${
                  isCorrect
                    ? 'bg-green-50 dark:bg-green-900/10 border-green-200 dark:border-green-800'
                    : 'bg-red-50 dark:bg-red-900/10 border-red-200 dark:border-red-800'
                }`}
              >
                <div className="flex items-start">
                  {isCorrect
                    ? <Check className="w-6 h-6 text-green-600 mt-0.5 mr-3 flex-shrink-0" />
                    : <X className="w-6 h-6 text-red-600 mt-0.5 mr-3 flex-shrink-0" />
                  }
                  <div className="min-w-0">
                    <p className="font-semibold text-slate-800 dark:text-slate-200 mb-2">
                      {idx + 1}. <MathText>{q.q}</MathText>
                    </p>
                    {userAns ? (
                      <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
                        Jawaban Anda: <span className="font-bold">{userAns} – <MathText>{q.options[userAns as keyof typeof q.options]}</MathText></span>
                      </p>
                    ) : (
                      <p className="text-sm text-slate-400 italic mb-1">Tidak dijawab</p>
                    )}
                    {!isCorrect && (
                      <p className="text-sm text-green-600 dark:text-green-400 mb-2 font-bold">
                        Kunci: {q.ans} – <MathText>{q.options[q.ans as keyof typeof q.options]}</MathText>
                      </p>
                    )}
                    <div className="mt-3 bg-white dark:bg-slate-800 p-3 rounded border border-slate-200 dark:border-slate-700 text-sm text-slate-700 dark:text-slate-300">
                      <strong>Penjelasan:</strong> <MathText>{q.exp}</MathText>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <button
          onClick={onResetQuiz}
          className="w-full bg-slate-800 hover:bg-slate-900 dark:bg-slate-700 dark:hover:bg-slate-600 text-white font-bold py-3 rounded-lg"
        >
          Import Soal Lainnya
        </button>
      </div>
    );
  }

  return null;
}
