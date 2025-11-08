
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Instagram } from 'lucide-react';

const AboutPage: React.FC = () => {
    const { language, dir } = useLanguage();
    const whatsappNumber = "+96566449214";
    const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}`;
    const instagramUrl = "https://www.instagram.com/waraqpress/?hl=ar";

    const content = {
        en: {
            title: "Connect With Us",
            subtitle: "Follow our journey and get in touch directly!",
            instagram: "Follow on Instagram",
            whatsapp: "Chat on WhatsApp"
        },
        ar: {
            title: "تواصل معنا",
            subtitle: "تابع رحلتنا وتواصل معنا مباشرة!",
            instagram: "تابعنا على انستغرام",
            whatsapp: "تحدث معنا عبر واتساب"
        }
    };

    const currentContent = content[language];

    return (
        <div className="max-w-3xl mx-auto bg-white/10 backdrop-blur-md p-8 rounded-xl shadow-2xl text-white animate-fade-in-up" dir={dir}>
            <div className="bg-pink-500/80 rounded-lg p-8 shadow-inner text-center">
                 <h1 className="text-5xl font-black text-center mb-6 text-gray-800">{currentContent.title}</h1>
                 <p className="text-xl leading-relaxed text-gray-700 font-semibold mb-8">{currentContent.subtitle}</p>
                <div className="space-y-4">
                    <a 
                        href={instagramUrl} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="flex items-center justify-center gap-4 text-xl font-bold text-gray-800 bg-white/50 p-4 rounded-lg w-full hover:bg-white/70 transition-colors"
                    >
                        <Instagram size={28} />
                        <span>{currentContent.instagram}</span>
                    </a>
                    <a 
                        href={whatsappUrl} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="flex items-center justify-center gap-4 text-xl font-bold text-gray-800 bg-white/50 p-4 rounded-lg w-full hover:bg-white/70 transition-colors"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            className="w-7 h-7"
                            fill="currentColor"
                        >
                            <path
                                d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.885-.002 2.024.63 3.965 1.739 5.625l-1.168 4.253 4.418-1.162zm4.905-6.487c-.152-.076-1.023-.504-1.182-.56s-.275-.076-.39.076c-.116.152-.448.56-.55.676-.102.116-.19.121-.338.045s-1.011-.37-1.924-1.189c-.712-.636-1.197-1.425-1.34-1.666-.142-.24-.016-.38.068-.51s.152-.19.228-.287.102-.152.152-.254.025-.19-.025-.338c-.05-.142-.39-.943-.537-1.29-.142-.346-.292-.297-.39-.302s-.19-.005-.275-.005c-.085 0-.225.025-.338.152s-.448.433-.448 1.062c0 .628.468 1.233.523 1.308.055.076.92 1.475 2.231 2.06.313.136.557.217.752.282.25.081.47.073.639.045.19-.034 1.023-.418 1.168-.822.147-.403.147-.75.102-.822s-.076-.116-.152-.19z"
                            />
                        </svg>
                        <span>{currentContent.whatsapp}</span>
                    </a>
                </div>
            </div>
        </div>
    );
};

export default AboutPage;
