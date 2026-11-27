'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Input, Button } from '@/components';
import { supabase } from '@/lib/supabase';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setError('Email wajib diisi');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(trimmedEmail)) {
      setError('Format email tidak valid');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(trimmedEmail, {
        redirectTo: `${window.location.origin}/auth/reset-password`,
      });

      if (resetError) {
        setSubmitError(resetError.message || 'Gagal mengirim link reset password. Silakan coba lagi.');
        return;
      }

      setSent(true);
    } catch {
      setSubmitError('Terjadi kesalahan. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6 py-12">
      {/* Back Button */}
      <div className="fixed top-6 left-6 z-50">
        <Link
          href="/login"
          className="flex items-center gap-2 px-4 py-2 bg-white hover:bg-gray-50 rounded-lg shadow-md transition-all border border-gray-200"
        >
          <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span className="text-sm font-medium text-gray-700">Kembali</span>
        </Link>
      </div>

      <div className="w-full max-w-md space-y-8">
        {sent ? (
          <div className="text-center space-y-6 bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
              <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>

            <div className="space-y-2">
              <h1 className="text-2xl font-bold text-gray-900">Cek Email Anda</h1>
              <p className="text-sm text-gray-600 leading-relaxed">
                Kami telah mengirimkan instruksi reset password ke{' '}
                <span className="font-semibold text-gray-900">{email.trim()}</span>. Silakan cek kotak masuk atau folder spam Anda.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <Link
                href="/login"
                className="block w-full bg-emerald-700 hover:bg-emerald-800 text-white font-medium py-3.5 px-4 rounded-xl text-center transition-colors shadow-sm"
              >
                Kembali ke Halaman Masuk
              </Link>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="w-full text-sm text-emerald-700 hover:text-emerald-800 font-medium py-2 cursor-pointer"
              >
                Kirim ulang ke email lain
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="text-center space-y-2">
              <h1 className="text-3xl font-bold text-gray-900">Lupa Password?</h1>
              <p className="text-gray-600 text-sm sm:text-base">
                Masukkan email akun Anda untuk menerima link reset password.
              </p>
            </div>

            {submitError && (
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
                {submitError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <Input
                type="email"
                name="email"
                label="Email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                  if (submitError) setSubmitError('');
                }}
                error={error}
                placeholder="Masukkan email terdaftar"
                autoComplete="email"
                leftIcon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                  </svg>
                }
              />

              <Button type="submit" loading={loading} fullWidth>
                Kirim Link Reset Password
              </Button>
            </form>

            <div className="text-center">
              <span className="text-sm text-gray-600">Ingat password Anda? </span>
              <Link href="/login" className="text-sm text-[#16a34a] hover:text-[#15803d] font-medium underline">
                Masuk sekarang
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
