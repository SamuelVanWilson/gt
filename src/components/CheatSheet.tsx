import { Zap, Code } from 'lucide-react';

export default function CheatSheet() {
  return (
    <div className="animate-fadeIn space-y-6">
      {/* Fisika Sheet */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="bg-blue-600 text-white p-3 font-semibold flex items-center">
          <Zap className="w-5 h-5 mr-2" /> Fisika - Rumus Hafalan Pasti
        </div>
        <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-50 dark:bg-slate-900/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
            <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200 mb-2 border-b pb-1">Mekanika (Gerak & Gaya)</h4>
            <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-2">
              <li><strong className="text-blue-600 dark:text-blue-400">GLB:</strong> v = s / t</li>
              <li><strong className="text-blue-600 dark:text-blue-400">GLBB:</strong> vt = v0 ± a·t</li>
              <li><strong className="text-blue-600 dark:text-blue-400">Hkm Newton II:</strong> ΣF = m · a</li>
            </ul>
          </div>
          <div className="bg-slate-50 dark:bg-slate-900/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
            <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200 mb-2 border-b pb-1">Kelistrikan & Suhu</h4>
            <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-2">
              <li><strong className="text-blue-600 dark:text-blue-400">Hukum Ohm:</strong> V = I · R</li>
              <li><strong className="text-blue-600 dark:text-blue-400">Daya Listrik:</strong> P = V · I (Watt)</li>
              <li><strong className="text-blue-600 dark:text-blue-400">Kalor:</strong> Q = m · c · ΔT</li>
            </ul>
          </div>
        </div>
      </div>

      {/* IT Sheet */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="bg-orange-500 text-white p-3 font-semibold flex items-center">
          <Code className="w-5 h-5 mr-2" /> Dasar TI & Logika
        </div>
        <div className="p-4 grid grid-cols-1 gap-4">
          <div className="bg-slate-50 dark:bg-slate-900/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
            <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200 mb-2 border-b pb-1">Sistem Bilangan</h4>
            <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1">
              <li><strong className="text-orange-600 dark:text-orange-400">Biner (Basis 2):</strong> 0 dan 1. Pangkat dari kanan: 1, 2, 4, 8, 16...</li>
              <li><strong className="text-orange-600 dark:text-orange-400">Heksa (Basis 16):</strong> 0-9, A(10), B(11), C(12), D(13), E(14), F(15)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
