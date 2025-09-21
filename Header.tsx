

import React, { useState, useEffect } from 'react';
import { FitWithFrenchieLogo, MenuIcon, CloseIcon } from './icons.tsx';
import type { View } from '../App.tsx';

interface HeaderProps {
    onNavigate: (view: View) => void;
    currentView: View;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, currentView }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  // Reset scroll on view change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView]);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, selector?: string) => {
    e.preventDefault();
    closeMenu();
    if (currentView !== 'home') {
        onNavigate('home');
        // Wait for view to render then scroll
        setTimeout(() => {
             document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    } else {
        document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleViewChange = (e: React.MouseEvent<HTMLAnchorElement>, view: View) => {
    e.preventDefault();
    onNavigate(view);
    closeMenu();
  };
  
  // FIX: Add href and external properties to nav items to satisfy JSX accessors and fix TypeScript errors.
  const navItems = [
    { label: 'Home', href: '#', action: (e: React.MouseEvent<HTMLAnchorElement>) => handleViewChange(e, 'home'), external: false},
    { label: 'My Story', href: '#', action: (e: React.MouseEvent<HTMLAnchorElement>) => handleViewChange(e, 'myStory'), external: false},
    { label: 'Pricing', href: '#pricing', action: (e: React.MouseEvent<HTMLAnchorElement>) => handleNavClick(e, '#pricing'), external: false },
  ];

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || isOpen ? 'bg-white/80 shadow-md backdrop-blur-sm' : 'bg-transparent'}`}>
        <div className="container mx-auto px-6 py-4 flex justify-between items-center relative">
          <a href="#" onClick={(e) => handleViewChange(e, 'home')} className="flex items-center space-x-3" aria-label="Go to homepage">
            <FitWithFrenchieLogo className="h-8 w-auto text-primary" />
            <span className="font-bold text-xl text-dark hidden sm:inline">Fit with Frenchie</span>
          </a>
          
          <nav className="hidden md:flex items-center space-x-8 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            {navItems.map(item => (
              <a key={item.label} href={item.href || '#'} {...(item.external ? {target: '_blank', rel: 'noopener noreferrer'} : {onClick: item.action})} className="text-text-light hover:text-text-main font-medium transition-colors duration-300 py-2 whitespace-nowrap">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center space-x-4 ml-auto">
            <a href="https://app.squareup.com/appointments/book/e3ug8ltq8gq0cs/LJNGD298CPW20/start" target="_blank" rel="noopener noreferrer" className="bg-dark text-white font-medium py-2 px-5 rounded-full hover:bg-black transition-all duration-300 transform hover:scale-105">
              Book Now
            </a>
          </div>
          
          <div className="md:hidden">
            <button onClick={toggleMenu} aria-label="Open navigation menu">
              <MenuIcon className="h-6 w-6 text-dark" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 z-40 md:hidden transition-opacity duration-300 ${isOpen ? 'bg-black/40' : 'bg-transparent pointer-events-none'}`} onClick={closeMenu}></div>
      <div className={`fixed top-0 left-0 h-full w-72 bg-white z-50 shadow-2xl transform transition-transform duration-500 ease-out-expo ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6">
           <div className="flex justify-between items-center mb-10">
              <a href="#" onClick={(e) => handleViewChange(e, 'home')} className="flex items-center space-x-3" aria-label="Go to homepage">
                <FitWithFrenchieLogo className="h-8 w-auto text-primary" />
                <span className="font-bold text-xl text-dark">Fit with Frenchie</span>
              </a>
              <button onClick={toggleMenu} aria-label="Close navigation menu">
                <CloseIcon className="h-6 w-6 text-dark" />
              </button>
            </div>
            <nav className="flex flex-col space-y-6">
                {navItems.map(item => (
                   <a key={item.label} href={item.href || '#'} {...(item.external ? {target: '_blank', rel: 'noopener noreferrer'} : {onClick: item.action})} className="text-text-light hover:text-text-main font-medium transition-colors duration-300 py-2 text-lg">
                    {item.label}
                  </a>
                ))}
                <a href="https://app.squareup.com/appointments/book/e3ug8ltq8gq0cs/LJNGD298CPW20/start" target="_blank" rel="noopener noreferrer" className="mt-4 bg-dark text-white text-center font-medium py-3 px-5 rounded-full hover:bg-black transition-all duration-300 transform hover:scale-105">
                  Book Now
                </a>
            </nav>
        </div>
      </div>
    </>
  );
};

export default Header;