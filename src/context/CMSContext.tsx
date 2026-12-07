import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { initialNews, initialPartners, studyPills as defaultStudyPills } from '../data/homeData';
import {
  rektorot as initialRektorat,
  yonalishlar as initialKunduzgi,
  yonalishlar_sirtqi as initialSirtqi,
  yonalishlar_magister as initialMagister,
  otdellar as initialOtdellar,
  kafedrashu as initialKafedralar,
  maqolalar as initialMaqolalar,
  obuniversitet as initialAbout,
  universitetichkitartibqonunlari as initialRules,
  axloq_qoidasi as initialEthics,
} from '../data/initialData';
import { translations as defaultTranslations } from './LanguageContext';
import {
  Language,
  NewsItem,
  StudyDirection,
  StaffMember,
  PartnerItem,
  VacancyItem,
  OtdelItem,
  KafedraItem,
  ArticleItem,
  LegalDocItem,
  SiteNavSection,
  SectionPageContent,
  RichBlockItem,
  Plan2030Item,
  ResourceItem,
  StudyPillItem,
} from '../types';

export const initialStudyPillItems: StudyPillItem[] = defaultStudyPills.flatMap(
  (group, groupIdx) =>
    group.map((item, itemIdx) => ({
      id: groupIdx * 100 + itemIdx + 1,
      row: groupIdx + 1,
      code: item.code || null,
      uz: item.uz,
      ru: item.ru,
      en: item.en,
      icon: item.icon || '/static/media/menuBook.429b233c683352037094a9d1f29c7a75.svg',
    }))
);

function normalizeStudyPillItems(list: any): StudyPillItem[] {
  if (!Array.isArray(list)) {
    return initialStudyPillItems;
  }
  return list.map((item: any, idx: number) => ({
    id: typeof item.id === 'number' && !Number.isNaN(item.id) ? item.id : idx + 1,
    row:
      typeof item.row === 'number' && item.row >= 1 && item.row <= 10
        ? item.row
        : (idx % 6) + 1,
    code: item.code || null,
    uz: String(item.uz || '').trim() || "Yo'nalish",
    ru: String(item.ru || item.uz || '').trim() || 'Направление',
    en: String(item.en || item.uz || '').trim() || 'Direction',
    icon:
      String(item.icon || '').trim() ||
      '/static/media/menuBook.429b233c683352037094a9d1f29c7a75.svg',
  }));
}

export const initialResourceItems: ResourceItem[] = [
  {
    id: 1,
    title_uz: 'Onlayn kutubxona',
    title_ru: 'Онлайн библиотека',
    title_en: 'Online library',
    url: '/section/library',
  },
  {
    id: 2,
    title_uz: 'Fakultet ilmiy elektron jurnali',
    title_ru: 'Научный электронный журнал факультета',
    title_en: 'Faculty scientific e-journal',
    url: '/section/jurnal',
  },
];

function normalizeResourceItems(list: any): ResourceItem[] {
  if (!Array.isArray(list)) {
    return initialResourceItems;
  }
  return list.map((item: any, idx: number) => {
    const titleUz = String(item.title_uz || '').replace(/Universitet/g, 'Fakultet');
    const titleRu = String(item.title_ru || titleUz).replace(/Университета/g, 'Факультета');
    const titleEn = String(item.title_en || titleUz).replace(/University/g, 'Faculty');
    let url = String(item.url || '/section/library').trim();
    if (url.includes('edu.utu-ranch.uz') || url.includes('edu.tdiutf.uz')) {
      url = '/section/library';
    } else if (url.includes('ranchjournal.uz') || url.includes('journal.tdiutf.uz')) {
      url = '/section/jurnal';
    }
    return {
      id: typeof item.id === 'number' && !Number.isNaN(item.id) ? item.id : idx + 1,
      title_uz: titleUz || 'Resurs',
      title_ru: titleRu || titleUz || 'Ресурс',
      title_en: titleEn || titleUz || 'Resource',
      url,
    };
  });
}

function normalizeDirections(list: any[]): StudyDirection[] {
  if (!Array.isArray(list)) return [];
  const usedIds = new Set<number>();
  return list.map((d: any, idx: number) => {
    let numId = typeof d.id === 'number' && !Number.isNaN(d.id) ? d.id : idx + 1;
    while (usedIds.has(numId)) {
      numId += 1;
    }
    usedIds.add(numId);
    const type: 'kunduzgi' | 'sirtqi' | 'magistratura' =
      d.type === 'sirtqi' || d.type === 'magistratura' ? d.type : 'kunduzgi';
    const defaultDuration = type === 'sirtqi' ? '5 yil' : type === 'magistratura' ? '2 yil' : '4 yil';
    return {
      ...d,
      id: numId,
      type,
      duration: d.duration || defaultDuration,
      price: d.price || d.kontrakt_uz || '',
    };
  });
}

const combinedInitialDirections: StudyDirection[] = normalizeDirections([
  ...initialKunduzgi.map((d: any) => ({ ...d, type: 'kunduzgi' as const })),
  ...initialSirtqi.map((d: any) => ({ ...d, type: 'sirtqi' as const })),
  ...initialMagister.map((d: any) => ({ ...d, type: 'magistratura' as const })),
]);

const initialVacanciesList: VacancyItem[] = [
  {
    id: 1,
    title: "Ingliz tili fani o‘qituvchisi (Professor / Dotsent)",
    department: "Jahon tillari kafedrasi",
    salary: "Kelishilgan holda (Yuqori daraja)",
    type: "To'liq stavka",
    deadline: "2026-02-15",
    requirements: [
      "Filologiya yoki chet tillari bo'yicha oliy ma'lumot",
      "Kamida IELTS 7.5 yoki CEFR C1 darajasidagi sertifikat",
    ],
  },
  {
    id: 2,
    title: "Sun'iy intellekt va dasturlash o‘qituvchisi",
    department: "Kompyuter injiniringi kafedrasi",
    salary: "8 000 000 - 15 000 000 so'm",
    type: "To'liq stavka",
    deadline: "2026-03-01",
    requirements: [
      "IT yoki amaliy matematika bo'yicha magistr/PhD",
      "Python, C++ yoki zamonaviy texnologiyalarda amaliy tajriba",
    ],
  },
];

const initialKafedrasList: KafedraItem[] = (initialKafedralar as any[]).map((k) => ({
  id: k.id,
  name_uz: k.name_uz || '',
  name_ru: k.name_ru || k.name_uz || '',
  name_en: k.name_en || k.name_uz || '',
  head_uz: k.head_uz || '',
  head_ru: k.head_ru || '',
  head_en: k.head_en || '',
  phone: k.phone || '(62) 227 77 72',
  email: (k.email || 'info@tdiutf.uz').replace(/utu-ranch\.uz/gi, 'tdiutf.uz'),
  image: k.image || '/static/media/newUn.53f14a762b728dfaa793.png',
  content_uz:
    k.content_uz ||
    `${k.name_uz} — Toshkent davlat iqtisodiyot universiteti To'rtko'l fakultetining yetakchi ilmiy-pedagogik bo'linmalaridan biri bo'lib, zamonaviy ta'lim standartlari asosida yuqori malakali mutaxassislar tayyorlaydi.`,
  content_ru:
    k.content_ru ||
    `${k.name_ru || k.name_uz} — одно из ведущих научно-педагогических подразделений факультета, готовящее высококвалифицированных специалистов на основе современных образовательных стандартов.`,
  content_en:
    k.content_en ||
    `${k.name_en || k.name_uz} is one of the leading academic departments of the faculty, training highly qualified specialists based on modern educational standards.`,
}));

const initialCentersList: OtdelItem[] = (initialOtdellar as any[]).map((o) => ({
  id: o.id,
  otdel_name_uz: o.otdel_name_uz || o.lavozim_uz || '',
  otdel_name_ru: o.otdel_name_ru || o.lavozim_ru || o.otdel_name_uz || '',
  otdel_name_en: o.otdel_name_en || o.lavozim_en || o.otdel_name_uz || '',
  lavozim_uz: o.lavozim_uz || o.otdel_name_uz || '',
  lavozim_ru: o.lavozim_ru || o.otdel_name_ru || '',
  lavozim_en: o.lavozim_en || o.otdel_name_en || '',
  name_uz: o.name_uz || '',
  name_ru: o.name_ru || o.name_uz || '',
  name_en: o.name_en || o.name_uz || '',
  cantact: o.cantact || '(62) 227 77 72',
  email: (o.email || 'info@tdiutf.uz').replace(/utu-ranch\.uz/gi, 'tdiutf.uz'),
  image: o.image || '/static/media/newUn.53f14a762b728dfaa793.png',
  content_uz: o.content_uz || o.desc_uz || '',
  content_ru: o.content_ru || o.desc_ru || '',
  content_en: o.content_en || o.desc_en || '',
}));

const initialLegalDocsList: LegalDocItem[] = [
  {
    id: 1,
    title_uz: "O'zbekiston Respublikasining “Ta'lim to'g'risida”gi Qonuni",
    title_ru: "Закон Республики Узбекистан «Об образовании»",
    title_en: "Law of the Republic of Uzbekistan 'On Education'",
    date_uz: "2020-yil 23-sentabr, OʻRQ-637-son",
    date_ru: "23 сентября 2020 г., ЗРУ-637",
    date_en: "September 23, 2020, No. ZRU-637",
    link: "https://lex.uz/docs/-5013007",
  },
  {
    id: 2,
    title_uz:
      "Oliy taʼlim muassasalariga oʻqishga qabul qilish, talabalar oʻqishini koʻchirish, qayta tiklash va oʻqishdan chetlashtirish tartibi toʻgʻrisidagi nizomlarni tasdiqlash haqida",
    title_ru:
      "Об утверждении положений о порядке приема на учебу, перевода, восстановления и отчисления студентов в высших образовательных учреждениях",
    title_en:
      "On approval of regulations on the procedure for admission, transfer, reinstatement, and expulsion of students in higher educational institutions",
    date_uz: "Oʻzbekiston Respublikasi Vazirlar Mahkamasining qarori, 20.06.2017 yildagi 393-son",
    date_ru: "Постановление Кабинета Министров Республики Узбекистан от 20.06.2017 г. № 393",
    date_en: "Resolution of the Cabinet of Ministers of the Republic of Uzbekistan, dated 20.06.2017 No. 393",
    link: "https://lex.uz/docs/-3244181",
  },
  {
    id: 3,
    title_uz:
      "Oliy taʼlim muassasalarida taʼlim jarayonini tashkil etish bilan bogʻliq tizimni takomillashtirish chora-tadbirlari toʻgʻrisida",
    title_ru:
      "О мерах по совершенствованию системы, связанной с организацией образовательного процесса в высших образовательных учреждениях",
    title_en:
      "On measures to improve the system related to the organization of the educational process in higher educational institutions",
    date_uz: "Oʻzbekiston Respublikasi Vazirlar Mahkamasining qarori, 31.12.2020 yildagi 824-son",
    date_ru: "Постановление Кабинета Министров Республики Узбекистан от 31.12.2020 г. № 824",
    date_en: "Resolution of the Cabinet of Ministers of the Republic of Uzbekistan, dated 31.12.2020 No. 824",
    link: "https://lex.uz/docs/-5193564",
  },
  {
    id: 4,
    title_uz:
      "Oliy ta’lim muassasalarida talabalar bilimini nazorat qilish va baholash tizimi to‘g‘risidagi nizomni tasdiqlash haqida",
    title_ru:
      "Об утверждении Положения о системе контроля и оценки знаний студентов в высших образовательных учреждениях",
    title_en:
      "On approval of the Regulation on the system of monitoring and assessment of students knowledge in higher educational institutions",
    date_uz:
      "O‘zbekiston Respublikasi Oliy va o‘rta maxsus ta’lim vazirining buyrug‘i, 09.08.2018 yilda ro‘yxatdan o‘tkazilgan, ro‘yxat raqami 3069",
    date_ru:
      "Приказ министра высшего и среднего специального образования Республики Узбекистан, зарегистрирован 26.09.2018 г., рег. номер 3069",
    date_en:
      "Order of the Minister of Higher and Secondary Specialized Education of the Republic of Uzbekistan, registered on 09.08.2018, registration number 3069",
    link: "https://lex.uz/docs/-3916793",
  },
  {
    id: 5,
    title_uz:
      "Oliy taʼlim muassasalarining rahbar va pedagog kadrlarini qayta tayyorlash va ularning malakasini oshirish kurslari toʻgʻrisidagi nizomni tasdiqlash haqida",
    title_ru:
      "Об утверждении Положения о курсах переподготовки и повышения квалификации руководящих и педагогических кадров высших образовательных учреждений",
    title_en:
      "On approval of the Regulation on retraining and advanced training courses for management and teaching staff of higher educational institutions",
    date_uz: "Oʻzbekiston Respublikasi Vazirlar Mahkamasining qarori, 23.09.2019 yildagi 797-son",
    date_ru: "Постановление Кабинета Министров Республики Узбекистан от 23.09.2019 г. № 797",
    date_en: "Resolution of the Cabinet of Ministers of the Republic of Uzbekistan, dated 23.09.2019 No. 797",
    link: "https://lex.uz/docs/-4526546",
  },
  {
    id: 6,
    title_uz:
      "O‘zbekiston Respublikasi oliy ta’lim tizimini 2030-yilgacha rivojlantirish konsepsiyasini tasdiqlash to‘g‘risida",
    title_ru:
      "Об утверждении Концепции развития системы высшего образования Республики Узбекистан до 2030 года",
    title_en:
      "On approval of the Concept for the development of the higher education system of the Republic of Uzbekistan until 2030",
    date_uz: "O‘zbekiston Respublikasi Prezidentining Farmoni, 08.10.2019 yildagi PF-5847-son",
    date_ru: "Указ Президента Республики Узбекистан от 08.10.2019 г. № УП-5847",
    date_en: "Decree of the President of the Republic of Uzbekistan, dated 08.10.2019 No. UP-5847",
    link: "https://lex.uz/docs/-4545884",
  },
  {
    id: 7,
    title_uz:
      "Davlat oliy ta’lim muassasalarining akademik va tashkiliy-boshqaruv mustaqilligini ta’minlash bo‘yicha qo‘shimcha chora-tadbirlar to‘g‘risida",
    title_ru:
      "О дополнительных мерах по обеспечению академической и организационно-управленческой самостоятельности государственных высших образовательных учреждений",
    title_en:
      "On additional measures to ensure academic and organizational-managerial independence of state higher educational institutions",
    date_uz: "O‘zbekiston Respublikasi Prezidentining qarori, 24.12.2021 yildagi PQ-60-son",
    date_ru: "Постановление Президента Республики Узбекистан от 24.12.2021 г. № ПП-60",
    date_en: "Resolution of the President of the Republic of Uzbekistan, dated 24.12.2021 No. PP-60",
    link: "https://lex.uz/docs/-5793261",
  },
  {
    id: 8,
    title_uz:
      "Davlat oliy ta’lim muassasalariga moliyaviy mustaqillik berish chora-tadbirlari to‘g‘risida",
    title_ru:
      "О мерах по предоставлению финансовой самостоятельности государственным высшим образовательным учреждениям",
    title_en:
      "On measures to grant financial independence to state higher educational institutions",
    date_uz: "O‘zbekiston Respublikasi Prezidentining qarori, 24.12.2021 yildagi PQ-61-son",
    date_ru: "Постановление Президента Республики Узбекистан от 24.12.2021 г. № ПП-61",
    date_en: "Resolution of the President of the Republic of Uzbekistan, dated 24.12.2021 No. PP-61",
    link: "https://lex.uz/docs/-5793251",
  },
];

