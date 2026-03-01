import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, X, ArrowRight } from 'lucide-react';
import { pricingConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

export function Pricing() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [animatedPrices, setAnimatedPrices] = useState<number[]>([]);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  if (!pricingConfig.title || pricingConfig.plans.length === 0) return null;

  const plans = pricingConfig.plans;

  useEffect(() => {
    setAnimatedPrices(new Array(plans.length).fill(0));

    const section = sectionRef.current;
    if (!section) return;

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 80%',
      onEnter: () => {
        const tl = gsap.timeline();

        // Title fade up
        tl.fromTo(
          titleRef.current,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: 'expo.out' }
        );

        // Subtitle
        tl.fromTo(
          subtitleRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
          '-=0.4'
        );

        // Cards 3D rotation entry
        cardsRef.current.forEach((card, i) => {
          if (card) {
            const rotateStart = i === 0 ? -30 : i === 2 ? 30 : 0;
            const translateX = i === 0 ? -50 : i === 2 ? 50 : 0;
            const translateY = i === 1 ? 40 : 0;

            tl.fromTo(
              card,
              {
                rotateY: rotateStart,
                x: translateX,
                y: translateY,
                opacity: 0,
              },
              {
                rotateY: 0,
                x: 0,
                y: 0,
                opacity: 1,
                duration: i === 1 ? 1 : 0.9,
                ease: i === 1 ? 'back.out(1.7)' : 'expo.out',
              },
              i === 1 ? '-=0.7' : `-=${0.8 - i * 0.1}`
            );

            // Features stagger
            const features = card.querySelectorAll('.feature-item');
            tl.fromTo(
              features,
              { x: -10, opacity: 0 },
              {
                x: 0,
                opacity: 1,
                duration: 0.4,
                stagger: 0.05,
                ease: 'power2.out',
              },
              '-=0.6'
            );
          }
        });

        // Animate price counters
        plans.forEach((plan, i) => {
          if (plan.price === 'Sur devis') return;
          const priceNum = parseInt(plan.price);
          const obj = { value: 0 };
          gsap.to(obj, {
            value: priceNum,
            duration: 1.2,
            delay: 0.5,
            ease: 'power2.out',
            onUpdate: () => {
              setAnimatedPrices((prev) => {
                const newPrices = [...prev];
                newPrices[i] = Math.round(obj.value);
                return newPrices;
              });
            },
          });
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

  const handleCardHover = (index: number, isEntering: boolean) => {
    const card = cardsRef.current[index];
    if (!card) return;

    if (isEntering) {
      gsap.to(card, {
        y: -10,
        boxShadow: '0 30px 60px rgba(0,0,0,0.4), 0 0 40px rgba(61, 170, 112, 0.1)',
        duration: 0.4,
        ease: 'expo.out',
      });
    } else {
      gsap.to(card, {
        y: 0,
        boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
        duration: 0.4,
        ease: 'power2.out',
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="pricing"
      className="relative py-24 md:py-32 px-4 sm:px-8 lg:px-16 overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#2E6DA4]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-16">
          <h2
            ref={titleRef}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gradient mb-4"
          >
            {pricingConfig.title}
          </h2>
          <p ref={subtitleRef} className="text-lg text-white/60 max-w-2xl mx-auto">
            {pricingConfig.subtitle}
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch perspective-container">
          {plans.map((plan, index) => (
            <div
              key={plan.id}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
              className={`relative p-6 lg:p-8 rounded-2xl transition-all duration-300 ${
                plan.featured
                  ? 'glass-card border-[#3DAA70]/40 glow-green scale-105 z-10'
                  : 'glass hover-lift'
              }`}
              style={{
                transformStyle: 'preserve-3d',
                willChange: 'transform, box-shadow',
              }}
              onMouseEnter={() => handleCardHover(index, true)}
              onMouseLeave={() => handleCardHover(index, false)}
            >
              {/* Featured badge */}
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1.5 rounded-full bg-[#3DAA70] text-white text-sm font-medium">
                    Plus populaire
                  </span>
                </div>
              )}

              {/* Plan name */}
              <h3 className="text-xl font-bold mb-2 text-white">
                {plan.name}
              </h3>
              <p className="text-sm text-white/50 mb-6">
                {plan.id === 1 && 'Pour démarrer'}
                {plan.id === 2 && 'Pour scaler'}
                {plan.id === 3 && 'Sur mesure'}
              </p>

              {/* Price */}
              <div className="mb-8">
                {plan.price === 'Sur devis' ? (
                  <span className="text-3xl lg:text-4xl font-bold text-white">
                    Sur devis
                  </span>
                ) : (
                  <>
                    <span className="text-4xl lg:text-5xl font-metric font-bold text-white">
                      {animatedPrices[index] || 0}€
                    </span>
                    <span className="text-white/60 ml-2">/mois</span>
                  </>
                )}
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li
                    key={i}
                    className="feature-item flex items-center gap-3 text-sm text-white/80"
                  >
                    <div className="w-5 h-5 rounded-full bg-[#3DAA70]/20 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-[#3DAA70]" />
                    </div>
                    {feature}
                  </li>
                ))}
                {plan.notIncluded?.map((feature, i) => (
                  <li
                    key={`not-${i}`}
                    className="feature-item flex items-center gap-3 text-sm text-white/40"
                  >
                    <div className="w-5 h-5 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0">
                      <X className="w-3 h-3 text-white/30" />
                    </div>
                    <span className="line-through">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button
                className={`w-full py-3.5 rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2 group ${
                  plan.featured
                    ? 'bg-[#3DAA70] text-white hover:bg-[#2E6DA4]'
                    : 'border border-white/20 text-white hover:bg-white/10'
                }`}
              >
                {pricingConfig.ctaButtonText}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
