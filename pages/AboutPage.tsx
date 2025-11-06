
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const AboutPage: React.FC = () => {
    const { language, dir } = useLanguage();

    const content = {
        en: {
            title: "About Paper Story",
            p1: "At Paper Story, we believe that every child is a hero waiting for their story to be told. Our mission is to ignite the spark of imagination in children by placing them at the heart of their very own magical adventures.",
            p2: "Founded by a team of parents, educators, and artists, we combine beautiful illustrations with captivating storytelling to create high-quality, personalized books that children will cherish for a lifetime. We're passionate about making reading a fun, engaging, and personal experience that helps build confidence and a lifelong love for books.",
            p3: "Every page we write, every color we paint, aims to instill in children a love for reading as a never-ending journey, giving them the confidence to see themselves as the heroes of their own lives, just as they are in their stories."
        },
        ar: {
            title: "عن قصة ورق",
            p1: "في قصة ورق، نؤمن بأن كل طفل يحمل في داخله عالماً كاملاً ينتظر أن يُكتشف، وأن كل قصة يمكن أن تكون مرآة يرى فيها نفسه بطلًا، لا مجرد قارئ. رسالتنا هي أن نحول القراءة إلى تجربة سحرية يعيشها الطفل بكل حواسه، حيث يصبح هو محور المغامرة وصانع أحداثها.",
            p2: "انطلقت قصة ورق على أيدي فريق يجمع بين شغف الوالدين، وخبرة المربين، وإبداع الفنانين. ندمج الفن بالحكاية لنصنع كتبًا مخصصة تُروى بروح الطفل نفسه — كتبه التي تعكس ملامحه، أحلامه، وطريقته في رؤية العالم.",
            p3: "كل صفحة نكتبها، وكل لون نرسمه، هدفه أن نزرع في الأطفال حب القراءة كرحلة لا تنتهي، ونمنحهم ثقة تجعلهم يرون في أنفسهم أبطالاً لحياتهم كما هم في قصصهم."
        }
    };

    const currentContent = content[language];

    return (
        <div className="max-w-3xl mx-auto bg-white/10 backdrop-blur-md p-8 rounded-xl shadow-2xl text-white animate-fade-in-up" dir={dir}>
            <div className="bg-pink-500/80 rounded-lg p-8 shadow-inner">
                 <h1 className="text-5xl font-black text-center mb-6 text-gray-800">{currentContent.title}</h1>
                <div className="space-y-6 text-xl leading-relaxed text-gray-700 font-semibold">
                    <p className="p-4 bg-white/30 rounded-md">{currentContent.p1}</p>
                    <p className="p-4 bg-white/30 rounded-md">{currentContent.p2}</p>
                    <p className="p-4 bg-white/30 rounded-md">{currentContent.p3}</p>
                </div>
            </div>
        </div>
    );
};

export default AboutPage;