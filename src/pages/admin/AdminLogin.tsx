import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCMS } from '../../context/CMSContext';
import { Shield, ArrowLeft, AlertCircle, RefreshCw, Lock, Eye, EyeOff } from 'lucide-react';

export const AdminLogin: React.FC = () => {
  const { login, isAdminLoggedIn, isAuthReady, authError } = useCMS();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  React.useEffect(() => {
    if (isAdminLoggedIn) {
      navigate('/admin');
    }
  }, [isAdminLoggedIn, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    if (!password.trim()) {
      setLocalError('Iltimos, administrator parolini kiriting.');
      return;
    }
    setSigningIn(true);
    try {
      const ok = await login(password.trim());
      if (ok) {
        navigate('/admin');
      }
    } finally {
      setSigningIn(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-[#0a1128] to-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl p-8 border border-white/20">
        <div className="flex justify-between items-center mb-6">
          <Link
            to="/"
            className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-[#0284c7] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Saytga qaytish</span>
          </Link>
          <div className="bg-sky-50 text-[#0284c7] px-3 py-1 rounded-full text-xs font-bold border border-sky-200">
            TDIUTF CMS
          </div>
        </div>

        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-tr from-[#0284c7] to-amber-500 rounded-2xl mx-auto flex items-center justify-center shadow-lg shadow-sky-500/20 mb-4">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-black text-gray-900 font-sans tracking-tight">
            Boshqaruv Paneli
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            TDIU To'rtko'l fakulteti rasmiy saytini boshqarish uchun parolni kiriting
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {(localError || authError) && (
            <div className="flex items-start gap-2 p-3.5 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs font-medium">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>{localError || authError}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">
              Administrator paroli
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                <Lock className="w-4 h-4" />
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Parolni kiriting..."
                autoFocus
                className="w-full pl-10 pr-10 py-3 rounded-xl border border-gray-200 focus:border-[#0284c7] focus:ring-2 focus:ring-sky-500/20 outline-none text-sm font-medium text-gray-900 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={signingIn || !isAuthReady}
            className="w-full py-3.5 bg-gradient-to-r from-[#0284c7] to-sky-600 hover:from-sky-600 hover:to-sky-700 disabled:opacity-60 text-white font-bold rounded-xl shadow-lg shadow-sky-500/25 transition-all flex items-center justify-center gap-2.5 cursor-pointer"
          >
            {signingIn || !isAuthReady ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Tekshirilmoqda...</span>
              </>
            ) : (
              <>
                <Lock className="w-4 h-4" />
                <span>Tizimga kirish</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
