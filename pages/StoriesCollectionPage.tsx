import React, { useState } from 'react';
import StoryCard from '../components/StoryCard';
import { stories } from '../data/stories';
import { useLanguage } from '../contexts/LanguageContext';
import { StoryTheme } from '../types';

const StoriesCollectionPage: React.FC = () => {
  const { language, dir } = useLanguage();
  const [activeTheme, setActiveTheme] = useState<StoryTheme | 'all'>('all');

  const title = language === 'ar' ? 'مجموعة قصصنا السحرية' : 'Our Magical Story Collection';
  const subtitle = language === 'ar' ? 'اختر مغامرة ودعنا نجعلها فريدة لطفلك.' : 'Choose an adventure and let\'s make it uniquely yours.';
  
  const themes: { key: StoryTheme | 'all'; en: string; ar: string }[] = [
    { key: 'all', en: 'All', ar: 'الكل' },
    { key: 'adventure', en: 'Adventure', ar: 'مغامرة' },
    { key: 'learning', en: 'Learning', ar: 'تعليمي' },
    { key: 'fantasy', en: 'Fantasy', ar: 'خيال' },
    { key: 'heroism', en: 'Heroism', ar: 'بطولة' },
  ];

  const filteredStories = activeTheme === 'all'
    ? stories
    : stories.filter(story => story.theme === activeTheme);

  return (
    <div dir={dir} className="animate-fade-in-up">
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-secondary-500 to-primary-500">{title}</h1>
        <p className="text-xl text-gray-300 mt-4">{subtitle}</p>
      </div>
      
      <div className="flex justify-center items-center gap-2 md:gap-4 my-8 flex-wrap">
        {themes.map(theme => (
          <button
            key={theme.key}
            onClick={() => setActiveTheme(theme.key)}
            className={`px-4 py-2 text-sm md:text-base font-semibold rounded-full transition-all duration-300 ${
              activeTheme === theme.key
                ? 'bg-gradient-to-r from-secondary-500 to-primary-600 text-white shadow-lg'
                : 'bg-white/20 backdrop-blur-sm text-white hover:bg-white/30'
            }`}
          >
            {language === 'ar' ? theme.ar : theme.en}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredStories.map(story => (
          <StoryCard key={story.id} story={story} />
        ))}
      </div>
    </div>
  );
};

export default StoriesCollectionPage;