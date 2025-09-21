import React from 'react';
import type { Benefit } from '../types.ts';
import { DumbbellIcon, HeartrateIcon, SparklesIcon } from './icons.tsx';

const benefits: Benefit[] = [
  {
    icon: <DumbbellIcon className="h-8 w-8 text-primary" loading="lazy" />,
    title: "Strength Gains",
    description: "My programs are designed to build functional strength, helping you break through plateaus and increase lean muscle mass.",
  },
  {
    icon: <HeartrateIcon className="h-8 w-8 text-primary" />,
    title: "Energy & Endurance",
    description: "Experience a significant boost in your daily energy levels and cardiovascular stamina with tailored workout plans.",
  },
  {
    icon: <SparklesIcon className="h-8 w-8 text-primary" />,
    title: "Mental Health",
    description: "Physical activity is a powerful tool for mental clarity and stress reduction. Feel the positive impact on your mood and focus.",
  },
];


const BenefitCard: React.FC<{ benefit: Benefit }> = ({ benefit }) => (
  <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
    <div className="mb-4">
        {benefit.icon}
    </div>
    <h3 className="font-bold text-lg text-text-main mb-2">{benefit.title}</h3>
    <p className="text-text-light">{benefit.description}</p>
  </div>
);


const Testimonials: React.FC = () => {
  return (
    <section id="results">
        <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-extrabold text-dark tracking-tight mb-6">Where Strength Meets Lifestyle</h2>
            <p className="text-lg text-text-light mb-10">
                With Frenchie as your personal fitness trainer, it’s not just about changing how you look—it’s about a total lifestyle transformation.
            </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {benefits.map((benefit, index) => (
            <BenefitCard key={index} benefit={benefit} />
        ))}
        </div>
    </section>
  );
};

export default Testimonials;