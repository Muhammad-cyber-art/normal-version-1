import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useCMS } from '../context/CMSContext';
import Footer from '../components/Footer';

const FaRegEye: React.FC = () => (
  <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 576 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
    <path d="M288 144a110.94 110.94 0 0 0-31.24 5 55.4 55.4 0 0 1 7.24 27 56 56 0 0 1-56 56 55.4 55.4 0 0 1-27-7.24A111.71 111.71 0 1 0 288 144zm284.52 97.4C518.29 135.59 410.93 64 288 64S57.68 135.64 3.48 241.41a32.35 32.35 0 0 0 0 29.19C57.71 376.41 165.07 448 288 448s230.32-71.64 284.52-177.41a32.35 32.35 0 0 0 0-29.19zM288 400c-98.65 0-189.09-55-237.93-144C98.91 167 189.34 112 288 112s189.09 55 237.93 144C477.1 345 386.66 400 288 400z"></path>
  </svg>
);

const IoIosArrowRoundBack: React.FC = () => (
  <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
    <path d="M216.4 163.7c5.1 5 5.1 13.3.1 18.4L155.8 243h231.3c7.1 0 12.9 5.8 12.9 13s-5.8 13-12.9 13H155.8l60.8 60.9c5 5.1 4.9 13.3-.1 18.4-5.1 5-13.2 5-18.3-.1l-82.4-83c-1.1-1.2-2-2.5-2.7-4.1-.7-1.6-1-3.3-1-5 0-3.4 1.3-6.6 3.7-9.1l82.4-83c4.9-5.2 13.1-5.3 18.2-.3z"></path>
  </svg>
);

export const Articles: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const { leng } = useLanguage();
  const { articles } = useCMS();

  if (id) {
    const item =
      articles.find((a) => String(a.id) === String(id)) || articles[0];

    return (
      <>
        <div className="newsPageInfo">
          <div className="newsPageInfo_header">
            <div className="newsPageInfo_header_btn">
              <Link to={'/qqk'}>
                <button>
                  <IoIosArrowRoundBack />
                </button>
              </Link>
              <span>{item?.created_at}</span>
            </div>
            <h1>
              {leng === 'uz' && item?.title_uz}
              {leng === 'ru' && (item?.title_ru || item?.title_uz)}
              {leng === 'en' && (item?.title_en || item?.title_uz)}
            </h1>
          </div>
          <div className="newsPageInfo_con">
            {item?.image && <img src={item.image} alt="" />}
            <div>
              <div
                className="rich-html-content multiline-text"
                dangerouslySetInnerHTML={{
                  __html:
                    leng === 'uz'
                      ? item?.desc_uz || ''
                      : leng === 'ru'
                      ? item?.desc_ru || item?.desc_uz || ''
                      : item?.desc_en || item?.desc_uz || '',
                }}
              />
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <div className="newsPage">
        <h1 className="newsPage_title">
          {leng === 'uz' ? 'Maqolalar' : leng === 'ru' ? 'Статьи' : 'Articles'}
        </h1>
        <div className="newsPage_con">
          <div className="newsPage_con_boxes">
            {articles.map((item) => (
              <div key={item.id} className="newsPage_con_boxes_box">
                <Link to={`/qqk/${item.id}`}>
                  <img
                    src={
                      item.image ||
                      '/static/media/newUn.53f14a762b728dfaa793.png'
                    }
                    alt={item.title_uz}
                  />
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
                    {item.views ?? item.viewers ?? 0}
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

export default Articles;
