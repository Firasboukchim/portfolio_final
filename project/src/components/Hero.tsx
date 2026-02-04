import { Download, ArrowDown } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';

interface HeroProps {
  onNavigate: (section: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const { language } = useLanguage();
  const t = translations[language];

  const handleDownloadCV = () => {
    const link = document.createElement('a');
    link.href = t.hero.downloadLink;
    link.download = t.hero.downloadLink.split('/').pop() || 'cv.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-50 pt-20">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h1 className="text-6xl md:text-7xl font-bold text-blue-900 mb-6 leading-tight">
          Firas Boukhchim
        </h1>
        <p className="text-3xl md:text-4xl font-semibold text-blue-700 mb-8">
          {t.hero.title}
        </p>
        <p className="text-xl md:text-2xl text-gray-700 mb-12 max-w-4xl mx-auto leading-relaxed">
          {t.hero.subtitle}
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <button
            onClick={() => onNavigate('projects')}
            className="px-10 py-5 bg-blue-600 text-white rounded-lg text-xl font-semibold hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl flex items-center gap-3"
          >
            {t.hero.viewProjects}
            <ArrowDown className="w-6 h-6" />
          </button>

          <button
            onClick={handleDownloadCV}
            className="px-10 py-5 bg-white text-blue-600 rounded-lg text-xl font-semibold border-2 border-blue-600 hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl flex items-center gap-3"
          >
            {t.hero.downloadCV}
            <Download className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
}
