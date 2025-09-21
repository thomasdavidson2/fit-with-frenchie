
// FIX: Implemented the MyStory component to resolve compilation errors by creating a valid React component.
import React, { useState, useEffect, useRef } from 'react';
import { EnergyIcon, SparklesIcon, DumbbellIcon, ScaleIcon, StarIconV2, NutritionIcon, HeartrateIcon } from './icons.tsx';

// --- Helper Hooks for Animation ---

// Detects if an element is in the viewport
// FIX: Corrected the `useInView` hook to properly handle a custom `once` option.
// The `options` parameter is now correctly typed to accept `once`, and only valid
// `IntersectionObserverInit` properties are passed to the `IntersectionObserver` constructor.
// This resolves all three TypeScript errors.
const useInView = (ref: React.RefObject<HTMLElement>, options: IntersectionObserverInit & { once?: boolean } = { threshold: 0.1 }) => {
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    // Separate the custom `once` property from standard observer options.
    const { once, ...observerOptions } = options;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        // Disconnect if we only want it to trigger once.
        if (once) {
          observer.disconnect();
        }
      }
    }, observerOptions); // Pass only standard options to the constructor.

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [ref, options]);

  return isInView;
};

// Animated counter component
const CountUp: React.FC<{ end: number; duration?: number; suffix?: string; className?: string }> = ({ end, duration = 1500, suffix = '', className }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const startTime = performance.now();

      const animate = (currentTime: number) => {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        const currentVal = Math.floor(progress * (end - start) + start);
        setCount(currentVal);

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setCount(end);
        }
      };
      requestAnimationFrame(animate);
    }
  }, [isInView, end, duration]);

  return <span ref={ref} className={className}>{count}{suffix}</span>;
};


