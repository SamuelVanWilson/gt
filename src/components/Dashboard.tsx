import type { ScheduleTask } from '../types';

interface DashboardProps {
  daysRemaining: number;
  tasks: ScheduleTask[];
  progress: number;
}

export default function Dashboard({ daysRemaining, tasks, progress }: DashboardProps) {
  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-6 rounded-2xl shadow-lg text-white">
          <h3 className="text-blue-100 font-medium mb-1">H-Ujian</h3>
          <div className="text-4xl font-bold flex items-baseline">
            {daysRemaining} <span className="text-lg ml-1 font-normal">Hari Lagi</span>
          </div>
          <p className="text-xs mt-2 text-blue-200">24 Juni 2026</p>
        </div>
        
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
          <h3 className="text-slate-500 dark:text-slate-400 font-medium mb-1">Progres Keseluruhan</h3>
          <div className="flex items-center mb-2">
            <div className="text-3xl font-bold text-slate-800 dark:text-white mr-3">{progress}%</div>
            <div className="flex-1 h-3 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-green-500 transition-all duration-500 ease-out" style={{ width: `${progress}%` }}></div>
            </div>
          </div>
          <p className="text-xs text-slate-500">
            {tasks.filter(t => t.status === 'completed').length} dari {tasks.length} tugas selesai
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
           <h3 className="text-slate-500 dark:text-slate-400 font-medium mb-1">Fokus Utama</h3>
           <p className="font-semibold text-slate-800 dark:text-white mt-2">Maksimalkan TI & Matematika</p>
           <p className="text-xs text-slate-500 mt-1">Gunakan latar belakang SMK (RPL/TKJ) untuk mengamankan poin mutlak.</p>
        </div>
      </div>
    </div>
  );
}
