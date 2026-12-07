import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useCMS } from '../context/CMSContext';

const MdKeyboardArrowDown: React.FC = () => (
  <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
    <path fill="none" d="M0 0h24v24H0V0z"></path>
    <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"></path>
  </svg>
);

const MdKeyboardArrowRight: React.FC = () => (
  <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
    <path fill="none" d="M0 0h24v24H0V0z"></path>
    <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"></path>
  </svg>
);

const CiSearch: React.FC = () => (
  <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
    <g id="Search">
      <path d="M20.031,20.79c0.46,0.46,1.17-0.25,0.71-0.7l-3.75-3.76c1.27-1.41,2.04-3.27,2.04-5.31 c0-4.39-3.57-7.96-7.96-7.96s-7.96,3.57-7.96,7.96c0,4.39,3.57,7.96,7.96,7.96c1.98,0,3.81-0.73,5.21-1.94L20.031,20.79z M4.11,11.02c0-3.84,3.13-6.96,6.96-6.96c3.84,0,6.96,3.12,6.96,6.96c0,3.84-3.12,6.96-6.96,6.96C7.24,17.98,4.11,14.86,4.11,11.02 z"></path>
    </g>
  </svg>
);

export const Header: React.FC = () => {
  const { leng, setLeng } = useLanguage();
  const { navSections, media, resourceItems } = useCMS();
  const [select, setSelect] = useState<number>(0);
  const [lang, setLang] = useState<boolean>(false);
  const [isSubmenuOpen, setIsSubmenuOpen] = useState<boolean>(false);

  const translations = {
    uz: {
      university: 'Fakultet',
      about: 'Fakultet haqida',
      departments: 'Kafedralar',
      centers: 'Markaz va bo‘limlar',
      rectorate: 'Rahbariyat',
      rules: 'Fakultet ichki mehnat tartib qoidalari',
      ethics: 'Fakultet odob-axloq qoidalari',
      charter: 'Fakultet nizomi',
      abutrient: 'Abituriyent',
      fullTime: 'Kunduzgi ta’lim yo’nalishlari',
      correspondence: 'Sirtqi ta’lim yo’nalishlari',
      onlineAdmission: 'Onlayn ariza topshirish',
      master: 'Magistratura',
      resources: 'Resurslar',
      library: 'Onlayn kutubxona',
      jurnal: 'Fakultet ilmiy elektron jurnali',
      announcements: 'E’lonlar',
      articles: 'Maqolalar',
      conference: 'Konferensiya',
      international: 'Xalqaro hamkorlik',
      surveys: "So'rovnomalar",
      contact: 'Aloqa',
      language: 'O‘zb',
      uzbek: 'O‘zbekcha',
      russian: 'Русский',
      english: 'English',
      login: 'Kirish',
      publicServices: 'Jamoat xizmatlari',
      dormitoryTTJ: 'Talabalar turar joyi',
      womenCommittee: 'Xotin-qizlar masalalari',
      youngPsychClub: 'Yosh psixologlar klubi',
      structure: 'Fakultet tashkiliy tuzilmasi',
      documents: "Ta'lim to'g'risidagi hujjatlar",
      vacancies: 'Vakansiyalar',
      news: 'Yangiliklar',
    },
    ru: {
      university: 'Факультет',
      about: 'О факультете',
      departments: 'Кафедры',
      centers: 'Центры и Отделы',
      rectorate: 'Руководство',
      rules: 'Кодекс внутреннего трудового порядка факультета',
      ethics: 'Кодекс поведения',
      charter: 'Устав факультета',
      abutrient: 'Абитуриент',
      fullTime: 'Очное направление образования',
      correspondence: 'Заочное направление образования',
      onlineAdmission: 'Онлайн подача документов',
      master: 'Магистратура',
      resources: 'Ресурсы',
      library: 'Онлайн библиотека',
      jurnal: 'Научный электронный журнал факультета',
      announcements: 'Объявления',
      articles: 'Статьи',
      conference: 'Конференция',
      international: 'Международное сотрудничество',
      surveys: 'Опросы',
      contact: 'Связаться',
      language: 'Рус',
      uzbek: 'Узбекский',
      russian: 'Русский',
      english: 'Английский',
      login: 'Войти',
      publicServices: 'Общественные услуги',
      dormitoryTTJ: 'Студенческое общежитие',
      womenCommittee: 'Комитет женщин',
      youngPsychClub: 'Клуб молодых психологов',
      structure: 'Структура факультета',
      documents: 'Документы об образовании',
      vacancies: 'Вакансии',
      news: 'Новости',
    },
    en: {
      university: 'Faculty',
      about: 'About Faculty',
      departments: 'Departments',
      centers: 'Centers and other departments',
      rectorate: 'Administration',
      rules: 'INTERNAL LABOR RULES',
      ethics: 'Code of Ethics',
      charter: 'Faculty charter',
      abutrient: 'Applicant',
      fullTime: 'Full-time education programs',
      correspondence: 'Correspondence education programs',
      onlineAdmission: 'Online admission',
      master: "Master's degree",
      resources: 'Resources',
      library: 'Online library',
      jurnal: 'Faculty scientific e-journal',
      announcements: 'Announcements',
      articles: 'Articles',
      conference: 'Conference',
      international: 'International Cooperation',
      surveys: 'Surveys',
      contact: 'Contact',
      language: 'Eng',
      uzbek: 'Uzbek',
      russian: 'Russian',
      english: 'English',
      login: 'Log In',
      publicServices: 'Public Services',
      dormitoryTTJ: 'Student Dormitory',
      womenCommittee: "Women's Committee",
      youngPsychClub: 'Young Psychologists Club',
      structure: 'Structure of the Faculty',
      documents: 'Educational documents',
      vacancies: 'Vacancies',
      news: 'News',
    },
  };

  const t = translations[leng] || translations.uz;
  const hemisLoginUrl = media.hemisUrl || 'https://hemis.tsue.uz/dashboard/login';

  return (
    <nav>
      <div className="nav_left">
        <Link to={'/'}>
          <img
            src="/static/media/tdiutfLogo.svg"
            alt="TDIUTF logo"
          />
        </Link>
        <div className="menu_drops">
          {/* Fakultet */}
          <div className="menu_drop">
            <button
              onClick={() => setSelect(select !== 1 ? 1 : 0)}
              className="menu_drop_btn1"
            >
              <p>{t.university}</p>
              <MdKeyboardArrowDown />
            </button>
            {select === 1 && (
              <div className="menu_panel">
                {navSections
                  .filter((s) => s.showInUniversityTabs)
                  .map((sec) => (
                    <Link key={sec.id} to={sec.link} onClick={() => setSelect(0)}>
                      <button>
                        <p>
                          {leng === 'uz'
                            ? sec.name_uz
                            : leng === 'ru'
                            ? sec.name_ru || sec.name_uz
                            : sec.name_en || sec.name_uz}
                        </p>
                        <MdKeyboardArrowRight />
                      </button>
                    </Link>
                  ))}
                <Link to="/newsAll" onClick={() => setSelect(0)}>
                  <button>
                    <p>{t.news}</p>
                    <MdKeyboardArrowRight />
                  </button>
                </Link>
                <div
                  className="submenu_parent"
                  onMouseEnter={() => setIsSubmenuOpen(true)}
                  onMouseLeave={() => setIsSubmenuOpen(false)}
                >
                  <button>
                    <p>{t.publicServices}</p>
                    <MdKeyboardArrowRight />
                  </button>
                  {isSubmenuOpen && (
                    <div className="submenu_right">
                      {navSections
                        .filter((s) => ['ttj', 'xqq', 'ypk'].includes(s.key))
                        .map((sec) => (
                          <Link
                            key={sec.id}
                            to={sec.link}
                            onClick={() => {
                              setSelect(0);
                              setIsSubmenuOpen(false);
                            }}
                          >
                            <button>
                              <p>
                                {leng === 'uz'
                                  ? sec.name_uz
                                  : leng === 'ru'
                                  ? sec.name_ru || sec.name_uz
                                  : sec.name_en || sec.name_uz}
                              </p>
                              <MdKeyboardArrowRight />
                            </button>
                          </Link>
                        ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Abituriyent */}
          <div className="menu_drop">
            <button
              onClick={() => setSelect(select !== 2 ? 2 : 0)}
              className="menu_drop_btn1"
            >
              <p>{t.abutrient}</p>
              <MdKeyboardArrowDown />
            </button>
            {select === 2 && (
              <div>
                <Link to={'/kunduzgi'}>
                  <button onClick={() => setSelect(0)}>
                    <p>{t.fullTime}</p>
                    <MdKeyboardArrowRight />
                  </button>
                </Link>
                <Link to={'/sirtqi'}>
                  <button onClick={() => setSelect(0)}>
                    <p>{t.correspondence}</p>
                    <MdKeyboardArrowRight />
                  </button>
                </Link>
                {(media.admissionUrl || '/qabul').startsWith('/') ? (
                  <Link to={media.admissionUrl || '/qabul'}>
                    <button onClick={() => setSelect(0)}>
                      <p>{t.onlineAdmission}</p>
                      <MdKeyboardArrowRight />
                    </button>
                  </Link>
                ) : (
                  <a
                    href={media.admissionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <button onClick={() => setSelect(0)}>
                      <p>{t.onlineAdmission}</p>
                      <MdKeyboardArrowRight />
                    </button>
                  </a>
                )}
              </div>
            )}
          </div>

          {/* HEMIS */}
          <div className="menu_drop">
            <a
              href={hemisLoginUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="menu_drop_btn1">
                <p>HEMIS</p>
              </button>
            </a>
          </div>

          {/* Magistratura */}
          <div className="menu_drop">
            <button
              onClick={() => setSelect(select !== 3 ? 3 : 0)}
              className="menu_drop_btn1"
            >
              <p>{t.master}</p>
              <MdKeyboardArrowDown />
            </button>
            {select === 3 && (
              <div>
                <Link to={'/magistratura'}>
                  <button onClick={() => setSelect(0)}>
                    <p>{t.master}</p>
                    <MdKeyboardArrowRight />
                  </button>
                </Link>
              </div>
            )}
          </div>

          {/* Resurslar (5-rasmdagi bo'limlar: Onlayn kutubxona, Ilmiy elektron jurnal va qo'shimcha resurslar) */}
          <div className="menu_drop">
            <button
              onClick={() => setSelect(select !== 4 ? 4 : 0)}
              className="menu_drop_btn1"
            >
              <p>{t.resources}</p>
              <MdKeyboardArrowDown />
            </button>
            {select === 4 && (
              <div>
                {resourceItems.map((resItem) => {
                  const label =
                    leng === 'uz'
                      ? resItem.title_uz
                      : leng === 'ru'
                      ? resItem.title_ru || resItem.title_uz
                      : resItem.title_en || resItem.title_uz;
                  const targetUrl = resItem.url || '#';
                  const isInternal = targetUrl.startsWith('/');
                  return isInternal ? (
                    <Link
                      key={resItem.id}
                      to={targetUrl}
                      onClick={() => setSelect(0)}
                    >
                      <button>
                        <p>{label}</p>
                        <MdKeyboardArrowRight />
                      </button>
                    </Link>
                  ) : (
                    <a
                      key={resItem.id}
                      href={targetUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <button onClick={() => setSelect(0)}>
                        <p>{label}</p>
                        <MdKeyboardArrowRight />
                      </button>
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* E'lonlar */}
          <div className="menu_drop">
            <button
              onClick={() => setSelect(select !== 6 ? 6 : 0)}
              className="menu_drop_btn1"
            >
              <p>{t.announcements}</p>
              <MdKeyboardArrowDown />
            </button>
            {select === 6 && (
              <div>
                <Link to="/elonlar" onClick={() => setSelect(0)}>
                  <button>
                    <p>{t.announcements}</p>
                    <MdKeyboardArrowRight />
                  </button>
                </Link>
                <Link to="/qqk" onClick={() => setSelect(0)}>
                  <button>
                    <p>{t.articles}</p>
                    <MdKeyboardArrowRight />
                  </button>
                </Link>
              </div>
            )}
          </div>

          {/* Xalqaro hamkorlik */}
          <div className="menu_drop">
            <button
              onClick={() => setSelect(select !== 7 ? 7 : 0)}
              className="menu_drop_btn1"
            >
              <p>{t.international}</p>
              <MdKeyboardArrowDown />
            </button>
            {select === 7 && (
              <div>
                <Link to="/xalqaroNews" onClick={() => setSelect(0)}>
                  <button>
                    <p>{t.international}</p>
                    <MdKeyboardArrowRight />
                  </button>
                </Link>
              </div>
            )}
          </div>

          {/* Aloqa */}
          <div className="menu_drop">
            <button className="menu_drop_btn1">
              <a
                href="#footer"
                style={{ color: '#000', textDecoration: 'none' }}
              >
                <p>{t.contact}</p>
              </a>
            </button>
          </div>
        </div>
      </div>

      {/* Right section */}
      <div className="nav_right">
        <div className="search">
          <button>
            <CiSearch />
          </button>
        </div>

        {/* Language selection */}
        <div className="langugeSelect">
          <button onClick={() => setLang(!lang)}>
            <p>{leng}</p>
            <MdKeyboardArrowDown />
          </button>
          {lang && (
            <div className="langugeSelect_menu">
              <button
                onClick={() => {
                  setLeng('uz');
                  setLang(false);
                }}
              >
                {t.uzbek}
                <img
                  src="/static/media/uzFlag.0b9d6fe9c18854556b04.png"
                  alt="uz"
                />
              </button>
              <button
                onClick={() => {
                  setLeng('ru');
                  setLang(false);
                }}
              >
                {t.russian}
                <img
                  src="/static/media/ruFlag.143e2d2b10c45cd59e9e.png"
                  alt="ru"
                />
              </button>
              <button
                onClick={() => {
                  setLeng('en');
                  setLang(false);
                }}
              >
                {t.english}
                <img
                  src="/static/media/enFlag.b9a2ba74e5f8a55977e7.png"
                  alt="en"
                />
              </button>
            </div>
          )}
        </div>

        {/* Kirish (Login) button -> https://hemis.tsue.uz/dashboard/login */}
        <a
          href={hemisLoginUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="login">
            <p>{t.login}</p>
            <div>
              <img
                src="/static/media/userLogin.274ae05b0e599ce3b98a533e5d1bdd6b.svg"
                alt="login"
              />
            </div>
          </button>
        </a>
      </div>
    </nav>
  );
};

export default Header;
