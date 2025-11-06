import React, { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { CheckCircle } from 'lucide-react';

const Confetti: React.FC = () => {
    const confettiPieces = useMemo(() => Array.from({ length: 150 }).map((_, i) => {
        const style = {
            left: `${Math.random() * 100}%`,
            top: `${-20 + Math.random() * 40}%`,
            transform: `rotate(${Math.random() * 360}deg)`,
            animation: `fall ${Math.random() * 3 + 4}s linear ${Math.random() * 2}s forwards`,
            backgroundColor: ['#EC4899', '#8B5CF6', '#FBBF24', '#34D399'][Math.floor(Math.random() * 4)],
            opacity: Math.random() * 0.5 + 0.5,
        };
        return <div key={i} style={style} className="absolute w-2 h-4 rounded-sm"></div>;
    }), []);

    return (
        <div className="fixed inset-0 w-full h-full pointer-events-none z-50 overflow-hidden">
            {confettiPieces}
            <style>
                {`
                    @keyframes fall {
                        to {
                            transform: translateY(100vh) rotate(720deg);
                            opacity: 0;
                        }
                    }
                `}
            </style>
        </div>
    );
};


const SubmittedSuccessPage: React.FC = () => {
    const { language, dir } = useLanguage();
    
    const content = {
        en: {
            title: "Order Submitted Successfully!",
            message: "Thank you for your purchase. We've received your order and are preparing your magical story. You'll receive a confirmation shortly.",
            cta: "Continue Shopping",
        },
        ar: {
            title: "تم إرسال الطلب بنجاح!",
            message: "شكرًا لك على شرائك. لقد تلقينا طلبك ونقوم بإعداد قصتك السحرية. ستتلقى رسالة تأكيد قريبًا.",
            cta: "متابعة التسوق",
        }
    };

    const currentContent = content[language];

    return (
        <>
        <Confetti />
        <div className="text-center bg-white/30 dark:bg-black/20 backdrop-blur-xl p-10 rounded-2xl text-white max-w-2xl mx-auto animate-fade-in-up" dir={dir}>
            <CheckCircle className="mx-auto h-20 w-20 text-green-400 mb-6" />
            <h1 className="text-4xl font-bold mb-4">{currentContent.title}</h1>
            <p className="text-lg text-gray-200 mb-8">{currentContent.message}</p>
            <Link to="/stories" className="inline-block px-8 py-4 bg-gradient-to-r from-secondary-500 to-primary-600 text-white font-bold rounded-full hover:-translate-y-1 transition-transform">
                {currentContent.cta}
            </Link>
        </div>
        </>
    );
};

export default SubmittedSuccessPage;