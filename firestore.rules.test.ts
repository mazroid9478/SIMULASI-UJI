/**
 * Security test suite specification for Firestore rules verification.
 * Validates the "Dirty Dozen" adversarial payloads against firestore.rules.
 */
export const DIRTY_DOZEN_CASES = [
  { id: 1, name: 'Unauthenticated read/write to /exams', expected: 'PERMISSION_DENIED' },
  { id: 2, name: 'Spoofed authorId on /exams create', expected: 'PERMISSION_DENIED' },
  { id: 3, name: 'Shadow field injection on /exams create', expected: 'PERMISSION_DENIED' },
  { id: 4, name: 'Forged createdAt != request.time', expected: 'PERMISSION_DENIED' },
  { id: 5, name: 'Invalid document ID path variable (>128 chars or bad chars)', expected: 'PERMISSION_DENIED' },
  { id: 6, name: 'Orphaned Indicator with non-existent examId', expected: 'PERMISSION_DENIED' },
  { id: 7, name: 'Question options array exceeding 5 items', expected: 'PERMISSION_DENIED' },
  { id: 8, name: 'Non-author updating another author Question', expected: 'PERMISSION_DENIED' },
  { id: 9, name: 'Mutating immutable authorId/createdAt on update', expected: 'PERMISSION_DENIED' },
  { id: 10, name: 'Spoofed studentId on /attempts create', expected: 'PERMISSION_DENIED' },
  { id: 11, name: 'Student updating completed ExamAttempt score', expected: 'PERMISSION_DENIED' },
  { id: 12, name: 'Student listing another student ExamAttempt', expected: 'PERMISSION_DENIED' }
] as const;
