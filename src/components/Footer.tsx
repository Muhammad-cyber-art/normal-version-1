import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useCMS } from '../context/CMSContext';

export const Footer: React.FC = () => {
  const { leng } = useLanguage();
  const { media, resourceItems, isAdminLoggedIn, isLiveEditMode } = useCMS();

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
      news: 'Yangiliklar',
      publicEvents: 'Ommaviy tadbirlar',
      internationalRelations: 'Xalqaro munosabatlar',
      abutrient: 'Abituriyent',
      fullTime: 'Kunduzgi ta’lim yo’nalishlari',
      correspondence: 'Sirtqi ta’lim yo’nalishlari',
      onlineAdmission: 'Onlayn ariza topshirish',
      resources: 'Resurslar',
      library: 'Onlayn kutubxona',
      jurnal: 'Fakultet ilmiy elektron jurnali',
      announcements: 'E’lonlar',
      articles: 'Maqolalar',
      conference: 'Konferensiya',
      international: 'Xalqaro hamkorlik',
      surveys: "So'rovnomalar",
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
      news: 'Новости',
      publicEvents: 'Публичные мероприятия',
      internationalRelations: 'Международные отношения',
      abutrient: 'Абитуриент',
      fullTime: 'Очное направление образования',
      correspondence: 'Заочное направление образования',
      onlineAdmission: 'Онлайн подача документов',
      resources: 'Ресурсы',
      library: 'Онлайн библиотека',
      jurnal: 'Научный электронный журнал факультета',
      announcements: 'Объявления',
      articles: 'Статьи',
      conference: 'Конференция',
      international: 'Международное сотрудничество',
      surveys: 'Опросы',
    },
    en: {
      university: 'Faculty',
      about: 'About Faculty',
      departments: 'Departments',
      centers: 'Centers and other departments',
      rectorate: 'Administration',
      rules: 'Behavioral Code',
      ethics: 'Code of Ethics',
      charter: 'Faculty charter',
      news: 'News',
      publicEvents: 'Public events',
      internationalRelations: 'International relations',
      abutrient: 'Applicant',
      fullTime: 'Full-time education programs',
      correspondence: 'Correspondence education programs',
      onlineAdmission: 'Online admission',
      resources: 'Resources',
      library: 'Online library',
      jurnal: 'Faculty scientific e-journal',
      announcements: 'Announcements',
      articles: 'Articles',
      conference: 'Conference',
      international: 'International Cooperation',
      surveys: 'Surveys',
    },
  };

  const t = translations[leng] || translations.uz;

  return (
    <footer id="footer">
      <div className="footerCon">
        <img
          src="/static/media/footerLogo.6ed1e4b8fa46cd55803a32e5a6313b9b.svg"
          alt="TDIUTF logo"
          className="footer-logo"
        />

        <h1 className="footer_h1_menu">{t.university}</h1>
        <ul className="footerUl">
          <Link to={'/about'}>
            <li>{t.about}</li>
          </Link>
          <Link to={'/department'}>
            <li>{t.departments}</li>
          </Link>
          <Link to={'/departments'}>
            <li>{t.centers}</li>
          </Link>
          <Link to={'/rektorat'}>
            <li>{t.rectorate}</li>
          </Link>
          <Link to={'/rules'}>
            <li>{t.rules}</li>
          </Link>
          <Link to={'/rulesEtika'}>
            <li>{t.ethics}</li>
          </Link>
          <Link to={'/regulation'}>
            <li>{t.charter}</li>
          </Link>
        </ul>

        <h1 className="footer_h1_menu">{t.news}</h1>
        <ul className="footerUl">
          <Link to={'/newsAll'}>
            <li>{t.news}</li>
          </Link>
          <Link to={'/publicNews'}>
            <li>{t.publicEvents}</li>
          </Link>
          <Link to={'/newsUnversity'}>
            <li>{t.university}</li>
          </Link>
          <Link to={'/xalqaroNews'}>
            <li>{t.internationalRelations}</li>
          </Link>
        </ul>

        <h1 className="footer_h1_menu">{t.abutrient}</h1>
        <ul className="footerUl">
          <Link to={'/kunduzgi'}>
            <li>{t.fullTime}</li>
          </Link>
          <Link to={'/sirtqi'}>
            <li>{t.correspondence}</li>
          </Link>
          {(media.admissionUrl || '/qabul').startsWith('/') ? (
            <Link to={media.admissionUrl || '/qabul'}>
              <li>{t.onlineAdmission}</li>
            </Link>
          ) : (
            <a
              href={media.admissionUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <li>{t.onlineAdmission}</li>
            </a>
          )}
        </ul>

        <h1 className="footer_h1_menu">{t.resources}</h1>
        <ul className="footerUl">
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
              <Link key={resItem.id} to={targetUrl}>
                <li>{label}</li>
              </Link>
            ) : (
              <a
                key={resItem.id}
                href={targetUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <li>{label}</li>
              </a>
            );
          })}
        </ul>

        <h1 className="footer_h1_menu">{t.announcements}</h1>
        <ul className="footerUl">
          <Link to="/elonlar">
            <li>{t.announcements}</li>
          </Link>
          <Link to="/qqk">
            <li>{t.articles}</li>
          </Link>
        </ul>
      </div>

      <div className="fixpost" style={{ position: 'relative' }}>
        {(isAdminLoggedIn || isLiveEditMode) && (
          <Link
            to="/admin/sections?tab=contacts"
            style={{
              position: 'absolute',
              top: '-18px',
              right: '5%',
              zIndex: 30,
              background: '#0284c7',
              color: '#ffffff',
              padding: '5px 12px',
              borderRadius: '10px',
              fontSize: '11px',
              fontWeight: 700,
              textDecoration: 'none',
              boxShadow: '0 4px 12px rgba(2,132,199,0.35)',
            }}
          >
            ✎ Footer aloqa va tarmoqlarini tahrirlash
          </Link>
        )}
        <div
          className="footer-store-links"
          style={{ justifyContent: 'center' }}
        >
          <div className="store-links2" style={{ width: 'auto', gap: '36px' }}>
            <a
              href={`tel:${(media.contactPhone || '(62) 227 77 72').replace(/[^+\d]/g, '')}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                color: '#137DFA',
                fontWeight: 700,
                fontSize: '15px',
                textDecoration: 'none',
                whiteSpace: 'nowrap',
              }}
            >
              <svg
                width="26"
                height="26"
                viewBox="4 4 28 28"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M28.1 11.7L27.1 12.7C29.9 15.5 29.9 20.3 27.1 23.1L28.1 24.1C31.7 20.6 31.7 15.2 28.1 11.7Z"
                  fill="#137DFA"
                />
                <path
                  d="M26 13.9L25 14.9C25.8 15.7 26.2 16.8 26.2 17.9C26.2 19 25.8 20.1 25 20.9L26 21.9C27 20.8 27.6 19.4 27.6 17.9C27.6 16.4 27 14.9 26 13.9Z"
                  fill="#137DFA"
                />
                <path
                  d="M21.4 28.4H11.5C9.9 28.4 8.7 27.1 8.7 25.6V10.1C8.7 8.5 10 7.3 11.5 7.3H21.4C23 7.3 24.2 8.6 24.2 10.1V25.6C24.2 27.1 22.9 28.4 21.4 28.4ZM11.5 8.7C10.7 8.7 10.1 9.3 10.1 10.1V25.6C10.1 26.4 10.7 27 11.5 27H21.4C22.2 27 22.8 26.4 22.8 25.6V10.1C22.8 9.3 22.2 8.7 21.4 8.7H11.5Z"
                  fill="#137DFA"
                />
              </svg>
              <span>{media.contactPhone || '(62) 227 77 72'}</span>
            </a>
            <a
              href={media.instagramUrl || 'https://www.instagram.com/tdiutf/'}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/static/media/instaFooter.41646793cda3580fb7070d23d4480f28.svg"
                alt="Instagram"
              />
            </a>
            <a
              href={media.telegramUrl || 'https://t.me/TDIUTF'}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/static/media/telegramFooter.f06ede36c583007019468485e692116d.svg"
                alt="Telegram"
              />
            </a>
            <a
              href={media.youtubeUrl || 'https://www.youtube.com/@tdiutf'}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/static/media/youtubeFooter.50d228eb99191d741034dfdb5bffbd63.svg"
                alt="YouTube"
              />
            </a>
            <a href={`mailto:${media.contactEmail || 'info@tdiutf.uz'}`}>
              <img
                src="/static/media/emailFooter.0b6cda09a96e634498284f76f5bdd3a1.svg"
                alt="Email"
              />
            </a>
          </div>
        </div>
        <hr id="hrborder" />
      </div>
    </footer>
  );
};

export default Footer;
