import { User, GraduationCap, Briefcase } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';

export function About() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section id="about" className="py-32 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-12">
          <User className="w-12 h-12 text-blue-600" />
          <h2 className="text-5xl font-bold text-blue-900">{t.about.title}</h2>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-10 shadow-lg border border-blue-100">
          <p className="text-xl text-gray-700 leading-relaxed mb-10">
            {t.about.description}
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-md border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <GraduationCap className="w-8 h-8 text-blue-600" />
                <h3 className="text-2xl font-semibold text-blue-900">
                  {language === 'en' ? 'Education' : 'Formation'}
                </h3>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-lg font-semibold text-gray-800">
                    {language === 'en'
                      ? "Master's in Data Science & Business Analytics"
                      : 'Master en Data Science & Business Analytics'}
                  </p>
                  <p className="text-gray-600">
                    {language === 'en'
                      ? 'Virtual University of Tunis (UVT)'
                      : 'Université Virtuelle de Tunis (UVT)'}
                  </p>
                  <p className="text-gray-500">2024 - Present</p>
                </div>
                <div>
                  <p className="text-lg font-semibold text-gray-800">
                    {language === 'en'
                      ? "Bachelor's in Business Intelligence"
                      : 'Licence en Business Intelligence'}
                  </p>
                  <p className="text-gray-600">
                    {language === 'en'
                      ? 'Higher Institute of Computer Science Mahdia'
                      : 'Institut Supérieur d\'Informatique Mahdia'}
                  </p>
                  <p className="text-gray-500">2021 - 2024</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <Briefcase className="w-8 h-8 text-blue-600" />
                <h3 className="text-2xl font-semibold text-blue-900">
                  {language === 'en' ? 'Experience' : 'Expérience'}
                </h3>
              </div>
              <div>
                <p className="text-lg font-semibold text-gray-800">
                  {language === 'en' ? 'Intern' : 'Stagiaire'}
                </p>
                <p className="text-blue-600 font-medium">Digitalcook</p>
                <p className="text-gray-500 mb-3">01/2024 - 05/2024</p>
                <ul className="text-gray-700 space-y-2">
                  <li className="flex gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>
                      {language === 'en'
                        ? 'Designed AI-powered technical assessment platform'
                        : 'Création d\'une plateforme d\'évaluation technique intégrant l\'IA'}
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>
                      {language === 'en'
                        ? 'Built analytical modules for automated reporting'
                        : 'Développement de modules d\'analyse automatique'}
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
