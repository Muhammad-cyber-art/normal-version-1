import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useCMS } from '../context/CMSContext';
import Footer from '../components/Footer';

export const Psychology: React.FC = () => {
  const { leng } = useLanguage();
  const { sectionPages } = useCMS();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const page = sectionPages.ypk;
  const blocks = page?.blocks || [];
  const images = page?.images || [];

  const galleryTitle =
    leng === 'uz'
      ? 'Psixologik trening va tadbirlardan fotolavhalar:'
      : leng === 'ru'
      ? 'Фотографии с психологических тренингов и мероприятий:'
      : 'Photos from psychological trainings and events:';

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
            </div>
          </div>

          {images.length > 0 && (
            <>
              <h2 className="dormitory_gallery_title">{galleryTitle}</h2>
              <div className="dormitory_gallery">
                {images.map((src, index) => (
                  <div
                    key={index}
                    className="dormitory_gallery_item"
                    onClick={() => setSelectedImage(src)}
                  >
                    <img src={src} alt={`Psychology ${index + 1}`} />
                  </div>
                ))}
              </div>
            </>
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

export default Psychology;
