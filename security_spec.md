# Security Specification: CBT Ujian Online & Bank Soal

## 1. Data Invariants
1. **Identity Integrity**: Every `ExamPackage`, `Indicator`, and `Question` document must bind `authorId == request.auth.uid` on creation and keep `authorId` immutable on update. Every `ExamAttempt` must bind `studentId == request.auth.uid` (when signed in) or a valid `siswa-...` session ID on creation.
2. **Relational Integrity**: On creation, every `Indicator` must reference an existing `ExamPackage` (`exists(/databases/$(database)/documents/exams/$(incoming().examId))`). Every `Question` must reference both an existing `ExamPackage` and an existing `Indicator`. Every `ExamAttempt` must reference an existing `ExamPackage` (or a built-in seed exam ID).
3. **Temporal Integrity**: `createdAt` on creation must equal `request.time` and remain immutable thereafter. `updatedAt` on creation and update must equal `request.time`.
4. **Terminal State Locking**: `ExamAttempt` documents are created with `status == 'completed'` and cannot be altered after submission.
5. **PII Isolation**: No personal email, phone number, or home address is stored in `exams`, `indicators`, `questions`, or `attempts`.
6. **Path & Size Hardening**: All document IDs match `^[a-zA-Z0-9_-]+$` and length `<= 128`. All strings and arrays enforce strict size bounds.

## 2. The "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. Unauthenticated write to `/exams/{examId}` or reading unpublished `/exams/{examId}` (`isPublished == false`).
2. Spoofed `authorId` when creating an `ExamPackage` (`authorId !== request.auth.uid`).
3. Shadow field injection (`isVerified: true` or `role: 'admin'`) in `ExamPackage` creation.
4. Client-forged `createdAt` timestamp not equal to `request.time`.
5. Oversized `examId` (> 128 chars) or invalid characters (`../hack`) in path variable.
6. Creating an `Indicator` referencing a non-existent `examId`.
7. Creating a `Question` with `options` containing > 5 elements or < 2 elements.
8. Non-author attempting to update or delete someone else's `Question`.
9. Attempting to mutate immutable `authorId` or `createdAt` during an `ExamPackage` update.
10. Creating an `ExamAttempt` with an invalid `studentId` (neither `request.auth.uid` nor `^siswa-[a-zA-Z0-9_-]+$`).
11. Attempting to update an already-completed `ExamAttempt` to inflate `score` or `passed`.
12. Student listing another student's private `ExamAttempt` (`resource.data.studentId != request.auth.uid`).
