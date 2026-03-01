import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Euro, Package, Leaf, Clock, ArrowRight } from 'lucide-react';
import { simulatorConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

export function Simulator() {
  const sectionRef = useRef<HTMLElement>(null);
  const [packagesPerDay, setPackagesPerDay] = useState(50);
  const [costPerPackage, setCostPerPackage] = useState(8);
  const [stockValue, setStockValue] = useState(100000);

  // Calculations
  const logisticsSavings = Math.round((costPerPackage - 5) * packagesPerDay * 365);
  const stockFreed = Math.round(stockValue * 0.25);
  const co2Saved = Math.round((packagesPerDay * 365 * 0.0003 * 0.6) * 100) / 100;
  const hoursSaved = 200;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        section.querySelector('.simulator-title'),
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
        section.querySelector('.simulator-container'),
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          delay: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="simulator"
      className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 xl:px-12"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1A2B4A]/30 via-transparent to-[#1A2B4A]/30 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="simulator-title text-3xl md:text-4xl lg:text-5xl font-bold text-gradient mb-4">
            {simulatorConfig.title}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#3DAA70] to-[#2E6DA4] mx-auto rounded-full" />
        </div>

        {/* Simulator Container */}
        <div className="simulator-container glass-card p-6 md:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            {/* Inputs Section */}
            <div className="space-y-8">
              <h3 className="text-xl font-semibold text-white mb-6">
                Paramètres de votre activité
              </h3>

              {/* Slider 1: Packages per day */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-gray-300 text-sm">
                    Colis expédiés par jour
                  </label>
                  <span className="text-[#3DAA70] font-metric font-bold text-lg">
                    {packagesPerDay}
                  </span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="500"
                  value={packagesPerDay}
                  onChange={(e) => setPackagesPerDay(Number(e.target.value))}
                  className="simulator-slider"
                />
                <div className="flex justify-between text-xs text-gray-500">
                  <span>10</span>
                  <span>500</span>
                </div>
              </div>

              {/* Slider 2: Cost per package */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-gray-300 text-sm">
                    Coût moyen par colis (€)
                  </label>
                  <span className="text-[#3DAA70] font-metric font-bold text-lg">
                    {costPerPackage}€
                  </span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="15"
                  step="0.5"
                  value={costPerPackage}
                  onChange={(e) => setCostPerPackage(Number(e.target.value))}
                  className="simulator-slider"
                />
                <div className="flex justify-between text-xs text-gray-500">
                  <span>5€</span>
                  <span>15€</span>
                </div>
              </div>

              {/* Slider 3: Stock value */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-gray-300 text-sm">
                    Valeur du stock immobilisé (€)
                  </label>
                  <span className="text-[#3DAA70] font-metric font-bold text-lg">
                    {stockValue.toLocaleString('fr-FR')}€
                  </span>
                </div>
                <input
                  type="range"
                  min="10000"
                  max="500000"
                  step="10000"
                  value={stockValue}
                  onChange={(e) => setStockValue(Number(e.target.value))}
                  className="simulator-slider"
                />
                <div className="flex justify-between text-xs text-gray-500">
                  <span>10k€</span>
                  <span>500k€</span>
                </div>
              </div>
            </div>

            {/* Results Section */}
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-white mb-6">
                Vos économies potentielles
              </h3>

              {/* Result Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Logistics Savings */}
                <div className="bg-gradient-to-br from-[#2E6DA4]/20 to-[#1A2B4A]/40 rounded-xl p-5 border border-[#2E6DA4]/30">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-[#2E6DA4]/20 flex items-center justify-center">
                      <Euro className="w-5 h-5 text-[#2E6DA4]" />
                    </div>
                    <span className="text-gray-400 text-sm">Économie logistique</span>
                  </div>
                  <p className="text-2xl md:text-3xl font-metric font-bold text-white">
                    {logisticsSavings.toLocaleString('fr-FR')}€
                    <span className="text-sm text-gray-400 font-normal">/an</span>
                  </p>
                </div>

                {/* Stock Freed */}
                <div className="bg-gradient-to-br from-[#3DAA70]/20 to-[#1A2B4A]/40 rounded-xl p-5 border border-[#3DAA70]/30">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-[#3DAA70]/20 flex items-center justify-center">
                      <Package className="w-5 h-5 text-[#3DAA70]" />
                    </div>
                    <span className="text-gray-400 text-sm">Stock libéré</span>
                  </div>
                  <p className="text-2xl md:text-3xl font-metric font-bold text-white">
                    {stockFreed.toLocaleString('fr-FR')}€
                  </p>
                </div>

                {/* CO2 Saved */}
                <div className="bg-gradient-to-br from-[#3DAA70]/20 to-[#1A2B4A]/40 rounded-xl p-5 border border-[#3DAA70]/30">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-[#3DAA70]/20 flex items-center justify-center">
                      <Leaf className="w-5 h-5 text-[#3DAA70]" />
                    </div>
                    <span className="text-gray-400 text-sm">CO2 évité</span>
                  </div>
                  <p className="text-2xl md:text-3xl font-metric font-bold text-white">
                    {co2Saved}
                    <span className="text-sm text-gray-400 font-normal"> tonnes/an</span>
                  </p>
                </div>

                {/* Hours Saved */}
                <div className="bg-gradient-to-br from-[#2E6DA4]/20 to-[#1A2B4A]/40 rounded-xl p-5 border border-[#2E6DA4]/30">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-[#2E6DA4]/20 flex items-center justify-center">
                      <Clock className="w-5 h-5 text-[#2E6DA4]" />
                    </div>
                    <span className="text-gray-400 text-sm">Heures CSRD</span>
                  </div>
                  <p className="text-2xl md:text-3xl font-metric font-bold text-white">
                    {hoursSaved}h
                    <span className="text-sm text-gray-400 font-normal"> économisées</span>
                  </p>
                </div>
              </div>

              {/* CTA */}
              <a
                href="#contact"
                className="btn-primary w-full flex items-center justify-center gap-2 mt-6 group"
              >
                {simulatorConfig.ctaText}
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
