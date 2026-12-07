import React, { useState } from 'react';
import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom';
import { useCMS } from '../../context/CMSContext';
import {
  LayoutDashboard,
  Newspaper,
  Type,
  Image as ImageIcon,
  GraduationCap,
  Users,
  Settings,
  LogOut,
  ExternalLink,
  Shield,
  Edit3,
  UserCheck,
  Menu,
  X,
  Layers,
} from 'lucide-react';

export const AdminLayout: React.FC = () => {
  const {
    isAdminLoggedIn,
    isAuthReady,
    adminEmail,
    logout,
    isLiveEditMode,
    toggleLiveEditMode,
    isSavingToServer,
    lastSavedAt,
  } = useCMS();
  const navigate = useNavigate();
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [showSavedToast, setShowSavedToast] = useState(false);

  React.useEffect(() => {
    if (isAuthReady && !isAdminLoggedIn) {
      navigate('/admin/login');
    }
  }, [isAuthReady, isAdminLoggedIn, navigate]);

  React.useEffect(() => {
    if (!lastSavedAt) return;
    setShowSavedToast(true);
    const timer = setTimeout(() => {
      setShowSavedToast(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, [lastSavedAt]);

  if (!isAuthReady || !isAdminLoggedIn) {
    return null;
  }

  const navLinks = [
    { to: '/admin', label: 'Bosh sahifa (Dashboard)', icon: LayoutDashboard, end: true },
    { to: '/admin/sections', label: "Bo'limlar & Sahifalar", icon: Layers },
    { to: '/admin/admissions', label: 'Qabul arizalari', icon: UserCheck },
    { to: '/admin/news', label: 'Yangiliklar', icon: Newspaper },
    { to: '/admin/words', label: "So'zlar & Tarjimalar", icon: Type },
    { to: '/admin/media', label: 'Rasmlar & Media', icon: ImageIcon },
    { to: '/admin/directions', label: "Ta'lim yo'nalishlari", icon: GraduationCap },
    { to: '/admin/staff', label: 'Rektorat & Xodimlar', icon: Users },
    { to: '/admin/settings', label: 'Zaxira & Sozlamalar', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row font-sans text-gray-800 relative">
      {/* Floating Save Feedback Toast */}
      {(isSavingToServer || showSavedToast) && (
        <div className="fixed bottom-5 right-5 z-50 pointer-events-none">
          {isSavingToServer ? (
            <div className="flex items-center gap-2.5 bg-amber-600 text-white px-4 py-2.5 rounded-2xl shadow-lg text-xs font-bold">
              <span className="w-2.5 h-2.5 rounded-full bg-white animate-ping" />
              <span>Saqlanmoqda...</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2.5 rounded-2xl shadow-lg text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-white" />
              <span>Muvaffaqiyatli saqlandi!</span>
            </div>
          )}
        </div>
      )}

      {/* Mobile Backdrop */}
      {isMobileSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsMobileSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:static inset-y-0 left-0 z-50 w-64 bg-[#0f172a] text-white flex-shrink-0 flex flex-col border-r border-gray-800 transition-transform duration-300 ${
          isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="p-6 border-b border-gray-800/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#0284c7] rounded-xl flex items-center justify-center font-bold text-white shadow-md">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-sm tracking-wide text-white">TDIUTF</h2>
              <span className="text-[11px] text-[#0284c7] font-semibold block tracking-wider uppercase">
                Admin Panel
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsMobileSidebarOpen(false)}
            className="md:hidden p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation links */}
        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto admin-sidebar-nav">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={() => setIsMobileSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-[#0284c7] text-white shadow-md shadow-sky-500/20'
                      : 'text-gray-400 hover:text-white hover:bg-gray-800/60'
                  }`
                }
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span>{link.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom controls */}
        <div className="p-4 border-t border-gray-800/80 space-y-2">
          <Link
            to="/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-medium text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
          >
            <span className="flex items-center gap-2">
              <ExternalLink className="w-3.5 h-3.5" />
              Saytni ko'rish
            </span>
            <span className="text-[10px] bg-gray-800 px-1.5 py-0.5 rounded text-gray-300">Yangi oyna</span>
          </Link>

          <button
            type="button"
            onClick={logout}
            className="w-full flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Chiqish (Logout)</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="bg-white border-b border-gray-200 px-4 md:px-6 py-3.5 md:py-4 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-30 shadow-xs">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsMobileSidebarOpen(true)}
              className="md:hidden p-2 rounded-xl bg-gray-100 text-gray-700 hover:bg-gray-200"
              aria-label="Menyu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-sm sm:text-base md:text-lg font-bold text-gray-900">
              Universitet Axborot Tizimi Boshqaruvi
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2 md:gap-3">
            {/* Save Feedback & Account Indicator */}
            {(isSavingToServer || showSavedToast || adminEmail) && (
              <div className="flex items-center gap-1.5 px-2.5 md:px-3 py-1.5 rounded-xl bg-gray-100 text-xs font-semibold">
                {isSavingToServer ? (
                  <span className="flex items-center gap-1.5 text-amber-600 animate-pulse">
                    <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
                    <span>Saqlanmoqda...</span>
                  </span>
                ) : showSavedToast ? (
                  <span className="flex items-center gap-1.5 text-emerald-700">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span>Saqlandi!</span>
                  </span>
                ) : (
                  <span className="flex items-center gap-1.5 text-gray-700">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span>{adminEmail}</span>
                  </span>
                )}
              </div>
            )}

            {/* Live Edit Toggle */}
            <button
              type="button"
              onClick={toggleLiveEditMode}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all shadow-xs ${
                isLiveEditMode
                  ? 'bg-emerald-600 text-white ring-2 ring-emerald-300'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Jonli tahrir: {isLiveEditMode ? 'ON' : 'OFF'}</span>
            </button>

            <Link
              to="/"
              className="bg-gray-900 hover:bg-black text-white px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-xs"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Saytga o'tish</span>
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 md:p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
