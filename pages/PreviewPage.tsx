import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { stories } from '../data/stories';
import { Story, PersonalizationData, InteractiveWord } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';
import { User, Gift, Heart, Edit, X, BookHeart } from 'lucide-react';
import NotFoundPage from './NotFoundPage';

const ImageModal = ({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) => (
  <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center" onClick={onClose}>
    <button onClick={onClose} className="absolute top-4 right-4 text-white hover:text-secondary transition-colors"><X size={32} /></button>
    <img src={src} alt={alt} className="max-w-[90vw] max-h-[90vh] object-contain" onClick={(e) => e.stopPropagation()} />
  </div>
);

const InteractiveText = ({ text, words, lang }: { text: string, words?: InteractiveWord[], lang: 'en' | 'ar' }) => {
    if (!words || words.length === 0) {
        return <p className="text-lg text-gray-200 leading-relaxed">{text}</p>;
    }

    const triggerAnimation = (e: React.MouseEvent<HTMLSpanElement>, animation: string) => {
        const span = e.currentTarget;
        span.classList.add(`animate-${animation}`);
        setTimeout(() => span.classList.remove(`animate-${animation}`), 1000);
    };

    const wordMap = new Map(words.map(w => [(lang === 'ar' ? w.word_ar : w.word).toLowerCase(), w]));
    const regex = new RegExp(`(${words.map(w => lang === 'ar' ? w.word_ar : w.word).join('|')})`, 'gi');
    const parts = text.split(regex);

    return (
        <p className="text-lg text-gray-200 leading-relaxed">
            {parts.map((part, i) => {
                const wordData = wordMap.get(part.toLowerCase());
                if (wordData) {
                    return (
                        <span
                            key={i}
                            className="font-bold text-secondary cursor-pointer transition-transform inline-block hover:scale-110"
                            onClick={(e) => triggerAnimation(e, wordData.animation)}
                        >
                            {part}
                        </span>
                    );
                }
                return part;
            })}
        </p>
    );
};


const PreviewPage: React.FC = () => {
  const { storyId } = useParams<{ storyId: string }>();
  const navigate = useNavigate();
  const { language, dir } = useLanguage();
  const { addItem } = useCart();
  const [story, setStory] = useState<Story | null>(null);
  const [personalization, setPersonalization] = useState<PersonalizationData | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const foundStory = stories.find(s => s.id === storyId);
    setStory(foundStory || null);

    const storedData = sessionStorage.getItem(`personalization-${storyId}`);
    if (storedData) {
      setPersonalization(JSON.parse(storedData));
    } else {
        navigate(`/personalize/${storyId}`);
    }
  }, [storyId, navigate]);

  if (!story || !personalization) {
    return !story ? <NotFoundPage /> : null;
  }

  const handleAddToCart = () => {
    const cartItem = {
        story,
        personalization,
        id: `${story.id}-${Date.now()}`
    };
    addItem(cartItem);
    navigate('/checkout');
  };

  const content = {
    en: {
      title: "Your Personalized Book Preview",
      addToCart: "Add to Cart & Checkout",
      edit: "Edit Details",
      personalizedFor: "Personalized for:",
      age: "Age:",
      gender: "Gender:",
      genders: { boy: "Boy", girl: "Girl" },
      dedication: "Dedication:",
      storyDescription: "Story Description:"
    },
    ar: {
      title: "معاينة كتابك المخصص",
      addToCart: "أضف إلى السلة وادفع",
      edit: "تعديل التفاصيل",
      personalizedFor: "مخصصة لـ:",
      age: "العمر:",
      gender: "الجنس:",
      genders: { boy: "ولد", girl: "بنت" },
      dedication: "الإهداء:",
      storyDescription: "وصف القصة:"
    }
  };
  
  const currentContent = content[language];
  const storyTitle = language === 'ar' ? story.title_ar : story.title;
  const storyDescription = language === 'ar' ? story.description_ar : story.description;

  return (
    <div className="max-w-5xl mx-auto animate-fade-in-up" dir={dir}>
      {isModalOpen && <ImageModal src={story.imageUrl} alt={storyTitle} onClose={() => setIsModalOpen(false)} />}
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-secondary-500 to-primary-500">{currentContent.title}</h1>
        <p className="text-xl text-gray-300 mt-2">{`"${storyTitle}"`}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start bg-white/30 dark:bg-black/20 backdrop-blur-xl rounded-2xl shadow-lg p-8">
        <div className="relative aspect-square cursor-zoom-in" onClick={() => setIsModalOpen(true)}>
            <img src={story.imageUrl} alt={storyTitle} className="w-full h-full object-cover rounded-lg shadow-lg" />
            {personalization.photoPreviewUrl && (
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 md:w-40 md:h-40">
                    <img src={personalization.photoPreviewUrl} alt={personalization.childName} className="w-full h-full object-cover rounded-full border-4 border-white shadow-2xl"/>
                </div>
            )}
        </div>
        <div className="text-white">
            <h2 className="text-3xl font-bold mb-6 text-secondary">{currentContent.personalizedFor}</h2>
            <div className="space-y-4 text-lg">
                <p className="flex items-center gap-3"><User /><span>{personalization.childName}</span></p>
                <p className="flex items-center gap-3"><Gift /><span>{`${currentContent.age} ${personalization.childAge}`}</span></p>
                <p className="flex items-center gap-3"><Heart /><span>{`${currentContent.gender} ${currentContent.genders[personalization.childGender]}`}</span></p>
                {personalization.dedication && <p className="flex items-start gap-3"><BookHeart /><span><strong>{currentContent.dedication}</strong><br/><em>"{personalization.dedication}"</em></span></p>}
            </div>
            <hr className="my-6 border-white/20"/>
            <h3 className="text-2xl font-bold mb-4 text-secondary">{currentContent.storyDescription}</h3>
             <InteractiveText text={storyDescription.replace('Your child', personalization.childName)} words={story.interactiveWords} lang={language} />

             <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <button onClick={handleAddToCart} className="w-full px-6 py-3 bg-gradient-to-r from-secondary-500 to-primary-600 text-white text-lg font-bold rounded-full shadow-lg hover:-translate-y-1 transition-transform duration-300">
                    {currentContent.addToCart}
                </button>
                <Link to={`/personalize/${storyId}`} className="w-full text-center px-6 py-3 bg-gray-500 text-white text-lg font-bold rounded-full shadow-lg hover:bg-gray-600 transition-transform transform hover:scale-105 duration-300 flex items-center justify-center gap-2">
                   <Edit size={20}/> {currentContent.edit}
                </Link>
             </div>
        </div>
      </div>
      <style>{`
        .animate-pulse { animation: pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
        @keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.2); } }
        .animate-swirl { animation: swirl 1s ease-in-out; }
        @keyframes swirl { 0% { transform: rotate(0deg) scale(1); } 100% { transform: rotate(360deg) scale(1); } }
        .animate-wobble { animation: wobble 1s ease-in-out; }
        @keyframes wobble { 0%, 100% { transform: translateX(0%); } 15% { transform: translateX(-15%); } 30% { transform: translateX(10%); } 45% { transform: translateX(-10%); } 60% { transform: translateX(5%); } 75% { transform: translateX(-2%); } }
        .animate-jump { animation: jump 0.5s ease-out; }
        @keyframes jump { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-20px); } }
      `}</style>
    </div>
  );
};

export default PreviewPage;