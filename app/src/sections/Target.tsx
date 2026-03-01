import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Store, Sparkles, Code2 } from 'lucide-react';
import { targetConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

export function Target() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        section.querySelector('.target-title'),
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        section.querySelector('.target-tabs'),
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        section.querySelector('.target-content'),
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.4,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const activeSegment = targetConfig.segments[activeTab];

  return (
    <section
      ref={sectionRef}
      id="target"
      className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 xl:px-12"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#3DAA70]/5 to-transparent pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="target-title text-3xl md:text-4xl lg:text-5xl font-bold text-gradient mb-4">
            {targetConfig.title}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#3DAA70] to-[#2E6DA4] mx-auto rounded-full" />
        </div>

        {/* Tabs */}
        <div className="target-tabs flex flex-wrap justify-center gap-3 md:gap-4 mb-10 md:mb-12">
          {targetConfig.segments.map((segment, index) => (
            <button
              key={segment.id}
              onClick={() => setActiveTab(index)}
              className={`eco-tab ${activeTab === index ? 'active' : ''}`}
            >
              {segment.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="target-content glass-card p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Left: Description */}
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
                {activeSegment.title}
              </h3>
              <p className="text-gray-300 leading-relaxed text-lg mb-8">
                {activeSegment.description}
              </p>

              {/* Key Points */}
              <ul className="space-y-4">
                {activeSegment.points.map((point, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-3 text-gray-200"
                  >
                    <div className="w-6 h-6 rounded-full bg-[#3DAA70]/20 flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-[#3DAA70]" />
                    </div>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Visual */}
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden relative">
                {/* Dynamic background based on segment */}
                <div
                  className={`absolute inset-0 transition-all duration-500 ${
                    activeSegment.color === 'warm'
                      ? 'bg-gradient-to-br from-orange-500/20 to-amber-600/20'
                      : activeSegment.color === 'premium'
                      ? 'bg-gradient-to-br from-purple-500/20 to-pink-600/20'
                      : 'bg-gradient-to-br from-cyan-500/20 to-blue-600/20'
                  }`}
                />
                
                {/* Icon/Visual */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className={`w-32 h-32 md:w-48 md:h-48 rounded-2xl flex items-center justify-center transition-all duration-500 ${
                      activeSegment.color === 'warm'
                        ? 'bg-gradient-to-br from-orange-500/30 to-amber-600/30'
                        : activeSegment.color === 'premium'
                        ? 'bg-gradient-to-br from-purple-500/30 to-pink-600/30'
                        : 'bg-gradient-to-br from-cyan-500/30 to-blue-600/30'
                    }`}
                  >
                    {activeSegment.id === 'pme' && (
                      <Store className="w-16 h-16 md:w-24 md:h-24 text-orange-400" />
                    )}
                    {activeSegment.id === 'd2c' && (
                      <Sparkles className="w-16 h-16 md:w-24 md:h-24 text-purple-400" />
                    )}
                    {activeSegment.id === 'partners' && (
                      <Code2 className="w-16 h-16 md:w-24 md:h-24 text-cyan-400" />
                    )}
                  </div>
                </div>

                {/* Decorative elements */}
                <div className="absolute top-4 left-4 w-20 h-20 border border-white/10 rounded-full" />
                <div className="absolute bottom-4 right-4 w-32 h-32 border border-white/10 rounded-full" />
              </div>

              {/* Glow effect */}
              <div
                className={`absolute -inset-4 rounded-3xl blur-2xl opacity-30 -z-10 transition-all duration-500 ${
                  activeSegment.color === 'warm'
                    ? 'bg-gradient-to-r from-orange-500 to-amber-600'
                    : activeSegment.color === 'premium'
                    ? 'bg-gradient-to-r from-purple-500 to-pink-600'
                    : 'bg-gradient-to-r from-cyan-500 to-blue-600'
                }`}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
