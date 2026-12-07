import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useCMS } from '../context/CMSContext';
import { universityTabs } from '../data/navigationTabs';

export interface TabButton {
  id: number;
  name_uz: string;
  name_ru: string;
  name_en: string;
  link: string;
}

export const TabsHeader: React.FC<{
  buttons: TabButton[];
  activeButton: number;
  setActiveButton?: (id: number) => void;
}> = ({ buttons, activeButton, setActiveButton }) => {
  const { leng } = useLanguage();
  const { navSections } = useCMS();
  const location = useLocation();

  const resolvedButtons: TabButton[] =
    buttons === universityTabs
      ? navSections
          .filter((s) => s.showInUniversityTabs)
          .map((s) => ({
            id: s.id,
            name_uz: s.name_uz,
            name_ru: s.name_ru || s.name_uz,
            name_en: s.name_en || s.name_uz,
            link: s.link,
          }))
      : buttons;

  return (
    <div className="btnHeader">
      {resolvedButtons.map((button) => {
        const isActive =
          activeButton === button.id || location.pathname === button.link;
        return (
          <Link key={button.id} to={button.link}>
            <button
              className={isActive ? 'active' : ''}
              onClick={() => setActiveButton && setActiveButton(button.id)}
            >
              {leng === 'uz' && button.name_uz}
              {leng === 'ru' && (button.name_ru || button.name_uz)}
              {leng === 'en' && (button.name_en || button.name_uz)}
            </button>
          </Link>
        );
      })}
    </div>
  );
};

export default TabsHeader;
