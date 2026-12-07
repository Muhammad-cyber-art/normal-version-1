import { NewsItem, PartnerItem } from '../types';
import { yangiliklar, hamkorlar } from './initialData';

export const initialNews: NewsItem[] = (yangiliklar.results as any[]).map((item) => ({
  id: item.id,
  title_uz: item.title_uz || '',
  title_ru: item.title_ru || '',
  title_en: item.title_en || '',
  desc_uz: item.desc_uz || '',
  desc_ru: item.desc_ru || '',
  desc_en: item.desc_en || '',
  image: item.image || '',
  views: item.views || 0,
  created_at: item.created_at || '',
}));

export const initialPartners: PartnerItem[] = (hamkorlar as any[]).map((p) => ({
  id: p.id,
  name: p.url_link || `Partner ${p.id}`,
  image: p.image,
  url_link: p.url_link,
}));

export interface StudyPill {
  code: string | null;
  uz: string;
  ru: string;
  en: string;
  icon?: string;
}

export const studyPills: StudyPill[][] = [
  [
    { code: '603.01', uz: 'Iqtisodiyot', ru: 'Экономика', en: 'Economy', icon: '/static/media/marketingIcon.49b05b4c0777681d90de0f1ac1da2053.svg' },
    { code: '6041030', uz: 'Buxgalteriya hisobi', ru: 'Бухгалтерский учёт', en: 'Accounting', icon: '/static/media/money.3aa5be4ba28f9e70b241d75001b16f4f.svg' },
    { code: '60310300', uz: 'Menejment', ru: 'Менеджмент', en: 'Management', icon: '/static/media/manageUser.b24294bd5127574789e5b0deccaa48e6.svg' },
    { code: '603.02', uz: 'Marketing', ru: 'Маркетинг', en: 'Marketing', icon: '/static/media/marketingIcon.49b05b4c0777681d90de0f1ac1da2053.svg' },
    { code: null, uz: "Filologiya va tillarni o'qitish", ru: 'Филология и обучение языкам', en: 'Philology and Teaching Languages', icon: '/static/media/menuBook.429b233c683352037094a9d1f29c7a75.svg' },
  ],
  [
    { code: null, uz: "Maktabgacha ta'lim", ru: 'Дошкольное образование', en: 'Preschool education', icon: '/static/media/menuBook.429b233c683352037094a9d1f29c7a75.svg' },
    { code: null, uz: 'Matematika', ru: 'Математика', en: 'Mathematics', icon: '/static/media/miyaIcon.da1e80904040ba37d81ddc5419beeb3e.svg' },
    { code: null, uz: 'Kompyuter injiniringi', ru: 'Компьютерная инженерия', en: 'Computer engineering', icon: '/static/media/masterSet.615b63fe77f1a8e1d571e38d1ed033b5.svg' },
  ],
  [
    { code: null, uz: 'Kiberxavfsizlik injiniringi', ru: 'Инженерия кибербезопасности', en: 'Cyber Security engineering', icon: '/static/media/setIcon.d660b56e0aea3ae45f3aaa67babedb24.svg' },
    { code: null, uz: 'Texnologik mashinalar va jihozlar', ru: 'Технологические машины и оборудование', en: 'Technological machines and equipment', icon: '/static/media/masterSet.615b63fe77f1a8e1d571e38d1ed033b5.svg' },
  ],
  [
    { code: null, uz: 'Davolash ishi', ru: 'Лечебное дело', en: 'General Medicine', icon: '/static/media/menuBook.429b233c683352037094a9d1f29c7a75.svg' },
    { code: null, uz: 'Pediatriya ishi', ru: 'Педиатрия', en: 'Pediatrics', icon: '/static/media/menuBook.429b233c683352037094a9d1f29c7a75.svg' },
    { code: null, uz: 'Stomatologiya', ru: 'Стоматология', en: 'Dentistry', icon: '/static/media/menuBook.429b233c683352037094a9d1f29c7a75.svg' },
  ],
  [
    { code: null, uz: "Boshlang'ich ta'lim", ru: 'Начальное образование', en: 'Primary education', icon: '/static/media/menuBook.429b233c683352037094a9d1f29c7a75.svg' },
    { code: null, uz: 'Bank ishi', ru: 'Банковское дело', en: 'Banking', icon: '/static/media/money.3aa5be4ba28f9e70b241d75001b16f4f.svg' },
    { code: null, uz: 'Energetika muhandisligi', ru: 'Энергетическая инженерия', en: 'Energy engineering', icon: '/static/media/masterSet.615b63fe77f1a8e1d571e38d1ed033b5.svg' },
  ],
  [
    { code: null, uz: 'Transport vositalari muhandisligi', ru: 'Транспортное машиностроение', en: 'Vehicle Engineering', icon: '/static/media/masterSet.615b63fe77f1a8e1d571e38d1ed033b5.svg' },
    { code: null, uz: 'Arxitektura', ru: 'Архитектура', en: 'Architecture', icon: '/static/media/setIcon.d660b56e0aea3ae45f3aaa67babedb24.svg' },
    { code: null, uz: "Shahar qurilishi va xo'jaligi", ru: 'Городское строительство', en: 'Civil engineering', icon: '/static/media/masterSet.615b63fe77f1a8e1d571e38d1ed033b5.svg' },
  ],
];
