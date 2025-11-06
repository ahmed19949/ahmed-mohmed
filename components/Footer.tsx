
import React from 'react';
import { Instagram } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Footer: React.FC = () => {
    const { dir } = useLanguage();
  return (
    <footer className="bg-transparent text-white py-6" dir={dir}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex justify-center gap-6 mb-4">
          <a href="https://www.instagram.com/waraqpress/?hl=ar" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-secondary transition-colors"><Instagram /></a>
        </div>
        <p>&copy; {new Date().getFullYear()} Paper Story. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
