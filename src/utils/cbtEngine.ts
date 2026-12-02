import {
  AnswerRecord,
  ExamAttempt,
  ExamPackage,
  Indicator,
  IndicatorStat,
  Question,
  RandomizedQuestion,
} from '../types/cbt';

export function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function sanitizeId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  const ts = Date.now().toString(36);
  const cleanPrefix = prefix.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 24);
  return `${cleanPrefix}-${ts}-${rand}`;
}

/**
 * Builds a randomized exam session honoring indicator quotas (targetCount)
 * and exam-level questionCount, plus optional question and option shuffling.
 */
export function buildRandomizedExam(
  exam: ExamPackage,
  indicators: Indicator[],
  questions: Question[]
): RandomizedQuestion[] {
  const examIndicators = indicators.filter((ind) => ind.examId === exam.id);
  const examQuestions = questions.filter((q) => q.examId === exam.id);

  const indicatorMap = new Map<string, Indicator>();
  examIndicators.forEach((ind) => indicatorMap.set(ind.id, ind));

  let selectedQuestions: Question[] = [];

  if (examIndicators.length > 0) {
    const usedIds = new Set<string>();
    for (const ind of examIndicators) {
      const pool = examQuestions.filter((q) => q.indicatorId === ind.id);
      const orderedPool = exam.shuffleQuestions ? shuffleArray(pool) : pool;
      const take = orderedPool.slice(0, Math.max(1, ind.targetCount));
      take.forEach((q) => {
        selectedQuestions.push(q);
        usedIds.add(q.id);
      });
    }

    // Top up if exam.questionCount > selected so far
    if (selectedQuestions.length < exam.questionCount) {
      const remaining = examQuestions.filter((q) => !usedIds.has(q.id));
      const extraPool = exam.shuffleQuestions ? shuffleArray(remaining) : remaining;
      selectedQuestions = [
        ...selectedQuestions,
        ...extraPool.slice(0, exam.questionCount - selectedQuestions.length),
      ];
    }

    if (selectedQuestions.length > exam.questionCount) {
      selectedQuestions = selectedQuestions.slice(0, exam.questionCount);
    }
  } else {
    const pool = exam.shuffleQuestions ? shuffleArray(examQuestions) : examQuestions;
    selectedQuestions = pool.slice(0, exam.questionCount);
  }

  if (exam.shuffleQuestions) {
    selectedQuestions = shuffleArray(selectedQuestions);
  }

  return selectedQuestions.map((q) => {
    const optionIndices = q.options.map((_, idx) => idx);
    const shuffledIndices = exam.shuffleOptions ? shuffleArray(optionIndices) : optionIndices;
    const displayOptions = shuffledIndices.map((origIdx) => q.options[origIdx]);
    const displayCorrectIndex = shuffledIndices.indexOf(q.correctIndex);

    return {
      question: q,
      indicator: indicatorMap.get(q.indicatorId),
      displayOptions,
      displayCorrectIndex: displayCorrectIndex >= 0 ? displayCorrectIndex : 0,
      optionMap: shuffledIndices,
    };
  });
}

export function gradeAttempt(params: {
  exam: ExamPackage;
  randomizedQuestions: RandomizedQuestion[];
  selections: Record<string, number | null>;
  studentId: string;
  studentName: string;
  durationSpentSeconds: number;
}): ExamAttempt {
  const { exam, randomizedQuestions, selections, studentId, studentName, durationSpentSeconds } =
    params;

  let totalMaxPoints = 0;
  let totalEarnedPoints = 0;
  let correctCount = 0;

  const indicatorBucket = new Map<
    string,
    { code: string; topic: string; cognitiveLevel: string; correct: number; total: number }
  >();

  const answers: AnswerRecord[] = randomizedQuestions.map((rq) => {
    const { question, indicator, displayOptions, displayCorrectIndex } = rq;
    const selectedIndex =
      selections[question.id] !== undefined ? selections[question.id] : null;
    const isCorrect = selectedIndex !== null && selectedIndex === displayCorrectIndex;
    const maxPoints = Math.max(1, question.points || 10);
    const pointsEarned = isCorrect ? maxPoints : 0;

    totalMaxPoints += maxPoints;
    totalEarnedPoints += pointsEarned;
    if (isCorrect) correctCount += 1;

    const indId = question.indicatorId || 'general';
    const indCode = indicator?.code || question.indicatorCode || 'UMUM';
    const indTopic = indicator?.topic || 'Materi Umum';
    const indLevel = indicator?.cognitiveLevel || 'L2 (Penerapan)';

    const prev = indicatorBucket.get(indId) || {
      code: indCode,
      topic: indTopic,
      cognitiveLevel: indLevel,
      correct: 0,
      total: 0,
    };
    prev.total += 1;
    if (isCorrect) prev.correct += 1;
    indicatorBucket.set(indId, prev);

    return {
      questionId: question.id,
      indicatorId: indId,
      indicatorCode: indCode,
      indicatorTopic: indTopic,
      stem: question.stem,
      displayOptions,
      selectedIndex,
      correctIndex: displayCorrectIndex,
      isCorrect,
      pointsEarned,
      maxPoints,
      explanation: question.explanation,
      errorTips: question.errorTips || '',
      difficulty: question.difficulty,
    };
  });

  const score =
    totalMaxPoints > 0 ? Math.round((totalEarnedPoints / totalMaxPoints) * 1000) / 10 : 0;
  const passed = score >= exam.passingScore;

  const indicatorStats: IndicatorStat[] = Array.from(indicatorBucket.entries()).map(
    ([indicatorId, stat]) => ({
      indicatorId,
      code: stat.code,
      topic: stat.topic,
      cognitiveLevel: stat.cognitiveLevel,
      correct: stat.correct,
      total: stat.total,
      accuracy: stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0,
    })
  );

  return {
    id: sanitizeId('attempt'),
    examId: exam.id,
    examTitle: exam.title.slice(0, 140),
    subject: exam.subject.slice(0, 80),
    studentId,
    studentName: studentName.slice(0, 100) || 'Siswa',
    score,
    correctCount,
    totalQuestions: randomizedQuestions.length,
    passingScore: exam.passingScore,
    passed,
    durationSpentSeconds: Math.max(0, Math.round(durationSpentSeconds)),
    status: 'completed',
    answers,
    indicatorStats,
    createdAtIso: new Date().toISOString(),
  };
}

export function formatDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
