import { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { SEED_EXAMS, SEED_INDICATORS, SEED_QUESTIONS } from '../data/seedBank';
import { ADMIN_EMAIL, db, handleFirestoreError, OperationType } from '../firebase';
import { ExamAttempt, ExamPackage, Indicator, PortalMode, Question } from '../types/cbt';
import { sanitizeId } from '../utils/cbtEngine';

export function isAdminUser(user: User | null): boolean {
  return Boolean(user && user.emailVerified && user.email === ADMIN_EMAIL);
}

export function subscribeExams(
  user: User | null,
  scope: PortalMode,
  onData: (exams: ExamPackage[]) => void
): () => void {
  const path = 'exams';
  const ref = collection(db, path);
  const q =
    scope === 'admin' && isAdminUser(user)
      ? query(ref)
      : query(ref, where('isPublished', '==', true));

  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => d.data() as ExamPackage);
      onData(list);
    },
    (error) => handleFirestoreError(error, OperationType.LIST, path)
  );
}

export function subscribeIndicators(
  user: User | null,
  scope: PortalMode,
  onData: (indicators: Indicator[]) => void
): () => void {
  const path = 'indicators';
  const ref = collection(db, path);
  const q =
    scope === 'admin' && isAdminUser(user)
      ? query(ref)
      : query(ref, where('isPublished', '==', true));

  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => d.data() as Indicator);
      onData(list);
    },
    (error) => handleFirestoreError(error, OperationType.LIST, path)
  );
}

export function subscribeQuestions(
  user: User | null,
  scope: PortalMode,
  onData: (questions: Question[]) => void
): () => void {
  const path = 'questions';
  const ref = collection(db, path);
  const q =
    scope === 'admin' && isAdminUser(user)
      ? query(ref)
      : query(ref, where('isPublished', '==', true));

  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => d.data() as Question);
      onData(list);
    },
    (error) => handleFirestoreError(error, OperationType.LIST, path)
  );
}

export function subscribeAttempts(
  user: User,
  scope: PortalMode,
  onData: (attempts: ExamAttempt[]) => void
): () => void {
  const path = 'attempts';
  const ref = collection(db, path);
  const q =
    scope === 'admin' && isAdminUser(user)
      ? query(ref)
      : query(ref, where('studentId', '==', user.uid));

  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => {
        const raw = d.data() as ExamAttempt & { createdAt?: { toDate?: () => Date } };
        const createdAtIso =
          raw.createdAt && typeof raw.createdAt === 'object' && typeof raw.createdAt.toDate === 'function'
            ? raw.createdAt.toDate().toISOString()
            : raw.createdAtIso || new Date().toISOString();
        return { ...raw, createdAtIso };
      });
      list.sort((a, b) => (b.createdAtIso || '').localeCompare(a.createdAtIso || ''));
      onData(list);
    },
    (error) => handleFirestoreError(error, OperationType.LIST, path)
  );
}

