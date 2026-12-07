export type Language = 'uz' | 'ru' | 'en';

export interface NewsItem {
  id: number;
  title_uz: string;
  title_ru?: string;
  title_en?: string;
  desc_uz?: string;
  desc_ru?: string;
  desc_en?: string;
  content_uz?: string;
  content_ru?: string;
  content_en?: string;
  image: string;
  created_at: string;
  views?: number;
  category?: string;
  post_url?: string;
}

export interface StudyDirection {
  id: number;
  code: string | null;
  name_uz: string;
  name_ru: string;
  name_en: string;
  icon?: string;
  price?: string;
  kontrakt_uz?: string;
  kontrakt_ru?: string;
  kontrakt_en?: string;
  contract_uz?: string;
  grant_uz?: string;
  degree?: string;
  duration?: string;
  type?: 'kunduzgi' | 'sirtqi' | 'magistratura';
  faculty?: string;
}

export interface KafedraItem {
  id: number;
  name_uz: string;
  name_ru?: string;
  name_en?: string;
  head_uz?: string;
  head_ru?: string;
  head_en?: string;
  phone?: string | null;
  email?: string | null;
  content_uz?: string;
  content_ru?: string;
  content_en?: string;
  image?: string | null;
  parent?: any;
  children_kafedra?: any[];
}

export interface OtdelItem {
  id: number;
  otdel_name_uz: string;
  otdel_name_ru?: string;
  otdel_name_en?: string;
  lavozim_uz?: string;
  lavozim_ru?: string;
  lavozim_en?: string;
  name_uz: string;
  name_ru?: string;
  name_en?: string;
  cantact?: string | null;
  email?: string | null;
  content_uz?: string;
  content_ru?: string;
  content_en?: string;
  image?: string | null;
}

export interface FacultyDepartment extends KafedraItem {}
export interface CenterDepartment extends OtdelItem {}

export interface RectorateMember {
  id: number;
  name_uz: string;
  name_ru?: string;
  name_en?: string;
  position_uz?: string;
  position_ru?: string;
  position_en?: string;
  lavozim_uz?: string;
  lavozim_ru?: string;
  lavozim_en?: string;
  malumot_uz?: string | null;
  malumot_ru?: string | null;
  malumot_en?: string | null;
  degree_uz?: string | null;
  phone?: string | null;
  cantact?: string | null;
  email?: string | null;
  reception_days_uz?: string | null;
  uchrashuv_vaqti_uz?: string | null;
  uchrashuv_vaqti_ru?: string | null;
  uchrashuv_vaqti_en?: string | null;
  image: string;
}

export interface PartnerItem {
  id: number;
  name?: string;
  title?: string;
  image: string;
  url_link: string;
}

export interface VacancyItem {
  id: number;
  title: string;
  department: string;
  type: string;
  salary: string;
  deadline: string;
  requirements: string[];
}

export interface ArticleItem {
  id: number;
  title_uz: string;
  title_ru?: string;
  title_en?: string;
  desc_uz: string;
  desc_ru?: string;
  desc_en?: string;
  image?: string;
  viewers?: number;
  views?: number;
  created_at: string;
  slug?: string;
}

export interface LegalDocItem {
  id: number;
  title_uz: string;
  title_ru?: string;
  title_en?: string;
  date_uz: string;
  date_ru?: string;
  date_en?: string;
  link: string;
}

export interface RichBlockItem {
  id: number;
  title_uz: string;
  title_ru?: string;
  title_en?: string;
  desc_uz: string;
  desc_ru?: string;
  desc_en?: string;
  subtitle_uz?: string;
  subtitle_ru?: string;
  subtitle_en?: string;
  image?: string;
  fileUrl?: string;
}

export interface SiteNavSection {
  id: number;
  key: string;
  name_uz: string;
  name_ru: string;
  name_en: string;
  link: string;
  showInUniversityTabs: boolean;
  isSystem?: boolean;
}

export interface SectionPageContent {
  key: string;
  title_uz: string;
  title_ru: string;
  title_en: string;
  bannerImage?: string;
  downloadUrl?: string;
  downloadLabel_uz?: string;
  downloadLabel_ru?: string;
  downloadLabel_en?: string;
  blocks: RichBlockItem[];
  images: string[];
}

export interface Plan2030Item {
  id: number;
  number: string;
  text_uz: string;
  text_ru: string;
  text_en: string;
  images: string[];
}

export interface ResourceItem {
  id: number;
  title_uz: string;
  title_ru: string;
  title_en: string;
  url: string;
}

export interface StudyPillItem {
  id: number;
  row: number;
  code?: string | null;
  uz: string;
  ru: string;
  en: string;
  icon: string;
}

export type StaffMember = RectorateMember;