export const initialNavSections: SiteNavSection[] = [
  {
    id: 1,
    key: 'about',
    name_uz: 'Fakultet haqida',
    name_ru: 'О Факультете',
    name_en: 'About Faculty',
    link: '/about',
    showInUniversityTabs: true,
    isSystem: true,
  },
  {
    id: 2,
    key: 'department',
    name_uz: 'Kafedralar',
    name_ru: 'Кафедры',
    name_en: 'Departments',
    link: '/department',
    showInUniversityTabs: true,
    isSystem: true,
  },
  {
    id: 3,
    key: 'departments',
    name_uz: 'Markaz va bo‘limlar',
    name_ru: 'Центры и Отделы',
    name_en: 'Centers and Departments',
    link: '/departments',
    showInUniversityTabs: true,
    isSystem: true,
  },
  {
    id: 4,
    key: 'rektorat',
    name_uz: 'Rektorat',
    name_ru: 'Ректорат',
    name_en: 'Faculty Leadership',
    link: '/rektorat',
    showInUniversityTabs: true,
    isSystem: true,
  },
  {
    id: 5,
    key: 'rules',
    name_uz: 'Fakultet ichki mehnat tartib qoidalari',
    name_ru: 'Кодекс внутреннего трудового порядка',
    name_en: 'Internal Labor Rules',
    link: '/rules',
    showInUniversityTabs: true,
    isSystem: true,
  },
  {
    id: 6,
    key: 'rulesEtika',
    name_uz: 'Fakultet odob-axloq qoidalari',
    name_ru: 'Кодекс поведения',
    name_en: 'Code of Ethics',
    link: '/rulesEtika',
    showInUniversityTabs: true,
    isSystem: true,
  },
  {
    id: 7,
    key: 'regulation',
    name_uz: 'Fakultet nizomi',
    name_ru: 'Устав Факультета',
    name_en: 'Faculty Charter',
    link: '/regulation',
    showInUniversityTabs: true,
    isSystem: true,
  },
  {
    id: 8,
    key: 'structure',
    name_uz: 'Fakultet tashkiliy tuzilmasi',
    name_ru: 'Структура Факультета',
    name_en: 'Faculty Structure',
    link: '/tashkiliytuzilmasi',
    showInUniversityTabs: true,
    isSystem: true,
  },
  {
    id: 9,
    key: 'qoidalar',
    name_uz: 'Ta’lim to‘g‘risidagi hujjatlar',
    name_ru: 'Документы об образовании',
    name_en: 'Educational Documents',
    link: '/qoidalar',
    showInUniversityTabs: true,
    isSystem: true,
  },
  {
    id: 10,
    key: 'vacancies',
    name_uz: 'Vakansiyalar',
    name_ru: 'Вакансии',
    name_en: 'Vacancies',
    link: '/Vacancies',
    showInUniversityTabs: true,
    isSystem: true,
  },
  {
    id: 11,
    key: 'ttj',
    name_uz: 'Talabalar turar joyi',
    name_ru: 'Студенческое общежитие',
    name_en: 'Student Dormitory',
    link: '/TTJ',
    showInUniversityTabs: false,
    isSystem: true,
  },
  {
    id: 12,
    key: 'ypk',
    name_uz: 'Yosh psixologlar klubi',
    name_ru: 'Клуб молодых психологов',
    name_en: 'Young Psychologists Club',
    link: '/YPK',
    showInUniversityTabs: false,
    isSystem: true,
  },
  {
    id: 13,
    key: 'xqq',
    name_uz: 'Xotin-qizlar masalalari',
    name_ru: 'Комитет женщин',
    name_en: "Women's Committee",
    link: '/XQQ',
    showInUniversityTabs: false,
    isSystem: true,
  },
  {
    id: 14,
    key: 'elonlar',
    name_uz: "E'lonlar",
    name_ru: 'Объявления',
    name_en: 'Announcements',
    link: '/elonlar',
    showInUniversityTabs: false,
    isSystem: true,
  },
  {
    id: 15,
    key: 'articles',
    name_uz: 'Ilmiy maqolalar',
    name_ru: 'Научные статьи',
    name_en: 'Scientific Articles',
    link: '/qqk',
    showInUniversityTabs: false,
    isSystem: true,
  },
  {
    id: 16,
    key: 'library',
    name_uz: 'Onlayn kutubxona',
    name_ru: 'Онлайн библиотека',
    name_en: 'Online Library',
    link: '/section/library',
    showInUniversityTabs: false,
    isSystem: true,
  },
  {
    id: 17,
    key: 'jurnal',
    name_uz: 'Fakultet ilmiy elektron jurnali',
    name_ru: 'Научный электронный журнал факультета',
    name_en: 'Faculty Scientific E-Journal',
    link: '/section/jurnal',
    showInUniversityTabs: false,
    isSystem: true,
  },
];

function normalizeNavSections(list: any[]): SiteNavSection[] {
  if (!Array.isArray(list) || list.length === 0) return initialNavSections;
  const normalized = list.map((s) => ({
    ...s,
    name_uz: String(s.name_uz || '').replace(/Universitet/g, 'Fakultet'),
    name_ru: String(s.name_ru || '')
      .replace(/Об Университете/g, 'О Факультете')
      .replace(/Университета/g, 'Факультета'),
    name_en: String(s.name_en || '').replace(/University/g, 'Faculty'),
  }));
  const keys = new Set(normalized.map((s) => s.key));
  for (const def of initialNavSections) {
    if ((def.key === 'library' || def.key === 'jurnal') && !keys.has(def.key)) {
      normalized.push(def);
    }
  }
  return normalized;
}

