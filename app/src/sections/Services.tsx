import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { servicesConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const imageRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  if (!servicesConfig.title || servicesConfig.services.length === 0) return null;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Entry animation
    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 80%',
      onEnter: () => {
        const tl = gsap.timeline();

        // Title slide in
        tl.fromTo(
          titleRef.current,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'expo.out',
          }
        );

        // Subtitle
        tl.fromTo(
          subtitleRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' },
          '-=0.4'
        );

        // Service items stagger
        itemsRef.current.forEach((item, i) => {
          if (item) {
            tl.fromTo(
              item,
              { x: i % 2 === 0 ? -30 : 30, opacity: 0 },
              { x: 0, opacity: 1, duration: 0.6, ease: 'power2.out' },
              `-=${0.5 - i * 0.1}`
            );
          }
        });
      },
      once: true,
    });
    triggersRef.current.push(trigger);

    return () => {
      triggersRef.current.forEach((t) => t.kill());
      triggersRef.current = [];
    };
  }, []);

  const handleItemEnter = (index: number) => {
    setActiveIndex(index);
    if (imageRef.current) {
      gsap.to(imageRef.current, {
        opacity: 1,
        scale: 1,
        duration: 0.4,
        ease: 'expo.out',
      });
    }
  };

  const handleItemLeave = () => {
    setActiveIndex(null);
    if (imageRef.current) {
      gsap.to(imageRef.current, {
        opacity: 0,
        scale: 0.95,
        duration: 0.3,
        ease: 'power2.out',
      });
    }
  };

  const services = servicesConfig.services;

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative py-24 md:py-32 px-4 sm:px-8 lg:px-16 overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1A2B4A]/20 via-transparent to-[#1A2B4A]/20 pointer-events-none" />

      {/* Floating image preview */}
      <div
        ref={imageRef}
        className="fixed pointer-events-none z-50 w-[250px] h-[350px] opacity-0 hidden lg:block"
        style={{
          willChange: 'transform, opacity',
          right: '10%',
          top: '30%',
        }}
      >
        {activeIndex !== null && (
          <div className="w-full h-full rounded-2xl overflow-hidden shadow-2xl shadow-[#3DAA70]/20">
            <img
              src={services[activeIndex].image}
              alt={services[activeIndex].title}
              className="w-full h-full object-cover"
            />
          </div>
        )}
      </div>

      <div className="max-w-5xl mx-auto relative">
        {/* Header */}
        <div className="mb-12 md:mb-16">
          <h2
            ref={titleRef}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gradient mb-4"
          >
            {servicesConfig.title}
          </h2>
          <p
            ref={subtitleRef}
            className="text-lg text-white/60 max-w-2xl"
          >
            {servicesConfig.subtitle}
          </p>
        </div>

        {/* Services list */}
        <div className="space-y-4">
          {services.map((service, index) => (
            <div
              key={service.id}
              ref={(el) => {
                itemsRef.current[index] = el;
              }}
              className="glass rounded-xl p-6 group cursor-pointer hover:bg-white/5 transition-all duration-300"
              onMouseEnter={() => handleItemEnter(index)}
              onMouseLeave={handleItemLeave}
            >
              <div className="flex items-center gap-6">
                {/* Number */}
                <span className="text-2xl md:text-3xl font-metric font-bold text-[#3DAA70]/50 group-hover:text-[#3DAA70] transition-colors duration-300">
                  {service.id}
                </span>

                <div className="flex-1">
                  {/* Title */}
                  <h3 className="text-xl md:text-2xl text-white font-semibold group-hover:text-[#3DAA70] transition-colors duration-300 mb-2">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm md:text-base text-white/50 group-hover:text-white/70 transition-colors duration-300">
                    {service.description}
                  </p>
                </div>

                {/* Arrow */}
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#3DAA70] transition-all duration-300">
                  <svg
                    className="w-5 h-5 text-white/50 group-hover:text-white transition-colors duration-300"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
