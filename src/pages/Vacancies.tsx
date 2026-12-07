import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useCMS } from '../context/CMSContext';
import TabsHeader from '../components/TabsHeader';
import { universityTabs } from '../data/navigationTabs';
import Footer from '../components/Footer';

export const Vacancies: React.FC = () => {
  const { leng } = useLanguage();
  const { vacancies } = useCMS();

  const translations = {
    uz: {
      title: "Bo'sh ish o'rinlari",
      noVacancies: "Hozircha bo'sh ish o'rinlari mavjud emas.",
      salaryLabel: 'Maosh:',
      typeLabel: 'Ish turi:',
      deadlineLabel: 'Muddat:',
    },
    ru: {
      title: 'Вакансии',
      noVacancies: 'На данный момент свободных вакансий нет.',
      salaryLabel: 'Зарплата:',
      typeLabel: 'Тип занятости:',
      deadlineLabel: 'Срок подачи:',
    },
    en: {
      title: 'Vacancies',
      noVacancies: 'There are currently no open vacancies.',
      salaryLabel: 'Salary:',
      typeLabel: 'Employment type:',
      deadlineLabel: 'Deadline:',
    },
  };

  const t = translations[leng] || translations.uz;

  return (
    <>
      <TabsHeader buttons={universityTabs} activeButton={10} />
      <div className="vacancies-container">
        <h1 className="main-title">{t.title}</h1>
        {vacancies && vacancies.length > 0 ? (
          vacancies.map((vac) => (
            <div key={vac.id} className="section">
              <h2 className="section-title">{vac.title}</h2>
              <p className="vacancy-meta">
                <strong>{vac.department}</strong> • {t.salaryLabel} {vac.salary} • {t.typeLabel} {vac.type} • {t.deadlineLabel} {vac.deadline}
              </p>
              <ul className="vacancy-list">
                {(vac.requirements || []).map((req, idx) => (
                  <li key={idx} className="vacancy-item">
                    {req}
                  </li>
                ))}
              </ul>
            </div>
          ))
        ) : (
          <p className="no-vacancies">{t.noVacancies}</p>
        )}
      </div>
      <Footer />
    </>
  );
};

export default Vacancies;
