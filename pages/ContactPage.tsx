
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Mail, Phone, MapPin } from 'lucide-react';

const ContactPage: React.FC = () => {
    const { language, dir } = useLanguage();

    const content = {
        en: {
            title: "Get in Touch",
            subtitle: "We'd love to hear from you! Whether you have a question about our books, a suggestion, or just want to say hello, please reach out.",
            email: "hello@paperstory.com",
            phone: "+1 (234) 567-890",
            address: "123 Imagination Lane, Storyville",
            formName: "Your Name",
            formEmail: "Your Email",
            formMessage: "Your Message",
            formSend: "Send Message",
        },
        ar: {
            title: "تواصل معنا",
            subtitle: "نحب أن نسمع منك! سواء كان لديك سؤال حول كتبنا، أو اقتراح، أو فقط تريد أن تقول مرحباً، يرجى التواصل معنا.",
            email: "hello@paperstory.com",
            phone: "+1 (234) 567-890",
            address: "123 شارع الخيال، مدينة القصص",
            formName: "اسمك",
            formEmail: "بريدك الإلكتروني",
            formMessage: "رسالتك",
            formSend: "أرسل الرسالة",
        }
    };
    
    const currentContent = content[language];

    return (
        <div className="max-w-4xl mx-auto" dir={dir}>
            <div className="text-center mb-10">
                <h1 className="text-4xl md:text-5xl font-black text-white">{currentContent.title}</h1>
                <p className="text-xl text-gray-300 mt-2">{currentContent.subtitle}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-8 rounded-xl shadow-2xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="text-white space-y-4">
                        <h2 className="text-2xl font-bold mb-4">{currentContent.title}</h2>
                        <p className="flex items-center gap-3"><Mail/> <a href={`mailto:${currentContent.email}`} className="hover:text-secondary">{currentContent.email}</a></p>
                        <p className="flex items-center gap-3"><Phone/> <span>{currentContent.phone}</span></p>
                        <p className="flex items-center gap-3"><MapPin/> <span>{currentContent.address}</span></p>
                    </div>
                    <form className="space-y-4">
                         <div>
                            <label htmlFor="name" className="sr-only">{currentContent.formName}</label>
                            <input type="text" id="name" placeholder={currentContent.formName} className="w-full bg-white/10 text-white placeholder-gray-400 border border-white/30 rounded-lg p-3 focus:ring-2 focus:ring-secondary transition"/>
                         </div>
                         <div>
                            <label htmlFor="email" className="sr-only">{currentContent.formEmail}</label>
                            <input type="email" id="email" placeholder={currentContent.formEmail} className="w-full bg-white/10 text-white placeholder-gray-400 border border-white/30 rounded-lg p-3 focus:ring-2 focus:ring-secondary transition"/>
                         </div>
                         <div>
                            <label htmlFor="message" className="sr-only">{currentContent.formMessage}</label>
                            <textarea id="message" placeholder={currentContent.formMessage} rows={4} className="w-full bg-white/10 text-white placeholder-gray-400 border border-white/30 rounded-lg p-3 focus:ring-2 focus:ring-secondary transition"></textarea>
                         </div>
                         <button type="submit" className="w-full px-6 py-3 bg-primary text-white text-lg font-bold rounded-full shadow-lg hover:bg-primary-600 transition-transform transform hover:scale-105 duration-300">{currentContent.formSend}</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;
