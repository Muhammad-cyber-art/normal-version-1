import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useCMS } from '../context/CMSContext';
import Footer from '../components/Footer';
import { yangiliklar as defaultNewsObj } from '../data/initialData';

const IoIosArrowRoundBack: React.FC = () => (
  <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
    <path d="M216.4 163.7c5.1 5 5.1 13.3.1 18.4L155.8 243h231.3c7.1 0 12.9 5.8 12.9 13s-5.8 13-12.9 13H155.8l60.8 60.9c5 5.1 4.9 13.3-.1 18.4-5.1 5-13.2 5-18.3-.1l-82.4-83c-1.1-1.2-2-2.5-2.7-4.1-.7-1.6-1-3.3-1-5 0-3.4 1.3-6.6 3.7-9.1l82.4-83c4.9-5.2 13.1-5.3 18.2-.3z"></path>
  </svg>
);

export const NewsDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { leng } = useLanguage();
  const { news } = useCMS();

  const allArticles =
    news && news.length > 0 ? news : (defaultNewsObj as any)?.results || [];
  const data = allArticles.find((a: any) => String(a.id) === String(id)) || null;

  if (!data) {
    return null;
  }

  return (
    <>
      <div className="newsPageInfo">
        <div className="newsPageInfo_header">
          <div className="newsPageInfo_header_btn">
            <Link to={'/newsAll'}>
              <button>
                <IoIosArrowRoundBack />
              </button>
            </Link>
            <span>{data.created_at}</span>
          </div>
          <h1>
            {leng === 'uz' && data.title_uz}
            {leng === 'ru' && (data.title_ru || data.title_uz)}
            {leng === 'en' && (data.title_en || data.title_uz)}
          </h1>
        </div>
        <div className="newsPageInfo_con">
          <img src={data.image} alt="" />
          {data.image_2 ? <img src={data.image_2} alt="" /> : null}
          {data.image_3 ? <img src={data.image_3} alt="" /> : null}
          {data.image_4 ? <img src={data.image_4} alt="" /> : null}
          {data.image_5 ? <img src={data.image_5} alt="" /> : null}
          <div>
            <div
              className="rich-html-content multiline-text"
              dangerouslySetInnerHTML={{
                __html:
                  leng === 'uz'
                    ? data.desc_uz || data.content_uz || ''
                    : leng === 'ru'
                    ? data.desc_ru ||
                      data.content_ru ||
                      data.desc_uz ||
                      data.content_uz ||
                      ''
                    : data.desc_en ||
                      data.content_en ||
                      data.desc_uz ||
                      data.content_uz ||
                      '',
              }}
            />
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default NewsDetail;
