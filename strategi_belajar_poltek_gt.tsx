import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  CheckCircle, 
  Circle, 
  Target, 
  BookOpen, 
  Clock, 
  AlertCircle,
  Code,
  Calculator,
  Zap,
  Globe,
  PlayCircle,
  Upload,
  FileText,
  Award,
  Check,
  X,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';

// Data Jadwal berdasarkan dokumen strategi
const scheduleData = [
  { date: '2026-06-01', day: '1 Juni', subject: 'Matematika', topic: 'Aljabar & Persamaan Kuadrat', focus: 'Operasi Hitung, Faktorisasi Dasar, Rumus ABC.', status: 'pending' },
  { date: '2026-06-02', day: '2 Juni', subject: 'Jeda Administratif', topic: 'Penyelesaian Administrasi Magang', focus: 'Fokus penyelesaian administrasi magang. Tidak ada jadwal materi.', status: 'pending' },
  { date: '2026-06-03', day: '3 Juni', subject: 'Fisika', topic: 'Mekanika Bag 1: Kinematika', focus: 'Gerak Lurus Beraturan (GLB) dan Berubah Beraturan (GLBB).', status: 'pending' },
  { date: '2026-06-04', day: '4 Juni', subject: 'Fisika', topic: 'Mekanika Bag 2: Dinamika Partikel', focus: 'Gaya, Hukum Newton I, II, III (ΣF = m·a).', status: 'pending' },
  { date: '2026-06-05', day: '5 Juni', subject: 'Bahasa Inggris', topic: 'Grammar Dasar', focus: 'Struktur Kalimat, Tenses utama, dan Passive Voice.', status: 'pending' },
  { date: '2026-06-06', day: '6 Juni', subject: 'Dasar TI', topic: 'Sistem Bilangan & Arsitektur Komputer', focus: 'Biner, Heksadesimal, Hardware dasar.', status: 'pending' },
  { date: '2026-06-07', day: '7 Juni', subject: 'Matematika', topic: 'Trigonometri Dasar', focus: 'Relasi Sudut, Sinus (SOH), Cosinus (CAH), Tangen (TOA).', status: 'pending' },
  { date: '2026-06-08', day: '8 Juni', subject: 'Fisika', topic: 'Listrik Dasar', focus: 'Arus, Tegangan, Hambatan, Hukum Ohm (V=I·R), Daya (P=V·I).', status: 'pending' },
  { date: '2026-06-09', day: '9 Juni', subject: 'Dasar TI', topic: 'Algoritma & Flowchart', focus: 'Pseudocode dan Simbol Flowchart dasar.', status: 'pending' },
  { date: '2026-06-10', day: '10 Juni', subject: 'Matematika', topic: 'Geometri', focus: 'Luas, Keliling Bangun Datar, Volume Bangun Ruang.', status: 'pending' },
  { date: '2026-06-11', day: '11 Juni', subject: 'Fisika', topic: 'Fluida', focus: 'Tekanan Dasar, Hukum Pascal (P1=P2), Hukum Archimedes.', status: 'pending' },
  { date: '2026-06-12', day: '12 Juni', subject: 'Bahasa Inggris', topic: 'Reading Comprehension', focus: 'Teknik Skimming, Scanning, Mencari Ide Pokok.', status: 'pending' },
  { date: '2026-06-13', day: '13 Juni', subject: 'Dasar TI', topic: 'Logika Pemrograman & Jaringan', focus: 'Percabangan (If-Else), Perulangan, Topologi Jaringan.', status: 'pending' },
  { date: '2026-06-14', day: '14 Juni', subject: 'Matematika', topic: 'Logika Matematika', focus: 'Proposisi, Konjungsi, Disjungsi, Implikasi, Silogisme.', status: 'pending' },
  { date: '2026-06-15', day: '15 Juni', subject: 'Fisika', topic: 'Termodinamika', focus: 'Suhu, Kalor (Q = m·c·ΔT), Perpindahan Panas.', status: 'pending' },
  { date: '2026-06-16', day: '16 Juni', subject: 'Review', topic: 'Review Integrasi 1', focus: 'Review Silang: Fisika (Hitungan) dan Dasar TI (Logika Algoritma).', status: 'pending' },
  { date: '2026-06-17', day: '17 Juni', subject: 'Review', topic: 'Review Integrasi 2', focus: 'Review Silang: Matematika dan Bahasa Inggris.', status: 'pending' },
  { date: '2026-06-18', day: '18 Juni', subject: 'Bahasa Inggris', topic: 'Peningkatan Vocabulary', focus: 'Kosakata Teknik Informatika dan Manufaktur.', status: 'pending' },
  { date: '2026-06-19', day: '19 Juni', subject: 'Simulasi', topic: 'Latihan Soal Campuran', focus: 'Simulasi berbatas waktu (seperti ujian sebenarnya).', status: 'pending' },
  { date: '2026-06-20', day: '20 Juni', subject: 'Try Out', topic: 'Try Out Final', focus: 'Pengerjaan satu set soal lengkap. Evaluasi kelemahan akhir.', status: 'pending' },
  { date: '2026-06-21', day: '21-23 Juni', subject: 'Masa Tenang', topic: 'Konsolidasi', focus: 'Hanya mengulang catatan ringkas/rumus. HINDARI MATERI BARU. Perbaiki pola tidur.', status: 'pending' },
  { date: '2026-06-24', day: '24-25 Juni', subject: 'UJIAN', topic: 'HARI H', focus: 'Pelaksanaan Seleksi Tulis Politeknik Gajah Tunggal.', status: 'pending' },
];

