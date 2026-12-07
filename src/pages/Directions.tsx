import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useCMS } from '../context/CMSContext';
import TabsHeader from '../components/TabsHeader';
import { studyTabs } from '../data/navigationTabs';
import Footer from '../components/Footer';
import {
  yonalishlar as defaultKunduzgi,
  yonalishlar_sirtqi as defaultSirtqi,
  yonalishlar_magister as defaultMagister,
} from '../data/initialData';

interface DirectionsProps {
  initialType?: 'kunduzgi' | 'sirtqi' | 'magistratura' | 'all';
}

export const Directions: React.FC<DirectionsProps> = ({
  initialType = 'all',
}) => {
  const { leng, t } = useLanguage();
  const { directions } = useCMS();

  const hasDirections = Array.isArray(directions) && directions.length > 0;
  const kunduzgiData: any[] = hasDirections
    ? directions.filter((d) => d.type === 'kunduzgi')
    : defaultKunduzgi || [];
  const sirtqiData: any[] = hasDirections
    ? directions.filter((d) => d.type === 'sirtqi')
    : defaultSirtqi || [];
  const magisterData: any[] = hasDirections
    ? directions.filter((d) => d.type === 'magistratura')
    : defaultMagister || [];

  // StudyDirections (/napravleniya)
  if (initialType === 'all') {
    const studyDirectionsData = [
      {
        title: {
          uz: 'Iqtisodiyot',
          ru: 'Экономика',
          en: 'Economy',
        },
        icon: '/static/media/globalIcon.b40153ca24c48ea7c8c947f172afe06b.svg',
      },
      {
        title: {
          uz: 'Buxgalteriya hisobi va audit',
          ru: 'Бухгалтерский учет и аудит',
          en: 'Accounting and Auditing',
        },
        icon: '/static/media/Calculate.90000776e2e2b6f45cf2ab21ecf6805c.svg',
      },
      {
        title: {
          uz: 'Menejment',
          ru: 'Менеджмент',
          en: 'Management',
        },
        icon: '/static/media/manageUser.b24294bd5127574789e5b0deccaa48e6.svg',
      },
      {
        title: {
          uz: 'Marketing',
          ru: 'Маркетинг',
          en: 'Marketing',
        },
        icon: '/static/media/garphLine.816f204608a859c6e3239993f627954a.svg',
      },
      {
        title: {
          uz: "Maktabgacha ta'lim",
          ru: 'Дошкольное образование',
          en: 'Preschool education',
        },
        icon: '/static/media/bookIcon.daecd3e91568fa73ce4d94281c56ead0.svg',
      },
      {
        title: {
          uz: 'Kompyuter injiniringi',
          ru: 'Компьютерная инженерия',
          en: 'Computer Engineering',
        },
        icon: '/static/media/KiIcon.67b4629690af6b28edd64cb0a6d266f8.svg',
      },
      {
        title: {
          uz: 'Kiberxavfsizlik injiniringi',
          ru: 'Инженерия кибербезопасности',
          en: 'Cybersecurity Engineering',
        },
        icon: '/static/media/KbIIcon.75c50d22e9c7446475492f68f27d942c.svg',
      },
      {
        title: {
          uz: 'Texnologik mashinalar va jihozlar',
          ru: 'Технологические машины и оборудование',
          en: 'Technological machines and equipment',
        },
        icon: '/static/media/masterSet.615b63fe77f1a8e1d571e38d1ed033b5.svg',
      },
      {
        title: {
          uz: 'Bank ishi va auditi',
          ru: 'Банковское дело и аудит',
          en: 'Banking and Auditing',
        },
        icon: '/static/media/bankIcon.b811bcfc96860691f3fc1ce7d6863e51.svg',
      },
      {
        title: {
          uz: 'Transport vositalari muhandisligi',
          ru: 'Транспортная инженерия',
          en: 'Transport Engineering',
        },
        icon: '/static/media/carIcon.b2dd913abd3e52bce8d2afa1838743cc.svg',
      },
      {
        title: {
          uz: 'Energetika',
          ru: 'Энергетика',
          en: 'Energy',
        },
        icon: '/static/media/enrgyIcon.9adfb62378f08475491b92bf6c9514f0.svg',
      },
      {
        title: {
          uz: 'Jismoniy madaniyat',
          ru: 'Физическая культура',
          en: 'Physical Culture',
        },
        icon: '/static/media/bollIcon.a40011a7b0799e477e3d525c29d67f90.svg',
      },
      {
        title: {
          uz: 'Filologiya va tillarni o’qitish',
          ru: 'Филология и преподавание языков',
          en: 'Philology and Language Teaching',
        },
        icon: '/static/media/bookIcon.daecd3e91568fa73ce4d94281c56ead0.svg',
      },
      {
        title: {
          uz: "Boshlang'ich ta'lim",
          ru: 'Начальное образование',
          en: 'Primary Education',
        },
        icon: '/static/media/bookIcon.daecd3e91568fa73ce4d94281c56ead0.svg',
      },
      {
        title: {
          uz: 'Pedagogika va psixologiya',
          ru: 'Педагогика и психология',
          en: 'Pedagogy and Psychology',
        },
        icon: '/static/media/miyaIcon.da1e80904040ba37d81ddc5419beeb3e.svg',
      },
      {
        title: {
          uz: 'Davolash ishi',
          ru: 'Лечебное дело',
          en: 'General Medicine',
        },
        icon: '/static/media/miyaIcon.da1e80904040ba37d81ddc5419beeb3e.svg',
      },
      {
        title: {
          uz: 'Pediatriya ishi',
          ru: 'Педиатрия',
          en: 'Pediatrics',
        },
        icon: '/static/media/miyaIcon.da1e80904040ba37d81ddc5419beeb3e.svg',
      },
      {
        title: {
          uz: 'Stomatologiya',
          ru: 'Стоматология',
          en: 'Dentistry',
        },
        icon: '/static/media/miyaIcon.da1e80904040ba37d81ddc5419beeb3e.svg',
      },
    ];

    return (
      <>
        <div className="StudyDirections">
          <div className="StudyDirections_header">
            <div className="StudyDirections_header_bg">
              <img
                src="/static/media/injinerBg.53df443812fd173e1322.png"
                alt=""
              />
              <img
                src="/static/media/injinerBg3.5102ee72504aed570f03.png"
                alt=""
              />
            </div>
            <div className="StudyDirections_header_info">
              <h1>{t('fieldsOfStudy')}</h1>
            </div>
          </div>
          <div className="StudyDirections_container">
            <div className="StudyDirections_con">
              {studyDirectionsData.map((direction, index) => (
                <div key={index} className="StudyDirections_con_box">
                  <div className="StudyDirections_con_box_top">
                    <p>{direction.title[leng]}</p>
                  </div>
                  <div className="StudyDirections_con_box_bottom">
                    <img src={direction.icon} alt={direction.title[leng]} />
                    <Link to="/kunduzgi">
                      <img
                        src="/static/media/arrowBoxIcon.8de549e76b85259712291c5d04a314f9.svg"
                        alt="Arrow Icon"
                      />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const formatContractPrice = (program: any) => {
    if (leng === 'uz' && program.kontrakt_uz) return program.kontrakt_uz;
    if (leng === 'ru' && (program.kontrakt_ru || program.kontrakt_uz))
      return program.kontrakt_ru || program.kontrakt_uz;
    if (leng === 'en' && (program.kontrakt_en || program.kontrakt_uz))
      return program.kontrakt_en || program.kontrakt_uz;
    if (program.price) {
      const suffix = leng === 'uz' ? " so'm" : leng === 'ru' ? ' сум' : ' UZS';
      return String(program.price).includes("so'm") ||
        String(program.price).includes('сум') ||
        String(program.price).includes('UZS')
        ? program.price
        : `${program.price}${suffix}`;
    }
    return '';
  };

  // Magistratura (/magistratura)
  if (initialType === 'magistratura') {
    return (
      <>
        <TabsHeader buttons={studyTabs} activeButton={3} />
        <div className="table-container">
          <h1 className="table-title">{t('master')}</h1>
          <div className="study-table-scroll">
            <table className="study-table">
              <thead>
                <tr>
                  <th>
                    {leng === 'uz'
                      ? 'Shifr'
                      : leng === 'ru'
                      ? 'Код'
                      : 'Code'}
                  </th>
                  <th>
                    {leng === 'uz' && 'Magistratura ta’lim yo’nalishlari nomi'}
                    {leng === 'ru' && 'Название направлений магистратуры'}
                    {leng === 'en' && "Name of Master's Study Directions"}
                  </th>
                  <th>
                    {leng === 'uz' && 'Kontrakt miqdori'}
                    {leng === 'ru' && 'Сумма контракта'}
                    {leng === 'en' && 'Contract Amount'}
                  </th>
                </tr>
              </thead>
              <tbody>
                {magisterData.map((program, index) => (
                  <tr key={program.id || index}>
                    <td>{program.code || index + 1}</td>
                    <td>
                      {leng === 'uz' && program.name_uz}
                      {leng === 'ru' && (program.name_ru || program.name_uz)}
                      {leng === 'en' && (program.name_en || program.name_uz)}
                    </td>
                    <td>{formatContractPrice(program)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  // Sirtqi (/sirtqi)
  if (initialType === 'sirtqi') {
    return (
      <>
        <TabsHeader buttons={studyTabs} activeButton={2} />
        <div className="table-container">
          <h1 className="table-title">{t('correspondence')}</h1>
          <div className="study-table-scroll">
            <table className="study-table">
              <thead>
                <tr>
                  <th>
                    {leng === 'uz'
                      ? 'Shifr'
                      : leng === 'ru'
                      ? 'Код'
                      : 'Code'}
                  </th>
                  <th>
                    {leng === 'uz' &&
                      "Sirtqi ta’lim yo’nalishlari nomi (o'qish muddati 5 yil)"}
                    {leng === 'ru' &&
                      'Название направлений заочного обучения (срок обучения 5 лет)'}
                    {leng === 'en' &&
                      'Name of distance learning directions (study duration 5 years)'}
                  </th>
                  <th>
                    {leng === 'uz' && 'Kontrakt miqdori'}
                    {leng === 'ru' && 'Сумма контракта'}
                    {leng === 'en' && 'Contract Amount'}
                  </th>
                </tr>
              </thead>
              <tbody>
                {sirtqiData.map((program, index) => (
                  <tr key={program.id || index}>
                    <td>{program.code || index + 1}</td>
                    <td>
                      {leng === 'uz' && program.name_uz}
                      {leng === 'ru' && (program.name_ru || program.name_uz)}
                      {leng === 'en' && (program.name_en || program.name_uz)}
                    </td>
                    <td>{formatContractPrice(program)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="eslatma">
            *60110400 - Boshlang&apos;ich ta&apos;lim va 60111200 - Jismoniy madaniyat
            yo&apos;nalishining sirtqi ta&apos;lim shakliga hujjat topshirish uchun kamida
            5 yillik pedagogik stajga ega bo&apos;lish talab qilinadi.
          </p>
          <p className="eslatma">
            **60730900 - Shahar qurilish va loyihalash va 60730100 - Arxitektura
            yo&apos;nalishlarining sirtqi ta&apos;lim shakliga talabalar imtihon asosida
            qabul qilinadi.
          </p>
        </div>
        <Footer />
      </>
    );
  }

  // Kunduzgi (/kunduzgi)
  return (
    <>
      <TabsHeader buttons={studyTabs} activeButton={1} />
      <div className="table-container">
        <h1 className="table-title">{t('fullTime')}</h1>
        <div className="study-table-scroll">
          <table className="study-table">
            <thead>
              <tr>
                <th>
                  {leng === 'uz'
                    ? 'Shifr'
                    : leng === 'ru'
                    ? 'Код'
                    : 'Code'}
                </th>
                <th>{t('fullTimeCourse')}</th>
                <th>
                  {leng === 'uz' && 'Kontrakt miqdori'}
                  {leng === 'ru' && 'Сумма контракта'}
                  {leng === 'en' && 'Contract Amount'}
                </th>
              </tr>
            </thead>
            <tbody>
              {kunduzgiData.map((program, index) => (
                <tr key={program.id || index}>
                  <td>{program.code || index + 1}</td>
                  <td>
                    {leng === 'uz' && program.name_uz}
                    {leng === 'ru' && (program.name_ru || program.name_uz)}
                    {leng === 'en' && (program.name_en || program.name_uz)}
                  </td>
                  <td>{formatContractPrice(program)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Directions;
