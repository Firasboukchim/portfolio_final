import { Mail, Phone, MapPin, Linkedin } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';

export function Contact() {
  const { language } = useLanguage();
  const t = translations[language];

  const contactInfo = [
    {
      icon: Mail,
      label: t.contact.email,
      value: 'boukchimf@gmail.com',
      href: 'mailto:boukchimf@gmail.com'
    },
    {
      icon: Phone,
      label: t.contact.phone,
      value: '+216 27619298',
      href: 'tel:+21627619298'
    },
    {
      icon: MapPin,
      label: t.contact.location,
      value: 'Djerba, Tunisia',
      href: null
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'Firas Boukhchim',
      href: 'https://www.linkedin.com/in/firas-boukhchim'
    }
  ];

  return (
    <section id="contact" className="py-32 bg-gradient-to-br from-blue-50 via-white to-blue-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-8">
          <Mail className="w-12 h-12 text-blue-600" />
          <h2 className="text-5xl font-bold text-blue-900">{t.contact.title}</h2>
        </div>

        <p className="text-xl text-gray-700 mb-12 leading-relaxed">
          {t.contact.description}
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {contactInfo.map((item, index) => {
            const Icon = item.icon;
            const content = (
              <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all border border-blue-100 h-full">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <Icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-semibold text-blue-900">
                    {item.label}
                  </h3>
                </div>
                <p className="text-xl text-gray-700 pl-16">
                  {item.value}
                </p>
              </div>
            );

            return item.href ? (
              <a
                key={index}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="block"
              >
                {content}
              </a>
            ) : (
              <div key={index}>
                {content}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
