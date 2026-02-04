import { BarChart3, Database, Code, Layers } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';

export function Skills() {
  const { language } = useLanguage();
  const t = translations[language];

  const skillCategories = [
    {
      icon: BarChart3,
      title: t.skills.dataAnalysis.title,
      items: t.skills.dataAnalysis.items,
      color: 'blue'
    },
    {
      icon: Database,
      title: t.skills.tools.title,
      items: t.skills.tools.items,
      color: 'indigo'
    },
    {
      icon: Code,
      title: t.skills.programming.title,
      items: t.skills.programming.items,
      color: 'cyan'
    },
    {
      icon: Layers,
      title: t.skills.frameworks.title,
      items: t.skills.frameworks.items,
      color: 'sky'
    }
  ];

  return (
    <section id="skills" className="py-32 bg-gradient-to-br from-blue-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-16">
          <Code className="w-12 h-12 text-blue-600" />
          <h2 className="text-5xl font-bold text-blue-900">{t.skills.title}</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-10 shadow-lg hover:shadow-xl transition-all border border-gray-100"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className={`p-4 bg-${category.color}-100 rounded-xl`}>
                    <Icon className={`w-10 h-10 text-${category.color}-600`} />
                  </div>
                  <h3 className="text-3xl font-bold text-blue-900">
                    {category.title}
                  </h3>
                </div>

                <ul className="space-y-4">
                  {category.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="text-blue-600 text-xl mt-1">✓</span>
                      <span className="text-lg text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
