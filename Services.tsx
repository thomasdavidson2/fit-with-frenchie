import React from 'react';
import { CalendarIcon, NutritionIcon, CheckCircleIcon } from './icons.tsx';

const bookingLink = "https://app.squareup.com/appointments/book/e3ug8ltq8gq0cs/LJNGD298CPW20/start";

const ServiceCard: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
  <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
    <div className="flex items-center space-x-4 mb-3">
        {icon}
        <h3 className="font-bold text-lg text-text-main">{title}</h3>
    </div>
    <p className="text-text-light">{children}</p>
  </div>
);

export const Pricing: React.FC = () => (
    <section id="pricing">
      <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-extrabold text-dark tracking-tight mb-4">Find Your Perfect Personal Training Plan</h2>
          <p className="text-lg text-text-light max-w-2xl mx-auto">Choose from flexible one-on-one training options designed to meet your personal fitness goals and budget.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {/* Card 1: Starter Session */}
          <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 flex flex-col text-center">
              <h3 className="text-xl font-bold text-dark mb-1">Starter Session</h3>
              <p className="text-text-light mb-4">Intro</p>
              <div className="mb-6">
                  <span className="text-5xl font-extrabold text-dark">$50</span>
                  <span className="text-text-light block">1 Hour Session</span>
              </div>
              <ul className="space-y-3 text-left mb-8 flex-grow">
                  <li className="flex items-center"><CheckCircleIcon className="h-6 w-6 text-primary mr-3 flex-shrink-0" /><span>Full warm-up + guided workout</span></li>
                  <li className="flex items-center"><CheckCircleIcon className="h-6 w-6 text-primary mr-3 flex-shrink-0" /><span>Personalized fitness assessment</span></li>
                  <li className="flex items-center"><CheckCircleIcon className="h-6 w-6 text-primary mr-3 flex-shrink-0" /><span>Nutrition + lifestyle tips</span></li>
              </ul>
              <p className="text-sm text-text-light mb-6"><strong>Best For:</strong> New clients or anyone testing the waters.</p>
              <a href={bookingLink} target="_blank" rel="noopener noreferrer" className="mt-auto block w-full bg-light-gray text-dark font-semibold py-3 px-6 rounded-full hover:bg-medium-gray transition-all duration-300">
                  Book Now
              </a>
          </div>
          
          {/* Card 2: Max Intensity (Highlighted) */}
          <div className="bg-dark text-white p-8 rounded-3xl shadow-2xl flex flex-col ring-2 ring-primary relative text-center">
              <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2">
                  <span className="bg-primary text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider">Most Popular</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-1 mt-4">Max Intensity Session</h3>
              <p className="text-gray-400 mb-4">&nbsp;</p>
              <div className="mb-6">
                  <span className="text-5xl font-extrabold text-white">$90</span>
                  <span className="text-gray-300 block">2 Hour Session</span>
              </div>
              <ul className="space-y-3 text-left mb-8 flex-grow">
                  <li className="flex items-center"><CheckCircleIcon className="h-6 w-6 text-primary mr-3 flex-shrink-0" /><span>Advanced, high-volume workout</span></li>
                  <li className="flex items-center"><CheckCircleIcon className="h-6 w-6 text-primary mr-3 flex-shrink-0" /><span>Extra focus on form & technique</span></li>
                  <li className="flex items-center"><CheckCircleIcon className="h-6 w-6 text-primary mr-3 flex-shrink-0" /><span>Customized recovery/stretch session</span></li>
              </ul>
              <p className="text-sm text-gray-300 mb-6"><strong>Best For:</strong> Clients who want to push harder and see faster results.</p>
              <a href={bookingLink} target="_blank" rel="noopener noreferrer" className="mt-auto block w-full bg-primary text-white font-semibold py-3 px-6 rounded-full hover:bg-primary-dark transition-all duration-300 transform hover:scale-105">
                  Book Now
              </a>
          </div>

          {/* Card 3: 5-Session Pack */}
          <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 flex flex-col text-center">
              <h3 className="text-xl font-bold text-dark mb-1">5-Session Pack</h3>
              <p className="text-primary font-semibold mb-4">Save 10%</p>
              <div className="mb-6">
                  <span className="text-5xl font-extrabold text-dark">$225</span>
                  <span className="text-text-light block">$45 per session</span>
              </div>
              <ul className="space-y-3 text-left mb-8 flex-grow">
                  <li className="flex items-center"><CheckCircleIcon className="h-6 w-6 text-primary mr-3 flex-shrink-0" /><span>5 x 1 Hour Sessions</span></li>
                  <li className="flex items-center"><CheckCircleIcon className="h-6 w-6 text-primary mr-3 flex-shrink-0" /><span>Full personalized training plan</span></li>
                  <li className="flex items-center"><CheckCircleIcon className="h-6 w-6 text-primary mr-3 flex-shrink-0" /><span>Progress check every session</span></li>
                  <li className="flex items-center"><CheckCircleIcon className="h-6 w-6 text-primary mr-3 flex-shrink-0" /><span>Flexible scheduling</span></li>
              </ul>
              <p className="text-sm text-text-light mb-6"><strong>Best For:</strong> Clients who want commitment + savings.</p>
              <a href={bookingLink} target="_blank" rel="noopener noreferrer" className="mt-auto block w-full bg-light-gray text-dark font-semibold py-3 px-6 rounded-full hover:bg-medium-gray transition-all duration-300">
                  Book Now
              </a>
          </div>
      </div>
    </section>
);

const Services: React.FC = () => {
  return (
    <section id="services" className="space-y-16">
      {/* Two cards side-by-side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <ServiceCard icon={<NutritionIcon className="w-8 h-8 text-primary"/>} title="Fuel Your Body Right">
            Custom nutritional guidance to complement your training and accelerate results.
          </ServiceCard>
          <ServiceCard icon={<CalendarIcon className="w-8 h-8 text-primary"/>} title="Consistency Creates Results">
             With Frenchie’s guidance, you’ll build the habits and routine that keep you consistent.
          </ServiceCard>
      </div>

      {/* Redesigned Dark Card */}
      <div className="relative bg-card-dark rounded-3xl shadow-xl overflow-hidden p-12 text-center flex flex-col items-center">
          <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="relative z-10">
            <h2 className="font-bold text-3xl mb-4 text-white">One-on-One Training, Built Around You</h2>
            <p className="text-gray-300 mb-8 max-w-xl mx-auto">No distractions, no cookie-cutter workouts. Just focused, one-on-one personal training designed for your body, your goals, and your lifestyle with Fit with Frenchie.</p>
            <a href="https://app.squareup.com/appointments/book/e3ug8ltq8gq0cs/LJNGD298CPW20/start" target="_blank" rel="noopener noreferrer" className="bg-primary text-white font-semibold py-3 px-8 rounded-full hover:bg-primary-dark transition-all duration-300 inline-block transform hover:scale-105">
                Book a Session
            </a>
          </div>
      </div>

    </section>
  );
};

export default Services;