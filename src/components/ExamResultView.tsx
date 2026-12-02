import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  Lightbulb,
  RotateCcw,
  UserX,
  XCircle,
} from 'lucide-react';
import { ExamAttempt } from '../types/cbt';
import { formatDuration } from '../utils/cbtEngine';

interface ExamResultViewProps {
  attempt: ExamAttempt;
  onBackToPortal: () => void;
  onRetakeExam?: (examId: string) => void;
  onResetStudent?: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'];

export const ExamResultView: React.FC<ExamResultViewProps> = ({
  attempt,
  onBackToPortal,
  onRetakeExam,
  onResetStudent,
}) => {
  const [filterMode, setFilterMode] = useState<'all' | 'wrong' | 'correct'>('all');

  const wrongCount = attempt.answers.filter((a) => !a.isCorrect).length;
  const blankCount = attempt.answers.filter((a) => a.selectedIndex === null).length;

  const filteredAnswers = attempt.answers.filter((a) => {
    if (filterMode === 'wrong') return !a.isCorrect;
    if (filterMode === 'correct') return a.isCorrect;
    return true;
  });

  const weakIndicators = attempt.indicatorStats.filter((s) => s.accuracy < attempt.passingScore);

  return (
    <div className="space-y-8">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToPortal}
          className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[44px] bg-white border border-slate-200 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-50 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Daftar Ujian</span>
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          {onResetStudent && (
            <button
              type="button"
              onClick={onResetStudent}
              className="inline-flex items-center gap-2 px-4 py-2 min-h-[44px] bg-white border border-rose-200 text-rose-700 text-sm font-semibold rounded-lg hover:bg-rose-50 cursor-pointer"
            >
              <UserX className="w-4 h-4" />
              <span>Reset Siswa Baru</span>
            </button>
          )}

          {onRetakeExam && (
            <button
              type="button"
              onClick={() => onRetakeExam(attempt.examId)}
              className="inline-flex items-center gap-2 px-4 py-2 min-h-[44px] bg-sky-600 text-white text-sm font-semibold rounded-lg hover:bg-sky-700 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Ujian Ulang (Acak Baru)</span>
            </button>
          )}
        </div>
      </div>

      {/* Score Summary Card */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 pb-6 border-b border-slate-100">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-medium text-sky-700">{attempt.subject}</span>
              <span aria-hidden="true">·</span>
              <span>Peserta: {attempt.studentName}</span>
              <span aria-hidden="true">·</span>
              <span>KKM {attempt.passingScore}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{attempt.examTitle}</h1>
            <div className="pt-1 flex items-center gap-2">
              {attempt.passed ? (
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>LULUS KKM — Kompetensi Terpenuhi</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-rose-700">
                  <AlertTriangle className="w-4 h-4" />
                  <span>BELUM TUNTAS — Perlu Pendalaman Materi</span>
                </span>
              )}
            </div>
          </div>

          <div className="flex items-baseline gap-2 bg-slate-50 border border-slate-200 rounded-xl px-6 py-4 shrink-0">
            <span
              className={`text-4xl sm:text-5xl font-bold font-mono-tabular ${
                attempt.passed ? 'text-emerald-700' : 'text-rose-700'
              }`}
            >
              {attempt.score}
            </span>
            <span className="text-sm text-slate-500 font-medium">/ 100</span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
            <p className="text-xs text-slate-500">Jawaban Benar</p>
            <p className="mt-1 text-xl font-bold text-emerald-700 tabular-nums">
              {attempt.correctCount} / {attempt.totalQuestions}
            </p>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
            <p className="text-xs text-slate-500">Jawaban Salah</p>
            <p className="mt-1 text-xl font-bold text-rose-700 tabular-nums">
              {wrongCount - blankCount}
            </p>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
            <p className="text-xs text-slate-500">Tidak Dijawab</p>
            <p className="mt-1 text-xl font-bold text-slate-700 tabular-nums">{blankCount}</p>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
            <p className="text-xs text-slate-500">Waktu Pengerjaan</p>
            <p className="mt-1 text-xl font-bold text-slate-900 font-mono-tabular inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-slate-400" />
              <span>{formatDuration(attempt.durationSpentSeconds)}</span>
            </p>
          </div>
        </div>
      </section>

      {/* Indicator Mastery Diagnostic */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Peta Penguasaan Per Indikator Kisi-Kisi
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              {weakIndicators.length > 0
                ? `Terdapat ${weakIndicators.length} indikator yang perlu dipelajari ulang.`
                : 'Seluruh indikator pada sesi ujian ini telah dikuasai dengan baik.'}
            </p>
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {attempt.indicatorStats.map((stat) => {
            const isMastered = stat.accuracy >= attempt.passingScore;
            return (
              <div
                key={stat.indicatorId}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-slate-900">{stat.code}</span>
                    <span aria-hidden="true">·</span>
                    <span>{stat.cognitiveLevel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      Benar {stat.correct} dari {stat.total} soal
                    </span>
                  </div>
                  <p className="text-sm font-medium text-slate-800">{stat.topic}</p>
                </div>

                <div className="flex items-center gap-4 sm:w-64 shrink-0">
                  <div className="flex-1 bg-slate-100 h-2.5 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        isMastered ? 'bg-emerald-600' : 'bg-rose-600'
                      }`}
                      style={{ width: `${stat.accuracy}%` }}
                    />
                  </div>
                  <span
                    className={`text-xs font-semibold tabular-nums whitespace-nowrap w-24 text-right ${
                      isMastered ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {stat.accuracy}% · {isMastered ? 'Tuntas' : 'Ulangi'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Detailed Mistake Highlight & Step-by-Step Explanations */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Letak Kesalahan &amp; Pembahasan Detail Soal
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Bandingkan jawaban Anda dengan kunci jawaban serta pahami langkah penyelesaiannya.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setFilterMode('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                filterMode === 'all'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Semua ({attempt.answers.length})
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('wrong')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                filterMode === 'wrong'
                  ? 'bg-white text-rose-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Salah / Kosong ({wrongCount})
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('correct')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                filterMode === 'correct'
                  ? 'bg-white text-emerald-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Benar ({attempt.correctCount})
            </button>
          </div>
        </div>

        {filteredAnswers.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-8 text-center">
            <p className="text-sm text-slate-600">
              Tidak ada soal pada kategori filter ini.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredAnswers.map((ans) => {
              const originalIndex = attempt.answers.findIndex(
                (item) => item.questionId === ans.questionId
              );
              const isBlank = ans.selectedIndex === null;

              return (
                <article
                  key={ans.questionId}
                  className="bg-white border border-slate-200 rounded-xl p-5 sm:p-7 space-y-5"
                >
                  {/* Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-bold text-slate-900 tabular-nums">
                        Nomor {originalIndex + 1}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-sky-700">{ans.indicatorCode}</span>
                      <span aria-hidden="true">·</span>
                      <span>{ans.indicatorTopic}</span>
                      <span aria-hidden="true">·</span>
                      <span>{ans.difficulty}</span>
                    </div>

                    {ans.isCorrect ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>BENAR (+{ans.pointsEarned} Poin)</span>
                      </span>
                    ) : isBlank ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700">
                        <AlertTriangle className="w-4 h-4" />
                        <span>TIDAK DIJAWAB (0 / {ans.maxPoints} Poin)</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700">
                        <XCircle className="w-4 h-4" />
                        <span>SALAH — Letak Kesalahan Terdeteksi (0 / {ans.maxPoints} Poin)</span>
                      </span>
                    )}
                  </div>

                  {/* Question Stem */}
                  <p className="text-base text-slate-900 leading-relaxed">{ans.stem}</p>

                  {/* Options with Mistake vs True Key Markings */}
                  <div className="space-y-2.5">
                    {ans.displayOptions.map((optText, idx) => {
                      const isStudentPick = ans.selectedIndex === idx;
                      const isTrueAnswer = ans.correctIndex === idx;
                      const letter = OPTION_LETTERS[idx] || String(idx + 1);

                      let boxStyle = 'bg-slate-50/70 border-slate-200 text-slate-700';
                      let labelNode: React.ReactNode = null;

                      if (isTrueAnswer) {
                        boxStyle = 'bg-emerald-50/80 border-emerald-300 text-emerald-950';
                        labelNode = (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>
                              {isStudentPick ? 'Jawaban Anda (Benar)' : 'Kunci Jawaban Benar'}
                            </span>
                          </span>
                        );
                      } else if (isStudentPick && !ans.isCorrect) {
                        boxStyle = 'bg-rose-50/80 border-rose-300 text-rose-950';
                        labelNode = (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 shrink-0">
                            <XCircle className="w-3.5 h-3.5" />
                            <span>Jawaban Anda (Salah)</span>
                          </span>
                        );
                      }

                      return (
                        <div
                          key={`${ans.questionId}-rev-${idx}`}
                          className={`p-3.5 rounded-lg border flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${boxStyle}`}
                        >
                          <div className="flex items-start gap-3">
                            <span className="font-mono-tabular text-xs font-bold mt-0.5 shrink-0">
                              {letter}.
                            </span>
                            <span className="text-sm leading-relaxed">{optText}</span>
                          </div>
                          {labelNode}
                        </div>
                      );
                    })}
                  </div>

                  {/* Mistake Spot & Explanation Boxes */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                    {ans.errorTips && (
                      <div className="bg-amber-50/60 border border-amber-200 rounded-lg p-4 space-y-1.5">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900">
                          <Lightbulb className="w-4 h-4 text-amber-700 shrink-0" />
                          <span>Titik Rawan &amp; Letak Kesalahan Umum</span>
                        </div>
                        <p className="text-sm text-amber-950 leading-relaxed">{ans.errorTips}</p>
                      </div>
                    )}

                    <div
                      className={`bg-sky-50/60 border border-sky-200 rounded-lg p-4 space-y-1.5 ${
                        !ans.errorTips ? 'md:col-span-2' : ''
                      }`}
                    >
                      <div className="flex items-center gap-1.5 text-xs font-bold text-sky-900">
                        <BookOpen className="w-4 h-4 text-sky-700 shrink-0" />
                        <span>Pembahasan Lengkap</span>
                      </div>
                      <p className="text-sm text-slate-800 leading-relaxed">{ans.explanation}</p>
                    </div>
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
