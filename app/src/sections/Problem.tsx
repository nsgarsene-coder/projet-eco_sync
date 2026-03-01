import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Package, Truck, FileCheck } from 'lucide-react';
import { problemConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

const iconMap: Record<string, React.ElementType> = {
  Package,
  Truck,
  FileCheck,
};

export function Problem() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        section.querySelector('.problem-title'),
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

      // Cards staggered animation
      cardsRef.current.forEach((card, index) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { opacity: 0, y: 50, rotateX: -15 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.8,
            delay: index * 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 70%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="problem"
      className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 xl:px-12"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#1A2B4A]/20 to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        {/* Section Title */}
        <h2 className="problem-title text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-16 md:mb-20 text-gradient">
          {problemConfig.title}
        </h2>

        {/* Problem Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 perspective-container">
          {problemConfig.cards.map((card, index) => {
            const Icon = iconMap[card.icon];
            return (
              <div
                key={card.id}
                ref={(el) => {
                  if (el) cardsRef.current[index] = el;
                }}
                className="glass-card p-6 lg:p-8 hover-lift group cursor-pointer"
              >
                {/* Card Image */}
                <div className="relative h-40 mb-6 rounded-lg overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1a]/80 to-transparent" />
                  
                  {/* Icon Badge */}
                  <div className="absolute bottom-4 left-4 w-12 h-12 rounded-full bg-[#3DAA70]/20 backdrop-blur-sm flex items-center justify-center border border-[#3DAA70]/30">
                    {Icon && <Icon className="w-6 h-6 text-[#3DAA70]" />}
                  </div>
                </div>

                {/* Card Content */}
                <h3 className="text-xl lg:text-2xl font-bold mb-4 text-white group-hover:text-[#3DAA70] transition-colors">
                  {card.title}
                </h3>
                <p className="text-gray-300 leading-relaxed text-sm lg:text-base">
                  {card.description}
                </p>

                {/* Accent Line */}
                <div className="mt-6 h-0.5 bg-gradient-to-r from-[#3DAA70] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
