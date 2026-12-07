import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useCMS } from '../context/CMSContext';
import TabsHeader from '../components/TabsHeader';
import { universityTabs } from '../data/navigationTabs';
import Footer from '../components/Footer';

export const RulesLegal: React.FC = () => {
  const { leng } = useLanguage();
  const { legalDocs } = useCMS();

  const currentLang = leng || 'uz';

  const pageTitle = {
    uz: "Ta'lim to'g'risidagi hujjatlar",
    ru: 'Документы об образовании',
    en: 'Educational documents',
  }[currentLang];

  return (
    <>
      <TabsHeader buttons={universityTabs} activeButton={9} />
      <div>
        <h1 className="rules_title">{pageTitle}</h1>
        <div className="rules_con">
          <ul>
            {legalDocs.map((rule) => (
              <li key={rule.id} style={{ marginBottom: '20px' }}>
                <a
                  href={rule.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    textDecoration: 'none',
                    color: '#0284c7',
                    fontWeight: 'bold',
                    fontSize: '1.1em',
                  }}
                >
                  {currentLang === 'uz'
                    ? rule.title_uz
                    : currentLang === 'ru'
                    ? rule.title_ru || rule.title_uz
                    : rule.title_en || rule.title_uz}
                </a>
                <p style={{ margin: '5px 0 0 0', color: '#555' }}>
                  {currentLang === 'uz'
                    ? rule.date_uz
                    : currentLang === 'ru'
                    ? rule.date_ru || rule.date_uz
                    : rule.date_en || rule.date_uz}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default RulesLegal;
