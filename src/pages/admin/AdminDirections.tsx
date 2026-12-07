import React, { useState } from 'react';
import { useCMS } from '../../context/CMSContext';
import { StudyDirection, StudyPillItem } from '../../types';
import {
  Plus,
  Edit2,
  Trash2,
  Search,
  X,
  Check,
  RotateCcw,
  Upload,
  Layers,
} from 'lucide-react';

const PRESET_PILL_ICONS = [
  {
    label: 'Kitob (Gumanitar / Filologiya / Ta’lim)',
    url: '/static/media/menuBook.429b233c683352037094a9d1f29c7a75.svg',
  },
  {
    label: 'Yulduz (Iqtisodiyot / Marketing)',
    url: '/static/media/marketingIcon.49b05b4c0777681d90de0f1ac1da2053.svg',
  },
  {
    label: 'Valyuta $ (Buxgalteriya / Moliya / Bank)',
    url: '/static/media/money.3aa5be4ba28f9e70b241d75001b16f4f.svg',
  },
  {
    label: 'Boshqaruv (Menejment / Biznes)',
    url: '/static/media/manageUser.b24294bd5127574789e5b0deccaa48e6.svg',
  },
  {
    label: 'Muhandislik (Kompyuter / Texnika)',
    url: '/static/media/masterSet.615b63fe77f1a8e1d571e38d1ed033b5.svg',
  },
  {
    label: 'Mexanizm (Kiberxavfsizlik / Arxitektura)',
    url: '/static/media/setIcon.d660b56e0aea3ae45f3aaa67babedb24.svg',
  },
  {
    label: 'Intellekt (Matematika / Fan)',
    url: '/static/media/miyaIcon.da1e80904040ba37d81ddc5419beeb3e.svg',
  },
];

