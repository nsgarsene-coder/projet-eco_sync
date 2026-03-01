import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Plus } from 'lucide-react';
import { faqConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

export function FAQ() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  if (!faqConfig.title || faqConfig.faqs.length === 0) return null;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 80%',
      onEnter: () => {
        const tl = gsap.timeline();

        // Title scale in
        tl.fromTo(
          titleRef.current,
          { scale: 0.9, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.7, ease: 'expo.out' }
        );

        // FAQ items stagger from alternating sides
        itemsRef.current.forEach((item, i) => {
          if (item) {
            const fromX = i % 2 === 0 ? -40 : 40;
            tl.fromTo(
              item,
              { x: fromX, opacity: 0 },
              { x: 0, opacity: 1, duration: 0.6, ease: 'power2.out' },
              `-=0.5`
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

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      ref={sectionRef}
      id="faq"
      className="relative py-24 md:py-32 px-4 sm:px-8 lg:px-16 overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#1A2B4A]/20 to-transparent pointer-events-none" />

      <div className="max-w-4xl mx-auto relative">
        {/* Section title */}
        <h2
          ref={titleRef}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-gradient text-center mb-16"
        >
          {faqConfig.title}
        </h2>

        {/* FAQ items */}
        <div className="space-y-4">
          {faqConfig.faqs.map((faq, index) => (
            <div
              key={index}
              ref={(el) => {
                itemsRef.current[index] = el;
              }}
              className={`relative ${
                index % 2 === 0 ? 'lg:-translate-x-4' : 'lg:translate-x-4'
              }`}
            >
              <div className="glass rounded-xl overflow-hidden">
                {/* Question */}
                <button
                  className={`w-full px-6 py-5 flex items-center justify-between text-left transition-all duration-300 ${
                    openIndex === index
                      ? 'bg-white/5'
                      : 'hover:bg-white/5'
                  }`}
                  onClick={() => toggleItem(index)}
                >
                  <h3
                    className={`text-base lg:text-lg text-white pr-8 transition-all duration-200 ${
                      openIndex === index ? 'font-semibold text-[#3DAA70]' : 'font-medium'
                    }`}
                  >
                    {faq.question}
                  </h3>

                  {/* Plus icon */}
                  <div
                    className={`flex-shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 ${
                      openIndex === index
                        ? 'bg-[#3DAA70] border-[#3DAA70] rotate-45'
                        : 'border-white/30 hover:border-[#3DAA70]'
                    }`}
                  >
                    <Plus className={`w-4 h-4 ${openIndex === index ? 'text-white' : 'text-white/70'}`} />
                  </div>
                </button>

                {/* Answer */}
                <div
                  className={`overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    openIndex === index
                      ? 'max-h-[500px] opacity-100'
                      : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-6 pb-5">
                    <p className="text-sm lg:text-base text-white/70 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
