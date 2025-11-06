
import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

const NotFoundPage: React.FC = () => {
    const { language, dir } = useLanguage();

    const content = {
        en: {
            title: "404 - Page Not Found",
            message: "Oops! The page you're looking for seems to have wandered off into a story of its own.",
            cta: "Go Back Home",
        },
        ar: {
            title: "404 - الصفحة غير موجودة",
            message: "عفوًا! يبدو أن الصفحة التي تبحث عنها قد تاهت في قصة خاصة بها.",
            cta: "العودة إلى الصفحة الرئيسية",
        }
    };
    const currentContent = content[language];

    return (
        <div className="text-center bg-white/10 backdrop-blur-md p-10 rounded-xl text-white" dir={dir}>
            <h1 className="text-6xl font-black text-secondary">404</h1>
            <h2 className="text-3xl font-bold mt-4 mb-4">{currentContent.title}</h2>
            <p className="text-lg text-gray-200 mb-8">{currentContent.message}</p>
            <Link to="/" className="inline-block px-6 py-3 bg-primary text-white font-bold rounded-full hover:bg-primary-600 transition-all">
                {currentContent.cta}
            </Link>
        </div>
    );
};

export default NotFoundPage;
