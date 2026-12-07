import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useCMS } from '../context/CMSContext';
import TabsHeader from '../components/TabsHeader';
import { universityTabs } from '../data/navigationTabs';
import Footer from '../components/Footer';
import { rektorot as defaultRectorate } from '../data/initialData';

export const Rectorate: React.FC = () => {
  const { leng, t } = useLanguage();
  const { staff } = useCMS();
  const data: any[] = staff && staff.length > 0 ? staff : defaultRectorate || [];

  return (
    <>
      <TabsHeader buttons={universityTabs} activeButton={4} />
      <div className="rectorate">
        <h1 className="rectorate_title">{t('rectorate')}</h1>
        <div className="rectorate_con">
          <div className="rectorate_con_boxes">
            {data.map((item) => (
              <div key={item.id} className="rectorate_con_boxes_box">
                <div className="rectorate_con_boxes_box_left">
                  <img src={item.image} alt="" />
                </div>
                <div className="rectorate_con_boxes_box_right">
                  <h1>
                    {leng === 'uz' && item.name_uz}
                    {leng === 'ru' && (item.name_ru || item.name_uz)}
                    {leng === 'en' && (item.name_en || item.name_uz)}
                  </h1>
                  <div className="rectorate_con_boxes_box_right_con">
                    <div>
                      <p>
                        {leng === 'uz' && 'Lavozim:'}
                        {leng === 'ru' && 'Должность:'}
                        {leng === 'en' && 'Role:'}
                      </p>
                      <p>
                        {leng === 'uz' && (item.lavozim_uz || item.position_uz)}
                        {leng === 'ru' &&
                          (item.lavozim_ru ||
                            item.position_ru ||
                            item.lavozim_uz)}
                        {leng === 'en' &&
                          (item.lavozim_en ||
                            item.position_en ||
                            item.lavozim_uz)}
                      </p>
                    </div>
                    <div>
                      <p>
                        {leng === 'uz' && 'Qabul vaqti:'}
                        {leng === 'ru' && 'Время приема:'}
                        {leng === 'en' && 'Reception Time:'}
                      </p>
                      <p>
                        {leng === 'uz' &&
                          (item.uchrashuv_vaqti_uz || item.reception_days_uz)}
                        {leng === 'ru' &&
                          (item.uchrashuv_vaqti_ru ||
                            item.uchrashuv_vaqti_uz ||
                            item.reception_days_uz)}
                        {leng === 'en' &&
                          (item.uchrashuv_vaqti_en ||
                            item.uchrashuv_vaqti_uz ||
                            item.reception_days_uz)}
                      </p>
                    </div>
                    <div>
                      <p>
                        {leng === 'uz' && 'Telefon:'}
                        {leng === 'ru' && 'Телефон:'}
                        {leng === 'en' && 'Phone:'}
                      </p>
                      <p>{item.cantact || item.phone}</p>
                    </div>
                    <div>
                      <p>
                        {leng === 'uz' && 'E-pochta:'}
                        {leng === 'ru' && 'Электронная почта:'}
                        {leng === 'en' && 'Email:'}
                      </p>
                      <p>{item.email}</p>
                    </div>
                  </div>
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

export default Rectorate;
