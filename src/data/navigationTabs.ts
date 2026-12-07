import { TabButton } from '../components/TabsHeader';

export const universityTabs: TabButton[] = [
  {
    id: 1,
    name_uz: "Fakultet haqida",
    name_ru: "О факультете",
    name_en: "About Faculty",
    link: "/about"
  },
  {
    id: 2,
    name_uz: "Kafedralar",
    name_ru: "Кафедры",
    name_en: "Departments",
    link: "/department"
  },
  {
    id: 3,
    name_uz: "Markaz va bo‘limlar",
    name_ru: "Центры и Отделы",
    name_en: "Centers and departments",
    link: "/departments"
  },
  {
    id: 4,
    name_uz: "Dekانات / Rahbariyat",
    name_ru: "Руководство",
    name_en: "Administration",
    link: "/rektorat"
  },
  {
    id: 5,
    name_uz: "Fakultet ichki mehnat tartib qoidalari",
    name_ru: "Кодекс внутреннего трудового порядка",
    name_en: "Internal Labor Rules",
    link: "/rules"
  },
  {
    id: 6,
    name_uz: "Fakultet odob-axloq qoidalari",
    name_ru: "Кодекс поведения",
    name_en: "Code of Ethics",
    link: "/rulesEtika"
  },
  {
    id: 7,
    name_uz: "Fakultet nizomi",
    name_ru: "Устав факультета",
    name_en: "Faculty Charter",
    link: "/regulation"
  },
  {
    id: 8,
    name_uz: "Fakultet tashkiliy tuzilmasi",
    name_ru: "Структура факультета",
    name_en: "Faculty Structure",
    link: "/tashkiliytuzilmasi"
  },
  {
    id: 9,
    name_uz: "Ta’lim to‘g‘risidagi hujjatlar",
    name_ru: "Документы об образовании",
    name_en: "Educational Documents",
    link: "/qoidalar"
  },
  {
    id: 10,
    name_uz: "Vakansiyalar",
    name_ru: "Вакансии",
    name_en: "Vacancies",
    link: "/Vacancies"
  }
];

export const studyTabs: TabButton[] = [
  {
    id: 1,
    name_uz: "Kunduzgi ta’lim yo‘nalishlari",
    name_ru: "Очное направление образования",
    name_en: "Full-time education programs",
    link: "/kunduzgi"
  },
  {
    id: 2,
    name_uz: "Sirtqi ta’lim yo‘nalishlari",
    name_ru: "Заочное направление образования",
    name_en: "Correspondence education programs",
    link: "/sirtqi"
  },
  {
    id: 3,
    name_uz: "Magistratura",
    name_ru: "Магистратура",
    name_en: "Master's degree",
    link: "/magistratura"
  }
];

export const newsTabs: TabButton[] = [
  {
    id: 1,
    name_uz: "Barcha yangiliklar",
    name_ru: "Все новости",
    name_en: "All News",
    link: "/newsAll"
  },
  {
    id: 2,
    name_uz: "Ommaviy tadbirlar",
    name_ru: "Публичные мероприятия",
    name_en: "Public Events",
    link: "/publicNews"
  },
  {
    id: 3,
    name_uz: "Fakultet",
    name_ru: "Факультет",
    name_en: "Faculty",
    link: "/newsUnversity"
  },
  {
    id: 4,
    name_uz: "Xalqaro munosabatlar",
    name_ru: "Международные отношения",
    name_en: "International Relations",
    link: "/xalqaroNews"
  }
];