// Main Story Component
const MyStory: React.FC = () => {
  const statsRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(statsRef, { threshold: 0.2, once: true });
  const transformationRef = useRef<HTMLDivElement>(null);
  const isTransformationInView = useInView(transformationRef, { threshold: 0.2, once: true });
  
  return (
    <section id="my-story" className="pt-32 pb-16 md:pt-48 md:pb-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-extrabold text-dark tracking-tight mb-6 animate-fade-in-up">Why I Do This</h1>
            <div className="text-lg md:text-xl text-text-light animate-fade-in-up space-y-2" style={{ animationDelay: '0.2s' }}>
                <p>Fitness changed my life. Now I’m here to change yours.</p> 
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 items-center mb-24">
            <div className="relative animate-fade-in-up lg:col-span-3" style={{ animationDelay: '0.4s' }}>
              <img 
                src="https://www.dropbox.com/scl/fi/phyxmo782bnqqf8qg1j7a/Photo-2025-09-21-8-05-21-AM.jpg?rlkey=ggn1mz8aqjx2tnvokbb91plm6&st=2hwum06u&raw=1" 
                alt="Frenchie, founder of Fit with Frenchie, posing in a gym environment." 
                className="rounded-3xl shadow-2xl w-full h-auto object-cover"
                loading="lazy"
              />
              <div className="absolute -bottom-4 -right-4 bg-primary text-white p-4 rounded-full shadow-lg">
                <img src="https://www.dropbox.com/scl/fi/aw0e1bzwkt6boslgbiudq/icons8-star-100.png?rlkey=07xpqcixivxpoik7exexbsdfv&st=g2a8svra&raw=1" alt="Decorative star icon" className="w-8 h-8" loading="lazy" />
              </div>
            </div>
            
            <div className="space-y-6 animate-fade-in-up lg:col-span-2" style={{ animationDelay: '0.6s' }}>
              <h2 className="text-3xl font-bold text-dark">From Burnout to Breakthrough</h2>
              <p className="text-text-light leading-relaxed">
                I didn’t always take fitness seriously. For years, I lacked the drive and discipline to put in the work, and it showed in how I looked and felt. When I finally committed, everything changed. Not just my body, but my energy, confidence, and outlook on life.
              </p>
              <p className="text-text-light leading-relaxed">
                I started Fit with Frenchie because I know how hard it can be to start, and I know how good it feels when you finally do. My mission is to guide you with the same tools and support that helped me build a lifestyle I’m proud of, and to help you build one that works for you.
              </p>
            </div>
          </div>
        </div>

        {/* --- Stats & Benefits Section --- */}
        <div ref={statsRef} className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl border border-gray-100">
            <div className={`text-center max-w-2xl mx-auto mb-12 transition-opacity duration-700 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
                <h2 className="text-3xl md:text-4xl font-extrabold text-dark tracking-tight mb-4">The Results Speak for Themselves</h2>
                <p className="text-text-light" style={{ animationDelay: '0.1s' }}>The benefits of consistent training go far beyond the gym. Here's what the data shows.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-8">
                {/* Energy Levels */}
                <div className="bg-light-gray p-6 rounded-2xl text-center md:col-span-2 lg:col-start-2 lg:col-span-2">
                    <div className={`transition-opacity duration-500 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
                      <EnergyIcon className="w-10 h-10 text-primary mx-auto mb-3" />
                      <h3 className="font-bold text-lg text-dark mb-2">More Daily Energy</h3>
                    </div>
                    <div className={`w-full bg-medium-gray/50 rounded-full h-6 my-4 overflow-hidden transition-opacity duration-500 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}>
                        <div className={`bg-primary h-full rounded-full transition-all duration-1000 ease-out-expo ${isInView ? 'animate-fill-bar-x' : ''}`} style={{ width: '67%', transformOrigin: 'left' }}></div>
                    </div>
                    <p className={`text-text-light text-sm transition-opacity duration-500 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}><strong>67%</strong> of people report higher energy levels within 4 weeks.</p>
                </div>
                
                {/* Mental Health */}
                <div className="bg-light-gray p-6 rounded-2xl text-center md:col-span-2 lg:col-span-2">
                     <div className={`transition-opacity duration-500 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}>
                      <SparklesIcon className="w-10 h-10 text-primary mx-auto mb-3" />
                      <h3 className="font-bold text-lg text-dark mb-2">Improved Mental Health</h3>
                    </div>
                    <div className={`relative w-24 h-24 mx-auto my-4 flex items-center justify-center transition-opacity duration-500 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
                        <svg className="w-full h-full" viewBox="0 0 100 100">
                            <circle className="text-medium-gray/50" strokeWidth="10" stroke="currentColor" fill="transparent" r="42" cx="50" cy="50"/>
                            <circle className={`text-primary transition-all duration-1000 ease-out-expo ${isInView ? 'animate-draw-line' : ''}`} strokeWidth="10" strokeLinecap="round" stroke="currentColor" fill="transparent" r="42" cx="50" cy="50" style={{ strokeDasharray: 264, strokeDashoffset: isInView ? 'calc(264 - (264 * 30) / 100)' : 264, transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}/>
                        </svg>
                        <span className="absolute text-xl font-bold text-dark">30%</span>
                    </div>
                    <p className={`text-text-light text-sm transition-opacity duration-500 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.5s' }}>Reduces symptoms of anxiety & depression by up to <strong>30%</strong>.</p>
                </div>

                {/* Strength Progression */}
                 <div className="bg-light-gray p-6 rounded-2xl text-center md:col-span-2 lg:col-span-2">
                    <div className={`transition-opacity duration-500 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
                      <DumbbellIcon className="w-10 h-10 text-primary mx-auto mb-3" loading="lazy" />
                      <h3 className="font-bold text-lg text-dark mb-2">Strength Progression</h3>
                    </div>
                    <div className={`w-full h-24 my-4 transition-opacity duration-500 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}>
                      <svg viewBox="0 0 100 50" className="w-full h-full">
                          <path d="M 5 45 Q 25 40, 45 25 T 85 5" fill="none" stroke="#D1D5DB" strokeWidth="4" strokeLinecap="round"/>
                          <path d={`M 5 45 Q 25 40, 45 25 T 85 5`} fill="none" stroke="#4F46E5" strokeWidth="4" strokeLinecap="round" className={`transition-all duration-1000 ease-out-expo ${isInView ? 'animate-draw-line' : ''}`} style={{ strokeDasharray: 120, strokeDashoffset: isInView ? 0 : 120 }} />
                      </svg>
                    </div>
                    <p className={`text-text-light text-sm transition-opacity duration-500 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>Average client strength improves by <strong>25%</strong> after 12 weeks.</p>
                </div>
                
                 {/* Weight Management */}
                <div className="bg-light-gray p-6 rounded-2xl text-center md:col-span-2 lg:col-span-2">
                    <div className={`transition-opacity duration-500 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}>
                      <ScaleIcon className="w-10 h-10 text-primary mx-auto mb-3" />
                      <h3 className="font-bold text-lg text-dark mb-2">Weight Management</h3>
                    </div>
                    <div className={`flex justify-center items-end space-x-4 h-24 mt-6 mb-4 transition-opacity duration-500 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
                        <div className="text-center">
                            <div className={`w-12 bg-medium-gray/50 rounded-t-md transition-all duration-1000 ease-out-expo ${isInView ? 'h-1/2' : 'h-0'}`}></div>
                            <p className="text-xs text-text-light pt-1">No Plan</p>
                        </div>
                        <div className="text-center">
                             <div className={`w-12 bg-primary rounded-t-md transition-all duration-1000 ease-out-expo ${isInView ? 'h-full' : 'h-0'}`}></div>
                             <p className="text-xs text-text-light pt-1">With Plan</p>
                        </div>
                    </div>
                    <p className={`text-text-light text-sm transition-opacity duration-500 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.5s' }}><strong>60%</strong> more likely to maintain weight loss long-term.</p>
                </div>

                {/* Confidence Boost */}
                <div className="bg-light-gray p-6 rounded-2xl text-center flex flex-col justify-center items-center md:col-span-4 lg:col-span-2">
                    <div className={`transition-opacity duration-500 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
                      <StarIconV2 className="w-10 h-10 text-primary mx-auto mb-3" />
                      <h3 className="font-bold text-lg text-dark mb-2">Confidence Boost</h3>
                    </div>
                    <div className={`my-auto transition-opacity duration-500 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.5s' }}>
                        <CountUp end={80} suffix="%" className="text-6xl font-extrabold text-primary" />
                        <p className="text-text-light text-sm mt-2">of clients feel more confident after just 8 weeks.</p>
                    </div>
                </div>
            </div>
        </div>

        {/* --- Transformation Journey Section --- */}
        <div ref={transformationRef} className="mt-24 md:mt-32">
            <div className={`text-center max-w-3xl mx-auto mb-16 transition-opacity duration-700 ${isTransformationInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
                <h2 className="text-3xl md:text-4xl font-extrabold text-dark tracking-tight mb-4">Frenchie's Path to Success</h2>
                <p className="text-text-light" style={{ animationDelay: '0.1s' }}>Seeing is believing. Here’s a look at my own path from where I started to where I am today—proof that dedication delivers results.</p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-stretch">
                {/* Before Card */}
                <div className={`bg-white p-6 md:p-8 rounded-3xl shadow-xl border border-gray-100 flex flex-col transition-opacity duration-700 ${isTransformationInView ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
                    <h3 className="text-2xl font-bold text-center mb-6 text-text-light">Before</h3>
                    <img src="https://www.dropbox.com/scl/fi/llr7wgifiu6n13cq6csge/Photo-2025-09-21-7-43-59-AM.jpg?rlkey=r8mbucwav1m8feuyd692xlcux&st=ymg7dme7&raw=1" alt="Frenchie's 'before' photo, showing his physique prior to starting his fitness journey." className="rounded-2xl mb-6 aspect-[4/5] object-cover" loading="lazy" />
                    <ul className="space-y-4 text-sm md:text-base">
                        <li className="flex items-center p-4 bg-light-gray rounded-lg">
                            <ScaleIcon className="w-6 h-6 text-primary mr-4 flex-shrink-0"/>
                            <div className="flex-grow">
                                <span className="text-text-light font-medium">Weight</span>
                                <p className="text-xl font-bold text-dark">140 lbs</p>
                            </div>
                        </li>
                        <li className="flex items-center p-4 bg-light-gray rounded-lg">
                            <NutritionIcon className="w-6 h-6 text-primary mr-4 flex-shrink-0"/>
                            <div className="flex-grow">
                                <span className="text-text-light font-medium">Avg. Daily Calories</span>
                                <p className="text-xl font-bold text-dark">~1,100</p>
                            </div>
                        </li>
                        <li className="flex items-center p-4 bg-light-gray rounded-lg">
                           <HeartrateIcon className="w-6 h-6 text-primary mr-4 flex-shrink-0"/>
                            <div className="flex-grow">
                                <span className="text-text-light font-medium">Lifestyle</span>
                                <p className="text-xl font-bold text-dark">Unmotivated</p>
                            </div>
                        </li>
                    </ul>
                </div>

                {/* After Card */}
                <div className={`bg-primary text-white p-6 md:p-8 rounded-3xl shadow-2xl flex flex-col ring-4 ring-primary/50 transition-opacity duration-700 ${isTransformationInView ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
                     <h3 className="text-2xl font-bold text-center mb-6 text-white">After</h3>
                    <img src="https://www.dropbox.com/scl/fi/iphujqpkeohydrzgvsezt/Photo-2025-09-21-8-00-26-AM.jpg?rlkey=78cf1cbbu9dky0chxzhb8ttd7&raw=1" alt="Frenchie's 'after' photo, showcasing a muscular and lean physique as a result of his training." className="rounded-2xl mb-6 aspect-[4/5] object-cover" loading="lazy" />
                    <ul className="space-y-4 text-sm md:text-base">
                        <li className="flex items-center p-4 bg-primary-dark rounded-lg">
                            <ScaleIcon className="w-6 h-6 text-white mr-4 flex-shrink-0"/>
                            <div className="flex-grow">
                                <span className="text-indigo-200 font-medium">Weight</span>
                                <p className="text-xl font-bold text-white">185 lbs (Lean)</p>
                            </div>
                        </li>
                        <li className="flex items-center p-4 bg-primary-dark rounded-lg">
                            <NutritionIcon className="w-6 h-6 text-white mr-4 flex-shrink-0"/>
                            <div className="flex-grow">
                                <span className="text-indigo-200 font-medium">Avg. Daily Calories</span>
                                <p className="text-xl font-bold text-white">~3,600 (Nutrient-Dense)</p>
                            </div>
                        </li>
                        <li className="flex items-center p-4 bg-primary-dark rounded-lg">
                           <HeartrateIcon className="w-6 h-6 text-white mr-4 flex-shrink-0"/>
                            <div className="flex-grow">
                                <span className="text-indigo-200 font-medium">Lifestyle</span>
                                <p className="text-xl font-bold text-white">Active 6x / Week</p>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>

            {/* CTA */}
            <div className={`text-center mt-16 transition-opacity duration-700 ${isTransformationInView ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.6s' }}>
                <a 
                    href="https://app.squareup.com/appointments/book/e3ug8ltq8gq0cs/LJNGD298CPW20/start" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="bg-dark text-white font-semibold py-3 px-6 text-base md:py-4 md:px-8 md:text-lg rounded-full hover:bg-black transition-all duration-300 inline-block transform hover:scale-105"
                >
                    <span className="md:hidden">Start Your Transformation</span>
                    <span className="hidden md:inline">Start Your Transformation – Book a Session</span>
                </a>
            </div>
        </div>

      </div>
    </section>
  );
};

export default MyStory;