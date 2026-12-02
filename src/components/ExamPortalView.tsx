import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Clock,
  Edit3,
  FileSpreadsheet,
  Layers,
  Play,
  RotateCcw,
  Shuffle,
  Target,
  UserCheck,
} from 'lucide-react';
import { INFORMATIKA_X_KISI_KISI } from '../data/seedBank';
import { ExamAttempt, ExamPackage, Indicator, Question } from '../types/cbt';

interface ExamPortalViewProps {
  exams: ExamPackage[];
  indicators: Indicator[];
  questions: Question[];
  attempts: ExamAttempt[];
  studentFullName: string;
  studentClass: string;
  isIdentitySaved: boolean;
  focusIdentityTrigger?: number;
  isPreviewMode?: boolean;
  onSaveIdentity: (fullName: string, className: string) => void;
  onEditIdentity: () => void;
  onResetIdentity?: () => void;
  onStartExam: (exam: ExamPackage) => void;
  onGoToBankSoal?: () => void;
}

export const ExamPortalView: React.FC<ExamPortalViewProps> = ({
  exams,
  indicators,
  questions,
  attempts,
  studentFullName,
  studentClass,
  isIdentitySaved,
  focusIdentityTrigger = 0,
  isPreviewMode = false,
  onSaveIdentity,
  onEditIdentity,
  onResetIdentity,
  onStartExam,
  onGoToBankSoal,
}) => {
  const [expandedExamId, setExpandedExamId] = useState<string | null>(null);
  const [showKisiKisiMatrix, setShowKisiKisiMatrix] = useState(false);
  const [subjectFilter, setSubjectFilter] = useState<string>('Semua');
  const [imgFailed, setImgFailed] = useState(false);

  const [draftFullName, setDraftFullName] = useState(studentFullName);
  const [draftClass, setDraftClass] = useState(studentClass);
  const [identityError, setIdentityError] = useState<string | null>(null);
  const fullNameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setDraftFullName(studentFullName);
    setDraftClass(studentClass);
  }, [studentFullName, studentClass]);

  useEffect(() => {
    if (focusIdentityTrigger > 0) {
      fullNameInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.setTimeout(() => fullNameInputRef.current?.focus(), 200);
    }
  }, [focusIdentityTrigger]);

  const handleSubmitIdentity = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = draftFullName.trim();
    const cleanClass = draftClass.trim();
    if (cleanName.length < 2) {
      setIdentityError('Nama lengkap minimal 2 karakter.');
      fullNameInputRef.current?.focus();
      return;
    }
    if (cleanClass.length < 1) {
      setIdentityError('Kelas wajib diisi (contoh: X-1 atau X PPLG 1).');
      return;
    }
    setIdentityError(null);
    onSaveIdentity(cleanName, cleanClass);
  };

  const handleTryStartExam = (exam: ExamPackage) => {
    if (!isPreviewMode && !isIdentitySaved) {
      const cleanName = draftFullName.trim();
      const cleanClass = draftClass.trim();
      if (cleanName.length >= 2 && cleanClass.length >= 1) {
        setIdentityError(null);
        onSaveIdentity(cleanName, cleanClass);
        onStartExam(exam);
        return;
      }
      setIdentityError('Silakan isi Nama Lengkap dan Kelas terlebih dahulu sebelum memulai ujian.');
      fullNameInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.setTimeout(() => fullNameInputRef.current?.focus(), 200);
      return;
    }
    onStartExam(exam);
  };

  const subjects = ['Semua', ...Array.from(new Set(exams.map((e) => e.subject)))];
  const filteredExams =
    subjectFilter === 'Semua' ? exams : exams.filter((e) => e.subject === subjectFilter);

  const uniqueIndicatorsCount = indicators.filter((i) => !i.id.includes('__')).length;
  const uniqueQuestionsCount = questions.filter((q) => !q.id.includes('__')).length;

  const avgScore =
    attempts.length > 0
      ? Math.round(
          (attempts.reduce((acc, a) => acc + a.score, 0) / attempts.length) * 10
        ) / 10
      : 0;

  return (
    <div className="space-y-10">
      {/* Hero Split Section */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <p className="text-xs font-medium tracking-wide text-sky-700">
                Asesmen Sumatif Akhir Semester (ASAS) · Informatika Kelas X Semester 1
              </p>
              {isPreviewMode && (
                <>
                  <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance leading-tight">
                    CBT Ujian Online Informatika Kelas X Berbasis Kisi-Kisi Resmi
                  </h1>
                  <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
                    Dirancang khusus sesuai kisi-kisi KD 1.1 hingga KD 5.1 dengan randomisasi soal
                    otomatis per indikator, penilaian instan, deteksi letak kesalahan jawaban,
                    serta pembahasan detail.
                  </p>
                </>
              )}
            </div>

            <div className="space-y-4 pt-2">
              {!isPreviewMode && (
                isIdentitySaved ? (
                  <div className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 text-sm">
                      <UserCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span className="text-slate-700">
                        Peserta: <strong className="text-slate-900">{studentFullName}</strong>{' '}
                        <span aria-hidden="true">·</span>{' '}
                        <span className="font-medium text-sky-700">Kelas {studentClass}</span>
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={onEditIdentity}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-slate-900 underline cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Ganti Nama / Kelas</span>
                      </button>
                      {onResetIdentity && (
                        <button
                          type="button"
                          onClick={() => {
                            setDraftFullName('');
                            setDraftClass('');
                            setIdentityError(null);
                            onResetIdentity();
                          }}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-white border border-rose-200 text-rose-700 text-xs font-semibold rounded-md hover:bg-rose-50 cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Reset Siswa</span>
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmitIdentity}
                    className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3.5"
                  >
                    <p className="text-xs font-semibold text-slate-800">
                      Form Masuk Siswa (Isi Nama Lengkap &amp; Kelas)
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                      <div className="sm:col-span-7">
                        <label
                          htmlFor="student-fullname"
                          className="block text-xs font-medium text-slate-600 mb-1"
                        >
                          Nama Lengkap Siswa
                        </label>
                        <input
                          ref={fullNameInputRef}
                          id="student-fullname"
                          type="text"
                          required
                          value={draftFullName}
                          onChange={(e) => {
                            setDraftFullName(e.target.value);
                            if (identityError) setIdentityError(null);
                          }}
                          placeholder="Contoh: Ahmad Fauzan"
                          maxLength={60}
                          className="w-full px-3.5 py-2.5 min-h-[42px] text-sm bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600"
                        />
                      </div>
                      <div className="sm:col-span-5">
                        <label
                          htmlFor="student-class"
                          className="block text-xs font-medium text-slate-600 mb-1"
                        >
                          Kelas
                        </label>
                        <input
                          id="student-class"
                          type="text"
                          required
                          value={draftClass}
                          onChange={(e) => {
                            setDraftClass(e.target.value);
                            if (identityError) setIdentityError(null);
                          }}
                          placeholder="Contoh: X-1"
                          maxLength={30}
                          className="w-full px-3.5 py-2.5 min-h-[42px] text-sm bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600"
                        />
                      </div>
                    </div>

                    {identityError && (
                      <p className="text-xs font-medium text-rose-700">{identityError}</p>
                    )}

                    <div className="flex flex-wrap items-center justify-end gap-2">
                      {onResetIdentity &&
                        (draftFullName.trim().length > 0 ||
                          draftClass.trim().length > 0 ||
                          attempts.length > 0) && (
                          <button
                            type="button"
                            onClick={() => {
                              setDraftFullName('');
                              setDraftClass('');
                              setIdentityError(null);
                              onResetIdentity();
                            }}
                            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 min-h-[42px] bg-white border border-rose-200 text-rose-700 text-xs sm:text-sm font-semibold rounded-lg hover:bg-rose-50 transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>Reset Siswa</span>
                          </button>
                        )}
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] bg-slate-900 text-white text-xs sm:text-sm font-semibold rounded-lg hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <UserCheck className="w-4 h-4" />
                        <span>Masuk dengan Data Ini</span>
                      </button>
                    </div>
                  </form>
                )
              )}

              <div className="flex flex-wrap items-center gap-3">
                {filteredExams[0] && (
                  <button
                    type="button"
                    onClick={() => handleTryStartExam(filteredExams[0])}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] bg-sky-600 text-white text-sm font-semibold rounded-lg hover:bg-sky-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Play className="w-4 h-4" />
                    <span>Mulai Simulasi ASAS</span>
                  </button>
                )}
                <button
                  type="button"
                  disabled={!filteredExams[0]}
                  onClick={() => setShowKisiKisiMatrix((v) => !v)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] bg-white border border-slate-200 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <FileSpreadsheet className="w-4 h-4" />
                  <span>{showKisiKisiMatrix ? 'Tutup Kisi-Kisi' : 'Tabel Kisi-Kisi ASAS'}</span>
                </button>
                {onGoToBankSoal && (
                  <button
                    type="button"
                    onClick={onGoToBankSoal}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] bg-slate-100 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Layers className="w-4 h-4" />
                    <span>Kelola Bank Soal</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[220px] lg:min-h-full bg-slate-100 border-t lg:border-t-0 lg:border-l border-slate-200">
            {!imgFailed ? (
              <img
                src="/src/assets/images/hero_cbt_assessment_1796189389440.jpg"
                alt="Ilustrasi instrumen pengukuran akademik dan kisi-kisi Informatika Kelas X"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover lg:absolute lg:inset-0"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-slate-100 text-slate-600">
                <BookOpen className="w-10 h-10 text-sky-700 mb-3" />
                <p className="text-sm font-medium text-slate-800">
                  ASAS Informatika Kelas X Semester 1
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4-Column Summary Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">Paket Ujian Informatika</p>
          <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">{exams.length}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">Indikator Kisi-Kisi ASAS</p>
          <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">
            {uniqueIndicatorsCount}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">Bank Soal Terverifikasi</p>
          <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">
            {uniqueQuestionsCount}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">Rata-Rata Nilai Anda</p>
          <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">
            {attempts.length > 0 ? `${avgScore}` : '—'}
          </p>
        </div>
      </section>

      {/* Official Kisi-Kisi Matrix Table (Collapsible) */}
      {showKisiKisiMatrix && (
        <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Matriks Kisi-Kisi ASAS Informatika Kelas X (Semester 1 · Wajib)
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                Pemetaan Kompetensi Dasar, Materi Pokok, IPK, dan Indikator Soal sesuai dokumen
                kisi-kisi resmi.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-lg">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-700">
                  <th className="py-3 px-4 font-semibold">Kompetensi Dasar</th>
                  <th className="py-3 px-4 font-semibold">Materi</th>
                  <th className="py-3 px-4 font-semibold">Indikator Pencapaian Kompetensi</th>
                  <th className="py-3 px-4 font-semibold">Indikator Soal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {INFORMATIKA_X_KISI_KISI.map((row) => (
                  <tr key={row.kd} className="align-top">
                    <td className="py-3 px-4 font-semibold text-slate-900">{row.kd}</td>
                    <td className="py-3 px-4">{row.materi}</td>
                    <td className="py-3 px-4">{row.ipk}</td>
                    <td className="py-3 px-4">
                      <ul className="list-disc pl-4 space-y-1">
                        {row.indikatorSoal.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Exam List Section */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Paket Ujian &amp; Latihan Per KD Informatika Kelas X
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Pilih simulasi penuh ASAS (seluruh KD 1.1–5.1) atau latihan fokus per Kompetensi
              Dasar.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start sm:self-auto overflow-x-auto max-w-full">
            {subjects.map((subj) => (
              <button
                key={subj}
                type="button"
                onClick={() => setSubjectFilter(subj)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  subjectFilter === subj
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {subj}
              </button>
            ))}
          </div>
        </div>

        {filteredExams.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
            <p className="text-sm text-slate-600">
              Belum ada paket ujian pada mata pelajaran ini.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredExams.map((exam) => {
              const examIndicators = indicators.filter((i) => i.examId === exam.id);
              const examQuestions = questions.filter((q) => q.examId === exam.id);
              const isExpanded = expandedExamId === exam.id;
              const actualQuestionCount = Math.min(exam.questionCount, examQuestions.length);
              const latestAttempt = !isPreviewMode
                ? attempts.find((a) => a.examId === exam.id)
                : undefined;

              return (
                <article
                  key={exam.id}
                  className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-medium text-sky-700">{exam.subject}</span>
                      <span aria-hidden="true">·</span>
                      <span>{examIndicators.length} Indikator</span>
                      <span aria-hidden="true">·</span>
                      <span>KKM {exam.passingScore}</span>
                      {latestAttempt && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-emerald-700 tabular-nums">
                            Sudah Dikerjakan (Skor {latestAttempt.score})
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 leading-snug">
                      {exam.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed">{exam.description}</p>

                    <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-600 border-t border-slate-100">
                      <span className="inline-flex items-center gap-1.5 tabular-nums">
                        <Target className="w-3.5 h-3.5 text-slate-400" />
                        {actualQuestionCount} dari {examQuestions.length} Soal Bank
                      </span>
                      <span className="inline-flex items-center gap-1.5 tabular-nums">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {exam.durationMinutes} Menit
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Shuffle className="w-3.5 h-3.5 text-slate-400" />
                        {exam.shuffleQuestions ? 'Acak Soal' : 'Urutan Tetap'}
                        {exam.shuffleOptions ? ' & Acak Opsi' : ''}
                      </span>
                    </div>

                    {isExpanded && (
                      <div className="mt-4 pt-4 border-t border-slate-200 space-y-2.5">
                        <p className="text-xs font-semibold text-slate-700">
                          Kisi-Kisi Indikator Kompetensi
                        </p>
                        {examIndicators.length === 0 ? (
                          <p className="text-xs text-slate-500">
                            Belum ada indikator terdaftar.
                          </p>
                        ) : (
                          <div className="divide-y divide-slate-100">
                            {examIndicators.map((ind) => (
                              <div key={ind.id} className="py-2 text-xs space-y-0.5">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="font-semibold text-slate-800">
                                    {ind.code} — {ind.topic}
                                  </span>
                                  <span className="text-slate-500 whitespace-nowrap shrink-0 tabular-nums">
                                    {ind.cognitiveLevel} · {ind.targetCount} Soal
                                  </span>
                                </div>
                                <p className="text-slate-600 leading-relaxed">{ind.description}</p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setExpandedExamId(isExpanded ? null : exam.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] text-xs font-medium text-slate-700 hover:text-slate-900 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {isExpanded ? (
                        <>
                          <ChevronUp className="w-4 h-4" />
                          <span>Tutup Kisi-Kisi</span>
                        </>
                      ) : (
                        <>
                          <ChevronDown className="w-4 h-4" />
                          <span>Lihat Kisi-Kisi ({examIndicators.length})</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      disabled={examQuestions.length === 0}
                      onClick={() => handleTryStartExam(exam)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] bg-sky-600 text-white text-sm font-semibold rounded-lg hover:bg-sky-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Kerjakan Ujian</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
