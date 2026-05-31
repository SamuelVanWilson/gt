import { CheckCircle, Circle } from 'lucide-react';
import type { ScheduleTask } from '../types';

interface ScheduleProps {
  tasks: ScheduleTask[];
  onToggleTask: (index: number) => void;
}

export default function Schedule({ tasks, onToggleTask }: ScheduleProps) {
  return (
    <div className="animate-fadeIn">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 sticky top-0 z-10 backdrop-blur-sm">
          <h2 className="font-semibold text-slate-800 dark:text-white">Timeline Akselerasi (1 - 25 Juni)</h2>
        </div>
        <div className="p-0">
          {tasks.map((task, index) => (
            <div key={index} className={`flex items-start p-4 md:p-5 border-b border-slate-100 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors ${task.status === 'completed' ? 'opacity-60 bg-slate-50 dark:bg-slate-900' : ''}`}>
              <button onClick={() => onToggleTask(index)} className="mt-0.5 mr-3 md:mr-4 p-1 focus:outline-none flex-shrink-0 active:scale-90 transition-transform">
                {task.status === 'completed' ? <CheckCircle className="w-7 h-7 text-green-500" /> : <Circle className="w-7 h-7 text-slate-300 dark:text-slate-600 hover:text-blue-500" />}
              </button>
              <div className="flex-1 min-w-0 pt-1">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-1.5">
                  <h4 className={`font-semibold text-base ${task.status === 'completed' ? 'text-slate-500 line-through' : 'text-slate-800 dark:text-slate-200'}`}>
                    {task.topic}
                  </h4>
                  <span className={`text-[11px] font-bold px-2.5 py-1 rounded-md mt-2 sm:mt-0 w-fit uppercase tracking-wider ${
                    task.subject === 'Fisika' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' :
                    task.subject === 'Dasar TI' ? 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400' :
                    task.subject === 'Bahasa Inggris' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400' :
                    'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300'
                  }`}>
                    {task.day} • {task.subject}
                  </span>
                </div>
                <p className={`text-sm ${task.status === 'completed' ? 'text-slate-400' : 'text-slate-600 dark:text-slate-400'}`}>
                  {task.focus}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
