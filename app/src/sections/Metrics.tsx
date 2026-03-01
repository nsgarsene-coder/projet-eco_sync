import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { metricsConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

export function Metrics() {
  const sectionRef = useRef<HTMLElement>(null);
  const [counters, setCounters] = useState(metricsConfig.metrics.map(() => 0));
  const hasAnimated = useRef(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top 80%',
        onEnter: () => {
          if (hasAnimated.current) return;
          hasAnimated.current = true;

          // Animate each counter
          metricsConfig.metrics.forEach((metric, index) => {
            const duration = 2;
            const startTime = performance.now();
            const startValue = 0;
            const endValue = metric.value;

            const animate = (currentTime: number) => {
              const elapsed = (currentTime - startTime) / 1000;
              const progress = Math.min(elapsed / duration, 1);
              // Ease out cubic
              const easeProgress = 1 - Math.pow(1 - progress, 3);
              const current = startValue + (endValue - startValue) * easeProgress;

              setCounters((prev) => {
                const newCounters = [...prev];
                newCounters[index] = current;
                return newCounters;
              });

              if (progress < 1) {
                requestAnimationFrame(animate);
              }
            };

            // Stagger the animations
            setTimeout(() => {
              requestAnimationFrame(animate);
            }, index * 200);
          });
        },
      });

      // Section reveal animation
      gsap.fromTo(
        section.querySelectorAll('.metric-item'),
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const formatValue = (value: number, index: number) => {
    const metric = metricsConfig.metrics[index];
    if (metric.value < 10 && metric.value % 1 !== 0) {
      return value.toFixed(1);
    }
    return Math.round(value).toString();
  };

  return (
    <section
      ref={sectionRef}
      id="metrics"
      className="relative py-16 md:py-24 px-4 sm:px-6 lg:px-8 xl:px-12"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#1A2B4A]/50 via-[#2E6DA4]/20 to-[#1A2B4A]/50 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {metricsConfig.metrics.map((metric, index) => (
            <div
              key={index}
              className="metric-item text-center p-6 md:p-8 rounded-2xl bg-gradient-to-b from-white/5 to-transparent border border-white/10 hover:border-[#3DAA70]/30 transition-colors"
            >
              <div className="text-4xl md:text-5xl lg:text-6xl font-metric font-bold text-gradient-green mb-2">
                {formatValue(counters[index], index)}
                <span className="text-2xl md:text-3xl">{metric.suffix}</span>
              </div>
              <p className="text-gray-400 text-sm md:text-base">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
