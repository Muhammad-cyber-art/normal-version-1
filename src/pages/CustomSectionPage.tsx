import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useCMS } from '../context/CMSContext';
import TabsHeader from '../components/TabsHeader';
import { universityTabs } from '../data/navigationTabs';
import Footer from '../components/Footer';

export const CustomSectionPage: React.FC = () => {
  const { key } = useParams<{ key: string }>();
  const { leng } = useLanguage();
  const { sectionPages, navSections } = useCMS();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const navSec = navSections.find((s) => s.key === key);
  const page = key ? sectionPages[key] : undefined;
  const blocks = page?.blocks || [];
  const images = page?.images || [];

  const title =
    leng === 'uz'
      ? page?.title_uz || navSec?.name_uz || ''
      : leng === 'ru'
      ? page?.title_ru || navSec?.name_ru || page?.title_uz || ''
      : page?.title_en || navSec?.name_en || page?.title_uz || '';

  return (
    <>
      <TabsHeader buttons={universityTabs} activeButton={navSec?.id || 0} />
      <div className="about">
        <h1 className="about_title">{title}</h1>
        <div className="about_container">
          {page?.bannerImage && (
            <div className="about_container_img">
              <img src={page.bannerImage} alt={title} />
            </div>
          )}
          <div className="about_container_texts">
            {blocks.map((item, idx) => (
              <div key={item.id || idx} className="about_container_box">
                {(item.title_uz || item.title_ru || item.title_en) && (
                  <h2>
                    {leng === 'uz'
                      ? item.title_uz
                      : leng === 'ru'
                      ? item.title_ru || item.title_uz
                      : item.title_en || item.title_uz}
                  </h2>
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

          {images.length > 0 && (
            <div className="dormitory_gallery" style={{ marginTop: '20px' }}>
              {images.map((src, index) => (
                <div
                  key={index}
                  className="dormitory_gallery_item"
                  onClick={() => setSelectedImage(src)}
                >
                  <img src={src} alt={`${title} ${index + 1}`} />
                </div>
              ))}
            </div>
          )}

          {page?.downloadUrl && (
            <div className="rules_download_wrap">
              <a href={page.downloadUrl} target="_blank" rel="noreferrer">
                <button className="sky-download-btn">
                  {leng === 'uz'
                    ? page.downloadLabel_uz || 'Hujjatni yuklab olish'
                    : leng === 'ru'
                    ? page.downloadLabel_ru || 'Скачать документ'
                    : page.downloadLabel_en || 'Download document'}
                </button>
              </a>
            </div>
          )}
        </div>
      </div>

      {selectedImage && (
        <div className="modal" onClick={() => setSelectedImage(null)}>
          <div className="modal_content" onClick={(e) => e.stopPropagation()}>
            <span className="close" onClick={() => setSelectedImage(null)}>
              &times;
            </span>
            <img src={selectedImage} alt="Enlarged view" />
          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default CustomSectionPage;