// Data Target Kompetensi
const targetData = [
  { subject: 'Fisika', bg: 'Kesenjangan Tinggi', min: 'Rumus fundamental (Mekanika & Listrik). 40-50% akurat.', optimal: 'Analisis gaya, termodinamika, fluida. 70% akurat.', icon: <Zap className="w-5 h-5 text-blue-500" /> },
  { subject: 'Matematika', bg: 'Pemahaman Menengah', min: 'Aljabar dasar, Logika, Persamaan Kuadrat. 60% akurat.', optimal: 'Trigonometri lanjut, Geometri ruang. 85-90% akurat.', icon: <Calculator className="w-5 h-5 text-green-500" /> },
  { subject: 'Bahasa Inggris', bg: 'Menengah-Tinggi', min: 'Reading literal & Grammar dasar. 70% akurat.', optimal: 'Vocabulary teknikal & analisis teks. 90% akurat.', icon: <Globe className="w-5 h-5 text-purple-500" /> },
  { subject: 'Dasar TI', bg: 'Keunggulan (RPL/TKJ)', min: 'Baca flowchart linier & konversi biner dasar.', optimal: 'Analisis pseudocode, arsitektur jaringan. 95% akurat.', icon: <Code className="w-5 h-5 text-orange-500" /> },
];

