import React, { useMemo, useState } from 'react';
import { User } from 'firebase/auth';
import {
  Check,
  Copy,
  Download,
  Edit3,
  FileJson,
  Plus,
  Shuffle,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { ADMIN_EMAIL } from '../firebase';
import {
  batchImportExamBundle,
  cloneExamPackageToCloud,
  deleteExamPackage,
  deleteIndicator,
  deleteQuestion,
  saveExamPackage,
  saveIndicator,
  saveQuestion,
} from '../services/firestoreCbt';
import {
  CognitiveLevel,
  DifficultyLevel,
  ExamPackage,
  Indicator,
  Question,
  RandomizedQuestion,
} from '../types/cbt';
import { buildRandomizedExam, sanitizeId } from '../utils/cbtEngine';

interface QuestionBankViewProps {
  user: User | null;
  exams: ExamPackage[];
  indicators: Indicator[];
  questions: Question[];
  onLocalUpsertExam: (exam: ExamPackage) => void;
  onLocalDeleteExam: (examId: string) => void;
  onLocalUpsertIndicator: (indicator: Indicator) => void;
  onLocalDeleteIndicator: (indicatorId: string) => void;
  onLocalUpsertQuestion: (question: Question) => void;
  onLocalDeleteQuestion: (questionId: string) => void;
  onStartExam: (exam: ExamPackage) => void;
  onRequestSignIn: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'];

const SAMPLE_JSON_TEMPLATE = {
  exam: {
    title: 'Latihan Tambahan Informatika Kelas X (Sesuai Kisi-Kisi)',
    subject: 'Informatika',
    description: 'Paket soal tambahan berbasis indikator kisi-kisi KD 1.1–5.1 untuk kelas X.',
    durationMinutes: 30,
    passingScore: 75,
    questionCount: 4,
    shuffleQuestions: true,
    shuffleOptions: true,
  },
  indicators: [
    {
      code: 'KD-2.1',
      topic: 'Berpikir Komputasional',
      description: 'Peserta didik dapat menerapkan abstraksi dan dekomposisi dalam pemecahan masalah.',
      cognitiveLevel: 'L2 (Penerapan)',
      targetCount: 2,
    },
    {
      code: 'KD-5.1',
      topic: 'Jaringan Komputer & Internet',
      description: 'Peserta didik dapat menganalisis fungsi perangkat jaringan dan alamat IP.',
      cognitiveLevel: 'L2 (Penerapan)',
      targetCount: 2,
    },
  ],
  questions: [
    {
      indicatorCode: 'KD-2.1',
      stem: 'Dalam berpikir komputasional, proses menyaring detail yang tidak relevan agar fokus pada inti persoalan disebut...',
      options: ['Abstraksi', 'Dekomposisi', 'Pengenalan Pola', 'Algoritma'],
      correctIndex: 0,
      errorTips: 'Sering tertukar antara abstraksi (menyaring inti masalah) dengan dekomposisi (memecah masalah).',
      explanation: 'Abstraksi berfokus pada penyaringan informasi atau detail yang tidak diperlukan sehingga hanya menyisakan bagian penting dari persoalan.',
      difficulty: 'Mudah',
      points: 10,
    },
    {
      indicatorCode: 'KD-2.1',
      stem: 'Seorang siswa membagi proyek pembuatan web sekolah menjadi bagian desain antarmuka, basis data, dan pengujian. Langkah ini menerapkan prinsip...',
      options: ['Dekomposisi', 'Abstraksi', 'Generalisasi', 'Enkapsulasi'],
      correctIndex: 0,
      errorTips: 'Membagi tugas besar menjadi sub-bagian terkelola adalah ciri utama dekomposisi.',
      explanation: 'Dekomposisi memecah masalah kompleks menjadi bagian-bagian kecil yang lebih mudah disusun dan diselesaikan secara bertahap.',
      difficulty: 'Sedang',
      points: 10,
    },
    {
      indicatorCode: 'KD-5.1',
      stem: 'Perangkat jaringan yang bertugas meneruskan paket data antar jaringan berbeda berdasarkan tabel routing IP adalah...',
      options: ['Router', 'Switch', 'Hub', 'Repeater'],
      correctIndex: 0,
      errorTips: 'Switch bekerja di layer 2 (MAC Address) dalam satu LAN, sedangkan antar jaringan menggunakan Router (IP Address).',
      explanation: 'Router bekerja pada Layer 3 (Network) model OSI untuk menentukan rute terbaik dan meneruskan paket antar jaringan berbeda.',
      difficulty: 'Sedang',
      points: 10,
    },
    {
      indicatorCode: 'KD-5.1',
      stem: 'Manakah alamat IPv4 kelas C privat yang valid untuk jaringan lokal sekolah?',
      options: ['192.168.10.1', '192.168.300.1', '256.10.1.5', '127.0.0.1'],
      correctIndex: 0,
      errorTips: 'Setiap oktet IPv4 maksimal bernilai 255, dan 127.0.0.1 adalah alamat loopback.',
      explanation: 'Rentang IPv4 privat kelas C adalah 192.168.0.0 – 192.168.255.255 dengan nilai tiap oktet antara 0 sampai 255.',
      difficulty: 'Mudah',
      points: 10,
    },
  ],
};

export const QuestionBankView: React.FC<QuestionBankViewProps> = ({
  user,
  exams,
  indicators,
  questions,
  onLocalUpsertExam,
  onLocalDeleteExam,
  onLocalUpsertIndicator,
  onLocalDeleteIndicator,
  onLocalUpsertQuestion,
  onLocalDeleteQuestion,
  onStartExam,
  onRequestSignIn,
}) => {
  const [selectedExamId, setSelectedExamId] = useState<string>(exams[0]?.id || '');
  const [subTab, setSubTab] = useState<'indicators' | 'questions' | 'import' | 'randomizer'>('questions');
  const [filterIndicatorId, setFilterIndicatorId] = useState<string>('all');
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [busy, setBusy] = useState(false);

  // Exam Modal
  const [examForm, setExamForm] = useState<{
    open: boolean;
    isNew: boolean;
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
  } | null>(null);

  // Indicator Modal
  const [indForm, setIndForm] = useState<{
    open: boolean;
    isNew: boolean;
    id: string;
    code: string;
    topic: string;
    description: string;
    cognitiveLevel: CognitiveLevel;
    targetCount: number;
  } | null>(null);

  // Question Modal
  const [qForm, setQForm] = useState<{
    open: boolean;
    isNew: boolean;
    id: string;
    indicatorId: string;
    stem: string;
    options: string[];
    correctIndex: number;
    explanation: string;
    errorTips: string;
    difficulty: DifficultyLevel;
    points: number;
  } | null>(null);

  // Randomizer Preview & JSON Import
  const [previewDraw, setPreviewDraw] = useState<RandomizedQuestion[]>([]);
  const [importJsonText, setImportJsonText] = useState('');
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [isDraggingFile, setIsDraggingFile] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<{
    type: 'exam' | 'indicator' | 'question';
    id: string;
  } | null>(null);

  const selectedExam = useMemo(
    () => exams.find((e) => e.id === selectedExamId) || exams[0] || null,
    [exams, selectedExamId]
  );

  const examIndicators = useMemo(
    () => (selectedExam ? indicators.filter((i) => i.examId === selectedExam.id) : []),
    [indicators, selectedExam]
  );

  const examQuestions = useMemo(
    () => (selectedExam ? questions.filter((q) => q.examId === selectedExam.id) : []),
    [questions, selectedExam]
  );

  const filteredQuestions = useMemo(() => {
    if (filterIndicatorId === 'all') return examQuestions;
    return examQuestions.filter((q) => q.indicatorId === filterIndicatorId);
  }, [examQuestions, filterIndicatorId]);

  const canEditSelectedExam = useMemo(() => {
    if (!selectedExam) return false;
    if (!user) return !selectedExam.isBuiltIn;
    const isAdmin = Boolean(user.emailVerified && user.email === ADMIN_EMAIL);
    if (selectedExam.isBuiltIn && selectedExam.authorId === 'system-seed') {
      return false;
    }
    return selectedExam.authorId === user.uid || isAdmin;
  }, [selectedExam, user]);

  const notify = (type: 'success' | 'error', text: string) => {
    setStatusMessage({ type, text });
    window.setTimeout(() => setStatusMessage(null), 5000);
  };

  const handleOpenNewExam = () => {
    setExamForm({
      open: true,
      isNew: true,
      id: sanitizeId('exam'),
      title: '',
      subject: '',
      description: '',
      durationMinutes: 30,
      passingScore: 75,
      questionCount: 10,
      shuffleQuestions: true,
      shuffleOptions: true,
      isPublished: true,
    });
  };

  const handleOpenEditExam = () => {
    if (!selectedExam) return;
    setExamForm({
      open: true,
      isNew: false,
      id: selectedExam.id,
      title: selectedExam.title,
      subject: selectedExam.subject,
      description: selectedExam.description,
      durationMinutes: selectedExam.durationMinutes,
      passingScore: selectedExam.passingScore,
      questionCount: selectedExam.questionCount,
      shuffleQuestions: selectedExam.shuffleQuestions,
      shuffleOptions: selectedExam.shuffleOptions,
      isPublished: selectedExam.isPublished,
    });
  };

  const handleSaveExamForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!examForm) return;
    if (examForm.title.trim().length < 3 || examForm.subject.trim().length < 2) {
      notify('error', 'Judul minimal 3 karakter dan mata pelajaran minimal 2 karakter.');
      return;
    }

    setBusy(true);
    try {
      const payload: ExamPackage = {
        id: examForm.id,
        title: examForm.title.trim(),
        subject: examForm.subject.trim(),
        description: examForm.description.trim() || 'Paket ujian CBT berbasis indikator soal.',
        durationMinutes: Math.max(1, Math.min(300, Number(examForm.durationMinutes) || 30)),
        passingScore: Math.max(0, Math.min(100, Number(examForm.passingScore) || 75)),
        questionCount: Math.max(1, Math.min(200, Number(examForm.questionCount) || 10)),
        shuffleQuestions: examForm.shuffleQuestions,
        shuffleOptions: examForm.shuffleOptions,
        isPublished: examForm.isPublished,
        authorId: user?.uid || 'local-guest',
        authorName: user?.displayName || 'Guru Lokal',
      };

      if (user) {
        await saveExamPackage(user, payload, examForm.isNew);
      } else {
        onLocalUpsertExam(payload);
      }

      setSelectedExamId(payload.id);
      setExamForm(null);
      notify('success', examForm.isNew ? 'Paket ujian berhasil dibuat.' : 'Pengaturan paket ujian diperbarui.');
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Gagal menyimpan paket ujian.');
    } finally {
      setBusy(false);
    }
  };

  const handleCloneToEditable = async () => {
    if (!selectedExam) return;
    setBusy(true);
    try {
      if (user) {
        const newId = await cloneExamPackageToCloud(
          user,
          selectedExam,
          indicators,
          questions
        );
        setSelectedExamId(newId);
        notify('success', 'Paket berhasil diduplikasi ke Cloud Anda dan siap diedit.');
      } else {
        const newExamId = sanitizeId('exam');
        const clonedExam: ExamPackage = {
          ...selectedExam,
          id: newExamId,
          title: `${selectedExam.title} (Salinan)`,
          authorId: 'local-guest',
          isBuiltIn: false,
        };
        onLocalUpsertExam(clonedExam);

        const indMap = new Map<string, string>();
        for (const ind of examIndicators) {
          const newIndId = sanitizeId('ind');
          indMap.set(ind.id, newIndId);
          onLocalUpsertIndicator({
            ...ind,
            id: newIndId,
            examId: newExamId,
            authorId: 'local-guest',
          });
        }

        for (const q of examQuestions) {
          onLocalUpsertQuestion({
            ...q,
            id: sanitizeId('q'),
            examId: newExamId,
            indicatorId: indMap.get(q.indicatorId) || q.indicatorId,
            authorId: 'local-guest',
          });
        }
        setSelectedExamId(newExamId);
        notify('success', 'Salinan paket berhasil dibuat di ruang kerja lokal.');
      }
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Gagal menduplikasi paket.');
    } finally {
      setBusy(false);
    }
  };

  const handleOpenNewIndicator = () => {
    if (!selectedExam) return;
    const nextNum = String(examIndicators.length + 1).padStart(2, '0');
    setIndForm({
      open: true,
      isNew: true,
      id: sanitizeId('ind'),
      code: `IND-${nextNum}`,
      topic: '',
      description: '',
      cognitiveLevel: 'L2 (Penerapan)',
      targetCount: 2,
    });
  };

  const handleSaveIndicatorForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!indForm || !selectedExam) return;
    if (indForm.topic.trim().length < 2 || indForm.description.trim().length < 5) {
      notify('error', 'Materi pokok dan rumusan indikator harus diisi lengkap.');
      return;
    }

    setBusy(true);
    try {
      const payload: Indicator = {
        id: indForm.id,
        examId: selectedExam.id,
        code: indForm.code.trim(),
        topic: indForm.topic.trim(),
        description: indForm.description.trim(),
        cognitiveLevel: indForm.cognitiveLevel,
        targetCount: Math.max(1, Math.min(100, Number(indForm.targetCount) || 1)),
        isPublished: selectedExam.isPublished,
        authorId: user?.uid || 'local-guest',
      };

      if (user) {
        await saveIndicator(user, payload, indForm.isNew);
      } else {
        onLocalUpsertIndicator(payload);
      }

      setIndForm(null);
      notify('success', 'Indikator kisi-kisi berhasil disimpan.');
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Gagal menyimpan indikator.');
    } finally {
      setBusy(false);
    }
  };

  const handleOpenNewQuestion = () => {
    if (!selectedExam) return;
    if (examIndicators.length === 0) {
      notify('error', 'Tambahkan minimal 1 indikator kisi-kisi sebelum membuat soal.');
      setSubTab('indicators');
      return;
    }
    setQForm({
      open: true,
      isNew: true,
      id: sanitizeId('q'),
      indicatorId: examIndicators[0].id,
      stem: '',
      options: ['', '', '', ''],
      correctIndex: 0,
      explanation: '',
      errorTips: '',
      difficulty: 'Sedang',
      points: 10,
    });
  };

  const handleSaveQuestionForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!qForm || !selectedExam) return;
    const cleanOptions = qForm.options.map((o) => o.trim()).filter((o) => o.length > 0);
    if (qForm.stem.trim().length < 5 || cleanOptions.length < 2 || qForm.explanation.trim().length < 5) {
      notify('error', 'Teks soal, minimal 2 opsi jawaban, dan pembahasan wajib diisi.');
      return;
    }

    const linkedIndicator = examIndicators.find((i) => i.id === qForm.indicatorId);
    setBusy(true);
    try {
      const payload: Question = {
        id: qForm.id,
        examId: selectedExam.id,
        indicatorId: qForm.indicatorId,
        indicatorCode: linkedIndicator?.code || 'IND-01',
        stem: qForm.stem.trim(),
        options: cleanOptions,
        correctIndex: Math.min(qForm.correctIndex, cleanOptions.length - 1),
        explanation: qForm.explanation.trim(),
        errorTips: qForm.errorTips.trim(),
        difficulty: qForm.difficulty,
        points: Math.max(1, Math.min(100, Number(qForm.points) || 10)),
        isPublished: selectedExam.isPublished,
        authorId: user?.uid || 'local-guest',
      };

      if (user) {
        await saveQuestion(user, payload, qForm.isNew);
      } else {
        onLocalUpsertQuestion(payload);
      }

      setQForm(null);
      notify('success', 'Butir soal dan pembahasan berhasil disimpan.');
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Gagal menyimpan soal.');
    } finally {
      setBusy(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!confirmDeleteId) return;
    setBusy(true);
    try {
      if (confirmDeleteId.type === 'exam') {
        if (user) await deleteExamPackage(confirmDeleteId.id);
        else onLocalDeleteExam(confirmDeleteId.id);
        setSelectedExamId('');
      } else if (confirmDeleteId.type === 'indicator') {
        if (user) await deleteIndicator(confirmDeleteId.id);
        else onLocalDeleteIndicator(confirmDeleteId.id);
      } else {
        if (user) await deleteQuestion(confirmDeleteId.id);
        else onLocalDeleteQuestion(confirmDeleteId.id);
      }
      setConfirmDeleteId(null);
      notify('success', 'Data berhasil dihapus.');
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Gagal menghapus data.');
    } finally {
      setBusy(false);
    }
  };

  const handleRunRandomPreview = () => {
    if (!selectedExam) return;
    const draw = buildRandomizedExam(selectedExam, examIndicators, examQuestions);
    setPreviewDraw(draw);
  };

  const buildSelectedExamBundleObject = () => {
    if (!selectedExam) return SAMPLE_JSON_TEMPLATE;
    return {
      exam: {
        title: selectedExam.title,
        subject: selectedExam.subject,
        description: selectedExam.description,
        durationMinutes: selectedExam.durationMinutes,
        passingScore: selectedExam.passingScore,
        questionCount: selectedExam.questionCount,
        shuffleQuestions: selectedExam.shuffleQuestions,
        shuffleOptions: selectedExam.shuffleOptions,
      },
      indicators: examIndicators.map((i) => ({
        code: i.code,
        topic: i.topic,
        description: i.description,
        cognitiveLevel: i.cognitiveLevel,
        targetCount: i.targetCount,
      })),
      questions: examQuestions.map((q) => ({
        indicatorCode: q.indicatorCode,
        stem: q.stem,
        options: q.options,
        correctIndex: q.correctIndex,
        errorTips: q.errorTips,
        explanation: q.explanation,
        difficulty: q.difficulty,
        points: q.points,
      })),
    };
  };

  const downloadJsonFile = (dataObj: unknown, filename: string) => {
    const blob = new Blob([JSON.stringify(dataObj, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportJson = () => {
    if (!selectedExam) return;
    downloadJsonFile(buildSelectedExamBundleObject(), `${selectedExam.id}.json`);
  };

  const handleLoadPrebuiltJson = (source: 'template' | 'current') => {
    const data = source === 'template' ? SAMPLE_JSON_TEMPLATE : buildSelectedExamBundleObject();
    setImportJsonText(JSON.stringify(data, null, 2));
    setUploadedFileName(
      source === 'template'
        ? 'template-kisi-soal-informatika.json (Siap Pakai)'
        : `${selectedExam?.id || 'paket'}.json (Salinan Paket Aktif)`
    );
  };

  const handleReadJsonFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      setImportJsonText(String(reader.result || ''));
      setUploadedFileName(file.name);
    };
    reader.readAsText(file);
  };

  const parsedJsonPreview = useMemo(() => {
    if (!importJsonText.trim()) return null;
    try {
      const parsed = JSON.parse(importJsonText);
      if (!parsed || typeof parsed !== 'object') {
        return { valid: false as const, error: 'Root JSON harus berupa objek.' };
      }
      if (!Array.isArray(parsed.indicators) || !Array.isArray(parsed.questions)) {
        return {
          valid: false as const,
          error: 'JSON harus memiliki array "indicators" dan "questions".',
        };
      }
      return {
        valid: true as const,
        examTitle: String(parsed.exam?.title || 'Paket Impor Kisi-Kisi'),
        subject: String(parsed.exam?.subject || 'Informatika'),
        indicatorCount: parsed.indicators.length,
        questionCount: parsed.questions.length,
        parsed,
      };
    } catch (err) {
      return {
        valid: false as const,
        error: err instanceof Error ? `Format JSON tidak valid: ${err.message}` : 'Format JSON tidak valid.',
      };
    }
  }, [importJsonText]);

  const handleImportJson = async (targetMode: 'new-exam' | 'append-selected') => {
    if (!parsedJsonPreview || !parsedJsonPreview.valid) {
      notify('error', parsedJsonPreview?.error || 'Tempel atau unggah file JSON yang valid terlebih dahulu.');
      return;
    }
    const parsed = parsedJsonPreview.parsed;
    if (targetMode === 'new-exam' && !parsed.exam) {
      notify('error', 'Untuk membuat paket baru, JSON harus memiliki properti "exam".');
      return;
    }
    if (targetMode === 'append-selected' && (!selectedExam || !canEditSelectedExam)) {
      notify('error', 'Pilih paket ujian yang dapat diedit terlebih dahulu.');
      return;
    }

    setBusy(true);
    try {
      const targetExamId =
        targetMode === 'append-selected' && selectedExam ? selectedExam.id : sanitizeId('exam');
      const isPublishedTarget =
        targetMode === 'append-selected' && selectedExam ? selectedExam.isPublished : true;

      const newExamObj: ExamPackage | undefined =
        targetMode === 'new-exam'
          ? {
              id: targetExamId,
              title: String(parsed.exam?.title || 'Paket Impor Kisi-Kisi').slice(0, 140),
              subject: String(parsed.exam?.subject || 'Informatika').slice(0, 80),
              description: String(
                parsed.exam?.description || 'Paket ujian hasil impor JSON sesuai kisi-kisi.'
              ).slice(0, 600),
              durationMinutes: Math.max(1, Math.min(300, Number(parsed.exam?.durationMinutes) || 30)),
              passingScore: Math.max(0, Math.min(100, Number(parsed.exam?.passingScore) || 75)),
              questionCount: Math.max(
                1,
                Math.min(200, Number(parsed.exam?.questionCount) || parsed.questions.length || 10)
              ),
              shuffleQuestions: parsed.exam?.shuffleQuestions !== false,
              shuffleOptions: parsed.exam?.shuffleOptions !== false,
              isPublished: true,
              authorId: user?.uid || 'local-guest',
              authorName: user?.displayName || 'Admin',
            }
          : undefined;

      const codeToId = new Map<string, string>();
      if (targetMode === 'append-selected') {
        for (const existingInd of examIndicators) {
          codeToId.set(existingInd.code.trim(), existingInd.id);
        }
      }

      const newIndicators: Indicator[] = [];
      for (const rawInd of parsed.indicators) {
        const code = String(rawInd.code || `IND-${codeToId.size + 1}`).trim().slice(0, 32);
        if (targetMode === 'append-selected' && codeToId.has(code)) {
          continue;
        }
        const indId = sanitizeId('ind');
        codeToId.set(code, indId);
        newIndicators.push({
          id: indId,
          examId: targetExamId,
          code,
          topic: String(rawInd.topic || 'Topik Umum').slice(0, 120),
          description: String(rawInd.description || 'Indikator kompetensi sesuai kisi-kisi.').slice(0, 500),
          cognitiveLevel: (['L1 (Pemahaman)', 'L2 (Penerapan)', 'L3 (Penalaran)'].includes(
            rawInd.cognitiveLevel
          )
            ? rawInd.cognitiveLevel
            : 'L2 (Penerapan)') as CognitiveLevel,
          targetCount: Math.max(1, Math.min(100, Number(rawInd.targetCount) || 1)),
          isPublished: isPublishedTarget,
          authorId: user?.uid || 'local-guest',
        });
      }

      const fallbackIndId = Array.from(codeToId.values())[0] || sanitizeId('ind');
      const newQuestions: Question[] = [];
      for (const rawQ of parsed.questions) {
        const indCode = String(rawQ.indicatorCode || 'IND-01').trim().slice(0, 32);
        const indId = codeToId.get(indCode) || fallbackIndId;
        const opts = Array.isArray(rawQ.options)
          ? rawQ.options.map((o: unknown) => String(o)).filter((o: string) => o.trim().length > 0).slice(0, 5)
          : ['Opsi A', 'Opsi B'];
        while (opts.length < 2) {
          opts.push(`Opsi ${opts.length + 1}`);
        }

        newQuestions.push({
          id: sanitizeId('q'),
          examId: targetExamId,
          indicatorId: indId,
          indicatorCode: indCode,
          stem: String(rawQ.stem || 'Pertanyaan CBT').slice(0, 2000),
          options: opts,
          correctIndex: Math.max(0, Math.min(opts.length - 1, Number(rawQ.correctIndex) || 0)),
          explanation: String(rawQ.explanation || 'Pembahasan soal sesuai indikator.').slice(0, 2500),
          errorTips: String(rawQ.errorTips || '').slice(0, 800),
          difficulty: (['Mudah', 'Sedang', 'Sulit'].includes(rawQ.difficulty)
            ? rawQ.difficulty
            : 'Sedang') as DifficultyLevel,
          points: Math.max(1, Math.min(100, Number(rawQ.points) || 10)),
          isPublished: isPublishedTarget,
          authorId: user?.uid || 'local-guest',
        });
      }

      if (user) {
        await batchImportExamBundle(user, {
          newExam: newExamObj,
          indicators: newIndicators,
          questions: newQuestions,
        });
      } else {
        if (newExamObj) onLocalUpsertExam(newExamObj);
        newIndicators.forEach((ind) => onLocalUpsertIndicator(ind));
        newQuestions.forEach((q) => onLocalUpsertQuestion(q));
      }

      setSelectedExamId(targetExamId);
      setImportJsonText('');
      setUploadedFileName(null);
      setSubTab('questions');
      notify(
        'success',
        targetMode === 'append-selected'
          ? `Berhasil menambahkan ${newIndicators.length} indikator baru dan ${newQuestions.length} butir soal ke paket "${selectedExam?.title}".`
          : `Berhasil mengimpor paket baru dengan ${newIndicators.length} indikator dan ${newQuestions.length} butir soal.`
      );
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Gagal mengimpor data JSON.');
    } finally {
      setBusy(false);
    }
  };

  const [copiedPortalLink, setCopiedPortalLink] = useState<'student' | 'admin' | null>(null);
  const studentPortalUrl = typeof window !== 'undefined' ? `${window.location.origin}/` : '/';
  const adminPortalUrl = typeof window !== 'undefined' ? `${window.location.origin}/cpanel` : '/cpanel';

  const handleCopyPortalLink = async (kind: 'student' | 'admin', url: string) => {
    await navigator.clipboard.writeText(url);
    setCopiedPortalLink(kind);
    window.setTimeout(() => setCopiedPortalLink(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Manajemen Bank Soal &amp; Kisi-Kisi
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Atur indikator soal, kelola butir soal beserta pembahasan, dan uji randomisasi otomatis.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto shrink-0">
          <button
            type="button"
            onClick={() => setSubTab('import')}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] bg-white border border-slate-200 text-slate-700 text-sm font-semibold rounded-lg hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Upload className="w-4 h-4" />
            <span>Upload JSON</span>
          </button>
          <button
            type="button"
            onClick={handleOpenNewExam}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] bg-sky-600 text-white text-sm font-semibold rounded-lg hover:bg-sky-700 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Buat Paket Ujian Baru</span>
          </button>
        </div>
      </div>

      {/* Portal Links Bar for Admin */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-0.5 min-w-0">
          <p className="text-xs font-semibold text-slate-900">Tautan Portal Terpisah</p>
          <p className="text-xs text-slate-600">
            Bagikan tautan Portal Siswa kepada peserta ujian. Portal Admin hanya dapat dibuka oleh akun Anda ({ADMIN_EMAIL}).
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleCopyPortalLink('student', studentPortalUrl)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] bg-sky-50 border border-sky-200 text-sky-800 text-xs font-semibold rounded-lg hover:bg-sky-100 cursor-pointer whitespace-nowrap shrink-0"
          >
            {copiedPortalLink === 'student' ? (
              <Check className="w-3.5 h-3.5 text-emerald-600" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            <span>{copiedPortalLink === 'student' ? 'Link Siswa Tersalin' : 'Salin Link Portal Siswa'}</span>
          </button>
          <button
            type="button"
            onClick={() => handleCopyPortalLink('admin', adminPortalUrl)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] bg-white border border-slate-200 text-slate-700 text-xs font-medium rounded-lg hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
          >
            {copiedPortalLink === 'admin' ? (
              <Check className="w-3.5 h-3.5 text-emerald-600" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            <span>{copiedPortalLink === 'admin' ? 'Link Admin Tersalin' : 'Salin Link Portal Admin'}</span>
          </button>
        </div>
      </div>

      {!user && (
        <div className="bg-sky-50 border border-sky-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-sm text-slate-700">
            Masuk dengan akun Google Admin untuk menyinkronkan Bank Soal ke Cloud.
          </p>
          <button
            type="button"
            onClick={onRequestSignIn}
            className="px-3.5 py-2 min-h-[40px] bg-sky-600 text-white text-xs font-semibold rounded-lg hover:bg-sky-700 cursor-pointer whitespace-nowrap shrink-0"
          >
            Masuk Google
          </button>
        </div>
      )}

      {statusMessage && (
        <div
          className={`rounded-xl p-4 border text-sm font-medium ${
            statusMessage.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-rose-50 border-rose-200 text-rose-800'
          }`}
        >
          {statusMessage.text}
        </div>
      )}

      {/* Package Selector Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex-1 min-w-0">
            <label htmlFor="select-exam-bank" className="block text-xs font-medium text-slate-500 mb-1.5">
              Pilih Paket Ujian yang Dikelola
            </label>
            <select
              id="select-exam-bank"
              value={selectedExam?.id || ''}
              onChange={(e) => {
                setSelectedExamId(e.target.value);
                setFilterIndicatorId('all');
                setPreviewDraw([]);
              }}
              className="w-full px-3.5 py-2.5 min-h-[44px] text-sm font-medium bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600"
            >
              {exams.map((ex) => (
                <option key={ex.id} value={ex.id}>
                  {ex.subject} — {ex.title} {ex.isBuiltIn ? '(Template Bawaan)' : ''}
                </option>
              ))}
            </select>
          </div>

          {selectedExam && (
            <div className="flex flex-wrap items-center gap-2 shrink-0 lg:pt-5">
              {canEditSelectedExam ? (
                <>
                  <button
                    type="button"
                    onClick={handleOpenEditExam}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[42px] bg-white border border-slate-200 text-slate-700 text-xs font-medium rounded-lg hover:bg-slate-50 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit Pengaturan</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId({ type: 'exam', id: selectedExam.id })}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[42px] bg-white border border-rose-200 text-rose-700 text-xs font-medium rounded-lg hover:bg-rose-50 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Hapus Paket</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  disabled={busy}
                  onClick={handleCloneToEditable}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[42px] bg-white border border-slate-200 text-slate-700 text-xs font-semibold rounded-lg hover:bg-slate-50 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Duplikasi untuk Diedit</span>
                </button>
              )}

              <button
                type="button"
                disabled={examQuestions.length === 0}
                onClick={() => onStartExam(selectedExam)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[42px] bg-emerald-600 text-white text-xs font-semibold rounded-lg hover:bg-emerald-700 disabled:opacity-40 cursor-pointer"
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>Simulasi Ujian Ini</span>
              </button>
            </div>
          )}
        </div>

        {selectedExam && (
          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 tabular-nums">
            <span>Durasi: {selectedExam.durationMinutes} menit</span>
            <span aria-hidden="true">·</span>
            <span>KKM: {selectedExam.passingScore}</span>
            <span aria-hidden="true">·</span>
            <span>
              Target Soal Sesi: {selectedExam.questionCount} (Tersedia {examQuestions.length} di
              bank)
            </span>
            <span aria-hidden="true">·</span>
            <span>Acak Urutan Soal: {selectedExam.shuffleQuestions ? 'Aktif' : 'Nonaktif'}</span>
            <span aria-hidden="true">·</span>
            <span>Acak Pilihan: {selectedExam.shuffleOptions ? 'Aktif' : 'Nonaktif'}</span>
          </div>
        )}
      </div>

      {selectedExam && (
        <>
          {/* Sub-navigation Tabs */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit overflow-x-auto max-w-full">
            <button
              type="button"
              onClick={() => setSubTab('questions')}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                subTab === 'questions'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Bank Soal ({examQuestions.length})
            </button>
            <button
              type="button"
              onClick={() => setSubTab('indicators')}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                subTab === 'indicators'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Indikator Kisi-Kisi ({examIndicators.length})
            </button>
            <button
              type="button"
              onClick={() => setSubTab('import')}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                subTab === 'import'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Impor / Upload JSON
            </button>
            <button
              type="button"
              onClick={() => setSubTab('randomizer')}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                subTab === 'randomizer'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Uji Randomisasi
            </button>
          </div>

          {/* TAB 1: QUESTIONS */}
          {subTab === 'questions' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <select
                  value={filterIndicatorId}
                  onChange={(e) => setFilterIndicatorId(e.target.value)}
                  className="px-3.5 py-2 min-h-[42px] text-sm bg-white border border-slate-200 rounded-lg text-slate-700"
                >
                  <option value="all">Semua Indikator ({examQuestions.length} Soal)</option>
                  {examIndicators.map((ind) => (
                    <option key={ind.id} value={ind.id}>
                      {ind.code} — {ind.topic}
                    </option>
                  ))}
                </select>

                {canEditSelectedExam && (
                  <button
                    type="button"
                    onClick={handleOpenNewQuestion}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] bg-sky-600 text-white text-sm font-semibold rounded-lg hover:bg-sky-700 cursor-pointer whitespace-nowrap"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Tambah Butir Soal</span>
                  </button>
                )}
              </div>

              {filteredQuestions.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-xl p-10 text-center text-sm text-slate-500">
                  Belum ada butir soal untuk filter ini.
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredQuestions.map((q, idx) => (
                    <article
                      key={q.id}
                      className="bg-white border border-slate-200 rounded-xl p-5 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span className="font-bold text-slate-900 tabular-nums">#{idx + 1}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-sky-700">{q.indicatorCode}</span>
                          <span aria-hidden="true">·</span>
                          <span>{q.difficulty}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{q.points} Poin</span>
                        </div>

                        {canEditSelectedExam && (
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                setQForm({
                                  open: true,
                                  isNew: false,
                                  id: q.id,
                                  indicatorId: q.indicatorId,
                                  stem: q.stem,
                                  options: [...q.options],
                                  correctIndex: q.correctIndex,
                                  explanation: q.explanation,
                                  errorTips: q.errorTips,
                                  difficulty: q.difficulty,
                                  points: q.points,
                                })
                              }
                              className="p-2 text-slate-500 hover:text-sky-700 rounded-lg hover:bg-slate-50 cursor-pointer"
                              aria-label="Edit soal"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId({ type: 'question', id: q.id })}
                              className="p-2 text-slate-500 hover:text-rose-700 rounded-lg hover:bg-rose-50 cursor-pointer"
                              aria-label="Hapus soal"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </div>

                      <p className="text-sm sm:text-base text-slate-900 font-medium leading-relaxed">
                        {q.stem}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.options.map((opt, optIdx) => (
                          <div
                            key={`${q.id}-opt-${optIdx}`}
                            className={`px-3 py-2 rounded-lg border text-xs sm:text-sm flex items-center gap-2 ${
                              optIdx === q.correctIndex
                                ? 'bg-emerald-50 border-emerald-200 text-emerald-900 font-medium'
                                : 'bg-slate-50 border-slate-200 text-slate-700'
                            }`}
                          >
                            <span className="font-mono-tabular font-bold">
                              {OPTION_LETTERS[optIdx]}.
                            </span>
                            <span className="flex-1">{opt}</span>
                            {optIdx === q.correctIndex && (
                              <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                            )}
                          </div>
                        ))}
                      </div>

                      <div className="pt-2 border-t border-slate-100 text-xs text-slate-600 space-y-1">
                        {q.errorTips && (
                          <p>
                            <strong className="text-amber-800">Letak Kesalahan Umum:</strong>{' '}
                            {q.errorTips}
                          </p>
                        )}
                        <p>
                          <strong className="text-sky-800">Pembahasan:</strong> {q.explanation}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: INDICATORS */}
          {subTab === 'indicators' && (
            <div className="space-y-4">
              <div className="flex justify-end">
                {canEditSelectedExam && (
                  <button
                    type="button"
                    onClick={handleOpenNewIndicator}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] bg-sky-600 text-white text-sm font-semibold rounded-lg hover:bg-sky-700 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Tambah Indikator Kisi-Kisi</span>
                  </button>
                )}
              </div>

              <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
                {examIndicators.length === 0 ? (
                  <p className="p-8 text-center text-sm text-slate-500">
                    Belum ada indikator pada paket ujian ini.
                  </p>
                ) : (
                  examIndicators.map((ind) => {
                    const countInBank = examQuestions.filter((q) => q.indicatorId === ind.id).length;
                    return (
                      <div
                        key={ind.id}
                        className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                            <span className="font-bold text-sky-700">{ind.code}</span>
                            <span aria-hidden="true">·</span>
                            <span>{ind.cognitiveLevel}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">
                              Kuota Acak: {ind.targetCount} soal (Bank: {countInBank})
                            </span>
                          </div>
                          <h3 className="text-base font-bold text-slate-900">{ind.topic}</h3>
                          <p className="text-sm text-slate-600">{ind.description}</p>
                        </div>

                        {canEditSelectedExam && (
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() =>
                                setIndForm({
                                  open: true,
                                  isNew: false,
                                  id: ind.id,
                                  code: ind.code,
                                  topic: ind.topic,
                                  description: ind.description,
                                  cognitiveLevel: ind.cognitiveLevel,
                                  targetCount: ind.targetCount,
                                })
                              }
                              className="p-2 text-slate-500 hover:text-sky-700 rounded-lg hover:bg-slate-50 cursor-pointer"
                              aria-label="Edit indikator"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId({ type: 'indicator', id: ind.id })}
                              className="p-2 text-slate-500 hover:text-rose-700 rounded-lg hover:bg-rose-50 cursor-pointer"
                              aria-label="Hapus indikator"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}

          {/* TAB 3: DEDICATED IMPOR / UPLOAD JSON */}
          {subTab === 'import' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left: Ready-Made Templates & Upload File Zone */}
              <section className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    Upload &amp; Template JSON Siap Pakai
                  </h2>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Unggah file <span className="font-mono">.json</span> Anda atau gunakan contoh
                    JSON yang sudah tersedia untuk memasukkan banyak indikator dan soal sekaligus.
                  </p>
                </div>

                {/* Drag-and-drop / File Picker */}
                <label
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDraggingFile(true);
                  }}
                  onDragLeave={() => setIsDraggingFile(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDraggingFile(false);
                    const file = e.dataTransfer.files?.[0];
                    if (file) handleReadJsonFile(file);
                  }}
                  className={`block border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-colors ${
                    isDraggingFile
                      ? 'border-sky-500 bg-sky-50'
                      : 'border-slate-300 bg-slate-50 hover:border-sky-400 hover:bg-sky-50/40'
                  }`}
                >
                  <Upload className="w-7 h-7 text-sky-600 mx-auto mb-2" />
                  <p className="text-sm font-semibold text-slate-900">
                    Klik untuk Pilih File .json atau Tarik ke Sini
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    {uploadedFileName
                      ? `File terpilih: ${uploadedFileName}`
                      : 'Mendukung format JSON paket ujian, indikator, dan soal.'}
                  </p>
                  <input
                    type="file"
                    accept=".json,application/json"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleReadJsonFile(file);
                      e.target.value = '';
                    }}
                  />
                </label>

                {/* Prebuilt JSON Templates */}
                <div className="space-y-3 pt-2 border-t border-slate-100">
                  <p className="text-xs font-semibold text-slate-800">
                    JSON yang Sudah Tersedia Sebelumnya:
                  </p>

                  <div className="border border-slate-200 rounded-lg p-3.5 bg-slate-50 space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-semibold text-slate-900">
                          Template Contoh Informatika Kelas X (4 Soal Siap Pakai)
                        </p>
                        <p className="text-[11px] text-slate-600 mt-0.5">
                          Berisi 2 indikator KD 2.1 &amp; KD 5.1 lengkap dengan kunci, letak
                          kesalahan, dan pembahasan.
                        </p>
                      </div>
                      <FileJson className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleLoadPrebuiltJson('template')}
                        className="px-3 py-1.5 min-h-[36px] bg-sky-600 text-white text-xs font-semibold rounded-md hover:bg-sky-700 cursor-pointer"
                      >
                        Muat ke Editor
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          downloadJsonFile(
                            SAMPLE_JSON_TEMPLATE,
                            'template-kisi-soal-informatika.json'
                          )
                        }
                        className="inline-flex items-center gap-1 px-3 py-1.5 min-h-[36px] bg-white border border-slate-200 text-slate-700 text-xs font-medium rounded-md hover:bg-slate-100 cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Unduh .json</span>
                      </button>
                    </div>
                  </div>

                  {selectedExam && (
                    <div className="border border-slate-200 rounded-lg p-3.5 bg-slate-50 space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-slate-900 truncate">
                            Paket Aktif: {selectedExam.title}
                          </p>
                          <p className="text-[11px] text-slate-600 mt-0.5 tabular-nums">
                            {examIndicators.length} indikator · {examQuestions.length} butir soal
                          </p>
                        </div>
                        <FileJson className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleLoadPrebuiltJson('current')}
                          className="px-3 py-1.5 min-h-[36px] bg-slate-900 text-white text-xs font-semibold rounded-md hover:bg-slate-800 cursor-pointer"
                        >
                          Salin ke Editor
                        </button>
                        <button
                          type="button"
                          onClick={handleExportJson}
                          className="inline-flex items-center gap-1 px-3 py-1.5 min-h-[36px] bg-white border border-slate-200 text-slate-700 text-xs font-medium rounded-md hover:bg-slate-100 cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Ekspor .json</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </section>

              {/* Right: JSON Editor, Validation Summary & Import Actions */}
              <section className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-base font-bold text-slate-900">
                      Editor &amp; Pratinjau Impor JSON
                    </h2>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Periksa atau sesuaikan isi JSON sebelum disimpan ke Bank Soal Firestore.
                    </p>
                  </div>
                  {importJsonText.trim() && (
                    <button
                      type="button"
                      onClick={() => {
                        setImportJsonText('');
                        setUploadedFileName(null);
                      }}
                      className="text-xs font-medium text-slate-500 hover:text-slate-800 underline cursor-pointer"
                    >
                      Bersihkan Editor
                    </button>
                  )}
                </div>

                <textarea
                  rows={12}
                  value={importJsonText}
                  onChange={(e) => setImportJsonText(e.target.value)}
                  placeholder='Pilih file .json, klik "Muat ke Editor" pada template di samping, atau tempel JSON Anda di sini...'
                  className="w-full p-3.5 text-xs font-mono bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600 leading-relaxed"
                />

                {parsedJsonPreview && (
                  <div
                    className={`rounded-lg p-3.5 border text-xs ${
                      parsedJsonPreview.valid
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                        : 'bg-rose-50 border-rose-200 text-rose-800'
                    }`}
                  >
                    {parsedJsonPreview.valid ? (
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold">
                          JSON Valid: {parsedJsonPreview.examTitle} ({parsedJsonPreview.subject})
                        </span>
                        <span className="tabular-nums font-medium">
                          {parsedJsonPreview.indicatorCount} Indikator ·{' '}
                          {parsedJsonPreview.questionCount} Soal siap diimpor
                        </span>
                      </div>
                    ) : (
                      <p className="font-medium">{parsedJsonPreview.error}</p>
                    )}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
                  {selectedExam && canEditSelectedExam && (
                    <button
                      type="button"
                      disabled={busy || !parsedJsonPreview?.valid}
                      onClick={() => handleImportJson('append-selected')}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[42px] bg-white border border-slate-300 text-slate-800 text-xs font-semibold rounded-lg hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Tambahkan ke Paket Terpilih</span>
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={busy || !parsedJsonPreview?.valid}
                    onClick={() => handleImportJson('new-exam')}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[42px] bg-sky-600 text-white text-xs font-semibold rounded-lg hover:bg-sky-700 disabled:opacity-40 cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>{busy ? 'Mengimpor...' : 'Impor Menjadi Paket Baru'}</span>
                  </button>
                </div>
              </section>
            </div>
          )}

          {/* TAB 4: RANDOMIZER */}
          {subTab === 'randomizer' && (
            <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    Uji Randomisasi Soal &amp; Opsi
                  </h2>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Simulasikan urutan soal dan acak opsi yang akan diterima satu siswa.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleRunRandomPreview}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] bg-sky-600 text-white text-xs font-semibold rounded-lg hover:bg-sky-700 cursor-pointer whitespace-nowrap"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  <span>Acak Sekarang</span>
                </button>
              </div>

              {previewDraw.length === 0 ? (
                <p className="text-sm text-slate-500 py-6 text-center border border-dashed border-slate-200 rounded-lg">
                  Klik &ldquo;Acak Sekarang&rdquo; untuk melihat contoh hasil penarikan soal acak
                  sesuai kuota indikator.
                </p>
              ) : (
                <div className="divide-y divide-slate-100 max-h-96 overflow-y-auto">
                  {previewDraw.map((item, idx) => (
                    <div key={`${item.question.id}-${idx}`} className="py-3 text-xs space-y-1">
                      <div className="flex items-center justify-between text-slate-500">
                        <span className="font-semibold text-slate-900 tabular-nums">
                          Urutan #{idx + 1} · {item.question.indicatorCode}
                        </span>
                        <span>
                          Kunci Acak: {OPTION_LETTERS[item.displayCorrectIndex]}
                        </span>
                      </div>
                      <p className="text-slate-700 line-clamp-2">{item.question.stem}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}
        </>
      )}

      {/* MODAL: EXAM FORM */}
      {examForm && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveExamForm}
            className="bg-white border border-slate-200 rounded-xl max-w-lg w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">
                {examForm.isNew ? 'Buat Paket Ujian Baru' : 'Edit Pengaturan Paket'}
              </h3>
              <button
                type="button"
                onClick={() => setExamForm(null)}
                className="p-1 text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Judul Paket Ujian</label>
                <input
                  type="text"
                  required
                  maxLength={140}
                  value={examForm.title}
                  onChange={(e) => setExamForm({ ...examForm, title: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Mata Pelajaran</label>
                <input
                  type="text"
                  required
                  maxLength={80}
                  value={examForm.subject}
                  onChange={(e) => setExamForm({ ...examForm, subject: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Deskripsi</label>
                <textarea
                  rows={2}
                  maxLength={600}
                  value={examForm.description}
                  onChange={(e) => setExamForm({ ...examForm, description: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Durasi (Menit)</label>
                  <input
                    type="number"
                    min={1}
                    max={300}
                    value={examForm.durationMinutes}
                    onChange={(e) =>
                      setExamForm({ ...examForm, durationMinutes: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">KKM</label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={examForm.passingScore}
                    onChange={(e) =>
                      setExamForm({ ...examForm, passingScore: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Jml Soal Sesi</label>
                  <input
                    type="number"
                    min={1}
                    max={200}
                    value={examForm.questionCount}
                    onChange={(e) =>
                      setExamForm({ ...examForm, questionCount: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                  />
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={examForm.shuffleQuestions}
                    onChange={(e) =>
                      setExamForm({ ...examForm, shuffleQuestions: e.target.checked })
                    }
                  />
                  <span>Acak urutan soal per siswa (Randomisasi Indikator)</span>
                </label>
                <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={examForm.shuffleOptions}
                    onChange={(e) =>
                      setExamForm({ ...examForm, shuffleOptions: e.target.checked })
                    }
                  />
                  <span>Acak urutan pilihan jawaban (A–E)</span>
                </label>
                <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={examForm.isPublished}
                    onChange={(e) => setExamForm({ ...examForm, isPublished: e.target.checked })}
                  />
                  <span>Terbitkan ke Portal Ujian Siswa</span>
                </label>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setExamForm(null)}
                className="px-4 py-2 text-sm font-medium text-slate-700 border border-slate-200 rounded-lg cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={busy}
                className="px-4 py-2 text-sm font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 cursor-pointer"
              >
                Simpan Paket
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL: INDICATOR FORM */}
      {indForm && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveIndicatorForm}
            className="bg-white border border-slate-200 rounded-xl max-w-lg w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">
                {indForm.isNew ? 'Tambah Indikator Kisi-Kisi' : 'Edit Indikator Kisi-Kisi'}
              </h3>
              <button
                type="button"
                onClick={() => setIndForm(null)}
                className="p-1 text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Kode Indikator</label>
                  <input
                    type="text"
                    required
                    maxLength={32}
                    value={indForm.code}
                    onChange={(e) => setIndForm({ ...indForm, code: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Kuota Soal Acak</label>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={indForm.targetCount}
                    onChange={(e) => setIndForm({ ...indForm, targetCount: Number(e.target.value) })}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Materi Pokok</label>
                <input
                  type="text"
                  required
                  maxLength={120}
                  value={indForm.topic}
                  onChange={(e) => setIndForm({ ...indForm, topic: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Level Kognitif</label>
                <select
                  value={indForm.cognitiveLevel}
                  onChange={(e) =>
                    setIndForm({ ...indForm, cognitiveLevel: e.target.value as CognitiveLevel })
                  }
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                >
                  <option value="L1 (Pemahaman)">L1 (Pemahaman)</option>
                  <option value="L2 (Penerapan)">L2 (Penerapan)</option>
                  <option value="L3 (Penalaran)">L3 (Penalaran)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Rumusan Indikator Soal
                </label>
                <textarea
                  rows={3}
                  required
                  maxLength={500}
                  value={indForm.description}
                  onChange={(e) => setIndForm({ ...indForm, description: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setIndForm(null)}
                className="px-4 py-2 text-sm font-medium text-slate-700 border border-slate-200 rounded-lg cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={busy}
                className="px-4 py-2 text-sm font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 cursor-pointer"
              >
                Simpan Indikator
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL: QUESTION FORM */}
      {qForm && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveQuestionForm}
            className="bg-white border border-slate-200 rounded-xl max-w-2xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">
                {qForm.isNew ? 'Tambah Butir Soal' : 'Edit Butir Soal'}
              </h3>
              <button
                type="button"
                onClick={() => setQForm(null)}
                className="p-1 text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-1">
                  <label className="block text-xs font-medium text-slate-700 mb-1">Indikator</label>
                  <select
                    value={qForm.indicatorId}
                    onChange={(e) => setQForm({ ...qForm, indicatorId: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                  >
                    {examIndicators.map((ind) => (
                      <option key={ind.id} value={ind.id}>
                        {ind.code} — {ind.topic}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Kesulitan</label>
                  <select
                    value={qForm.difficulty}
                    onChange={(e) =>
                      setQForm({ ...qForm, difficulty: e.target.value as DifficultyLevel })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                  >
                    <option value="Mudah">Mudah</option>
                    <option value="Sedang">Sedang</option>
                    <option value="Sulit">Sulit</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Bobot Poin</label>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={qForm.points}
                    onChange={(e) => setQForm({ ...qForm, points: Number(e.target.value) })}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Teks Soal</label>
                <textarea
                  rows={3}
                  required
                  maxLength={2000}
                  value={qForm.stem}
                  onChange={(e) => setQForm({ ...qForm, stem: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-medium text-slate-700">
                    Pilihan Jawaban (Pilih Kunci Benar)
                  </label>
                  {qForm.options.length < 5 && (
                    <button
                      type="button"
                      onClick={() => setQForm({ ...qForm, options: [...qForm.options, ''] })}
                      className="text-xs text-sky-700 font-medium hover:underline cursor-pointer"
                    >
                      + Tambah Opsi E
                    </button>
                  )}
                </div>
                {qForm.options.map((opt, idx) => (
                  <div key={`opt-edit-${idx}`} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="correct-option-radio"
                      checked={qForm.correctIndex === idx}
                      onChange={() => setQForm({ ...qForm, correctIndex: idx })}
                      aria-label={`Tandai opsi ${OPTION_LETTERS[idx]} sebagai benar`}
                    />
                    <span className="text-xs font-mono-tabular font-bold w-4">
                      {OPTION_LETTERS[idx]}.
                    </span>
                    <input
                      type="text"
                      required={idx < 2}
                      maxLength={500}
                      value={opt}
                      onChange={(e) => {
                        const updated = [...qForm.options];
                        updated[idx] = e.target.value;
                        setQForm({ ...qForm, options: updated });
                      }}
                      placeholder={`Opsi ${OPTION_LETTERS[idx]}`}
                      className="flex-1 px-3 py-2 text-sm border border-slate-200 rounded-lg"
                    />
                  </div>
                ))}
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Letak Kesalahan Umum (Membantu Siswa Mengetahui Jebakan Soal)
                </label>
                <textarea
                  rows={2}
                  maxLength={800}
                  value={qForm.errorTips}
                  onChange={(e) => setQForm({ ...qForm, errorTips: e.target.value })}
                  placeholder="Contoh: Siswa sering lupa mengonversi cm³ ke liter sebelum membagi dengan debit..."
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Pembahasan Lengkap Langkah demi Langkah
                </label>
                <textarea
                  rows={3}
                  required
                  maxLength={2500}
                  value={qForm.explanation}
                  onChange={(e) => setQForm({ ...qForm, explanation: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setQForm(null)}
                className="px-4 py-2 text-sm font-medium text-slate-700 border border-slate-200 rounded-lg cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={busy}
                className="px-4 py-2 text-sm font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 cursor-pointer"
              >
                Simpan Soal
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL: DELETE CONFIRMATION */}
      {confirmDeleteId && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-xl max-w-sm w-full p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-900">Hapus Data Terpilih?</h3>
            <p className="text-sm text-slate-600">
              Tindakan ini tidak dapat dibatalkan setelah dihapus.
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmDeleteId(null)}
                className="px-4 py-2 text-sm font-medium text-slate-700 border border-slate-200 rounded-lg cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={handleConfirmDelete}
                className="px-4 py-2 text-sm font-semibold text-white bg-rose-600 rounded-lg hover:bg-rose-700 cursor-pointer"
              >
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
