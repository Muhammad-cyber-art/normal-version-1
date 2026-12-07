import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useCMS } from '../context/CMSContext';
import Footer from '../components/Footer';

export const Announcements: React.FC = () => {
  const { leng } = useLanguage();
  const { sectionPages } = useCMS();
  const page = sectionPages.elonlar;
  const blocks = page?.blocks || [];

  return (
    <>
      <div className="about">
        <h1 className="about_title">
          {leng === 'uz'
            ? page?.title_uz || "E'lonlar"
            : leng === 'ru'
            ? page?.title_ru || 'Объявления'
            : page?.title_en || 'Announcements'}
        </h1>
        <div className="about_container">
          {page?.bannerImage && (
            <div className="about_container_img">
              <img
                style={{ marginBottom: '2vw' }}
                src={page.bannerImage}
                alt=""
              />
            </div>
          )}
          <div className="about_container_texts">
            {blocks.map((item, idx) => (
              <div key={item.id || idx} className="about_container_box">
                <h2>
                  {leng === 'uz'
                    ? item.title_uz
                    : leng === 'ru'
                    ? item.title_ru || item.title_uz
                    : item.title_en || item.title_uz}
                </h2>
                {(item.subtitle_uz || item.subtitle_ru || item.subtitle_en) && (
                  <p style={{ fontWeight: 700, color: '#0284c7' }}>
                    {leng === 'uz'
                      ? item.subtitle_uz
                      : leng === 'ru'
                      ? item.subtitle_ru || item.subtitle_uz
                      : item.subtitle_en || item.subtitle_uz}
                  </p>
                )}
                <div
                  className="rich-html-content"
                  dangerouslySetInnerHTML={{
                    __html:
                      leng === 'uz'
                        ? item.desc_uz || ''
                        : leng === 'ru'
                        ? item.desc_ru || item.desc_uz || ''
                        : item.desc_en || item.desc_uz || '',
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Announcements;
