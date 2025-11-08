
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Mail, Phone, MapPin } from 'lucide-react';

const ContactPage: React.FC = () => {
    const { language, dir } = useLanguage();

    const content = {
        en: {
            title: "Get in Touch",
            subtitle: "We'd love to hear from you! Whether you have a question about our books, a suggestion, or just want to say hello, please reach out.",
            contact_us: "Contact Us",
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
            contact_us: "تواصل معنا",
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
        <div dir={dir} className="animate-fade-in-up">
            <div className="fixed inset-0 -z-20 bg-secondary-500"></div>

            <div className="max-w-5xl mx-auto text-center text-white">
                <h1 className="text-5xl font-black">{currentContent.title}</h1>
                <p className="text-lg mt-4 max-w-2xl mx-auto">{currentContent.subtitle}</p>
            </div>

            <div className="mt-10 max-w-5xl mx-auto bg-secondary-400 p-8 rounded-2xl shadow-2xl" >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    
                    <form className="space-y-6">
                         <div>
                            <input 
                                type="text" 
                                id="name" 
                                placeholder={currentContent.formName} 
                                className="w-full bg-secondary-300 text-white placeholder-secondary-100 border-2 border-transparent rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-white/50 transition"
                            />
                         </div>
                         <div>
                            <input 
                                type="email" 
                                id="email" 
                                placeholder={currentContent.formEmail} 
                                className="w-full bg-secondary-300 text-white placeholder-secondary-100 border-2 border-transparent rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-white/50 transition"
                            />
                         </div>
                         <div>
                            <textarea 
                                id="message" 
                                placeholder={currentContent.formMessage} 
                                rows={5} 
                                className="w-full bg-secondary-300 text-white placeholder-secondary-100 border-2 border-transparent rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-white/50 transition"
                            ></textarea>
                         </div>
                         <button 
                            type="submit" 
                            className="w-full px-6 py-4 bg-gradient-to-r from-primary-400 to-primary-500 text-white text-xl font-bold rounded-full shadow-lg hover:shadow-primary/50 transition-all transform hover:-translate-y-1 duration-300"
                        >
                            {currentContent.formSend}
                        </button>
                    </form>

                    <div className="text-white space-y-6" dir="ltr">
                        <h2 className="text-3xl font-bold mb-4">{currentContent.contact_us}</h2>
                        <p className="flex items-center gap-4 text-lg">
                            <Mail size={24}/> 
                            <a href={`mailto:${currentContent.email}`} className="hover:underline">{currentContent.email}</a>
                        </p>
                        <p className="flex items-center gap-4 text-lg">
                            <Phone size={24}/> 
                            <span>{currentContent.phone}</span>
                        </p>
                        <p className="flex items-center gap-4 text-lg">
                            <MapPin size={24}/> 
                            <span>{currentContent.address}</span>
                        </p>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default ContactPage;
