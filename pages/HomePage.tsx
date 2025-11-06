import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { BookOpen } from 'lucide-react';
import { ASSETS } from '../data/assets';

const HomePage: React.FC = () => {
  const { language, dir } = useLanguage();

  const content = {
    en: {
      title: 'Your Child is the Hero of Their Own Story',
      cta: 'Explore Stories',
    },
    ar: {
      title: 'طفلك هو بطل قصته الخاصة',
      cta: 'اكتشف القصص',
    }
  };

  const currentContent = content[language];

  return (
    <div className="text-center animate-fade-in-up" dir={dir}>
      <div className="bg-white/20 dark:bg-black/20 backdrop-blur-xl rounded-2xl shadow-lg p-8 md:p-16 max-w-4xl mx-auto">
        <img src={ASSETS.logo} alt="Paper Story Logo" className="mx-auto h-24 w-24 rounded-full border-4 border-secondary/50 animate-float shadow-lg" />
        <h1 className="text-4xl md:text-6xl font-black mt-6 mb-10 leading-tight text-transparent bg-clip-text bg-gradient-to-r from-secondary-500 to-primary-500">
          {currentContent.title}
        </h1>
        <Link 
          to="/stories" 
          className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-secondary-500 to-primary-600 text-white text-lg font-bold rounded-full shadow-lg hover:-translate-y-1 transition-transform duration-300"
        >
          <BookOpen />
          {currentContent.cta}
        </Link>
      </div>
    </div>
  );
};

export default HomePage;