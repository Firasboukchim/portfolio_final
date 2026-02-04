import { Award, ExternalLink } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface Certificate {
  id: string;
  title: {
    en: string;
    fr: string;
  };
  issuer: string;
  description: {
    en: string;
    fr: string;
  };
  link: string;
}

const certificates: Certificate[] = [
  {
    id: 'cert-1',
    title: {
      en: 'Data Science / Data Analyst',
      fr: 'Data Science / Analyste de données'
    },
    issuer: 'Microsoft & LinkedIn',
    description: {
      en: 'Data analysis fundamentals, business intelligence, and analytical thinking',
      fr: 'Fondamentaux de l\'analyse de données, business intelligence et pensée analytique'
    },
    link: 'https://www.linkedin.com/learning/certificates/f1c4ab569357b4e5707db143de8cf70d9772c1dbf77ab86ce9acd444fcbabc3a'
  },
  {
    id: 'cert-2',
    title: {
      en: 'Microsoft Power BI',
      fr: 'Microsoft Power BI'
    },
    issuer: 'GoMyCode',
    description: {
      en: 'Power BI dashboards, data modeling, and reporting',
      fr: 'Tableaux de bord Power BI, modélisation de données et reporting'
    },
    link: 'https://diploma.gomycode.app/?id=31765980086454448'
  },
  {
    id: 'cert-3',
    title: {
      en: 'Data Visualization',
      fr: 'Visualisation de données'
    },
    issuer: 'freeCodeCamp',
    description: {
      en: 'Data visualization principles and storytelling',
      fr: 'Principes de visualisation de données et storytelling'
    },
    link: 'https://www.freecodecamp.org/certification/firas_boukhchim/data-visualization'
  },
  {
    id: 'cert-4',
    title: {
      en: 'Data Analysis with Python',
      fr: 'Analyse de données avec Python'
    },
    issuer: 'freeCodeCamp',
    description: {
      en: 'Data analysis using Python, Pandas, and NumPy',
      fr: 'Analyse de données avec Python, Pandas et NumPy'
    },
    link: 'https://www.freecodecamp.org/certification/firas_boukhchim/data-analysis-with-python-v7'
  }
];

export function Certificates() {
  const { language } = useLanguage();

  const t = {
    en: {
      title: 'Certifications',
      issuer: 'Issued by',
      viewCertificate: 'View Certificate'
    },
    fr: {
      title: 'Certifications',
      issuer: 'Délivré par',
      viewCertificate: 'Voir le certificat'
    }
  };

  const translations = t[language];

  return (
    <section id="certificates" className="py-32 bg-gradient-to-br from-blue-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-16">
          <Award className="w-12 h-12 text-blue-600" />
          <h2 className="text-5xl font-bold text-blue-900">{translations.title}</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {certificates.map((cert) => (
            <div
              key={cert.id}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all border border-blue-100 group"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="p-4 bg-blue-100 rounded-xl">
                    <Award className="w-10 h-10 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-blue-900 mb-1">
                      {cert.title[language]}
                    </h3>
                    <p className="text-lg text-gray-600">
                      <span className="font-semibold">{translations.issuer}:</span>{' '}
                      {cert.issuer}
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                {cert.description[language]}
              </p>

              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-all shadow-md hover:shadow-lg group-hover:gap-4"
              >
                {translations.viewCertificate}
                <ExternalLink className="w-5 h-5" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}