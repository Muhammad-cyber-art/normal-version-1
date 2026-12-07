import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useCMS } from '../context/CMSContext';
import TabsHeader from '../components/TabsHeader';
import { newsTabs } from '../data/navigationTabs';
import Footer from '../components/Footer';
import { yangiliklar as defaultNewsObj } from '../data/initialData';

const FaRegEye: React.FC = () => (
  <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 576 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
    <path d="M288 144a110.94 110.94 0 0 0-31.24 5 55.4 55.4 0 0 1 7.24 27 56 56 0 0 1-56 56 55.4 55.4 0 0 1-27-7.24A111.71 111.71 0 1 0 288 144zm284.52 97.4C518.29 135.59 410.93 64 288 64S57.68 135.64 3.48 241.41a32.35 32.35 0 0 0 0 29.19C57.71 376.41 165.07 448 288 448s230.32-71.64 284.52-177.41a32.35 32.35 0 0 0 0-29.19zM288 400c-98.65 0-189.09-55-237.93-144C98.91 167 189.34 112 288 112s189.09 55 237.93 144C477.1 345 386.66 400 288 400z"></path>
  </svg>
);

const MdNavigateNext: React.FC = () => (
  <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
    <path fill="none" d="M0 0h24v24H0z"></path>
    <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path>
  </svg>
);

const GrFormPrevious: React.FC = () => (
  <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
    <polyline fill="none" strokeWidth="2" points="9 6 15 12 9 18" transform="matrix(-1 0 0 1 24 0)"></polyline>
  </svg>
);

interface NewsListProps {
  category?: 'all' | 'public' | 'university' | 'international';
}

export const NewsList: React.FC<NewsListProps> = ({ category = 'all' }) => {
  const { leng, t } = useLanguage();
  const { news } = useCMS();

  const allArticles: any[] =
    news && news.length > 0 ? news : (defaultNewsObj as any)?.results || [];

  const data = allArticles.filter((item) => {
    if (category === 'all' || !item.category) return true;
    const cat = String(item.category).toLowerCase();
    if (category === 'public') {
      return cat.includes('tadbir') || cat.includes('ommaviy') || cat === '2' || cat === 'public';
    }
    if (category === 'university') {
      return cat.includes('universitet') || cat.includes('ilmiy') || cat.includes('yangilik') || cat === '1' || cat === 'university';
    }
    if (category === 'international') {
      return cat.includes('xalqaro') || cat === '3' || cat === 'international';
    }
    return true;
  });
  const displayData = data.length > 0 ? data : allArticles;

  const getActiveTab = () => {
    if (category === 'public') return 2;
    if (category === 'university') return 3;
    if (category === 'international') return 4;
    return 1;
  };

  const pageTitle =
    category === 'public'
      ? t('publicEvents')
      : category === 'university'
      ? t('university')
      : category === 'international'
      ? t('internationalRelations')
      : t('news');

  return (
    <>
      <TabsHeader buttons={newsTabs} activeButton={getActiveTab()} />
      <div className="newsPage">
        <h1 className="newsPage_title">{pageTitle}</h1>
        <div className="newsPage_con">
          <div className="newsPage_con_boxes">
            {displayData.map((item) => (
              <div key={item.id} className="newsPage_con_boxes_box">
                <Link to={`/news/${item.id}`}>
                  <img src={item.image} alt={item.title_uz} />
                  <h2>
                    {leng === 'uz' && item.title_uz}
                    {leng === 'ru' && (item.title_ru || item.title_uz)}
                    {leng === 'en' && (item.title_en || item.title_uz)}
                  </h2>
                </Link>
                <div>
                  <span>{item.created_at}</span>
                  <span>
                    <FaRegEye />
                    {item.views}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default NewsList;
