import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useCMS } from '../context/CMSContext';
import TabsHeader from '../components/TabsHeader';
import { universityTabs } from '../data/navigationTabs';
import Footer from '../components/Footer';

export const Rules: React.FC = () => {
  const { leng, t } = useLanguage();
  const { sectionPages } = useCMS();
  const page = sectionPages.rules;
  const blocks = page?.blocks || [];

  return (
    <>
      <TabsHeader buttons={universityTabs} activeButton={5} />
      <div className="rules_page_wrapper">
        <h1 className="rules_title">
          {leng === 'uz'
            ? page?.title_uz || t('rules')
            : leng === 'ru'
            ? page?.title_ru || t('rules')
            : page?.title_en || t('rules')}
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
      </div>
      <Footer />
    </>
  );
};

export default Rules;
