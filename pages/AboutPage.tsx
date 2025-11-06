
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const AboutPage: React.FC = () => {
    const { language, dir } = useLanguage();

    const content = {
        en: {
            title: "About Paper Story",
            p1: "At Paper Story, we believe that every child is a hero waiting for their story to be told. Our mission is to ignite the spark of imagination in children by placing them at the heart of their very own magical adventures.",
            p2: "Founded by a team of parents, educators, and artists, we combine beautiful illustrations with captivating storytelling to create high-quality, personalized books that children will cherish for a lifetime. We're passionate about making reading a fun, engaging, and personal experience that helps build confidence and a lifelong love for books.",
            p3: "Thank you for letting us be a part of your child's story."
        },
        ar: {
            title: "عن قصة ورق",
            p1: "في قصة ورق، نؤمن بأن كل طفل هو بطل ينتظر أن تُروى قصته. مهمتنا هي إشعال شرارة الخيال لدى الأطفال من خلال وضعهم في قلب مغامراتهم السحرية الخاصة.",
            p2: "تأسست شركتنا على يد فريق من الآباء والمعلمين والفنانين، ونحن نجمع بين الرسوم التوضيحية الجميلة ورواية القصص الآسرة لإنشاء كتب مخصصة عالية الجودة سيعتز بها الأطفال مدى الحياة. نحن متحمسون لجعل القراءة تجربة ممتعة وجذابة وشخصية تساعد على بناء الثقة وحب الكتب مدى الحياة.",
            p3: "شكرًا لك على السماح لنا بأن نكون جزءًا من قصة طفلك."
        }
    };

    const currentContent = content[language];

    return (
        <div className="max-w-3xl mx-auto bg-white/10 backdrop-blur-md p-8 rounded-xl shadow-2xl text-white" dir={dir}>
            <h1 className="text-4xl font-black text-center mb-6">{currentContent.title}</h1>
            <div className="space-y-4 text-lg leading-relaxed text-gray-200">
                <p>{currentContent.p1}</p>
                <p>{currentContent.p2}</p>
                <p className="font-semibold text-secondary">{currentContent.p3}</p>
            </div>
        </div>
    );
};

export default AboutPage;
