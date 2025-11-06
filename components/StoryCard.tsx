import React from 'react';
import { Link } from 'react-router-dom';
import { Story } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { ArrowRight, Zap, Book, Shield, BrainCircuit } from 'lucide-react';

interface StoryCardProps {
  story: Story;
}

const ThemeIcon = ({ theme }: { theme: Story['theme'] }) => {
  switch (theme) {
    case 'adventure': return <Zap className="h-6 w-6" />;
    case 'fantasy': return <Book className="h-6 w-6" />;
    case 'heroism': return <Shield className="h-6 w-6" />;
    case 'learning': return <BrainCircuit className="h-6 w-6" />;
    default: return null;
  }
};

const StoryCard: React.FC<StoryCardProps> = ({ story }) => {
  const { language, dir } = useLanguage();
  const title = language === 'ar' ? story.title_ar : story.title;
  const description = language === 'ar' ? story.description_ar : story.description;
  const personalizeText = language === 'ar' ? 'قم بالتخصيص الآن' : 'Personalize Now';
  const themeText = language === 'ar' ? {
    adventure: 'مغامرة',
    fantasy: 'خيال',
    heroism: 'بطولة',
    learning: 'تعليمي'
  }[story.theme] : story.theme.charAt(0).toUpperCase() + story.theme.slice(1);

  return (
    <div className="group relative overflow-hidden rounded-2xl shadow-lg bg-white/30 dark:bg-black/20 backdrop-blur-xl border border-white/20 transition-all duration-300 hover:shadow-primary/50 hover:-translate-y-1">
      <Link to={`/personalize/${story.id}`}>
        <div className="relative">
          <img src={story.imageUrl} alt={title} className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110" />
          <div className="absolute inset-0 bg-black/50 transition-opacity duration-500 opacity-0 group-hover:opacity-100 flex items-center justify-center">
              <div className="text-center text-white p-4">
                  <ThemeIcon theme={story.theme} />
                  <p className="font-bold text-xl mt-2">{themeText}</p>
              </div>
          </div>
        </div>
      </Link>
      <div className="p-6 text-white">
        <h3 className="text-2xl font-bold mb-2 truncate">{title}</h3>
        <p className="text-gray-300 mb-4 h-24 overflow-hidden">{description}</p>
        <div className="flex justify-between items-center">
            <p className="text-xl font-bold text-secondary">{story.price} KD</p>
            <Link to={`/personalize/${story.id}`} className="inline-flex items-center gap-2 font-semibold text-primary hover:text-secondary transition-colors">
                {personalizeText}
                <ArrowRight className={`transition-transform duration-300 group-hover:translate-x-1 ${dir === 'rtl' ? 'rotate-180 group-hover:-translate-x-1' : ''}`} size={20} />
            </Link>
        </div>
      </div>
    </div>
  );
};

export default StoryCard;