import React, { useState, useEffect, ChangeEvent } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { stories } from '../data/stories';
import { Story, PersonalizationData } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { Camera, User, Gift, BookHeart, Shield } from 'lucide-react';
import NotFoundPage from './NotFoundPage';

const PersonalizationStudioPage: React.FC = () => {
  const { storyId } = useParams<{ storyId: string }>();
  const navigate = useNavigate();
  const { language, dir } = useLanguage();
  const [story, setStory] = useState<Story | null>(null);
  const [formData, setFormData] = useState<PersonalizationData>({
    childName: '',
    childAge: 5,
    childGender: 'boy',
    dedication: '',
    heroChoice: 'hero1'
  });
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);

  useEffect(() => {
    const foundStory = stories.find(s => s.id === storyId);
    setStory(foundStory || null);
  }, [storyId]);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();

      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target!.result as string;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const MAX_DIMENSION = 800;
          let { width, height } = img;

          if (width > height) {
            if (width > MAX_DIMENSION) {
              height = Math.round(height * (MAX_DIMENSION / width));
              width = MAX_DIMENSION;
            }
          } else {
            if (height > MAX_DIMENSION) {
              width = Math.round(width * (MAX_DIMENSION / height));
              height = MAX_DIMENSION;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx!.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
          setPhotoPreview(dataUrl);
        };
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const dataToStore: PersonalizationData = {
      ...formData,
      photoPreviewUrl: photoPreview || undefined,
    };
    sessionStorage.setItem(`personalization-${storyId}`, JSON.stringify(dataToStore));
    navigate(`/preview/${storyId}`);
  };

  if (!story) {
    return <NotFoundPage />;
  }
  
  const content = {
    en: {
      title: "Personalize Your Story",
      subtitle: "Make it truly special for your little hero.",
      nameLabel: "Child's Name",
      ageLabel: "Child's Age",
      genderLabel: "Child's Gender",
      genderOptions: { boy: "Boy", girl: "Girl" },
      dedicationLabel: "Dedication (Optional)",
      dedicationPlaceholder: "e.g., For our wonderful Sarah, with love.",
      heroChoiceLabel: "Choose a Hero",
      photoLabel: "Upload Child's Photo",
      photoSublabel: "This will be the hero's face!",
      previewButton: "Preview Your Book",
    },
    ar: {
      title: "خصص قصتك",
      subtitle: "اجعلها مميزة حقًا لبطلك الصغير.",
      nameLabel: "اسم الطفل",
      ageLabel: "عمر الطفل",
      genderLabel: "جنس الطفل",
      genderOptions: { boy: "ولد", girl: "بنت" },
      dedicationLabel: "الإهداء (اختياري)",
      dedicationPlaceholder: "مثال: إلى سارة الرائعة، مع كل الحب.",
      heroChoiceLabel: "اختر بطلاً",
      photoLabel: "تحميل صورة الطفل",
      photoSublabel: "ستكون هذه صورة وجه البطل!",
      previewButton: "معاينة كتابك",
    }
  };

  const currentContent = content[language];
  const storyTitle = language === 'ar' ? story.title_ar : story.title;
  
  return (
    <div className="max-w-4xl mx-auto animate-fade-in-up" dir={dir}>
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-secondary-500 to-primary-500">{currentContent.title}</h1>
        <p className="text-xl text-gray-300 mt-2">{`"${storyTitle}"`}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <div className="bg-white/30 dark:bg-black/20 backdrop-blur-xl rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-white mb-6">{currentContent.subtitle}</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label htmlFor="childName" className="block text-lg font-semibold text-white mb-2">{currentContent.nameLabel}</label>
                    <div className="relative">
                        <User className={`absolute top-1/2 -translate-y-1/2 ${dir === 'rtl' ? 'right-3' : 'left-3'} text-gray-400`} />
                        <input type="text" id="childName" name="childName" value={formData.childName} onChange={handleInputChange} className={`w-full bg-white/50 dark:bg-gray-800/50 text-white placeholder-gray-300 border border-white/30 rounded-lg p-3 ${dir === 'rtl' ? 'pr-10' : 'pl-10'} focus:ring-2 focus:ring-secondary transition`} required />
                    </div>
                </div>
                <div>
                    <label htmlFor="childAge" className="block text-lg font-semibold text-white mb-2">{currentContent.ageLabel}</label>
                    <div className="relative">
                        <Gift className={`absolute top-1/2 -translate-y-1/2 ${dir === 'rtl' ? 'right-3' : 'left-3'} text-gray-400`} />
                        <input type="number" id="childAge" name="childAge" value={formData.childAge} onChange={handleInputChange} min="1" max="12" className={`w-full bg-white/50 dark:bg-gray-800/50 text-white placeholder-gray-300 border border-white/30 rounded-lg p-3 ${dir === 'rtl' ? 'pr-10' : 'pl-10'} focus:ring-2 focus:ring-secondary transition`} required />
                    </div>
                </div>
                <div>
                    <label htmlFor="childGender" className="block text-lg font-semibold text-white mb-2">{currentContent.genderLabel}</label>
                    <select id="childGender" name="childGender" value={formData.childGender} onChange={handleInputChange} className="w-full bg-white/50 dark:bg-gray-800/50 text-white border border-white/30 rounded-lg p-3 focus:ring-2 focus:ring-secondary transition appearance-none">
                        <option value="boy">{currentContent.genderOptions.boy}</option>
                        <option value="girl">{currentContent.genderOptions.girl}</option>
                    </select>
                </div>
                 <div>
                    <label htmlFor="dedication" className="block text-lg font-semibold text-white mb-2">{currentContent.dedicationLabel}</label>
                    <div className="relative">
                        <BookHeart className={`absolute top-4 ${dir === 'rtl' ? 'right-3' : 'left-3'} text-gray-400`} />
                        <textarea id="dedication" name="dedication" value={formData.dedication} onChange={handleInputChange} rows={2} placeholder={currentContent.dedicationPlaceholder} className={`w-full bg-white/50 dark:bg-gray-800/50 text-white placeholder-gray-300 border border-white/30 rounded-lg p-3 ${dir === 'rtl' ? 'pr-10' : 'pl-10'} focus:ring-2 focus:ring-secondary transition`} />
                    </div>
                </div>
                {story.id === 'superhero-champion' && (
                     <div>
                        <label htmlFor="heroChoice" className="block text-lg font-semibold text-white mb-2">{currentContent.heroChoiceLabel}</label>
                        <div className="relative">
                             <Shield className={`absolute top-1/2 -translate-y-1/2 ${dir === 'rtl' ? 'right-3' : 'left-3'} text-gray-400`} />
                            <select id="heroChoice" name="heroChoice" value={formData.heroChoice} onChange={handleInputChange} className={`w-full bg-white/50 dark:bg-gray-800/50 text-white border border-white/30 rounded-lg p-3 ${dir === 'rtl' ? 'pr-10' : 'pl-10'} focus:ring-2 focus:ring-secondary transition appearance-none`}>
                                <option value="hero1">{language === 'ar' ? 'البطل ١' : 'Hero 1'}</option>
                                <option value="hero2">{language === 'ar' ? 'البطل ٢' : 'Hero 2'}</option>
                                <option value="hero3">{language === 'ar' ? 'البطل ٣' : 'Hero 3'}</option>
                            </select>
                        </div>
                    </div>
                )}
                 <button type="submit" className="w-full mt-4 px-6 py-3 bg-gradient-to-r from-secondary-500 to-primary-600 text-white text-lg font-bold rounded-full shadow-lg hover:-translate-y-1 transition-transform duration-300">
                    {currentContent.previewButton}
                </button>
            </form>
        </div>
         <div className="flex flex-col items-center justify-center bg-white/30 dark:bg-black/20 backdrop-blur-xl rounded-2xl shadow-lg p-8 h-full">
            <label htmlFor="photoUpload" className="cursor-pointer text-center">
                <div className="w-48 h-48 rounded-full border-4 border-dashed border-gray-400 flex items-center justify-center mb-4 transition-colors hover:border-secondary hover:text-secondary">
                    {photoPreview ? (
                        <img src={photoPreview} alt="Child preview" className="w-full h-full object-cover rounded-full"/>
                    ) : (
                        <Camera size={48} className="text-gray-400" />
                    )}
                </div>
                <span className="block text-lg font-semibold text-white">{currentContent.photoLabel}</span>
                <span className="block text-sm text-gray-400">{currentContent.photoSublabel}</span>
            </label>
            <input type="file" id="photoUpload" accept="image/*" onChange={handlePhotoChange} className="hidden" />
        </div>
      </div>
    </div>
  );
};

export default PersonalizationStudioPage;