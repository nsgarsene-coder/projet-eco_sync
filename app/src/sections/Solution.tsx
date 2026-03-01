import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code, Bike, Brain } from 'lucide-react';
import { solutionConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

export function Solution() {
  const sectionRef = useRef<HTMLElement>(null);
  const pillarsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        section.querySelector('.solution-title'),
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

      // Pillars animation with 3D effect
      pillarsRef.current.forEach((pillar, index) => {
        if (!pillar) return;
        const direction = index === 0 ? -50 : index === 2 ? 50 : 0;
        
        gsap.fromTo(
          pillar,
          { opacity: 0, x: direction, rotateY: index === 1 ? -10 : 10 },
          {
            opacity: 1,
            x: 0,
            rotateY: 0,
            duration: 1,
            delay: index * 0.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 60%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const getIcon = (id: string) => {
    switch (id) {
      case 'headless': return Code;
      case 'logistics': return Bike;
      case 'ai': return Brain;
      default: return Code;
    }
  };

  return (
    <section
      ref={sectionRef}
      id="solution"
      className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 xl:px-12"
    >
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#2E6DA4]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16 md:mb-20">
          <h2 className="solution-title text-3xl md:text-4xl lg:text-5xl font-bold text-gradient mb-4">
            {solutionConfig.title}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#3DAA70] to-[#2E6DA4] mx-auto rounded-full" />
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 perspective-container">
          {solutionConfig.pillars.map((pillar, index) => {
            const Icon = getIcon(pillar.id);
            return (
              <div
                key={pillar.id}
                ref={(el) => {
                  if (el) pillarsRef.current[index] = el;
                }}
                className="relative group"
              >
                <div className="glass-card overflow-hidden h-full">
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={pillar.image}
                      alt={pillar.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1a] via-[#0a0f1a]/50 to-transparent" />
                    
                    {/* Subtitle badge */}
                    <div className="absolute top-4 left-4">
                      <span className="eco-badge text-xs">
                        {pillar.subtitle}
                      </span>
                    </div>

                    {/* Icon */}
                    <div className="absolute bottom-4 right-4 w-14 h-14 rounded-xl bg-gradient-to-br from-[#2E6DA4] to-[#1A2B4A] flex items-center justify-center shadow-lg group-hover:shadow-[#2E6DA4]/30 transition-shadow">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 lg:p-8">
                    <h3 className="text-xl lg:text-2xl font-bold mb-4 text-white group-hover:text-[#3DAA70] transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="text-gray-300 leading-relaxed mb-6 text-sm lg:text-base">
                      {pillar.description}
                    </p>
                    
                    {/* Tag */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#3DAA70]/10 border border-[#3DAA70]/30">
                      <span className="w-2 h-2 rounded-full bg-[#3DAA70] animate-pulse" />
                      <span className="text-sm text-[#3DAA70] font-medium">
                        {pillar.tag}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Glow effect on hover */}
                <div className="absolute -inset-1 bg-gradient-to-r from-[#3DAA70] to-[#2E6DA4] rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 -z-10" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
