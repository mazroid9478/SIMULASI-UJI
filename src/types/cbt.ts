export type CognitiveLevel = 'L1 (Pemahaman)' | 'L2 (Penerapan)' | 'L3 (Penalaran)';
export type DifficultyLevel = 'Mudah' | 'Sedang' | 'Sulit';

export interface ExamPackage {
  id: string;
  title: string;
  subject: string;
  description: string;
  durationMinutes: number;
  passingScore: number;
  questionCount: number;
  shuffleQuestions: boolean;
  shuffleOptions: boolean;
  isPublished: boolean;
  authorId: string;
  authorName: string;
  createdAt?: unknown;
  updatedAt?: unknown;
  isBuiltIn?: boolean;
}

export interface Indicator {
  id: string;
  examId: string;
  code: string;
  topic: string;
  description: string;
  cognitiveLevel: CognitiveLevel;
  targetCount: number;
  isPublished: boolean;
  authorId: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface Question {
  id: string;
  examId: string;
  indicatorId: string;
  indicatorCode: string;
  stem: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  errorTips: string;
  difficulty: DifficultyLevel;
  points: number;
  isPublished: boolean;
  authorId: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface RandomizedQuestion {
  question: Question;
  indicator?: Indicator;
  /** Shuffled option texts displayed to the student */
  displayOptions: string[];
  /** Index in displayOptions that corresponds to the correct answer */
  displayCorrectIndex: number;
  /** Maps display index -> original option index */
  optionMap: number[];
}

export interface AnswerRecord {
  questionId: string;
  indicatorId: string;
  indicatorCode: string;
  indicatorTopic: string;
  stem: string;
  displayOptions: string[];
  selectedIndex: number | null;
  correctIndex: number;
  isCorrect: boolean;
  pointsEarned: number;
  maxPoints: number;
  explanation: string;
  errorTips: string;
  difficulty: DifficultyLevel;
}

export interface IndicatorStat {
  indicatorId: string;
  code: string;
  topic: string;
  cognitiveLevel: string;
  correct: number;
  total: number;
  accuracy: number;
}

export interface ExamAttempt {
  id: string;
  examId: string;
  examTitle: string;
  subject: string;
  studentId: string;
  studentName: string;
  score: number;
  correctCount: number;
  totalQuestions: number;
  passingScore: number;
  passed: boolean;
  durationSpentSeconds: number;
  status: 'completed';
  answers: AnswerRecord[];
  indicatorStats: IndicatorStat[];
  createdAt?: unknown;
  createdAtIso?: string;
}

export type PortalMode = 'student' | 'admin';
export type StudentTab = 'ujian';
export type AdminTab = 'bank-soal' | 'riwayat-nilai' | 'reset-siswa' | 'pratinjau' | 'panduan';
export type AppTab = StudentTab | AdminTab;

