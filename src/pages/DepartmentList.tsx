import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useCMS } from '../context/CMSContext';
import TabsHeader from '../components/TabsHeader';
import { universityTabs } from '../data/navigationTabs';
import Footer from '../components/Footer';

export const DepartmentList: React.FC = () => {
  const { leng, t } = useLanguage();
  const { kafedras } = useCMS();

  return (
    <>
      <TabsHeader buttons={universityTabs} activeButton={2} />
      <div className="department">
        <h1 className="department_title">{t('departments')}</h1>
        <div className="department_con">
          <div className="department_box">
            <div className="department_box_img">
              <img
                src="/static/media/newUn.53f14a762b728dfaa793.png"
                alt={t('departments')}
              />
            </div>
            <div className="department_box_menu">
              <ul>
                {kafedras.map((item) => (
                  <Link key={item.id} to={`/department/${item.id}`}>
                    <li>
                      {leng === 'uz' && item.name_uz}
                      {leng === 'ru' && (item.name_ru || item.name_uz)}
                      {leng === 'en' && (item.name_en || item.name_uz)}
                    </li>
                  </Link>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default DepartmentList;
