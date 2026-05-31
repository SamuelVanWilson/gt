import {
  Clock,
  Calendar,
  Target,
  BookOpen,
  PlayCircle,
} from 'lucide-react';

interface NavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function Navigation({ activeTab, onTabChange }: NavigationProps) {
  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden md:flex space-x-2 bg-slate-800 p-2 rounded-xl mb-6 overflow-x-auto">
        {[
          { id: 'dashboard', icon: <Clock className="w-4 h-4 mr-2" />, label: 'Dashboard' },
          { id: 'schedule', icon: <Calendar className="w-4 h-4 mr-2" />, label: 'Jadwal' },
          { id: 'targets', icon: <Target className="w-4 h-4 mr-2" />, label: 'Target' },
          { id: 'cheatsheet', icon: <BookOpen className="w-4 h-4 mr-2" />, label: 'Cheat Sheet' },
          { id: 'quiz', icon: <PlayCircle className="w-4 h-4 mr-2" />, label: 'Simulasi Soal' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
              activeTab === tab.id ? 'bg-blue-600 text-white shadow-md' : 'text-slate-300 hover:bg-slate-700 hover:text-white'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 flex justify-around p-1 z-50 pb-safe shadow-[0_-4px_10px_-2px_rgba(0,0,0,0.1)]">
        {[
          { id: 'dashboard', icon: <Clock className="w-5 h-5 mb-1" />, label: 'Beranda' },
          { id: 'schedule', icon: <Calendar className="w-5 h-5 mb-1" />, label: 'Jadwal' },
          { id: 'cheatsheet', icon: <BookOpen className="w-5 h-5 mb-1" />, label: 'Materi' },
          { id: 'quiz', icon: <PlayCircle className="w-5 h-5 mb-1" />, label: 'Simulasi' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex flex-col items-center p-2 w-full rounded-xl transition-all duration-200 ${
              activeTab === tab.id ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20' : 'text-slate-500 hover:text-slate-700 dark:text-slate-400'
            }`}
          >
            {tab.icon}
            <span className="text-[10px] font-semibold">{tab.label}</span>
          </button>
        ))}
      </nav>
    </>
  );
}
