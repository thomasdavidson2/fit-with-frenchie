import React, { useState, useEffect } from 'react';
import Header from './components/Header.tsx';
import Hero from './components/Hero.tsx';
import Services, { Pricing } from './components/Services.tsx';
import Testimonials from './components/Testimonials.tsx';
import Footer from './components/Footer.tsx';
import MyStory from './components/Story.tsx';

export type View = 'home' | 'myStory';

const pageMeta = {
  home: {
    title: 'Fit with Frenchie | Personal Fitness Trainer',
    description: 'Achieve your fitness goals with Fit with Frenchie. Offering one-on-one personal training, custom fitness plans, and nutritional guidance. Book a session today!',
  },
  myStory: {
    title: 'My Transformation Story | Fit with Frenchie',
    description: 'Discover the story behind Fit with Frenchie. See my personal before and after transformation and learn why I\'m passionate about helping you succeed.',
  },
};

const App: React.FC = () => {
  const [view, setView] = useState<View>('home');

  useEffect(() => {
    document.title = pageMeta[view].title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', pageMeta[view].description);
    }
  }, [view]);

  interface MainContentProps {
    onNavigate: (view: View) => void;
  }

  const MainContent: React.FC<MainContentProps> = ({ onNavigate }) => (
      <main className="overflow-hidden">
        <Hero onNavigate={onNavigate} />
        <div className="container mx-auto px-6 py-16 lg:py-24 space-y-24">
            <Testimonials />
            <Pricing />
            <Services />
        </div>
      </main>
  );

  return (
    <div className="bg-background text-text-main font-sans antialiased">
        <Header onNavigate={setView} currentView={view} />
        {view === 'home' && <MainContent onNavigate={setView} />}
        {view === 'myStory' && <MyStory />}
        <Footer onNavigate={setView} />
    </div>
  );
};

export default App;