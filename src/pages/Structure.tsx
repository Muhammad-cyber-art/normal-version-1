import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useCMS } from '../context/CMSContext';
import TabsHeader from '../components/TabsHeader';
import { universityTabs } from '../data/navigationTabs';
import Footer from '../components/Footer';

export const Structure: React.FC = () => {
  const { leng } = useLanguage();
  const { sectionPages } = useCMS();
  const page = sectionPages.structure;
  const images = page?.images || [];
  const blocks = page?.blocks || [];

  return (
    <>
      <TabsHeader buttons={universityTabs} activeButton={8} />
      <div className="struktura">
        <h1 className="struktura_title">
          {leng === 'uz'
            ? page?.title_uz || 'Universitet tashkiliy tuzilmasi'
            : leng === 'ru'
            ? page?.title_ru || 'Структура Университета'
            : page?.title_en || 'Structure of the University'}
        </h1>
        {blocks.map((b, idx) => (
          <div key={b.id || idx} className="rules_con">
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
                    ? b.desc_uz
                    : leng === 'ru'
                    ? b.desc_ru || b.desc_uz
                    : b.desc_en || b.desc_uz,
              }}
            />
          </div>
        ))}
        <div className="struktura_box">
          {images.map((src, index) => (
            <img key={index} src={src} alt={`Tuzilma ${index + 1}`} />
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Structure;
