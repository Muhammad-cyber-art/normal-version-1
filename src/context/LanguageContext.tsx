import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language } from '../types';
import { CMSContext } from './CMSContext';

interface LanguageContextType {
  leng: Language;
  setLeng: (lang: Language) => void;
  t: (key: string) => string;
}

export const LanguageContext = createContext<LanguageContextType>({
  leng: 'uz',
  setLeng: () => {},
  t: (key: string) => key,
});

export const useLanguage = () => useContext(LanguageContext);

export const translations: Record<Language, Record<string, string>> = {
  uz: {
    university: "Fakultet",
    about: "Fakultet haqida",
    departments: "Kafedralar",
    centers: "Markaz va bo'limlar",
    rectorate: "Rahbariyat",
    rules: "Fakultet ichki mehnat tartib qoidalari",
    ethics: "Fakultet odob-axloq qoidalari",
    charter: "Fakultet nizomi",
    abutrient: "Abituriyent",
    fullTime: "Kunduzgi ta'lim yo'nalishlari",
    fullTimeCourse: "Kunduzgi ta'lim yo'nalishlari nomi (o'qish muddati 4 yil)",
    correspondence: "Sirtqi ta'lim yo'nalishlari",
    onlineAdmission: "Onlayn ariza topshirish",
    master: "Magistratura",
    library: "Onlayn kutubxona",
    jurnal: "Fakultet ilmiy elektron jurnali",
    weHave: "Bizda",
    teachers: "Professional o'qituvchilar",
    popularFields: "Talabgor yo'nalishlar",
    coolStudents: "Ajoyib talabalar",
    studentLife: "Talabalar hayoti",
    onlineAdmissionTitle: "Hujjatlarni onlayn topshirish",
    onlineAdmissionPrompt: "Fakultetga kirishga tayyormisiz? Hoziroq shaklni to'ldiring va oliy ta'limga sayohatingizni boshlang.",
    submissionDocuments: "Hujjatlarni topshirish",
    resources: "Resurslar",
    eLibrary: "Onlayn kutubxona",
    fieldsOfStudy: "TA'LIM YO'NALISHLARI",
    moreNews: "Ko'proq yangiliklar",
    details: "Batafsil",
    newCampusDevelopment: "Yangi o'quv binolari va yotoqxonalarni barpo etish. Talabalarning o'qish va yashash sharoitlarini yaxshilash maqsadida kampusni kengaytirish.",
    sportsInfrastructure: "Sport infratuzilmasini rivojlantirish. O'quvchilarning jismoniy rivojlanishiga ko'maklashish maqsadida zamonaviy sport majmualari va maydonchalari barpo etilmoqda.",
    advancedTechLearning: "Ta'limning ilg'or texnologiyalarini joriy etish. Innovatsion ta'lim dasturlarini yaratish uchun zamonaviy axborot texnologiyalaridan foydalanish.",
    internationalCooperation: "Xalqaro hamkorlikni kengaytirish. Dunyoning yetakchi oliy ta'lim muassasalari bilan almashinuv va qo'shma ta'lim dasturlari sonini ko'paytirish.",
    partners: "Bizning hamkorlar",
    news: "Yangiliklar",
    publicEvents: "Ommaviy tadbirlar",
    internationalRelations: "Xalqaro munosabatlar",
    loginToAccess: "Ko'rish uchun tizimga kiring",
    login: "Kirish",
    publicServices: "Jamoat xizmatlari",
    dormitoryTTJ: "Talabalar turar joyi",
    womenCommittee: "Xotin-qizlar masalalari",
    youngPsychClub: "Yosh psixologlar klubi",
    structure: "Fakultet tashkiliy tuzilmasi",
    documents: "Ta'lim to'g'risidagi hujjatlar",
    vacancies: "Vakansiyalar",
    announcements: "E'lonlar",
    articles: "Maqolalar",
    conference: "Konferensiya",
    international: "Xalqaro hamkorlik",
    surveys: "So'rovnomalar",
    contact: "Aloqa",
    workingDays: "Ish kunlari:",
    monSat: "Dushanba - Shanba: 9:00 - 18:00",
    sunday: "Yakshanba: dam olish kuni",
    address: "Qoraqalpog'iston Respublikasi, To'rtko'l tumani",
    phone: "(62) 227 77 72",
    email: "info@tdiutf.uz"
  },
  ru: {
    university: "Факультет",
    about: "О факультете",
    departments: "Кафедры",
    centers: "Центры и Отделы",
    rectorate: "Руководство",
    rules: "Кодекс внутреннего трудового порядка факультета",
    ethics: "Кодекс поведения",
    charter: "Устав факультета",
    abutrient: "Абитуриент",
    fullTime: "Очное направление образования",
    fullTimeCourse: "Название курсов очного обучения (срок обучения 4 года)",
    correspondence: "Заочное направление образования",
    onlineAdmission: "Онлайн подача документов",
    master: "Магистратура",
    library: "Онлайн библиотека",
    jurnal: "Научный электронный журнал факультета",
    weHave: "У нас",
    teachers: "Профессиональных Учителей",
    popularFields: "Востребованных Направлений",
    coolStudents: "Крутых Студентов",
    studentLife: "Жизнь студентов",
    onlineAdmissionTitle: "Онлайн подача документов",
    onlineAdmissionPrompt: "Готовитесь к поступлению на факультет? Заполните форму прямо сейчас и начните свой путь к высшему образованию.",
    submissionDocuments: "Подача документов",
    resources: "Ресурсы",
    eLibrary: "Онлайн библиотека",
    fieldsOfStudy: "НАПРАВЛЕНИЯ ОБУЧЕНИЯ",
    moreNews: "Больше новостей",
    details: "Подробно",
    newCampusDevelopment: "Создание новых учебных корпусов и общежитий. Расширение кампуса для улучшения условий обучения и проживания студентов.",
    sportsInfrastructure: "Развитие спортивной инфраструктуры. Построение современных спортивных комплексов и площадок для содействия физическому развитию студентов.",
    advancedTechLearning: "Внедрение передовых технологий обучения. Использование современных информационных технологий для создания инновационных образовательных программ.",
    internationalCooperation: "Расширение международного сотрудничества. Увеличение числа программ обмена и двойных дипломов с ведущими мировыми вузами.",
    partners: "Наши Партнеры",
    news: "Новости",
    publicEvents: "Публичные мероприятия",
    internationalRelations: "Международные отношения",
    loginToAccess: "Войдите в систему для доступа",
    login: "Войти",
    publicServices: "Общественные услуги",
    dormitoryTTJ: "Студенческое общежитие",
    womenCommittee: "Комитет женщин",
    youngPsychClub: "Клуб молодых психологов",
    structure: "Структура факультета",
    documents: "Документы об образовании",
    vacancies: "Вакансии",
    announcements: "Объявления",
    articles: "Статьи",
    conference: "Конференция",
    international: "Международное сотрудничество",
    surveys: "Опросы",
    contact: "Связаться",
    workingDays: "Рабочие дни:",
    monSat: "Понедельник - Суббота: 9:00 - 18:00",
    sunday: "Воскресенье: Выходной",
    address: "Республика Каракалпакстан, Турткульский район",
    phone: "(62) 227 77 72",
    email: "info@tdiutf.uz"
  },
  en: {
    university: "Faculty",
    about: "About Faculty",
    departments: "Departments",
    centers: "Centers and other departments",
    rectorate: "Administration",
    rules: "INTERNAL LABOR RULES",
    ethics: "Code of Ethics",
    charter: "Faculty charter",
    abutrient: "Applicant",
    fullTime: "Full-time education programs",
    fullTimeCourse: "Name of full-time courses (4 years of study)",
    correspondence: "Correspondence education programs",
    onlineAdmission: "Online admission",
    master: "Master's degree",
    library: "Online library",
    jurnal: "Faculty scientific e-journal",
    weHave: "We have",
    teachers: "Professional teachers",
    popularFields: "Popular areas of study",
    coolStudents: "Cool Students",
    studentLife: "Students' life",
    onlineAdmissionTitle: "Online submission of documents",
    onlineAdmissionPrompt: "Are you preparing to enter the faculty? Fill out the form now and start your journey to higher education.",
    submissionDocuments: "Submission of documents",
    resources: "Resources",
    eLibrary: "Online library",
    fieldsOfStudy: "FIELDS OF STUDY",
    moreNews: "More news",
    details: "More detail",
    newCampusDevelopment: "Creation of new academic buildings and dormitories. Expansion of the campus to improve the conditions for students to study and live.",
    sportsInfrastructure: "Development of sports infrastructure. Construction of modern sports complexes and grounds to promote physical development of students.",
    advancedTechLearning: "Implementation of advanced learning technologies. Using modern information technologies to create innovative educational programs.",
    internationalCooperation: "Expansion of international cooperation. Increase in the number of exchange programs and double degrees with leading world universities.",
    partners: "Our Partners",
    news: "News",
    publicEvents: "Public events",
    internationalRelations: "International relations",
    loginToAccess: "Log in to the system for access",
    login: "Log In",
    publicServices: "Public Services",
    dormitoryTTJ: "Student Dormitory",
    womenCommittee: "Women's Committee",
    youngPsychClub: "Young Psychologists Club",
    structure: "Structure of the Faculty",
    documents: "Educational documents",
    vacancies: "Vacancies",
    announcements: "Announcements",
    articles: "Articles",
    conference: "Conference",
    international: "International Cooperation",
    surveys: "Surveys",
    contact: "Contact",
    workingDays: "Working days:",
    monSat: "Monday - Saturday: 9:00 - 18:00",
    sunday: "Sunday: Rest day",
    address: "Republic of Karakalpakstan, Turtkul district",
    phone: "(62) 227 77 72",
    email: "info@tdiutf.uz"
  }
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const cms = useContext(CMSContext);

  const [leng, setLengState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('tdiutf_lang') as Language;
      return saved === 'ru' || saved === 'en' ? saved : 'uz';
    } catch {
      return 'uz';
    }
  });

  const [localTranslations, setLocalTranslations] = useState<Record<Language, Record<string, string>>>(() => {
    try {
      const saved = localStorage.getItem('tdiutf_cms_state_v3_translations');
      if (saved) return JSON.parse(saved);
    } catch {}
    return translations;
  });

  useEffect(() => {
    const handleStorage = () => {
      try {
        const saved = localStorage.getItem('tdiutf_cms_state_v3_translations');
        if (saved) {
          setLocalTranslations(JSON.parse(saved));
        }
      } catch {}
    };
    window.addEventListener('storage', handleStorage);
    window.addEventListener('tdiutf_translations_updated', handleStorage);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('tdiutf_translations_updated', handleStorage);
    };
  }, []);

  const activeTranslations = cms?.translations || localTranslations;

  const setLeng = (newLang: Language) => {
    setLengState(newLang);
    try {
      localStorage.setItem('tdiutf_lang', newLang);
    } catch {}
  };

  const t = (key: string): string => {
    const val =
      activeTranslations[leng]?.[key] ||
      translations[leng]?.[key] ||
      activeTranslations.uz?.[key] ||
      translations.uz[key] ||
      key;
    if (key === 'university') {
      if (val === 'Universitet') return 'Fakultet';
      if (val === 'Университет') return 'Факультет';
      if (val === 'University') return 'Faculty';
    }
    return val;
  };

  return (
    <LanguageContext.Provider value={{ leng, setLeng, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
