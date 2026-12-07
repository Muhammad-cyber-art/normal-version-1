import React, { useState } from 'react';
import {
  useCMS,
  SiteMediaConfig,
  formatYandexMapEmbedUrl,
  DEFAULT_TORTKUL_MAP_URL,
} from '../../context/CMSContext';
import {
  Image as ImageIcon,
  Upload,
  Video,
  Plus,
  Trash2,
  CheckCircle,
  ExternalLink,
  Sparkles,
  Layers,
  Phone,
  Globe,
  RotateCcw,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const AdminMedia: React.FC = () => {
  const {
    media,
    updateMediaField,
    addStudentPhoto,
    removeStudentPhoto,
    plans2030,
    addPlan2030,
    updatePlan2030,
    deletePlan2030,
    translations,
    updateTranslation,
    saveToServer,
    isSavingToServer,
  } = useCMS();
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [newPhotoUrl, setNewPhotoUrl] = useState('');

  const triggerSuccess = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  const handleSaveAllMediaToServer = async () => {
    const ok = await saveToServer();
    if (ok) {
      triggerSuccess("Barcha media, aloqa va xarita o'zgarishlari serverga saqlandi!");
    } else {
      triggerSuccess("O'zgarishlar mahalliy xotiraga saqlandi!");
    }
  };

  const handleFileUpload = (
    field: keyof SiteMediaConfig,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateMediaField(field, reader.result as string);
        triggerSuccess('Rasm muvaffaqiyatli yangilandi!');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddStudentPhotoFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        addStudentPhoto(reader.result as string);
        triggerSuccess("Talaba rasmi galereyaga qo'shildi!");
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddPlanPhotoFile = (
    planId: number,
    currentImages: string[],
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updatePlan2030(planId, {
          images: [...currentImages, reader.result as string],
        });
        triggerSuccess("Reja rasmi qo'shildi!");
      };
      reader.readAsDataURL(file);
    }
  };

  const handleReplacePlanPhotoFile = (
    planId: number,
    currentImages: string[],
    imgIdx: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updatePlan2030(planId, {
          images: currentImages.map((old, i) =>
            i === imgIdx ? (reader.result as string) : old
          ),
        });
        triggerSuccess('Reja rasmi yangilandi!');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddStudentPhotoUrl = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPhotoUrl) return;
    addStudentPhoto(newPhotoUrl);
    setNewPhotoUrl('');
    triggerSuccess("Talaba rasmi galereyaga qo'shildi!");
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Rasmlar va Media Boshqaruvi</h2>
          <p className="text-xs text-gray-500 mt-1">
            Saytdagi har bir rasm, bino surati, "Rejalar - 2030" rasmlari va matnlari, video hamda talabalar galereyasini o'zgartiring
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {successMsg && (
            <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-xl text-xs font-bold border border-emerald-200 animate-fade-in">
              <CheckCircle className="w-4 h-4" />
              <span>{successMsg}</span>
            </div>
          )}
          <button
            type="button"
            disabled={isSavingToServer}
            onClick={handleSaveAllMediaToServer}
            className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 shadow-md shadow-emerald-600/20 cursor-pointer"
          >
            <CheckCircle className="w-4 h-4" />
            <span>
              {isSavingToServer ? 'Saqlanmoqda...' : "O'zgarishlarni serverga saqlash"}
            </span>
          </button>
        </div>
      </div>

      {/* 1. Main Hero Media */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 space-y-6">
        <div className="border-b border-gray-100 pb-3">
          <h3 className="text-base font-bold text-gray-900">Bosh Sahifa (Hero) Rasmlari</h3>
          <p className="text-xs text-gray-500">
            Universitet binosining kunduzgi/tungi surati va mutafakkir olim portreti
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Daytime Building */}
          <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold text-gray-700 block mb-2">
                1. Bino (Kunduzgi ko'rinish)
              </span>
              <div className="w-full h-40 bg-white rounded-xl overflow-hidden border border-gray-200 flex items-center justify-center p-2 mb-3">
                <img
                  src={media.heroBuildingDay}
                  alt="Daytime"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </div>
            <div className="space-y-2">
              <input
                type="text"
                value={media.heroBuildingDay}
                onChange={(e) => updateMediaField('heroBuildingDay', e.target.value)}
                className="w-full text-xs p-2 border border-gray-300 rounded-lg focus:outline-none"
                placeholder="Rasm URL havolasi..."
              />
              <label className="w-full py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors">
                <Upload className="w-3.5 h-3.5" />
                <span>Yangi rasm yuklash</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileUpload('heroBuildingDay', e)}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Nighttime Building */}
          <div className="p-4 bg-gray-900 text-white rounded-2xl border border-gray-800 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold text-gray-200 block mb-2">
                2. Bino (Tungi yoritilgan ko'rinish)
              </span>
              <div className="w-full h-40 bg-gray-950 rounded-xl overflow-hidden border border-gray-800 flex items-center justify-center p-2 mb-3">
                <img
                  src={media.heroBuildingNight}
                  alt="Nighttime"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </div>
            <div className="space-y-2">
              <input
                type="text"
                value={media.heroBuildingNight}
                onChange={(e) => updateMediaField('heroBuildingNight', e.target.value)}
                className="w-full text-xs p-2 bg-gray-800 text-white border border-gray-700 rounded-lg focus:outline-none"
                placeholder="Rasm URL havolasi..."
              />
              <label className="w-full py-2 bg-[#0284c7] hover:bg-[#0369a1] text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors">
                <Upload className="w-3.5 h-3.5" />
                <span>Yangi rasm yuklash</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileUpload('heroBuildingNight', e)}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Scholar Portrait */}
          <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold text-gray-700 block mb-2">
                3. Bino yonidagi talaba portreti
              </span>
              <div className="w-full h-40 bg-white rounded-xl overflow-hidden border border-gray-200 flex items-center justify-center p-2 mb-3">
                <img
                  src={media.heroScholarPortrait}
                  alt="Scholar"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </div>
            <div className="space-y-2">
              <input
                type="text"
                value={media.heroScholarPortrait}
                onChange={(e) => updateMediaField('heroScholarPortrait', e.target.value)}
                className="w-full text-xs p-2 border border-gray-300 rounded-lg focus:outline-none"
                placeholder="Rasm URL havolasi..."
              />
              <label className="w-full py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors">
                <Upload className="w-3.5 h-3.5" />
                <span>Yangi rasm yuklash</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileUpload('heroScholarPortrait', e)}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* 1.5. Rejalar - 2030 (Plans 2030 Images & Texts) */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-gray-100 pb-4">
          <div className="flex items-center gap-2.5">
            <Layers className="w-5 h-5 text-[#0284c7]" />
            <div>
              <h3 className="text-base font-bold text-gray-900">
                "Rejalar - 2030" Bo'limi (01, 02, 03, 04 Matnlari va Rasmlari)
              </h3>
              <p className="text-xs text-gray-500">
                Bosh sahifadagi qora fondagi "Rejalar - 2030" blokidagi har bir reja matni va rasmlarini tahrirlash
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                const nextNum = String(plans2030.length + 1).padStart(2, '0');
                addPlan2030({
                  number: nextNum,
                  text_uz: "Yangi strategik reja tavsifi...",
                  text_ru: "Описание нового стратегического плана...",
                  text_en: "New strategic plan description...",
                  images: ['/static/media/1 (1).a2737fb5bd6bf81fb38f.jpg'],
                });
                triggerSuccess(`Reja #${nextNum} qo'shildi!`);
              }}
              className="px-4 py-2 bg-[#0284c7] hover:bg-[#0369a1] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>+ Yangi reja qo'shish</span>
            </button>
          </div>
        </div>

        {/* Rejalar - 2030 tepasidagi Fakultet binosi rasmi */}
        <div className="p-5 rounded-2xl bg-gray-900 text-white border border-gray-800 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h4 className="font-bold text-xs text-sky-400 uppercase tracking-wider">
                Rejalar - 2030 tepasidagi Fakultet binosi rasmi (Maket)
              </h4>
              <p className="text-[11px] text-gray-400 mt-0.5">
                "Rejalar - 2030" blokining yuqori qismida ko'rinadigan bino rasmini o'zgartirish
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                updateMediaField(
                  'planBuildingImage',
                  '/static/media/tdiutfBgDark.png?v=2'
                );
                triggerSuccess('Asl bino rasmi tiklandi!');
              }}
              className="px-3 py-1.5 bg-gray-800 hover:bg-gray-700 text-gray-200 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer border border-gray-700"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Asl rasmga qaytarish</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <div className="w-full h-36 bg-gray-950 rounded-xl overflow-hidden border border-gray-800 flex items-center justify-center p-2">
              <img
                src={
                  media.planBuildingImage ||
                  '/static/media/tdiutfBgDark.png?v=2'
                }
                alt="Rejalar 2030 Bino"
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <div className="md:col-span-2 space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-gray-300 mb-1">
                  Bino rasmi URL manzili
                </label>
                <input
                  type="text"
                  value={
                    media.planBuildingImage ||
                    '/static/media/tdiutfBgDark.png?v=2'
                  }
                  onChange={(e) =>
                    updateMediaField('planBuildingImage', e.target.value)
                  }
                  placeholder="/static/media/tdiutfBgDark.png?v=2"
                  className="w-full px-3.5 py-2.5 bg-gray-800 text-white border border-gray-700 rounded-xl focus:border-sky-400 focus:outline-none"
                />
              </div>
              <label className="px-4 py-2.5 bg-[#0284c7] hover:bg-[#0369a1] text-white rounded-xl text-xs font-bold inline-flex items-center gap-2 cursor-pointer transition-colors">
                <Upload className="w-4 h-4" />
                <span>Kompyuterdan yangi bino rasmini yuklash</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileUpload('planBuildingImage', e)}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Vertical Title */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-sky-50/60 border border-sky-100 text-xs">
          <div>
            <label className="block font-bold text-gray-700 mb-1">
              Vertikal yozuv (O'zbekcha)
            </label>
            <input
              type="text"
              value={translations.uz?.plans2030Title || 'Rejalar - 2030'}
              onChange={(e) =>
                updateTranslation('uz', 'plans2030Title', e.target.value)
              }
              className="w-full px-3 py-2 bg-white border border-gray-300 rounded-xl font-bold"
            />
          </div>
          <div>
            <label className="block font-bold text-gray-700 mb-1">
              Vertikal yozuv (Ruscha)
            </label>
            <input
              type="text"
              value={translations.ru?.plans2030Title || 'Планы - 2030'}
              onChange={(e) =>
                updateTranslation('ru', 'plans2030Title', e.target.value)
              }
              className="w-full px-3 py-2 bg-white border border-gray-300 rounded-xl font-bold"
            />
          </div>
          <div>
            <label className="block font-bold text-gray-700 mb-1">
              Vertikal yozuv (Inglizcha)
            </label>
            <input
              type="text"
              value={translations.en?.plans2030Title || 'Plans - 2030'}
              onChange={(e) =>
                updateTranslation('en', 'plans2030Title', e.target.value)
              }
              className="w-full px-3 py-2 bg-white border border-gray-300 rounded-xl font-bold"
            />
          </div>
        </div>

        {/* Plans Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {plans2030.map((plan) => (
            <div
              key={plan.id}
              className="p-5 rounded-2xl bg-gray-900 text-white border border-gray-800 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <input
                      type="text"
                      value={plan.number}
                      onChange={(e) =>
                        updatePlan2030(plan.id, { number: e.target.value })
                      }
                      className="w-16 px-2.5 py-1.5 bg-[#0284c7] text-white font-black text-base text-center rounded-xl border border-sky-400 focus:outline-none"
                      title="Tartib raqami"
                    />
                    <span className="text-xs font-bold text-gray-300">
                      -sonli reja bloki
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      deletePlan2030(plan.id);
                      triggerSuccess("Reja o'chirildi!");
                    }}
                    className="p-2 bg-red-500/20 hover:bg-red-600 text-red-300 hover:text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
                    title="Rejani o'chirish"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-2 text-xs">
                  <div>
                    <label className="block text-[11px] font-bold text-sky-400 mb-1">
                      Matn (O'zbekcha)
                    </label>
                    <textarea
                      rows={2}
                      value={plan.text_uz}
                      onChange={(e) =>
                        updatePlan2030(plan.id, { text_uz: e.target.value })
                      }
                      className="w-full px-3 py-2 bg-gray-800 text-white border border-gray-700 rounded-xl focus:border-sky-400 focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-400 mb-1">
                        Matn (Ruscha)
                      </label>
                      <textarea
                        rows={2}
                        value={plan.text_ru}
                        onChange={(e) =>
                          updatePlan2030(plan.id, { text_ru: e.target.value })
                        }
                        className="w-full px-2.5 py-1.5 bg-gray-800 text-gray-200 border border-gray-700 rounded-xl focus:border-sky-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-gray-400 mb-1">
                        Matn (Inglizcha)
                      </label>
                      <textarea
                        rows={2}
                        value={plan.text_en}
                        onChange={(e) =>
                          updatePlan2030(plan.id, { text_en: e.target.value })
                        }
                        className="w-full px-2.5 py-1.5 bg-gray-800 text-gray-200 border border-gray-700 rounded-xl focus:border-sky-400 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Images inside this plan */}
              <div className="pt-3 border-t border-gray-800 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-gray-300">
                    Reja rasmlari ({plan.images.length} ta)
                  </span>
                  <label className="px-3 py-1.5 bg-[#0284c7] hover:bg-[#0369a1] text-white rounded-lg text-[11px] font-bold flex items-center gap-1 cursor-pointer">
                    <Upload className="w-3 h-3" />
                    <span>+ Rasm qo'shish</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        handleAddPlanPhotoFile(plan.id, plan.images, e)
                      }
                      className="hidden"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {plan.images.map((imgUrl, idx) => (
                    <div
                      key={idx}
                      className="group relative rounded-xl overflow-hidden aspect-video bg-gray-950 border border-gray-700"
                    >
                      <img
                        src={imgUrl}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5">
                        <label
                          className="p-1.5 bg-white text-gray-900 rounded-lg cursor-pointer hover:bg-sky-50"
                          title="Almashtirish"
                        >
                          <Upload className="w-3.5 h-3.5" />
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) =>
                              handleReplacePlanPhotoFile(
                                plan.id,
                                plan.images,
                                idx,
                                e
                              )
                            }
                            className="hidden"
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() => {
                            updatePlan2030(plan.id, {
                              images: plan.images.filter((_, i) => i !== idx),
                            });
                            triggerSuccess("Rasm o'chirildi!");
                          }}
                          className="p-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700"
                          title="O'chirish"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. YouTube Video & Admission */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Video Embed */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 space-y-4">
          <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
            <Video className="w-5 h-5 text-red-600" />
            <div>
              <h3 className="text-base font-bold text-gray-900">Universitet Video Havolasi (YouTube)</h3>
              <p className="text-xs text-gray-500">"Rejalar - 2030" bo'limida o'ynaladigan video</p>
            </div>
          </div>

          <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black">
            <iframe
              src={media.youtubeVideoUrl}
              title="Preview"
              className="w-full h-full"
              allowFullScreen
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              YouTube Embed URL havolasi
            </label>
            <input
              type="text"
              value={media.youtubeVideoUrl}
              onChange={(e) => {
                updateMediaField('youtubeVideoUrl', e.target.value);
                triggerSuccess('Video havolasi yangilandi!');
              }}
              placeholder="https://www.youtube.com/embed/..."
              className="w-full text-xs p-2.5 border border-gray-300 rounded-xl focus:ring-1 focus:ring-[#0284c7] focus:outline-none"
            />
            <span className="text-[11px] text-gray-400 mt-1 block">
              Format: https://www.youtube.com/embed/VIDEO_ID
            </span>
          </div>
        </div>

        {/* Admission Banner Image */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 space-y-4">
          <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
            <Sparkles className="w-5 h-5 text-[#0284c7]" />
            <div>
              <h3 className="text-base font-bold text-gray-900">Onlayn Hujjat Topshirish Rasmi</h3>
              <p className="text-xs text-gray-500">Qabul banneridagi talaba illyustratsiyasi</p>
            </div>
          </div>

          <div className="w-full h-52 bg-sky-50 rounded-2xl border border-sky-100 flex items-center justify-center p-4">
            <img
              src={media.admissionBannerImg}
              alt="Admission"
              className="max-h-full max-w-full object-contain"
            />
          </div>

          <div className="space-y-2">
            <input
              type="text"
              value={media.admissionBannerImg}
              onChange={(e) => updateMediaField('admissionBannerImg', e.target.value)}
              className="w-full text-xs p-2.5 border border-gray-300 rounded-xl focus:outline-none"
              placeholder="Rasm URL havolasi..."
            />
            <label className="w-full py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors">
              <Upload className="w-3.5 h-3.5" />
              <span>Yangi rasm yuklash</span>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleFileUpload('admissionBannerImg', e)}
                className="hidden"
              />
            </label>
          </div>
        </div>
      </div>

      {/* 3. Student Life Gallery Photos */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-gray-100 pb-4">
          <div>
            <h3 className="text-base font-bold text-gray-900">
              Talabalar Hayoti Galereyasi ({media.studentPhotos.length} ta rasm)
            </h3>
            <p className="text-xs text-gray-500">
              Bosh sahifadagi karuseldagi talabalarning haqiqiy foto lavhalari
            </p>
          </div>

          <div className="flex items-center gap-2">
            <label className="px-4 py-2 bg-[#0284c7] hover:bg-[#0369a1] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all shadow-md shadow-sky-500/20">
              <Plus className="w-4 h-4" />
              <span>Kompyuterdan yangi rasm qo'shish</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleAddStudentPhotoFile}
                className="hidden"
              />
            </label>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {media.studentPhotos.map((photoUrl, idx) => (
            <div
              key={idx}
              className="group relative rounded-2xl overflow-hidden aspect-video bg-gray-100 border border-gray-200 shadow-xs"
            >
              <img
                src={photoUrl}
                alt={`Student ${idx + 1}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-2">
                <button
                  type="button"
                  onClick={() => {
                    removeStudentPhoto(idx);
                    triggerSuccess("Rasm o'chirildi!");
                  }}
                  className="p-2 bg-red-600 hover:bg-red-700 text-white rounded-xl shadow-lg transition-transform active:scale-95 cursor-pointer"
                  title="O'chirish"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <span className="absolute bottom-2 left-2 bg-black/60 text-white text-[10px] px-2 py-0.5 rounded backdrop-blur-sm">
                #{idx + 1}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Aloqa, Ijtimoiy Tarmoqlar va Xarita Boshqaruvi */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-gray-100 pb-4">
          <div className="flex items-center gap-2.5">
            <Phone className="w-5 h-5 text-[#0284c7]" />
            <div>
              <h3 className="text-base font-bold text-gray-900">
                Aloqa, Ijtimoiy Tarmoqlar (@tdiutf) va Xarita Boshqaruvi
              </h3>
              <p className="text-xs text-gray-500">
                Bosh sahifa yuqorisi, o'rtadagi Instagram belgisi, pastki Footer aloqa paneli va Yandex Xarita manzili
              </p>
            </div>
          </div>
          <Link
            to="/admin/sections?tab=contacts"
            className="text-xs font-bold text-[#0284c7] hover:underline flex items-center gap-1"
          >
            <span>Bo'limlar oynasida ochish</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
          <div>
            <label className="block font-bold text-gray-700 mb-1">
              Telefon raqami (Header va Footer)
            </label>
            <input
              type="text"
              value={media.contactPhone || ''}
              onChange={(e) => {
                const val = e.target.value;
                updateMediaField('contactPhone', val);
                updateTranslation('uz', 'phone', val);
                updateTranslation('ru', 'phone', val);
                updateTranslation('en', 'phone', val);
              }}
              placeholder="(62) 227 77 72"
              className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-xl font-bold text-gray-900 focus:border-[#0284c7] focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-bold text-gray-700 mb-1">
              Elektron pochta (Email)
            </label>
            <input
              type="email"
              value={media.contactEmail || ''}
              onChange={(e) => {
                const val = e.target.value;
                updateMediaField('contactEmail', val);
                updateTranslation('uz', 'email', val);
                updateTranslation('ru', 'email', val);
                updateTranslation('en', 'email', val);
              }}
              placeholder="info@tdiutf.uz"
              className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-xl font-bold text-gray-900 focus:border-[#0284c7] focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-bold text-gray-700 mb-1">
              Instagram yozuvi (Masalan: @tdiutf)
            </label>
            <input
              type="text"
              value={media.instagramHandle || ''}
              onChange={(e) =>
                updateMediaField('instagramHandle', e.target.value)
              }
              placeholder="@tdiutf"
              className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-xl font-bold text-gray-900 focus:border-[#0284c7] focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-bold text-gray-700 mb-1">
              Instagram sahifa havolasi (URL)
            </label>
            <input
              type="text"
              value={media.instagramUrl || ''}
              onChange={(e) => updateMediaField('instagramUrl', e.target.value)}
              placeholder="https://www.instagram.com/tdiutf/"
              className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 focus:border-[#0284c7] focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-bold text-gray-700 mb-1">
              Telegram kanal havolasi (URL)
            </label>
            <input
              type="text"
              value={media.telegramUrl || ''}
              onChange={(e) => updateMediaField('telegramUrl', e.target.value)}
              placeholder="https://t.me/TDIUTF"
              className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 focus:border-[#0284c7] focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-bold text-gray-700 mb-1">
              YouTube kanal havolasi (URL)
            </label>
            <input
              type="text"
              value={media.youtubeUrl || ''}
              onChange={(e) => updateMediaField('youtubeUrl', e.target.value)}
              placeholder="https://www.youtube.com/@tdiutf"
              className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 focus:border-[#0284c7] focus:outline-none"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-gray-100 space-y-3 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="font-bold text-gray-700 flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-[#0284c7]" />
              <span>Yandex Xarita Manzili / Koordinatasi</span>
            </label>
            <button
              type="button"
              onClick={() => {
                updateMediaField('mapEmbedUrl', DEFAULT_TORTKUL_MAP_URL);
                triggerSuccess("Xarita To'rtko'l fakulteti koordinatasiga yangilandi!");
              }}
              className="px-3 py-1.5 bg-sky-100 hover:bg-sky-200 text-[#0284c7] rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>TDIU To'rtko'l fakulteti koordinatasini o'rnatish</span>
            </button>
          </div>
          <input
            type="text"
            value={media.mapEmbedUrl || ''}
            onChange={(e) =>
              updateMediaField(
                'mapEmbedUrl',
                formatYandexMapEmbedUrl(e.target.value)
              )
            }
            placeholder="https://yandex.uz/maps/org/toshkent_davlat_iqtisodiyot_universiteti_turtkul_fakulteti/216043670099/?ll=61.001319%2C41.553032&z=18.6"
            className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 focus:border-[#0284c7] focus:outline-none"
          />
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="button"
            disabled={isSavingToServer}
            onClick={handleSaveAllMediaToServer}
            className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 shadow-md shadow-emerald-600/20 cursor-pointer"
          >
            <CheckCircle className="w-4 h-4" />
            <span>
              {isSavingToServer ? 'Saqlanmoqda...' : "Aloqa va xarita ma'lumotlarini saqlash"}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminMedia;
