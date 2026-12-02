import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { PortalMode } from '../types/cbt';
import { getAdminPortalUrl, getStudentPortalUrl } from '../utils/portalRoute';

const SAMPLE_IMPORT_JSON = `{
  "exam": {
    "title": "Ujian Tengah Semester Sesuai Kisi-Kisi",
    "subject": "Informatika",
    "description": "Paket soal yang disusun sesuai indikator kisi-kisi terbaru.",
    "durationMinutes": 30,
    "passingScore": 75,
    "questionCount": 4,
    "shuffleQuestions": true,
    "shuffleOptions": true
  },
  "indicators": [
    {
      "code": "IND-01",
      "topic": "Berpikir Komputasional",
      "description": "Siswa dapat menerapkan dekomposisi dan pengenalan pola.",
      "cognitiveLevel": "L2 (Penerapan)",
      "targetCount": 2
    }
  ],
  "questions": [
    {
      "indicatorCode": "IND-01",
      "stem": "Tahapan memecah masalah kompleks menjadi sub-masalah yang lebih kecil disebut...",
      "options": ["Dekomposisi", "Abstraksi", "Algoritma", "Evaluasi"],
      "correctIndex": 0,
      "errorTips": "Sering tertukar antara dekomposisi (memecah masalah) dengan abstraksi (menyaring detail penting).",
      "explanation": "Dekomposisi adalah proses memecah persoalan besar atau kompleks menjadi bagian-bagian kecil agar mudah diselesaikan.",
      "difficulty": "Mudah",
      "points": 10
    }
  ]
}`;

interface GuideViewProps {
  portalMode?: PortalMode;
}

export const GuideView: React.FC<GuideViewProps> = ({ portalMode = 'student' }) => {
  const [copied, setCopied] = useState(false);
  const [copiedLink, setCopiedLink] = useState<'student' | 'admin' | null>(null);

  const studentUrl = getStudentPortalUrl();
  const adminUrl = getAdminPortalUrl();

  const handleCopy = async () => {
    await navigator.clipboard.writeText(SAMPLE_IMPORT_JSON);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyLink = async (type: 'student' | 'admin', value: string) => {
    await navigator.clipboard.writeText(value);
    setCopiedLink(type);
    window.setTimeout(() => setCopiedLink(null), 2000);
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          {portalMode === 'admin'
            ? 'Panduan Admin Portal, Kisi-Kisi & Impor Soal'
            : 'Panduan Ujian Online & Pembahasan Siswa'}
        </h1>
        <p className="text-sm text-slate-600 mt-1 leading-relaxed">
          {portalMode === 'admin'
            ? 'Panduan pengelolaan tautan portal terpisah, randomisasi kisi-kisi, dan impor massal Bank Soal JSON.'
            : 'Panduan singkat mengikuti simulasi ujian CBT, membaca nilai otomatis, dan mempelajari pembahasan soal.'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
          <p className="text-xs font-semibold text-sky-700">01. Pemetaan Indikator</p>
          <h2 className="text-base font-bold text-slate-900">Sesuai Kisi-Kisi Resmi</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Setiap butir soal terhubung dengan kode indikator dan level kognitif (L1/L2/L3)
            sehingga cakupan materi selalu proporsional.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
          <p className="text-xs font-semibold text-sky-700">02. Randomisasi Otomatis</p>
          <h2 className="text-base font-bold text-slate-900">Acak Soal &amp; Opsi Jawaban</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Algoritma Fisher-Yates mengacak urutan soal per indikator serta urutan pilihan A–E di
            setiap sesi ujian tanpa menggeser kunci jawaban.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
          <p className="text-xs font-semibold text-sky-700">03. Diagnostik &amp; Pembahasan</p>
          <h2 className="text-base font-bold text-slate-900">Letak Kesalahan Instan</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Begitu siswa menekan tombol selesai, skor dihitung otomatis, jawaban salah ditandai
            jelas, dan pembahasan langkah demi langkah langsung terbuka.
          </p>
        </div>
      </div>

      {portalMode === 'admin' && (
        <>
          <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Tautan Web Terpisah (Siswa vs Admin Portal)
              </h2>
              <p className="text-sm text-slate-600 mt-0.5">
                Bagikan tautan Portal Siswa kepada peserta didik, dan gunakan tautan Portal Admin
                khusus untuk mengelola Bank Soal serta memantau nilai.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border border-slate-200 rounded-lg p-4 space-y-2 bg-slate-50">
                <p className="text-xs font-semibold text-slate-700">Tautan Portal Ujian Siswa</p>
                <p className="text-xs font-mono text-slate-800 break-all">{studentUrl}</p>
                <button
                  type="button"
                  onClick={() => handleCopyLink('student', studentUrl)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] bg-white border border-slate-200 text-slate-700 text-xs font-medium rounded-md hover:bg-slate-100 cursor-pointer"
                >
                  {copiedLink === 'student' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copiedLink === 'student' ? 'Tautan Tersalin' : 'Salin Link Siswa'}</span>
                </button>
              </div>

              <div className="border border-slate-200 rounded-lg p-4 space-y-2 bg-slate-50">
                <p className="text-xs font-semibold text-slate-700">Tautan Portal Admin</p>
                <p className="text-xs font-mono text-slate-800 break-all">{adminUrl}</p>
                <button
                  type="button"
                  onClick={() => handleCopyLink('admin', adminUrl)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] bg-white border border-slate-200 text-slate-700 text-xs font-medium rounded-md hover:bg-slate-100 cursor-pointer"
                >
                  {copiedLink === 'admin' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copiedLink === 'admin' ? 'Tautan Tersalin' : 'Salin Link Admin'}</span>
                </button>
              </div>
            </div>
          </section>

          <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Format Impor JSON Kisi-Kisi &amp; Bank Soal
                </h2>
                <p className="text-sm text-slate-600">
                  Gunakan format ini di menu <strong>Bank Soal &rarr; Impor JSON</strong> untuk
                  memasukkan banyak indikator dan soal sekaligus sesuai kisi-kisi Anda.
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] bg-slate-900 text-white text-xs font-medium rounded-lg hover:bg-slate-800 cursor-pointer whitespace-nowrap"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Tersalin' : 'Salin Contoh JSON'}</span>
              </button>
            </div>

            <pre className="bg-slate-950 text-slate-100 rounded-lg p-4 text-xs font-mono overflow-x-auto leading-relaxed">
              {SAMPLE_IMPORT_JSON}
            </pre>
          </section>
        </>
      )}
    </div>
  );
};

