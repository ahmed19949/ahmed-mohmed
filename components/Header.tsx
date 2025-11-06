
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { ASSETS } from '../data/assets';
import { useLanguage } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';
import { ShoppingCart, Menu, X, Globe } from 'lucide-react';

const Header: React.FC = () => {
  const { language, setLanguage, text, dir } = useLanguage();
  const { getItemCount } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  };

  const navLinks = [
    { to: '/', label: text.navHome },
    { to: '/stories', label: text.navStories },
    { to: '/create', label: text.navCreate },
    { to: '/about', label: text.navAbout },
    { to: '/contact', label: text.navContact },
  ];
  
  const linkClass = "text-lg font-semibold text-white hover:text-secondary transition-colors duration-300";
  const activeLinkClass = "text-secondary";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/10 backdrop-blur-lg border-b border-white/20 shadow-lg" dir={dir}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <NavLink to="/" className="flex items-center gap-2">
            <img src={ASSETS.logo} alt="Paper Story Logo" className="h-12 w-12 rounded-full border-2 border-white" />
            <span className="text-2xl font-bold text-white hidden sm:block">Paper Story</span>
          </NavLink>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink 
                key={link.to} 
                to={link.to} 
                className={({isActive}) => `${linkClass} ${isActive ? activeLinkClass : ''}`}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button onClick={toggleLanguage} className="p-2 rounded-full text-white hover:bg-white/20 transition-colors">
              <Globe size={24} />
            </button>
            <NavLink to="/checkout" className="relative p-2 rounded-full text-white hover:bg-white/20 transition-colors">
              <ShoppingCart size={24} />
              {getItemCount() > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-secondary text-xs font-bold text-white">
                  {getItemCount()}
                </span>
              )}
            </NavLink>
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 rounded-full text-white hover:bg-white/20 transition-colors">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-black/50 backdrop-blur-xl pb-4">
          <nav className="flex flex-col items-center gap-4">
            {navLinks.map((link) => (
              <NavLink 
                key={link.to} 
                to={link.to} 
                onClick={() => setIsMenuOpen(false)}
                className={({isActive}) => `${linkClass} ${isActive ? activeLinkClass : ''}`}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
