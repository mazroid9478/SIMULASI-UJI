import React, { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { Menu, X } from 'lucide-react';
import { ActiveExamView } from './components/ActiveExamView';
import { AdminLoginView } from './components/AdminLoginView';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ExamPortalView } from './components/ExamPortalView';
import { ExamResultView } from './components/ExamResultView';
import { GuideView } from './components/GuideView';
import { HistoryView } from './components/HistoryView';
import { QuestionBankView } from './components/QuestionBankView';
import { StudentResetView } from './components/StudentResetView';
import { SEED_EXAMS, SEED_INDICATORS, SEED_QUESTIONS } from './data/seedBank';
import { auth, formatFirebaseAuthError, googleProvider } from './firebase';
import {
  deleteAttempt,
  deleteAttemptsBatch,
  isAdminUser,
  saveAttempt,
  seedInformatikaBankIfNeeded,
  subscribeAttempts,
  subscribeExams,
  subscribeIndicators,
  subscribeQuestions,
} from './services/firestoreCbt';
import {
  AdminTab,
  ExamAttempt,
  ExamPackage,
  Indicator,
  PortalMode,
  Question,
  RandomizedQuestion,
  StudentTab,
} from './types/cbt';
import { buildRandomizedExam, gradeAttempt, sanitizeId } from './utils/cbtEngine';
import {
  getPortalModeFromLocation,
  getStudentPortalUrl,
  navigateToPortal,
} from './utils/portalRoute';

const STUDENT_PROFILE_KEY = 'simulasi_ujiku_student_profile_v1';
const STUDENT_ATTEMPTS_KEY = 'simulasi_ujiku_student_attempts_v1';

interface StudentProfile {
  studentId: string;
  fullName: string;
  className: string;
  saved: boolean;
}

