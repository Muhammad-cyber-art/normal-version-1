import React, { useState, useEffect } from 'react';
import {
  useCMS,
  formatYandexMapEmbedUrl,
  DEFAULT_TORTKUL_MAP_URL,
} from '../../context/CMSContext';
import {
  OtdelItem,
  KafedraItem,
  VacancyItem,
  ArticleItem,
  LegalDocItem,
  PartnerItem,
  RichBlockItem,
  SiteNavSection,
  Plan2030Item,
  ResourceItem,
} from '../../types';
import {
  Plus,
  Edit2,
  Trash2,
  X,
  Upload,
  Layers,
  Building2,
  BookOpen,
  FileText,
  Briefcase,
  Globe,
  ExternalLink,
  Check,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Phone,
  Mail,
  User,
  RotateCcw,
} from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';

export const AdminSections: React.FC = () => {
  const {
    navSections,
    addNavSection,
    updateNavSection,
    deleteNavSection,
    centers,
    addCenter,
    updateCenter,
    deleteCenter,
    kafedras,
    addKafedra,
    updateKafedra,
    deleteKafedra,
    vacancies,
    addVacancy,
    updateVacancy,
    deleteVacancy,
    articles,
    addArticle,
    updateArticle,
    deleteArticle,
    legalDocs,
    addLegalDoc,
    updateLegalDoc,
    deleteLegalDoc,
    partners,
    addPartner,
    updatePartner,
    deletePartner,
    plans2030,
    addPlan2030,
    updatePlan2030,
    deletePlan2030,
    resourceItems,
    addResourceItem,
    updateResourceItem,
    deleteResourceItem,
    media,
    updateMediaField,
    updateMediaFields,
    translations,
    updateTranslation,
    sectionPages,
    updateSectionPage,
    addSectionBlock,
    updateSectionBlock,
    deleteSectionBlock,
    addSectionImage,
    removeSectionImage,
    saveToServer,
    isSavingToServer,
  } = useCMS();
  const [searchParams] = useSearchParams();

  const [activeKey, setActiveKey] = useState<string>(
    () => searchParams.get('tab') || 'departments'
  );
  const [saveFeedbackMsg, setSaveFeedbackMsg] = useState<string | null>(null);

  const triggerSaveFeedback = (msg: string) => {
    setSaveFeedbackMsg(msg);
    setTimeout(() => {
      setSaveFeedbackMsg(null);
    }, 3000);
  };

  const handleExplicitBackendSave = async (customMsg?: string) => {
    const ok = await saveToServer();
    if (ok) {
      triggerSaveFeedback(
        customMsg || "Barcha o'zgarishlar serverga muvaffaqiyatli saqlandi!"
      );
    } else {
      triggerSaveFeedback("Mahalliy xotiraga saqlandi!");
    }
  };

  // Controlled form state for Contacts, Social Links & Map
  const [contactsForm, setContactsForm] = useState({
    contactPhone: media.contactPhone || '(62) 227 77 72',
    contactEmail: media.contactEmail || 'info@tdiutf.uz',
    instagramHandle: media.instagramHandle || '@tdiutf',
    instagramUrl: media.instagramUrl || 'https://www.instagram.com/tdiutf/',
    telegramUrl: media.telegramUrl || 'https://t.me/TDIUTF',
    youtubeUrl: media.youtubeUrl || 'https://www.youtube.com/@tdiutf',
    mapEmbedUrl: media.mapEmbedUrl || DEFAULT_TORTKUL_MAP_URL,
  });

  useEffect(() => {
    setContactsForm({
      contactPhone: media.contactPhone || '(62) 227 77 72',
      contactEmail: media.contactEmail || 'info@tdiutf.uz',
      instagramHandle: media.instagramHandle || '@tdiutf',
      instagramUrl: media.instagramUrl || 'https://www.instagram.com/tdiutf/',
      telegramUrl: media.telegramUrl || 'https://t.me/TDIUTF',
      youtubeUrl: media.youtubeUrl || 'https://www.youtube.com/@tdiutf',
      mapEmbedUrl: media.mapEmbedUrl || DEFAULT_TORTKUL_MAP_URL,
    });
  }, [
    media.contactPhone,
    media.contactEmail,
    media.instagramHandle,
    media.instagramUrl,
    media.telegramUrl,
    media.youtubeUrl,
    media.mapEmbedUrl,
  ]);

  const handleSaveContactsForm = async (e: React.FormEvent) => {
    e.preventDefault();
    const formattedMap = formatYandexMapEmbedUrl(contactsForm.mapEmbedUrl);
    updateTranslation('uz', 'phone', contactsForm.contactPhone);
    updateTranslation('ru', 'phone', contactsForm.contactPhone);
    updateTranslation('en', 'phone', contactsForm.contactPhone);
    updateTranslation('uz', 'email', contactsForm.contactEmail);
    updateTranslation('ru', 'email', contactsForm.contactEmail);
    updateTranslation('en', 'email', contactsForm.contactEmail);

    const ok = await updateMediaFields({
      contactPhone: contactsForm.contactPhone,
      contactEmail: contactsForm.contactEmail,
      instagramHandle: contactsForm.instagramHandle,
      instagramUrl: contactsForm.instagramUrl,
      telegramUrl: contactsForm.telegramUrl,
      youtubeUrl: contactsForm.youtubeUrl,
      mapEmbedUrl: formattedMap,
    });
    if (ok) {
      triggerSaveFeedback(
        "Aloqa ma'lumotlari, ijtimoiy tarmoqlar va xarita serverga saqlandi!"
      );
    } else {
      triggerSaveFeedback("O'zgarishlar saqlandi!");
    }
  };

  // Controlled form state for Home Page Faculty Blocks (Statistika, Qabul, Elektron Resurslar)
  const [homeBlocksForm, setHomeBlocksForm] = useState({
    statTeachersCount: media.statTeachersCount || '180',
    statFieldsCount: media.statFieldsCount || '40',
    statStudentsCount: media.statStudentsCount || '7 124',
    admissionUrl: media.admissionUrl || 'https://qabul.tdiutf.uz',
    hemisUrl: media.hemisUrl || 'https://hemis.tsue.uz/dashboard/login',
    libraryUrl: media.libraryUrl || '/section/library',
    journalUrl: media.journalUrl || '/section/jurnal',
  });

  useEffect(() => {
    setHomeBlocksForm({
      statTeachersCount: media.statTeachersCount || '180',
      statFieldsCount: media.statFieldsCount || '40',
      statStudentsCount: media.statStudentsCount || '7 124',
      admissionUrl: media.admissionUrl || 'https://qabul.tdiutf.uz',
      hemisUrl: media.hemisUrl || 'https://hemis.tsue.uz/dashboard/login',
      libraryUrl: media.libraryUrl || '/section/library',
      journalUrl: media.journalUrl || '/section/jurnal',
    });
  }, [
    media.statTeachersCount,
    media.statFieldsCount,
    media.statStudentsCount,
    media.admissionUrl,
    media.hemisUrl,
    media.libraryUrl,
    media.journalUrl,
  ]);

  const handleSaveHomeBlocksForm = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await updateMediaFields(homeBlocksForm);
    await saveToServer('translations', translations);
    if (ok) {
      triggerSaveFeedback(
        "Bosh sahifa statistikasi, qabul va elektron resurslar bloklari saqlandi!"
      );
    } else {
      triggerSaveFeedback("O'zgarishlar saqlandi!");
    }
  };

  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam) {
      setActiveKey(tabParam);
    }
  }, [searchParams]);

  // 1. Add / Edit Nav Section Modal (Bo'lim qo'shish va tahrirlash)
  const [isNavModalOpen, setIsNavModalOpen] = useState(false);
  const [editingNavId, setEditingNavId] = useState<number | null>(null);
  const [navForm, setNavForm] = useState({
    name_uz: '',
    name_ru: '',
    name_en: '',
    key: '',
    link: '',
    showInUniversityTabs: true,
  });

  // 2. Center / Bo'lim Modal (Markaz va bo'limlar)
  const [isCenterModalOpen, setIsCenterModalOpen] = useState(false);
  const [editingCenterId, setEditingCenterId] = useState<number | null>(null);
  const [centerForm, setCenterForm] = useState<Omit<OtdelItem, 'id'>>({
    otdel_name_uz: '',
    otdel_name_ru: '',
    otdel_name_en: '',
    name_uz: '',
    name_ru: '',
    name_en: '',
    cantact: '(62) 227 77 72',
    email: 'info@tdiutf.uz',
    image: '/static/media/newUn.53f14a762b728dfaa793.png',
    content_uz: '',
    content_ru: '',
    content_en: '',
  });

  // 3. Kafedra Modal (Kafedralar)
  const [isKafedraModalOpen, setIsKafedraModalOpen] = useState(false);
  const [editingKafedraId, setEditingKafedraId] = useState<number | null>(null);
  const [kafedraForm, setKafedraForm] = useState<Omit<KafedraItem, 'id'>>({
    name_uz: '',
    name_ru: '',
    name_en: '',
    head_uz: '',
    head_ru: '',
    head_en: '',
    phone: '(62) 227 77 72',
    email: 'info@tdiutf.uz',
    image: '/static/media/newUn.53f14a762b728dfaa793.png',
    content_uz: '',
    content_ru: '',
    content_en: '',
  });

  // 4. Legal Doc Modal (Ta'lim to'g'risidagi hujjatlar)
  const [isLegalModalOpen, setIsLegalModalOpen] = useState(false);
  const [editingLegalId, setEditingLegalId] = useState<number | null>(null);
  const [legalForm, setLegalForm] = useState<Omit<LegalDocItem, 'id'>>({
    title_uz: '',
    title_ru: '',
    title_en: '',
    date_uz: '',
    date_ru: '',
    date_en: '',
    link: 'https://lex.uz/',
  });

  // 5. Vacancy Modal (Vakansiyalar)
  const [isVacancyModalOpen, setIsVacancyModalOpen] = useState(false);
  const [editingVacancyId, setEditingVacancyId] = useState<number | null>(null);
  const [vacancyForm, setVacancyForm] = useState({
    title: '',
    department: '',
    type: "To'liq stavka",
    salary: 'Kelishilgan holda',
    deadline: '2026-05-01',
    requirementsText: '',
  });

  // 6. Article Modal (Ilmiy maqolalar)
  const [isArticleModalOpen, setIsArticleModalOpen] = useState(false);
  const [editingArticleId, setEditingArticleId] = useState<number | null>(null);
  const [articleForm, setArticleForm] = useState<Omit<ArticleItem, 'id'>>({
    title_uz: '',
    title_ru: '',
    title_en: '',
    desc_uz: '',
    desc_ru: '',
    desc_en: '',
    image: '/static/media/newUn.53f14a762b728dfaa793.png',
    created_at: new Date().toLocaleDateString('ru-RU'),
    viewers: 1,
  });

  // 7. Partner Modal (Hamkorlar)
  const [isPartnerModalOpen, setIsPartnerModalOpen] = useState(false);
  const [editingPartnerId, setEditingPartnerId] = useState<number | null>(null);
  const [partnerForm, setPartnerForm] = useState<Omit<PartnerItem, 'id'>>({
    title: '',
    name: '',
    image: '',
    url_link: 'https://',
  });

  // 8. Rich Content Block Modal
  const [isBlockModalOpen, setIsBlockModalOpen] = useState(false);
  const [editingBlockId, setEditingBlockId] = useState<number | null>(null);
  const [blockForm, setBlockForm] = useState<Omit<RichBlockItem, 'id'>>({
    title_uz: '',
    title_ru: '',
    title_en: '',
    subtitle_uz: '',
    subtitle_ru: '',
    subtitle_en: '',
    desc_uz: '',
    desc_ru: '',
    desc_en: '',
  });

  const [newGalleryImageUrl, setNewGalleryImageUrl] = useState('');

  // 9. Rejalar - 2030 Modal
  const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);
  const [editingPlanId, setEditingPlanId] = useState<number | null>(null);
  const [planForm, setPlanForm] = useState<Omit<Plan2030Item, 'id'>>({
    number: '01',
    text_uz: '',
    text_ru: '',
    text_en: '',
    images: [],
  });
  const [newPlanImageUrl, setNewPlanImageUrl] = useState('');

  // 10. Resurslar (5-rasm: Onlayn kutubxona va Fakultet ilmiy elektron jurnali) Modal
  const [isResourceModalOpen, setIsResourceModalOpen] = useState(false);
  const [editingResourceId, setEditingResourceId] = useState<number | null>(null);
  const [resourceForm, setResourceForm] = useState<Omit<ResourceItem, 'id'>>({
    title_uz: '',
    title_ru: '',
    title_en: '',
    url: '/section/library',
  });

  // File upload helper
  const readFileAsDataUrl = (
    e: React.ChangeEvent<HTMLInputElement>,
    cb: (dataUrl: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        cb(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Handlers for Nav Section (Bo'lim qo'shish / tahrirlash / o'chirish)
  const handleOpenAddNavSection = () => {
    setEditingNavId(null);
    setNavForm({
      name_uz: '',
      name_ru: '',
      name_en: '',
      key: '',
      link: '',
      showInUniversityTabs: true,
    });
    setIsNavModalOpen(true);
  };

  const handleOpenEditNavSection = (sec: SiteNavSection) => {
    setEditingNavId(sec.id);
    setNavForm({
      name_uz: sec.name_uz,
      name_ru: sec.name_ru || '',
      name_en: sec.name_en || '',
      key: sec.key,
      link: sec.link,
      showInUniversityTabs: sec.showInUniversityTabs,
    });
    setIsNavModalOpen(true);
  };

  const handleSaveNavSection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!navForm.name_uz.trim()) return;

    const cleanSlug =
      navForm.key.trim() ||
      navForm.name_uz
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') ||
      `bolim-${Date.now()}`;

    const cleanLink = navForm.link.trim() || `/section/${cleanSlug}`;

    if (editingNavId) {
      updateNavSection(editingNavId, {
        name_uz: navForm.name_uz,
        name_ru: navForm.name_ru || navForm.name_uz,
        name_en: navForm.name_en || navForm.name_uz,
        key: cleanSlug,
        link: cleanLink,
        showInUniversityTabs: navForm.showInUniversityTabs,
      });
    } else {
      const created = addNavSection({
        name_uz: navForm.name_uz,
        name_ru: navForm.name_ru || navForm.name_uz,
        name_en: navForm.name_en || navForm.name_uz,
        key: cleanSlug,
        link: cleanLink,
        showInUniversityTabs: navForm.showInUniversityTabs,
        isSystem: false,
      });
      setActiveKey(created.key);
    }
    setIsNavModalOpen(false);
  };

  const currentNavSection = navSections.find((s) => s.key === activeKey);
  const currentPage = sectionPages[activeKey];

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-sky-100 text-[#0284c7]">
              Barcha bo'limlar boshqaruvi
            </span>
            <span className="text-xs text-gray-400">
              Jami bo'limlar: {navSections.length + 1} ta
            </span>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mt-1">
            Sayt Bo'limlari va Ichki Ma'lumotlar Boshqaruvi
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Har bir bo'lim ichidagi ma'lumotlarni qo'shish, tahrirlash va o'chirish, shuningdek saytga yangi bo'lim qo'shish yoki mavjud bo'limni olib tashlash
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {saveFeedbackMsg && (
            <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 px-3.5 py-2 rounded-xl text-xs font-bold">
              <Check className="w-4 h-4" />
              <span>{saveFeedbackMsg}</span>
            </div>
          )}
          <button
            type="button"
            disabled={isSavingToServer}
            onClick={() => handleExplicitBackendSave()}
            className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-4 py-2.5 rounded-xl font-bold text-xs shadow-md shadow-emerald-600/20 flex items-center gap-2 transition-all cursor-pointer"
          >
            <Check className="w-4 h-4" />
            <span>
              {isSavingToServer ? 'Saqlanmoqda...' : "O'zgarishlarni serverga saqlash"}
            </span>
          </button>
          <button
            type="button"
            onClick={handleOpenAddNavSection}
            className="bg-[#0284c7] hover:bg-[#0369a1] text-white px-4 py-2.5 rounded-xl font-bold text-xs shadow-md shadow-sky-500/20 flex items-center gap-2 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>+ Yangi bo'lim qo'shish</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Left Sidebar of All Sections + Right Content Manager */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left column: List of all sections with Add / Edit / Remove controls */}
        <div className="lg:col-span-4 bg-white rounded-3xl shadow-sm border border-gray-100 p-4 space-y-3">
          <div className="flex items-center justify-between px-2 pt-1 pb-2 border-b border-gray-100">
            <span className="text-xs font-bold text-gray-700 uppercase tracking-wider">
              Sayt bo'limlari ro'yxati
            </span>
            <button
              type="button"
              onClick={handleOpenAddNavSection}
              className="text-xs font-bold text-[#0284c7] hover:underline flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              Qo'shish
            </button>
          </div>

          <div className="space-y-1.5 max-h-[68vh] overflow-y-auto pr-1">
            {navSections.map((sec) => {
              const isSelected = activeKey === sec.key;
              return (
                <div
                  key={sec.id}
                  onClick={() => setActiveKey(sec.key)}
                  className={`group flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl text-xs font-semibold cursor-pointer transition-all border ${
                    isSelected
                      ? 'bg-[#0284c7] text-white border-[#0284c7] shadow-sm'
                      : 'bg-gray-50/70 hover:bg-gray-100 text-gray-800 border-gray-200/60'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="truncate font-bold">{sec.name_uz}</span>
                      {sec.showInUniversityTabs && (
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                            isSelected
                              ? 'bg-white/20 text-white'
                              : 'bg-sky-100 text-[#0284c7]'
                          }`}
                          title="Universitet menyusi va yuqori tablarda ko'rinadi"
                        >
                          Menyuda
                        </span>
                      )}
                    </div>
                    <span
                      className={`text-[10px] block truncate mt-0.5 ${
                        isSelected ? 'text-sky-100' : 'text-gray-400'
                      }`}
                    >
                      Manzil: {sec.link}
                    </span>
                  </div>

                  <div
                    className="flex items-center gap-1"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={() => handleOpenEditNavSection(sec)}
                      className={`p-1.5 rounded-lg transition-colors ${
                        isSelected
                          ? 'hover:bg-white/20 text-white'
                          : 'hover:bg-gray-200 text-gray-600'
                      }`}
                      title="Bo'lim nomini yoki menyudagi holatini tahrirlash"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        deleteNavSection(sec.id);
                        if (activeKey === sec.key) {
                          setActiveKey('departments');
                        }
                      }}
                      className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                        isSelected
                          ? 'hover:bg-red-500 text-white'
                          : 'hover:bg-red-50 text-red-600'
                      }`}
                      title="Bo'limni olib tashlash (O'chirish)"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}

            {/* Resurslar (5-rasm: Onlayn kutubxona va Fakultet ilmiy elektron jurnali) special item */}
            <div
              onClick={() => setActiveKey('resources')}
              className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl text-xs font-semibold cursor-pointer transition-all border ${
                activeKey === 'resources'
                  ? 'bg-[#0284c7] text-white border-[#0284c7] shadow-sm'
                  : 'bg-sky-50/70 hover:bg-sky-100/70 text-gray-900 border-sky-200/80'
              }`}
            >
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-bold block">
                    Resurslar menyusi (Kutubxona & Jurnal)
                  </span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                      activeKey === 'resources'
                        ? 'bg-white/20 text-white'
                        : 'bg-[#0284c7] text-white'
                    }`}
                  >
                    Menyuda ({resourceItems.length} ta)
                  </span>
                </div>
                <span
                  className={`text-[10px] block mt-0.5 ${
                    activeKey === 'resources' ? 'text-sky-100' : 'text-gray-500'
                  }`}
                >
                  Onlayn kutubxona, Fakultet ilmiy elektron jurnali va havolalar
                </span>
              </div>
            </div>

            {/* Aloqa, Ijtimoiy tarmoqlar va Xarita special item */}
            <div
              onClick={() => setActiveKey('contacts')}
              className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl text-xs font-semibold cursor-pointer transition-all border ${
                activeKey === 'contacts'
                  ? 'bg-[#0284c7] text-white border-[#0284c7] shadow-sm'
                  : 'bg-sky-50/70 hover:bg-sky-100/70 text-gray-900 border-sky-200/80'
              }`}
            >
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-bold block">
                    Aloqa, Tarmoqlar va Xarita
                  </span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                      activeKey === 'contacts'
                        ? 'bg-white/20 text-white'
                        : 'bg-[#0284c7] text-white'
                    }`}
                  >
                    Header & Footer
                  </span>
                </div>
                <span
                  className={`text-[10px] block mt-0.5 ${
                    activeKey === 'contacts' ? 'text-sky-100' : 'text-gray-500'
                  }`}
                >
                  Telefon, Email, @tdiutf, Telegram, YouTube, Xarita
                </span>
              </div>
            </div>

            {/* Bosh sahifa bloklari (Statistika, Qabul, Resurslar) special item */}
            <div
              onClick={() => setActiveKey('homeBlocks')}
              className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl text-xs font-semibold cursor-pointer transition-all border ${
                activeKey === 'homeBlocks'
                  ? 'bg-[#0284c7] text-white border-[#0284c7] shadow-sm'
                  : 'bg-sky-50/70 hover:bg-sky-100/70 text-gray-900 border-sky-200/80'
              }`}
            >
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-bold block">
                    Statistika, Qabul va Resurslar
                  </span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                      activeKey === 'homeBlocks'
                        ? 'bg-white/20 text-white'
                        : 'bg-[#0284c7] text-white'
                    }`}
                  >
                    Bosh sahifa
                  </span>
                </div>
                <span
                  className={`text-[10px] block mt-0.5 ${
                    activeKey === 'homeBlocks' ? 'text-sky-100' : 'text-gray-500'
                  }`}
                >
                  180 o'qituvchi, 40 yo'nalish, 7124 talaba, HEMIS, Kutubxona
                </span>
              </div>
            </div>

            {/* Rejalar - 2030 special item */}
            <div
              onClick={() => setActiveKey('plans2030')}
              className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl text-xs font-semibold cursor-pointer transition-all border ${
                activeKey === 'plans2030'
                  ? 'bg-[#0284c7] text-white border-[#0284c7] shadow-sm'
                  : 'bg-sky-50/70 hover:bg-sky-100/70 text-gray-900 border-sky-200/80'
              }`}
            >
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-bold block">Rejalar - 2030 (Bosh sahifa)</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                      activeKey === 'plans2030'
                        ? 'bg-white/20 text-white'
                        : 'bg-[#0284c7] text-white'
                    }`}
                  >
                    Bosh sahifa
                  </span>
                </div>
                <span
                  className={`text-[10px] block mt-0.5 ${
                    activeKey === 'plans2030' ? 'text-sky-100' : 'text-gray-500'
                  }`}
                >
                  01, 02, 03, 04 rejalar matni va rasmlari ({plans2030.length} ta)
                </span>
              </div>
            </div>

            {/* Hamkorlar (Partners) special item */}
            <div
              onClick={() => setActiveKey('partners')}
              className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl text-xs font-semibold cursor-pointer transition-all border ${
                activeKey === 'partners'
                  ? 'bg-[#0284c7] text-white border-[#0284c7] shadow-sm'
                  : 'bg-gray-50/70 hover:bg-gray-100 text-gray-800 border-gray-200/60'
              }`}
            >
              <div>
                <span className="font-bold block">Hamkor tashkilotlar</span>
                <span
                  className={`text-[10px] block ${
                    activeKey === 'partners' ? 'text-sky-100' : 'text-gray-400'
                  }`}
                >
                  Bosh sahifadagi hamkorlar ({partners.length} ta)
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Active Section Data Editor */}
        <div className="lg:col-span-8 bg-white rounded-3xl shadow-sm border border-gray-100 p-6 space-y-6">
          {/* Active Section Header Bar */}
          {currentNavSection && (
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-gray-100">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold text-gray-900">
                    {currentNavSection.name_uz}
                  </h3>
                  <Link
                    to={currentNavSection.link}
                    target="_blank"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0284c7] hover:underline"
                  >
                    <span>Sahifani ko'rish</span>
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                </div>
                <p className="text-xs text-gray-500 mt-0.5">
                  Ruscha: {currentNavSection.name_ru} • Inglizcha:{' '}
                  {currentNavSection.name_en}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    updateNavSection(currentNavSection.id, {
                      showInUniversityTabs:
                        !currentNavSection.showInUniversityTabs,
                    })
                  }
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-colors ${
                    currentNavSection.showInUniversityTabs
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-gray-100 text-gray-600 border-gray-200'
                  }`}
                >
                  {currentNavSection.showInUniversityTabs ? (
                    <>
                      <Eye className="w-3.5 h-3.5" />
                      <span>Menyu tablarida ko'rinadi</span>
                    </>
                  ) : (
                    <>
                      <EyeOff className="w-3.5 h-3.5" />
                      <span>Menyu tablaridan yashirilgan</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => handleOpenEditNavSection(currentNavSection)}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center gap-1.5"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  <span>Bo'lim nomini o'zgartirish</span>
                </button>
              </div>
            </div>
          )}

          {/* =================================================================
              CASE 1: MARKAZ VA BO'LIMLAR (activeKey === 'departments')
              ================================================================= */}
          {activeKey === 'departments' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h4 className="font-bold text-sm text-gray-800">
                    Markaz va bo'limlar ro'yxati ({centers.length} ta)
                  </h4>
                  <p className="text-xs text-gray-500">
                    Yangi markaz yoki bo'lim qo'shish, rahbar ma'lumotlari va rasmini o'zgartirish yoki o'chirish
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setEditingCenterId(null);
                    setCenterForm({
                      otdel_name_uz: '',
                      otdel_name_ru: '',
                      otdel_name_en: '',
                      name_uz: '',
                      name_ru: '',
                      name_en: '',
                      cantact: '(62) 227 77 72',
                      email: 'info@tdiutf.uz',
                      image: '/static/media/newUn.53f14a762b728dfaa793.png',
                      content_uz: '',
                      content_ru: '',
                      content_en: '',
                    });
                    setIsCenterModalOpen(true);
                  }}
                  className="bg-[#0284c7] hover:bg-[#0369a1] text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                  <span>+ Markaz / bo'lim qo'shish</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {centers.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-2xl border border-gray-200 bg-gray-50/50 flex gap-3.5 justify-between items-start hover:bg-white hover:shadow-xs transition-all"
                  >
                    <div className="flex gap-3.5 min-w-0">
                      <img
                        src={
                          item.image ||
                          '/static/media/newUn.53f14a762b728dfaa793.png'
                        }
                        alt={item.otdel_name_uz}
                        className="w-16 h-20 rounded-xl object-cover object-top border border-gray-200 flex-shrink-0 bg-white"
                      />
                      <div className="min-w-0">
                        <h5 className="font-bold text-xs text-gray-900 line-clamp-2">
                          {item.otdel_name_uz}
                        </h5>
                        {item.name_uz && (
                          <p className="text-xs text-[#0284c7] font-semibold mt-1">
                            {item.name_uz}
                          </p>
                        )}
                        {item.cantact && (
                          <p className="text-[11px] text-gray-500 mt-0.5">
                            Tel: {item.cantact}
                          </p>
                        )}
                        {item.email && (
                          <p className="text-[11px] text-gray-500 truncate">
                            {item.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5 flex-shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingCenterId(item.id);
                          setCenterForm({
                            otdel_name_uz: item.otdel_name_uz || '',
                            otdel_name_ru: item.otdel_name_ru || '',
                            otdel_name_en: item.otdel_name_en || '',
                            name_uz: item.name_uz || '',
                            name_ru: item.name_ru || '',
                            name_en: item.name_en || '',
                            cantact: item.cantact || '',
                            email: item.email || '',
                            image:
                              item.image ||
                              '/static/media/newUn.53f14a762b728dfaa793.png',
                            content_uz: item.content_uz || '',
                            content_ru: item.content_ru || '',
                            content_en: item.content_en || '',
                          });
                          setIsCenterModalOpen(true);
                        }}
                        className="p-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg"
                        title="Tahrirlash"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          deleteCenter(item.id);
                        }}
                        className="p-1.5 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg cursor-pointer"
                        title="O'chirish"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* =================================================================
              CASE 2: KAFEDRALAR (activeKey === 'department')
              ================================================================= */}
          {activeKey === 'department' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h4 className="font-bold text-sm text-gray-800">
                    Kafedralar ro'yxati ({kafedras.length} ta)
                  </h4>
                  <p className="text-xs text-gray-500">
                    Kafedra qo'shish, kafedra mudiri va tavsifini tahrirlash yoki kafedrani olib tashlash
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setEditingKafedraId(null);
                    setKafedraForm({
                      name_uz: '',
                      name_ru: '',
                      name_en: '',
                      head_uz: '',
                      head_ru: '',
                      head_en: '',
                      phone: '(62) 227 77 72',
                      email: 'info@tdiutf.uz',
                      image: '/static/media/newUn.53f14a762b728dfaa793.png',
                      content_uz: '',
                      content_ru: '',
                      content_en: '',
                    });
                    setIsKafedraModalOpen(true);
                  }}
                  className="bg-[#0284c7] hover:bg-[#0369a1] text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                  <span>+ Yangi kafedra qo'shish</span>
                </button>
              </div>

              <div className="divide-y divide-gray-100 border border-gray-200 rounded-2xl overflow-hidden">
                {kafedras.map((kaf) => (
                  <div
                    key={kaf.id}
                    className="p-4 bg-white hover:bg-gray-50 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <img
                        src={
                          kaf.image ||
                          '/static/media/newUn.53f14a762b728dfaa793.png'
                        }
                        alt={kaf.name_uz}
                        className="w-14 h-14 rounded-xl object-cover border border-gray-200 flex-shrink-0"
                      />
                      <div className="min-w-0">
                        <h5 className="font-bold text-sm text-gray-900">
                          {kaf.name_uz}
                        </h5>
                        <p className="text-xs text-gray-500 truncate">
                          RU: {kaf.name_ru} • EN: {kaf.name_en}
                        </p>
                        {kaf.head_uz && (
                          <p className="text-xs text-[#0284c7] font-semibold mt-0.5">
                            Mudir: {kaf.head_uz}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingKafedraId(kaf.id);
                          setKafedraForm({
                            name_uz: kaf.name_uz || '',
                            name_ru: kaf.name_ru || '',
                            name_en: kaf.name_en || '',
                            head_uz: kaf.head_uz || '',
                            head_ru: kaf.head_ru || '',
                            head_en: kaf.head_en || '',
                            phone: kaf.phone || '',
                            email: kaf.email || '',
                            image:
                              kaf.image ||
                              '/static/media/newUn.53f14a762b728dfaa793.png',
                            content_uz: kaf.content_uz || '',
                            content_ru: kaf.content_ru || '',
                            content_en: kaf.content_en || '',
                          });
                          setIsKafedraModalOpen(true);
                        }}
                        className="px-3 py-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg text-xs font-semibold flex items-center gap-1"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                        <span>Tahrirlash</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          deleteKafedra(kaf.id);
                        }}
                        className="p-1.5 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* =================================================================
              CASE 3: REKTORAT (activeKey === 'rektorat')
              ================================================================= */}
          {activeKey === 'rektorat' && (
            <div className="p-6 rounded-2xl bg-sky-50/60 border border-sky-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h4 className="font-bold text-sm text-gray-900">
                  Rektorat va Rahbariyat a'zolari boshqaruvi
                </h4>
                <p className="text-xs text-gray-600 mt-1">
                  Rektor, prorektorlar va dekanlar ma'lumotlarini qo'shish, tahrirlash va o'chirish maxsus bo'limda amalga oshiriladi.
                </p>
              </div>
              <Link
                to="/admin/staff"
                className="bg-[#0284c7] hover:bg-[#0369a1] text-white px-5 py-2.5 rounded-xl text-xs font-bold flex-shrink-0 shadow-sm"
              >
                Rektorat boshqaruviga o'tish →
              </Link>
            </div>
          )}

          {/* =================================================================
              CASE 4: TA'LIM TO'G'RISIDAGI HUJJATLAR (activeKey === 'qoidalar')
              ================================================================= */}
          {activeKey === 'qoidalar' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h4 className="font-bold text-sm text-gray-800">
                    Me'yoriy-huquqiy hujjatlar ro'yxati ({legalDocs.length} ta)
                  </h4>
                  <p className="text-xs text-gray-500">
                    Qonunlar, qarorlar va nizomlarni qo'shish, tahrirlash va o'chirish
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setEditingLegalId(null);
                    setLegalForm({
                      title_uz: '',
                      title_ru: '',
                      title_en: '',
                      date_uz: '',
                      date_ru: '',
                      date_en: '',
                      link: 'https://lex.uz/',
                    });
                    setIsLegalModalOpen(true);
                  }}
                  className="bg-[#0284c7] hover:bg-[#0369a1] text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>+ Yangi hujjat qo'shish</span>
                </button>
              </div>

              <div className="space-y-3">
                {legalDocs.map((doc) => (
                  <div
                    key={doc.id}
                    className="p-4 rounded-2xl border border-gray-200 bg-gray-50/50 flex items-start justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <h5 className="font-bold text-xs text-gray-900">
                        {doc.title_uz}
                      </h5>
                      <p className="text-xs text-gray-500 mt-1">{doc.date_uz}</p>
                      <a
                        href={doc.link}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[11px] text-[#0284c7] hover:underline mt-1 inline-block truncate max-w-md"
                      >
                        {doc.link}
                      </a>
                    </div>
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingLegalId(doc.id);
                          setLegalForm({
                            title_uz: doc.title_uz,
                            title_ru: doc.title_ru || '',
                            title_en: doc.title_en || '',
                            date_uz: doc.date_uz,
                            date_ru: doc.date_ru || '',
                            date_en: doc.date_en || '',
                            link: doc.link,
                          });
                          setIsLegalModalOpen(true);
                        }}
                        className="p-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          deleteLegalDoc(doc.id);
                        }}
                        className="p-1.5 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* =================================================================
              CASE 5: VAKANSIYALAR (activeKey === 'vacancies')
              ================================================================= */}
          {activeKey === 'vacancies' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h4 className="font-bold text-sm text-gray-800">
                    Bo'sh ish o'rinlari — Vakansiyalar ({vacancies.length} ta)
                  </h4>
                  <p className="text-xs text-gray-500">
                    Yangi vakansiya e'lon qilish, mavjudlarini tahrirlash yoki olib tashlash
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setEditingVacancyId(null);
                    setVacancyForm({
                      title: '',
                      department: '',
                      type: "To'liq stavka",
                      salary: 'Kelishilgan holda',
                      deadline: '2026-05-01',
                      requirementsText: '',
                    });
                    setIsVacancyModalOpen(true);
                  }}
                  className="bg-[#0284c7] hover:bg-[#0369a1] text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>+ Vakansiya qo'shish</span>
                </button>
              </div>

              <div className="space-y-3">
                {vacancies.map((vac) => (
                  <div
                    key={vac.id}
                    className="p-4 rounded-2xl border border-gray-200 bg-gray-50/50 flex items-start justify-between gap-4"
                  >
                    <div>
                      <h5 className="font-bold text-sm text-gray-900">
                        {vac.title}
                      </h5>
                      <p className="text-xs text-[#0284c7] font-semibold mt-0.5">
                        {vac.department} • Maosh: {vac.salary} • Muddat:{' '}
                        {vac.deadline}
                      </p>
                      <ul className="list-disc list-inside text-xs text-gray-600 mt-2 space-y-0.5">
                        {(vac.requirements || []).map((r, i) => (
                          <li key={i}>{r}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingVacancyId(vac.id);
                          setVacancyForm({
                            title: vac.title,
                            department: vac.department,
                            type: vac.type,
                            salary: vac.salary,
                            deadline: vac.deadline,
                            requirementsText: (vac.requirements || []).join(
                              '\n'
                            ),
                          });
                          setIsVacancyModalOpen(true);
                        }}
                        className="p-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          deleteVacancy(vac.id);
                        }}
                        className="p-1.5 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* =================================================================
              CASE 6: ILMIY MAQOLALAR (activeKey === 'articles')
              ================================================================= */}
          {activeKey === 'articles' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h4 className="font-bold text-sm text-gray-800">
                    Ilmiy maqolalar ro'yxati ({articles.length} ta)
                  </h4>
                  <p className="text-xs text-gray-500">
                    Maqolalar bo'limiga yangi maqola qo'shish, tahrirlash va o'chirish
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setEditingArticleId(null);
                    setArticleForm({
                      title_uz: '',
                      title_ru: '',
                      title_en: '',
                      desc_uz: '',
                      desc_ru: '',
                      desc_en: '',
                      image: '/static/media/newUn.53f14a762b728dfaa793.png',
                      created_at: new Date().toLocaleDateString('ru-RU'),
                      viewers: 1,
                    });
                    setIsArticleModalOpen(true);
                  }}
                  className="bg-[#0284c7] hover:bg-[#0369a1] text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>+ Maqola qo'shish</span>
                </button>
              </div>

              <div className="space-y-3">
                {articles.map((art) => (
                  <div
                    key={art.id}
                    className="p-4 rounded-2xl border border-gray-200 bg-gray-50/50 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <img
                        src={
                          art.image ||
                          '/static/media/newUn.53f14a762b728dfaa793.png'
                        }
                        alt={art.title_uz}
                        className="w-16 h-14 rounded-xl object-cover border border-gray-200 flex-shrink-0"
                      />
                      <div className="min-w-0">
                        <h5 className="font-bold text-sm text-gray-900 truncate">
                          {art.title_uz}
                        </h5>
                        <p className="text-xs text-gray-500 mt-0.5">
                          Sana: {art.created_at} • Ko'rishlar:{' '}
                          {art.viewers || 0}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingArticleId(art.id);
                          setArticleForm({
                            title_uz: art.title_uz || '',
                            title_ru: art.title_ru || '',
                            title_en: art.title_en || '',
                            desc_uz: art.desc_uz || '',
                            desc_ru: art.desc_ru || '',
                            desc_en: art.desc_en || '',
                            image:
                              art.image ||
                              '/static/media/newUn.53f14a762b728dfaa793.png',
                            created_at: art.created_at || '',
                            viewers: art.viewers || 0,
                          });
                          setIsArticleModalOpen(true);
                        }}
                        className="p-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          deleteArticle(art.id);
                        }}
                        className="p-1.5 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* =================================================================
              CASE 7: HAMKORLAR (activeKey === 'partners')
              ================================================================= */}
          {activeKey === 'partners' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h4 className="font-bold text-sm text-gray-800">
                    Hamkor universitet va tashkilotlar ({partners.length} ta)
                  </h4>
                  <p className="text-xs text-gray-500">
                    Bosh sahifadagi hamkorlar karuseliga yangi hamkor qo'shish yoki o'chirish
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setEditingPartnerId(null);
                    setPartnerForm({
                      title: '',
                      name: '',
                      image: '/static/media/tdiutfLogo.svg',
                      url_link: 'https://',
                    });
                    setIsPartnerModalOpen(true);
                  }}
                  className="bg-[#0284c7] hover:bg-[#0369a1] text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>+ Hamkor qo'shish</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {partners.map((p) => (
                  <div
                    key={p.id}
                    className="p-3.5 rounded-2xl border border-gray-200 bg-gray-50/50 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={p.image}
                        alt={p.title || p.name}
                        className="w-12 h-12 rounded-xl object-contain bg-white p-1 border border-gray-200 flex-shrink-0"
                      />
                      <div className="min-w-0">
                        <h5 className="font-bold text-xs text-gray-900 truncate">
                          {p.title || p.name}
                        </h5>
                        <a
                          href={p.url_link}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[11px] text-[#0284c7] hover:underline truncate block"
                        >
                          {p.url_link}
                        </a>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingPartnerId(p.id);
                          setPartnerForm({
                            title: p.title || p.name || '',
                            name: p.name || p.title || '',
                            image: p.image,
                            url_link: p.url_link,
                          });
                          setIsPartnerModalOpen(true);
                        }}
                        className="p-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          deletePartner(p.id);
                        }}
                        className="p-1.5 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* =================================================================
              CASE 7.5: REJALAR - 2030 (activeKey === 'plans2030')
              ================================================================= */}
          {activeKey === 'plans2030' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-gray-100">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold text-gray-900">
                      Rejalar - 2030 bo'limi boshqaruvi ({plans2030.length} ta reja)
                    </h3>
                    <Link
                      to="/"
                      target="_blank"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0284c7] hover:underline"
                    >
                      <span>Bosh sahifada ko'rish</span>
                      <ExternalLink className="w-3 h-3" />
                    </Link>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Bosh sahifadagi qora fondagi 01, 02, 03, 04... rejalar matnlari, tartib raqamlari, galereya rasmlari va yon tarafdagi vertikal sarlavhani tahrirlash
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const nextNum = String(plans2030.length + 1).padStart(2, '0');
                    setEditingPlanId(null);
                    setPlanForm({
                      number: nextNum,
                      text_uz: '',
                      text_ru: '',
                      text_en: '',
                      images: ['/static/media/1 (1).a2737fb5bd6bf81fb38f.jpg'],
                    });
                    setNewPlanImageUrl('');
                    setIsPlanModalOpen(true);
                  }}
                  className="bg-[#0284c7] hover:bg-[#0369a1] text-white px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>+ Yangi reja qo'shish</span>
                </button>
              </div>

              {/* Rejalar - 2030 tepasidagi Fakultet binosi rasmi */}
              <div className="p-5 rounded-2xl bg-gray-900 text-white border border-gray-800 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h4 className="font-bold text-xs text-sky-400 uppercase tracking-wider">
                      Rejalar - 2030 tepasidagi Fakultet binosi rasmi (Maket)
                    </h4>
                    <p className="text-[11px] text-gray-400 mt-0.5">
                      "Rejalar - 2030" blokining yuqori qismida ko'rinadigan bino rasmini kompyuterdan yuklang yoki rasm havolasini kiriting
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      updateMediaField(
                        'planBuildingImage',
                        '/static/media/tdiutfBgDark.png?v=2'
                      )
                    }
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
                    <div className="flex flex-wrap items-center gap-3">
                      <label className="px-4 py-2.5 bg-[#0284c7] hover:bg-[#0369a1] text-white rounded-xl text-xs font-bold inline-flex items-center gap-2 cursor-pointer transition-colors">
                        <Upload className="w-4 h-4" />
                        <span>Kompyuterdan yangi bino rasmini yuklash</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) =>
                            readFileAsDataUrl(e, (dataUrl) => {
                              updateMediaField('planBuildingImage', dataUrl);
                            })
                          }
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Vertical Title ("REJALAR - 2030") in 3 languages */}
              <div className="p-4 rounded-2xl bg-sky-50/60 border border-sky-100 space-y-3">
                <h4 className="font-bold text-xs text-gray-800 uppercase tracking-wider">
                  O'ng tomondagi vertikal yozuv ("REJALAR - 2030")
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <label className="block font-semibold text-gray-600 mb-1">
                      O'zbekcha sarlavha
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
                    <label className="block font-semibold text-gray-600 mb-1">
                      Ruscha sarlavha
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
                    <label className="block font-semibold text-gray-600 mb-1">
                      Inglizcha sarlavha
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
              </div>

              {/* Plans List */}
              <div className="space-y-4">
                {plans2030.map((plan) => (
                  <div
                    key={plan.id}
                    className="p-5 rounded-2xl border border-gray-200 bg-gray-900 text-white flex flex-col md:flex-row items-start justify-between gap-5 shadow-sm"
                  >
                    <div className="flex items-start gap-4 min-w-0 flex-1">
                      <div className="w-14 h-14 rounded-2xl bg-[#0284c7] text-white font-black text-xl flex items-center justify-center flex-shrink-0 shadow-md">
                        {plan.number}
                      </div>
                      <div className="space-y-2 min-w-0 flex-1">
                        <div>
                          <span className="text-[10px] uppercase tracking-wider font-bold text-sky-400">
                            O'zbekcha matn:
                          </span>
                          <p className="text-xs text-gray-100 leading-relaxed mt-0.5">
                            {plan.text_uz}
                          </p>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 border-t border-gray-800 text-[11px] text-gray-400">
                          <p className="line-clamp-2">
                            <strong className="text-gray-300">RU:</strong> {plan.text_ru}
                          </p>
                          <p className="line-clamp-2">
                            <strong className="text-gray-300">EN:</strong> {plan.text_en}
                          </p>
                        </div>

                        {/* Image thumbnails */}
                        <div className="pt-2">
                          <span className="text-[10px] font-bold text-gray-400 block mb-1.5">
                            Biriktirilgan rasmlar ({plan.images.length} ta):
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {plan.images.map((img, i) => (
                              <img
                                key={i}
                                src={img}
                                alt=""
                                className="w-20 h-14 object-cover rounded-xl border border-gray-700 bg-gray-800"
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex md:flex-col items-center gap-2 flex-shrink-0 self-end md:self-start">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingPlanId(plan.id);
                          setPlanForm({
                            number: plan.number,
                            text_uz: plan.text_uz || '',
                            text_ru: plan.text_ru || '',
                            text_en: plan.text_en || '',
                            images: [...(plan.images || [])],
                          });
                          setNewPlanImageUrl('');
                          setIsPlanModalOpen(true);
                        }}
                        className="px-3.5 py-2 bg-[#0284c7] hover:bg-[#0369a1] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                        <span>Tahrirlash</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          deletePlan2030(plan.id);
                        }}
                        className="px-3.5 py-2 bg-red-500/20 hover:bg-red-600 text-red-300 hover:text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>O'chirish</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* =================================================================
              CASE 7.6: ALOQA, IJTIMOIY TARMOQLAR VA XARITA (activeKey === 'contacts')
              ================================================================= */}
          {activeKey === 'contacts' && (
            <form onSubmit={handleSaveContactsForm} className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-gray-100">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold text-gray-900">
                      Aloqa, Ijtimoiy Tarmoqlar va Xarita Boshqaruvi
                    </h3>
                    <Link
                      to="/"
                      target="_blank"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0284c7] hover:underline"
                    >
                      <span>Bosh sahifada ko'rish</span>
                      <ExternalLink className="w-3 h-3" />
                    </Link>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Bosh sahifa yuqori o'ng burchagidagi telefon va ijtimoiy tarmoqlar, o'rtadagi Instagram (@tdiutf) belgisi, pastki Footer qismidagi aloqa ma'lumotlari hamda Yandex xarita koordinatasini tahrirlash
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={isSavingToServer}
                  className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 shadow-md shadow-emerald-600/20 cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>
                    {isSavingToServer ? 'Saqlanmoqda...' : "O'zgarishlarni saqlash"}
                  </span>
                </button>
              </div>

              {/* 1. Telefon va Elektron pochta (Header & Footer) */}
              <div className="p-5 rounded-2xl bg-sky-50/60 border border-sky-100 space-y-4">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#0284c7]" />
                  <h4 className="font-bold text-xs text-gray-900 uppercase tracking-wider">
                    1. Asosiy Telefon Raqami va Email (Bosh sahifa yuqorisi va Footer uchun)
                  </h4>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-bold text-gray-700 mb-1">
                      Telefon raqami (Masalan: (62) 227 77 72)
                    </label>
                    <input
                      type="text"
                      value={contactsForm.contactPhone}
                      onChange={(e) => {
                        const val = e.target.value;
                        setContactsForm((prev) => ({ ...prev, contactPhone: val }));
                        updateMediaField('contactPhone', val);
                        updateTranslation('uz', 'phone', val);
                        updateTranslation('ru', 'phone', val);
                        updateTranslation('en', 'phone', val);
                      }}
                      placeholder="(62) 227 77 72"
                      className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl font-bold text-gray-900 focus:border-[#0284c7] focus:outline-none"
                    />
                    <span className="text-[11px] text-gray-500 mt-1 block">
                      Bosh sahifa tepasidagi operator belgisi yonida va eng pastki Footer qismida ko'rinadi
                    </span>
                  </div>

                  <div>
                    <label className="block font-bold text-gray-700 mb-1">
                      Elektron pochta (Email)
                    </label>
                    <input
                      type="email"
                      value={contactsForm.contactEmail}
                      onChange={(e) => {
                        const val = e.target.value;
                        setContactsForm((prev) => ({ ...prev, contactEmail: val }));
                        updateMediaField('contactEmail', val);
                        updateTranslation('uz', 'email', val);
                        updateTranslation('ru', 'email', val);
                        updateTranslation('en', 'email', val);
                      }}
                      placeholder="info@tdiutf.uz"
                      className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl font-bold text-gray-900 focus:border-[#0284c7] focus:outline-none"
                    />
                    <span className="text-[11px] text-gray-500 mt-1 block">
                      Yuqori o'ng burchakdagi xat belgisi va Footer ichidagi "Email" tugmasi manzili
                    </span>
                  </div>
                </div>
              </div>

              {/* 2. Instagram (@tdiutf) va Ijtimoiy Tarmoq Havolalari */}
              <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200 space-y-4">
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-[#0284c7]" />
                  <h4 className="font-bold text-xs text-gray-900 uppercase tracking-wider">
                    2. Instagram (@tdiutf), Telegram va YouTube Havolalari
                  </h4>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-bold text-gray-700 mb-1">
                      Instagram yozuvi / username (Talabalar hayoti ostidagi blok)
                    </label>
                    <input
                      type="text"
                      value={contactsForm.instagramHandle}
                      onChange={(e) => {
                        const val = e.target.value;
                        setContactsForm((prev) => ({ ...prev, instagramHandle: val }));
                        updateMediaField('instagramHandle', val);
                      }}
                      placeholder="@tdiutf"
                      className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl font-bold text-gray-900 focus:border-[#0284c7] focus:outline-none"
                    />
                    <span className="text-[11px] text-gray-500 mt-1 block">
                      Bosh sahifada Instagram logotipi ostida chiqadigan yozuv (masalan: @tdiutf)
                    </span>
                  </div>

                  <div>
                    <label className="block font-bold text-gray-700 mb-1">
                      Instagram sahifa havolasi (URL)
                    </label>
                    <input
                      type="text"
                      value={contactsForm.instagramUrl}
                      onChange={(e) => {
                        const val = e.target.value;
                        setContactsForm((prev) => ({ ...prev, instagramUrl: val }));
                        updateMediaField('instagramUrl', val);
                      }}
                      placeholder="https://www.instagram.com/tdiutf/"
                      className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl text-gray-900 focus:border-[#0284c7] focus:outline-none"
                    />
                    <span className="text-[11px] text-gray-500 mt-1 block">
                      Yuqori panel, o'rtadagi Instagram bloki va Footer ichidagi Instagram havolasi
                    </span>
                  </div>

                  <div>
                    <label className="block font-bold text-gray-700 mb-1">
                      Telegram kanal havolasi (URL)
                    </label>
                    <input
                      type="text"
                      value={contactsForm.telegramUrl}
                      onChange={(e) => {
                        const val = e.target.value;
                        setContactsForm((prev) => ({ ...prev, telegramUrl: val }));
                        updateMediaField('telegramUrl', val);
                      }}
                      placeholder="https://t.me/tdiutf"
                      className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl text-gray-900 focus:border-[#0284c7] focus:outline-none"
                    />
                    <span className="text-[11px] text-gray-500 mt-1 block">
                      Yuqori panel va Footer ichidagi Telegram havolasi
                    </span>
                  </div>

                  <div>
                    <label className="block font-bold text-gray-700 mb-1">
                      YouTube kanal havolasi (URL)
                    </label>
                    <input
                      type="text"
                      value={contactsForm.youtubeUrl}
                      onChange={(e) => {
                        const val = e.target.value;
                        setContactsForm((prev) => ({ ...prev, youtubeUrl: val }));
                        updateMediaField('youtubeUrl', val);
                      }}
                      placeholder="https://www.youtube.com/@tdiutf"
                      className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl text-gray-900 focus:border-[#0284c7] focus:outline-none"
                    />
                    <span className="text-[11px] text-gray-500 mt-1 block">
                      Yuqori panel va Footer ichidagi YouTube havolasi
                    </span>
                  </div>
                </div>
              </div>

              {/* 3. Yandex Xarita Koordinatasi va Manzili */}
              <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h4 className="font-bold text-xs text-gray-900 uppercase tracking-wider">
                      3. Yandex Xarita Manzili va Koordinatasi (Bosh sahifa pastki qismi)
                    </h4>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                      Yandex Maps havolasini (masalan: https://yandex.uz/maps/org/.../?ll=61.001319%2C41.553032&z=18.6) yoki widget URL manzilini kiriting
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setContactsForm((prev) => ({
                        ...prev,
                        mapEmbedUrl: DEFAULT_TORTKUL_MAP_URL,
                      }));
                      updateMediaField('mapEmbedUrl', DEFAULT_TORTKUL_MAP_URL);
                    }}
                    className="px-3 py-1.5 bg-sky-100 hover:bg-sky-200 text-[#0284c7] rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>TDIU To'rtko'l fakulteti koordinatasiga qaytarish</span>
                  </button>
                </div>

                <div className="text-xs space-y-2">
                  <input
                    type="text"
                    value={contactsForm.mapEmbedUrl}
                    onChange={(e) => {
                      const formatted = formatYandexMapEmbedUrl(e.target.value);
                      setContactsForm((prev) => ({
                        ...prev,
                        mapEmbedUrl: formatted,
                      }));
                      updateMediaField('mapEmbedUrl', formatted);
                    }}
                    placeholder="https://yandex.uz/maps/org/toshkent_davlat_iqtisodiyot_universiteti_turtkul_fakulteti/216043670099/?ll=61.001319%2C41.553032&z=18.6"
                    className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl text-gray-900 focus:border-[#0284c7] focus:outline-none"
                  />
                </div>

                <div
                  className="w-full rounded-2xl overflow-hidden border border-gray-200 bg-white"
                  style={{ height: '320px', position: 'relative' }}
                >
                  <iframe
                    src={formatYandexMapEmbedUrl(contactsForm.mapEmbedUrl)}
                    title="Map Preview"
                    style={{
                      width: '100%',
                      height: 'calc(100% + 110px)',
                      marginBottom: '-110px',
                      border: 0,
                    }}
                  />
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={isSavingToServer}
                  className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-6 py-3 rounded-xl text-xs font-bold flex items-center gap-2 shadow-lg shadow-emerald-600/20 cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>
                    {isSavingToServer
                      ? 'Serverga saqlanmoqda...'
                      : "Aloqa va xarita ma'lumotlarini saqlash"}
                  </span>
                </button>
              </div>
            </form>
          )}

          {/* =================================================================
              CASE 7.7: BOSH SAHIFA BLOKLARI: STATISTIKA, QABUL VA RESURSLAR (activeKey === 'homeBlocks')
              ================================================================= */}
          {activeKey === 'homeBlocks' && (
            <form onSubmit={handleSaveHomeBlocksForm} className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-gray-100">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold text-gray-900">
                      Bosh Sahifa Bloklari: Statistika, Qabul va Elektron Resurslar
                    </h3>
                    <Link
                      to="/"
                      target="_blank"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0284c7] hover:underline"
                    >
                      <span>Bosh sahifada ko'rish</span>
                      <ExternalLink className="w-3 h-3" />
                    </Link>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Universitet ko'rsatkichlari (O'qituvchilar, Yo'nalishlar, Talabalar soni), Onlayn hujjat topshirish bloki hamda HEMIS / Kutubxona / Ilmiy jurnal havolalari
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={isSavingToServer}
                  className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 shadow-md shadow-emerald-600/20 cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>
                    {isSavingToServer ? 'Saqlanmoqda...' : "O'zgarishlarni saqlash"}
                  </span>
                </button>
              </div>

              {/* 1. Universitet Statistikasi ("Bizda mavjud") */}
              <div className="p-5 rounded-2xl bg-sky-50/60 border border-sky-100 space-y-4">
                <h4 className="font-bold text-xs text-gray-900 uppercase tracking-wider">
                  1. Universitet Ko'rsatkichlari ("Bizda mavjud" bloki)
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <div>
                    <label className="block font-bold text-gray-700 mb-1">
                      O'qituvchilar soni
                    </label>
                    <input
                      type="text"
                      value={homeBlocksForm.statTeachersCount}
                      onChange={(e) => {
                        const val = e.target.value;
                        setHomeBlocksForm((prev) => ({
                          ...prev,
                          statTeachersCount: val,
                        }));
                        updateMediaField('statTeachersCount', val);
                      }}
                      placeholder="180"
                      className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl font-black text-base text-[#0284c7]"
                    />
                    <input
                      type="text"
                      value={translations.uz?.teachers || "O'qituvchilar"}
                      onChange={(e) =>
                        updateTranslation('uz', 'teachers', e.target.value)
                      }
                      className="w-full mt-2 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs"
                      placeholder="O'zbekcha nomlanishi"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-gray-700 mb-1">
                      Ommabop yo'nalishlar soni
                    </label>
                    <input
                      type="text"
                      value={homeBlocksForm.statFieldsCount}
                      onChange={(e) => {
                        const val = e.target.value;
                        setHomeBlocksForm((prev) => ({
                          ...prev,
                          statFieldsCount: val,
                        }));
                        updateMediaField('statFieldsCount', val);
                      }}
                      placeholder="40"
                      className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl font-black text-base text-[#0284c7]"
                    />
                    <input
                      type="text"
                      value={translations.uz?.popularFields || "Ommabop yo'nalishlar"}
                      onChange={(e) =>
                        updateTranslation('uz', 'popularFields', e.target.value)
                      }
                      className="w-full mt-2 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs"
                      placeholder="O'zbekcha nomlanishi"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-gray-700 mb-1">
                      Talabalar soni
                    </label>
                    <input
                      type="text"
                      value={homeBlocksForm.statStudentsCount}
                      onChange={(e) => {
                        const val = e.target.value;
                        setHomeBlocksForm((prev) => ({
                          ...prev,
                          statStudentsCount: val,
                        }));
                        updateMediaField('statStudentsCount', val);
                      }}
                      placeholder="7 124"
                      className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl font-black text-base text-[#0284c7]"
                    />
                    <input
                      type="text"
                      value={translations.uz?.coolStudents || 'Ajoyib talabalar'}
                      onChange={(e) =>
                        updateTranslation('uz', 'coolStudents', e.target.value)
                      }
                      className="w-full mt-2 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs"
                      placeholder="O'zbekcha nomlanishi"
                    />
                  </div>
                </div>
              </div>

              {/* 2. Onlayn Hujjat Topshirish va Elektron Resurslar Havolalari */}
              <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200 space-y-4">
                <h4 className="font-bold text-xs text-gray-900 uppercase tracking-wider">
                  2. Onlayn Qabul va Elektron Resurslar Havolalari (HEMIS, Kutubxona, Jurnal)
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-bold text-gray-700 mb-1">
                      Onlayn hujjat topshirish havolasi (Qabul URL)
                    </label>
                    <input
                      type="text"
                      value={homeBlocksForm.admissionUrl}
                      onChange={(e) => {
                        const val = e.target.value;
                        setHomeBlocksForm((prev) => ({ ...prev, admissionUrl: val }));
                        updateMediaField('admissionUrl', val);
                      }}
                      placeholder="https://qabul.tdiutf.uz"
                      className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-gray-700 mb-1">
                      HEMIS tizimi havolasi (Kirish va HEMIS tugmalari uchun URL)
                    </label>
                    <input
                      type="text"
                      value={homeBlocksForm.hemisUrl}
                      onChange={(e) => {
                        const val = e.target.value;
                        setHomeBlocksForm((prev) => ({ ...prev, hemisUrl: val }));
                        updateMediaField('hemisUrl', val);
                      }}
                      placeholder="https://hemis.tsue.uz/dashboard/login"
                      className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-gray-700 mb-1">
                      Elektron kutubxona havolasi (URL)
                    </label>
                    <input
                      type="text"
                      value={homeBlocksForm.libraryUrl}
                      onChange={(e) => {
                        const val = e.target.value;
                        setHomeBlocksForm((prev) => ({ ...prev, libraryUrl: val }));
                        updateMediaField('libraryUrl', val);
                      }}
                      placeholder="/section/library"
                      className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-gray-700 mb-1">
                      Fakultet ilmiy elektron jurnali havolasi (URL)
                    </label>
                    <input
                      type="text"
                      value={homeBlocksForm.journalUrl}
                      onChange={(e) => {
                        const val = e.target.value;
                        setHomeBlocksForm((prev) => ({ ...prev, journalUrl: val }));
                        updateMediaField('journalUrl', val);
                      }}
                      placeholder="/section/jurnal"
                      className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl"
                    />
                  </div>
                </div>
              </div>

              {/* 3. Bosh sahifadagi Ta'lim yo'nalishlari tugmalari (Kapsulalar) */}
              <div className="p-5 rounded-2xl bg-sky-50/70 border border-sky-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h4 className="font-bold text-xs text-gray-900 uppercase tracking-wider">
                    3. Bosh sahifadagi Ta'lim yo'nalishlari tugmalari (Iqtisodiyot, Buxgalteriya hisobi, Menejment...)
                  </h4>
                  <p className="text-xs text-gray-600 mt-1">
                    Bosh sahifada 6 qator bo'lib chiqadigan yo'nalish kapsulalarini qo'shish, nomini va ikonkasini tahrirlash yoki o'chirish
                  </p>
                </div>
                <Link
                  to="/admin/directions"
                  className="px-4 py-2.5 bg-[#0284c7] hover:bg-[#0369a1] text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-sm flex-shrink-0"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  <span>Yo'nalish tugmalarini tahrirlash</span>
                </Link>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={isSavingToServer}
                  className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-6 py-3 rounded-xl text-xs font-bold flex items-center gap-2 shadow-lg shadow-emerald-600/20 cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>
                    {isSavingToServer
                      ? 'Serverga saqlanmoqda...'
                      : "Bosh sahifa bloklarini saqlash"}
                  </span>
                </button>
              </div>
            </form>
          )}

          {/* =================================================================
              CASE 7.8: RESURSLAR MENYUSI (5-rasm: Onlayn kutubxona & Fakultet ilmiy elektron jurnali)
              ================================================================= */}
          {activeKey === 'resources' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-gray-100">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">
                    "Resurslar" menyusi bo'limlari boshqaruvi ({resourceItems.length} ta)
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Sayt yuqori menyusidagi "Resurslar" (Onlayn kutubxona, Fakultet ilmiy elektron jurnali va boshqa resurslar), Bosh sahifa hamda Footer ichidagi resurslar ro'yxatini boshqarish
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingResourceId(null);
                      setResourceForm({
                        title_uz: '',
                        title_ru: '',
                        title_en: '',
                        url: 'https://',
                      });
                      setIsResourceModalOpen(true);
                    }}
                    className="bg-[#0284c7] hover:bg-[#0369a1] text-white px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>+ Yangi resurs qo'shish</span>
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {resourceItems.map((item) => {
                  const internalMatch = item.url.startsWith('/section/')
                    ? item.url.replace('/section/', '').trim()
                    : null;
                  return (
                    <div
                      key={item.id}
                      className="p-4 rounded-2xl border border-gray-200 bg-gray-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-white transition-all"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h5 className="font-bold text-sm text-gray-900">
                            {item.title_uz}
                          </h5>
                          <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-sky-100 text-[#0284c7]">
                            {item.url.startsWith('http') ? 'Tashqi havola' : 'Ichki sahifa'}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500">
                          RU: {item.title_ru} • EN: {item.title_en}
                        </p>
                        <p className="text-xs font-mono text-[#0284c7] truncate">
                          Manzil: {item.url}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 flex-shrink-0">
                        {internalMatch && (
                          <button
                            type="button"
                            onClick={() => setActiveKey(internalMatch)}
                            className="px-3 py-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>Sahifa matnini tahrirlash</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            setEditingResourceId(item.id);
                            setResourceForm({
                              title_uz: item.title_uz,
                              title_ru: item.title_ru || '',
                              title_en: item.title_en || '',
                              url: item.url,
                            });
                            setIsResourceModalOpen(true);
                          }}
                          className="px-3 py-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                          <span>Tahrirlash</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            deleteResourceItem(item.id);
                          }}
                          className="p-1.5 bg-red-50 text-red-600 hover:bg-red-100 rounded-xl cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="p-4 rounded-2xl bg-sky-50/70 border border-sky-100 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-gray-700">
                  <strong>Maslahat:</strong> Agar resurs manzili sifatida{' '}
                  <code className="bg-white px-1.5 py-0.5 rounded border">/section/library</code>{' '}
                  yoki{' '}
                  <code className="bg-white px-1.5 py-0.5 rounded border">/section/jurnal</code>{' '}
                  kiritilgan bo'lsa, sayt ichida shu bo'lim sahifasi ochiladi. Tashqi saytga yo'naltirish uchun to'liq{' '}
                  <code className="bg-white px-1.5 py-0.5 rounded border">https://...</code> manzilini yozishingiz mumkin.
                </div>
                <button
                  type="button"
                  disabled={isSavingToServer}
                  onClick={() =>
                    handleExplicitBackendSave("Resurslar menyusi o'zgarishlari serverga saqlandi!")
                  }
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>Serverga saqlash</span>
                </button>
              </div>
            </div>
          )}

          {/* =================================================================
              CASE 8: ALL SECTION PAGES (about, rules, rulesEtika, regulation,
              structure, elonlar, ttj, ypk, xqq, library, jurnal, and any new custom section!)
              ================================================================= */}
          {![
            'departments',
            'department',
            'rektorat',
            'qoidalar',
            'vacancies',
            'articles',
            'partners',
            'plans2030',
            'contacts',
            'homeBlocks',
            'resources',
          ].includes(activeKey) && (
            <div className="space-y-6">
              {/* Page Titles & Optional Banner / Download file */}
              <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200/80 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-bold text-xs text-gray-700 uppercase tracking-wider">
                    Sahifa sarlavhasi va asosiy sozlamalari
                  </h4>
                  <button
                    type="button"
                    disabled={isSavingToServer}
                    onClick={() =>
                      handleExplicitBackendSave(
                        "Bo'lim sarlavhasi va sozlamalari serverga saqlandi!"
                      )
                    }
                    className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>
                      {isSavingToServer ? 'Saqlanmoqda...' : "Sozlamalarni saqlash"}
                    </span>
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <label className="block font-semibold text-gray-600 mb-1">
                      Sarlavha (O'zbekcha)
                    </label>
                    <input
                      type="text"
                      value={currentPage?.title_uz || ''}
                      onChange={(e) =>
                        updateSectionPage(activeKey, {
                          title_uz: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 bg-white border border-gray-300 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-gray-600 mb-1">
                      Sarlavha (Ruscha)
                    </label>
                    <input
                      type="text"
                      value={currentPage?.title_ru || ''}
                      onChange={(e) =>
                        updateSectionPage(activeKey, {
                          title_ru: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 bg-white border border-gray-300 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-gray-600 mb-1">
                      Sarlavha (Inglizcha)
                    </label>
                    <input
                      type="text"
                      value={currentPage?.title_en || ''}
                      onChange={(e) =>
                        updateSectionPage(activeKey, {
                          title_en: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 bg-white border border-gray-300 rounded-xl"
                    />
                  </div>
                </div>

                {/* Banner image or downloadable file */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-2">
                  <div>
                    <label className="block font-semibold text-gray-600 mb-1">
                      Asosiy banner rasm (ixtiyoriy)
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        placeholder="Rasm URL manzili..."
                        value={currentPage?.bannerImage || ''}
                        onChange={(e) =>
                          updateSectionPage(activeKey, {
                            bannerImage: e.target.value,
                          })
                        }
                        className="flex-1 px-3 py-2 bg-white border border-gray-300 rounded-xl"
                      />
                      <label className="px-3 py-2 bg-white border border-gray-300 hover:bg-gray-100 rounded-xl cursor-pointer font-semibold flex items-center gap-1">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Yuklash</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            readFileAsDataUrl(e, (url) =>
                              updateSectionPage(activeKey, {
                                bannerImage: url,
                              })
                            )
                          }
                        />
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-gray-600 mb-1">
                      Yuklab olinadigan hujjat havolasi (PDF / DOCX, ixtiyoriy)
                    </label>
                    <input
                      type="text"
                      placeholder="/static/media/... yoki https://..."
                      value={currentPage?.downloadUrl || ''}
                      onChange={(e) =>
                        updateSectionPage(activeKey, {
                          downloadUrl: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 bg-white border border-gray-300 rounded-xl"
                    />
                  </div>
                </div>
              </div>

              {/* Content Blocks CRUD */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h4 className="font-bold text-sm text-gray-800">
                      Bo'lim ichidagi matn va ma'lumot bloklari (
                      {currentPage?.blocks?.length || 0} ta)
                    </h4>
                    <p className="text-xs text-gray-500">
                      Bo'lim ichiga yangi ma'lumot qo'shish, mavjud matnlarni tahrirlash yoki o'chirish
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingBlockId(null);
                      setBlockForm({
                        title_uz: '',
                        title_ru: '',
                        title_en: '',
                        subtitle_uz: '',
                        subtitle_ru: '',
                        subtitle_en: '',
                        desc_uz: '',
                        desc_ru: '',
                        desc_en: '',
                      });
                      setIsBlockModalOpen(true);
                    }}
                    className="bg-[#0284c7] hover:bg-[#0369a1] text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    <span>+ Ma'lumot bloki qo'shish</span>
                  </button>
                </div>

                {(currentPage?.blocks || []).length === 0 ? (
                  <div className="p-6 rounded-2xl border border-dashed border-gray-300 text-center text-xs text-gray-500">
                    Hozircha matn bloklari yo'q. Yuqoridagi "+ Ma'lumot bloki qo'shish" tugmasi orqali ma'lumot kiriting.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {(currentPage?.blocks || []).map((b) => (
                      <div
                        key={b.id}
                        className="p-4 rounded-2xl border border-gray-200 bg-gray-50/60 flex items-start justify-between gap-4"
                      >
                        <div className="min-w-0 flex-1">
                          <h5 className="font-bold text-sm text-gray-900">
                            {b.title_uz || '(Sarlavhasiz blok)'}
                          </h5>
                          {b.subtitle_uz && (
                            <p className="text-xs text-[#0284c7] font-semibold mt-0.5">
                              {b.subtitle_uz}
                            </p>
                          )}
                          <div
                            className="text-xs text-gray-600 mt-2 line-clamp-3 prose prose-sm max-w-none"
                            dangerouslySetInnerHTML={{ __html: b.desc_uz }}
                          />
                        </div>
                        <div className="flex items-center gap-1.5 flex-shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingBlockId(b.id);
                              setBlockForm({
                                title_uz: b.title_uz || '',
                                title_ru: b.title_ru || '',
                                title_en: b.title_en || '',
                                subtitle_uz: b.subtitle_uz || '',
                                subtitle_ru: b.subtitle_ru || '',
                                subtitle_en: b.subtitle_en || '',
                                desc_uz: b.desc_uz || '',
                                desc_ru: b.desc_ru || '',
                                desc_en: b.desc_en || '',
                              });
                              setIsBlockModalOpen(true);
                            }}
                            className="px-3 py-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg text-xs font-semibold flex items-center gap-1"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                            <span>Tahrirlash</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              deleteSectionBlock(activeKey, b.id);
                            }}
                            className="p-1.5 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Images / Gallery CRUD (for Regulation, Structure, TTJ, YPK, or any section) */}
              <div className="space-y-3 pt-4 border-t border-gray-100">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h4 className="font-bold text-sm text-gray-800">
                      Bo'lim rasmlari va hujjat sahifalari (
                      {currentPage?.images?.length || 0} ta)
                    </h4>
                    <p className="text-xs text-gray-500">
                      Fotogalereya, nizom sahifalari yoki tashkiliy tuzilma sxemalarini qo'shish va o'chirish
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="text"
                      placeholder="Rasm URL manzili..."
                      value={newGalleryImageUrl}
                      onChange={(e) => setNewGalleryImageUrl(e.target.value)}
                      className="px-3 py-1.5 border border-gray-300 rounded-xl text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (newGalleryImageUrl.trim()) {
                          addSectionImage(activeKey, newGalleryImageUrl.trim());
                          setNewGalleryImageUrl('');
                        }
                      }}
                      className="bg-gray-900 hover:bg-black text-white px-3.5 py-1.5 rounded-xl text-xs font-bold"
                    >
                      URL qo'shish
                    </button>
                    <label className="bg-[#0284c7] hover:bg-[#0369a1] text-white px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer flex items-center gap-1.5">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Rasm yuklash</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          readFileAsDataUrl(e, (url) =>
                            addSectionImage(activeKey, url)
                          )
                        }
                      />
                    </label>
                  </div>
                </div>

                {(currentPage?.images || []).length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
                    {(currentPage?.images || []).map((imgUrl, idx) => (
                      <div
                        key={idx}
                        className="relative group rounded-2xl overflow-hidden border border-gray-200 bg-gray-50 aspect-4/3"
                      >
                        <img
                          src={imgUrl}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => removeSectionImage(activeKey, idx)}
                          className="absolute top-2 right-2 bg-red-600 text-white p-1.5 rounded-xl opacity-90 hover:opacity-100 shadow-md"
                          title="Rasmni o'chirish"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* =====================================================================
          MODAL 1: ADD / EDIT NAV SECTION (Bo'lim qo'shish / tahrirlash)
          ===================================================================== */}
      {isNavModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden">
            <div className="p-5 bg-gray-900 text-white flex items-center justify-between">
              <h3 className="font-bold text-sm">
                {editingNavId
                  ? "Bo'lim nomini va sozlamalarini tahrirlash"
                  : "Saytga yangi bo'lim qo'shish"}
              </h3>
              <button
                type="button"
                onClick={() => setIsNavModalOpen(false)}
                className="text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveNavSection} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block font-bold text-gray-700 mb-1">
                  Bo'lim nomi (O'zbekcha) *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Masalan: Ilmiy faoliyat va innovatsiyalar"
                  value={navForm.name_uz}
                  onChange={(e) =>
                    setNavForm({ ...navForm, name_uz: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-600 mb-1">
                    Bo'lim nomi (Ruscha)
                  </label>
                  <input
                    type="text"
                    placeholder="Научная деятельность"
                    value={navForm.name_ru}
                    onChange={(e) =>
                      setNavForm({ ...navForm, name_ru: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-gray-600 mb-1">
                    Bo'lim nomi (Inglizcha)
                  </label>
                  <input
                    type="text"
                    placeholder="Scientific Activity"
                    value={navForm.name_en}
                    onChange={(e) =>
                      setNavForm({ ...navForm, name_en: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2.5 pt-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={navForm.showInUniversityTabs}
                  onChange={(e) =>
                    setNavForm({
                      ...navForm,
                      showInUniversityTabs: e.target.checked,
                    })
                  }
                  className="w-4 h-4 accent-[#0284c7] rounded"
                />
                <span className="font-semibold text-gray-800">
                  Universitet yuqori menyusi va tablar panelida ko'rsatish
                </span>
              </label>

              <div className="pt-4 flex justify-end gap-2 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsNavModalOpen(false)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-semibold"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#0284c7] hover:bg-[#0369a1] text-white rounded-xl font-bold"
                >
                  {editingNavId ? 'Saqlash' : "Bo'limni yaratish"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL 2: MARKAZ VA BO'LIMLAR (Center / Otdel CRUD)
          ===================================================================== */}
      {isCenterModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-xl max-h-[90vh] flex flex-col overflow-hidden">
            <div className="p-5 bg-gray-900 text-white flex items-center justify-between">
              <h3 className="font-bold text-sm">
                {editingCenterId
                  ? "Markaz / bo'lim ma'lumotlarini tahrirlash"
                  : "Yangi markaz yoki bo'lim qo'shish"}
              </h3>
              <button
                type="button"
                onClick={() => setIsCenterModalOpen(false)}
                className="text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!centerForm.otdel_name_uz) return;
                if (editingCenterId) {
                  updateCenter(editingCenterId, centerForm);
                } else {
                  addCenter(centerForm);
                }
                setIsCenterModalOpen(false);
              }}
              className="p-6 overflow-y-auto space-y-4 text-xs"
            >
              <div className="flex items-center gap-4">
                <img
                  src={centerForm.image || '/static/media/newUn.53f14a762b728dfaa793.png'}
                  alt=""
                  className="w-16 h-20 rounded-xl object-cover object-top border border-gray-200"
                />
                <div className="flex-1 space-y-2">
                  <label className="block font-bold text-gray-700">
                    Bo'lim boshlig'i yoki markaz rasmi
                  </label>
                  <input
                    type="text"
                    value={centerForm.image || ''}
                    onChange={(e) =>
                      setCenterForm({ ...centerForm, image: e.target.value })
                    }
                    placeholder="Rasm URL..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                  />
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg cursor-pointer font-semibold">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Kompyuterdan rasm yuklash</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        readFileAsDataUrl(e, (url) =>
                          setCenterForm({ ...centerForm, image: url })
                        )
                      }
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">
                  Bo'lim / Markaz nomi (O'zbekcha) *
                </label>
                <input
                  type="text"
                  required
                  value={centerForm.otdel_name_uz}
                  onChange={(e) =>
                    setCenterForm({
                      ...centerForm,
                      otdel_name_uz: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-600 mb-1">
                    Bo'lim nomi (Ruscha)
                  </label>
                  <input
                    type="text"
                    value={centerForm.otdel_name_ru || ''}
                    onChange={(e) =>
                      setCenterForm({
                        ...centerForm,
                        otdel_name_ru: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-gray-600 mb-1">
                    Bo'lim nomi (Inglizcha)
                  </label>
                  <input
                    type="text"
                    value={centerForm.otdel_name_en || ''}
                    onChange={(e) =>
                      setCenterForm({
                        ...centerForm,
                        otdel_name_en: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">
                  Bo'lim boshlig'i F.I.SH
                </label>
                <input
                  type="text"
                  value={centerForm.name_uz}
                  onChange={(e) =>
                    setCenterForm({
                      ...centerForm,
                      name_uz: e.target.value,
                      name_ru: e.target.value,
                      name_en: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">
                    Telefon raqami
                  </label>
                  <input
                    type="text"
                    value={centerForm.cantact || ''}
                    onChange={(e) =>
                      setCenterForm({ ...centerForm, cantact: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-gray-700 mb-1">
                    Email manzili
                  </label>
                  <input
                    type="text"
                    value={centerForm.email || ''}
                    onChange={(e) =>
                      setCenterForm({ ...centerForm, email: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">
                  Bo'lim faoliyati haqida qo'shimcha ma'lumot (O'zbekcha)
                </label>
                <textarea
                  rows={3}
                  value={centerForm.content_uz || ''}
                  onChange={(e) =>
                    setCenterForm({ ...centerForm, content_uz: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                />
              </div>

              <div className="pt-4 flex justify-end gap-2 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsCenterModalOpen(false)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-semibold"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#0284c7] hover:bg-[#0369a1] text-white rounded-xl font-bold"
                >
                  Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL 3: KAFEDRALAR (Kafedra CRUD)
          ===================================================================== */}
      {isKafedraModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-xl max-h-[90vh] flex flex-col overflow-hidden">
            <div className="p-5 bg-gray-900 text-white flex items-center justify-between">
              <h3 className="font-bold text-sm">
                {editingKafedraId
                  ? "Kafedra ma'lumotlarini tahrirlash"
                  : "Yangi kafedra qo'shish"}
              </h3>
              <button
                type="button"
                onClick={() => setIsKafedraModalOpen(false)}
                className="text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!kafedraForm.name_uz) return;
                if (editingKafedraId) {
                  updateKafedra(editingKafedraId, kafedraForm);
                } else {
                  addKafedra(kafedraForm);
                }
                setIsKafedraModalOpen(false);
              }}
              className="p-6 overflow-y-auto space-y-4 text-xs"
            >
              <div className="flex items-center gap-4">
                <img
                  src={
                    kafedraForm.image ||
                    '/static/media/newUn.53f14a762b728dfaa793.png'
                  }
                  alt=""
                  className="w-16 h-16 rounded-xl object-cover border border-gray-200"
                />
                <div className="flex-1 space-y-2">
                  <label className="block font-bold text-gray-700">
                    Kafedra rasmi
                  </label>
                  <input
                    type="text"
                    value={kafedraForm.image || ''}
                    onChange={(e) =>
                      setKafedraForm({ ...kafedraForm, image: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                  />
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg cursor-pointer font-semibold">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Rasm yuklash</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        readFileAsDataUrl(e, (url) =>
                          setKafedraForm({ ...kafedraForm, image: url })
                        )
                      }
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">
                  Kafedra nomi (O'zbekcha) *
                </label>
                <input
                  type="text"
                  required
                  value={kafedraForm.name_uz}
                  onChange={(e) =>
                    setKafedraForm({ ...kafedraForm, name_uz: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-600 mb-1">
                    Kafedra nomi (Ruscha)
                  </label>
                  <input
                    type="text"
                    value={kafedraForm.name_ru || ''}
                    onChange={(e) =>
                      setKafedraForm({
                        ...kafedraForm,
                        name_ru: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-gray-600 mb-1">
                    Kafedra nomi (Inglizcha)
                  </label>
                  <input
                    type="text"
                    value={kafedraForm.name_en || ''}
                    onChange={(e) =>
                      setKafedraForm({
                        ...kafedraForm,
                        name_en: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">
                    Kafedra mudiri F.I.SH
                  </label>
                  <input
                    type="text"
                    value={kafedraForm.head_uz || ''}
                    onChange={(e) =>
                      setKafedraForm({
                        ...kafedraForm,
                        head_uz: e.target.value,
                        head_ru: e.target.value,
                        head_en: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-gray-700 mb-1">
                    Telefon
                  </label>
                  <input
                    type="text"
                    value={kafedraForm.phone || ''}
                    onChange={(e) =>
                      setKafedraForm({ ...kafedraForm, phone: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-gray-700 mb-1">
                    Email
                  </label>
                  <input
                    type="text"
                    value={kafedraForm.email || ''}
                    onChange={(e) =>
                      setKafedraForm({ ...kafedraForm, email: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">
                  Kafedra haqida ma'lumot (O'zbekcha)
                </label>
                <textarea
                  rows={4}
                  value={kafedraForm.content_uz || ''}
                  onChange={(e) =>
                    setKafedraForm({
                      ...kafedraForm,
                      content_uz: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                />
              </div>

              <div className="pt-4 flex justify-end gap-2 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsKafedraModalOpen(false)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-semibold"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#0284c7] hover:bg-[#0369a1] text-white rounded-xl font-bold"
                >
                  Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL 4: TA'LIM TO'G'RISIDAGI HUJJATLAR (Legal Docs CRUD)
          ===================================================================== */}
      {isLegalModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden">
            <div className="p-5 bg-gray-900 text-white flex items-center justify-between">
              <h3 className="font-bold text-sm">
                {editingLegalId
                  ? "Hujjatni tahrirlash"
                  : "Yangi me'yoriy hujjat qo'shish"}
              </h3>
              <button
                type="button"
                onClick={() => setIsLegalModalOpen(false)}
                className="text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!legalForm.title_uz) return;
                if (editingLegalId) {
                  updateLegalDoc(editingLegalId, legalForm);
                } else {
                  addLegalDoc(legalForm);
                }
                setIsLegalModalOpen(false);
              }}
              className="p-6 space-y-4 text-xs"
            >
              <div>
                <label className="block font-bold text-gray-700 mb-1">
                  Hujjat nomi (O'zbekcha) *
                </label>
                <textarea
                  rows={2}
                  required
                  value={legalForm.title_uz}
                  onChange={(e) =>
                    setLegalForm({ ...legalForm, title_uz: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                />
              </div>
              <div>
                <label className="block font-bold text-gray-600 mb-1">
                  Hujjat nomi (Ruscha)
                </label>
                <input
                  type="text"
                  value={legalForm.title_ru || ''}
                  onChange={(e) =>
                    setLegalForm({ ...legalForm, title_ru: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                />
              </div>
              <div>
                <label className="block font-bold text-gray-700 mb-1">
                  Qabul qilingan sana va raqami (O'zbekcha) *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Masalan: O'zbekiston Respublikasi Vazirlar Mahkamasining qarori..."
                  value={legalForm.date_uz}
                  onChange={(e) =>
                    setLegalForm({ ...legalForm, date_uz: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                />
              </div>
              <div>
                <label className="block font-bold text-gray-700 mb-1">
                  Hujjat havolasi (Lex.uz yoki PDF URL) *
                </label>
                <input
                  type="text"
                  required
                  value={legalForm.link}
                  onChange={(e) =>
                    setLegalForm({ ...legalForm, link: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                />
              </div>
              <div className="pt-4 flex justify-end gap-2 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsLegalModalOpen(false)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-semibold"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#0284c7] hover:bg-[#0369a1] text-white rounded-xl font-bold"
                >
                  Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL 5: VAKANSIYALAR (Vacancy CRUD)
          ===================================================================== */}
      {isVacancyModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden">
            <div className="p-5 bg-gray-900 text-white flex items-center justify-between">
              <h3 className="font-bold text-sm">
                {editingVacancyId
                  ? "Vakansiyani tahrirlash"
                  : "Yangi vakansiya qo'shish"}
              </h3>
              <button
                type="button"
                onClick={() => setIsVacancyModalOpen(false)}
                className="text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!vacancyForm.title) return;
                const payload: Omit<VacancyItem, 'id'> = {
                  title: vacancyForm.title,
                  department: vacancyForm.department,
                  type: vacancyForm.type,
                  salary: vacancyForm.salary,
                  deadline: vacancyForm.deadline,
                  requirements: vacancyForm.requirementsText
                    .split('\n')
                    .map((s) => s.trim())
                    .filter(Boolean),
                };
                if (editingVacancyId) {
                  updateVacancy(editingVacancyId, payload);
                } else {
                  addVacancy(payload);
                }
                setIsVacancyModalOpen(false);
              }}
              className="p-6 space-y-4 text-xs"
            >
              <div>
                <label className="block font-bold text-gray-700 mb-1">
                  Lavozim nomi *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Masalan: Iqtisodiyot kafedrasi katta o'qituvchisi"
                  value={vacancyForm.title}
                  onChange={(e) =>
                    setVacancyForm({ ...vacancyForm, title: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">
                    Kafedra yoki bo'lim *
                  </label>
                  <input
                    type="text"
                    required
                    value={vacancyForm.department}
                    onChange={(e) =>
                      setVacancyForm({
                        ...vacancyForm,
                        department: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-gray-700 mb-1">
                    Maosh
                  </label>
                  <input
                    type="text"
                    value={vacancyForm.salary}
                    onChange={(e) =>
                      setVacancyForm({ ...vacancyForm, salary: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">
                    Ish turi
                  </label>
                  <input
                    type="text"
                    value={vacancyForm.type}
                    onChange={(e) =>
                      setVacancyForm({ ...vacancyForm, type: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-gray-700 mb-1">
                    Hujjat topshirish muddati
                  </label>
                  <input
                    type="text"
                    value={vacancyForm.deadline}
                    onChange={(e) =>
                      setVacancyForm({
                        ...vacancyForm,
                        deadline: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold text-gray-700 mb-1">
                  Nomzodga qo'yiladigan talablar (har bir qatorda bittadan)
                </label>
                <textarea
                  rows={4}
                  placeholder="Tegishli mutaxassislik bo'yicha oliy ma'lumot&#10;Kamida 3 yillik pedagogik staj"
                  value={vacancyForm.requirementsText}
                  onChange={(e) =>
                    setVacancyForm({
                      ...vacancyForm,
                      requirementsText: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                />
              </div>
              <div className="pt-4 flex justify-end gap-2 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsVacancyModalOpen(false)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-semibold"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#0284c7] hover:bg-[#0369a1] text-white rounded-xl font-bold"
                >
                  Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL 6: ILMIY MAQOLALAR (Article CRUD)
          ===================================================================== */}
      {isArticleModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-xl max-h-[90vh] flex flex-col overflow-hidden">
            <div className="p-5 bg-gray-900 text-white flex items-center justify-between">
              <h3 className="font-bold text-sm">
                {editingArticleId
                  ? "Maqolani tahrirlash"
                  : "Yangi maqola qo'shish"}
              </h3>
              <button
                type="button"
                onClick={() => setIsArticleModalOpen(false)}
                className="text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!articleForm.title_uz) return;
                if (editingArticleId) {
                  updateArticle(editingArticleId, articleForm);
                } else {
                  addArticle(articleForm);
                }
                setIsArticleModalOpen(false);
              }}
              className="p-6 overflow-y-auto space-y-4 text-xs"
            >
              <div>
                <label className="block font-bold text-gray-700 mb-1">
                  Maqola sarlavhasi (O'zbekcha) *
                </label>
                <input
                  type="text"
                  required
                  value={articleForm.title_uz}
                  onChange={(e) =>
                    setArticleForm({ ...articleForm, title_uz: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-600 mb-1">
                    Sarlavha (Ruscha)
                  </label>
                  <input
                    type="text"
                    value={articleForm.title_ru || ''}
                    onChange={(e) =>
                      setArticleForm({
                        ...articleForm,
                        title_ru: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-gray-600 mb-1">
                    Sarlavha (Inglizcha)
                  </label>
                  <input
                    type="text"
                    value={articleForm.title_en || ''}
                    onChange={(e) =>
                      setArticleForm({
                        ...articleForm,
                        title_en: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold text-gray-700 mb-1">
                  Maqola matni (O'zbekcha) *
                </label>
                <textarea
                  rows={6}
                  required
                  value={articleForm.desc_uz}
                  onChange={(e) =>
                    setArticleForm({ ...articleForm, desc_uz: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                />
              </div>
              <div className="pt-4 flex justify-end gap-2 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsArticleModalOpen(false)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-semibold"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#0284c7] hover:bg-[#0369a1] text-white rounded-xl font-bold"
                >
                  Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL 7: HAMKORLAR (Partner CRUD)
          ===================================================================== */}
      {isPartnerModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">
            <div className="p-5 bg-gray-900 text-white flex items-center justify-between">
              <h3 className="font-bold text-sm">
                {editingPartnerId
                  ? "Hamkor ma'lumotlarini tahrirlash"
                  : "Yangi hamkor qo'shish"}
              </h3>
              <button
                type="button"
                onClick={() => setIsPartnerModalOpen(false)}
                className="text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!partnerForm.title) return;
                if (editingPartnerId) {
                  updatePartner(editingPartnerId, {
                    ...partnerForm,
                    name: partnerForm.title,
                  });
                } else {
                  addPartner({
                    ...partnerForm,
                    name: partnerForm.title,
                  });
                }
                setIsPartnerModalOpen(false);
              }}
              className="p-6 space-y-4 text-xs"
            >
              <div>
                <label className="block font-bold text-gray-700 mb-1">
                  Hamkor universitet / tashkilot nomi *
                </label>
                <input
                  type="text"
                  required
                  value={partnerForm.title}
                  onChange={(e) =>
                    setPartnerForm({ ...partnerForm, title: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                />
              </div>
              <div>
                <label className="block font-bold text-gray-700 mb-1">
                  Veb-sayt manzili (URL) *
                </label>
                <input
                  type="text"
                  required
                  value={partnerForm.url_link}
                  onChange={(e) =>
                    setPartnerForm({ ...partnerForm, url_link: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                />
              </div>
              <div>
                <label className="block font-bold text-gray-700 mb-1">
                  Logotip rasmi
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    value={partnerForm.image}
                    onChange={(e) =>
                      setPartnerForm({ ...partnerForm, image: e.target.value })
                    }
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-xl"
                  />
                  <label className="px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl cursor-pointer font-semibold">
                    Yuklash
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        readFileAsDataUrl(e, (url) =>
                          setPartnerForm({ ...partnerForm, image: url })
                        )
                      }
                    />
                  </label>
                </div>
              </div>
              <div className="pt-4 flex justify-end gap-2 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsPartnerModalOpen(false)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-semibold"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#0284c7] hover:bg-[#0369a1] text-white rounded-xl font-bold"
                >
                  Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL 8: RICH CONTENT BLOCK (Universitet haqida, Qoidalar, E'lonlar, TTJ, YPK, XQQ, Custom)
          ===================================================================== */}
      {isBlockModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
            <div className="p-5 bg-gray-900 text-white flex items-center justify-between">
              <h3 className="font-bold text-sm">
                {editingBlockId
                  ? "Ma'lumot blokini tahrirlash"
                  : "Bo'limga yangi ma'lumot bloki qo'shish"}
              </h3>
              <button
                type="button"
                onClick={() => setIsBlockModalOpen(false)}
                className="text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (editingBlockId) {
                  updateSectionBlock(activeKey, editingBlockId, blockForm);
                } else {
                  addSectionBlock(activeKey, blockForm);
                }
                setIsBlockModalOpen(false);
              }}
              className="p-6 overflow-y-auto space-y-4 text-xs"
            >
              <div>
                <label className="block font-bold text-gray-700 mb-1">
                  Blok sarlavhasi (O'zbekcha)
                </label>
                <input
                  type="text"
                  value={blockForm.title_uz}
                  onChange={(e) =>
                    setBlockForm({ ...blockForm, title_uz: e.target.value })
                  }
                  placeholder="Masalan: Universitet tarixi"
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-600 mb-1">
                    Sarlavha (Ruscha)
                  </label>
                  <input
                    type="text"
                    value={blockForm.title_ru || ''}
                    onChange={(e) =>
                      setBlockForm({ ...blockForm, title_ru: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-gray-600 mb-1">
                    Sarlavha (Inglizcha)
                  </label>
                  <input
                    type="text"
                    value={blockForm.title_en || ''}
                    onChange={(e) =>
                      setBlockForm({ ...blockForm, title_en: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">
                  Qo'shimcha sana yoki qisqa izoh (ixtiyoriy)
                </label>
                <input
                  type="text"
                  value={blockForm.subtitle_uz || ''}
                  onChange={(e) =>
                    setBlockForm({
                      ...blockForm,
                      subtitle_uz: e.target.value,
                      subtitle_ru: e.target.value,
                      subtitle_en: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">
                  Asosiy matn (O'zbekcha — HTML yoki oddiy matn) *
                </label>
                <textarea
                  rows={6}
                  required
                  value={blockForm.desc_uz}
                  onChange={(e) =>
                    setBlockForm({ ...blockForm, desc_uz: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl font-mono text-xs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-600 mb-1">
                    Asosiy matn (Ruscha)
                  </label>
                  <textarea
                    rows={4}
                    value={blockForm.desc_ru || ''}
                    onChange={(e) =>
                      setBlockForm({ ...blockForm, desc_ru: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-gray-600 mb-1">
                    Asosiy matn (Inglizcha)
                  </label>
                  <textarea
                    rows={4}
                    value={blockForm.desc_en || ''}
                    onChange={(e) =>
                      setBlockForm({ ...blockForm, desc_en: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-2 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsBlockModalOpen(false)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-semibold"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#0284c7] hover:bg-[#0369a1] text-white rounded-xl font-bold"
                >
                  Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL 9: REJALAR - 2030 ITEM (01, 02, 03, 04 Plans CRUD)
          ===================================================================== */}
      {isPlanModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
            <div className="p-5 bg-gray-900 text-white flex items-center justify-between">
              <h3 className="font-bold text-sm">
                {editingPlanId
                  ? `Reja #${planForm.number} ma'lumotlarini va rasmlarini tahrirlash`
                  : "Rejalar - 2030 bo'limiga yangi reja qo'shish"}
              </h3>
              <button
                type="button"
                onClick={() => setIsPlanModalOpen(false)}
                className="text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!planForm.text_uz.trim()) return;
                const payload: Omit<Plan2030Item, 'id'> = {
                  number: planForm.number.trim() || '01',
                  text_uz: planForm.text_uz,
                  text_ru: planForm.text_ru || planForm.text_uz,
                  text_en: planForm.text_en || planForm.text_uz,
                  images:
                    planForm.images.length > 0
                      ? planForm.images
                      : ['/static/media/1 (1).a2737fb5bd6bf81fb38f.jpg'],
                };
                if (editingPlanId) {
                  updatePlan2030(editingPlanId, payload);
                } else {
                  addPlan2030(payload);
                }
                setIsPlanModalOpen(false);
              }}
              className="p-6 overflow-y-auto space-y-4 text-xs"
            >
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">
                    Tartib raqami *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="01"
                    value={planForm.number}
                    onChange={(e) =>
                      setPlanForm({ ...planForm, number: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl font-black text-base text-[#0284c7]"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="block font-bold text-gray-700 mb-1">
                    Reja matni (O'zbekcha) *
                  </label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Yangi o'quv binolari va yotoqxonalarni barpo etish..."
                    value={planForm.text_uz}
                    onChange={(e) =>
                      setPlanForm({ ...planForm, text_uz: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-600 mb-1">
                    Reja matni (Ruscha)
                  </label>
                  <textarea
                    rows={3}
                    value={planForm.text_ru}
                    onChange={(e) =>
                      setPlanForm({ ...planForm, text_ru: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-gray-600 mb-1">
                    Reja matni (Inglizcha)
                  </label>
                  <textarea
                    rows={3}
                    value={planForm.text_en}
                    onChange={(e) =>
                      setPlanForm({ ...planForm, text_en: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                  />
                </div>
              </div>

              {/* Plan Images Gallery Manager */}
              <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <label className="block font-bold text-gray-800">
                      Reja rasmlari ({planForm.images.length} ta rasm)
                    </label>
                    <span className="text-[11px] text-gray-500">
                      Har bir reja yonida vertikal aylanadigan rasmlar ro'yxati
                    </span>
                  </div>

                  <label className="bg-[#0284c7] hover:bg-[#0369a1] text-white px-3.5 py-2 rounded-xl font-bold cursor-pointer flex items-center gap-1.5 shadow-xs">
                    <Upload className="w-3.5 h-3.5" />
                    <span>+ Kompyuterdan rasm yuklash</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        readFileAsDataUrl(e, (url) =>
                          setPlanForm((prev) => ({
                            ...prev,
                            images: [...prev.images, url],
                          }))
                        )
                      }
                    />
                  </label>
                </div>

                {/* Add by URL */}
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="Yoki rasm URL manzilini kiriting..."
                    value={newPlanImageUrl}
                    onChange={(e) => setNewPlanImageUrl(e.target.value)}
                    className="flex-1 px-3 py-2 bg-white border border-gray-300 rounded-xl"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (newPlanImageUrl.trim()) {
                        setPlanForm((prev) => ({
                          ...prev,
                          images: [...prev.images, newPlanImageUrl.trim()],
                        }));
                        setNewPlanImageUrl('');
                      }
                    }}
                    className="px-3.5 py-2 bg-gray-900 hover:bg-black text-white rounded-xl font-bold"
                  >
                    URL qo'shish
                  </button>
                </div>

                {/* Current Images Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
                  {planForm.images.map((imgUrl, idx) => (
                    <div
                      key={idx}
                      className="relative group rounded-xl overflow-hidden border border-gray-300 bg-white aspect-video"
                    >
                      <img
                        src={imgUrl}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        <label
                          className="p-1.5 bg-white text-gray-900 rounded-lg cursor-pointer hover:bg-sky-50 shadow"
                          title="Shu rasmni almashtirish"
                        >
                          <Upload className="w-3.5 h-3.5" />
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) =>
                              readFileAsDataUrl(e, (url) =>
                                setPlanForm((prev) => ({
                                  ...prev,
                                  images: prev.images.map((old, i) =>
                                    i === idx ? url : old
                                  ),
                                }))
                              )
                            }
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() =>
                            setPlanForm((prev) => ({
                              ...prev,
                              images: prev.images.filter((_, i) => i !== idx),
                            }))
                          }
                          className="p-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700 shadow"
                          title="Rasmni o'chirish"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="absolute bottom-1.5 left-1.5 bg-black/70 text-white text-[10px] px-1.5 py-0.5 rounded font-bold">
                        #{idx + 1}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-2 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsPlanModalOpen(false)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-semibold"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#0284c7] hover:bg-[#0369a1] text-white rounded-xl font-bold"
                >
                  Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL 10: RESURSLAR ITEM (5-rasm: Onlayn kutubxona va Fakultet ilmiy elektron jurnali)
          ===================================================================== */}
      {isResourceModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden">
            <div className="p-5 bg-gray-900 text-white flex items-center justify-between">
              <h3 className="font-bold text-sm">
                {editingResourceId
                  ? "Resurs ma'lumotlarini tahrirlash"
                  : '"Resurslar" menyusiga yangi bo\'lim qo\'shish'}
              </h3>
              <button
                type="button"
                onClick={() => setIsResourceModalOpen(false)}
                className="text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!resourceForm.title_uz.trim()) return;
                const payload: Omit<ResourceItem, 'id'> = {
                  title_uz: resourceForm.title_uz.trim(),
                  title_ru: (resourceForm.title_ru || resourceForm.title_uz).trim(),
                  title_en: (resourceForm.title_en || resourceForm.title_uz).trim(),
                  url: resourceForm.url.trim() || '/section/library',
                };
                if (editingResourceId) {
                  updateResourceItem(editingResourceId, payload);
                } else {
                  addResourceItem(payload);
                }
                setIsResourceModalOpen(false);
              }}
              className="p-6 space-y-4 text-xs"
            >
              <div>
                <label className="block font-bold text-gray-700 mb-1">
                  Resurs nomi (O'zbekcha) *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Masalan: Onlayn kutubxona"
                  value={resourceForm.title_uz}
                  onChange={(e) =>
                    setResourceForm({ ...resourceForm, title_uz: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-600 mb-1">
                    Resurs nomi (Ruscha)
                  </label>
                  <input
                    type="text"
                    placeholder="Онлайн библиотека"
                    value={resourceForm.title_ru}
                    onChange={(e) =>
                      setResourceForm({ ...resourceForm, title_ru: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-gray-600 mb-1">
                    Resurs nomi (Inglizcha)
                  </label>
                  <input
                    type="text"
                    placeholder="Online library"
                    value={resourceForm.title_en}
                    onChange={(e) =>
                      setResourceForm({ ...resourceForm, title_en: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold text-gray-700 mb-1">
                  Havola / Manzil (Ichki sahifa yoki Tashqi URL) *
                </label>
                <input
                  type="text"
                  required
                  placeholder="/section/library yoki https://..."
                  value={resourceForm.url}
                  onChange={(e) =>
                    setResourceForm({ ...resourceForm, url: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl font-mono"
                />
                <span className="text-[11px] text-gray-500 mt-1 block">
                  Ichki sahifa uchun: <code>/section/library</code> yoki <code>/section/jurnal</code>. Tashqi sayt uchun: <code>https://...</code>
                </span>
              </div>
              <div className="pt-3 flex justify-end gap-2 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsResourceModalOpen(false)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-semibold"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#0284c7] hover:bg-[#0369a1] text-white rounded-xl font-bold"
                >
                  Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminSections;