export const AdminDirections: React.FC = () => {
  const {
    directions,
    addDirection,
    updateDirection,
    deleteDirection,
    studyPillItems,
    addStudyPillItem,
    updateStudyPillItem,
    deleteStudyPillItem,
    resetStudyPillItems,
    saveToServer,
    isSavingToServer,
  } = useCMS();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [saveBanner, setSaveBanner] = useState<string | null>(null);

  // Study Pill Modal state
  const [isPillModalOpen, setIsPillModalOpen] = useState(false);
  const [editingPillId, setEditingPillId] = useState<number | null>(null);
  const [pillForm, setPillForm] = useState<Omit<StudyPillItem, 'id'>>({
    row: 1,
    code: '',
    uz: '',
    ru: '',
    en: '',
    icon: PRESET_PILL_ICONS[0].url,
  });

  const [formData, setFormData] = useState<Omit<StudyDirection, 'id'>>({
    code: '',
    name_uz: '',
    name_ru: '',
    name_en: '',
    duration: '4 yil',
    price: '',
    type: 'kunduzgi',
    faculty: "TDIU To'rtko'l fakulteti",
  });

  const showToast = (msg: string) => {
    setSaveBanner(msg);
    setTimeout(() => setSaveBanner(null), 3000);
  };

  const handleOpenAddPill = (defaultRow = 1) => {
    setEditingPillId(null);
    setPillForm({
      row: defaultRow,
      code: '',
      uz: '',
      ru: '',
      en: '',
      icon: PRESET_PILL_ICONS[0].url,
    });
    setIsPillModalOpen(true);
  };

  const handleOpenEditPill = (pill: StudyPillItem) => {
    setEditingPillId(pill.id);
    setPillForm({
      row: pill.row || 1,
      code: pill.code || '',
      uz: pill.uz || '',
      ru: pill.ru || '',
      en: pill.en || '',
      icon: pill.icon || PRESET_PILL_ICONS[0].url,
    });
    setIsPillModalOpen(true);
  };

  const handleSavePill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pillForm.uz.trim()) return;
    const payload: Omit<StudyPillItem, 'id'> = {
      row: Number(pillForm.row) || 1,
      code: pillForm.code ? pillForm.code.trim() : null,
      uz: pillForm.uz.trim(),
      ru: pillForm.ru.trim() || pillForm.uz.trim(),
      en: pillForm.en.trim() || pillForm.uz.trim(),
      icon: pillForm.icon || PRESET_PILL_ICONS[0].url,
    };

    if (editingPillId !== null) {
      updateStudyPillItem(editingPillId, payload);
      showToast("Yo'nalish tugmasi yangilandi!");
    } else {
      addStudyPillItem(payload);
      showToast("Yangi yo'nalish tugmasi qo'shildi!");
    }
    setIsPillModalOpen(false);
  };

  const handleUploadPillIcon = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setPillForm((prev) => ({ ...prev, icon: reader.result as string }));
    };
    reader.readAsDataURL(file);
  };

  const handleOpenAdd = () => {
    setEditingId(null);
    setFormData({
      code: '60' + Math.floor(Math.random() * 800000 + 100000),
      name_uz: '',
      name_ru: '',
      name_en: '',
      duration: '4 yil',
      price: '12 610 000 so‘m',
      type: 'kunduzgi',
      faculty: "TDIU To'rtko'l fakulteti",
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item: StudyDirection) => {
    setEditingId(item.id);
    setFormData({
      code: item.code || '',
      name_uz: item.name_uz || '',
      name_ru: item.name_ru || '',
      name_en: item.name_en || '',
      duration: item.duration || '4 yil',
      price: item.price || (item as any).kontrakt_uz || '',
      type: item.type || 'kunduzgi',
      faculty: item.faculty || '',
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name_uz) {
      return;
    }

    const payload: any = {
      ...formData,
      kontrakt_uz: formData.price || '',
    };

    if (editingId !== null) {
      updateDirection(editingId, payload);
      showToast("Yo'nalish ma'lumotlari yangilandi!");
    } else {
      addDirection(payload);
      showToast("Yangi yo'nalish jadvalga qo'shildi!");
    }

    setIsModalOpen(false);
  };

  const filtered = directions.filter((d) => {
    const matchType = selectedType === 'all' || d.type === selectedType;
    const q = searchTerm.toLowerCase();
    const matchQuery =
      (d.name_uz && d.name_uz.toLowerCase().includes(q)) ||
      (d.code && d.code.toLowerCase().includes(q)) ||
      (d.faculty && d.faculty.toLowerCase().includes(q));
    return matchType && matchQuery;
  });

  // Group study pills by row
  const groupedPills = Array.from(
    studyPillItems.reduce((map, item) => {
      const r = item.row || 1;
      if (!map.has(r)) map.set(r, []);
      map.get(r)!.push(item);
      return map;
    }, new Map<number, StudyPillItem[]>())
  ).sort((a, b) => a[0] - b[0]);

  return (
    <div className="space-y-8">
      {saveBanner && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-2xl text-xs font-bold flex items-center justify-between">
          <span>✓ {saveBanner}</span>
          <button
            type="button"
            onClick={() => setSaveBanner(null)}
            className="text-emerald-600 hover:text-emerald-900"
          >
            ✕
          </button>
        </div>
      )}

      {/* =====================================================================
          1. BOSH SAHIFADAGI TA'LIM YO'NALISHLARI TUGMALARI (KAPSULALAR)
          ===================================================================== */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-gray-100">
          <div>
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-[#0284c7]" />
              <h2 className="text-lg font-bold text-gray-900">
                Bosh sahifadagi Ta'lim yo'nalishlari tugmalari ({studyPillItems.length} ta)
              </h2>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Bosh sahifada qator bo'lib chiqadigan yo'nalish kapsula-tugmalarini (Iqtisodiyot, Buxgalteriya hisobi, Menejment va h.k.) tahrirlash, yangi qo'shish yoki o'chirish
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                resetStudyPillItems();
                showToast("Standart yo'nalish tugmalari tiklandi!");
              }}
              className="px-3.5 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Asl holatiga qaytarish</span>
            </button>

            <button
              type="button"
              onClick={() => handleOpenAddPill(1)}
              className="px-4 py-2 bg-[#0284c7] hover:bg-[#0369a1] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>+ Yangi tugma qo'shish</span>
            </button>

            <button
              type="button"
              disabled={isSavingToServer}
              onClick={async () => {
                const ok = await saveToServer();
                showToast(
                  ok
                    ? "Barcha o'zgarishlar serverga saqlandi!"
                    : "O'zgarishlar saqlandi!"
                );
              }}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>{isSavingToServer ? 'Saqlanmoqda...' : 'Serverga saqlash'}</span>
            </button>
          </div>
        </div>

        {/* Rows preview & edit */}
        <div className="space-y-4">
          {groupedPills.map(([rowNum, items]) => (
            <div
              key={rowNum}
              className="p-4 rounded-2xl bg-gray-50 border border-gray-200/80 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                  {rowNum}-qator ({items.length} ta yo'nalish)
                </span>
                <button
                  type="button"
                  onClick={() => handleOpenAddPill(rowNum)}
                  className="text-xs font-bold text-[#0284c7] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Shu qatorga qo'shish</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {items.map((pill) => (
                  <div
                    key={pill.id}
                    className="group inline-flex items-center gap-2.5 bg-white hover:bg-sky-50/50 border border-gray-200 hover:border-sky-300 px-4 py-2.5 rounded-full shadow-xs transition-all"
                  >
                    {pill.icon && (
                      <img
                        src={pill.icon}
                        alt=""
                        className="w-5 h-5 object-contain opacity-70"
                      />
                    )}
                    <div className="text-xs">
                      <span className="font-bold text-gray-900">{pill.uz}</span>
                      <span className="text-[10px] text-gray-400 block">
                        RU: {pill.ru} | EN: {pill.en}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 pl-2 border-l border-gray-200">
                      <button
                        type="button"
                        onClick={() => handleOpenEditPill(pill)}
                        className="p-1.5 text-sky-600 hover:bg-sky-100 rounded-full transition-colors cursor-pointer"
                        title="Tahrirlash"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          deleteStudyPillItem(pill.id);
                          showToast(`"${pill.uz}" o'chirildi!`);
                        }}
                        className="p-1.5 text-red-500 hover:bg-red-100 rounded-full transition-colors cursor-pointer"
                        title="O'chirish"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* =====================================================================
          2. BARCHA TA'LIM YO'NALISHLARI JADVALI (/napravleniya sahifasi uchun)
          ===================================================================== */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
        <div>
          <h2 className="text-xl font-bold text-gray-900">
            Barcha Ta'lim Yo'nalishlari Jadvali (Kunduzgi / Sirtqi / Magistratura)
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            "Batafsil" tugmasini bosganda ochiladigan yo'nalishlar, kontrakt narxlari va muddatlari (jami: {directions.length} ta)
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="bg-[#0284c7] hover:bg-[#0369a1] text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow-md shadow-sky-500/20 flex items-center gap-2 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Jadvalga yangi yo'nalish qo'shish</span>
        </button>
      </div>

      {/* Filter and Search */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-96">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Yo'nalish nomi, shifri yoki fakulteti bo'yicha qidirish..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl text-xs focus:ring-1 focus:ring-[#0284c7] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="text-gray-400">Shakl:</span>
          {[
            { id: 'all', label: 'Barchasi' },
            { id: 'kunduzgi', label: 'Kunduzgi' },
            { id: 'sirtqi', label: 'Sirtqi' },
            { id: 'magistratura', label: 'Magistratura' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedType(tab.id)}
              className={`px-3 py-1.5 rounded-lg font-bold transition-colors cursor-pointer ${
                selectedType === tab.id
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 text-gray-500 uppercase font-semibold border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 w-32">Shifr</th>
                <th className="px-6 py-4">Yo'nalish nomi (UZ / RU / EN)</th>
                <th className="px-6 py-4">Ta'lim shakli</th>
                <th className="px-6 py-4">Muddati</th>
                <th className="px-6 py-4">Fakultet</th>
                <th className="px-6 py-4 text-right">Amallar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-gray-400">
                    Yo'nalish topilmadi.
                  </td>
                </tr>
              ) : (
                filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-mono font-bold text-blue-700">
                      <span className="bg-blue-50 px-2 py-0.5 rounded text-[11px]">
                        {item.code || '-'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-bold text-gray-900">{item.name_uz}</div>
                      {item.name_ru && (
                        <div className="text-gray-400 text-[11px]">RU: {item.name_ru}</div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-2.5 py-1 rounded-md font-semibold text-[11px] uppercase ${
                          item.type === 'kunduzgi'
                            ? 'bg-emerald-50 text-emerald-700'
                            : item.type === 'sirtqi'
                              ? 'bg-amber-50 text-amber-700'
                              : 'bg-purple-50 text-purple-700'
                        }`}
                      >
                        {item.type || 'kunduzgi'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-600 font-medium">
                      {item.duration || '4 yil'}
                    </td>
                    <td className="px-6 py-4 text-gray-500 max-w-xs truncate">
                      {item.faculty || "Umumiy ta'lim"}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => handleOpenEdit(item)}
                          className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                          title="Tahrirlash"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            deleteDirection(item.id);
                            showToast(`"${item.name_uz}" o'chirildi!`);
                          }}
                          className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                          title="O'chirish"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal for Bosh sahifa Study Pill (Kapsula tugma) */}
      {isPillModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden">
            <div className="p-6 bg-gray-900 text-white flex items-center justify-between">
              <h3 className="font-bold text-base">
                {editingPillId !== null
                  ? "Bosh sahifa yo'nalish tugmasini tahrirlash"
                  : "Bosh sahifaga yangi yo'nalish tugmasi qo'shish"}
              </h3>
              <button
                type="button"
                onClick={() => setIsPillModalOpen(false)}
                className="text-gray-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePill} className="p-6 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">
                    Qator raqami (1 dan 8 gacha) *
                  </label>
                  <select
                    value={pillForm.row}
                    onChange={(e) =>
                      setPillForm({ ...pillForm, row: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-1 focus:ring-[#0284c7] focus:outline-none"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((r) => (
                      <option key={r} value={r}>
                        {r}-qator
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-gray-700 mb-1">
                    Shifr / Kod (ixtiyoriy)
                  </label>
                  <input
                    type="text"
                    placeholder="Masalan: 60310100"
                    value={pillForm.code || ''}
                    onChange={(e) =>
                      setPillForm({ ...pillForm, code: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-1 focus:ring-[#0284c7] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">
                  Yo'nalish nomi (O'zbekcha) *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Masalan: Iqtisodiyot"
                  value={pillForm.uz}
                  onChange={(e) => setPillForm({ ...pillForm, uz: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-1 focus:ring-[#0284c7] focus:outline-none font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-500 mb-1">
                    Nomi (Ruscha)
                  </label>
                  <input
                    type="text"
                    placeholder="Экономика"
                    value={pillForm.ru}
                    onChange={(e) => setPillForm({ ...pillForm, ru: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-1 focus:ring-[#0284c7] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-gray-500 mb-1">
                    Nomi (Inglizcha)
                  </label>
                  <input
                    type="text"
                    placeholder="Economy"
                    value={pillForm.en}
                    onChange={(e) => setPillForm({ ...pillForm, en: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-1 focus:ring-[#0284c7] focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block font-bold text-gray-700">
                  Ikonka tanlash yoki yuklash
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {PRESET_PILL_ICONS.map((preset) => (
                    <button
                      key={preset.url}
                      type="button"
                      onClick={() => setPillForm({ ...pillForm, icon: preset.url })}
                      className={`p-2 rounded-xl border text-left flex items-center gap-2 cursor-pointer transition-all ${
                        pillForm.icon === preset.url
                          ? 'border-[#0284c7] bg-sky-50 font-bold text-sky-900'
                          : 'border-gray-200 hover:bg-gray-50 text-gray-600'
                      }`}
                    >
                      <img
                        src={preset.url}
                        alt=""
                        className="w-5 h-5 object-contain flex-shrink-0"
                      />
                      <span className="truncate text-[11px]">{preset.label}</span>
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <input
                    type="text"
                    value={pillForm.icon}
                    onChange={(e) =>
                      setPillForm({ ...pillForm, icon: e.target.value })
                    }
                    placeholder="Ikonka URL manzili..."
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-xl focus:outline-none"
                  />
                  <label className="px-3.5 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-bold inline-flex items-center gap-1.5 cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Yuklash</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleUploadPillIcon}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-2 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsPillModalOpen(false)}
                  className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-xl font-semibold cursor-pointer"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-[#0284c7] hover:bg-[#0369a1] text-white rounded-xl font-bold shadow-md shadow-sky-500/20 cursor-pointer"
                >
                  {editingPillId !== null ? 'Saqlash' : "Qo'shish"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal for Table StudyDirection */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-xl overflow-hidden">
            <div className="p-6 bg-gray-900 text-white flex items-center justify-between">
              <h3 className="font-bold text-base">
                {editingId ? "Yo'nalishni tahrirlash" : "Yangi yo'nalish qo'shish"}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">
                    Yo'nalish kodi (Shifr) *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.code || ''}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-1 focus:ring-[#0284c7] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Ta'lim shakli</label>
                  <select
                    value={formData.type}
                    onChange={(e) =>
                      setFormData({ ...formData, type: e.target.value as any })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-1 focus:ring-[#0284c7] focus:outline-none"
                  >
                    <option value="kunduzgi">Kunduzgi (4 yil)</option>
                    <option value="sirtqi">Sirtqi (5 yil)</option>
                    <option value="magistratura">Magistratura (2 yil)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">
                  Yo'nalish nomi (O'zbekcha) *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name_uz}
                  onChange={(e) => setFormData({ ...formData, name_uz: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-1 focus:ring-[#0284c7] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-500 mb-1">Nomi (Ruscha)</label>
                  <input
                    type="text"
                    value={formData.name_ru || ''}
                    onChange={(e) => setFormData({ ...formData, name_ru: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-1 focus:ring-[#0284c7] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-gray-500 mb-1">Nomi (Inglizcha)</label>
                  <input
                    type="text"
                    value={formData.name_en || ''}
                    onChange={(e) => setFormData({ ...formData, name_en: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-1 focus:ring-[#0284c7] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">O'qish muddati</label>
                  <input
                    type="text"
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-1 focus:ring-[#0284c7] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Kontrakt miqdori</label>
                  <input
                    type="text"
                    placeholder="12 610 000 so‘m"
                    value={formData.price || ''}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-1 focus:ring-[#0284c7] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Tegishli fakultet</label>
                  <input
                    type="text"
                    value={formData.faculty}
                    onChange={(e) => setFormData({ ...formData, faculty: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-1 focus:ring-[#0284c7] focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-2 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-xl font-semibold cursor-pointer"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-[#0284c7] hover:bg-[#0369a1] text-white rounded-xl font-bold shadow-md shadow-sky-500/20 cursor-pointer"
                >
                  {editingId ? 'Saqlash' : "Qo'shish"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDirections;
