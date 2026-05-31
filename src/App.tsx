import { useState, useEffect } from 'react';
import { scheduleData } from './data/constants';
import { useQuiz } from './hooks/useQuiz';
import type { ScheduleTask } from './types';

import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import Schedule from './components/Schedule';
import CheatSheet from './components/CheatSheet';
import Quiz from './components/Quiz';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [tasks, setTasks] = useState<ScheduleTask[]>(() => {
    const saved = localStorage.getItem('poltek_schedule_tasks');
    if (saved) return JSON.parse(saved);
    return scheduleData;
  });
  const [daysRemaining, setDaysRemaining] = useState(0);

  const {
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
  } = useQuiz();

  // Persist tasks to localStorage
  useEffect(() => {
    localStorage.setItem('poltek_schedule_tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Calculate days remaining until exam
  useEffect(() => {
    const examDate = new Date('2026-06-24T00:00:00');
    const today = new Date();
    const timeDiff = examDate.getTime() - today.getTime();
    const days = Math.ceil(timeDiff / (1000 * 3600 * 24));
    setDaysRemaining(days > 0 ? days : 0);
  }, []);

  const toggleTaskStatus = (index: number) => {
    const newTasks = [...tasks];
    newTasks[index].status = newTasks[index].status === 'pending' ? 'completed' : 'pending';
    setTasks(newTasks);
  };

  const getProgress = () => {
    const completed = tasks.filter(t => t.status === 'completed').length;
    return Math.round((completed / tasks.length) * 100) || 0;
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-sans p-4 pb-24 md:p-8 md:pb-8">
      <div className="max-w-4xl mx-auto">
        <header className="mb-6 md:mb-8 text-center md:text-left">
          <h1 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 mb-2 leading-tight">
            Strategi Tembus Poltek GT 2026
          </h1>
          <p className="text-sm md:text-base text-slate-500 dark:text-slate-400">
            Akselerasi Persiapan Seleksi Berdasarkan Kekuatan Latar Belakang Kejuruan
          </p>
        </header>

        <Navigation activeTab={activeTab} onTabChange={setActiveTab} />

        <main className="min-h-[500px]">
          {activeTab === 'dashboard' && (
            <Dashboard
              daysRemaining={daysRemaining}
              tasks={tasks}
              progress={getProgress()}
            />
          )}
          {activeTab === 'schedule' && (
            <Schedule tasks={tasks} onToggleTask={toggleTaskStatus} />
          )}
          {activeTab === 'cheatsheet' && <CheatSheet />}
          {activeTab === 'quiz' && (
            <Quiz
              quizState={quizState}
              questionElapsed={questionElapsed}
              onParseQuiz={handleParseQuiz}
              onSelectAnswer={handleSelectAnswer}
              onFinishQuiz={handleFinishQuiz}
              onSetRawText={setRawText}
              onGoToQuestion={goToQuestion}
              onResetQuiz={resetQuiz}
              onStartQuiz={startQuiz}
              onUpdateSettings={updateSettings}
            />
          )}
        </main>
      </div>

      {/* Global styles: animations + math rendering */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.4s ease-out forwards; }

        /* ── Math rendering ── */
        .math-rendered { line-height: 1.6; }

        .math-frac {
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          vertical-align: middle;
          margin: 0 3px;
          position: relative;
        }
        .math-num {
          border-bottom: 1.5px solid currentColor;
          padding: 0 4px 1px;
          font-size: 0.85em;
          line-height: 1.2;
        }
        .math-den {
          padding: 1px 4px 0;
          font-size: 0.85em;
          line-height: 1.2;
        }

        .math-sqrt {
          white-space: nowrap;
        }
        .math-sqrt-inner {
          text-decoration: overline;
          text-decoration-thickness: 1.5px;
        }

        .math-inline {
          font-style: italic;
          font-family: 'Cambria Math', 'Latin Modern Math', Georgia, serif;
        }
        .math-inline sup,
        .math-inline sub {
          font-style: normal;
        }

        .math-display {
          display: block;
          text-align: center;
          margin: 8px 0;
          font-style: italic;
          font-family: 'Cambria Math', 'Latin Modern Math', Georgia, serif;
          font-size: 1.1em;
        }

        .math-text-inner {
          font-style: normal;
          font-family: inherit;
        }
      `}} />
    </div>
  );
}