export const defaultSectionPages: Record<string, SectionPageContent> = {
  about: {
    key: 'about',
    title_uz: 'Fakultet haqida',
    title_ru: 'О Факультете',
    title_en: 'About Faculty',
    bannerImage: '/static/media/newUn.53f14a762b728dfaa793.png',
    blocks: (initialAbout as any[]).map((item, idx) => ({
      id: item.id || idx + 1,
      title_uz: String(item.title_uz || '').replace(/Universitet/g, 'Fakultet'),
      title_ru: item.title_ru || item.title_uz || '',
      title_en: item.title_en || item.title_uz || '',
      desc_uz: item.desc_uz || item.content_uz || '',
      desc_ru: item.desc_ru || item.content_ru || item.desc_uz || '',
      desc_en: item.desc_en || item.content_en || item.desc_uz || '',
    })),
    images: [],
  },
  rules: {
    key: 'rules',
    title_uz: 'Fakultet ichki mehnat tartib qoidalari',
    title_ru: 'Кодекс внутреннего трудового порядка',
    title_en: 'Internal Labor Rules',
    blocks: (initialRules as any[]).map((item, idx) => ({
      id: item.id || idx + 1,
      title_uz: item.title_uz || 'Ichki mehnat tartib qoidalari',
      title_ru: item.title_ru || 'Правила внутреннего трудового распорядка',
      title_en: item.title_en || 'Internal Labor Rules',
      desc_uz: item.descriptions_uz || item.desc_uz || item.content_uz || '',
      desc_ru: item.descriptions_ru || item.desc_ru || item.descriptions_uz || '',
      desc_en: item.descriptions_en || item.desc_en || item.descriptions_uz || '',
    })),
    images: [],
  },
  rulesEtika: {
    key: 'rulesEtika',
    title_uz: 'Fakultet odob-axloq qoidalari',
    title_ru: 'Кодекс поведения',
    title_en: 'Code of Ethics',
    blocks: (initialEthics as any[]).map((item, idx) => ({
      id: item.id || idx + 1,
      title_uz: item.title_uz || 'Odob-axloq kodeksi',
      title_ru: item.title_ru || 'Кодекс этики',
      title_en: item.title_en || 'Code of Ethics',
      desc_uz: item.desc_uz || item.content_uz || '',
      desc_ru: item.desc_ru || item.content_ru || item.desc_uz || '',
      desc_en: item.desc_en || item.content_en || item.desc_uz || '',
    })),
    images: [],
  },
  regulation: {
    key: 'regulation',
    title_uz: 'Fakultet nizomi',
    title_ru: 'Устав Факультета',
    title_en: 'Faculty Charter',
    blocks: [
      {
        id: 1,
        title_uz: "TDIU To'rtko'l fakulteti nizomi",
        title_ru: 'Устав Турткульского факультета ТГЭУ',
        title_en: 'Charter of TSUE Turtkul Faculty',
        desc_uz:
          "<p>Toshkent davlat iqtisodiyot universiteti To'rtko'l fakulteti O'zbekiston Respublikasi qonunchiligi va oliy ta'lim standartlari asosida o'z o'quv, ilmiy va ma'naviy-ma'rifiy faoliyatini amalga oshiradi.</p>",
        desc_ru:
          '<p>Турткульский факультет Ташкентского государственного экономического университета осуществляет образовательную, научную и духовно-просветительскую деятельность на основе законодательства Республики Узбекистан.</p>',
        desc_en:
          '<p>Tashkent State University of Economics Turtkul Faculty carries out its academic, scientific, and educational activities in accordance with the legislation of the Republic of Uzbekistan.</p>',
      },
    ],
    images: [],
  },
  structure: {
    key: 'structure',
    title_uz: 'Fakultet tashkiliy tuzilmasi',
    title_ru: 'Структура Факультета',
    title_en: 'Structure of the Faculty',
    blocks: [
      {
        id: 1,
        title_uz: "TDIU To'rtko'l fakulteti boshqaruv va tashkiliy tuzilmasi",
        title_ru: 'Организационная структура управления Турткульского факультета ТГЭУ',
        title_en: 'Organizational Structure of TSUE Turtkul Faculty',
        desc_uz:
          "<p>Fakultet tashkiliy tuzilmasi dekanat, o'quv-uslubiy bo'lim, yoshlar bilan ishlash bo'limi, kafedralar hamda axborot-resurs markazidan tashkil topgan.</p>",
        desc_ru:
          '<p>Организационная структура факультета включает деканат, учебно-методический отдел, отдел по работе с молодежью, профильные кафедры и информационно-ресурсный центр.</p>',
        desc_en:
          '<p>The organizational structure of the faculty comprises the dean’s office, academic affairs division, youth affairs department, academic chairs, and information resource center.</p>',
      },
    ],
    images: [],
  },
  elonlar: {
    key: 'elonlar',
    title_uz: "E'lonlar",
    title_ru: 'Объявления',
    title_en: 'Announcements',
    bannerImage: '/static/media/newUn.53f14a762b728dfaa793.png',
    blocks: [
      {
        id: 1,
        title_uz: '1-XALQARO GIPPOKRAT TIBBIYOT VA SOGʻLIQNI SAQLASH ILMLARI KONGRESSI',
        title_ru: '1-Й МЕЖДУНАРОДНЫЙ ГИППОКРАТОВСКИЙ КОНГРЕСС МЕДИЦИНСКИХ И ЗДРАВООХРАНИТЕЛЬНЫХ НАУК',
        title_en: '1ST INTERNATIONAL HIPPOCRATES CONGRESS OF MEDICAL AND HEALTH SCIENCES',
        subtitle_uz: '📅 2025-yil 2–3 may | 📍 Oʻzbekiston (Oflayn va Onlayn)',
        subtitle_ru: '📅 2–3 мая 2025 года | 📍 Узбекистан (Офлайн и Онлайн)',
        subtitle_en: '📅 May 2–3, 2025 | 📍 Uzbekistan (Offline and Online)',
        image: '/static/media/newUn.53f14a762b728dfaa793.png',
        desc_uz: `<p>Sizni 1-Xalqaro Gippokrat Tibbiyot va Sog‘liqni Saqlash Ilmlari Kongressiga taklif qilamiz!</p>
<h3>🔬 Asosiy maqsad:</h3>
<p>Tibbiyot va sogʻliqni saqlash sohasida ilmiy tadqiqotlar va innovatsion gʻoyalarni muhokama qilish, xalqaro hamkorlikni mustahkamlash va tajriba almashish.</p>
<h3>📌 Kongress mavzulari:</h3>
<ul>
  <li>✔ Ichki kasalliklar va jarrohlik</li>
  <li>✔ Pediatriya, ginekologiya, stomatologiya va farmatsevtika</li>
  <li>✔ Jamoat salomatligi, neyrologiya va psixologiya</li>
  <li>✔ Tibbiy texnologiyalar, biotibbiyot va reabilitatsiya</li>
</ul>
<h3>💡 Maqolalar qabul qilish va ishtirok etish tafsilotlari:</h3>
<p>🔹 Annotatsiya topshirish muddati: 2025-yil 20-aprel<br/>🔹 To'lov va ro'yxatdan o'tish muddati: 2025-yil 20–24-aprel<br/>🔹 To'liq maqola topshirish muddati: 2025-yil 5–10-may<br/>🔹 Kongress tillari: O'zbek, Turk, Rus, Ingliz</p>
<h3>📩 Bog'lanish uchun:</h3>
<p>📧 Email: tdkongre@gmail.com | 🌐 Veb-sayt: <a href="https://www.tdkongre.com" target="_blank">www.tdkongre.com</a> | 📲 Telefon: +90 542 250 18 07</p>`,
        desc_ru: `<p>Приглашаем вас на 1-й Международный Гиппократовский Конгресс Медицинских и Здравоохранительных Наук!</p>
<h3>🔬 Основная цель:</h3>
<p>Обсуждение научных исследований и инновационных идей в области медицины и здравоохранения, укрепление международного сотрудничества и обмен опытом.</p>
<h3>💡 Детали подачи статей и участия:</h3>
<p>🔹 Срок подачи аннотаций: 20 апреля 2025 года<br/>🔹 Срок оплаты и регистрации: 20–24 апреля 2025 года<br/>🔹 Срок подачи полных статей: 5–10 мая 2025 года</p>
<h3>📩 Для подачи заявки и связи:</h3>
<p>📧 Email: tdkongre@gmail.com | 🌐 Веб-сайт: www.tdkongre.com | 📲 Телефон: +90 542 250 18 07</p>`,
        desc_en: `<p>We invite you to the 1st International Hippocrates Congress of Medical and Health Sciences!</p>
<h3>🔬 Main Objective:</h3>
<p>To discuss scientific research and innovative ideas in the field of medicine and healthcare, strengthen international cooperation, and exchange experiences.</p>
<h3>💡 Submission and Participation Details:</h3>
<p>🔹 Abstract submission deadline: April 20, 2025<br/>🔹 Payment and registration deadline: April 20–24, 2025<br/>🔹 Full paper submission deadline: May 5–10, 2025</p>
<h3>📩 For application and contact:</h3>
<p>📧 Email: tdkongre@gmail.com | 🌐 Website: www.tdkongre.com | 📲 Phone: +90 542 250 18 07</p>`,
      },
    ],
    images: [],
  },
  ttj: {
    key: 'ttj',
    title_uz: 'TALABALAR TURAR JOYI',
    title_ru: 'СТУДЕНЧЕСКОЕ ОБЩЕЖИТИЕ',
    title_en: 'STUDENT DORMITORY',
    blocks: [
      {
        id: 1,
        title_uz: 'Bino 8 qavatdan iborat bo‘lib, barcha qulayliklarga ega',
        title_ru: 'Здание состоит из 8 этажей со всеми удобствами',
        title_en: 'The building consists of 8 floors with full amenities',
        desc_uz: `<p>Fakultetning yangi talabalar turar joyi zamonaviy talablar asosida qurilib foydalanishga topshirilgan bo‘lib, talabalarning ehtiyojini 100 foizga qondiradi. Talabalar turar joyida talabalarning yashashi, o‘z ustida mustaqil ishlashi va dam olishi uchun barcha zarur shart-sharoitlar yaratilgan.</p>
<ul>
  <li>1-qavatda kutubxona, o‘quv zallari va to‘garak xonalari;</li>
  <li>Ma’naviyat va ma’rifat xonasi hamda tibbiyot xonasi;</li>
  <li>2-8 qavatlarida jami 105 ta yotoq xonalari;</li>
  <li>Har bir qavatda zamonaviy oshxona, yuvinish va kir yuvish xonalari mavjud;</li>
  <li>Binoning barcha hududlarida Wi-Fi tarmog‘i uzluksiz ishlab turadi;</li>
  <li>Imkoniyati cheklangan talabalar uchun maxsus lift va barcha qulayliklar yaratilgan.</li>
</ul>
<p>Yotoq xonalari barcha zarur yumshoq va qattiq mebellar bilan to‘liq jihozlangan.</p>`,
        desc_ru: `<p>Новое студенческое общежитие факультета построено в соответствии с современными требованиями и на 100 процентов удовлетворяет потребности студентов.</p>
<ul>
  <li>На 1-м этаже библиотека, учебные залы и комнаты для кружков;</li>
  <li>Комната духовности и просвещения, медицинский кабинет;</li>
  <li>На 2-8 этажах всего 105 жилых комнат;</li>
  <li>На каждом этаже расположены современная кухня, душевые и прачечные;</li>
  <li>На всей территории здания бесперебойно работает сеть Wi-Fi.</li>
</ul>`,
        desc_en: `<p>The new student dormitory of the faculty satisfies 100 percent of students’ needs and provides all necessary conditions for living, studying independently, and relaxing.</p>
<ul>
  <li>Library, study halls, and club rooms on the 1st floor;</li>
  <li>Spirituality room and medical office;</li>
  <li>105 dormitory rooms on floors 2 to 8;</li>
  <li>Modern kitchen, shower, and laundry facilities on each floor;</li>
  <li>Continuous Wi-Fi coverage throughout the entire building.</li>
</ul>`,
      },
    ],
    images: [],
  },
  ypk: {
    key: 'ypk',
    title_uz: 'YOSH PSIXOLOGLAR KLUBI VA PSIXOLOGIK XIZMAT',
    title_ru: 'КЛУБ МОЛОДЫХ ПСИХОЛОГОВ И ПСИХОЛОГИЧЕСКАЯ СЛУЖБА',
    title_en: 'YOUNG PSYCHOLOGISTS CLUB AND PSYCHOLOGICAL SERVICE',
    blocks: [
      {
        id: 1,
        title_uz: 'Niyazmetova Munira Ibragimovna — Fakultet psixologi',
        title_ru: 'Ниязметова Мунира Ибрагимовна — Психолог факультета',
        title_en: 'Niyazmetova Munira Ibragimovna — Faculty Psychologist',
        desc_uz: `<p>Fakultetda talabalar, professor-o‘qituvchilar va xodimlarning ruhiy salomatligini mustahkamlash, ijtimoiy-psixologik moslashuviga ko‘maklashish hamda stress holatlarining oldini olish maqsadida psixologik xizmat va “Yosh psixologlar klubi” faoliyat yuritmoqda.</p>
<p>Talabalar va ishchi xodimlar uchun anonim murojaat qilish imkoniyati yaratilgan: <a href="https://t.me/tdiutf_psixologik_yordam_bot" target="_blank">@tdiutf_psixologik_yordam_bot</a></p>
<h3>Psixologik xizmatning asosiy yo‘nalishlari:</h3>
<ul>
  <li>Psixologik maslahat (individual va guruhli konsultatsiyalar);</li>
  <li>Psixodiagnostika (shaxsiy xususiyatlar va qobiliyatlarni aniqlash);</li>
  <li>Psixokorreksiya va psixologik treninglar o‘tkazish;</li>
  <li>1-bosqich talabalarining oliy ta’lim muhitiga moslashuviga ko‘maklashish;</li>
  <li>Talabalarda motivatsiya, liderlik va kommunikativ ko‘nikmalarni rivojlantirish.</li>
</ul>`,
        desc_ru: `<p>На факультете функционирует психологическая служба и «Клуб молодых психологов» с целью укрепления психического здоровья студентов, преподавателей и сотрудников.</p>
<ul>
  <li>Психологическое консультирование (индивидуальные и групповые консультации);</li>
  <li>Психодиагностика и проведение психологических тренингов;</li>
  <li>Содействие адаптации студентов 1-го курса к образовательной среде вуза.</li>
</ul>`,
        desc_en: `<p>The Psychological Service and the "Young Psychologists Club" operate to strengthen the mental health of students, faculty, and staff, assist in socio-psychological adaptation, and prevent stress.</p>
<ul>
  <li>Psychological counseling (individual and group consultations);</li>
  <li>Psychodiagnostics and psychological trainings;</li>
  <li>Assisting 1st-year students in adapting to the faculty environment.</li>
</ul>`,
      },
    ],
    images: ['/static/media/newUn.53f14a762b728dfaa793.png'],
  },
  xqq: {
    key: 'xqq',
    title_uz: 'XOTIN-QIZLAR MASALALARI BO‘YICHA MASLAHAT KENGASHI',
    title_ru: 'КОНСУЛЬТАТИВНЫЙ СОВЕТ ПО ВОПРОСАМ ЖЕНЩИН',
    title_en: 'ADVISORY COUNCIL ON WOMEN’S ISSUES',
    blocks: [
      {
        id: 1,
        title_uz: 'Maslahat kengashining asosiy vazifalari',
        title_ru: 'Основные задачи Консультативного совета',
        title_en: 'Main tasks of the Advisory Council',
        desc_uz: `<p>Fakultetda Xotin-qizlar masalalari bo‘yicha maslahat kengashi faoliyat yuritadi. Kengash fakultetda tahsil olayotgan talaba-qizlar hamda faoliyat yuritayotgan ayol professor-o‘qituvchilar va xodimlarning huquq va qonuniy manfaatlarini himoya qilish, ularning ijtimoiy-siyosiy faolligini oshirish, ilmiy va ijodiy salohiyatini qo‘llab-quvvatlash bilan shug‘ullanadi.</p>
<ul>
  <li>Xotin-qizlarning huquq va qonuniy manfaatlarini himoya qilish hamda ularga har tomonlama ko‘maklashish;</li>
  <li>Talaba-qizlarni oilaviy hayotga tayyorlash, sog‘lom turmush tarzini targ‘ib qilish;</li>
  <li>Iqtidorli talaba-qizlarni aniqlash, Zulfiya nomidagi Davlat mukofoti va boshqa ko‘rik-tanlovlarga tayyorlash;</li>
  <li>Ijtimoiy himoyaga muhtoj xotin-qizlarni qo‘llab-quvvatlash;</li>
  <li>Xotin-qizlar o‘rtasida huquqbuzarlik va tazyiqlarning oldini olish bo‘yicha profilaktik tadbirlarni amalga oshirish.</li>
</ul>`,
        desc_ru: `<p>На факультете действует Консультативный совет по вопросам женщин. Совет занимается защитой прав и законных интересов студенток, а также женщин-преподавателей и сотрудниц факультета.</p>
<ul>
  <li>Защита прав и законных интересов женщин и оказание им всесторонней поддержки;</li>
  <li>Подготовка студенток к семейной жизни, пропаганда здорового образа жизни;</li>
  <li>Выявление одаренных студенток, подготовка их к Государственной премии имени Зульфии и другим конкурсам.</li>
</ul>`,
        desc_en: `<p>The Advisory Council on Women’s Issues is dedicated to protecting the rights and legitimate interests of female students, faculty members, and staff, increasing their socio-political activity, and supporting their scientific and creative potential.</p>
<ul>
  <li>Protecting the rights and legitimate interests of women and providing comprehensive support;</li>
  <li>Identifying talented female students and preparing them for the Zulfiya State Prize and other competitions;</li>
  <li>Supporting women in need of social protection.</li>
</ul>`,
      },
    ],
    images: [],
  },
  library: {
    key: 'library',
    title_uz: 'ONLAYN KUTUBXONA VA AXBOROT-RESURS MARKAZI',
    title_ru: 'ОНЛАЙН БИБЛИОТЕКА И ИНФОРМАЦИОННО-РЕСУРСНЫЙ ЦЕНТР',
    title_en: 'ONLINE LIBRARY AND INFORMATION RESOURCE CENTER',
    bannerImage: '/static/media/newUn.53f14a762b728dfaa793.png',
    blocks: [
      {
        id: 1,
        title_uz: "TDIU To'rtko'l fakulteti Elektron kutubxonasi",
        title_ru: 'Электронная библиотека Турткульского факультета ТГЭУ',
        title_en: 'Digital Library of TSUE Turtkul Faculty',
        desc_uz: `<p>Toshkent davlat iqtisodiyot universiteti To'rtko'l fakulteti Axborot-resurs markazi talabalar, magistrantlar va professor-o'qituvchilar uchun zamonaviy darsliklar, o'quv qo'llanmalar, monografiyalar hamda jahon ilmiy ma'lumotlar bazalaridan foydalanish imkoniyatini taqdim etadi.</p>
<ul>
  <li>Iqtisodiyot, moliya, buxgalteriya hisobi, menejment va axborot texnologiyalari bo'yicha 15 000 dan ortiq elektron adabiyotlar;</li>
  <li>24/7 rejimida masofadan turib elektron o'quv resurslaridan foydalanish;</li>
  <li>Xalqaro ilmiy ma'lumotlar bazalari (Scopus, Web of Science, EBSCO) resurslariga kirish imkoniyati.</li>
</ul>`,
        desc_ru: `<p>Информационно-ресурсный центр Турткульского факультета ТГЭУ предоставляет студентам и преподавателям доступ к современным учебникам, монографиям и международным базам данных.</p>`,
        desc_en: `<p>The Information Resource Center of TSUE Turtkul Faculty provides students and faculty members with access to modern textbooks, monographs, and international academic databases.</p>`,
      },
    ],
    images: [],
  },
  jurnal: {
    key: 'jurnal',
    title_uz: 'FAKULTET ILMIY ELEKTRON JURNALI',
    title_ru: 'НАУЧНЫЙ ЭЛЕКТРОННЫЙ ЖУРНАЛ ФАКУЛЬТЕТА',
    title_en: 'FACULTY SCIENTIFIC ELECTRONIC JOURNAL',
    bannerImage: '/static/media/newUn.53f14a762b728dfaa793.png',
    blocks: [
      {
        id: 1,
        title_uz: "TDIUTF Ilmiy elektron jurnali haqida",
        title_ru: 'О научном электронном журнале TDIUTF',
        title_en: 'About TDIUTF Scientific E-Journal',
        desc_uz: `<p>Toshkent davlat iqtisodiyot universiteti To'rtko'l fakulteti ilmiy elektron jurnali iqtisodiyot, raqamli texnologiyalar, moliya, mintaqaviy rivojlanish va ijtimoiy-gumanitar fanlar sohasidagi dolzarb ilmiy tadqiqotlar hamda maqolalarni nashr etadi.</p>
<ul>
  <li>Jurnal o'zbek, rus va ingliz tillarida ilmiy maqolalarni qabul qiladi;</li>
  <li>Barcha maqolalar yetakchi olimlar va ekspertlar tomonidan taqrizdan o'tkaziladi;</li>
  <li>Nashr etilgan maqolalar fakultetning“Ilmiy maqolalar” bo'limida va elektron arxivda e'lon qilinadi.</li>
</ul>`,
        desc_ru: `<p>Научный электронный журнал Турткульского факультета ТГЭУ публикует актуальные научные исследования в области экономики, финансов, цифровых технологий и гуманитарных наук.</p>`,
        desc_en: `<p>The scientific electronic journal of TSUE Turtkul Faculty publishes peer-reviewed research articles in economics, finance, digital technologies, and social sciences.</p>`,
      },
    ],
    images: [],
  },
};

