import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useCMS } from '../context/CMSContext';
import Footer from '../components/Footer';

export const WomenCommittee: React.FC = () => {
  const { leng } = useLanguage();
  const { sectionPages } = useCMS();
  const page = sectionPages.xqq;
  const blocks = page?.blocks || [];

  return (
    <>
      <div className="dormitory">
        <div className="dormitory_container">
          <h1 className="dormitory_title">
            {leng === 'uz'
              ? page?.title_uz
              : leng === 'ru'
              ? page?.title_ru || page?.title_uz
              : page?.title_en || page?.title_uz}
          </h1>

          <div className="dormitory_info">
            <div className="dormitory_info_text">
              {blocks.map((b, idx) => (
                <div key={b.id || idx}>
                  {b.title_uz && (
                    <h2>
                      {leng === 'uz'
                        ? b.title_uz
                        : leng === 'ru'
                        ? b.title_ru || b.title_uz
                        : b.title_en || b.title_uz}
                    </h2>
                  )}
                  <div
                    className="rich-html-content"
                    dangerouslySetInnerHTML={{
                      __html:
                        leng === 'uz'
                          ? b.desc_uz || ''
                          : leng === 'ru'
                          ? b.desc_ru || b.desc_uz || ''
                          : b.desc_en || b.desc_uz || '',
                    }}
                  />
                </div>
              ))}
              {page?.downloadUrl && (
                <div style={{ marginTop: '20px' }}>
                  <a href={page.downloadUrl} download>
                    <button className="sky-download-btn">
                      {leng === 'uz'
                        ? page.downloadLabel_uz || 'Hujjatni yuklab olish (.docx)'
                        : leng === 'ru'
                        ? page.downloadLabel_ru || 'Скачать документ (.docx)'
                        : page.downloadLabel_en || 'Download document (.docx)'}
                    </button>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default WomenCommittee;
