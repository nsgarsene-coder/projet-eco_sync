import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Play, Shield, Leaf, Database, Brain } from 'lucide-react';
import { heroConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const badgesRef = useRef<HTMLDivElement>(null);
  const [, setLoaded] = useState(false);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  if (!heroConfig.title) return null;

  useEffect(() => {
    // Entry animation on load
    const tl = gsap.timeline({ delay: 0.2 });

    // Image scale + fade
    tl.fromTo(
      imageRef.current,
      { scale: 1.1, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.8, ease: 'expo.out' }
    );

    // Title characters animation
    if (titleRef.current) {
      const chars = titleRef.current.querySelectorAll('.char');
      tl.fromTo(
        chars,
        { rotateY: -90, y: 60, opacity: 0 },
        {
          rotateY: 0,
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.05,
          ease: 'back.out(1.7)',
        },
        '-=1.4'
      );
    }

    // Subtitle blur reveal
    tl.fromTo(
      subtitleRef.current,
      { filter: 'blur(20px)', opacity: 0 },
      { filter: 'blur(0px)', opacity: 1, duration: 0.8, ease: 'power2.out' },
      '-=0.6'
    );

    // CTAs slide up
    tl.fromTo(
      ctaRef.current,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: 'expo.out' },
      '-=0.4'
    );

    // Badges fade in
    tl.fromTo(
      badgesRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: 'power2.out' },
      '-=0.3'
    );

    setLoaded(true);

    // Scroll effects
    const trigger1 = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: '50% top',
      scrub: 1,
      onUpdate: (self) => {
        if (imageRef.current) {
          gsap.set(imageRef.current, {
            y: `${self.progress * 30}%`,
            opacity: 1 - self.progress * 0.5,
          });
        }
      },
    });
    triggersRef.current.push(trigger1);

    const trigger2 = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: '30% top',
      scrub: 1,
      onUpdate: (self) => {
        if (titleRef.current) {
          gsap.set(titleRef.current, {
            rotateX: -10 * self.progress,
            z: -50 * self.progress,
          });
        }
      },
    });
    triggersRef.current.push(trigger2);

    return () => {
      tl.kill();
      triggersRef.current.forEach((t) => t.kill());
      triggersRef.current = [];
    };
  }, []);

  const titleWords = heroConfig.title.split(' ');

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen w-full overflow-hidden perspective-container"
      style={{ perspective: '1200px' }}
    >
      {/* Dark solid base */}
      <div className="absolute inset-0 z-0 bg-[#0a0f1a]" />

      {/* Background image - subtle and desaturated */}
      <div
        ref={imageRef}
        className="absolute inset-0 z-[1]"
        style={{ willChange: 'transform, opacity' }}
      >
        <img
          src={heroConfig.backgroundImage}
          alt="Eco-Sync B2B Dashboard"
          className="w-full h-full object-cover"
          style={{ 
            filter: 'brightness(0.4) saturate(0.3) blur(1px)',
            opacity: 0.6
          }}
        />
      </div>

      {/* Heavy gradient overlay for minimalism */}
      <div 
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse at 50% 0%, transparent 0%, rgba(10,15,26,0.9) 70%),
            radial-gradient(ellipse at 50% 100%, rgba(10,15,26,1) 0%, transparent 60%),
            linear-gradient(180deg, rgba(10,15,26,0.7) 0%, rgba(10,15,26,0.3) 50%, rgba(10,15,26,0.8) 100%)
          `
        }}
      />

      {/* Subtle noise texture for depth */}
      <div 
        className="absolute inset-0 z-[3] pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`
        }}
      />

      {/* Content container */}
      <div
        className="relative z-20 min-h-screen w-full flex flex-col justify-center items-center px-4 sm:px-8 pt-20"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Main title - artistic font, smaller size */}
        <h1
          ref={titleRef}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white tracking-wide mb-6 text-center preserve-3d max-w-5xl"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 500,
            fontStyle: 'italic',
            letterSpacing: '0.05em',
            textShadow: '0 2px 20px rgba(0, 0, 0, 0.3)',
            willChange: 'transform',
          }}
        >
          {titleWords.map((word, wordIndex) => (
            <span key={wordIndex} className="inline-block mr-4 md:mr-6">
              {word.split('').map((char, i) => (
                <span
                  key={i}
                  className="char inline-block"
                  style={{
                    transform: `translateY(${(i % 2 === 0 ? -1 : 1) * 4}px)`,
                  }}
                >
                  {char}
                </span>
              ))}
            </span>
          ))}
        </h1>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="text-lg md:text-xl lg:text-2xl font-light text-white/80 tracking-wide text-center max-w-3xl mb-10"
          style={{ willChange: 'filter, opacity' }}
        >
          {heroConfig.subtitle}
        </p>

        {/* CTAs */}
        <div
          ref={ctaRef}
          className="flex flex-col sm:flex-row gap-4 mb-12"
        >
          <a
            href="#contact"
            className="btn-primary flex items-center justify-center gap-2 group"
          >
            Demander une démo
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#solution"
            className="btn-secondary flex items-center justify-center gap-2 group"
          >
            <Play className="w-5 h-5" />
            Voir comment ça marche
          </a>
        </div>

        {/* Trust Badges - minimalist style */}
        <div
          ref={badgesRef}
          className="flex flex-wrap justify-center gap-2 md:gap-3"
        >
          <div className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/60 text-sm flex items-center gap-2 backdrop-blur-sm">
            <Shield className="w-3.5 h-3.5" />
            <span>Conforme CSRD 2026</span>
          </div>
          <div className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/60 text-sm flex items-center gap-2 backdrop-blur-sm">
            <Database className="w-3.5 h-3.5" />
            <span>Données 100% propriétaires</span>
          </div>
          <div className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/60 text-sm flex items-center gap-2 backdrop-blur-sm">
            <Leaf className="w-3.5 h-3.5" />
            <span>Livraison -60% CO2</span>
          </div>
          <div className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/60 text-sm flex items-center gap-2 backdrop-blur-sm">
            <Brain className="w-3.5 h-3.5" />
            <span>IA prédictive certifiée</span>
          </div>
        </div>
      </div>

      {/* Services label - vertical left */}
      <div
        className="absolute left-4 md:left-8 bottom-32 z-30 hidden md:flex flex-col items-center gap-4"
        style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
      >
        <span className="text-sm text-white/60 tracking-widest">
          {heroConfig.servicesLabel}
        </span>
      </div>

      {/* Copyright - bottom right */}
      <div className="absolute right-4 md:right-8 bottom-8 z-30">
        <span className="text-sm text-white/40">{heroConfig.copyright}</span>
      </div>
    </section>
  );
}
