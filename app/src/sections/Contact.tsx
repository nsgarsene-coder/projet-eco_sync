import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Send, Phone, Mail, MapPin, Clock } from 'lucide-react';
import { contactConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const inputsRef = useRef<(HTMLDivElement | null)[]>([]);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    message: '',
  });

  if (!contactConfig.title) return null;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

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

        // Subtitle
        tl.fromTo(
          subtitleRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
          '-=0.5'
        );

        // Form container slide
        tl.fromTo(
          formRef.current,
          { x: -40, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.8, ease: 'expo.out' },
          '-=0.4'
        );

        // Info side slide
        tl.fromTo(
          infoRef.current,
          { x: 40, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.8, ease: 'expo.out' },
          '-=0.6'
        );

        // Input fields stagger
        inputsRef.current.forEach((input, i) => {
          if (input) {
            tl.fromTo(
              input,
              { y: 20, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
              `-=${0.4 - i * 0.08}`
            );
          }
        });

        // Submit button bounce
        tl.fromTo(
          buttonRef.current,
          { scale: 0.8, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.5, ease: 'elastic.out(1, 0.5)' },
          '-=0.2'
        );
      },
      once: true,
    });
    triggersRef.current.push(trigger);

    return () => {
      triggersRef.current.forEach((t) => t.kill());
      triggersRef.current = [];
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Show success message
    alert('Merci ! Nous vous contacterons sous 24h pour planifier votre démo.');
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-24 md:py-32 px-4 sm:px-8 lg:px-16 overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1A2B4A]/30 via-transparent to-[#1A2B4A]/30 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2
            ref={titleRef}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gradient mb-4"
          >
            {contactConfig.title}
          </h2>
          <p
            ref={subtitleRef}
            className="text-lg text-white/60 max-w-xl mx-auto"
          >
            {contactConfig.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Form side */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="glass-card p-6 md:p-8"
          >
            {/* Form fields */}
            <div className="space-y-6">
              {/* Name */}
              <div
                ref={(el) => {
                  inputsRef.current[0] = el;
                }}
                className="relative"
              >
                <label className="block text-sm text-white/60 mb-2">
                  {contactConfig.nameLabel}
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#3DAA70] transition-colors duration-300"
                  required
                />
              </div>

              {/* Email */}
              <div
                ref={(el) => {
                  inputsRef.current[1] = el;
                }}
                className="relative"
              >
                <label className="block text-sm text-white/60 mb-2">
                  {contactConfig.emailLabel}
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#3DAA70] transition-colors duration-300"
                  required
                />
              </div>

              {/* Project Type */}
              <div
                ref={(el) => {
                  inputsRef.current[2] = el;
                }}
                className="relative"
              >
                <label className="block text-sm text-white/60 mb-2">
                  {contactConfig.projectTypeLabel}
                </label>
                <select
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleInputChange}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#3DAA70] transition-colors duration-300 appearance-none cursor-pointer"
                >
                  <option value="" className="bg-[#1A2B4A]">
                    {contactConfig.projectTypePlaceholder}
                  </option>
                  {contactConfig.projectTypeOptions.map((option) => (
                    <option key={option.value} value={option.value} className="bg-[#1A2B4A]">
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div
                ref={(el) => {
                  inputsRef.current[3] = el;
                }}
                className="relative"
              >
                <label className="block text-sm text-white/60 mb-2">
                  {contactConfig.messageLabel}
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#3DAA70] transition-colors duration-300 resize-none"
                />
              </div>
            </div>

            {/* Submit button */}
            <button
              ref={buttonRef}
              type="submit"
              className="mt-8 w-full py-4 bg-gradient-to-r from-[#2E6DA4] to-[#3DAA70] text-white font-semibold rounded-lg flex items-center justify-center gap-3 hover:shadow-lg hover:shadow-[#3DAA70]/20 transition-all duration-300 group"
            >
              <span>{contactConfig.submitButtonText}</span>
              <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </form>

          {/* Info side */}
          <div
            ref={infoRef}
            className="space-y-6"
          >
            {/* Contact Info Cards */}
            <div className="glass-card p-6 md:p-8">
              <h3 className="text-xl font-semibold text-white mb-6">
                Nos coordonnées
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#2E6DA4]/20 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-[#2E6DA4]" />
                  </div>
                  <div>
                    <p className="text-sm text-white/50">Téléphone</p>
                    <p className="text-white">+33 (0)1 XX XX XX XX</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#3DAA70]/20 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-[#3DAA70]" />
                  </div>
                  <div>
                    <p className="text-sm text-white/50">Email</p>
                    <p className="text-white">contact@ecosync-b2b.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#2E6DA4]/20 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-[#2E6DA4]" />
                  </div>
                  <div>
                    <p className="text-sm text-white/50">Adresse</p>
                    <p className="text-white">Paris, France</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#3DAA70]/20 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-[#3DAA70]" />
                  </div>
                  <div>
                    <p className="text-sm text-white/50">Disponibilités</p>
                    <p className="text-white">Lundi-Vendredi, 9h-18h</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Image */}
            <div className="relative aspect-video rounded-2xl overflow-hidden">
              <img
                src={contactConfig.image}
                alt="Dashboard Eco-Sync"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1a]/80 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <span className="eco-badge text-xs">
                  Dashboard en temps réel
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
