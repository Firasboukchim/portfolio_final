import { ArrowLeft, Database, Wrench, Lightbulb, Target } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';
import { projects, Project } from '../data/projectsData';

interface ProjectDetailProps {
  projectId: string;
  onBack: () => void;
}

export function ProjectDetail({ projectId, onBack }: ProjectDetailProps) {
  const { language } = useLanguage();
  const t = translations[language];

  const project = projects.find(p => p.id === projectId);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white pt-20">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            {language === 'en' ? 'Project not found' : 'Projet introuvable'}
          </h2>
          <button
            onClick={onBack}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-all"
          >
            {t.projects.backToProjects}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 pt-28 pb-20">
      <div className="max-w-5xl mx-auto px-6">
        <button
          onClick={onBack}
          className="flex items-center gap-3 text-blue-600 hover:text-blue-700 mb-10 text-lg font-semibold group"
        >
          <ArrowLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
          {t.projects.backToProjects}
        </button>

        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-10 py-12">
            <span className="inline-block px-4 py-2 bg-white/20 rounded-full text-white text-sm font-semibold mb-4">
              {project.category === 'data-analysis' ? t.projects.dataAnalysis : t.projects.platforms}
            </span>
            <h1 className="text-5xl font-bold text-white mb-4">
              {project.title[language]}
            </h1>
            <p className="text-2xl text-blue-100 leading-relaxed">
              {project.shortDescription[language]}
            </p>
          </div>

          <div className="p-10 space-y-12">
            <section>
              <h2 className="text-3xl font-bold text-blue-900 mb-4">
                {language === 'en' ? 'Overview' : 'Aperçu'}
              </h2>
              <p className="text-xl text-gray-700 leading-relaxed">
                {project.businessDescription[language]}
              </p>
            </section>

            <section className="bg-blue-50 rounded-xl p-8 border border-blue-100">
              <div className="flex items-center gap-3 mb-4">
                <Target className="w-8 h-8 text-blue-600" />
                <h2 className="text-3xl font-bold text-blue-900">
                  {language === 'en' ? 'Business Problem' : 'Problème métier'}
                </h2>
              </div>
              <p className="text-xl text-gray-700 leading-relaxed">
                {project.businessProblem[language]}
              </p>
            </section>

            <section className="bg-gray-50 rounded-xl p-8 border border-gray-200">
              <div className="flex items-center gap-3 mb-4">
                <Database className="w-8 h-8 text-blue-600" />
                <h2 className="text-3xl font-bold text-blue-900">
                  {language === 'en' ? 'Dataset' : 'Jeu de données'}
                </h2>
              </div>
              <p className="text-xl text-gray-700 leading-relaxed">
                {project.dataset[language]}
              </p>
            </section>

            <section>
              <div className="flex items-center gap-3 mb-6">
                <Wrench className="w-8 h-8 text-blue-600" />
                <h2 className="text-3xl font-bold text-blue-900">
                  {language === 'en' ? 'Tools & Technologies' : 'Outils & Technologies'}
                </h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {project.tools.map((tool, index) => (
                  <span
                    key={index}
                    className="px-6 py-3 bg-blue-100 text-blue-900 rounded-lg font-semibold text-lg"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </section>

            <section className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-8 border border-blue-100">
              <h2 className="text-3xl font-bold text-blue-900 mb-6">
                {language === 'en' ? 'Methodology' : 'Méthodologie'}
              </h2>
              <ol className="space-y-4">
                {project.methodology[language].map((step, index) => (
                  <li key={index} className="flex gap-4">
                    <span className="flex-shrink-0 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                      {index + 1}
                    </span>
                    <span className="text-xl text-gray-700 leading-relaxed pt-1">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </section>

            <section className="bg-gradient-to-br from-green-50 to-blue-50 rounded-xl p-8 border border-green-100">
              <div className="flex items-center gap-3 mb-6">
                <Lightbulb className="w-8 h-8 text-blue-600" />
                <h2 className="text-3xl font-bold text-blue-900">
                  {language === 'en' ? 'Key Insights & Impact' : 'Insights clés & Impact'}
                </h2>
              </div>
              <ul className="space-y-4">
                {project.insights[language].map((insight, index) => (
                  <li key={index} className="flex gap-3">
                    <span className="text-green-600 text-2xl flex-shrink-0 mt-1">✓</span>
                    <span className="text-xl text-gray-700 leading-relaxed">
                      {insight}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        <div className="mt-10 text-center">
          <button
            onClick={onBack}
            className="px-10 py-5 bg-blue-600 text-white rounded-lg text-xl font-semibold hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl inline-flex items-center gap-3"
          >
            <ArrowLeft className="w-6 h-6" />
            {t.projects.backToProjects}
          </button>
        </div>
      </div>
    </div>
  );
}
