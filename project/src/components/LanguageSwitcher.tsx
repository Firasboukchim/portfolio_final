import { Globe } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-2 bg-white rounded-lg shadow-sm px-4 py-2 border border-gray-200">
      <Globe className="w-5 h-5 text-blue-600" />
      <button
        onClick={() => setLanguage('en')}
        className={`px-3 py-1 rounded font-medium transition-all ${
          language === 'en'
            ? 'bg-blue-600 text-white'
            : 'text-gray-600 hover:text-blue-600'
        }`}
      >
        EN
      </button>
      <span className="text-gray-300">|</span>
      <button
        onClick={() => setLanguage('fr')}
        className={`px-3 py-1 rounded font-medium transition-all ${
          language === 'fr'
            ? 'bg-blue-600 text-white'
            : 'text-gray-600 hover:text-blue-600'
        }`}
      >
        FR
      </button>
    </div>
  );
}
