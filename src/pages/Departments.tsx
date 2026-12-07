import React, { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useCMS } from '../context/CMSContext';
import TabsHeader from '../components/TabsHeader';
import { universityTabs } from '../data/navigationTabs';
import Footer from '../components/Footer';

export const Departments: React.FC = () => {
  const { leng } = useLanguage();
  const { centers } = useCMS();
  const [selectedId, setSelectedId] = useState<number | null>(
    centers?.[0]?.id || null
  );

  useEffect(() => {
    if (centers.length > 0 && !centers.some((c) => c.id === selectedId)) {
      setSelectedId(centers[0].id);
    }
  }, [centers, selectedId]);

  const selectedDepartment =
    centers.find((c) => c.id === selectedId) || centers[0] || null;

  return (
    <>
      <TabsHeader buttons={universityTabs} activeButton={3} />
      <div className="department">
        <h1 className="department_title">
          {leng === 'uz'
            ? "Markaz va bo'limlar"
            : leng === 'ru'
            ? 'Центры и Отделы'
            : 'Centers and Departments'}
        </h1>
        <div className="department_con">
          <div className="department_box">
            <div className="department_box_menu">
              <ul>
                {centers.map((department, index) => (
                  <li
                    key={department.id || index}
                    onClick={() => setSelectedId(department.id)}
                    className={
                      selectedDepartment?.id === department.id ? 'active' : ''
                    }
                  >
                    {leng === 'uz'
                      ? department.otdel_name_uz || department.name_uz
                      : leng === 'ru'
                      ? department.otdel_name_ru ||
                        department.otdel_name_uz ||
                        department.name_ru ||
                        department.name_uz
                      : department.otdel_name_en ||
                        department.otdel_name_uz ||
                        department.name_en ||
                        department.name_uz}
                  </li>
                ))}
              </ul>
            </div>
            <div className="department_box_info">
              {selectedDepartment && (
                <div className="department_profile_card">
                  <div className="department_profile_img_wrap">
                    <img
                      src={
                        selectedDepartment.image ||
                        '/static/media/newUn.53f14a762b728dfaa793.png'
                      }
                      alt={
                        selectedDepartment.name_uz ||
                        selectedDepartment.otdel_name_uz
                      }
                    />
                  </div>
                  <div className="department_profile_details">
                    <h2>
                      {leng === 'uz'
                        ? selectedDepartment.otdel_name_uz ||
                          selectedDepartment.name_uz
                        : leng === 'ru'
                        ? selectedDepartment.otdel_name_ru ||
                          selectedDepartment.otdel_name_uz ||
                          selectedDepartment.name_ru
                        : selectedDepartment.otdel_name_en ||
                          selectedDepartment.otdel_name_uz ||
                          selectedDepartment.name_en}
                    </h2>
                    {selectedDepartment.name_uz && (
                      <p>
                        <strong>
                          {leng === 'uz'
                            ? "Bo'lim boshlig'i: "
                            : leng === 'ru'
                            ? 'Руководитель отдела: '
                            : 'Head of Department: '}
                        </strong>
                        {leng === 'uz'
                          ? selectedDepartment.name_uz
                          : leng === 'ru'
                          ? selectedDepartment.name_ru ||
                            selectedDepartment.name_uz
                          : selectedDepartment.name_en ||
                            selectedDepartment.name_uz}
                      </p>
                    )}
                    {selectedDepartment.cantact && (
                      <p>
                        <strong>
                          {leng === 'uz'
                            ? 'Telefon: '
                            : leng === 'ru'
                            ? 'Телефон: '
                            : 'Phone: '}
                        </strong>
                        {selectedDepartment.cantact}
                      </p>
                    )}
                    {selectedDepartment.email && (
                      <p>
                        <strong>Email: </strong>
                        {selectedDepartment.email}
                      </p>
                    )}
                    {selectedDepartment.content_uz && (
                      <div
                        className="rich-html-content"
                        style={{ marginTop: '12px' }}
                        dangerouslySetInnerHTML={{
                          __html:
                            leng === 'uz'
                              ? selectedDepartment.content_uz
                              : leng === 'ru'
                              ? selectedDepartment.content_ru ||
                                selectedDepartment.content_uz
                              : selectedDepartment.content_en ||
                                selectedDepartment.content_uz,
                        }}
                      />
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Departments;