function sanitizeSectionPages(raw: Record<string, SectionPageContent>): Record<string, SectionPageContent> {
  const merged: Record<string, SectionPageContent> = { ...defaultSectionPages, ...(raw || {}) };
  for (const [key, page] of Object.entries(merged)) {
    if (!page) continue;
    const cleanedImages = Array.isArray(page.images)
      ? page.images.filter(
          (img) =>
            img &&
            !img.includes('UTU_RANCH') &&
            !img.includes('Struktura-') &&
            !img.includes('/static/media/yt') &&
            !img.includes('/static/media/ps')
        )
      : [];
    merged[key] = {
      ...page,
      title_uz: String(page.title_uz || '').replace(/Universitet/g, 'Fakultet'),
      title_ru: String(page.title_ru || '')
        .replace(/Об Университете/g, 'О Факультете')
        .replace(/Университета/g, 'Факультета'),
      title_en: String(page.title_en || '').replace(/University/g, 'Faculty'),
      images: cleanedImages,
    };
  }
  return merged;
}

export const DEFAULT_TORTKUL_MAP_URL =
  'https://yandex.uz/map-widget/v1/?ll=61.001319%2C41.553032&z=18.6&oid=216043670099&ol=biz&pt=61.001319,41.553032,pm2blm';

export function formatYandexMapEmbedUrl(rawUrl?: string): string {
  if (!rawUrl || !rawUrl.trim()) {
    return DEFAULT_TORTKUL_MAP_URL;
  }
  const url = rawUrl.trim();
  if (url.includes('c563d5ce2683af91dc5c32336920c183457c2dd841d04e5d4c2e6e76d86c2e11')) {
    return DEFAULT_TORTKUL_MAP_URL;
  }
  if (url.includes('/map-widget/v1/')) {
    return url;
  }
  try {
    const parsed = new URL(url);
    const ll = parsed.searchParams.get('ll') || '61.001319,41.553032';
    const z = parsed.searchParams.get('z') || '18.6';
    const orgMatch = parsed.pathname.match(/\/org\/[^/]+\/(\d+)/);
    const oid = orgMatch ? orgMatch[1] : parsed.searchParams.get('oid');
    if (oid) {
      return `https://yandex.uz/map-widget/v1/?ll=${encodeURIComponent(ll)}&z=${encodeURIComponent(z)}&oid=${encodeURIComponent(oid)}&ol=biz&pt=${ll},pm2blm`;
    }
    return `https://yandex.uz/map-widget/v1/?ll=${encodeURIComponent(ll)}&z=${encodeURIComponent(z)}&pt=${ll},pm2blm`;
  } catch {
    return url;
  }
}

export interface SiteMediaConfig {
  heroTitleUz: string;
  heroTitleRu: string;
  heroTitleEn: string;
  heroBuildingDay: string;
  heroBuildingNight: string;
  heroScholarPortrait: string;
  planBuildingImage: string;
  youtubeVideoUrl: string;
  plan1Img: string;
  plan2Img: string;
  plan3Img: string;
  plan4Img: string;
  admissionBannerImg: string;
  studentPhotos: string[];
  contactPhone: string;
  contactEmail: string;
  instagramUrl: string;
  instagramHandle: string;
  telegramUrl: string;
  youtubeUrl: string;
  mapEmbedUrl: string;
  statTeachersCount: string;
  statFieldsCount: string;
  statStudentsCount: string;
  admissionUrl: string;
  hemisUrl: string;
  libraryUrl: string;
  journalUrl: string;
  resourceItems: ResourceItem[];
  studyPillItems: StudyPillItem[];
}

export const defaultMediaConfig: SiteMediaConfig = {
  heroTitleUz: '/static/media/Haqiqat34.3258b9424a3fa1eab20a.png',
  heroTitleRu: '/static/media/title_ru.ec167194d510877f47a4c49b607202b9.svg',
  heroTitleEn: '/static/media/title_en.9cc83034bf050344c12764859e11cf26.svg',
  heroBuildingDay: '/static/media/tdiutfAfter7.png',
  heroBuildingNight: '/static/media/tdiutfBefore7.png',
  heroScholarPortrait: '/static/media/hero_student_new.png',
  planBuildingImage: '/static/media/tdiutfBgDark.png?v=3',
  youtubeVideoUrl: 'https://www.youtube.com/embed/sy8lpKZPkp8',
  plan1Img: '/static/media/plan1.de266218136823878216.png',
  plan2Img: '/static/media/plan2.9d5510683e6d22d11fa0.png',
  plan3Img: '/static/media/plan3.0127f15bafd3ed503c42.png',
  plan4Img: '/static/media/plan4.cf62e0097012d9660c2e.png',
  admissionBannerImg: '/static/media/userNot.88d721c36cc1387fe369ead3c66ea285.svg',
  studentPhotos: [
    '/static/media/student/student_1.jpg',
    '/static/media/student/student_2.jpg',
    '/static/media/student/student_3.jpg',
    '/static/media/student/student_4.jpg',
    '/static/media/student/student_5.jpg',
    '/static/media/student/student_6.jpg',
    '/static/media/student/student_7.jpg',
    '/static/media/student/student_8.jpg',
  ],
  contactPhone: '(62) 227 77 72',
  contactEmail: 'info@tdiutf.uz',
  instagramUrl: 'https://www.instagram.com/tdiutf/',
  instagramHandle: '@tdiutf',
  telegramUrl: 'https://t.me/TDIUTF',
  youtubeUrl: 'https://www.youtube.com/@tdiutf',
  mapEmbedUrl: DEFAULT_TORTKUL_MAP_URL,
  statTeachersCount: '180',
  statFieldsCount: '40',
  statStudentsCount: '7 124',
  admissionUrl: 'https://qabul.tdiutf.uz',
  hemisUrl: 'https://hemis.tsue.uz/dashboard/login',
  libraryUrl: '/section/library',
  journalUrl: '/section/jurnal',
  resourceItems: initialResourceItems,
  studyPillItems: initialStudyPillItems,
};

function normalizeMediaConfig(raw: any): SiteMediaConfig {
  const merged: SiteMediaConfig = { ...defaultMediaConfig, ...(raw || {}) };
  merged.mapEmbedUrl = formatYandexMapEmbedUrl(merged.mapEmbedUrl);

  // Migrate renamed image assets
  if (!merged.heroBuildingDay || merged.heroBuildingDay.includes('ranchAfter')) {
    merged.heroBuildingDay = '/static/media/tdiutfAfter7.png';
  }
  if (!merged.heroBuildingNight || merged.heroBuildingNight.includes('ranchBefore')) {
    merged.heroBuildingNight = '/static/media/tdiutfBefore7.png';
  }
  if (
    !merged.planBuildingImage ||
    merged.planBuildingImage.includes('ranch') ||
    merged.planBuildingImage === '/static/media/tdiutfBgDark.png' ||
    merged.planBuildingImage === '/static/media/tdiutfBgDark.png?v=2'
  ) {
    merged.planBuildingImage = defaultMediaConfig.planBuildingImage;
  }

  // Migrate legacy Ranch URLs/handles to TDIUTF and new HEMIS URL
  if (!merged.contactPhone) merged.contactPhone = defaultMediaConfig.contactPhone;
  if (!merged.contactEmail || merged.contactEmail.toLowerCase().includes('ranch')) {
    merged.contactEmail = defaultMediaConfig.contactEmail;
  }
  if (!merged.instagramUrl || merged.instagramUrl.toLowerCase().includes('ranch')) {
    merged.instagramUrl = defaultMediaConfig.instagramUrl;
  }
  if (!merged.instagramHandle || merged.instagramHandle.toLowerCase().includes('ranch')) {
    merged.instagramHandle = defaultMediaConfig.instagramHandle;
  }
  if (!merged.telegramUrl || merged.telegramUrl.toLowerCase().includes('ranch')) {
    merged.telegramUrl = defaultMediaConfig.telegramUrl;
  }
  if (!merged.youtubeUrl || merged.youtubeUrl.toLowerCase().includes('ranch')) {
    merged.youtubeUrl = defaultMediaConfig.youtubeUrl;
  }
  if (!merged.statTeachersCount) merged.statTeachersCount = defaultMediaConfig.statTeachersCount;
  if (!merged.statFieldsCount) merged.statFieldsCount = defaultMediaConfig.statFieldsCount;
  if (!merged.statStudentsCount) merged.statStudentsCount = defaultMediaConfig.statStudentsCount;
  if (!merged.admissionUrl || merged.admissionUrl.toLowerCase().includes('ranch')) {
    merged.admissionUrl = defaultMediaConfig.admissionUrl;
  }
  if (!merged.hemisUrl || merged.hemisUrl.toLowerCase().includes('ranch')) {
    merged.hemisUrl = 'https://hemis.tsue.uz/dashboard/login';
  }
  if (!merged.libraryUrl || merged.libraryUrl.toLowerCase().includes('ranch')) {
    merged.libraryUrl = defaultMediaConfig.libraryUrl;
  }
  if (!merged.journalUrl || merged.journalUrl.toLowerCase().includes('ranch')) {
    merged.journalUrl = defaultMediaConfig.journalUrl;
  }
  merged.resourceItems = normalizeResourceItems(raw?.resourceItems);
  merged.studyPillItems = normalizeStudyPillItems(raw?.studyPillItems);
  return merged;
}

