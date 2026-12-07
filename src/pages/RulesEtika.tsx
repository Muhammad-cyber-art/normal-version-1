import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useCMS } from '../context/CMSContext';
import TabsHeader from '../components/TabsHeader';
import { universityTabs } from '../data/navigationTabs';
import Footer from '../components/Footer';

export const RulesEtika: React.FC = () => {
  const { leng, t } = useLanguage();
  const { sectionPages } = useCMS();
  const page = sectionPages.rulesEtika;
  const blocks = page?.blocks || [];

  return (
    <>
      <TabsHeader buttons={universityTabs} activeButton={6} />
      <div className="rules_page_wrapper">
        <h1 className="rules_title">
          {leng === 'uz'
            ? page?.title_uz || t('ethics')
            : leng === 'ru'
            ? page?.title_ru || t('ethics')
            : page?.title_en || t('ethics')}
        </h1>
        {blocks.map((item, idx) => {
          const htmlContent =
            leng === 'uz'
              ? item.desc_uz || ''
              : leng === 'ru'
              ? item.desc_ru || item.desc_uz || ''
              : item.desc_en || item.desc_uz || '';
          return (
            <div key={item.id || idx} className="rules_con">
              {(item.title_uz || item.title_ru || item.title_en) && (
                <h2>
                  {leng === 'uz' && item.title_uz}
                  {leng === 'ru' && (item.title_ru || item.title_uz)}
                  {leng === 'en' && (item.title_en || item.title_uz)}
                </h2>
              )}
              <div
                className="rich-html-content"
                dangerouslySetInnerHTML={{ __html: htmlContent }}
              />
            </div>
          );
        })}
        {page?.downloadUrl && (
          <div className="rules_download_wrap">
            <a href={page.downloadUrl} target="_blank" rel="noreferrer">
              <button className="sky-download-btn">
                {leng === 'uz'
                  ? page.downloadLabel_uz || 'Odob Axloq kodeksi'
                  : leng === 'ru'
                  ? page.downloadLabel_ru || 'Кодекс этики'
                  : page.downloadLabel_en || 'Code of Ethics'}
              </button>
            </a>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default RulesEtika;