function loadStudentProfile(): StudentProfile {
  if (typeof window === 'undefined') {
    return { studentId: 'siswa-default', fullName: '', className: '', saved: false };
  }
  try {
    const raw = window.localStorage.getItem(STUDENT_PROFILE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StudentProfile>;
      if (parsed.studentId && parsed.studentId.startsWith('siswa-')) {
        return {
          studentId: parsed.studentId,
          fullName: String(parsed.fullName || ''),
          className: String(parsed.className || ''),
          saved: Boolean(parsed.saved && parsed.fullName && parsed.className),
        };
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return {
    studentId: `siswa-${sanitizeId('id')}`.slice(0, 128),
    fullName: '',
    className: '',
    saved: false,
  };
}

function loadStudentAttempts(): ExamAttempt[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STUDENT_ATTEMPTS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed as ExamAttempt[];
    }
  } catch {
    // Ignore storage read errors
  }
  return [];
}

function mergeById<T extends { id: string }>(primary: T[], secondary: T[]): T[] {
  const map = new Map<string, T>();
  primary.forEach((item) => map.set(item.id, item));
  secondary.forEach((item) => {
    if (!map.has(item.id)) {
      map.set(item.id, item);
    }
  });
  return Array.from(map.values());
}

function CBTWorkspace() {
  const [portalMode, setPortalMode] = useState<PortalMode>(() => getPortalModeFromLocation());
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [studentTab, setStudentTab] = useState<StudentTab>('ujian');
  const [adminTab, setAdminTab] = useState<AdminTab>('bank-soal');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [studentProfile, setStudentProfile] = useState<StudentProfile>(() => loadStudentProfile());
  const [focusIdentityTrigger, setFocusIdentityTrigger] = useState(0);

  // Cloud state
  const [cloudExams, setCloudExams] = useState<ExamPackage[]>([]);
  const [cloudIndicators, setCloudIndicators] = useState<Indicator[]>([]);
  const [cloudQuestions, setCloudQuestions] = useState<Question[]>([]);
  const [cloudAttempts, setCloudAttempts] = useState<ExamAttempt[]>([]);

  // Student device attempts (also sent to Firestore for Admin recap)
  const [localExams, setLocalExams] = useState<ExamPackage[]>([]);
  const [localIndicators, setLocalIndicators] = useState<Indicator[]>([]);
  const [localQuestions, setLocalQuestions] = useState<Question[]>([]);
  const [localAttempts, setLocalAttempts] = useState<ExamAttempt[]>(() => loadStudentAttempts());

  // Active exam / result state
  const [activeSession, setActiveSession] = useState<{
    exam: ExamPackage;
    questions: RandomizedQuestion[];
  } | null>(null);
  const [activeResult, setActiveResult] = useState<ExamAttempt | null>(null);

  const userIsAdmin = isAdminUser(user);

  useEffect(() => {
    try {
      window.localStorage.setItem(STUDENT_PROFILE_KEY, JSON.stringify(studentProfile));
    } catch {
      // Ignore storage write errors
    }
  }, [studentProfile]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STUDENT_ATTEMPTS_KEY, JSON.stringify(localAttempts.slice(0, 50)));
    } catch {
      // Ignore storage write errors
    }
  }, [localAttempts]);

  useEffect(() => {
    const syncPortal = () => {
      setPortalMode(getPortalModeFromLocation());
      setActiveSession(null);
      setActiveResult(null);
      setMobileMenuOpen(false);
      setAuthError(null);
    };
    window.addEventListener('popstate', syncPortal);
    window.addEventListener('hashchange', syncPortal);
    return () => {
      window.removeEventListener('popstate', syncPortal);
      window.removeEventListener('hashchange', syncPortal);
    };
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (portalMode === 'admin') {
      if (!authReady || !user || !isAdminUser(user)) {
        setCloudExams([]);
        setCloudIndicators([]);
        setCloudQuestions([]);
        setCloudAttempts([]);
        return;
      }

      void seedInformatikaBankIfNeeded(user).catch((err) => {
        console.error('Seed check error:', err);
      });

      const unsubExams = subscribeExams(user, 'admin', setCloudExams);
      const unsubIndicators = subscribeIndicators(user, 'admin', setCloudIndicators);
      const unsubQuestions = subscribeQuestions(user, 'admin', setCloudQuestions);
      const unsubAttempts = subscribeAttempts(user, 'admin', setCloudAttempts);

      return () => {
        unsubExams();
        unsubIndicators();
        unsubQuestions();
        unsubAttempts();
      };
    }

    // Student Portal: subscribe directly to published exams, indicators & questions without requiring Google Login
    const unsubExams = subscribeExams(null, 'student', setCloudExams);
    const unsubIndicators = subscribeIndicators(null, 'student', setCloudIndicators);
    const unsubQuestions = subscribeQuestions(null, 'student', setCloudQuestions);
    setCloudAttempts([]);

    return () => {
      unsubExams();
      unsubIndicators();
      unsubQuestions();
    };
  }, [authReady, user, portalMode]);

  const allExams = useMemo(
    () => mergeById(cloudExams, mergeById(localExams, SEED_EXAMS)),
    [cloudExams, localExams]
  );

  const visibleExams = useMemo(
    () => (portalMode === 'admin' ? allExams : allExams.filter((e) => e.isPublished)),
    [allExams, portalMode]
  );

  const indicators = useMemo(
    () => mergeById(cloudIndicators, mergeById(localIndicators, SEED_INDICATORS)),
    [cloudIndicators, localIndicators]
  );

  const questions = useMemo(
    () => mergeById(cloudQuestions, mergeById(localQuestions, SEED_QUESTIONS)),
    [cloudQuestions, localQuestions]
  );

  const attempts = useMemo(
    () => (portalMode === 'admin' ? cloudAttempts : localAttempts),
    [portalMode, cloudAttempts, localAttempts]
  );

  const handleAdminSignIn = async () => {
    if (authBusy) return;
    setAuthError(null);
    setAuthBusy(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const msg = formatFirebaseAuthError(err);
      if (msg) setAuthError(msg);
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignOut = async () => {
    setAuthError(null);
    await signOut(auth);
  };

  const handleSaveStudentIdentity = (fullName: string, className: string) => {
    setStudentProfile((prev) => ({
      ...prev,
      fullName,
      className,
      saved: true,
    }));
  };

  const handleEditStudentIdentity = () => {
    setStudentProfile((prev) => ({ ...prev, saved: false }));
    setActiveResult(null);
    setStudentTab('ujian');
    setFocusIdentityTrigger((n) => n + 1);
  };

  const handleResetStudentIdentity = () => {
    setStudentProfile({
      studentId: `siswa-${sanitizeId('id')}`.slice(0, 128),
      fullName: '',
      className: '',
      saved: false,
    });
    setLocalAttempts([]);
    setActiveResult(null);
    setStudentTab('ujian');
    setFocusIdentityTrigger((n) => n + 1);
  };

  const effectiveStudentDisplayName =
    portalMode === 'admin'
      ? user?.displayName || 'Admin Pratinjau'
      : studentProfile.fullName && studentProfile.className
        ? `${studentProfile.fullName} (${studentProfile.className})`
        : 'Peserta Simulasi';

  const handleStartExam = (exam: ExamPackage) => {
    const drawn = buildRandomizedExam(exam, indicators, questions);
    setActiveResult(null);
    setActiveSession({ exam, questions: drawn });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitExam = async (
    selections: Record<string, number | null>,
    durationSpentSeconds: number
  ) => {
    if (!activeSession) return;

    const graded = gradeAttempt({
      exam: activeSession.exam,
      randomizedQuestions: activeSession.questions,
      selections,
      studentId: portalMode === 'admin' && user ? user.uid : studentProfile.studentId,
      studentName: effectiveStudentDisplayName,
      durationSpentSeconds,
    });

    setActiveSession(null);
    setActiveResult(graded);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (portalMode === 'student') {
      setLocalAttempts((prev) => [graded, ...prev]);
    }

    try {
      await saveAttempt(portalMode === 'admin' ? user : null, graded);
    } catch (err) {
      console.error('Gagal mengirim nilai ke cloud:', err);
    }
  };

  const handleDeleteAttempt = async (attemptId: string) => {
    if (portalMode === 'admin' && userIsAdmin) {
      await deleteAttempt(attemptId);
    } else {
      setLocalAttempts((prev) => prev.filter((a) => a.id !== attemptId));
    }
  };

  const handleResetAttemptsBatch = async (attemptIds: string[]) => {
    if (portalMode === 'admin' && userIsAdmin) {
      await deleteAttemptsBatch(attemptIds);
    }
  };

  const studentNavItems: { id: StudentTab; label: string }[] = [
    { id: 'ujian', label: 'Ujian' },
  ];

  const adminNavItems: { id: AdminTab; label: string }[] = [
    { id: 'bank-soal', label: 'Bank Soal' },
    { id: 'riwayat-nilai', label: 'Riwayat Nilai' },
    { id: 'reset-siswa', label: 'Reset Siswa' },
    { id: 'pratinjau', label: 'Pratinjau Ujian' },
    { id: 'panduan', label: 'Panduan' },
  ];

  const handleStudentNavClick = (tab: StudentTab) => {
    if (activeSession) return;
    setActiveResult(null);
    setStudentTab(tab);
    setMobileMenuOpen(false);
  };

  const handleAdminNavClick = (tab: AdminTab) => {
    if (activeSession) return;
    setActiveResult(null);
    setAdminTab(tab);
    setMobileMenuOpen(false);
  };

  const handlePortalLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    target: PortalMode
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (activeSession) return;
    navigateToPortal(target);
  };

  const isAdminAuthenticated = portalMode === 'admin' && userIsAdmin;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => {
              if (portalMode === 'admin') handleAdminNavClick('bank-soal');
              else handleStudentNavClick('ujian');
            }}
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            SIMULASI UJIKU
          </button>

          {/* Zone 2: Clean Single-line Navigation Links */}
          {portalMode === 'admin' ? (
            isAdminAuthenticated ? (
              <nav
                aria-label="Navigasi Portal Admin"
                className="hidden md:flex items-center gap-6 text-sm font-medium"
              >
                {adminNavItems.map((item) => {
                  const isActive = adminTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      disabled={Boolean(activeSession)}
                      onClick={() => handleAdminNavClick(item.id)}
                      className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                        isActive
                          ? 'border-sky-600 text-slate-900 font-semibold'
                          : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </nav>
            ) : (
              <nav
                aria-label="Navigasi Portal"
                className="hidden md:flex items-center gap-6 text-sm font-medium"
              >
                <a
                  href={getStudentPortalUrl()}
                  onClick={(e) => handlePortalLinkClick(e, 'student')}
                  className="py-1 border-b-2 border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300 transition-colors whitespace-nowrap shrink-0"
                >
                  Portal Siswa
                </a>
                <span className="py-1 border-b-2 border-sky-600 text-slate-900 font-semibold whitespace-nowrap shrink-0">
                  Portal Admin
                </span>
              </nav>
            )
          ) : (
            <nav
              aria-label="Navigasi Portal Siswa"
              className="hidden md:flex items-center gap-6 text-sm font-medium"
            >
              {studentNavItems.map((item) => {
                const isActive = studentTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={Boolean(activeSession)}
                    onClick={() => handleStudentNavClick(item.id)}
                    className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                      isActive
                        ? 'border-sky-600 text-slate-900 font-semibold'
                        : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          )}

          {/* Zone 3: 1 Primary Action + Mobile Menu Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            {portalMode === 'admin' ? (
              user ? (
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="px-4 py-2 min-h-[40px] text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer max-w-[180px] truncate"
                >
                  Keluar ({user.displayName?.split(' ')[0] || 'Admin'})
                </button>
              ) : (
                <button
                  type="button"
                  disabled={authBusy}
                  onClick={handleAdminSignIn}
                  className="px-4 py-2 min-h-[40px] text-xs font-semibold text-white bg-sky-600 hover:bg-sky-700 disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {authBusy ? 'Membuka Google...' : 'Masuk Admin'}
                </button>
              )
            ) : studentProfile.saved ? (
              <button
                type="button"
                disabled={Boolean(activeSession)}
                onClick={handleEditStudentIdentity}
                className="px-4 py-2 min-h-[40px] text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer max-w-[200px] truncate"
              >
                {studentProfile.fullName} ({studentProfile.className})
              </button>
            ) : (
              <button
                type="button"
                disabled={Boolean(activeSession)}
                onClick={handleEditStudentIdentity}
                className="px-4 py-2 min-h-[40px] text-xs font-semibold text-white bg-sky-600 hover:bg-sky-700 disabled:opacity-40 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Isi Data Siswa
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Menu navigasi"
              className="md:hidden p-2 min-h-[40px] min-w-[40px] text-slate-700 hover:bg-slate-100 rounded-lg cursor-pointer flex items-center justify-center"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        {mobileMenuOpen && !activeSession && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-2 space-y-1">
            {portalMode === 'admin' ? (
              isAdminAuthenticated ? (
                adminNavItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleAdminNavClick(item.id)}
                    className={`w-full text-left px-3 py-2.5 min-h-[44px] rounded-lg text-sm font-medium cursor-pointer ${
                      adminTab === item.id
                        ? 'bg-sky-50 text-sky-700 font-semibold'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </button>
                ))
              ) : (
                <a
                  href={getStudentPortalUrl()}
                  onClick={(e) => handlePortalLinkClick(e, 'student')}
                  className="block w-full text-left px-3 py-2.5 min-h-[44px] rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Buka Portal Siswa
                </a>
              )
            ) : (
              studentNavItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleStudentNavClick(item.id)}
                  className={`w-full text-left px-3 py-2.5 min-h-[44px] rounded-lg text-sm font-medium cursor-pointer ${
                    studentTab === item.id
                      ? 'bg-sky-50 text-sky-700 font-semibold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              ))
            )}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {activeSession ? (
          <ActiveExamView
            exam={activeSession.exam}
            questions={activeSession.questions}
            studentName={effectiveStudentDisplayName}
            onSubmit={handleSubmitExam}
            onAbort={() => setActiveSession(null)}
          />
        ) : activeResult ? (
          <ExamResultView
            attempt={activeResult}
            onBackToPortal={() => {
              setActiveResult(null);
              if (portalMode === 'admin') setAdminTab('riwayat-nilai');
              else setStudentTab('ujian');
            }}
            onRetakeExam={(examId) => {
              const target = visibleExams.find((e) => e.id === examId);
              if (target) handleStartExam(target);
            }}
            onResetStudent={portalMode === 'student' ? handleResetStudentIdentity : undefined}
          />
        ) : portalMode === 'admin' ? (
          !isAdminAuthenticated ? (
            <AdminLoginView
              user={user}
              authReady={authReady}
              authBusy={authBusy}
              authError={authError}
              onAdminSignIn={handleAdminSignIn}
              onSwitchAccount={handleAdminSignIn}
              onSignOut={handleSignOut}
              onSwitchToStudentPortal={(e) => handlePortalLinkClick(e, 'student')}
            />
          ) : adminTab === 'bank-soal' ? (
            <QuestionBankView
              user={user}
              exams={allExams}
              indicators={indicators}
              questions={questions}
              onLocalUpsertExam={(ex) =>
                setLocalExams((prev) => [ex, ...prev.filter((item) => item.id !== ex.id)])
              }
              onLocalDeleteExam={(examId) =>
                setLocalExams((prev) => prev.filter((item) => item.id !== examId))
              }
              onLocalUpsertIndicator={(ind) =>
                setLocalIndicators((prev) => [ind, ...prev.filter((item) => item.id !== ind.id)])
              }
              onLocalDeleteIndicator={(indId) =>
                setLocalIndicators((prev) => prev.filter((item) => item.id !== indId))
              }
              onLocalUpsertQuestion={(q) =>
                setLocalQuestions((prev) => [q, ...prev.filter((item) => item.id !== q.id)])
              }
              onLocalDeleteQuestion={(qId) =>
                setLocalQuestions((prev) => prev.filter((item) => item.id !== qId))
              }
              onStartExam={handleStartExam}
              onRequestSignIn={handleAdminSignIn}
            />
          ) : adminTab === 'riwayat-nilai' ? (
            <HistoryView
              attempts={attempts}
              isSignedIn={Boolean(user)}
              isAdminView
              onViewAttempt={(att) => {
                setActiveResult(att);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onDeleteAttempt={handleDeleteAttempt}
              onOpenResetStudents={() => setAdminTab('reset-siswa')}
            />
          ) : adminTab === 'reset-siswa' ? (
            <StudentResetView
              attempts={attempts}
              exams={allExams}
              onResetAttempts={handleResetAttemptsBatch}
            />
          ) : adminTab === 'pratinjau' ? (
            <ExamPortalView
              exams={visibleExams}
              indicators={indicators}
              questions={questions}
              attempts={attempts}
              studentFullName="Admin Pratinjau"
              studentClass="Portal Admin"
              isIdentitySaved
              isPreviewMode
              onSaveIdentity={handleSaveStudentIdentity}
              onEditIdentity={handleEditStudentIdentity}
              onStartExam={handleStartExam}
              onGoToBankSoal={() => setAdminTab('bank-soal')}
            />
          ) : (
            <GuideView portalMode="admin" />
          )
        ) : (
          <ExamPortalView
            exams={visibleExams}
            indicators={indicators}
            questions={questions}
            attempts={attempts}
            studentFullName={studentProfile.fullName}
            studentClass={studentProfile.className}
            isIdentitySaved={studentProfile.saved}
            focusIdentityTrigger={focusIdentityTrigger}
            onSaveIdentity={handleSaveStudentIdentity}
            onEditIdentity={handleEditStudentIdentity}
            onResetIdentity={handleResetStudentIdentity}
            onStartExam={handleStartExam}
          />
        )}
      </main>

      {/* Clean Minimal Footer with Separate Portal Links */}
      {!activeSession && (
        <footer className="border-t border-slate-200 bg-white mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
            <span>
              {portalMode === 'admin'
                ? 'SIMULASI UJIKU — Portal Admin Pengelola CBT'
                : 'SIMULASI UJIKU — Portal Ujian Siswa (ASAS Informatika X)'}
            </span>
            {portalMode === 'admin' && (
              <a
                href={getStudentPortalUrl()}
                onClick={(e) => handlePortalLinkClick(e, 'student')}
                className="text-sky-700 hover:text-sky-800 font-medium hover:underline"
              >
                Buka Portal Ujian Siswa
              </a>
            )}
          </div>
        </footer>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <CBTWorkspace />
    </ErrorBoundary>
  );
}
