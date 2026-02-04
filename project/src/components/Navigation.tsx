import { LanguageSwitcher } from './LanguageSwitcher';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';

interface NavigationProps {
  onNavigate: (section: string) => void;
}

export function Navigation({ onNavigate }: NavigationProps) {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <button
            onClick={() => onNavigate('hero')}
            className="text-2xl font-bold text-blue-900"
          >
            Firas Boukhchim
          </button>

          <div className="flex items-center gap-8">
            <div className="hidden md:flex gap-8">
              <button
                onClick={() => onNavigate('about')}
                className="text-lg text-gray-700 hover:text-blue-600 transition-colors font-medium"
              >
                {t.nav.about}
              </button>
              <button
                onClick={() => onNavigate('skills')}
                className="text-lg text-gray-700 hover:text-blue-600 transition-colors font-medium"
              >
                {t.nav.skills}
              </button>
              <button
                onClick={() => onNavigate('projects')}
                className="text-lg text-gray-700 hover:text-blue-600 transition-colors font-medium"
              >
                {t.nav.projects}
              </button>
              <button
                onClick={() => onNavigate('certificates')}
                className="text-lg text-gray-700 hover:text-blue-600 transition-colors font-medium"
              >
                {language === 'en' ? 'Certifications' : 'Certifications'}
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="text-lg text-gray-700 hover:text-blue-600 transition-colors font-medium"
              >
                {t.nav.contact}
              </button>
            </div>

            <LanguageSwitcher />
          </div>
        </div>
      </div>
    </nav>
  );
}