import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import { useLanguage } from '../context/LanguageContext';
import { useCMS, formatYandexMapEmbedUrl } from '../context/CMSContext';
import Footer from '../components/Footer';
import { studyPills } from '../data/homeData';

const FaRegEye: React.FC = () => (
  <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 576 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
    <path d="M288 144a110.94 110.94 0 0 0-31.24 5 55.4 55.4 0 0 1 7.24 27 56 56 0 0 1-56 56 55.4 55.4 0 0 1-27-7.24A111.71 111.71 0 1 0 288 144zm284.52 97.4C518.29 135.59 410.93 64 288 64S57.68 135.64 3.48 241.41a32.35 32.35 0 0 0 0 29.19C57.71 376.41 165.07 448 288 448s230.32-71.64 284.52-177.41a32.35 32.35 0 0 0 0-29.19zM288 400c-98.65 0-189.09-55-237.93-144C98.91 167 189.34 112 288 112s189.09 55 237.93 144C477.1 345 386.66 400 288 400z"></path>
  </svg>
);

export const Home: React.FC = () => {
  const { leng, t } = useLanguage();
  const {
    media,
    news,
    partners,
    plans2030,
    resourceItems,
    studyPillItems,
    translations,
    isAdminLoggedIn,
    isLiveEditMode,
  } = useCMS();
  const [scrollY, setScrollY] = useState(0);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const getColorForLetter = (index: number) => {
    return scrollY > 2100 + 120 * index ? '#0284c7' : 'black';
  };

  const getColorForLetter2 = (index: number) => {
    return scrollY > 4300 + 50 * index ? '#0284c7' : 'white';
  };

  const text = leng === 'ru' ? 'Новости' : leng === 'en' ? 'News' : 'Yangilik';
  const text2 =
    translations[leng]?.plans2030Title ||
    (leng === 'ru' ? 'Планы - 2030' : leng === 'en' ? 'Plans - 2030' : 'Rejalar - 2030');

  const titleImage =
    leng === 'uz'
      ? media.heroTitleUz
      : leng === 'ru'
      ? media.heroTitleRu
      : media.heroTitleEn;

  const newsTopLangImage =
    leng === 'uz'
      ? '/static/media/uz.7ee1ae4ed6be05a83024.png'
      : leng === 'ru'
      ? '/static/media/text.8cbf41b401f12532f27ff99133eb0d01.svg'
      : '/static/media/en.3d7971231eaae8092c45.png';

  const studentPhotos =
    media.studentPhotos && media.studentPhotos.length > 0
      ? media.studentPhotos
      : [
          '/static/media/student/student_1.jpg',
          '/static/media/student/student_2.jpg',
          '/static/media/student/student_3.jpg',
          '/static/media/student/student_4.jpg',
          '/static/media/student/student_5.jpg',
          '/static/media/student/student_6.jpg',
          '/static/media/student/student_7.jpg',
          '/static/media/student/student_8.jpg',
        ];

  const heroPortraitSrc =
    !media.heroScholarPortrait ||
    media.heroScholarPortrait.includes('shoir2.9220c38350a744394b98.png')
      ? '/static/media/hero_student_new.png'
      : media.heroScholarPortrait;

  return (
    <>
      <div className="Home">
        <div className="Home_title_png">
          <img
            className={leng === 'uz' || leng === 'en' ? 'imgtop' : 'imgRus'}
            src={titleImage}
            alt="Title Image"
          />
        </div>
        <div className="Home_Images">
          <div className="Home_Images_userImg">
            <img src={heroPortraitSrc} alt="User" />
          </div>
          <div className="Home_Images_ranchImage">
            <div className="Home_Images_ranchImage_after">
              <img
                src={
                  scrollY < 460
                    ? media.heroBuildingDay
                    : media.heroBuildingNight
                }
                alt="Building"
              />
            </div>
            <div className="Home_Images_ranchImage_before">
              <img src={media.heroBuildingNight} alt="Building Before" />
            </div>
          </div>
          <div className="Home_Images_logo">
            <img
              src="/static/media/logoRight1.701ec19f51fdaf1b64f2aa51fff6cf22.svg"
              alt=""
            />
            <img
              src="/static/media/logoRight2.a376b4835777eeeefa4553e2e4b03df1.svg"
              alt=""
            />
            <img
              src="/static/media/logoRight3.c7e2f6e670c9d427ebb708ce04df77df.svg"
              alt=""
            />
          </div>
        </div>
        <div className="headerContact">
          {(isAdminLoggedIn || isLiveEditMode) && (
            <Link
              to="/admin/sections?tab=contacts"
              style={{
                position: 'absolute',
                top: '-34px',
                right: '10px',
                zIndex: 40,
                background: '#0284c7',
                color: '#ffffff',
                padding: '5px 12px',
                borderRadius: '10px',
                fontSize: '11px',
                fontWeight: 700,
                textDecoration: 'none',
                boxShadow: '0 4px 12px rgba(2,132,199,0.35)',
              }}
            >
              ✎ Aloqa va tarmoqlarni tahrirlash
            </Link>
          )}
          <div className="headerContact_contact">
            <a
              href={`tel:${(media.contactPhone || '(62) 227 77 72').replace(/[^+\d]/g, '')}`}
              className="headerContact_contact_phone"
              style={{ textDecoration: 'none' }}
            >
              <img
                src="/static/media/operatorSmail.0a224c369eb7cb76a3ed14b07f3a2efa.svg"
                alt=""
              />
              <p>{media.contactPhone || translations[leng]?.phone || '(62) 227 77 72'}</p>
            </a>
            <div className="headerContact_contact_mIcon">
              <a
                href={media.instagramUrl || 'https://www.instagram.com/tdiutf/'}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="/static/media/instagramIcon.dbcfca19fa1cfe74b003e6e76ec59e1d.svg"
                  alt="Instagram"
                />
              </a>
              <a
                href={media.telegramUrl || 'https://t.me/TDIUTF'}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="/static/media/telegramIcon.f78eb09486f26adfebdf7000511389ae.svg"
                  alt="Telegram"
                />
              </a>
              <a
                href={media.youtubeUrl || 'https://www.youtube.com/@tdiutf'}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="/static/media/youtubeIcon.b3d40c005cb405f5f21c0e740d08756b.svg"
                  alt="YouTube"
                />
              </a>
              <a href={`mailto:${media.contactEmail || 'info@tdiutf.uz'}`}>
                <img
                  src="/static/media/mailIcon.a7d210a22e6d0faa77b513d18bb9115f.svg"
                  alt="Email"
                />
              </a>
            </div>
          </div>
          <div className="headerContact_line"></div>
        </div>
      </div>

      <div className="home_about_Con" style={{ position: 'relative' }}>
        {(isAdminLoggedIn || isLiveEditMode) && (
          <Link
            to="/admin/sections?tab=homeBlocks"
            style={{
              position: 'absolute',
              top: '16px',
              right: '5%',
              zIndex: 30,
              background: '#0284c7',
              color: '#ffffff',
              padding: '6px 14px',
              borderRadius: '10px',
              fontSize: '12px',
              fontWeight: 700,
              textDecoration: 'none',
              boxShadow: '0 4px 12px rgba(2,132,199,0.35)',
            }}
          >
            ✎ Statistika va ko'rsatkichlarni tahrirlash
          </Link>
        )}
        <div className="home_about">
          <p className="home_about_title">{t('weHave')}</p>
          <div className="home_about_about">
            <div className="home_about_about_left">
              <img
                src="/static/media/logoRight1.701ec19f51fdaf1b64f2aa51fff6cf22.svg"
                alt=""
              />
              <img
                src="/static/media/logoRight2.a376b4835777eeeefa4553e2e4b03df1.svg"
                alt=""
              />
              <img
                src="/static/media/logoRight3.c7e2f6e670c9d427ebb708ce04df77df.svg"
                alt=""
              />
            </div>
            <div className="home_about_about_main">
              <div>
                <span>{media.statTeachersCount || '180'}</span>
                <p className="home_about_about_main_thin">{t('teachers')}</p>
              </div>
              <div>
                <span>{media.statFieldsCount || '40'}</span>
                <p className="home_about_about_main_thin">{t('popularFields')}</p>
              </div>
              <div>
                <span>{media.statStudentsCount || '7 124'}</span>
                <p className="home_about_about_main_thin">{t('coolStudents')}</p>
              </div>
            </div>
            <div className="home_about_about_right">
              <img
                src="/static/media/logoRight1.701ec19f51fdaf1b64f2aa51fff6cf22.svg"
                alt=""
              />
              <img
                src="/static/media/logoRight2.a376b4835777eeeefa4553e2e4b03df1.svg"
                alt=""
              />
              <img
                src="/static/media/logoRight3.c7e2f6e670c9d427ebb708ce04df77df.svg"
                alt=""
              />
            </div>
          </div>
        </div>
      </div>

      <div className="homeSwiper">
        <p>{t('studentLife')}</p>
        <Swiper
          slidesPerView={1.5}
          centeredSlides={true}
          spaceBetween={0}
          pagination={{ clickable: true }}
          onSlideChange={(swiper) => setActiveSlideIndex(swiper.realIndex)}
          autoplay={{ delay: 2000, disableOnInteraction: false }}
          loop={true}
          breakpoints={{
            320: { slidesPerView: 1.2, spaceBetween: 10 },
            640: { slidesPerView: 1.5, spaceBetween: 20 },
            1024: { slidesPerView: 5.5, spaceBetween: 30 },
          }}
          modules={[Autoplay]}
          className="mySwiper"
        >
          {studentPhotos.map((imgSrc, index) => (
            <SwiperSlide
              key={index}
              style={{ opacity: index === activeSlideIndex ? 1 : 0.5 }}
            >
              <img src={imgSrc} alt={`Slide ${index + 1}`} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div style={{ position: 'relative' }}>
        {(isAdminLoggedIn || isLiveEditMode) && (
          <Link
            to="/admin/sections?tab=contacts"
            style={{
              position: 'absolute',
              top: '10px',
              right: '5%',
              zIndex: 30,
              background: '#0284c7',
              color: '#ffffff',
              padding: '6px 14px',
              borderRadius: '10px',
              fontSize: '12px',
              fontWeight: 700,
              textDecoration: 'none',
              boxShadow: '0 4px 12px rgba(2,132,199,0.35)',
            }}
          >
            ✎ Instagram (@tdiutf) tahrirlash
          </Link>
        )}
        <a
          className="instaLink"
          href={media.instagramUrl || 'https://www.instagram.com/tdiutf/'}
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className="instaAnimation">
            <img src="/static/media/gifInsta.16c47e8e86e4c96d9eb0.gif" alt="" />
            <img
              src="/static/media/instagramIcon.dbcfca19fa1cfe74b003e6e76ec59e1d.svg"
              alt=""
            />
            <p>{media.instagramHandle || '@tdiutf'}</p>
          </div>
        </a>
      </div>

      <div className="home_zyafka" style={{ position: 'relative' }}>
        {(isAdminLoggedIn || isLiveEditMode) && (
          <Link
            to="/admin/sections?tab=homeBlocks"
            style={{
              position: 'absolute',
              top: '16px',
              right: '5%',
              zIndex: 30,
              background: '#0284c7',
              color: '#ffffff',
              padding: '6px 14px',
              borderRadius: '10px',
              fontSize: '12px',
              fontWeight: 700,
              textDecoration: 'none',
              boxShadow: '0 4px 12px rgba(2,132,199,0.35)',
            }}
          >
            ✎ Qabul va Resurslar blokini tahrirlash
          </Link>
        )}
        <div className="home_zyafka_box">
          <div className="home_zyafka_box_rigth">
            <img src={media.admissionBannerImg} alt="" />
          </div>
          <div className="home_zyafka_box_left">
            <div className="home_zyafka_box_left_texts">
              <p>{t('onlineAdmissionTitle')}</p>
              <p>{t('onlineAdmissionPrompt')}</p>
            </div>
            <a href={media.admissionUrl || 'https://qabul.tdiutf.uz'}>
              <button>{t('submissionDocuments')}</button>
            </a>
          </div>
        </div>
      </div>

      <div className="resurce">
        <div className="resurce_con">
          <p className="resurce_title">{t('resources')}</p>
          <div className="resurce_boxes">
            <div className="resurce_boxes_top">
              <a
                href={media.hemisUrl || 'https://hemis.tsue.uz/dashboard/login'}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="resurce_boxes_top_box">
                  <p>HEMIS</p>
                  <img
                    src="/static/media/userLogin.274ae05b0e599ce3b98a533e5d1bdd6b.svg"
                    alt=""
                  />
                </div>
              </a>
              {resourceItems.map((resItem) => {
                const label =
                  leng === 'ru'
                    ? resItem.title_ru || resItem.title_uz
                    : leng === 'en'
                      ? resItem.title_en || resItem.title_uz
                      : resItem.title_uz;
                const isExternal = /^https?:\/\//i.test(resItem.url);
                return isExternal ? (
                  <a
                    key={resItem.id}
                    href={resItem.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <div className="resurce_boxes_top_box">
                      <p>{label}</p>
                    </div>
                  </a>
                ) : (
                  <Link key={resItem.id} to={resItem.url || '/section/library'}>
                    <div className="resurce_boxes_top_box">
                      <p>{label}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="newsTop">
        <div className="newsTopTitle">
          <img
            className={
              leng === 'uz'
                ? 'uznewsimg'
                : leng === 'ru'
                ? 'runewsimg'
                : 'ennewsimg'
            }
            src={newsTopLangImage}
            alt=""
          />
          <img
            src="/static/media/Subtract.fcbe77438469d319387870e2df185242.svg"
            alt=""
          />
        </div>
      </div>

      <div className="news">
        <div className="sticky-element">
          {Array.from(text).map((char, index) => (
            <span
              key={index}
              style={{
                color: getColorForLetter(index),
                WebkitTextFillColor: getColorForLetter(index),
                transition: 'color 0.3s ease',
                display: 'inline-block',
                fontWeight: 900,
              }}
            >
              {char}
            </span>
          ))}
        </div>

        <Link to="/newsAll">
          <button className="newsBtn">{t('moreNews')}</button>
        </Link>

        <div className="news_content">
          {news.slice(0, 3).map((item) => (
            <div key={item.id} className="news_content_boxes">
              <Link to={`/news/${item.id}`}>
                <img src={item.image} alt={item.title_uz} />
              </Link>
              <p className="news_content_boxes_title">
                {leng === 'uz' && item.title_uz}
                {leng === 'ru' && (item.title_ru || item.title_uz)}
                {leng === 'en' && (item.title_en || item.title_uz)}
              </p>
              <div className="news_content_boxes_footer">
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

      <div className="study" style={{ position: 'relative' }}>
        {(isAdminLoggedIn || isLiveEditMode) && (
          <Link
            to="/admin/directions"
            style={{
              position: 'absolute',
              top: '16px',
              right: '5%',
              zIndex: 30,
              background: '#0284c7',
              color: '#ffffff',
              padding: '7px 14px',
              borderRadius: '10px',
              fontSize: '12px',
              fontWeight: 700,
              textDecoration: 'none',
              boxShadow: '0 4px 12px rgba(2,132,199,0.35)',
            }}
          >
            ✎ Ta'lim yo'nalishlari tugmalarini tahrirlash
          </Link>
        )}
        <p className="study_title">{t('fieldsOfStudy')}</p>
        <div className="study_btnAnim">
          {(() => {
            const groupedRows =
              studyPillItems && studyPillItems.length > 0
                ? Array.from(
                    studyPillItems.reduce((map, pill) => {
                      const r = pill.row || 1;
                      if (!map.has(r)) map.set(r, []);
                      map.get(r)!.push(pill);
                      return map;
                    }, new Map<number, typeof studyPillItems>())
                  )
                    .sort((a, b) => a[0] - b[0])
                    .map(([, items]) => items)
                : studyPills;

            return groupedRows.map((group, groupIndex) => (
              <div
                key={groupIndex}
                className={
                  groupIndex % 2 === 0
                    ? 'study_btnAnim_line'
                    : 'study_btnAnim_line_R'
                }
              >
                {group.map((item, itemIndex) => (
                  <button key={(item as any).id || itemIndex}>
                    {item.icon && <img src={item.icon} alt="" />}
                    {item[leng] || item.uz}
                  </button>
                ))}
              </div>
            ));
          })()}
        </div>
        <Link className="study_btnBottm" to="/napravleniya">
          <button>{t('details')}</button>
        </Link>
      </div>

      <div className="plan">
        <div className="plan_video">
          <iframe
            width="560"
            height="315"
            src={media.youtubeVideoUrl}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; clipboard-write; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
        <div className="plan_imageUn">
          <img
            className="plan_bg_svg_desktop"
            src="/static/media/unBg.c7af3acba4dc731d08f5c1aaba68a502.svg"
            alt=""
          />
          <img
            className="plan_bg_svg_mobile"
            src="/static/media/BgTdiutfRes.svg"
            alt=""
          />
          <img
            className="plan_building_desktop"
            src={media.planBuildingImage || '/static/media/tdiutfBgDark.png?v=3'}
            alt=""
          />
          <img
            className="plan_building_mobile"
            src={media.planBuildingImage || '/static/media/tdiutfRes1.png?v=3'}
            alt=""
          />
          {(isAdminLoggedIn || isLiveEditMode) && (
            <Link
              to="/admin/sections?tab=plans2030"
              style={{
                position: 'absolute',
                top: '12px',
                right: '5%',
                zIndex: 40,
                background: '#0284c7',
                color: '#ffffff',
                padding: '7px 14px',
                borderRadius: '10px',
                fontSize: '12px',
                fontWeight: 700,
                textDecoration: 'none',
                boxShadow: '0 4px 14px rgba(2,132,199,0.4)',
              }}
            >
              ✎ Bino rasmini tahrirlash
            </Link>
          )}
        </div>
        <div className="plan_indfos">
          <div className="plan_indfos_boxes">
            {plans2030.map((planItem, idx) => {
              const planText =
                leng === 'ru'
                  ? planItem.text_ru || planItem.text_uz
                  : leng === 'en'
                  ? planItem.text_en || planItem.text_uz
                  : planItem.text_uz;
              const planImages =
                Array.isArray(planItem.images) && planItem.images.length > 0
                  ? planItem.images
                  : [media.plan1Img, media.plan2Img, media.plan3Img, media.plan4Img];
              return (
                <div key={planItem.id || idx} className="plan_indfos_box">
                  <div className="plan_indfos_box_left">
                    <h1>{planItem.number || String(idx + 1).padStart(2, '0')}</h1>
                    <p>{planText}</p>
                  </div>
                  <div className="plan_indfos_box_right">
                    {planImages.map((imgUrl, imgIdx) => (
                      <img key={imgIdx} src={imgUrl} alt="" />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="plan_indfos_right">
            {Array.from(text2).map((char, index) => (
              <span
                key={index}
                style={{
                  WebkitTextFillColor: getColorForLetter2(index),
                  transition: 'color 0.3s ease',
                }}
              >
                {char}
              </span>
            ))}
          </div>

          {(isAdminLoggedIn || isLiveEditMode) && (
            <Link
              to="/admin/sections?tab=plans2030"
              style={{
                position: 'absolute',
                top: '1.5vw',
                left: '5%',
                zIndex: 30,
                background: '#0284c7',
                color: '#ffffff',
                padding: '8px 16px',
                borderRadius: '12px',
                fontSize: '12px',
                fontWeight: 700,
                textDecoration: 'none',
                boxShadow: '0 4px 14px rgba(2,132,199,0.4)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <span>✎ Rejalar - 2030 bo'limini tahrirlash</span>
            </Link>
          )}
        </div>
      </div>

      <div className="partnor">
        <p className="partnor_title">{t('partners')}</p>
        <Swiper
          spaceBetween={30}
          slidesPerView={3}
          autoplay={{ delay: 1000, disableOnInteraction: false }}
          loop={true}
          breakpoints={{
            640: { slidesPerView: 1, spaceBetween: 10 },
            768: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 7, spaceBetween: 30 },
          }}
          modules={[Autoplay]}
        >
          {partners.map((partner) => (
            <SwiperSlide key={partner.id}>
              <a
                href={partner.url_link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={partner.image}
                  alt={`Partner ${partner.id}`}
                  style={{ width: '90px', height: 'auto' }}
                />
              </a>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="footer">
        <div
          className="map"
          style={{
            position: 'relative',
            overflow: 'hidden',
            height: '72vh',
          }}
        >
          {(isAdminLoggedIn || isLiveEditMode) && (
            <Link
              to="/admin/sections?tab=contacts"
              style={{
                position: 'absolute',
                top: '16px',
                right: '20px',
                zIndex: 30,
                background: '#0284c7',
                color: '#ffffff',
                padding: '8px 16px',
                borderRadius: '12px',
                fontSize: '12px',
                fontWeight: 700,
                textDecoration: 'none',
                boxShadow: '0 4px 14px rgba(2,132,199,0.4)',
              }}
            >
              ✎ Xarita manzilini tahrirlash
            </Link>
          )}
          <iframe
            src={formatYandexMapEmbedUrl(media.mapEmbedUrl)}
            width="1140"
            height="600"
            frameBorder="0"
            title="Yandex Map"
            style={{
              width: '100%',
              height: 'calc(100% + 120px)',
              marginBottom: '-120px',
              border: 0,
              display: 'block',
            }}
          ></iframe>
        </div>
        <Footer />
      </div>
    </>
  );
};

export default Home;
