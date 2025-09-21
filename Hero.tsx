

import React from 'react';
import { StarIcon, BadgeCheckIcon } from './icons.tsx';
import type { View } from '../App.tsx';

interface HeroProps {
  onNavigate: (view: View) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <section id="home" className="relative pt-32 pb-16 md:pt-48 md:pb-24 bg-gradient-to-b from-blue-50 via-background to-background">
      <div className="container mx-auto px-6 text-center">
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold leading-tight tracking-tight mb-6 text-dark animate-fade-in-up">
          Your Goals, <span className="whitespace-nowrap">Frenchie’s Guidance</span>
        </h1>
        <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-8 mb-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center space-x-2 text-text-light">
            <BadgeCheckIcon className="h-6 w-6 text-primary" />
            <span className="font-semibold">NASM Certified Trainer</span>
          </div>
          <div className="flex items-center space-x-2 text-text-light">
             <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} className="h-5 w-5 text-yellow-400" />
                ))}
            </div>
            <span className="font-semibold">5-Star Client Rating</span>
          </div>
        </div>
        
        <div className="flex justify-center items-center space-x-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <a href="https://app.squareup.com/appointments/book/e3ug8ltq8gq0cs/LJNGD298CPW20/start" target="_blank" rel="noopener noreferrer" className="bg-dark text-white font-semibold py-3 px-6 rounded-full hover:bg-black transition-all duration-300 transform hover:scale-105">
                Start Your Journey
            </a>
            <button
              onClick={() => onNavigate('myStory')}
              className="bg-transparent border-2 border-medium-gray text-text-light font-semibold py-3 px-6 rounded-full hover:bg-light-gray hover:text-text-main transition-all duration-300 transform hover:scale-105"
            >
              Read My Story
            </button>
        </div>
      </div>

      {/* App Mockup */}
      <div className="relative h-48 md:h-64 mt-12 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
        <div className="absolute inset-0 flex items-end justify-center" role="img" aria-label="Mockup of a fitness progress tracking dashboard.">
            <div className="w-11/12 md:w-2/3 lg:w-1/2 h-full bg-white rounded-t-3xl shadow-2xl border-t border-x border-gray-200/80 p-4 md:p-6 overflow-hidden">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                        <div className="h-3 w-3 bg-red-400 rounded-full"></div>
                        <div className="h-3 w-3 bg-yellow-400 rounded-full"></div>
                        <div className="h-3 w-3 bg-green-400 rounded-full"></div>
                    </div>
                    <div className="w-1/3 h-4 bg-gray-200 rounded-full"></div>
                </div>
                <div className="flex space-x-4 h-full">
                    {/* Sidebar */}
                    <div className="w-1/4">
                        <div className="h-8 w-full bg-primary/20 rounded-lg mb-3"></div>
                        <div className="space-y-2">
                            <div className="h-5 w-full bg-gray-200 rounded-md"></div>
                            <div className="h-5 w-3/4 bg-gray-200 rounded-md"></div>
                            <div className="h-5 w-full bg-gray-200 rounded-md"></div>
                            <div className="h-5 w-1/2 bg-gray-200 rounded-md"></div>
                        </div>
                    </div>
                    {/* Main content */}
                    <div className="w-3/4 border border-gray-200/80 rounded-xl p-3">
                         <div className="h-6 w-1/3 bg-gray-200 rounded-md mb-3"></div>
                         <div className="h-16 w-full bg-gray-100 rounded-lg"></div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;