import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useCMS } from '../context/CMSContext';
import Footer from '../components/Footer';
import { yonalishlar as defaultCourses } from '../data/initialData';

export const AdmissionForm: React.FC = () => {
  const { leng } = useLanguage();
  const { directions: cmsDirections } = useCMS();
  const availableDirections =
    cmsDirections && cmsDirections.length > 0 ? cmsDirections : defaultCourses;

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('+998');
  const [direction, setDirection] = useState(
    availableDirections[0]?.name_uz || 'Iqtisodiyot'
  );
  const [educationType, setEducationType] = useState('Kunduzgi');
  const [passport, setPassport] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('/api/cms/admissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: fullName,
          phone,
          passport,
          direction,
          education_type: educationType,
        }),
      });
      setSubmitted(true);
    } catch {
      setSubmitted(true);
    }
  };

  return (
    <>
      <div className="Form">
        <div className="Form_con">
          <div className="Form_con_top">
            <h1>
              {leng === 'uz'
                ? 'Hujjatlarni onlayn topshirish'
                : leng === 'ru'
                ? 'Онлайн подача документов'
                : 'Online submission of documents'}
            </h1>
            <p>
              {leng === 'uz'
                ? "Universitetga kirishga tayyormisiz? Hoziroq shaklni to'ldiring va oliy ta'limga sayohatingizni boshlang."
                : leng === 'ru'
                ? 'Готовитесь к поступлению в университет? Заполните форму прямо сейчас и начните свой путь к высшему образованию.'
                : 'Are you preparing to enter university? Fill out the form now and start your journey to higher education.'}
            </p>
          </div>

          <div className="Form_con_main">
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '2vw' }}>
                <h2>
                  {leng === 'uz'
                    ? 'Arizangiz muvaffaqiyatli qabul qilindi!'
                    : leng === 'ru'
                    ? 'Ваша заявка успешно принята!'
                    : 'Your application has been successfully received!'}
                </h2>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.2vw',
                  width: '100%',
                }}
              >
                <div className="Form_con_main_inputs">
                  <div className="Form_con_main_inputs_left">
                    <input
                      type="text"
                      required
                      placeholder="F.I.SH (Familiya, Ism, Sharifingiz)"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                  </div>
                  <div className="Form_con_main_inputs_right">
                    <input
                      type="tel"
                      required
                      placeholder="+998 90 123 45 67"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                    <input
                      type="text"
                      placeholder="Pasport seriya va raqami (AA 1234567)"
                      value={passport}
                      onChange={(e) => setPassport(e.target.value)}
                    />
                  </div>
                </div>

                <div className="Form_con_main_select">
                  <select
                    value={educationType}
                    onChange={(e) => setEducationType(e.target.value)}
                  >
                    <option value="Kunduzgi">Kunduzgi ta&apos;lim</option>
                    <option value="Sirtqi">Sirtqi ta&apos;lim</option>
                    <option value="Magistratura">Magistratura</option>
                  </select>
                </div>

                <div className="Form_con_main_select">
                  <select
                    value={direction}
                    onChange={(e) => setDirection(e.target.value)}
                  >
                    {availableDirections.map((d: any, idx: number) => (
                      <option key={idx} value={d.name_uz}>
                        {d.name_uz}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  style={{
                    background:
                      'radial-gradient(127.68% 423.02% at 31.82% -13.39%, #38bdf8 12.5%, #0369a1 100%)',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '2vw',
                    padding: '1vw 3vw',
                    fontSize: '1.1vw',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  {leng === 'uz'
                    ? 'Hujjatlarni topshirish'
                    : leng === 'ru'
                    ? 'Подать документы'
                    : 'Submit documents'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default AdmissionForm;
