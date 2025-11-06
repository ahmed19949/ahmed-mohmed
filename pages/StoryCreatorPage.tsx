import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { generateStoryIdea } from '../services/geminiService';
import { Sparkles, Loader2 } from 'lucide-react';

const StoryCreatorPage: React.FC = () => {
  const { language, dir } = useLanguage();
  const [hero, setHero] = useState('');
  const [setting, setSetting] = useState('');
  const [moral, setMoral] = useState('');
  const [idea, setIdea] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const content = {
    en: {
      title: "Story Idea Generator",
      subtitle: "Feeling stuck? Let our AI assistant spark your imagination!",
      heroLabel: "Who is the hero?",
      heroPlaceholder: "e.g., a brave little fox",
      settingLabel: "Where does it take place?",
      settingPlaceholder: "e.g., a sparkling crystal cave",
      moralLabel: "What is the moral of the story?",
      moralPlaceholder: "e.g., the importance of sharing",
      buttonText: "Generate Idea",
      generatingText: "Generating...",
      ideaHeader: "Your Magical Story Idea!",
    },
    ar: {
      title: "مولّد أفكار القصص",
      subtitle: "هل تحتاج إلى إلهام؟ دع مساعدنا الذكي يطلق العنان لخيالك!",
      heroLabel: "من هو البطل؟",
      heroPlaceholder: "مثال: ثعلب صغير شجاع",
      settingLabel: "أين تدور أحداث القصة؟",
      settingPlaceholder: "مثال: في كهف بلوري متلألئ",
      moralLabel: "ما هي العبرة من القصة؟",
      moralPlaceholder: "مثال: أهمية المشاركة",
      buttonText: "أنشئ فكرة",
      generatingText: "جاري الإنشاء...",
      ideaHeader: "فكرة قصتك السحرية!",
    }
  };

  const currentContent = content[language];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIdea('');
    setIsLoading(true);
    try {
      const result = await generateStoryIdea(hero, setting, moral, language);
      setIdea(result);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto animate-fade-in-up" dir={dir}>
      <div className="text-center mb-12">
        <Sparkles className="mx-auto h-12 w-12 text-secondary animate-pulse" />
        <h1 className="text-4xl md:text-5xl font-black mt-4 text-transparent bg-clip-text bg-gradient-to-r from-secondary-500 to-primary-500">{currentContent.title}</h1>
        <p className="text-xl text-gray-300 mt-2">{currentContent.subtitle}</p>
      </div>

      <div className="bg-white/30 dark:bg-black/20 backdrop-blur-xl rounded-2xl shadow-lg p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="hero" className="block text-lg font-semibold text-white mb-2">{currentContent.heroLabel}</label>
            <input
              type="text"
              id="hero"
              value={hero}
              onChange={(e) => setHero(e.target.value)}
              placeholder={currentContent.heroPlaceholder}
              className="w-full bg-white/50 dark:bg-gray-800/50 text-white placeholder-gray-300 border border-white/30 rounded-lg p-3 focus:ring-2 focus:ring-secondary focus:border-secondary transition"
              required
            />
          </div>
          <div>
            <label htmlFor="setting" className="block text-lg font-semibold text-white mb-2">{currentContent.settingLabel}</label>
            <input
              type="text"
              id="setting"
              value={setting}
              onChange={(e) => setSetting(e.target.value)}
              placeholder={currentContent.settingPlaceholder}
              className="w-full bg-white/50 dark:bg-gray-800/50 text-white placeholder-gray-300 border border-white/30 rounded-lg p-3 focus:ring-2 focus:ring-secondary focus:border-secondary transition"
              required
            />
          </div>
          <div>
            <label htmlFor="moral" className="block text-lg font-semibold text-white mb-2">{currentContent.moralLabel}</label>
            <input
              type="text"
              id="moral"
              value={moral}
              onChange={(e) => setMoral(e.target.value)}
              placeholder={currentContent.moralPlaceholder}
              className="w-full bg-white/50 dark:bg-gray-800/50 text-white placeholder-gray-300 border border-white/30 rounded-lg p-3 focus:ring-2 focus:ring-secondary focus:border-secondary transition"
              required
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-3 px-6 py-3 bg-gradient-to-r from-secondary-500 to-primary-600 text-white text-lg font-bold rounded-full shadow-lg hover:-translate-y-1 transition-transform duration-300 disabled:from-gray-500 disabled:to-gray-600 disabled:cursor-not-allowed"
          >
            {isLoading ? <Loader2 className="animate-spin" /> : <Sparkles />}
            {isLoading ? currentContent.generatingText : currentContent.buttonText}
          </button>
        </form>
      </div>

      {error && <div className="mt-6 text-center text-red-400 bg-red-900/50 p-4 rounded-lg">{error}</div>}
      
      {idea && (
        <div className="mt-8 bg-white/30 dark:bg-black/20 backdrop-blur-xl rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl font-bold text-secondary mb-4">{currentContent.ideaHeader}</h2>
          <p className="text-white whitespace-pre-wrap leading-relaxed">{idea}</p>
        </div>
      )}
    </div>
  );
};

export default StoryCreatorPage;