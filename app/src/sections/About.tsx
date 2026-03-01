import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { aboutConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const image1Ref = useRef<HTMLDivElement>(null);
  const image2Ref = useRef<HTMLDivElement>(null);
  const authorImageRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const authorTextRef = useRef<HTMLDivElement>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  if (!aboutConfig.titleLine1) return null;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Entry animations
    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 80%',
      onEnter: () => {
        const tl = gsap.timeline();

        // Image 1 reveal
        tl.fromTo(
          image1Ref.current,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'expo.out',
          }
        );

        // Image 2 reveal
        tl.fromTo(
          image2Ref.current,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'expo.out',
          },
          '-=0.7'
        );

        // Title lines reveal
        if (titleRef.current) {
          const lines = titleRef.current.querySelectorAll('.title-line');
          tl.fromTo(
            lines,
            { y: 30, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.15,
              ease: 'power2.out',
            },
            '-=0.6'
          );
        }

        // Accent line
        tl.fromTo(
          lineRef.current,
          { width: 0 },
          { width: '100px', duration: 0.8, ease: 'expo.inOut' },
          '-=0.4'
        );

        // Text fade up
        tl.fromTo(
          textRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: 'power2.out' },
          '-=0.4'
        );

        // Author image
        tl.fromTo(
          authorImageRef.current,
          { scale: 0.8, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.6,
            ease: 'elastic.out(1, 0.5)',
          },
          '-=0.3'
        );

        // Author text
        tl.fromTo(
          authorTextRef.current,
          { y: 15, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
          '-=0.2'
        );
      },
      once: true,
    });
    triggersRef.current.push(trigger);

    // Parallax on scroll
    const parallaxTrigger = ScrollTrigger.create({
      trigger: section,
      start: 'top bottom',
      end: 'bottom top',
      scrub: 1,
      onUpdate: (self) => {
        if (image1Ref.current) {
          gsap.set(image1Ref.current, {
            y: 30 - self.progress * 60,
          });
        }
        if (image2Ref.current) {
          gsap.set(image2Ref.current, {
            y: -20 + self.progress * 40,
          });
        }
      },
    });
    triggersRef.current.push(parallaxTrigger);

    return () => {
      triggersRef.current.forEach((t) => t.kill());
      triggersRef.current = [];
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-24 md:py-32 px-4 sm:px-8 lg:px-16 overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1A2B4A]/20 via-transparent to-[#1A2B4A]/20 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left column - Images */}
          <div className="relative">
            {/* Image 1 */}
            <div
              ref={image1Ref}
              className="relative w-4/5 aspect-[4/3] rounded-2xl overflow-hidden group"
              style={{ willChange: 'transform, opacity' }}
            >
              <img
                src={aboutConfig.image1}
                alt={aboutConfig.image1Alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1a]/50 to-transparent" />
            </div>

            {/* Image 2 - overlapping */}
            <div
              ref={image2Ref}
              className="relative w-3/5 aspect-[3/4] -mt-24 ml-auto mr-8 rounded-2xl overflow-hidden group z-10 shadow-2xl"
              style={{ willChange: 'transform, opacity' }}
            >
              <img
                src={aboutConfig.image2}
                alt={aboutConfig.image2Alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1a]/50 to-transparent" />
            </div>
          </div>

          {/* Right column - Content */}
          <div className="flex flex-col justify-center">
            {/* Section title */}
            <h2
              ref={titleRef}
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-gradient leading-tight mb-6"
            >
              <span className="title-line block">
                {aboutConfig.titleLine1}
              </span>
              <span className="title-line block">
                {aboutConfig.titleLine2}
              </span>
            </h2>

            {/* Accent line */}
            <div
              ref={lineRef}
              className="h-1 bg-gradient-to-r from-[#3DAA70] to-[#2E6DA4] rounded-full mb-8"
              style={{ willChange: 'width' }}
            />

            {/* About text */}
            <p
              ref={textRef}
              className="text-base md:text-lg text-white/70 leading-relaxed mb-10"
            >
              {aboutConfig.description}
            </p>

            {/* Values */}
            <div className="flex flex-wrap gap-3 mb-10">
              {['Transparence', 'Performance', 'Impact'].map((value) => (
                <span
                  key={value}
                  className="px-4 py-2 rounded-full bg-[#3DAA70]/10 border border-[#3DAA70]/30 text-[#3DAA70] text-sm font-medium"
                >
                  {value}
                </span>
              ))}
            </div>

            {/* Author section */}
            <div className="flex items-center gap-4">
              {/* Author image */}
              <div
                ref={authorImageRef}
                className="w-16 h-16 flex-shrink-0 overflow-hidden rounded-full border-2 border-[#3DAA70]/30"
                style={{ willChange: 'transform, opacity' }}
              >
                <img
                  src={aboutConfig.authorImage}
                  alt={aboutConfig.authorName}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Author text */}
              <div ref={authorTextRef}>
                <p className="text-white font-semibold">{aboutConfig.authorName}</p>
                <p className="text-white/50 text-sm">{aboutConfig.authorBio}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