export async function saveExamPackage(
  user: User,
  exam: Omit<ExamPackage, 'authorId' | 'authorName' | 'createdAt' | 'updatedAt'>,
  isNew: boolean
): Promise<void> {
  const path = `exams/${exam.id}`;
  const ref = doc(db, 'exams', exam.id);
  const payload = {
    id: exam.id,
    title: exam.title.trim().slice(0, 140),
    subject: exam.subject.trim().slice(0, 80),
    description: exam.description.trim().slice(0, 600),
    durationMinutes: Math.min(300, Math.max(1, Number(exam.durationMinutes) || 20)),
    passingScore: Math.min(100, Math.max(0, Number(exam.passingScore) || 75)),
    questionCount: Math.min(200, Math.max(1, Number(exam.questionCount) || 10)),
    shuffleQuestions: Boolean(exam.shuffleQuestions),
    shuffleOptions: Boolean(exam.shuffleOptions),
    isPublished: Boolean(exam.isPublished),
  };

  try {
    if (isNew) {
      await setDoc(ref, {
        ...payload,
        authorId: user.uid,
        authorName: (user.displayName || user.email || 'Guru').slice(0, 100),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        title: payload.title,
        subject: payload.subject,
        description: payload.description,
        durationMinutes: payload.durationMinutes,
        passingScore: payload.passingScore,
        questionCount: payload.questionCount,
        shuffleQuestions: payload.shuffleQuestions,
        shuffleOptions: payload.shuffleOptions,
        isPublished: payload.isPublished,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function deleteExamPackage(examId: string): Promise<void> {
  const path = `exams/${examId}`;
  try {
    await deleteDoc(doc(db, 'exams', examId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveIndicator(
  user: User,
  indicator: Omit<Indicator, 'authorId' | 'createdAt' | 'updatedAt'>,
  isNew: boolean
): Promise<void> {
  const path = `indicators/${indicator.id}`;
  const ref = doc(db, 'indicators', indicator.id);
  const payload = {
    id: indicator.id,
    examId: indicator.examId,
    code: indicator.code.trim().slice(0, 32),
    topic: indicator.topic.trim().slice(0, 120),
    description: indicator.description.trim().slice(0, 500),
    cognitiveLevel: indicator.cognitiveLevel,
    targetCount: Math.min(100, Math.max(1, Number(indicator.targetCount) || 1)),
    isPublished: Boolean(indicator.isPublished),
  };

  try {
    if (isNew) {
      await setDoc(ref, {
        ...payload,
        authorId: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        code: payload.code,
        topic: payload.topic,
        description: payload.description,
        cognitiveLevel: payload.cognitiveLevel,
        targetCount: payload.targetCount,
        isPublished: payload.isPublished,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function deleteIndicator(indicatorId: string): Promise<void> {
  const path = `indicators/${indicatorId}`;
  try {
    await deleteDoc(doc(db, 'indicators', indicatorId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveQuestion(
  user: User,
  question: Omit<Question, 'authorId' | 'createdAt' | 'updatedAt'>,
  isNew: boolean
): Promise<void> {
  const path = `questions/${question.id}`;
  const ref = doc(db, 'questions', question.id);
  const cleanOptions = question.options
    .map((o) => o.trim().slice(0, 500))
    .filter((o) => o.length > 0)
    .slice(0, 5);

  const safeCorrectIndex = Math.min(
    Math.max(0, Number(question.correctIndex) || 0),
    Math.max(0, cleanOptions.length - 1)
  );

  const payload = {
    id: question.id,
    examId: question.examId,
    indicatorId: question.indicatorId,
    indicatorCode: question.indicatorCode.trim().slice(0, 32),
    stem: question.stem.trim().slice(0, 2000),
    options: cleanOptions,
    correctIndex: safeCorrectIndex,
    explanation: question.explanation.trim().slice(0, 2500),
    errorTips: (question.errorTips || '').trim().slice(0, 800),
    difficulty: question.difficulty,
    points: Math.min(100, Math.max(1, Number(question.points) || 10)),
    isPublished: Boolean(question.isPublished),
  };

  try {
    if (isNew) {
      await setDoc(ref, {
        ...payload,
        authorId: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        indicatorId: payload.indicatorId,
        indicatorCode: payload.indicatorCode,
        stem: payload.stem,
        options: payload.options,
        correctIndex: payload.correctIndex,
        explanation: payload.explanation,
        errorTips: payload.errorTips,
        difficulty: payload.difficulty,
        points: payload.points,
        isPublished: payload.isPublished,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function deleteQuestion(questionId: string): Promise<void> {
  const path = `questions/${questionId}`;
  try {
    await deleteDoc(doc(db, 'questions', questionId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveAttempt(user: User | null, attempt: ExamAttempt): Promise<void> {
  const path = `attempts/${attempt.id}`;
  const rawName = (attempt.studentName || user?.displayName || 'Siswa').trim();
  const safeStudentName = (rawName.length >= 2 ? rawName : `${rawName} Siswa`).slice(0, 100);
  const safeStudentId = user?.uid
    ? user.uid
    : attempt.studentId.startsWith('siswa-')
      ? attempt.studentId.slice(0, 128)
      : `siswa-${sanitizeId('id')}`.slice(0, 128);

  try {
    await setDoc(doc(db, 'attempts', attempt.id), {
      id: attempt.id,
      examId: attempt.examId,
      examTitle: attempt.examTitle.slice(0, 140),
      subject: attempt.subject.slice(0, 80),
      studentId: safeStudentId,
      studentName: safeStudentName,
      score: attempt.score,
      correctCount: attempt.correctCount,
      totalQuestions: attempt.totalQuestions,
      passingScore: attempt.passingScore,
      passed: attempt.passed,
      durationSpentSeconds: attempt.durationSpentSeconds,
      status: 'completed',
      answers: attempt.answers.slice(0, 200),
      indicatorStats: attempt.indicatorStats.slice(0, 50),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteAttempt(attemptId: string): Promise<void> {
  const path = `attempts/${attemptId}`;
  try {
    await deleteDoc(doc(db, 'attempts', attemptId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function deleteAttemptsBatch(attemptIds: string[]): Promise<number> {
  if (attemptIds.length === 0) return 0;
  const CHUNK_SIZE = 400;
  let deleted = 0;

  try {
    for (let i = 0; i < attemptIds.length; i += CHUNK_SIZE) {
      const batch = writeBatch(db);
      const slice = attemptIds.slice(i, i + CHUNK_SIZE);
      for (const id of slice) {
        batch.delete(doc(db, 'attempts', id));
      }
      await batch.commit();
      deleted += slice.length;
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, 'attempts');
  }

  return deleted;
}

/**
 * Clones a complete exam (with its indicators & questions) into the signed-in user's
 * editable Firestore workspace so teachers can freely customize built-in packages.
 */
export async function cloneExamPackageToCloud(
  user: User,
  sourceExam: ExamPackage,
  sourceIndicators: Indicator[],
  sourceQuestions: Question[],
  customTitle?: string
): Promise<string> {
  const newExamId = sanitizeId('exam');
  const authorName = (user.displayName || user.email || 'Guru').slice(0, 100);
  const indicatorIdMap = new Map<string, string>();

  try {
    // Tahap 1: Simpan paket ujian induk terlebih dahulu agar exists(/exams/{id}) valid
    await setDoc(doc(db, 'exams', newExamId), {
      id: newExamId,
      title: (customTitle || `${sourceExam.title} (Salinan)`).slice(0, 140),
      subject: sourceExam.subject.slice(0, 80),
      description: sourceExam.description.slice(0, 600),
      durationMinutes: sourceExam.durationMinutes,
      passingScore: sourceExam.passingScore,
      questionCount: sourceExam.questionCount,
      shuffleQuestions: sourceExam.shuffleQuestions,
      shuffleOptions: sourceExam.shuffleOptions,
      isPublished: false,
      authorId: user.uid,
      authorName,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `exams/${newExamId}`);
  }

  try {
    // Tahap 2: Simpan seluruh indikator yang merujuk ke paket ujian baru
    const relatedIndicators = sourceIndicators.filter((i) => i.examId === sourceExam.id);
    if (relatedIndicators.length > 0) {
      const indBatch = writeBatch(db);
      for (const ind of relatedIndicators) {
        const newIndId = sanitizeId('ind');
        indicatorIdMap.set(ind.id, newIndId);
        indBatch.set(doc(db, 'indicators', newIndId), {
          id: newIndId,
          examId: newExamId,
          code: ind.code.slice(0, 32),
          topic: ind.topic.slice(0, 120),
          description: ind.description.slice(0, 500),
          cognitiveLevel: ind.cognitiveLevel,
          targetCount: ind.targetCount,
          isPublished: false,
          authorId: user.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      await indBatch.commit();
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'indicators');
  }

  try {
    // Tahap 3: Simpan seluruh butir soal setelah paket ujian dan indikator tersedia di Firestore
    const relatedQuestions = sourceQuestions.filter((q) => q.examId === sourceExam.id);
    if (relatedQuestions.length > 0) {
      const qBatch = writeBatch(db);
      for (const q of relatedQuestions) {
        const newQId = sanitizeId('q');
        const mappedIndId = indicatorIdMap.get(q.indicatorId) || q.indicatorId;
        qBatch.set(doc(db, 'questions', newQId), {
          id: newQId,
          examId: newExamId,
          indicatorId: mappedIndId,
          indicatorCode: q.indicatorCode.slice(0, 32),
          stem: q.stem.slice(0, 2000),
          options: q.options.slice(0, 5),
          correctIndex: q.correctIndex,
          explanation: q.explanation.slice(0, 2500),
          errorTips: (q.errorTips || '').slice(0, 800),
          difficulty: q.difficulty,
          points: q.points,
          isPublished: false,
          authorId: user.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      await qBatch.commit();
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'questions');
  }

  return newExamId;
}

let seedInFlight: Promise<boolean> | null = null;

export async function seedInformatikaBankIfNeeded(user: User): Promise<boolean> {
  if (!isAdminUser(user)) return false;
  if (seedInFlight) return seedInFlight;

  seedInFlight = (async () => {
    const checkPath = 'exams/exam-asas-informatika-x-sem1';
    let alreadyExists = false;

    try {
      const existingSnap = await getDoc(doc(db, 'exams', 'exam-asas-informatika-x-sem1'));
      alreadyExists = existingSnap.exists();
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, checkPath);
    }

    if (alreadyExists) {
      return false;
    }

    const authorName = (user.displayName || user.email || 'Admin Informatika').slice(0, 100);

    // 1. Seed ExamPackages
    try {
      const examBatch = writeBatch(db);
      for (const exam of SEED_EXAMS) {
        examBatch.set(doc(db, 'exams', exam.id), {
          id: exam.id,
          title: exam.title.slice(0, 140),
          subject: exam.subject.slice(0, 80),
          description: exam.description.slice(0, 600),
          durationMinutes: exam.durationMinutes,
          passingScore: exam.passingScore,
          questionCount: exam.questionCount,
          shuffleQuestions: exam.shuffleQuestions,
          shuffleOptions: exam.shuffleOptions,
          isPublished: true,
          authorId: user.uid,
          authorName,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      await examBatch.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'exams');
    }

    // 2. Seed Indicators
    try {
      const indBatch = writeBatch(db);
      for (const ind of SEED_INDICATORS) {
        indBatch.set(doc(db, 'indicators', ind.id), {
          id: ind.id,
          examId: ind.examId,
          code: ind.code.slice(0, 32),
          topic: ind.topic.slice(0, 120),
          description: ind.description.slice(0, 500),
          cognitiveLevel: ind.cognitiveLevel,
          targetCount: ind.targetCount,
          isPublished: true,
          authorId: user.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      await indBatch.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'indicators');
    }

    // 3. Seed Questions (under 500 per batch)
    try {
      const qBatch = writeBatch(db);
      for (const q of SEED_QUESTIONS) {
        qBatch.set(doc(db, 'questions', q.id), {
          id: q.id,
          examId: q.examId,
          indicatorId: q.indicatorId,
          indicatorCode: q.indicatorCode.slice(0, 32),
          stem: q.stem.slice(0, 2000),
          options: q.options.slice(0, 5),
          correctIndex: q.correctIndex,
          explanation: q.explanation.slice(0, 2500),
          errorTips: (q.errorTips || '').slice(0, 800),
          difficulty: q.difficulty,
          points: q.points,
          isPublished: true,
          authorId: user.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      await qBatch.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'questions');
    }

    return true;
  })().finally(() => {
    seedInFlight = null;
  });

  return seedInFlight;
}

export async function batchImportExamBundle(
  user: User,
  params: {
    newExam?: Omit<ExamPackage, 'authorId' | 'authorName' | 'createdAt' | 'updatedAt'>;
    indicators: Omit<Indicator, 'authorId' | 'createdAt' | 'updatedAt'>[];
    questions: Omit<Question, 'authorId' | 'createdAt' | 'updatedAt'>[];
  }
): Promise<void> {
  const authorName = (user.displayName || user.email || 'Admin').slice(0, 100);
  const CHUNK_SIZE = 400;

  if (params.newExam) {
    const ex = params.newExam;
    try {
      await setDoc(doc(db, 'exams', ex.id), {
        id: ex.id,
        title: (ex.title.trim().length >= 3 ? ex.title.trim() : `${ex.title.trim()} Paket`).slice(0, 140),
        subject: (ex.subject.trim().length >= 2 ? ex.subject.trim() : 'Umum').slice(0, 80),
        description: ex.description.trim().slice(0, 600),
        durationMinutes: Math.min(300, Math.max(1, Number(ex.durationMinutes) || 30)),
        passingScore: Math.min(100, Math.max(0, Number(ex.passingScore) || 75)),
        questionCount: Math.min(200, Math.max(1, Number(ex.questionCount) || 10)),
        shuffleQuestions: Boolean(ex.shuffleQuestions),
        shuffleOptions: Boolean(ex.shuffleOptions),
        isPublished: Boolean(ex.isPublished),
        authorId: user.uid,
        authorName,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `exams/${ex.id}`);
    }
  }

  if (params.indicators.length > 0) {
    try {
      for (let i = 0; i < params.indicators.length; i += CHUNK_SIZE) {
        const batch = writeBatch(db);
        const slice = params.indicators.slice(i, i + CHUNK_SIZE);
        for (const ind of slice) {
          const safeTopic = ind.topic.trim().length >= 2 ? ind.topic.trim() : 'Topik Umum';
          const safeDesc =
            ind.description.trim().length >= 5
              ? ind.description.trim()
              : `${safeTopic} sesuai kisi-kisi`;
          batch.set(doc(db, 'indicators', ind.id), {
            id: ind.id,
            examId: ind.examId,
            code: (ind.code.trim() || 'IND-01').slice(0, 32),
            topic: safeTopic.slice(0, 120),
            description: safeDesc.slice(0, 500),
            cognitiveLevel: ind.cognitiveLevel,
            targetCount: Math.min(100, Math.max(1, Number(ind.targetCount) || 1)),
            isPublished: Boolean(ind.isPublished),
            authorId: user.uid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
        await batch.commit();
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'indicators');
    }
  }

  if (params.questions.length > 0) {
    try {
      for (let i = 0; i < params.questions.length; i += CHUNK_SIZE) {
        const batch = writeBatch(db);
        const slice = params.questions.slice(i, i + CHUNK_SIZE);
        for (const q of slice) {
          const cleanOpts = q.options
            .map((o) => String(o).trim().slice(0, 500))
            .filter((o) => o.length > 0)
            .slice(0, 5);
          while (cleanOpts.length < 2) {
            cleanOpts.push(`Pilihan ${cleanOpts.length + 1}`);
          }
          const safeCorrect = Math.min(
            Math.max(0, Number(q.correctIndex) || 0),
            cleanOpts.length - 1
          );
          const safeStem =
            q.stem.trim().length >= 5 ? q.stem.trim() : `${q.stem.trim()} (Pertanyaan)`;
          const safeExpl =
            q.explanation.trim().length >= 5
              ? q.explanation.trim()
              : 'Pembahasan soal sesuai indikator.';
          batch.set(doc(db, 'questions', q.id), {
            id: q.id,
            examId: q.examId,
            indicatorId: q.indicatorId,
            indicatorCode: (q.indicatorCode.trim() || 'IND-01').slice(0, 32),
            stem: safeStem.slice(0, 2000),
            options: cleanOpts,
            correctIndex: safeCorrect,
            explanation: safeExpl.slice(0, 2500),
            errorTips: (q.errorTips || '').trim().slice(0, 800),
            difficulty: q.difficulty,
            points: Math.min(100, Math.max(1, Number(q.points) || 10)),
            isPublished: Boolean(q.isPublished),
            authorId: user.uid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
        await batch.commit();
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'questions');
    }
  }
}

