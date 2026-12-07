import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useCMS } from '../context/CMSContext';
import TabsHeader from '../components/TabsHeader';
import { universityTabs } from '../data/navigationTabs';
import Footer from '../components/Footer';

export const DepartmentDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { leng, t } = useLanguage();
  const { kafedras } = useCMS();

  const selectedFaculty =
    kafedras.find((item) => String(item.id) === String(id)) || kafedras[0];

  return (
    <>
      <TabsHeader buttons={universityTabs} activeButton={2} />
      <div className="department">
        <h1 className="department_title">{t('departments')}</h1>
        <div className="department_con">
          <div className="department_box">
            <div className="department_box_menu">
              <ul>
                {kafedras.map((item) => (
                  <Link key={item.id} to={`/department/${item.id}`}>
                    <li
                      className={
                        String(item.id) === String(selectedFaculty?.id)
                          ? 'active'
                          : ''
                      }
                    >
                      {leng === 'uz' && item.name_uz}
                      {leng === 'ru' && (item.name_ru || item.name_uz)}
                      {leng === 'en' && (item.name_en || item.name_uz)}
                    </li>
                  </Link>
                ))}
              </ul>
            </div>

            {selectedFaculty && (
              <div className="department_box_info">
                <img
                  src={
                    selectedFaculty.image ||
                    '/static/media/newUn.53f14a762b728dfaa793.png'
                  }
                  alt={selectedFaculty.name_uz}
                />
                <h2>
                  {leng === 'uz' && selectedFaculty.name_uz}
                  {leng === 'ru' &&
                    (selectedFaculty.name_ru || selectedFaculty.name_uz)}
                  {leng === 'en' &&
                    (selectedFaculty.name_en || selectedFaculty.name_uz)}
                </h2>
                {selectedFaculty.head_uz && (
                  <p>
                    <strong>
                      {leng === 'uz'
                        ? 'Kafedra mudiri: '
                        : leng === 'ru'
                        ? 'Заведующий кафедрой: '
                        : 'Head of Department: '}
                    </strong>
                    {leng === 'uz'
                      ? selectedFaculty.head_uz
                      : leng === 'ru'
                      ? selectedFaculty.head_ru || selectedFaculty.head_uz
                      : selectedFaculty.head_en || selectedFaculty.head_uz}
                  </p>
                )}
                {selectedFaculty.phone && (
                  <p>
                    <strong>
                      {leng === 'uz'
                        ? 'Telefon: '
                        : leng === 'ru'
                        ? 'Телефон: '
                        : 'Phone: '}
                    </strong>
                    {selectedFaculty.phone}
                  </p>
                )}
                {selectedFaculty.email && (
                  <p>
                    <strong>Email: </strong>
                    {selectedFaculty.email}
                  </p>
                )}
                <div
                  className="rich-html-content"
                  style={{ marginTop: '12px' }}
                  dangerouslySetInnerHTML={{
                    __html:
                      leng === 'uz'
                        ? selectedFaculty.content_uz || ''
                        : leng === 'ru'
                        ? selectedFaculty.content_ru ||
                          selectedFaculty.content_uz ||
                          ''
                        : selectedFaculty.content_en ||
                          selectedFaculty.content_uz ||
                          '',
                  }}
                />
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default DepartmentDetail;