export const initialPlans2030List: Plan2030Item[] = [
  {
    id: 1,
    number: '01',
    text_uz:
      "Yangi o'quv binolari va yotoqxonalarni barpo etish. Talabalarning o'qish va yashash sharoitlarini yaxshilash maqsadida kampusni kengaytirish.",
    text_ru:
      'Строительство новых учебных корпусов и общежитий. Расширение кампуса для улучшения условий учебы и проживания студентов.',
    text_en:
      'Construction of new academic buildings and dormitories. Expanding the campus to improve learning and living conditions for students.',
    images: [
      '/static/media/plan1.de266218136823878216.png',
      '/static/media/plan2.9d5510683e6d22d11fa0.png',
      '/static/media/plan3.0127f15bafd3ed503c42.png',
      '/static/media/plan4.cf62e0097012d9660c2e.png',
    ],
  },
  {
    id: 2,
    number: '02',
    text_uz:
      "Zamonaviy sport majmualari va dam olish maskanlarini qurish. Talabalar o'rtasida sog'lom turmush tarzini targ'ib qilish.",
    text_ru:
      'Строительство современных спортивных комплексов и зон отдыха. Популяризация здорового образа жизни среди студентов.',
    text_en:
      'Development of modern sports complexes and recreation areas. Promoting a healthy lifestyle among students.',
    images: [
      '/static/media/plan2.9d5510683e6d22d11fa0.png',
      '/static/media/plan1.de266218136823878216.png',
      '/static/media/plan3.0127f15bafd3ed503c42.png',
      '/static/media/plan4.cf62e0097012d9660c2e.png',
    ],
  },
  {
    id: 3,
    number: '03',
    text_uz:
      "Ilg'or texnologiyalar va innovatsion laboratoriyalarni joriy etish. Ta'lim sifatini xalqaro standartlar darajasiga olib chiqish.",
    text_ru:
      'Внедрение передовых технологий и инновационных лабораторий. Повышение качества образования до уровня международных стандартов.',
    text_en:
      'Introduction of advanced technologies and innovative laboratories. Bringing the quality of education to international standards.',
    images: [
      '/static/media/plan3.0127f15bafd3ed503c42.png',
      '/static/media/plan1.de266218136823878216.png',
      '/static/media/plan2.9d5510683e6d22d11fa0.png',
      '/static/media/plan4.cf62e0097012d9660c2e.png',
    ],
  },
  {
    id: 4,
    number: '04',
    text_uz:
      "Xalqaro hamkorlikni kengaytirish. Dunyoning yetakchi universitetlari bilan almashinuv va qo'sh diplom dasturlari sonini ko'paytirish.",
    text_ru:
      'Расширение международного сотрудничества. Увеличение числа программ обмена и двойных дипломов с ведущими университетами мира.',
    text_en:
      'Expansion of international cooperation. Increase in the number of exchange programs and double degrees with leading world universities.',
    images: [
      '/static/media/plan4.cf62e0097012d9660c2e.png',
      '/static/media/plan1.de266218136823878216.png',
      '/static/media/plan2.9d5510683e6d22d11fa0.png',
      '/static/media/plan3.0127f15bafd3ed503c42.png',
    ],
  },
];

interface CMSContextType {
  isAdminLoggedIn: boolean;
  isAuthReady: boolean;
  adminEmail: string | null;
  authError: string | null;
  loginWithGoogle: () => Promise<boolean>;
  getAuthHeaders: () => Promise<Record<string, string>>;
  login: (password: string) => Promise<boolean>;
  changePassword: (
    currentPassword: string,
    newPassword: string
  ) => Promise<{ ok: boolean; message: string }>;
  logout: () => void;
  isLiveEditMode: boolean;
  toggleLiveEditMode: () => void;

  // Words & Translations
  translations: Record<Language, Record<string, string>>;
  updateTranslation: (lang: Language, key: string, value: string) => void;
  addTranslationKey: (key: string, uz: string, ru: string, en: string) => void;
  deleteTranslationKey: (key: string) => void;

  // Media
  media: SiteMediaConfig;
  updateMediaField: (field: keyof SiteMediaConfig, value: any) => void;
  updateMediaFields: (fields: Partial<SiteMediaConfig>) => Promise<boolean>;
  addStudentPhoto: (url: string) => void;
  removeStudentPhoto: (index: number) => void;

  // Resurslar (5-rasm: Onlayn kutubxona & Fakultet ilmiy elektron jurnali)
  resourceItems: ResourceItem[];
  addResourceItem: (item: Omit<ResourceItem, 'id'>) => void;
  updateResourceItem: (id: number, item: Partial<ResourceItem>) => void;
  deleteResourceItem: (id: number) => void;

  // Bosh sahifadagi ta'lim yo'nalishlari tugmalari (Study Pills)
  studyPillItems: StudyPillItem[];
  addStudyPillItem: (item: Omit<StudyPillItem, 'id'>) => void;
  updateStudyPillItem: (id: number, item: Partial<StudyPillItem>) => void;
  deleteStudyPillItem: (id: number) => void;
  resetStudyPillItems: () => void;

  // News
  news: NewsItem[];
  addNews: (item: Omit<NewsItem, 'id'>) => NewsItem;
  updateNews: (id: number, item: Partial<NewsItem>) => void;
  deleteNews: (id: number) => void;

  // Directions
  directions: StudyDirection[];
  addDirection: (item: Omit<StudyDirection, 'id'>) => void;
  updateDirection: (id: number, item: Partial<StudyDirection>) => void;
  deleteDirection: (id: number) => void;

  // Staff / Rectorate
  staff: StaffMember[];
  addStaff: (item: Omit<StaffMember, 'id'>) => void;
  updateStaff: (id: number, item: Partial<StaffMember>) => void;
  deleteStaff: (id: number) => void;

  // Partners
  partners: PartnerItem[];
  addPartner: (item: Omit<PartnerItem, 'id'>) => void;
  updatePartner: (id: number, item: Partial<PartnerItem>) => void;
  deletePartner: (id: number) => void;

  // Vacancies
  vacancies: VacancyItem[];
  addVacancy: (item: Omit<VacancyItem, 'id'>) => void;
  updateVacancy: (id: number, item: Partial<VacancyItem>) => void;
  deleteVacancy: (id: number) => void;

  // Centers & Departments (Markaz va bo'limlar - /departments)
  centers: OtdelItem[];
  addCenter: (item: Omit<OtdelItem, 'id'>) => void;
  updateCenter: (id: number, item: Partial<OtdelItem>) => void;
  deleteCenter: (id: number) => void;

  // Kafedralar (/department & /department/:id)
  kafedras: KafedraItem[];
  addKafedra: (item: Omit<KafedraItem, 'id'>) => void;
  updateKafedra: (id: number, item: Partial<KafedraItem>) => void;
  deleteKafedra: (id: number) => void;

  // Articles (Ilmiy maqolalar - /qqk)
  articles: ArticleItem[];
  addArticle: (item: Omit<ArticleItem, 'id'>) => void;
  updateArticle: (id: number, item: Partial<ArticleItem>) => void;
  deleteArticle: (id: number) => void;

  // Legal Documents (Ta'lim to'g'risidagi hujjatlar - /qoidalar)
  legalDocs: LegalDocItem[];
  addLegalDoc: (item: Omit<LegalDocItem, 'id'>) => void;
  updateLegalDoc: (id: number, item: Partial<LegalDocItem>) => void;
  deleteLegalDoc: (id: number) => void;

  // Navigation Sections / Faculty Tabs (Bo'lim qo'shish va olib tashlash)
  navSections: SiteNavSection[];
  addNavSection: (item: Omit<SiteNavSection, 'id'>) => SiteNavSection;
  updateNavSection: (id: number, item: Partial<SiteNavSection>) => void;
  deleteNavSection: (id: number) => void;

  // Section Pages Content
  sectionPages: Record<string, SectionPageContent>;
  updateSectionPage: (key: string, data: Partial<SectionPageContent>) => void;
  addSectionBlock: (sectionKey: string, block: Omit<RichBlockItem, 'id'>) => void;
  updateSectionBlock: (sectionKey: string, blockId: number, block: Partial<RichBlockItem>) => void;
  deleteSectionBlock: (sectionKey: string, blockId: number) => void;
  addSectionImage: (sectionKey: string, imageUrl: string) => void;
  removeSectionImage: (sectionKey: string, index: number) => void;

  // Plans 2030 (Rejalar - 2030)
  plans2030: Plan2030Item[];
  addPlan2030: (item: Omit<Plan2030Item, 'id'>) => void;
  updatePlan2030: (id: number, item: Partial<Plan2030Item>) => void;
  deletePlan2030: (id: number) => void;

  // Export / Import / Reset
  exportAllData: () => string;
  importAllData: (jsonStr: string) => boolean;
  resetAllToDefault: () => void;

  // Server Sync
  isSavingToServer: boolean;
  lastSavedAt: number | null;
  saveToServer: (section?: string, payload?: any) => Promise<boolean>;
}

const STORAGE_KEY = 'tdiutf_cms_state_v3';
const TIMESTAMPS_KEY = STORAGE_KEY + '_timestamps';
const ADMIN_TOKEN_KEY = 'tdiutf_admin_session_token';
const IDB_NAME = 'tdiutf_cms_db';
const IDB_STORE = 'cms_sections';

function getLocalTimestamps(): Record<string, number> {
  try {
    const raw = localStorage.getItem(TIMESTAMPS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') return parsed;
    }
  } catch {}
  return {};
}

function setLocalTimestamp(section: string, ts: number) {
  try {
    const current = getLocalTimestamps();
    current[section] = ts;
    localStorage.setItem(TIMESTAMPS_KEY, JSON.stringify(current));
  } catch {}
}

function openCMSDatabase(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function idbSetSection(section: string, value: any, updatedAt: number): Promise<void> {
  const db = await openCMSDatabase();
  if (!db) return;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put({ value, updatedAt }, section);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

async function idbGetAllSections(): Promise<Record<string, { value: any; updatedAt: number }>> {
  const db = await openCMSDatabase();
  if (!db) return {};
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const store = tx.objectStore(IDB_STORE);
      const result: Record<string, { value: any; updatedAt: number }> = {};
      const cursorReq = store.openCursor();
      cursorReq.onsuccess = () => {
        const cursor = cursorReq.result;
        if (cursor) {
          result[String(cursor.key)] = cursor.value;
          cursor.continue();
        } else {
          resolve(result);
        }
      };
      cursorReq.onerror = () => resolve({});
    } catch {
      resolve({});
    }
  });
}

async function idbClearAllSections(): Promise<void> {
  const db = await openCMSDatabase();
  if (!db) return;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

function safeSetStorage(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    try {
      localStorage.setItem(key, value);
    } catch {
      // IndexedDB and Cloud SQL PostgreSQL persist larger payloads
    }
  }
}

function normalizeTranslationsMap(
  raw: any
): Record<Language, Record<string, string>> {
  const merged = {
    uz: { ...defaultTranslations.uz, ...(raw?.uz || {}) },
    ru: { ...defaultTranslations.ru, ...(raw?.ru || {}) },
    en: { ...defaultTranslations.en, ...(raw?.en || {}) },
  };
  if (merged.uz.nav_university === 'Universitet') merged.uz.nav_university = 'Fakultet';
  if (merged.ru.nav_university === 'Университет') merged.ru.nav_university = 'Факультет';
  if (merged.en.nav_university === 'University') merged.en.nav_university = 'Faculty';
  if (merged.uz.nav_res_2 === 'Universitet ilmiy elektron jurnali') {
    merged.uz.nav_res_2 = 'Fakultet ilmiy elektron jurnali';
  }
  return merged;
}

export const CMSContext = createContext<CMSContextType | null>(null);

