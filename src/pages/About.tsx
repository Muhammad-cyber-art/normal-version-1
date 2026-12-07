import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useCMS } from '../context/CMSContext';
import TabsHeader from '../components/TabsHeader';
import { universityTabs } from '../data/navigationTabs';
import Footer from '../components/Footer';

export const About: React.FC = () => {
  const { leng, t } = useLanguage();
  const { sectionPages } = useCMS();
  const page = sectionPages.about;
  const blocks = page?.blocks || [];

  return (
    <>
      <TabsHeader buttons={universityTabs} activeButton={1} />
      <div className="about">
        <h1 className="about_title">
          {leng === 'uz'
            ? page?.title_uz || t('about')
            : leng === 'ru'
            ? page?.title_ru || t('about')
            : page?.title_en || t('about')}
        </h1>
        <div className="about_container">
          <div className="about_container_img">
            <img
              src={
                page?.bannerImage ||
                '/static/media/newUn.53f14a762b728dfaa793.png'
              }
              alt=""
            />
          </div>
          <div className="about_container_texts">
            {blocks.map((item, idx) => {
              const htmlContent =
                leng === 'uz'
                  ? item.desc_uz || ''
                  : leng === 'ru'
                  ? item.desc_ru || item.desc_uz || ''
                  : item.desc_en || item.desc_uz || '';
              return (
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
                    dangerouslySetInnerHTML={{ __html: htmlContent }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default About;
