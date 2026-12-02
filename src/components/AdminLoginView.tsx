import React from 'react';
import { User } from 'firebase/auth';
import { ArrowLeft, ExternalLink, LogIn, LogOut, ShieldAlert, ShieldCheck } from 'lucide-react';
import { ADMIN_EMAIL } from '../firebase';
import { getStudentPortalUrl } from '../utils/portalRoute';

interface AdminLoginViewProps {
  user: User | null;
  authReady: boolean;
  authBusy: boolean;
  authError: string | null;
  onAdminSignIn: () => void;
  onSwitchAccount: () => void;
  onSignOut: () => void;
  onSwitchToStudentPortal: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export const AdminLoginView: React.FC<AdminLoginViewProps> = ({
  user,
  authReady,
  authBusy,
  authError,
  onAdminSignIn,
  onSwitchAccount,
  onSignOut,
  onSwitchToStudentPortal,
}) => {
  const isWrongAccount = Boolean(user && (!user.emailVerified || user.email !== ADMIN_EMAIL));
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '/cpanel';

  return (
    <div className="min-h-[calc(100vh-11rem)] flex items-center justify-center py-8">
      <div className="w-full max-w-lg bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-700">
            {isWrongAccount ? (
              <ShieldAlert className="w-4 h-4 text-rose-600" />
            ) : (
              <ShieldCheck className="w-4 h-4 text-sky-600" />
            )}
            <span>Portal Administrator · SIMULASI UJIKU</span>
          </div>

          <h1 className="text-2xl font-bold text-slate-900 text-balance">
            {isWrongAccount
              ? 'Akun Google Bukan Admin Portal'
              : 'Login Portal Admin Pengelola CBT'}
          </h1>

          <p className="text-sm text-slate-600 leading-relaxed">
            {isWrongAccount ? (
              <>
                Anda saat ini masuk sebagai <strong className="text-slate-900">{user?.email}</strong>.
                Halaman ini khusus untuk akun Admin Portal terdaftar (
                <span className="font-mono text-xs text-slate-800">{ADMIN_EMAIL}</span>).
              </>
            ) : (
              <>
                Masuk menggunakan akun Google Administrator untuk mengelola Bank Soal, mengatur
                Indikator Kisi-Kisi, menerbitkan paket ujian, dan memantau Rekap Nilai seluruh
                siswa.
              </>
            )}
          </p>
        </div>

        {authError && (
          <div className="bg-rose-50 border border-rose-200 text-rose-800 rounded-lg p-3.5 text-sm space-y-2">
            <p>{authError}</p>
            <a
              href={currentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-900 underline hover:text-rose-700"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Buka Portal Admin di Tab Baru Browser</span>
            </a>
          </div>
        )}

        {!isWrongAccount && (
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2 text-xs text-slate-600">
            <p className="font-semibold text-slate-800">Hak Akses Portal Admin:</p>
            <ul className="list-disc pl-4 space-y-1">
              <li>Tambah, edit, duplikasi, dan terbitkan paket ujian serta butir soal.</li>
              <li>Uji randomisasi per indikator kisi-kisi dan impor/ekspor JSON.</li>
              <li>Pantau rekap hasil ujian seluruh siswa beserta ekspor CSV.</li>
            </ul>
          </div>
        )}

        <div className="space-y-3 pt-1">
          {!authReady ? (
            <div className="w-full py-3 text-center text-sm text-slate-500">
              Memeriksa sesi login Google...
            </div>
          ) : isWrongAccount ? (
            <div className="space-y-2.5">
              <button
                type="button"
                disabled={authBusy}
                onClick={onSwitchAccount}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] bg-sky-600 text-white text-sm font-semibold rounded-lg hover:bg-sky-700 disabled:opacity-60 transition-colors cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>{authBusy ? 'Membuka Google...' : 'Pilih Akun Google Admin'}</span>
              </button>
              <button
                type="button"
                disabled={authBusy}
                onClick={onSignOut}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[42px] bg-slate-100 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-200 disabled:opacity-60 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Keluar dari Akun Ini</span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              disabled={authBusy}
              onClick={onAdminSignIn}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] bg-sky-600 text-white text-sm font-semibold rounded-lg hover:bg-sky-700 disabled:opacity-60 transition-colors cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              <span>{authBusy ? 'Membuka Google...' : 'Masuk Admin dengan Google'}</span>
            </button>
          )}

          <a
            href={getStudentPortalUrl()}
            onClick={onSwitchToStudentPortal}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] bg-white border border-slate-200 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-50 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Buka Portal Ujian Siswa</span>
          </a>
        </div>
      </div>
    </div>
  );
};