export const CMSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(false);
  const [isAuthReady, setIsAuthReady] = useState<boolean>(false);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const authTokenRef = useRef<string | null>(null);
  const [isLiveEditMode, setIsLiveEditMode] = useState<boolean>(false);

  // Core CMS state
  const [translations, setTranslations] = useState<Record<Language, Record<string, string>>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY + '_translations');
      if (saved) {
        return normalizeTranslationsMap(JSON.parse(saved));
      }
    } catch {}
    return defaultTranslations;
  });

  const [media, setMedia] = useState<SiteMediaConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY + '_media');
      if (saved) return normalizeMediaConfig(JSON.parse(saved));
    } catch {}
    return defaultMediaConfig;
  });

  const [news, setNews] = useState<NewsItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY + '_news');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {}
    return initialNews;
  });

  const [directions, setDirections] = useState<StudyDirection[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY + '_directions');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return normalizeDirections(parsed);
        }
      }
    } catch {}
    return combinedInitialDirections;
  });

  const sanitizeTeacherImg = (url?: string) => {
    if (
      !url ||
      url.includes('/media/otdellar/') ||
      url.includes('/media/rektorot/') ||
      url.includes('psixolog.e3d4d6908e9fd3e303de.jpg')
    ) {
      return '/static/media/newUn.53f14a762b728dfaa793.png';
    }
    return url;
  };

  const normalizeStaffList = (list: any[]): StaffMember[] => {
    if (!Array.isArray(list)) return [];
    return list.map((s: any, idx: number) => ({
      ...s,
      id: typeof s.id === 'number' && !Number.isNaN(s.id) ? s.id : idx + 1,
      image: sanitizeTeacherImg(s.image),
      phone: s.phone || s.cantact || '',
      cantact: s.cantact || s.phone || '',
      email: (s.email || 'info@tdiutf.uz').replace(/utu-ranch\.uz/gi, 'tdiutf.uz'),
      position_uz: s.position_uz || s.lavozim_uz || '',
      lavozim_uz: s.lavozim_uz || s.position_uz || '',
      reception_days_uz: s.reception_days_uz || s.uchrashuv_vaqti_uz || '',
      uchrashuv_vaqti_uz: s.uchrashuv_vaqti_uz || s.reception_days_uz || '',
    }));
  };

  const [staff, setStaff] = useState<StaffMember[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY + '_staff');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return normalizeStaffList(parsed);
        }
      }
    } catch {}
    return normalizeStaffList(initialRektorat as any[]);
  });

  const [partners, setPartners] = useState<PartnerItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY + '_partners');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {}
    return initialPartners;
  });

  const [vacancies, setVacancies] = useState<VacancyItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY + '_vacancies');
      if (saved) return JSON.parse(saved);
    } catch {}
    return initialVacanciesList;
  });

  const [centers, setCenters] = useState<OtdelItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY + '_centers');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map((c) => ({
            ...c,
            image: sanitizeTeacherImg(c.image),
            email: (c.email || 'info@tdiutf.uz').replace(/utu-ranch\.uz/gi, 'tdiutf.uz'),
          }));
        }
      }
    } catch {}
    return initialCentersList;
  });

  const [kafedras, setKafedras] = useState<KafedraItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY + '_kafedras');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map((k: any) => ({
            ...k,
            email: (k.email || 'info@tdiutf.uz').replace(/utu-ranch\.uz/gi, 'tdiutf.uz'),
          }));
        }
      }
    } catch {}
    return initialKafedrasList;
  });

  const [articles, setArticles] = useState<ArticleItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY + '_articles');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {}
    return initialMaqolalar as unknown as ArticleItem[];
  });

  const [legalDocs, setLegalDocs] = useState<LegalDocItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY + '_legalDocs');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {}
    return initialLegalDocsList;
  });

  const [navSections, setNavSections] = useState<SiteNavSection[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY + '_navSections');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return normalizeNavSections(parsed);
        }
      }
    } catch {}
    return initialNavSections;
  });

  const [sectionPages, setSectionPages] = useState<Record<string, SectionPageContent>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY + '_sectionPages');
      if (saved) return sanitizeSectionPages(JSON.parse(saved));
    } catch {}
    return defaultSectionPages;
  });

  const [plans2030, setPlans2030] = useState<Plan2030Item[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY + '_plans2030');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {}
    return initialPlans2030List;
  });

  const [isSavingToServer, setIsSavingToServer] = useState<boolean>(false);
  const [lastSavedAt, setLastSavedAt] = useState<number | null>(null);

  const mountedSectionsRef = useRef<Set<string>>(new Set());
  const skipNextSyncRef = useRef<Set<string>>(new Set());
  const pendingLocalPushRef = useRef<Array<{ section: string; value: any; ts: number }>>([]);

  const getAuthHeaders = async (): Promise<Record<string, string>> => {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (!authTokenRef.current) {
      try {
        const savedToken = localStorage.getItem(ADMIN_TOKEN_KEY);
        if (savedToken) {
          authTokenRef.current = savedToken;
        }
      } catch {}
    }
    if (authTokenRef.current) {
      headers.Authorization = `Bearer ${authTokenRef.current}`;
    }
    return headers;
  };

  // Sync to server function
  const saveToServer = async (section?: string, payload?: any, updatedAt?: number): Promise<boolean> => {
    const ts = updatedAt || Date.now();
    if (!section) {
      const allKeys = [
        'translations',
        'media',
        'news',
        'directions',
        'staff',
        'partners',
        'vacancies',
        'centers',
        'kafedras',
        'articles',
        'legalDocs',
        'navSections',
        'sectionPages',
        'plans2030',
      ];
      const stateMap: Record<string, any> = {
        translations,
        media,
        news,
        directions,
        staff,
        partners,
        vacancies,
        centers,
        kafedras,
        articles,
        legalDocs,
        navSections,
        sectionPages,
        plans2030,
      };
      allKeys.forEach((k) => {
        setLocalTimestamp(k, ts);
        safeSetStorage(STORAGE_KEY + '_' + k, JSON.stringify(stateMap[k]));
        idbSetSection(k, stateMap[k], ts);
      });
    }

    const headers = await getAuthHeaders();
    if (!headers.Authorization) {
      if (section && payload !== undefined) {
        pendingLocalPushRef.current.push({ section, value: payload, ts });
      }
      return false;
    }

    setIsSavingToServer(true);
    try {
      const body = section
        ? { section, payload, updatedAt: ts }
        : {
            updatedAt: ts,
            fullState: {
              translations,
              media,
              news,
              directions,
              staff,
              partners,
              vacancies,
              centers,
              kafedras,
              articles,
              legalDocs,
              navSections,
              sectionPages,
              plans2030,
            },
          };

      const res = await fetch('/api/cms/save', {
        method: 'POST',
        headers,
        body: JSON.stringify(body),
      });

      if (res.ok) {
        setLastSavedAt(Date.now());
        return true;
      }
    } catch (err) {
      console.error('Server save error:', err);
    } finally {
      setIsSavingToServer(false);
    }
    return false;
  };

  // Restore password session token on mount
  useEffect(() => {
    async function verifySavedSession() {
      try {
        const savedToken = localStorage.getItem(ADMIN_TOKEN_KEY);
        if (!savedToken) {
          setIsAdminLoggedIn(false);
          setAdminEmail(null);
          setIsAuthReady(true);
          return;
        }
        authTokenRef.current = savedToken;
        const res = await fetch('/api/auth/me', {
          headers: { Authorization: `Bearer ${savedToken}` },
        });
        if (res.ok) {
          const data = await res.json();
          if (data.user?.role === 'admin') {
            setIsAdminLoggedIn(true);
            setAdminEmail(data.user.email || 'admin@tdiutf.uz');
            setAuthError(null);
            if (pendingLocalPushRef.current.length > 0) {
              const itemsToFlush = [...pendingLocalPushRef.current];
              pendingLocalPushRef.current = [];
              for (const item of itemsToFlush) {
                await saveToServer(item.section, item.value, item.ts);
              }
            }
          } else {
            localStorage.removeItem(ADMIN_TOKEN_KEY);
            authTokenRef.current = null;
            setIsAdminLoggedIn(false);
            setAdminEmail(null);
          }
        } else {
          localStorage.removeItem(ADMIN_TOKEN_KEY);
          authTokenRef.current = null;
          setIsAdminLoggedIn(false);
          setAdminEmail(null);
        }
      } catch (err) {
        console.error('Session verification error:', err);
        setIsAdminLoggedIn(false);
      } finally {
        setIsAuthReady(true);
      }
    }
    verifySavedSession();
  }, []);

  // Helper to apply hydrated state from IndexedDB or Server without triggering a redundant save loop
  const applyHydratedSection = (section: string, rawVal: any, ts: number) => {
    skipNextSyncRef.current.add(section);
    if (ts > 0) {
      setLocalTimestamp(section, ts);
    }
    switch (section) {
      case 'translations': {
        const merged = normalizeTranslationsMap(rawVal);
        setTranslations(merged);
        safeSetStorage(STORAGE_KEY + '_translations', JSON.stringify(merged));
        idbSetSection('translations', merged, ts);
        break;
      }
      case 'media': {
        const merged = normalizeMediaConfig(rawVal);
        setMedia(merged);
        safeSetStorage(STORAGE_KEY + '_media', JSON.stringify(merged));
        idbSetSection('media', merged, ts);
        break;
      }
      case 'news':
        if (Array.isArray(rawVal) && rawVal.length > 0) {
          setNews(rawVal);
          safeSetStorage(STORAGE_KEY + '_news', JSON.stringify(rawVal));
          idbSetSection('news', rawVal, ts);
        }
        break;
      case 'directions':
        if (Array.isArray(rawVal) && rawVal.length > 0) {
          const norm = normalizeDirections(rawVal);
          setDirections(norm);
          safeSetStorage(STORAGE_KEY + '_directions', JSON.stringify(norm));
          idbSetSection('directions', norm, ts);
        }
        break;
      case 'staff':
        if (Array.isArray(rawVal) && rawVal.length > 0) {
          const norm = normalizeStaffList(rawVal);
          setStaff(norm);
          safeSetStorage(STORAGE_KEY + '_staff', JSON.stringify(norm));
          idbSetSection('staff', norm, ts);
        }
        break;
      case 'partners':
        if (Array.isArray(rawVal) && rawVal.length > 0) {
          setPartners(rawVal);
          safeSetStorage(STORAGE_KEY + '_partners', JSON.stringify(rawVal));
          idbSetSection('partners', rawVal, ts);
        }
        break;
      case 'vacancies':
        if (Array.isArray(rawVal)) {
          setVacancies(rawVal);
          safeSetStorage(STORAGE_KEY + '_vacancies', JSON.stringify(rawVal));
          idbSetSection('vacancies', rawVal, ts);
        }
        break;
      case 'centers':
        if (Array.isArray(rawVal) && rawVal.length > 0) {
          const norm = rawVal.map((c: any) => ({
            ...c,
            image: sanitizeTeacherImg(c.image),
            email: (c.email || 'info@tdiutf.uz').replace(/utu-ranch\.uz/gi, 'tdiutf.uz'),
          }));
          setCenters(norm);
          safeSetStorage(STORAGE_KEY + '_centers', JSON.stringify(norm));
          idbSetSection('centers', norm, ts);
        }
        break;
      case 'kafedras':
        if (Array.isArray(rawVal) && rawVal.length > 0) {
          const norm = rawVal.map((k: any) => ({
            ...k,
            email: (k.email || 'info@tdiutf.uz').replace(/utu-ranch\.uz/gi, 'tdiutf.uz'),
          }));
          setKafedras(norm);
          safeSetStorage(STORAGE_KEY + '_kafedras', JSON.stringify(norm));
          idbSetSection('kafedras', norm, ts);
        }
        break;
      case 'articles':
        if (Array.isArray(rawVal) && rawVal.length > 0) {
          setArticles(rawVal);
          safeSetStorage(STORAGE_KEY + '_articles', JSON.stringify(rawVal));
          idbSetSection('articles', rawVal, ts);
        }
        break;
      case 'legalDocs':
        if (Array.isArray(rawVal) && rawVal.length > 0) {
          setLegalDocs(rawVal);
          safeSetStorage(STORAGE_KEY + '_legalDocs', JSON.stringify(rawVal));
          idbSetSection('legalDocs', rawVal, ts);
        }
        break;
      case 'navSections':
        if (Array.isArray(rawVal) && rawVal.length > 0) {
          const norm = normalizeNavSections(rawVal);
          setNavSections(norm);
          safeSetStorage(STORAGE_KEY + '_navSections', JSON.stringify(norm));
          idbSetSection('navSections', norm, ts);
        }
        break;
      case 'sectionPages':
        if (rawVal && typeof rawVal === 'object') {
          const merged = sanitizeSectionPages(rawVal);
          setSectionPages(merged);
          safeSetStorage(STORAGE_KEY + '_sectionPages', JSON.stringify(merged));
          idbSetSection('sectionPages', merged, ts);
        }
        break;
      case 'plans2030':
        if (Array.isArray(rawVal) && rawVal.length > 0) {
          setPlans2030(rawVal);
          safeSetStorage(STORAGE_KEY + '_plans2030', JSON.stringify(rawVal));
          idbSetSection('plans2030', rawVal, ts);
        }
        break;
    }
  };

  // Hydrate from IndexedDB first, then reconcile with Server by timestamp
  useEffect(() => {
    async function hydrateAndSync() {
      const localTsMap = getLocalTimestamps();
      const idbData = await idbGetAllSections();
      const allSections = [
        'translations',
        'media',
        'news',
        'directions',
        'staff',
        'partners',
        'vacancies',
        'centers',
        'kafedras',
        'articles',
        'legalDocs',
        'navSections',
        'sectionPages',
        'plans2030',
      ];

      const clientValues: Record<string, any> = {};
      const clientTimestamps: Record<string, number> = { ...localTsMap };

      for (const sec of allSections) {
        const idbEntry = idbData[sec];
        const lsRaw = localStorage.getItem(STORAGE_KEY + '_' + sec);
        let lsVal: any = undefined;
        if (lsRaw) {
          try {
            lsVal = JSON.parse(lsRaw);
          } catch {}
        }

        const lsTs = localTsMap[sec] || (lsVal !== undefined ? 1 : 0);
        const idbTs = idbEntry?.updatedAt || (idbEntry?.value !== undefined ? 1 : 0);

        if (idbEntry && idbEntry.value !== undefined && idbTs >= lsTs) {
          clientValues[sec] = idbEntry.value;
          clientTimestamps[sec] = idbTs;
          applyHydratedSection(sec, idbEntry.value, idbTs);
        } else if (lsVal !== undefined) {
          clientValues[sec] = lsVal;
          clientTimestamps[sec] = lsTs;
          idbSetSection(sec, lsVal, lsTs);
        }
      }

      try {
        const res = await fetch('/api/cms/data');
        if (res.ok) {
          const json = await res.json();
          const d = json.data || {};
          const serverTsMap: Record<string, number> = d._sectionTimestamps || {};

          for (const sec of allSections) {
            const sVal = d[sec];
            const sTs = serverTsMap[sec] || 0;
            const cTs = clientTimestamps[sec] || 0;
            const cVal = clientValues[sec];

            if (cTs > sTs && cVal !== undefined) {
              saveToServer(sec, cVal, cTs);
            } else if (sVal !== undefined && (sTs > cTs || (cTs === 0 && cVal === undefined))) {
              applyHydratedSection(sec, sVal, sTs);
            }
          }
        }
      } catch (err) {
        console.warn('Server CMS fetch note (using local cache):', err);
      }
    }
    hydrateAndSync();
  }, []);

  const handleSectionChange = (section: string, value: any) => {
    if (!mountedSectionsRef.current.has(section)) {
      mountedSectionsRef.current.add(section);
      return;
    }
    if (skipNextSyncRef.current.has(section)) {
      skipNextSyncRef.current.delete(section);
      return;
    }
    const ts = Date.now();
    setLocalTimestamp(section, ts);
    safeSetStorage(STORAGE_KEY + '_' + section, JSON.stringify(value));
    idbSetSection(section, value, ts);
    if (section === 'translations') {
      window.dispatchEvent(new Event('utu_translations_updated'));
    }
    saveToServer(section, value, ts);
  };

  useEffect(() => {
    handleSectionChange('translations', translations);
  }, [translations]);

  useEffect(() => {
    handleSectionChange('media', media);
  }, [media]);

  useEffect(() => {
    handleSectionChange('news', news);
  }, [news]);

  useEffect(() => {
    handleSectionChange('directions', directions);
  }, [directions]);

  useEffect(() => {
    handleSectionChange('staff', staff);
  }, [staff]);

  useEffect(() => {
    handleSectionChange('partners', partners);
  }, [partners]);

  useEffect(() => {
    handleSectionChange('vacancies', vacancies);
  }, [vacancies]);

  useEffect(() => {
    handleSectionChange('centers', centers);
  }, [centers]);

  useEffect(() => {
    handleSectionChange('kafedras', kafedras);
  }, [kafedras]);

  useEffect(() => {
    handleSectionChange('articles', articles);
  }, [articles]);

  useEffect(() => {
    handleSectionChange('legalDocs', legalDocs);
  }, [legalDocs]);

  useEffect(() => {
    handleSectionChange('navSections', navSections);
  }, [navSections]);

  useEffect(() => {
    handleSectionChange('sectionPages', sectionPages);
  }, [sectionPages]);

  useEffect(() => {
    handleSectionChange('plans2030', plans2030);
  }, [plans2030]);

  // Password Authentication (backed by Cloud SQL PostgreSQL)
  const login = async (password: string): Promise<boolean> => {
    setAuthError(null);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok || !data.success || !data.token) {
        setAuthError(data.error || "Parol noto'g'ri! Iltimos, qaytadan urinib ko'ring.");
        return false;
      }
      authTokenRef.current = data.token;
      try {
        localStorage.setItem(ADMIN_TOKEN_KEY, data.token);
      } catch {}
      setIsAdminLoggedIn(true);
      setAdminEmail(data.user?.email || 'admin@tdiutf.uz');
      setAuthError(null);

      if (pendingLocalPushRef.current.length > 0) {
        const itemsToFlush = [...pendingLocalPushRef.current];
        pendingLocalPushRef.current = [];
        for (const item of itemsToFlush) {
          await saveToServer(item.section, item.value, item.ts);
        }
      }
      return true;
    } catch (err: any) {
      console.error('Password login failed:', err);
      setAuthError(err?.message || 'Serverga ulanishda xatolik yuz berdi.');
      return false;
    }
  };

  const loginWithGoogle = async (): Promise<boolean> => {
    return false;
  };

  const changePassword = async (
    currentPassword: string,
    newPassword: string
  ): Promise<{ ok: boolean; message: string }> => {
    try {
      const headers = await getAuthHeaders();
      const res = await fetch('/api/auth/change-password', {
        method: 'POST',
        headers,
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        return {
          ok: false,
          message: data.error || "Parolni yangilashda xatolik yuz berdi.",
        };
      }
      return {
        ok: true,
        message: data.message || "Parol muvaffaqiyatli yangilandi!",
      };
    } catch (err: any) {
      return {
        ok: false,
        message: err?.message || "Server bilan bog'lanishda xatolik yuz berdi.",
      };
    }
  };

  const logout = () => {
    authTokenRef.current = null;
    try {
      localStorage.removeItem(ADMIN_TOKEN_KEY);
    } catch {}
    setIsAdminLoggedIn(false);
    setAdminEmail(null);
    setIsLiveEditMode(false);
  };

  const toggleLiveEditMode = () => {
    setIsLiveEditMode((prev) => !prev);
  };

  // Translations
  const updateTranslation = (lang: Language, key: string, value: string) => {
    setTranslations((prev) => ({
      ...prev,
      [lang]: {
        ...prev[lang],
        [key]: value,
      },
    }));
  };

  const addTranslationKey = (key: string, uz: string, ru: string, en: string) => {
    setTranslations((prev) => ({
      uz: { ...prev.uz, [key]: uz },
      ru: { ...prev.ru, [key]: ru },
      en: { ...prev.en, [key]: en },
    }));
  };

  const deleteTranslationKey = (key: string) => {
    setTranslations((prev) => {
      const newUz = { ...prev.uz };
      const newRu = { ...prev.ru };
      const newEn = { ...prev.en };
      delete newUz[key];
      delete newRu[key];
      delete newEn[key];
      return { uz: newUz, ru: newRu, en: newEn };
    });
  };

  // Media
  const updateMediaField = (field: keyof SiteMediaConfig, value: any) => {
    setMedia((prev) => ({ ...prev, [field]: value }));
  };

  const updateMediaFields = async (fields: Partial<SiteMediaConfig>): Promise<boolean> => {
    const ts = Date.now();
    const nextMedia = normalizeMediaConfig({ ...media, ...fields });
    skipNextSyncRef.current.add('media');
    setMedia(nextMedia);
    setLocalTimestamp('media', ts);
    safeSetStorage(STORAGE_KEY + '_media', JSON.stringify(nextMedia));
    await idbSetSection('media', nextMedia, ts);
    return saveToServer('media', nextMedia, ts);
  };

  const addStudentPhoto = (url: string) => {
    setMedia((prev) => ({
      ...prev,
      studentPhotos: [url, ...prev.studentPhotos],
    }));
  };

  const removeStudentPhoto = (index: number) => {
    setMedia((prev) => ({
      ...prev,
      studentPhotos: prev.studentPhotos.filter((_, i) => i !== index),
    }));
  };

  // Resurslar (5-rasm) CRUD stored inside media.resourceItems
  const resourceItems = normalizeResourceItems(media.resourceItems);

  const addResourceItem = (item: Omit<ResourceItem, 'id'>) => {
    const newId = Date.now();
    const nextList = [...resourceItems, { ...item, id: newId }];
    setMedia((prev) => ({
      ...prev,
      resourceItems: nextList,
    }));
  };

  const updateResourceItem = (id: number, item: Partial<ResourceItem>) => {
    const nextList = resourceItems.map((r) => (r.id === id ? { ...r, ...item } : r));
    setMedia((prev) => ({
      ...prev,
      resourceItems: nextList,
    }));
  };

  const deleteResourceItem = (id: number) => {
    const nextList = resourceItems.filter((r) => r.id !== id);
    setMedia((prev) => ({
      ...prev,
      resourceItems: nextList,
    }));
  };

  // Bosh sahifadagi Ta'lim yo'nalishlari tugmalari (Study Pills) CRUD stored inside media.studyPillItems
  const studyPillItems = normalizeStudyPillItems(media.studyPillItems);

  const addStudyPillItem = (item: Omit<StudyPillItem, 'id'>) => {
    const newId = Date.now();
    const nextList = [...studyPillItems, { ...item, id: newId }];
    setMedia((prev) => ({
      ...prev,
      studyPillItems: nextList,
    }));
  };

  const updateStudyPillItem = (id: number, item: Partial<StudyPillItem>) => {
    const nextList = studyPillItems.map((p) => (p.id === id ? { ...p, ...item } : p));
    setMedia((prev) => ({
      ...prev,
      studyPillItems: nextList,
    }));
  };

  const deleteStudyPillItem = (id: number) => {
    const nextList = studyPillItems.filter((p) => p.id !== id);
    setMedia((prev) => ({
      ...prev,
      studyPillItems: nextList,
    }));
  };

  const resetStudyPillItems = () => {
    setMedia((prev) => ({
      ...prev,
      studyPillItems: initialStudyPillItems,
    }));
  };

  // News
  const addNews = (item: Omit<NewsItem, 'id'>): NewsItem => {
    const newId = Date.now();
    const newItem: NewsItem = { ...item, id: newId };
    setNews((prev) => [newItem, ...prev]);
    return newItem;
  };

  const updateNews = (id: number, item: Partial<NewsItem>) => {
    setNews((prev) => prev.map((n) => (n.id === id ? { ...n, ...item } : n)));
  };

  const deleteNews = (id: number) => {
    setNews((prev) => prev.filter((n) => n.id !== id));
  };

  // Directions
  const addDirection = (item: Omit<StudyDirection, 'id'>) => {
    const newId = Date.now();
    setDirections((prev) => [{ ...item, id: newId }, ...prev]);
  };

  const updateDirection = (id: number, item: Partial<StudyDirection>) => {
    setDirections((prev) => prev.map((d) => (d.id === id ? { ...d, ...item } : d)));
  };

  const deleteDirection = (id: number) => {
    setDirections((prev) => prev.filter((d) => d.id !== id));
  };

  // Staff
  const addStaff = (item: Omit<StaffMember, 'id'>) => {
    const newId = Date.now();
    const synced: StaffMember = {
      ...item,
      id: newId,
      phone: item.phone || item.cantact || '',
      cantact: item.cantact || item.phone || '',
      position_uz: item.position_uz || item.lavozim_uz || '',
      lavozim_uz: item.lavozim_uz || item.position_uz || '',
      reception_days_uz: item.reception_days_uz || item.uchrashuv_vaqti_uz || '',
      uchrashuv_vaqti_uz: item.uchrashuv_vaqti_uz || item.reception_days_uz || '',
    };
    setStaff((prev) => [synced, ...prev]);
  };

  const updateStaff = (id: number, item: Partial<StaffMember>) => {
    setStaff((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s;
        const merged = { ...s, ...item };
        const phoneVal =
          item.phone !== undefined
            ? item.phone
            : item.cantact !== undefined
              ? item.cantact
              : merged.phone || merged.cantact || '';
        const posUz =
          item.position_uz !== undefined
            ? item.position_uz
            : item.lavozim_uz !== undefined
              ? item.lavozim_uz
              : merged.position_uz || merged.lavozim_uz || '';
        const recUz =
          item.reception_days_uz !== undefined
            ? item.reception_days_uz
            : item.uchrashuv_vaqti_uz !== undefined
              ? item.uchrashuv_vaqti_uz
              : merged.reception_days_uz || merged.uchrashuv_vaqti_uz || '';
        return {
          ...merged,
          phone: phoneVal,
          cantact: phoneVal,
          position_uz: posUz,
          lavozim_uz: posUz,
          reception_days_uz: recUz,
          uchrashuv_vaqti_uz: recUz,
        };
      })
    );
  };

  const deleteStaff = (id: number) => {
    setStaff((prev) => prev.filter((s) => s.id !== id));
  };

  // Partners
  const addPartner = (item: Omit<PartnerItem, 'id'>) => {
    const newId = Date.now();
    setPartners((prev) => [{ ...item, id: newId }, ...prev]);
  };

  const updatePartner = (id: number, item: Partial<PartnerItem>) => {
    setPartners((prev) => prev.map((p) => (p.id === id ? { ...p, ...item } : p)));
  };

  const deletePartner = (id: number) => {
    setPartners((prev) => prev.filter((p) => p.id !== id));
  };

  // Vacancies
  const addVacancy = (item: Omit<VacancyItem, 'id'>) => {
    const newId = Date.now();
    setVacancies((prev) => [{ ...item, id: newId }, ...prev]);
  };

  const updateVacancy = (id: number, item: Partial<VacancyItem>) => {
    setVacancies((prev) => prev.map((v) => (v.id === id ? { ...v, ...item } : v)));
  };

  const deleteVacancy = (id: number) => {
    setVacancies((prev) => prev.filter((v) => v.id !== id));
  };

  // Centers (Markaz va bo'limlar)
  const addCenter = (item: Omit<OtdelItem, 'id'>) => {
    const newId = Date.now();
    setCenters((prev) => [...prev, { ...item, id: newId }]);
  };

  const updateCenter = (id: number, item: Partial<OtdelItem>) => {
    setCenters((prev) => prev.map((c) => (c.id === id ? { ...c, ...item } : c)));
  };

  const deleteCenter = (id: number) => {
    setCenters((prev) => prev.filter((c) => c.id !== id));
  };

  // Kafedralar
  const addKafedra = (item: Omit<KafedraItem, 'id'>) => {
    const newId = Date.now();
    setKafedras((prev) => [...prev, { ...item, id: newId }]);
  };

  const updateKafedra = (id: number, item: Partial<KafedraItem>) => {
    setKafedras((prev) => prev.map((k) => (k.id === id ? { ...k, ...item } : k)));
  };

  const deleteKafedra = (id: number) => {
    setKafedras((prev) => prev.filter((k) => k.id !== id));
  };

  // Articles (Maqolalar)
  const addArticle = (item: Omit<ArticleItem, 'id'>) => {
    const newId = Date.now();
    setArticles((prev) => [{ ...item, id: newId }, ...prev]);
  };

  const updateArticle = (id: number, item: Partial<ArticleItem>) => {
    setArticles((prev) => prev.map((a) => (a.id === id ? { ...a, ...item } : a)));
  };

  const deleteArticle = (id: number) => {
    setArticles((prev) => prev.filter((a) => a.id !== id));
  };

  // Legal Documents (Ta'lim to'g'risidagi hujjatlar)
  const addLegalDoc = (item: Omit<LegalDocItem, 'id'>) => {
    const newId = Date.now();
    setLegalDocs((prev) => [...prev, { ...item, id: newId }]);
  };

  const updateLegalDoc = (id: number, item: Partial<LegalDocItem>) => {
    setLegalDocs((prev) => prev.map((d) => (d.id === id ? { ...d, ...item } : d)));
  };

  const deleteLegalDoc = (id: number) => {
    setLegalDocs((prev) => prev.filter((d) => d.id !== id));
  };

  // Navigation Sections
  const addNavSection = (item: Omit<SiteNavSection, 'id'>): SiteNavSection => {
    const newId = Date.now();
    const newSection: SiteNavSection = { ...item, id: newId };
    setNavSections((prev) => [...prev, newSection]);
    setSectionPages((prev) => {
      if (prev[item.key]) return prev;
      return {
        ...prev,
        [item.key]: {
          key: item.key,
          title_uz: item.name_uz,
          title_ru: item.name_ru || item.name_uz,
          title_en: item.name_en || item.name_uz,
          blocks: [
            {
              id: Date.now() + 1,
              title_uz: item.name_uz,
              title_ru: item.name_ru || item.name_uz,
              title_en: item.name_en || item.name_uz,
              desc_uz: `<p>${item.name_uz} bo'limi ma'lumotlari.</p>`,
              desc_ru: `<p>${item.name_ru || item.name_uz}</p>`,
              desc_en: `<p>${item.name_en || item.name_uz}</p>`,
            },
          ],
          images: [],
        },
      };
    });
    return newSection;
  };

  const updateNavSection = (id: number, item: Partial<SiteNavSection>) => {
    setNavSections((prev) => prev.map((s) => (s.id === id ? { ...s, ...item } : s)));
  };

  const deleteNavSection = (id: number) => {
    setNavSections((prev) => prev.filter((s) => s.id !== id));
  };

  // Section Pages Content CRUD
  const updateSectionPage = (key: string, data: Partial<SectionPageContent>) => {
    setSectionPages((prev) => ({
      ...prev,
      [key]: {
        ...(prev[key] || {
          key,
          title_uz: '',
          title_ru: '',
          title_en: '',
          blocks: [],
          images: [],
        }),
        ...data,
      },
    }));
  };

  const addSectionBlock = (sectionKey: string, block: Omit<RichBlockItem, 'id'>) => {
    const newId = Date.now();
    setSectionPages((prev) => {
      const page = prev[sectionKey] || {
        key: sectionKey,
        title_uz: '',
        title_ru: '',
        title_en: '',
        blocks: [],
        images: [],
      };
      return {
        ...prev,
        [sectionKey]: {
          ...page,
          blocks: [...page.blocks, { ...block, id: newId }],
        },
      };
    });
  };

  const updateSectionBlock = (sectionKey: string, blockId: number, block: Partial<RichBlockItem>) => {
    setSectionPages((prev) => {
      const page = prev[sectionKey];
      if (!page) return prev;
      return {
        ...prev,
        [sectionKey]: {
          ...page,
          blocks: page.blocks.map((b) => (b.id === blockId ? { ...b, ...block } : b)),
        },
      };
    });
  };

  const deleteSectionBlock = (sectionKey: string, blockId: number) => {
    setSectionPages((prev) => {
      const page = prev[sectionKey];
      if (!page) return prev;
      return {
        ...prev,
        [sectionKey]: {
          ...page,
          blocks: page.blocks.filter((b) => b.id !== blockId),
        },
      };
    });
  };

  const addSectionImage = (sectionKey: string, imageUrl: string) => {
    setSectionPages((prev) => {
      const page = prev[sectionKey] || {
        key: sectionKey,
        title_uz: '',
        title_ru: '',
        title_en: '',
        blocks: [],
        images: [],
      };
      return {
        ...prev,
        [sectionKey]: {
          ...page,
          images: [...page.images, imageUrl],
        },
      };
    });
  };

  const removeSectionImage = (sectionKey: string, index: number) => {
    setSectionPages((prev) => {
      const page = prev[sectionKey];
      if (!page) return prev;
      return {
        ...prev,
        [sectionKey]: {
          ...page,
          images: page.images.filter((_, idx) => idx !== index),
        },
      };
    });
  };

  // Plans 2030
  const addPlan2030 = (item: Omit<Plan2030Item, 'id'>) => {
    setPlans2030((prev) => [...prev, { ...item, id: Date.now() }]);
  };

  const updatePlan2030 = (id: number, updated: Partial<Plan2030Item>) => {
    setPlans2030((prev) => prev.map((p) => (p.id === id ? { ...p, ...updated } : p)));
  };

  const deletePlan2030 = (id: number) => {
    setPlans2030((prev) => prev.filter((p) => p.id !== id));
  };

  // Backup & Reset
  const exportAllData = () => {
    const fullBackup = {
      version: 3,
      exportedAt: new Date().toISOString(),
      translations,
      media,
      news,
      directions,
      staff,
      partners,
      vacancies,
      centers,
      kafedras,
      articles,
      legalDocs,
      navSections,
      sectionPages,
      plans2030,
    };
    return JSON.stringify(fullBackup, null, 2);
  };

  const importAllData = (jsonStr: string): boolean => {
    try {
      const data = JSON.parse(jsonStr);
      if (data.translations) setTranslations(normalizeTranslationsMap(data.translations));
      if (data.media) setMedia(normalizeMediaConfig(data.media));
      if (data.news) setNews(data.news);
      if (data.directions) setDirections(normalizeDirections(data.directions));
      if (data.staff) setStaff(normalizeStaffList(data.staff));
      if (data.partners) setPartners(data.partners);
      if (data.vacancies) setVacancies(data.vacancies);
      if (data.centers) setCenters(data.centers);
      if (data.kafedras) setKafedras(data.kafedras);
      if (data.articles) setArticles(data.articles);
      if (data.legalDocs) setLegalDocs(data.legalDocs);
      if (data.navSections) setNavSections(normalizeNavSections(data.navSections));
      if (data.sectionPages) setSectionPages(sanitizeSectionPages(data.sectionPages));
      if (data.plans2030) setPlans2030(data.plans2030);
      return true;
    } catch (e) {
      console.error('Import error:', e);
      return false;
    }
  };

  const resetAllToDefault = () => {
    idbClearAllSections();
    localStorage.removeItem(TIMESTAMPS_KEY);
    localStorage.removeItem(STORAGE_KEY + '_translations');
    localStorage.removeItem(STORAGE_KEY + '_media');
    localStorage.removeItem(STORAGE_KEY + '_news');
    localStorage.removeItem(STORAGE_KEY + '_directions');
    localStorage.removeItem(STORAGE_KEY + '_staff');
    localStorage.removeItem(STORAGE_KEY + '_partners');
    localStorage.removeItem(STORAGE_KEY + '_vacancies');
    localStorage.removeItem(STORAGE_KEY + '_centers');
    localStorage.removeItem(STORAGE_KEY + '_kafedras');
    localStorage.removeItem(STORAGE_KEY + '_articles');
    localStorage.removeItem(STORAGE_KEY + '_legalDocs');
    localStorage.removeItem(STORAGE_KEY + '_navSections');
    localStorage.removeItem(STORAGE_KEY + '_sectionPages');
    localStorage.removeItem(STORAGE_KEY + '_plans2030');
    setTranslations(defaultTranslations);
    setMedia(defaultMediaConfig);
    setNews(initialNews);
    setDirections(combinedInitialDirections);
    setStaff(normalizeStaffList(initialRektorat as any[]));
    setPartners(initialPartners);
    setVacancies(initialVacanciesList);
    setCenters(initialCentersList);
    setKafedras(initialKafedrasList);
    setArticles(initialMaqolalar as unknown as ArticleItem[]);
    setLegalDocs(initialLegalDocsList);
    setNavSections(initialNavSections);
    setSectionPages(defaultSectionPages);
    setPlans2030(initialPlans2030List);
  };

  return (
    <CMSContext.Provider
      value={{
        isAdminLoggedIn,
        isAuthReady,
        adminEmail,
        authError,
        loginWithGoogle,
        getAuthHeaders,
        login,
        changePassword,
        logout,
        isLiveEditMode,
        toggleLiveEditMode,
        translations,
        updateTranslation,
        addTranslationKey,
        deleteTranslationKey,
        media,
        updateMediaField,
        updateMediaFields,
        addStudentPhoto,
        removeStudentPhoto,
        resourceItems,
        addResourceItem,
        updateResourceItem,
        deleteResourceItem,
        studyPillItems,
        addStudyPillItem,
        updateStudyPillItem,
        deleteStudyPillItem,
        resetStudyPillItems,
        news,
        addNews,
        updateNews,
        deleteNews,
        directions,
        addDirection,
        updateDirection,
        deleteDirection,
        staff,
        addStaff,
        updateStaff,
        deleteStaff,
        partners,
        addPartner,
        updatePartner,
        deletePartner,
        vacancies,
        addVacancy,
        updateVacancy,
        deleteVacancy,
        centers,
        addCenter,
        updateCenter,
        deleteCenter,
        kafedras,
        addKafedra,
        updateKafedra,
        deleteKafedra,
        articles,
        addArticle,
        updateArticle,
        deleteArticle,
        legalDocs,
        addLegalDoc,
        updateLegalDoc,
        deleteLegalDoc,
        navSections,
        addNavSection,
        updateNavSection,
        deleteNavSection,
        sectionPages,
        updateSectionPage,
        addSectionBlock,
        updateSectionBlock,
        deleteSectionBlock,
        addSectionImage,
        removeSectionImage,
        plans2030,
        addPlan2030,
        updatePlan2030,
        deletePlan2030,
        exportAllData,
        importAllData,
        resetAllToDefault,
        isSavingToServer,
        lastSavedAt,
        saveToServer,
      }}
    >
      {children}
    </CMSContext.Provider>
  );
};

export const useCMS = () => {
  const context = useContext(CMSContext);
  if (!context) {
    throw new Error('useCMS must be used within a CMSProvider');
  }
  return context;
};
