import { FolderOpen, BarChart3, Layout, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';
import { projects } from '../data/projectsData';

interface ProjectsProps {
  onProjectClick: (projectId: string) => void;
}

export function Projects({ onProjectClick }: ProjectsProps) {
  const { language } = useLanguage();
  const t = translations[language];

  const dataAnalysisProjects = projects.filter(p => p.category === 'data-analysis');
  const platformProjects = projects.filter(p => p.category === 'platform');

  return (
    <section id="projects" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-16">
          <FolderOpen className="w-12 h-12 text-blue-600" />
          <h2 className="text-5xl font-bold text-blue-900">{t.projects.title}</h2>
        </div>

        <div className="mb-20">
          <div className="flex items-center gap-3 mb-10">
            <BarChart3 className="w-10 h-10 text-blue-600" />
            <h3 className="text-4xl font-bold text-blue-900">{t.projects.dataAnalysis}</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {dataAnalysisProjects.map((project) => (
              <div
                key={project.id}
                className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all border border-blue-100 cursor-pointer group"
                onClick={() => onProjectClick(project.id)}
              >
                <h4 className="text-2xl font-bold text-blue-900 mb-4 group-hover:text-blue-600 transition-colors">
                  {project.title[language]}
                </h4>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  {project.shortDescription[language]}
                </p>
                <div className="flex items-center gap-2 text-blue-600 font-semibold text-lg group-hover:gap-4 transition-all">
                  {t.projects.viewDetails}
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-3 mb-10">
            <Layout className="w-10 h-10 text-blue-600" />
            <h3 className="text-4xl font-bold text-blue-900">{t.projects.platforms}</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {platformProjects.map((project) => (
              <div
                key={project.id}
                className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all border border-blue-100 cursor-pointer group"
                onClick={() => onProjectClick(project.id)}
              >
                <h4 className="text-2xl font-bold text-blue-900 mb-4 group-hover:text-blue-600 transition-colors">
                  {project.title[language]}
                </h4>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  {project.shortDescription[language]}
                </p>
                <div className="flex items-center gap-2 text-blue-600 font-semibold text-lg group-hover:gap-4 transition-all">
                  {t.projects.viewDetails}
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
