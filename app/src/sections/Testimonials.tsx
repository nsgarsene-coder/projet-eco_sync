import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote } from 'lucide-react';
import { testimonialsConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

export function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  if (!testimonialsConfig.title || testimonialsConfig.testimonials.length === 0) return null;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Entry animation
    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 80%',
      onEnter: () => {
        const tl = gsap.timeline();

        // Title fade in
        tl.fromTo(
          titleRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: 'expo.out' }
        );

        // Cards 3D rise
        cardsRef.current.forEach((card, i) => {
          if (card) {
            tl.fromTo(
              card,
              {
                y: 60,
                rotateX: 10,
                opacity: 0,
              },
              {
                y: 0,
                rotateX: 0,
                opacity: 1,
                duration: 0.8,
                ease: 'expo.out',
              },
              `-=${0.6 - i * 0.15}`
            );

            // Avatar pop
            const avatar = card.querySelector('.avatar');
            if (avatar) {
              tl.fromTo(
                avatar,
                { scale: 0 },
                {
                  scale: 1,
                  duration: 0.5,
                  ease: 'elastic.out(1, 0.5)',
                },
                '-=0.5'
              );
            }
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

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="relative py-24 md:py-32 px-4 sm:px-8 lg:px-16 overflow-hidden"
      style={{ perspective: '1200px' }}
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1A2B4A]/30 via-transparent to-[#1A2B4A]/30 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        {/* Section title */}
        <h2
          ref={titleRef}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-gradient text-center mb-16"
        >
          {testimonialsConfig.title}
        </h2>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonialsConfig.testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
              className="glass-card p-6 lg:p-8 group hover-lift relative"
              style={{
                transformStyle: 'preserve-3d',
                willChange: 'transform, box-shadow',
              }}
            >
              {/* Quote mark */}
              <Quote className="absolute top-6 right-6 w-10 h-10 text-[#3DAA70]/20" />

              {/* Quote text */}
              <p className="text-base lg:text-lg text-white/80 leading-relaxed mb-8 relative z-10">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                {/* Avatar */}
                <div className="avatar w-14 h-14 rounded-full overflow-hidden border-2 border-[#3DAA70]/30 flex-shrink-0">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Info */}
                <div>
                  <h4 className="text-base text-white font-semibold">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-white/50">
                    {testimonial.title}
                  </p>
                </div>
              </div>

              {/* Hover glow */}
              <div className="absolute -inset-1 bg-gradient-to-br from-[#3DAA70]/10 to-[#2E6DA4]/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
