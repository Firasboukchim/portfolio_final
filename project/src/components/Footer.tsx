import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';

export function Footer() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <footer className="bg-blue-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center">
          <p className="text-2xl font-bold mb-4">Firas Boukhchim</p>
          <p className="text-lg text-blue-200 mb-6">
            {language === 'en'
              ? 'Junior Data Analyst & Data Science Student'
              : 'Analyste de données junior & étudiant en Data Science'}
          </p>
          <div className="border-t border-blue-700 pt-6">
            <p className="text-blue-200">
              &copy; {new Date().getFullYear()} Firas Boukhchim. {t.footer.rights}
            </p>
            <p className="text-blue-300 mt-2">{t.footer.builtWith}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
