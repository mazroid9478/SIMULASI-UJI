import React, { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, Search, Trash2, UserCheck, UserX } from 'lucide-react';
import { ExamAttempt, ExamPackage } from '../types/cbt';

interface StudentResetViewProps {
  attempts: ExamAttempt[];
  exams: ExamPackage[];
  onResetAttempts: (attemptIds: string[], summaryLabel: string) => Promise<void>;
}

interface ParsedStudent {
  fullName: string;
  className: string;
}

function parseStudentNameAndClass(raw: string): ParsedStudent {
  const trimmed = raw.trim();
  const match = trimmed.match(/^(.*?)\s*\(([^()]+)\)\s*$/);
  if (match) {
    return {
      fullName: match[1].trim(),
      className: match[2].trim(),
    };
  }
  return {
    fullName: trimmed,
    className: '',
  };
}

export const StudentResetView: React.FC<StudentResetViewProps> = ({
  attempts,
  exams,
  onResetAttempts,
}) => {
  const [nameInput, setNameInput] = useState('');
  const [classInput, setClassInput] = useState('');
  const [selectedExamId, setSelectedExamId] = useState<string>('all');
  const [listSearch, setListSearch] = useState('');
  const [confirmFormReset, setConfirmFormReset] = useState(false);
  const [confirmStudentKey, setConfirmStudentKey] = useState<string | null>(null);
  const [confirmResetAll, setConfirmResetAll] = useState(false);
  const [busy, setBusy] = useState(false);
  const [statusBanner, setStatusBanner] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const groupedStudents = useMemo(() => {
    const map = new Map<
      string,
      {
        key: string;
        displayName: string;
        fullName: string;
        className: string;
        attempts: ExamAttempt[];
        latestIso: string;
        avgScore: number;
      }
    >();

    for (const att of attempts) {
      const key = att.studentName.trim().toLowerCase();
      const parsed = parseStudentNameAndClass(att.studentName);
      const existing = map.get(key);
      if (existing) {
        existing.attempts.push(att);
      } else {
        map.set(key, {
          key,
          displayName: att.studentName,
          fullName: parsed.fullName,
          className: parsed.className,
          attempts: [att],
          latestIso: att.createdAtIso || '',
          avgScore: att.score,
        });
      }
    }

    const list = Array.from(map.values()).map((entry) => {
      const totalScore = entry.attempts.reduce((sum, a) => sum + a.score, 0);
      return {
        ...entry,
        avgScore: Math.round((totalScore / entry.attempts.length) * 10) / 10,
      };
    });

    const q = listSearch.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (item) =>
        item.displayName.toLowerCase().includes(q) ||
        item.fullName.toLowerCase().includes(q) ||
        item.className.toLowerCase().includes(q)
    );
  }, [attempts, listSearch]);

  const matchingFormAttempts = useMemo(() => {
    const nameQ = nameInput.trim().toLowerCase();
    const classQ = classInput.trim().toLowerCase();
    if (!nameQ && !classQ) return [];

    return attempts.filter((att) => {
      if (selectedExamId !== 'all' && att.examId !== selectedExamId) return false;
      const parsed = parseStudentNameAndClass(att.studentName);
      const fullLower = parsed.fullName.toLowerCase();
      const classLower = parsed.className.toLowerCase();
      const rawLower = att.studentName.toLowerCase();

      const matchesName = !nameQ || fullLower.includes(nameQ) || rawLower.includes(nameQ);
      const matchesClass = !classQ || classLower.includes(classQ) || rawLower.includes(classQ);
      return matchesName && matchesClass;
    });
  }, [attempts, nameInput, classInput, selectedExamId]);

  const examOptions = useMemo(() => {
    const map = new Map<string, string>();
    exams.forEach((e) => map.set(e.id, `${e.subject} — ${e.title}`));
    attempts.forEach((a) => {
      if (!map.has(a.examId)) map.set(a.examId, `${a.subject} — ${a.examTitle}`);
    });
    return Array.from(map.entries()).map(([id, label]) => ({ id, label }));
  }, [exams, attempts]);

  const notify = (type: 'success' | 'error', text: string) => {
    setStatusBanner({ type, text });
    window.setTimeout(() => setStatusBanner(null), 5000);
  };

  const executeReset = async (ids: string[], label: string) => {
    if (ids.length === 0) return;
    setBusy(true);
    try {
      await onResetAttempts(ids, label);
      setConfirmFormReset(false);
      setConfirmStudentKey(null);
      setConfirmResetAll(false);
      notify('success', `Berhasil mereset ${ids.length} riwayat ujian untuk ${label}.`);
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Gagal mereset data ujian siswa.');
    } finally {
      setBusy(false);
    }
  };

  const handleSelectStudentToForm = (fullName: string, className: string) => {
    setNameInput(fullName);
    setClassInput(className);
    setConfirmFormReset(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Reset Siswa yang Sudah Mengerjakan Ujian
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Cari atau masukkan Nama Lengkap dan Kelas siswa untuk menghapus riwayat pengerjaan
            ujian sebelumnya sehingga siswa dapat mengerjakan ulang dengan data bersih.
          </p>
        </div>

        {attempts.length > 0 && (
          <div className="shrink-0 self-start sm:self-auto">
            {!confirmResetAll ? (
              <button
                type="button"
                onClick={() => setConfirmResetAll(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] bg-white border border-rose-200 text-rose-700 text-xs sm:text-sm font-semibold rounded-lg hover:bg-rose-50 cursor-pointer whitespace-nowrap"
              >
                <Trash2 className="w-4 h-4" />
                <span>Reset Semua Data Ujian ({attempts.length})</span>
              </button>
            ) : (
              <div className="flex flex-wrap items-center gap-2 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
                <span className="text-xs font-semibold text-rose-900">
                  Hapus seluruh {attempts.length} data?
                </span>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() =>
                    executeReset(
                      attempts.map((a) => a.id),
                      'seluruh siswa'
                    )
                  }
                  className="px-3 py-1.5 bg-rose-600 text-white text-xs font-semibold rounded-md hover:bg-rose-700 disabled:opacity-50 cursor-pointer"
                >
                  {busy ? 'Mereset...' : 'Ya, Hapus Semua'}
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => setConfirmResetAll(false)}
                  className="px-3 py-1.5 bg-white border border-slate-200 text-slate-700 text-xs font-medium rounded-md hover:bg-slate-50 cursor-pointer"
                >
                  Batal
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {statusBanner && (
        <div
          className={`rounded-xl p-4 border text-sm font-medium flex items-center gap-2 ${
            statusBanner.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-rose-50 border-rose-200 text-rose-800'
          }`}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{statusBanner.text}</span>
        </div>
      )}

      {/* Main Split: Reset Form + Student List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Form Reset Siswa */}
        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5 self-start">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Form Reset Ujian Siswa
            </h2>
            <p className="text-xs text-slate-600 mt-1">
              Masukkan Nama Lengkap dan/atau Kelas siswa yang ingin direset riwayat ujiannya.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="reset-student-name"
                className="block text-xs font-medium text-slate-700 mb-1"
              >
                Nama Lengkap Siswa
              </label>
              <input
                id="reset-student-name"
                type="text"
                value={nameInput}
                onChange={(e) => {
                  setNameInput(e.target.value);
                  setConfirmFormReset(false);
                }}
                placeholder="Contoh: agus"
                className="w-full px-3.5 py-2.5 min-h-[42px] text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600"
              />
            </div>

            <div>
              <label
                htmlFor="reset-student-class"
                className="block text-xs font-medium text-slate-700 mb-1"
              >
                Kelas (Opsional)
              </label>
              <input
                id="reset-student-class"
                type="text"
                value={classInput}
                onChange={(e) => {
                  setClassInput(e.target.value);
                  setConfirmFormReset(false);
                }}
                placeholder="Contoh: X-5"
                className="w-full px-3.5 py-2.5 min-h-[42px] text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600"
              />
            </div>

            <div>
              <label
                htmlFor="reset-student-exam"
                className="block text-xs font-medium text-slate-700 mb-1"
              >
                Paket Ujian yang Direset
              </label>
              <select
                id="reset-student-exam"
                value={selectedExamId}
                onChange={(e) => {
                  setSelectedExamId(e.target.value);
                  setConfirmFormReset(false);
                }}
                className="w-full px-3.5 py-2.5 min-h-[42px] text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600"
              >
                <option value="all">Semua Paket Ujian</option>
                {examOptions.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Live Matching Preview */}
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700">Data Pengerjaan yang Cocok</span>
              <span className="font-mono-tabular font-bold text-slate-900">
                {matchingFormAttempts.length} riwayat
              </span>
            </div>

            {!nameInput.trim() && !classInput.trim() ? (
              <p className="text-xs text-slate-500">
                Ketik nama atau kelas siswa, atau klik tombol &ldquo;Pilih ke Form&rdquo; pada
                daftar di samping.
              </p>
            ) : matchingFormAttempts.length === 0 ? (
              <p className="text-xs text-slate-500">
                Tidak ada riwayat pengerjaan ujian yang cocok dengan nama/kelas tersebut.
              </p>
            ) : (
              <ul className="divide-y divide-slate-200 max-h-48 overflow-y-auto text-xs">
                {matchingFormAttempts.map((att) => (
                  <li key={att.id} className="py-2 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-semibold text-slate-900 truncate">{att.studentName}</p>
                      <p className="text-slate-600 truncate">{att.examTitle}</p>
                    </div>
                    <span className="font-mono-tabular font-bold text-slate-800 shrink-0">
                      Skor {att.score}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Action Buttons */}
          {!confirmFormReset ? (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={busy || matchingFormAttempts.length === 0}
                onClick={() => setConfirmFormReset(true)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] bg-rose-600 text-white text-sm font-semibold rounded-lg hover:bg-rose-700 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset Data Ujian Siswa</span>
              </button>
              {(nameInput || classInput) && (
                <button
                  type="button"
                  onClick={() => {
                    setNameInput('');
                    setClassInput('');
                    setSelectedExamId('all');
                    setConfirmFormReset(false);
                  }}
                  className="px-3.5 py-2.5 min-h-[44px] bg-white border border-slate-200 text-slate-700 text-xs font-medium rounded-lg hover:bg-slate-50 cursor-pointer"
                >
                  Bersihkan
                </button>
              )}
            </div>
          ) : (
            <div className="bg-rose-50 border border-rose-200 rounded-lg p-3.5 space-y-3">
              <p className="text-xs font-semibold text-rose-900">
                Yakin reset {matchingFormAttempts.length} riwayat ujian untuk &ldquo;
                {nameInput.trim() || classInput.trim()}&rdquo;?
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={busy}
                  onClick={() =>
                    executeReset(
                      matchingFormAttempts.map((a) => a.id),
                      nameInput.trim() || classInput.trim()
                    )
                  }
                  className="px-3.5 py-2 bg-rose-600 text-white text-xs font-semibold rounded-md hover:bg-rose-700 disabled:opacity-50 cursor-pointer"
                >
                  {busy ? 'Mereset...' : 'Ya, Reset Sekarang'}
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => setConfirmFormReset(false)}
                  className="px-3.5 py-2 bg-white border border-slate-200 text-slate-700 text-xs font-medium rounded-md hover:bg-slate-50 cursor-pointer"
                >
                  Batal
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Right: List of Students Who Have Already Completed Exams */}
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Daftar Siswa yang Sudah Mengerjakan Ujian ({groupedStudents.length})
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                Klik &ldquo;Pilih ke Form&rdquo; untuk memilih paket tertentu atau reset langsung
                seluruh pengerjaan siswa.
              </p>
            </div>
          </div>

          {attempts.length > 0 && (
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={listSearch}
                onChange={(e) => setListSearch(e.target.value)}
                placeholder="Cari nama siswa atau kelas (mis. agus, X-5)..."
                className="w-full pl-10 pr-3.5 py-2.5 min-h-[42px] text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600"
              />
            </div>
          )}

          {groupedStudents.length === 0 ? (
            <div className="border border-dashed border-slate-200 rounded-xl p-10 text-center space-y-2">
              <UserCheck className="w-8 h-8 text-slate-300 mx-auto" />
              <p className="text-sm font-semibold text-slate-700">
                {attempts.length === 0
                  ? 'Belum ada siswa yang menyelesaikan ujian'
                  : 'Tidak ada siswa yang cocok dengan pencarian'}
              </p>
              <p className="text-xs text-slate-500">
                Siswa yang menyelesaikan ujian melalui Portal Siswa akan muncul otomatis di daftar
                ini.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
              {groupedStudents.map((student) => {
                const isConfirming = confirmStudentKey === student.key;
                return (
                  <div
                    key={student.key}
                    className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-bold text-slate-900">
                          {student.fullName}
                        </span>
                        {student.className && (
                          <span className="text-xs font-semibold text-sky-700 bg-sky-50 border border-sky-200 px-2 py-0.5 rounded">
                            Kelas {student.className}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-600 tabular-nums">
                        {student.attempts.length} kali mengerjakan · Rata-rata skor:{' '}
                        <strong className="text-slate-900">{student.avgScore}</strong>
                      </p>
                      <p className="text-xs text-slate-500 truncate">
                        Paket: {Array.from(new Set(student.attempts.map((a) => a.examTitle))).join(', ')}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {!isConfirming ? (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              handleSelectStudentToForm(student.fullName, student.className)
                            }
                            className="px-3 py-2 min-h-[38px] bg-white border border-slate-200 text-slate-700 text-xs font-medium rounded-lg hover:bg-slate-100 cursor-pointer whitespace-nowrap"
                          >
                            Pilih ke Form
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmStudentKey(student.key)}
                            className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold rounded-lg hover:bg-rose-100 cursor-pointer whitespace-nowrap"
                          >
                            <UserX className="w-3.5 h-3.5" />
                            <span>Reset Siswa</span>
                          </button>
                        </>
                      ) : (
                        <div className="flex items-center gap-2 bg-rose-50 border border-rose-200 rounded-lg px-2.5 py-1.5">
                          <span className="text-xs font-medium text-rose-900">
                            Reset {student.attempts.length} data?
                          </span>
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() =>
                              executeReset(
                                student.attempts.map((a) => a.id),
                                student.displayName
                              )
                            }
                            className="px-2.5 py-1 bg-rose-600 text-white text-xs font-semibold rounded hover:bg-rose-700 disabled:opacity-50 cursor-pointer"
                          >
                            Ya
                          </button>
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => setConfirmStudentKey(null)}
                            className="px-2.5 py-1 bg-white border border-slate-200 text-slate-700 text-xs rounded hover:bg-slate-50 cursor-pointer"
                          >
                            Batal
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
