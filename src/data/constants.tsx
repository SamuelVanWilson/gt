import {
  Zap,
  Calculator,
  Globe,
  Code,
} from 'lucide-react';
import type { ScheduleTask, TargetItem } from '../types';

// Data Jadwal berdasarkan dokumen strategi
export const scheduleData: ScheduleTask[] = [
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
export const targetData: TargetItem[] = [
  { subject: 'Fisika', bg: 'Kesenjangan Tinggi', min: 'Rumus fundamental (Mekanika & Listrik). 40-50% akurat.', optimal: 'Analisis gaya, termodinamika, fluida. 70% akurat.', icon: <Zap className="w-5 h-5 text-blue-500" /> },
  { subject: 'Matematika', bg: 'Pemahaman Menengah', min: 'Aljabar dasar, Logika, Persamaan Kuadrat. 60% akurat.', optimal: 'Trigonometri lanjut, Geometri ruang. 85-90% akurat.', icon: <Calculator className="w-5 h-5 text-green-500" /> },
  { subject: 'Bahasa Inggris', bg: 'Menengah-Tinggi', min: 'Reading literal & Grammar dasar. 70% akurat.', optimal: 'Vocabulary teknikal & analisis teks. 90% akurat.', icon: <Globe className="w-5 h-5 text-purple-500" /> },
  { subject: 'Dasar TI', bg: 'Keunggulan (RPL/TKJ)', min: 'Baca flowchart linier & konversi biner dasar.', optimal: 'Analisis pseudocode, arsitektur jaringan. 95% akurat.', icon: <Code className="w-5 h-5 text-orange-500" /> },
];