export default function PoltekGTStrategyApp() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('poltek_schedule_tasks');
    if (saved) return JSON.parse(saved);
    return scheduleData;
  });
  const [daysRemaining, setDaysRemaining] = useState(0);

  // Kuis State
  const [quizState, setQuizState] = useState({
    mode: 'import', // import, playing, result
    rawText: '',
    questions: [],
    detectedSubject: '',
    currentIndex: 0,
    answers: {},
    score: 0
  });

  useEffect(() => {
    localStorage.setItem('poltek_schedule_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    const examDate = new Date('2026-06-24T00:00:00');
    const today = new Date(); 
    const timeDiff = examDate.getTime() - today.getTime();
    const days = Math.ceil(timeDiff / (1000 * 3600 * 24));
    setDaysRemaining(days > 0 ? days : 0);
  }, []);

  const toggleTaskStatus = (index) => {
    const newTasks = [...tasks];
    newTasks[index].status = newTasks[index].status === 'pending' ? 'completed' : 'pending';
    setTasks(newTasks);
  };

  const getProgress = () => {
    const completed = tasks.filter(t => t.status === 'completed').length;
    return Math.round((completed / tasks.length) * 100) || 0;
  };

  // KECERDASAN BUATAN SEDIKIT: Deteksi Materi
  const detectSubject = (text) => {
    const txt = text.toLowerCase();
    const scores = { 'Fisika': 0, 'Matematika': 0, 'Dasar TI': 0, 'Bahasa Inggris': 0 };
    const keywords = {
      'Fisika': ['gaya', 'newton', 'glb', 'glbb', 'kecepatan', 'arus', 'tegangan', 'ohm', 'fluida', 'termodinamika', 'massa'],
      'Matematika': ['aljabar', 'x', 'y', 'persamaan', 'kuadrat', 'trigonometri', 'sin', 'cos', 'tan', 'akar', 'logika'],
      'Dasar TI': ['biner', 'heksadesimal', 'algoritma', 'flowchart', 'jaringan', 'topologi', 'looping', 'pseudocode'],
      'Bahasa Inggris': ['tense', 'grammar', 'passive', 'reading', 'skimming', 'vocabulary', 'noun', 'verb']
    };

    for (const [subject, words] of Object.entries(keywords)) {
      words.forEach(word => {
        if (txt.includes(word)) scores[subject] += 1;
      });
    }

    let detected = 'Campuran / Umum';
    let maxScore = 0;
    for (const [subject, score] of Object.entries(scores)) {
      if (score > maxScore) {
        maxScore = score;
        detected = subject;
      }
    }
    return detected;
  };

  // Parser Teks ke Format Kuis
  const handleParseQuiz = () => {
    const text = quizState.rawText;
    if (!text.trim()) return alert("Teks tidak boleh kosong!");

    const blocks = text.split('---').map(b => b.trim()).filter(b => b.length > 0);
    const parsedQuestions = [];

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
        parsedQuestions.push({ q, options: {A: a, B: b, C: c, D: d}, ans, exp });
      }
    });

    if (parsedQuestions.length === 0) {
      alert("Gagal memproses soal. Pastikan format sesuai dengan aturan (Q:, A), B), ANS:, dsb).");
      return;
    }

    const detected = detectSubject(text);
    setQuizState({ ...quizState, questions: parsedQuestions, detectedSubject: detected, mode: 'playing', currentIndex: 0, answers: {} });
  };

  const handleSelectAnswer = (optionKey) => {
    setQuizState({
      ...quizState,
      answers: { ...quizState.answers, [quizState.currentIndex]: optionKey }
    });
  };

  const handleFinishQuiz = () => {
    let score = 0;
    quizState.questions.forEach((q, idx) => {
      if (quizState.answers[idx] === q.ans) score += 1;
    });
    const finalScore = Math.round((score / quizState.questions.length) * 100);
    setQuizState({ ...quizState, mode: 'result', score: finalScore });
  };


  const renderNav = () => (
    <>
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
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
              activeTab === tab.id ? 'bg-blue-600 text-white shadow-md' : 'text-slate-300 hover:bg-slate-700 hover:text-white'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </nav>

      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 flex justify-around p-1 z-50 pb-safe shadow-[0_-4px_10px_-2px_rgba(0,0,0,0.1)]">
        {[
          { id: 'dashboard', icon: <Clock className="w-5 h-5 mb-1" />, label: 'Beranda' },
          { id: 'schedule', icon: <Calendar className="w-5 h-5 mb-1" />, label: 'Jadwal' },
          { id: 'cheatsheet', icon: <BookOpen className="w-5 h-5 mb-1" />, label: 'Materi' },
          { id: 'quiz', icon: <PlayCircle className="w-5 h-5 mb-1" />, label: 'Simulasi' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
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

  const renderDashboard = () => (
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
            <div className="text-3xl font-bold text-slate-800 dark:text-white mr-3">{getProgress()}%</div>
            <div className="flex-1 h-3 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-green-500 transition-all duration-500 ease-out" style={{ width: `${getProgress()}%` }}></div>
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

  const renderSchedule = () => (
    <div className="animate-fadeIn">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 sticky top-0 z-10 backdrop-blur-sm">
          <h2 className="font-semibold text-slate-800 dark:text-white">Timeline Akselerasi (1 - 25 Juni)</h2>
        </div>
        <div className="p-0">
          {tasks.map((task, index) => (
            <div key={index} className={`flex items-start p-4 md:p-5 border-b border-slate-100 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors ${task.status === 'completed' ? 'opacity-60 bg-slate-50 dark:bg-slate-900' : ''}`}>
              <button onClick={() => toggleTaskStatus(index)} className="mt-0.5 mr-3 md:mr-4 p-1 focus:outline-none flex-shrink-0 active:scale-90 transition-transform">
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

  const renderCheatSheet = () => (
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

  const renderQuiz = () => {
    if (quizState.mode === 'import') {
      return (
        <div className="animate-fadeIn space-y-4">
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
            <h3 className="font-bold text-blue-800 dark:text-blue-300 mb-2 flex items-center">
              <FileText className="w-5 h-5 mr-2" /> Format Import (Dari ChatGPT)
            </h3>
            <p className="text-sm text-blue-700 dark:text-blue-400 mb-2">Mintalah ChatGPT untuk membuat soal dengan prompt berikut, lalu paste hasilnya di bawah:</p>
            <div className="bg-white dark:bg-slate-800 p-3 rounded border border-blue-100 dark:border-blue-700 text-xs font-mono text-slate-600 dark:text-slate-300 break-words whitespace-pre-wrap">
              Buatkan 5 soal [Materi Anda]. Gunakan format persis ini, pisahkan dengan tiga strip (---):{'\n'}
              Q: [Pertanyaan]{'\n'}
              A) [Pilihan A]{'\n'}
              B) [Pilihan B]{'\n'}
              C) [Pilihan C]{'\n'}
              D) [Pilihan D]{'\n'}
              ANS: A{'\n'}
              EXP: [Penjelasan]{'\n'}
              ---
            </div>
          </div>
          
          <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Paste Teks Kuis di Sini:
            </label>
            <textarea 
              className="w-full h-48 p-3 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm dark:text-slate-200 mb-4"
              placeholder="Q: Hukum yang berbunyi F = m.a adalah?&#10;A) Newton I&#10;...&#10;ANS: B&#10;EXP: Penjelasan..."
              value={quizState.rawText}
              onChange={(e) => setQuizState({...quizState, rawText: e.target.value})}
            />
            <button 
              onClick={handleParseQuiz}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center transition-colors"
            >
              <Upload className="w-5 h-5 mr-2" /> Proses dan Mulai Simulasi
            </button>
          </div>
        </div>
      );
    }

    if (quizState.mode === 'playing') {
      const q = quizState.questions[quizState.currentIndex];
      const isLast = quizState.currentIndex === quizState.questions.length - 1;

      return (
        <div className="animate-fadeIn">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-5 md:p-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 bg-blue-600 text-white text-[10px] font-bold px-3 py-1 rounded-br-lg z-10 flex items-center">
               <Zap className="w-3 h-3 mr-1"/> AI Detect: {quizState.detectedSubject}
            </div>
            
            <div className="mb-6 mt-4">
              <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                Soal {quizState.currentIndex + 1} dari {quizState.questions.length}
              </span>
              <h3 className="text-lg font-bold text-slate-800 dark:text-white mt-2 leading-relaxed">
                {q.q}
              </h3>
            </div>

            <div className="space-y-3 mb-8">
              {['A', 'B', 'C', 'D'].map(opt => (
                <button
                  key={opt}
                  onClick={() => handleSelectAnswer(opt)}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${
                    quizState.answers[quizState.currentIndex] === opt 
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 font-semibold' 
                    : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <span className="inline-block w-6 font-bold">{opt}.</span> {q.options[opt]}
                </button>
              ))}
            </div>

            <div className="flex justify-between items-center border-t border-slate-100 dark:border-slate-700 pt-4">
              <button 
                onClick={() => setQuizState({...quizState, currentIndex: Math.max(0, quizState.currentIndex - 1)})}
                disabled={quizState.currentIndex === 0}
                className="px-4 py-2 text-slate-600 dark:text-slate-400 disabled:opacity-30 font-medium flex items-center"
              >
                <ChevronLeft className="w-5 h-5 mr-1" /> Prev
              </button>
              
              {isLast ? (
                 <button 
                  onClick={handleFinishQuiz}
                  disabled={Object.keys(quizState.answers).length !== quizState.questions.length}
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Selesai Kuis
                </button>
              ) : (
                <button 
                  onClick={() => setQuizState({...quizState, currentIndex: Math.min(quizState.questions.length - 1, quizState.currentIndex + 1)})}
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

    if (quizState.mode === 'result') {
      return (
        <div className="animate-fadeIn space-y-6">
          <div className="bg-gradient-to-br from-green-500 to-green-700 rounded-2xl p-8 text-center text-white shadow-lg">
            <Award className="w-16 h-16 mx-auto mb-2 text-green-100" />
            <h2 className="text-2xl font-bold mb-1">Skor Akhir Anda</h2>
            <div className="text-6xl font-black">{quizState.score}</div>
            <p className="mt-3 text-green-100 font-medium">Topik: {quizState.detectedSubject}</p>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-slate-800 dark:text-white text-lg">Review Jawaban</h3>
            {quizState.questions.map((q, idx) => {
              const userAns = quizState.answers[idx];
              const isCorrect = userAns === q.ans;
              return (
                <div key={idx} className={`p-4 rounded-xl border ${isCorrect ? 'bg-green-50 dark:bg-green-900/10 border-green-200 dark:border-green-800' : 'bg-red-50 dark:bg-red-900/10 border-red-200 dark:border-red-800'}`}>
                  <div className="flex items-start">
                    {isCorrect ? <Check className="w-6 h-6 text-green-600 mt-0.5 mr-3 flex-shrink-0" /> : <X className="w-6 h-6 text-red-600 mt-0.5 mr-3 flex-shrink-0" />}
                    <div>
                      <p className="font-semibold text-slate-800 dark:text-slate-200 mb-2">{idx+1}. {q.q}</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Jawaban Anda: <span className="font-bold">{userAns} - {q.options[userAns]}</span></p>
                      {!isCorrect && <p className="text-sm text-green-600 dark:text-green-400 mb-2 font-bold">Kunci: {q.ans} - {q.options[q.ans]}</p>}
                      <div className="mt-3 bg-white dark:bg-slate-800 p-3 rounded border border-slate-200 dark:border-slate-700 text-sm text-slate-700 dark:text-slate-300">
                        <strong>Penjelasan:</strong> {q.exp}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <button 
            onClick={() => setQuizState({...quizState, mode: 'import'})}
            className="w-full bg-slate-800 hover:bg-slate-900 dark:bg-slate-700 dark:hover:bg-slate-600 text-white font-bold py-3 rounded-lg"
          >
            Import Soal Lainnya
          </button>
        </div>
      );
    }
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

        {renderNav()}

        <main className="min-h-[500px]">
          {activeTab === 'dashboard' && renderDashboard()}
          {activeTab === 'schedule' && renderSchedule()}
          {activeTab === 'cheatsheet' && renderCheatSheet()}
          {activeTab === 'quiz' && renderQuiz()}
        </main>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fadeIn { animation: fadeIn 0.4s ease-out forwards; }
      `}} />
    </div>
  );
}