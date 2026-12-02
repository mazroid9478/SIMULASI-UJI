import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Grid,
  Send,
  X,
} from 'lucide-react';
import { ExamPackage, RandomizedQuestion } from '../types/cbt';
import { formatDuration } from '../utils/cbtEngine';

interface ActiveExamViewProps {
  exam: ExamPackage;
  questions: RandomizedQuestion[];
  studentName: string;
  onSubmit: (selections: Record<string, number | null>, durationSpentSeconds: number) => void;
  onAbort: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'];

export const ActiveExamView: React.FC<ActiveExamViewProps> = ({
  exam,
  questions,
  studentName,
  onSubmit,
  onAbort,
}) => {
  const totalSeconds = exam.durationMinutes * 60;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selections, setSelections] = useState<Record<string, number | null>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [remainingSeconds, setRemainingSeconds] = useState(totalSeconds);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showMobileNav, setShowMobileNav] = useState(false);
  const [hasAutoSubmitted, setHasAutoSubmitted] = useState(false);

  const currentItem = questions[currentIndex];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (remainingSeconds === 0 && !hasAutoSubmitted) {
      setHasAutoSubmitted(true);
      onSubmit(selections, totalSeconds);
    }
  }, [remainingSeconds, hasAutoSubmitted, onSubmit, selections, totalSeconds]);

  // Keyboard shortcuts for desktop efficiency
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (showConfirmModal || showMobileNav) return;
      if (e.key === 'ArrowRight' && currentIndex < questions.length - 1) {
        setCurrentIndex((i) => i + 1);
      } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
        setCurrentIndex((i) => i - 1);
      } else if (currentItem) {
        const keyUpper = e.key.toUpperCase();
        const letterIdx = OPTION_LETTERS.indexOf(keyUpper);
        const numIdx = ['1', '2', '3', '4', '5'].indexOf(e.key);
        const targetIdx = letterIdx >= 0 ? letterIdx : numIdx;
        if (targetIdx >= 0 && targetIdx < currentItem.displayOptions.length) {
          setSelections((prev) => ({ ...prev, [currentItem.question.id]: targetIdx }));
        }
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [currentIndex, questions.length, currentItem, showConfirmModal, showMobileNav]);

  const answeredCount = useMemo(
    () =>
      questions.filter(
        (q) => selections[q.question.id] !== undefined && selections[q.question.id] !== null
      ).length,
    [questions, selections]
  );

  const flaggedCount = useMemo(
    () => questions.filter((q) => flagged[q.question.id]).length,
    [questions, flagged]
  );

  const unansweredCount = questions.length - answeredCount;
  const isLowTime = remainingSeconds <= 120;

  if (!currentItem) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-8 text-center">
        <p className="text-sm text-slate-600 mb-4">Tidak ada soal dalam sesi ujian ini.</p>
        <button
          type="button"
          onClick={onAbort}
          className="px-4 py-2 bg-slate-900 text-white text-sm font-medium rounded-lg cursor-pointer"
        >
          Kembali ke Portal
        </button>
      </div>
    );
  }

  const selectedOption =
    selections[currentItem.question.id] !== undefined ? selections[currentItem.question.id] : null;
  const isFlagged = Boolean(flagged[currentItem.question.id]);

  const handleSelectOption = (optionIndex: number) => {
    setSelections((prev) => ({
      ...prev,
      [currentItem.question.id]: optionIndex,
    }));
  };

  const handleToggleFlag = () => {
    setFlagged((prev) => ({
      ...prev,
      [currentItem.question.id]: !prev[currentItem.question.id],
    }));
  };

  const handleFinalSubmit = () => {
    const spent = Math.max(1, totalSeconds - remainingSeconds);
    onSubmit(selections, spent);
  };

  const renderNavigatorGrid = (onPick?: () => void) => (
    <div className="space-y-4">
      <div className="grid grid-cols-5 gap-2">
        {questions.map((item, idx) => {
          const isCurrent = idx === currentIndex;
          const isAnswered =
            selections[item.question.id] !== undefined && selections[item.question.id] !== null;
          const isQFlagged = Boolean(flagged[item.question.id]);

          let btnClass = 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100';
          if (isCurrent) {
            btnClass = 'bg-sky-600 border-sky-600 text-white font-semibold';
          } else if (isQFlagged) {
            btnClass = 'bg-amber-50 border-amber-300 text-amber-900 font-medium';
          } else if (isAnswered) {
            btnClass = 'bg-sky-50 border-sky-200 text-sky-900 font-medium';
          }

          return (
            <button
              key={item.question.id}
              type="button"
              onClick={() => {
                setCurrentIndex(idx);
                onPick?.();
              }}
              aria-label={`Soal nomor ${idx + 1}`}
              className={`relative h-11 rounded-lg border text-sm tabular-nums transition-colors cursor-pointer flex items-center justify-center ${btnClass}`}
            >
              <span>{idx + 1}</span>
              {isQFlagged && !isCurrent && (
                <Flag className="w-2.5 h-2.5 text-amber-600 absolute top-1 right-1" />
              )}
              {!isQFlagged && isAnswered && !isCurrent && (
                <Check className="w-2.5 h-2.5 text-sky-700 absolute top-1 right-1" />
              )}
            </button>
          );
        })}
      </div>

      <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-xs text-slate-600">
        <div className="flex items-center gap-2">
          <span className="w-3.5 h-3.5 rounded bg-sky-600 inline-block shrink-0" />
          <span>Aktif</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3.5 h-3.5 rounded bg-sky-50 border border-sky-200 inline-block shrink-0" />
          <span>Terjawab ({answeredCount})</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3.5 h-3.5 rounded bg-amber-50 border border-amber-300 inline-block shrink-0" />
          <span>Ragu ({flaggedCount})</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3.5 h-3.5 rounded bg-slate-50 border border-slate-200 inline-block shrink-0" />
          <span>Kosong ({unansweredCount})</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-5 pb-20 lg:pb-6">
      {/* Compact Exam Session Bar */}
      <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 sm:px-6 flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-bold text-slate-900 truncate">{exam.title}</p>
          <p className="text-xs text-slate-500 truncate">
            Peserta: {studentName || 'Siswa'} · Terjawab {answeredCount}/{questions.length}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm font-mono-tabular font-semibold ${
              isLowTime
                ? 'bg-rose-50 border-rose-200 text-rose-700'
                : 'bg-slate-50 border-slate-200 text-slate-900'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>{formatDuration(remainingSeconds)}</span>
          </div>

          <button
            type="button"
            onClick={() => setShowConfirmModal(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] bg-emerald-600 text-white text-xs sm:text-sm font-semibold rounded-lg hover:bg-emerald-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Selesai</span>
          </button>
        </div>
      </div>

      {/* Main 2-Zone Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Question Stage */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-5 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-slate-900 tabular-nums">
                Soal {currentIndex + 1} dari {questions.length}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-sky-700 font-medium">
                {currentItem.indicator?.code || currentItem.question.indicatorCode}
              </span>
              {currentItem.indicator && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{currentItem.indicator.topic}</span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span>{currentItem.question.difficulty}</span>
            </div>

            <button
              type="button"
              onClick={handleToggleFlag}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-lg border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isFlagged
                  ? 'bg-amber-50 border-amber-300 text-amber-900'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Flag className="w-3.5 h-3.5" />
              <span>{isFlagged ? 'Ditandai Ragu' : 'Tandai Ragu-Ragu'}</span>
            </button>
          </div>

          <div className="text-base sm:text-lg text-slate-900 leading-relaxed font-normal">
            {currentItem.question.stem}
          </div>

          <div className="space-y-3" role="radiogroup" aria-label="Pilihan Jawaban">
            {currentItem.displayOptions.map((optText, optIdx) => {
              const isSelected = selectedOption === optIdx;
              const letter = OPTION_LETTERS[optIdx] || String(optIdx + 1);

              return (
                <button
                  key={`${currentItem.question.id}-opt-${optIdx}`}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => handleSelectOption(optIdx)}
                  className={`w-full text-left p-4 min-h-[52px] rounded-xl border transition-colors cursor-pointer flex items-start gap-3.5 ${
                    isSelected
                      ? 'bg-sky-50 border-sky-600 text-slate-900'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-md text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5 ${
                      isSelected
                        ? 'bg-sky-600 text-white'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {letter}
                  </span>
                  <span className="text-sm sm:text-base leading-relaxed">{optText}</span>
                </button>
              );
            })}
          </div>

          {/* Desktop Prev / Next Controls */}
          <div className="hidden lg:flex items-center justify-between pt-4 border-t border-slate-100">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] bg-white border border-slate-200 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Sebelumnya</span>
            </button>

            <span className="text-xs text-slate-400">
              Pintasan: A–D untuk memilih · Panah Kiri/Kanan untuk navigasi
            </span>

            {currentIndex < questions.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] bg-sky-600 text-white text-sm font-semibold rounded-lg hover:bg-sky-700 cursor-pointer"
              >
                <span>Berikutnya</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowConfirmModal(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] bg-emerald-600 text-white text-sm font-semibold rounded-lg hover:bg-emerald-700 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Kumpulkan &amp; Lihat Nilai</span>
              </button>
            )}
          </div>
        </div>

        {/* Desktop Navigator Sidebar */}
        <aside className="hidden lg:block lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6 space-y-4 sticky top-20">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900">Navigasi Nomor Soal</h3>
            <span className="text-xs text-slate-500 tabular-nums">
              {answeredCount}/{questions.length} Terisi
            </span>
          </div>
          {renderNavigatorGrid()}
          <button
            type="button"
            onClick={onAbort}
            className="w-full py-2 text-xs font-medium text-slate-500 hover:text-rose-700 transition-colors cursor-pointer"
          >
            Batalkan Sesi Ujian
          </button>
        </aside>
      </div>

      {/* Compact Mobile Bottom Bar (well under 15% mobile height) */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 bg-white border-t border-slate-200 px-3 py-2 flex items-center justify-between gap-2 z-30">
        <button
          type="button"
          disabled={currentIndex === 0}
          onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
          className="inline-flex items-center justify-center gap-1 px-3 min-h-[44px] bg-slate-100 text-slate-800 text-xs font-medium rounded-lg disabled:opacity-40 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Prev</span>
        </button>

        <button
          type="button"
          onClick={() => setShowMobileNav(true)}
          className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[44px] bg-white border border-slate-200 text-slate-900 text-xs font-semibold rounded-lg cursor-pointer tabular-nums"
        >
          <Grid className="w-4 h-4 text-sky-700" />
          <span>
            Soal {currentIndex + 1}/{questions.length}
          </span>
        </button>

        {currentIndex < questions.length - 1 ? (
          <button
            type="button"
            onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
            className="inline-flex items-center justify-center gap-1 px-3 min-h-[44px] bg-sky-600 text-white text-xs font-semibold rounded-lg cursor-pointer"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setShowConfirmModal(true)}
            className="inline-flex items-center justify-center gap-1 px-3 min-h-[44px] bg-emerald-600 text-white text-xs font-semibold rounded-lg cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Kumpul</span>
          </button>
        )}
      </div>

      {/* Mobile Slide-up Navigator Modal */}
      {showMobileNav && (
        <div className="lg:hidden fixed inset-0 z-50 bg-slate-900/40 flex items-end">
          <div className="bg-white w-full rounded-t-2xl p-5 max-h-[75vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">Daftar Nomor Soal</h3>
              <button
                type="button"
                onClick={() => setShowMobileNav(false)}
                className="p-2 text-slate-500 hover:text-slate-900 cursor-pointer"
                aria-label="Tutup daftar soal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {renderNavigatorGrid(() => setShowMobileNav(false))}
            <button
              type="button"
              onClick={() => {
                setShowMobileNav(false);
                onAbort();
              }}
              className="w-full py-2.5 text-xs font-medium text-rose-700 border border-rose-200 rounded-lg cursor-pointer"
            >
              Batalkan Sesi Ujian
            </button>
          </div>
        </div>
      )}

      {/* Submit Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-xl max-w-md w-full p-6 space-y-5">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-6 h-6 text-sky-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Kumpulkan Jawaban Sekarang?
                </h3>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                  Nilai otomatis, peta penguasaan indikator, letak kesalahan jawaban, dan
                  pembahasan detail akan langsung ditampilkan setelah ujian dikumpulkan.
                </p>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 grid grid-cols-3 gap-2 text-center">
              <div>
                <p className="text-xs text-slate-500">Terjawab</p>
                <p className="text-lg font-bold text-sky-700 tabular-nums">{answeredCount}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Ragu-Ragu</p>
                <p className="text-lg font-bold text-amber-700 tabular-nums">{flaggedCount}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Kosong</p>
                <p className="text-lg font-bold text-slate-700 tabular-nums">{unansweredCount}</p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                className="px-4 py-2.5 min-h-[44px] bg-white border border-slate-200 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-50 cursor-pointer"
              >
                Periksa Lagi
              </button>
              <button
                type="button"
                onClick={handleFinalSubmit}
                className="px-4 py-2.5 min-h-[44px] bg-emerald-600 text-white text-sm font-semibold rounded-lg hover:bg-emerald-700 cursor-pointer"
              >
                Ya, Nilai Sekarang
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
