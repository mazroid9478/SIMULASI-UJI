import React, { useMemo, useState } from 'react';
import { CheckCircle2, Clock, Download, Eye, RotateCcw, Search, Trash2, XCircle } from 'lucide-react';
import { ExamAttempt } from '../types/cbt';
import { formatDuration } from '../utils/cbtEngine';

interface HistoryViewProps {
  attempts: ExamAttempt[];
  isSignedIn: boolean;
  isAdminView?: boolean;
  onViewAttempt: (attempt: ExamAttempt) => void;
  onDeleteAttempt: (attemptId: string) => void;
  onOpenResetStudents?: () => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  attempts,
  isSignedIn,
  isAdminView = false,
  onViewAttempt,
  onDeleteAttempt,
  onOpenResetStudents,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'passed' | 'failed'>('all');

  const filteredAttempts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return attempts.filter((att) => {
      if (statusFilter === 'passed' && !att.passed) return false;
      if (statusFilter === 'failed' && att.passed) return false;
      if (!q) return true;
      return (
        att.studentName.toLowerCase().includes(q) ||
        att.examTitle.toLowerCase().includes(q) ||
        att.subject.toLowerCase().includes(q)
      );
    });
  }, [attempts, searchQuery, statusFilter]);

  const stats = useMemo(() => {
    if (attempts.length === 0) return { total: 0, avg: 0, passRate: 0 };
    const total = attempts.length;
    const avg = Math.round((attempts.reduce((s, a) => s + a.score, 0) / total) * 10) / 10;
    const passedCount = attempts.filter((a) => a.passed).length;
    const passRate = Math.round((passedCount / total) * 100);
    return { total, avg, passRate };
  }, [attempts]);

  const handleExportCsv = () => {
    const headers = [
      'Nama Siswa',
      'Mata Pelajaran',
      'Paket Ujian',
      'Skor',
      'Benar',
      'Total Soal',
      'KKM',
      'Status',
      'Durasi (Detik)',
      'Waktu Selesai',
    ];
    const escape = (val: unknown) => `"${String(val ?? '').replace(/"/g, '""')}"`;
    const rows = filteredAttempts.map((a) => [
      escape(a.studentName),
      escape(a.subject),
      escape(a.examTitle),
      a.score,
      a.correctCount,
      a.totalQuestions,
      a.passingScore,
      escape(a.passed ? 'Lulus KKM' : 'Belum Tuntas'),
      a.durationSpentSeconds,
      escape(a.createdAtIso || ''),
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `rekap-nilai-siswa-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {isAdminView ? 'Rekap Nilai Seluruh Siswa' : 'Riwayat Nilai & Pembahasan'}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            {isAdminView
              ? 'Pantau hasil ujian seluruh siswa yang masuk ke Firestore, periksa letak kesalahan jawaban, atau ekspor nilai ke CSV.'
              : isSignedIn
                ? 'Riwayat pengerjaan ujian Anda tersimpan otomatis di cloud dan dapat dibuka kembali kapan saja.'
                : 'Riwayat pengerjaan ujian Anda tersimpan otomatis di perangkat ini dan nilai langsung dikirim ke rekap Admin.'}
          </p>
        </div>

        {isAdminView && (
          <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto shrink-0">
            {onOpenResetStudents && (
              <button
                type="button"
                onClick={onOpenResetStudents}
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] bg-white border border-rose-200 text-rose-700 text-sm font-semibold rounded-lg hover:bg-rose-50 cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset Siswa</span>
              </button>
            )}
            {filteredAttempts.length > 0 && (
              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] bg-white border border-slate-200 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4" />
                <span>Ekspor CSV Nilai</span>
              </button>
            )}
          </div>
        )}
      </div>

      {isAdminView && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <p className="text-xs font-medium text-slate-500">Total Pengerjaan Masuk</p>
            <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">{stats.total}</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <p className="text-xs font-medium text-slate-500">Rata-Rata Nilai Siswa</p>
            <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">{stats.avg}</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <p className="text-xs font-medium text-slate-500">Ketuntasan KKM</p>
            <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">{stats.passRate}%</p>
          </div>
        </div>
      )}

      {isAdminView && attempts.length > 0 && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama siswa atau paket ujian..."
              className="w-full pl-10 pr-3.5 py-2.5 min-h-[42px] text-sm bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600"
            />
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start sm:self-auto">
            {(
              [
                { id: 'all', label: 'Semua' },
                { id: 'passed', label: 'Lulus KKM' },
                { id: 'failed', label: 'Belum Tuntas' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setStatusFilter(opt.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  statusFilter === opt.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {filteredAttempts.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-2">
          <p className="text-base font-semibold text-slate-800">
            {attempts.length === 0
              ? 'Belum ada riwayat ujian'
              : 'Tidak ada hasil yang cocok dengan filter'}
          </p>
          <p className="text-sm text-slate-500">
            {isAdminView
              ? 'Hasil ujian siswa yang login di Portal Siswa akan otomatis muncul di halaman ini.'
              : 'Selesaikan satu paket ujian CBT untuk melihat nilai otomatis dan pembahasan detail di halaman ini.'}
          </p>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100 overflow-hidden">
          {filteredAttempts.map((att) => {
            const dateLabel = att.createdAtIso
              ? new Date(att.createdAtIso).toLocaleString('id-ID', {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })
              : 'Baru saja';

            return (
              <div
                key={att.id}
                className="p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50/60 transition-colors"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-medium text-sky-700">{att.subject}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-slate-700">{att.studentName}</span>
                    <span aria-hidden="true">·</span>
                    <span>{dateLabel}</span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 truncate">{att.examTitle}</h3>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
                    <span className="tabular-nums">
                      Benar {att.correctCount} / {att.totalQuestions} soal
                    </span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      {formatDuration(att.durationSpentSeconds)}
                    </span>
                    {att.passed ? (
                      <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Lulus KKM ({att.passingScore})
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 font-semibold text-rose-700">
                        <XCircle className="w-3.5 h-3.5" />
                        Belum Tuntas (KKM {att.passingScore})
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <div className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-center min-w-[78px]">
                    <span className="block text-[11px] text-slate-500">Skor</span>
                    <span
                      className={`text-lg font-bold font-mono-tabular ${
                        att.passed ? 'text-emerald-700' : 'text-rose-700'
                      }`}
                    >
                      {att.score}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onViewAttempt(att)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] bg-sky-600 text-white text-xs sm:text-sm font-semibold rounded-lg hover:bg-sky-700 cursor-pointer whitespace-nowrap"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Buka Pembahasan</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onDeleteAttempt(att.id)}
                    aria-label="Hapus riwayat ujian"
                    className="p-2.5 min-h-[44px] min-w-[44px] border border-slate-200 text-slate-500 hover:text-rose-700 hover:border-rose-200 rounded-lg transition-colors cursor-pointer flex items-center justify-center"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

