import React, { useState, useEffect } from 'react';
import { useCMS } from '../../context/CMSContext';
import {
  FileText,
  Search,
  Filter,
  Download,
  Phone,
  Mail,
  User,
  CheckCircle,
  Clock,
  XCircle,
  AlertCircle,
  Trash2,
  Eye,
  RefreshCw,
  ExternalLink,
  ChevronDown,
  Printer,
  Calendar,
  MapPin,
  GraduationCap,
} from 'lucide-react';

export interface AdmissionApplication {
  id: string | number;
  full_name: string;
  phone: string;
  passport?: string;
  pinfl?: string;
  direction?: string;
  education_type?: string;
  email?: string;
  region?: string;
  gender?: string;
  birth_date?: string;
  notes?: string;
  status: 'yangi' | 'boglanildi' | 'qabul_qilindi' | 'rad_etildi' | string;
  created_at?: string;
}

export const AdminAdmissions: React.FC = () => {
  const { getAuthHeaders } = useCMS();
  const [applications, setApplications] = useState<AdmissionApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [selectedApp, setSelectedApp] = useState<AdmissionApplication | null>(null);
  const [updatingId, setUpdatingId] = useState<string | number | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  const fetchApplications = async () => {
    setLoading(true);
    try {
      const headers = await getAuthHeaders();
      const res = await fetch('/api/cms/admissions', { headers });
      if (res.ok) {
        const data = await res.json();
        setApplications(data.admissions || []);
      }
    } catch (err) {
      console.error('Failed to load applications:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  // Update status or notes
  const handleUpdateStatus = async (id: string | number, newStatus: string) => {
    setUpdatingId(id);
    try {
      const headers = await getAuthHeaders();
      const res = await fetch(`/api/cms/admissions/${id}`, {
        method: 'PATCH',
        headers,
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setApplications((prev) =>
          prev.map((item) => (String(item.id) === String(id) ? { ...item, status: newStatus } : item))
        );
        if (selectedApp && String(selectedApp.id) === String(id)) {
          setSelectedApp((prev) => (prev ? { ...prev, status: newStatus } : null));
        }
      }
    } catch {
      setFeedbackMsg('Holatni yangilashda xatolik yuz berdi');
    } finally {
      setUpdatingId(null);
    }
  };

  // Update admin notes
  const handleUpdateNotes = async (id: string | number, notes: string) => {
    try {
      const headers = await getAuthHeaders();
      await fetch(`/api/cms/admissions/${id}`, {
        method: 'PATCH',
        headers,
        body: JSON.stringify({ notes }),
      });
      setApplications((prev) =>
        prev.map((item) => (String(item.id) === String(id) ? { ...item, notes } : item))
      );
    } catch (err) {
      console.error('Failed to update notes:', err);
    }
  };

  // Delete application
  const handleDelete = async (id: string | number, _name: string) => {
    try {
      const headers = await getAuthHeaders();
      const res = await fetch(`/api/cms/admissions/${id}`, {
        method: 'DELETE',
        headers,
      });
      if (res.ok) {
        setApplications((prev) => prev.filter((item) => String(item.id) !== String(id)));
        if (selectedApp && String(selectedApp.id) === String(id)) {
          setSelectedApp(null);
        }
      }
    } catch {
      setFeedbackMsg("O'chirishda xatolik yuz berdi");
    }
  };

  // Export to CSV
  const handleExportCSV = () => {
    if (applications.length === 0) {
      setFeedbackMsg("Eksport qilish uchun arizalar yo'q");
      return;
    }

    const headers = [
      'ID',
      'Familiya Ism Sharif',
      'Telefon',
      'Elektron pochta',
      'Pasport',
      'JSHSHIR (PINFL)',
      'Viloyat',
      'Yo‘nalish',
      'Ta‘lim shakli',
      'Jinsi',
      "Tug'ilgan sana",
      'Holat',
      'Sana',
      'Izohlar',
    ];

    const rows = applications.map((a) => [
      a.id,
      `"${a.full_name || ''}"`,
      `"${a.phone || ''}"`,
      `"${a.email || ''}"`,
      `"${a.passport || ''}"`,
      `"${a.pinfl || ''}"`,
      `"${a.region || ''}"`,
      `"${a.direction || ''}"`,
      `"${a.education_type || ''}"`,
      `"${a.gender || ''}"`,
      `"${a.birth_date || ''}"`,
      `"${a.status || 'yangi'}"`,
      `"${a.created_at || ''}"`,
      `"${(a.notes || '').replace(/"/g, '""')}"`,
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,\uFEFF' +
      [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `TDIUTF_Qabul_Arizalar_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filtered applications
  const filteredApps = applications.filter((app) => {
    const matchesSearch =
      (app.full_name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (app.phone || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (app.passport || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (app.direction || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (app.region || '').toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'yangi' && (!app.status || app.status === 'yangi')) ||
      app.status === statusFilter;

    const matchesType =
      typeFilter === 'all' ||
      (app.education_type || '').toLowerCase().includes(typeFilter.toLowerCase());

    return matchesSearch && matchesStatus && matchesType;
  });

  // Counters
  const countTotal = applications.length;
  const countNew = applications.filter((a) => !a.status || a.status === 'yangi').length;
  const countContacted = applications.filter((a) => a.status === 'boglanildi').length;
  const countAccepted = applications.filter((a) => a.status === 'qabul_qilindi').length;
  const countRejected = applications.filter((a) => a.status === 'rad_etildi').length;

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'boglanildi':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
            <Clock className="w-3.5 h-3.5" />
            Bog'lanilgan
          </span>
        );
      case 'qabul_qilindi':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle className="w-3.5 h-3.5" />
            Qabul qilindi
          </span>
        );
      case 'rad_etildi':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-50 text-red-700 border border-red-200">
            <XCircle className="w-3.5 h-3.5" />
            Rad etildi
          </span>
        );
      case 'yangi':
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
            <AlertCircle className="w-3.5 h-3.5" />
            Yangi ariza
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {feedbackMsg && (
        <div className="p-3.5 bg-amber-50 border border-amber-200 text-amber-800 rounded-2xl text-xs font-semibold flex items-center justify-between">
          <span>{feedbackMsg}</span>
          <button
            type="button"
            onClick={() => setFeedbackMsg(null)}
            className="text-amber-600 hover:text-amber-900 font-bold"
          >
            ✕
          </button>
        </div>
      )}
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-gray-100 shadow-xs">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-[#0284c7] text-white text-[11px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
              Qabul 2024 / 2025
            </span>
            <span className="text-gray-400 text-xs">CRM & Abituriyentlar boshqaruvi</span>
          </div>
          <h2 className="text-2xl font-black text-gray-900 tracking-tight">
            Qabul Arizalari (Abituriyentlar)
          </h2>
          <p className="text-gray-500 text-xs mt-0.5">
            Onlayn qabul tizimi orqali topshirilgan barcha arizalar, aloqa ma'lumotlari va hujjatlar
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={fetchApplications}
            disabled={loading}
            className="px-3.5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            title="Yangilash"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">Yangilash</span>
          </button>

          <button
            type="button"
            onClick={handleExportCSV}
            className="px-4 py-2.5 bg-[#0284c7] hover:bg-[#d95200] text-white rounded-xl text-xs font-bold transition-all flex items-center gap-2 shadow-md shadow-sky-500/20 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Excel / CSV eksport</span>
          </button>
        </div>
      </div>

      {/* KPI Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        <div
          onClick={() => setStatusFilter('all')}
          className={`p-4 rounded-2xl bg-white border cursor-pointer transition-all ${
            statusFilter === 'all'
              ? 'border-gray-900 shadow-md ring-2 ring-gray-900/10'
              : 'border-gray-100 hover:border-gray-300'
          }`}
        >
          <span className="text-xs text-gray-500 font-medium block">Barcha arizalar</span>
          <span className="text-2xl font-black text-gray-900 mt-1 block">{countTotal}</span>
        </div>

        <div
          onClick={() => setStatusFilter('yangi')}
          className={`p-4 rounded-2xl bg-white border cursor-pointer transition-all ${
            statusFilter === 'yangi'
              ? 'border-amber-500 shadow-md ring-2 ring-amber-500/20'
              : 'border-gray-100 hover:border-amber-300'
          }`}
        >
          <span className="text-xs text-amber-700 font-semibold block flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-amber-500"></span> Yangi arizalar
          </span>
          <span className="text-2xl font-black text-amber-600 mt-1 block">{countNew}</span>
        </div>

        <div
          onClick={() => setStatusFilter('boglanildi')}
          className={`p-4 rounded-2xl bg-white border cursor-pointer transition-all ${
            statusFilter === 'boglanildi'
              ? 'border-blue-500 shadow-md ring-2 ring-blue-500/20'
              : 'border-gray-100 hover:border-blue-300'
          }`}
        >
          <span className="text-xs text-blue-700 font-semibold block flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-blue-500"></span> Bog'lanilgan
          </span>
          <span className="text-2xl font-black text-blue-600 mt-1 block">{countContacted}</span>
        </div>

        <div
          onClick={() => setStatusFilter('qabul_qilindi')}
          className={`p-4 rounded-2xl bg-white border cursor-pointer transition-all ${
            statusFilter === 'qabul_qilindi'
              ? 'border-emerald-500 shadow-md ring-2 ring-emerald-500/20'
              : 'border-gray-100 hover:border-emerald-300'
          }`}
        >
          <span className="text-xs text-emerald-700 font-semibold block flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Qabul qilindi
          </span>
          <span className="text-2xl font-black text-emerald-600 mt-1 block">{countAccepted}</span>
        </div>

        <div
          onClick={() => setStatusFilter('rad_etildi')}
          className={`p-4 rounded-2xl bg-white border cursor-pointer transition-all ${
            statusFilter === 'rad_etildi'
              ? 'border-red-500 shadow-md ring-2 ring-red-500/20'
              : 'border-gray-100 hover:border-red-300'
          }`}
        >
          <span className="text-xs text-red-700 font-semibold block flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-red-500"></span> Rad etildi
          </span>
          <span className="text-2xl font-black text-red-600 mt-1 block">{countRejected}</span>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Ism, telefon, pasport, yo'nalish..."
            className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs outline-none focus:border-[#0284c7]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
          {/* Status filter select */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold outline-none focus:border-[#0284c7]"
          >
            <option value="all">Barcha holatlar</option>
            <option value="yangi">Yangi arizalar</option>
            <option value="boglanildi">Bog'lanilgan</option>
            <option value="qabul_qilindi">Qabul qilingan</option>
            <option value="rad_etildi">Rad etilgan</option>
          </select>

          {/* Education Type filter */}
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold outline-none focus:border-[#0284c7]"
          >
            <option value="all">Barcha ta'lim shakllari</option>
            <option value="kunduzgi">Kunduzgi</option>
            <option value="sirtqi">Sirtqi</option>
            <option value="magistratura">Magistratura</option>
          </select>
        </div>
      </div>

      {/* Applications Table / Cards */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-16 text-center text-gray-400">
            <RefreshCw className="w-8 h-8 animate-spin mx-auto text-[#0284c7] mb-3" />
            <p className="text-sm">Arizalar yuklanmoqda...</p>
          </div>
        ) : filteredApps.length === 0 ? (
          <div className="p-16 text-center text-gray-400">
            <FileText className="w-12 h-12 mx-auto text-gray-300 mb-3" />
            <h3 className="text-base font-bold text-gray-800">Hech qanday ariza topilmadi</h3>
            <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
              {searchTerm || statusFilter !== 'all' || typeFilter !== 'all'
                ? "Filtr parametrlariga mos keladigan abituriyent arizasi topilmadi. Qidiruvni tozalang."
                : "Hozircha onlayn qabul arizalari kelib tushmagan."}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50/80 border-b border-gray-100 text-gray-500 uppercase tracking-wider font-bold">
                <tr>
                  <th className="py-3.5 px-4"># / Abituriyent</th>
                  <th className="py-3.5 px-4">Aloqa</th>
                  <th className="py-3.5 px-4">Ta'lim yo'nalishi</th>
                  <th className="py-3.5 px-4">Pasport & Hudud</th>
                  <th className="py-3.5 px-4">Holat</th>
                  <th className="py-3.5 px-4">Topshirilgan sana</th>
                  <th className="py-3.5 px-4 text-right">Amallar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-700">
                {filteredApps.map((app, index) => (
                  <tr key={app.id} className="hover:bg-gray-50/70 transition-colors">
                    {/* Full Name */}
                    <td className="py-4 px-4 font-bold text-gray-900">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-sky-100 text-[#0284c7] flex items-center justify-center font-bold text-xs flex-shrink-0">
                          {app.full_name ? app.full_name.charAt(0).toUpperCase() : 'A'}
                        </div>
                        <div>
                          <div className="font-bold text-gray-900 text-xs">{app.full_name}</div>
                          <div className="text-[10px] text-gray-400 font-normal">
                            Ariza ID: #{String(app.id).slice(-6)}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Contact */}
                    <td className="py-4 px-4">
                      <div className="space-y-0.5">
                        <a
                          href={`tel:${app.phone}`}
                          className="font-bold text-gray-800 hover:text-[#0284c7] flex items-center gap-1"
                        >
                          <Phone className="w-3 h-3 text-[#0284c7]" />
                          <span>{app.phone}</span>
                        </a>
                        {app.email && (
                          <span className="text-[11px] text-gray-400 flex items-center gap-1 truncate max-w-[140px]">
                            <Mail className="w-3 h-3 text-gray-400" />
                            {app.email}
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Direction */}
                    <td className="py-4 px-4">
                      <div>
                        <div className="font-semibold text-gray-900 line-clamp-1 max-w-[200px]" title={app.direction}>
                          {app.direction || '—'}
                        </div>
                        <span className="inline-block mt-0.5 text-[10px] font-bold px-2 py-0.5 rounded bg-gray-100 text-gray-600">
                          {app.education_type || 'Kunduzgi'}
                        </span>
                      </div>
                    </td>

                    {/* Passport & Region */}
                    <td className="py-4 px-4">
                      <div className="space-y-0.5">
                        <div className="font-mono text-gray-800 text-[11px]">
                          {app.passport || '—'}
                        </div>
                        <div className="text-[10px] text-gray-400">
                          {app.region || "O'zbekiston"}
                        </div>
                      </div>
                    </td>

                    {/* Status */}
                    <td className="py-4 px-4">
                      <div className="relative inline-block">
                        <select
                          value={app.status || 'yangi'}
                          disabled={updatingId === app.id}
                          onChange={(e) => handleUpdateStatus(app.id, e.target.value)}
                          className="text-[11px] font-bold py-1 px-2.5 rounded-lg border border-gray-200 bg-white hover:border-[#0284c7] outline-none cursor-pointer disabled:opacity-50"
                        >
                          <option value="yangi">🟡 Yangi ariza</option>
                          <option value="boglanildi">🔵 Bog'lanilgan</option>
                          <option value="qabul_qilindi">🟢 Qabul qilindi</option>
                          <option value="rad_etildi">🔴 Rad etildi</option>
                        </select>
                      </div>
                    </td>

                    {/* Date */}
                    <td className="py-4 px-4 text-gray-500 text-[11px] whitespace-nowrap">
                      {app.created_at ? new Date(app.created_at).toLocaleDateString('uz-UZ') : 'Bugun'}
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => setSelectedApp(app)}
                          className="p-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors"
                          title="Batafsil ma'lumot"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(app.id, app.full_name)}
                          className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition-colors"
                          title="Arizani o'chirish"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Applicant Detail Modal */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 md:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setSelectedApp(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 flex items-center justify-center font-bold text-sm"
            >
              ✕
            </button>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-[#0284c7] text-white flex items-center justify-center font-bold text-lg">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-black text-gray-900">{selectedApp.full_name}</h3>
                <span className="text-xs text-gray-500">
                  Ariza raqami: #{String(selectedApp.id).slice(-8)}
                </span>
              </div>
            </div>

            <div className="space-y-4 text-xs text-gray-700">
              <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 grid grid-cols-2 gap-3">
                <div>
                  <span className="text-[10px] text-gray-400 block font-bold uppercase">Telefon:</span>
                  <a href={`tel:${selectedApp.phone}`} className="font-bold text-[#0284c7] text-sm">
                    {selectedApp.phone}
                  </a>
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 block font-bold uppercase">Elektron pochta:</span>
                  <span className="font-semibold text-gray-800">{selectedApp.email || "Kiritilmagan"}</span>
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 block font-bold uppercase">Pasport seriya va raqam:</span>
                  <span className="font-mono font-bold text-gray-900">{selectedApp.passport || "—"}</span>
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 block font-bold uppercase">JSHSHIR (PINFL):</span>
                  <span className="font-mono font-semibold text-gray-800">{selectedApp.pinfl || "—"}</span>
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 block font-bold uppercase">Tug'ilgan sana:</span>
                  <span className="font-semibold text-gray-800">{selectedApp.birth_date || "—"}</span>
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 block font-bold uppercase">Jinsi:</span>
                  <span className="font-semibold text-gray-800">{selectedApp.gender || "—"}</span>
                </div>
                <div className="col-span-2">
                  <span className="text-[10px] text-gray-400 block font-bold uppercase">Doimiy yashash hududi:</span>
                  <span className="font-semibold text-gray-800">{selectedApp.region || "—"}</span>
                </div>
              </div>

              <div className="p-4 bg-sky-50/60 rounded-2xl border border-sky-100">
                <span className="text-[10px] text-[#0284c7] block font-bold uppercase mb-1">
                  Tanlangan ta'lim yo'nalishi:
                </span>
                <div className="font-black text-gray-900 text-sm">{selectedApp.direction}</div>
                <div className="mt-1 text-xs text-gray-600 font-semibold">
                  Ta'lim shakli: <span className="text-[#0284c7] uppercase">{selectedApp.education_type}</span>
                </div>
              </div>

              {/* Status updater */}
              <div>
                <label className="block text-xs font-bold text-gray-900 mb-1">Ariza holati:</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { val: 'yangi', label: '🟡 Yangi' },
                    { val: 'boglanildi', label: "🔵 Bog'lanildi" },
                    { val: 'qabul_qilindi', label: '🟢 Qabul' },
                    { val: 'rad_etildi', label: '🔴 Rad' },
                  ].map((s) => (
                    <button
                      key={s.val}
                      type="button"
                      onClick={() => handleUpdateStatus(selectedApp.id, s.val)}
                      className={`py-2 px-2 text-xs font-bold rounded-xl border text-center transition-all ${
                        selectedApp.status === s.val
                          ? 'border-[#0284c7] bg-sky-500 text-white shadow-xs'
                          : 'border-gray-200 bg-white text-gray-700 hover:border-gray-400'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Internal Notes */}
              <div>
                <label className="block text-xs font-bold text-gray-900 mb-1">
                  Qabul komissiyasi izohlari:
                </label>
                <textarea
                  rows={3}
                  defaultValue={selectedApp.notes || ''}
                  onBlur={(e) => handleUpdateNotes(selectedApp.id, e.target.value)}
                  placeholder="Nomzod bilan muloqot xulosasi, topshirilgan sertifikatlar yoki qo'shimcha eslatmalar..."
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-xs outline-none focus:border-[#0284c7]"
                />
                <span className="text-[10px] text-gray-400 block mt-0.5">
                  Maydonni tark etganingizda izoh avtomatik saqlanadi
                </span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
              <button
                type="button"
                onClick={() => window.print()}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Chop etish</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedApp(null)}
                className="px-5 py-2 bg-gray-900 hover:bg-black text-white rounded-xl text-xs font-bold transition-colors"
              >
                Yopish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminAdmissions;
