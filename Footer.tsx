import React from 'react';
import { FitWithFrenchieLogo, InstagramIcon, SnapchatIcon, TiktokIcon } from './icons.tsx';
import type { View } from '../App.tsx';

interface FooterProps {
    onNavigate: (view: View) => void;
}

const SocialLink: React.FC<{ href: string; children: React.ReactNode, label: string }> = ({ href, children, label }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-300" aria-label={label}>
    {children}
  </a>
);

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      onNavigate('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
  };
    
  return (
    <footer className="bg-dark text-gray-400 mt-16">
      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <div className="mb-6 md:mb-0">
             <a href="#" onClick={handleHomeClick} className="flex items-center justify-center md:justify-start space-x-3" aria-label="Go to homepage">
                <FitWithFrenchieLogo className="h-8 w-auto text-white logo-glow" />
                <span className="font-bold text-xl text-white">Fit with Frenchie</span>
            </a>
            <p className="mt-2 text-sm">Fitness for modern life.</p>
          </div>
          <div className="flex space-x-6">
            <SocialLink href="https://www.snapchat.com/@itz2kfrenchie?invite_id=2OJpQlmN&locale=en_CA&share_id=A5lMhq1uSlSriiFq6GHPBg&sid=e12c15148ecc40baa722cc3476cb7730" label="Fit with Frenchie on Snapchat"><SnapchatIcon className="h-6 w-6" /></SocialLink>
            <SocialLink href="https://www.instagram.com/2kfrenchie/" label="Fit with Frenchie on Instagram"><InstagramIcon className="h-6 w-6" /></SocialLink>
            <SocialLink href="https://www.tiktok.com/@2kfrenchie" label="Fit with Frenchie on TikTok"><TiktokIcon className="h-6 w-6" /></SocialLink>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-700 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Fit with Frenchie. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;