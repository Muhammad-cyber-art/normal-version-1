import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useCMS } from '../context/CMSContext';

export const RightPanels: React.FC = () => {
  const { leng, t } = useLanguage();
  const { navSections, media, resourceItems } = useCMS();
  const [openMenu, setOpenMenu] = useState(false);
  const [openStudentMenu, setOpenStudentMenu] = useState(false);
  const [btnClassStatus, setBtnClassStatus] = useState('noneBtn');

  useEffect(() => {
    if (!openMenu && !openStudentMenu) {
      document.body.style.overflow = '';
      const timer = setTimeout(() => {
        setBtnClassStatus('');
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      document.body.style.overflow = 'hidden';
      setBtnClassStatus('noneBtn');
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [openMenu, openStudentMenu]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(false);
        setOpenStudentMenu(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const closeAll = () => {
    setOpenMenu(false);
    setOpenStudentMenu(false);
  };

  const hemisLoginUrl = media.hemisUrl || 'https://hemis.tsue.uz/dashboard/login';

  return (
    <div className="rightMenu">
      <div
        className="rightMenuStudent"
        style={openStudentMenu ? { transform: 'translateX(-100vw)' } : undefined}
      >
        <button
          type="button"
          onClick={() => setOpenStudentMenu(true)}
          className={openMenu || openStudentMenu ? 'noneBtn' : btnClassStatus}
        >
          <img
            src="/static/media/Rectangle 3 (2).caaeee3684f3d0926b343cfe82313381.svg"
            alt=""
          />
          <span>
            {leng === 'uz' ? 'Talabalar' : leng === 'ru' ? 'Студенты' : 'Students'}
          </span>
        </button>
        <div className="rightMenuStudent_menu">
          <button
            type="button"
            onClick={() => setOpenStudentMenu(false)}
            className="rightMenuTopCloseBtn"
            aria-label="Yopish"
          >
            ✕
          </button>
          <div className="rightMenuStudent_menu_info">
            <div className="rightMenuStudent_menu_info_left">
              <h1>{t('loginToAccess')}</h1>
              <a
                href={hemisLoginUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <button>{t('login')}</button>
              </a>
            </div>
            <div className="rightMenuStudent_menu_info_right">
              <img src="/static/media/gif.e9ad6880a54d6fcb5375.png" alt="" />
            </div>
          </div>
          <button
            type="button"
            onClick={() => setOpenStudentMenu(false)}
            className="rightMenuCloseBtn"
            aria-label="Yopish"
          >
            <img
              src="/static/media/nazad.ecf4ae5079aa235ea01d3b29f3246904.svg"
              alt=""
            />
            <span>{'<'}</span>
          </button>
        </div>
      </div>

      <div
        className="rightMenuMenu"
        style={
          openMenu
            ? { transform: 'translateX(-110vw)' }
            : { transform: 'translateX(0vw)' }
        }
      >
        <button
          type="button"
          onClick={() => setOpenMenu(true)}
          className={
            openMenu || openStudentMenu ? 'noneBtn' : `${btnClassStatus} btnAnim`
          }
        >
          <img
            src="/static/media/menu.28b3dc9fb33e9e39bf4c687c996d97bd.svg"
            alt=""
          />
          <span>
            {leng === 'uz' ? 'Menyu' : leng === 'ru' ? 'Меню' : 'Menu'}
          </span>
        </button>

        <div
          className="rightMenuMenu_menu"
          style={{ display: openStudentMenu ? 'none' : '' }}
        >
          <button
            type="button"
            onClick={() => setOpenMenu(false)}
            className="rightMenuTopCloseBtn"
            aria-label="Menyuni yopish"
          >
            ✕
          </button>
          <img
            src="/static/media/tdiutfAfter7.png"
            alt="TDIUTF"
          />
          <div className="rightMenuMenu_menu_menus">
            <ul>
              <span>{t('news')}</span>
              <Link to={'/newsAll'} onClick={closeAll}>
                <li>{t('news')}</li>
              </Link>
              <Link to={'/publicNews'} onClick={closeAll}>
                <li>{t('publicEvents')}</li>
              </Link>
              <Link to={'/newsUnversity'} onClick={closeAll}>
                <li>{t('university')}</li>
              </Link>
              <Link to={'/xalqaroNews'} onClick={closeAll}>
                <li>{t('internationalRelations')}</li>
              </Link>
            </ul>

            <ul>
              <span>{t('university')}</span>
              {navSections
                .filter((s) => s.showInUniversityTabs || ['ttj', 'ypk', 'xqq'].includes(s.key))
                .map((sec) => (
                  <Link key={sec.id} to={sec.link} onClick={closeAll}>
                    <li>
                      {leng === 'uz'
                        ? sec.name_uz
                        : leng === 'ru'
                        ? sec.name_ru || sec.name_uz
                        : sec.name_en || sec.name_uz}
                    </li>
                  </Link>
                ))}
            </ul>

            <ul>
              <span>{t('abutrient')}</span>
              <Link to={'/kunduzgi'} onClick={closeAll}>
                <li>{t('fullTime')}</li>
              </Link>
              <Link to={'/sirtqi'} onClick={closeAll}>
                <li>{t('correspondence')}</li>
              </Link>
              {(media.admissionUrl || '/qabul').startsWith('/') ? (
                <Link to={media.admissionUrl || '/qabul'} onClick={closeAll}>
                  <li>{t('onlineAdmission')}</li>
                </Link>
              ) : (
                <a
                  href={media.admissionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <li>{t('onlineAdmission')}</li>
                </a>
              )}
            </ul>

            <ul>
              <span>HEMIS</span>
              <a
                href={hemisLoginUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <li>HEMIS</li>
              </a>
            </ul>

            <ul>
              <span>{t('master')}</span>
              <Link to={'/magistratura'} onClick={closeAll}>
                <li>{t('master')}</li>
              </Link>
            </ul>

            <ul>
              <span>{t('resources')}</span>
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
                  <Link key={resItem.id} to={targetUrl} onClick={closeAll}>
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

            <ul>
              <span>{t('announcements')}</span>
              <Link to="/elonlar" onClick={closeAll}>
                <li>{t('announcements')}</li>
              </Link>
              <Link to="/qqk" onClick={closeAll}>
                <li>{t('articles')}</li>
              </Link>
            </ul>

            <ul>
              <span>{t('international')}</span>
              <Link to="/xalqaroNews" onClick={closeAll}>
                <li>{t('international')}</li>
              </Link>
            </ul>
          </div>
          <button
            onClick={() => setOpenMenu(false)}
            className="rightMenuCloseBtn"
          >
            <img
              src="/static/media/nazad.ecf4ae5079aa235ea01d3b29f3246904.svg"
              alt=""
            />
            <span>{'<'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default RightPanels;
