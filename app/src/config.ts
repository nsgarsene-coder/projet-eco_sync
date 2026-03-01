// ============================================================================
// Eco-Sync B2B - Site Configuration
// ============================================================================

export interface SiteConfig {
  title: string;
  description: string;
  language: string;
}

export const siteConfig: SiteConfig = {
  title: "Eco-Sync B2B | Plateforme Sustainable Headless Commerce",
  description: "La plateforme B2B qui combine performance commerciale, logistique éco-responsable et conformité CSRD — en un seul outil. Pour les PME e-commerce européennes.",
  language: "fr",
};

// ============================================================================
// Navigation Configuration
// ============================================================================

export interface NavItem {
  label: string;
  href: string;
}

export interface NavigationConfig {
  logo: string;
  items: NavItem[];
}

export const navigationConfig: NavigationConfig = {
  logo: "Eco-Sync B2B",
  items: [
    { label: "Fonctionnalités", href: "#features" },
    { label: "Tarifs", href: "#pricing" },
    { label: "À propos", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
};

// ============================================================================
// Hero Section Configuration
// ============================================================================

export interface HeroConfig {
  title: string;
  subtitle: string;
  backgroundImage: string;
  servicesLabel: string;
  copyright: string;
}

export const heroConfig: HeroConfig = {
  title: "VENDEZ PLUS. LIVREZ MIEUX. PROUVEZ-LE.",
  subtitle: "La plateforme B2B qui combine performance commerciale, logistique éco-responsable et conformité CSRD — en un seul outil.",
  backgroundImage: "/hero-dashboard.jpg",
  servicesLabel: "Headless Commerce | Logistique Verte | IA Prédictive",
  copyright: "© 2026 Eco-Sync B2B",
};

// ============================================================================
// Problem Section Configuration (New)
// ============================================================================

export interface ProblemCard {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
}

export interface ProblemConfig {
  title: string;
  cards: ProblemCard[];
}

export const problemConfig: ProblemConfig = {
  title: "Vous vous reconnaissez ici ?",
  cards: [
    {
      id: "stock",
      title: "Le stock qui dort",
      description: "Vous avez commandé 5 000 unités cet hiver. Il vous en reste 2 000 en entrepôt. 40 000€ immobilisés. Notre IA aurait prédit 3 200.",
      icon: "Package",
      image: "/problem-stock.jpg",
    },
    {
      id: "delivery",
      title: "La livraison qui coûte",
      description: "8€ par colis, 50 colis par jour. Soit 146 000€/an juste en livraison. Nos hubs mutualisés font passer ça à 5€.",
      icon: "Truck",
      image: "/problem-delivery.jpg",
    },
    {
      id: "csrd",
      title: "La loi CSRD qui arrive",
      description: "En 2026, vous devrez prouver votre bilan carbone. Aujourd'hui, un cabinet vous facture 15 000€ pour le faire. Nous le générons automatiquement.",
      icon: "FileCheck",
      image: "/problem-csrd.jpg",
    },
  ],
};

// ============================================================================
// Solution Section Configuration (New - 3 Pillars)
// ============================================================================

export interface Pillar {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tag: string;
  image: string;
}

export interface SolutionConfig {
  title: string;
  pillars: Pillar[];
}

export const solutionConfig: SolutionConfig = {
  title: "Une plateforme. Trois révolutions.",
  pillars: [
    {
      id: "headless",
      title: "Votre boutique, vos règles",
      subtitle: "Headless Commerce",
      description: "Architecture API-first qui connecte votre boutique à tous vos canaux (web, mobile, IoT, ERP, CRM) sans jamais vous enfermer dans un seul système.",
      tag: "Zéro dépendance. Agilité totale.",
      image: "/pillar-headless.jpg",
    },
    {
      id: "logistics",
      title: "Livrez mieux, pour moins cher",
      subtitle: "Logistique mutualisée",
      description: "Rejoignez notre réseau de PME et partagez les coûts logistiques. Livraison dernier kilomètre en véhicule électrique. -40% sur vos coûts, -60% sur votre empreinte carbone.",
      tag: "Écologique. Économique. Fiable.",
      image: "/pillar-logistics.jpg",
    },
    {
      id: "ai",
      title: "L'IA qui prédit, vous décidez",
      subtitle: "Dashboard IA",
      description: "Prédiction de demande, optimisation des stocks, suivi carbone en temps réel, rapport CSRD exportable en PDF. Tout en un seul tableau de bord.",
      tag: "Conformité automatique. Décisions éclairées.",
      image: "/pillar-ai.jpg",
    },
  ],
};

// ============================================================================
// Simulator Section Configuration (New)
// ============================================================================

export interface SimulatorConfig {
  title: string;
  ctaText: string;
}

export const simulatorConfig: SimulatorConfig = {
  title: "Calculez votre économie en 30 secondes",
  ctaText: "Ces chiffres vous parlent ? Parlons de votre cas concret",
};

// ============================================================================
// Target Audience Section Configuration (New)
// ============================================================================

export interface TargetSegment {
  id: string;
  label: string;
  title: string;
  description: string;
  points: string[];
  color: string;
}

export interface TargetConfig {
  title: string;
  segments: TargetSegment[];
}

export const targetConfig: TargetConfig = {
  title: "Faite pour des entreprises comme la vôtre",
  segments: [
    {
      id: "pme",
      label: "E-commerçants PME",
      title: "E-commerçants PME",
      description: "Vous vendez entre 1M€ et 50M€ par an. Vous gérez des centaines de références. Amazon vous prend vos marges. Shopify ne suffit plus. Eco-Sync B2B est votre prochaine étape.",
      points: [
        "Données clients 100% propriétaires",
        "Logistique mutualisée clé en main",
        "Prédiction stock IA",
      ],
      color: "warm",
    },
    {
      id: "d2c",
      label: "Marques D2C / DNVB",
      title: "Marques D2C / DNVB",
      description: "Vous avez une identité forte. Vos clients vous adorent. Mais vos coûts d'acquisition explosent et vous dépendez trop des algorithmes publicitaires. Reprenez le contrôle.",
      points: [
        "Boutique 100% à votre image",
        "CRM et data clients propriétaires",
        "Croissance organique via l'éthique",
      ],
      color: "premium",
    },
    {
      id: "partners",
      label: "Partenaires & Intégrateurs",
      title: "Partenaires & Intégrateurs",
      description: "Vous gérez des solutions pour des e-commerçants. Notre API ouverte s'intègre à votre stack en quelques heures. Devenez revendeur certifié Eco-Sync.",
      points: [
        "API REST documentée",
        "Programme partenaire avec marges",
        "Support dédié intégrateurs",
      ],
      color: "tech",
    },
  ],
};

// ============================================================================
// About Section Configuration
// ============================================================================

export interface AboutConfig {
  titleLine1: string;
  titleLine2: string;
  description: string;
  image1: string;
  image1Alt: string;
  image2: string;
  image2Alt: string;
  authorImage: string;
  authorName: string;
  authorBio: string;
}

export const aboutConfig: AboutConfig = {
  titleLine1: "Pourquoi on a créé Eco-Sync B2B",
  titleLine2: "Parce qu'on a vécu vos problèmes.",
  description: "En 2023, nos fondateurs géraient eux-mêmes des marques e-commerce. Ils ont vécu de l'intérieur la double peine : payer Amazon au prix fort ou dépenser des fortunes en pub Shopify. Parallèlement, la CSRD approchait sans qu'aucun outil ne soit accessible aux PME. Eco-Sync B2B est née de cette frustration.",
  image1: "/pillar-headless.jpg",
  image1Alt: "Architecture Headless Commerce",
  image2: "/pillar-logistics.jpg",
  image2Alt: "Hub logistique éco-responsable",
  authorImage: "/testimonial-sophie.jpg",
  authorName: "Sophie Martin",
  authorBio: "Co-fondatrice & CEO — 15 ans d'expérience e-commerce et supply chain",
};

// ============================================================================
// Works Section Configuration (Used for Features showcase)
// ============================================================================

export interface WorkItem {
  id: number;
  title: string;
  category: string;
  image: string;
}

export interface WorksConfig {
  title: string;
  subtitle: string;
  projects: WorkItem[];
}

export const worksConfig: WorksConfig = {
  title: "Fonctionnalités Clés",
  subtitle: "Tout ce dont vous avez besoin pour scaler votre e-commerce de manière durable.",
  projects: [
    {
      id: 1,
      title: "Dashboard IA Prédictive",
      category: "Analytics",
      image: "/pillar-ai.jpg",
    },
    {
      id: 2,
      title: "Logistique Mutualisée",
      category: "Livraison",
      image: "/pillar-logistics.jpg",
    },
    {
      id: 3,
      title: "API Headless",
      category: "Développement",
      image: "/pillar-headless.jpg",
    },
    {
      id: 4,
      title: "Rapport CSRD Auto",
      category: "Conformité",
      image: "/problem-csrd.jpg",
    },
  ],
};

// ============================================================================
// Services Section Configuration
// ============================================================================

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
}

export interface ServicesConfig {
  title: string;
  subtitle: string;
  services: ServiceItem[];
}

export const servicesConfig: ServicesConfig = {
  title: "Notre Expertise",
  subtitle: "Une suite complète de solutions pour votre croissance durable.",
  services: [
    {
      id: "01",
      title: "Headless Commerce API",
      description: "Architecture découplée pour une flexibilité totale. Connectez tous vos canaux de vente sans contraintes.",
      image: "/pillar-headless.jpg",
    },
    {
      id: "02",
      title: "Logistique Verte",
      description: "Hubs urbains, vélos-cargos, véhicules électriques. Réduisez votre empreinte carbone de 60%.",
      image: "/pillar-logistics.jpg",
    },
    {
      id: "03",
      title: "IA Prédictive",
      description: "Anticipez la demande, optimisez vos stocks, automatisez vos décisions avec 87% de précision.",
      image: "/pillar-ai.jpg",
    },
    {
      id: "04",
      title: "Conformité CSRD",
      description: "Générez automatiquement vos rapports de durabilité. Conformité 2026 garantie.",
      image: "/problem-csrd.jpg",
    },
  ],
};

// ============================================================================
// Testimonials Section Configuration
// ============================================================================

export interface TestimonialItem {
  id: number;
  name: string;
  title: string;
  quote: string;
  image: string;
}

export interface TestimonialsConfig {
  title: string;
  testimonials: TestimonialItem[];
}

export const testimonialsConfig: TestimonialsConfig = {
  title: "Ils ont fait confiance à Eco-Sync B2B",
  testimonials: [
    {
      id: 1,
      name: "Sophie M.",
      title: "Directrice E-commerce, marque de cosmétiques naturels, Lyon — 18M€ CA",
      quote: "Nous avons réduit notre sur-stock de 28% dès le premier trimestre. Le tableau de bord IA est bluffant de précision.",
      image: "/testimonial-sophie.jpg",
    },
    {
      id: 2,
      name: "Karim B.",
      title: "CEO, e-commerçant mode masculine, Paris — 8M€ CA",
      quote: "La transition vers la livraison mutualisée a pris 3 semaines. Aujourd'hui on économise 67 000€/an sur la logistique.",
      image: "/testimonial-karim.jpg",
    },
    {
      id: 3,
      name: "Emma L.",
      title: "Directrice Générale, DNVB alimentation bio, Bordeaux — 5M€ CA",
      quote: "Notre rapport CSRD 2026 est prêt. On l'a généré en 2 clics. Nos partenaires investisseurs ont été bluffés.",
      image: "/testimonial-emma.jpg",
    },
  ],
};

// ============================================================================
// Metrics Configuration (New)
// ============================================================================

export interface Metric {
  value: number;
  suffix: string;
  label: string;
}

export interface MetricsConfig {
  metrics: Metric[];
}

export const metricsConfig: MetricsConfig = {
  metrics: [
    { value: 127, suffix: "", label: "PME clientes" },
    { value: 2.3, suffix: "M€", label: "d'économies logistiques" },
    { value: 4100, suffix: "", label: "tonnes de CO2 évitées" },
    { value: 98, suffix: "%", label: "de satisfaction client" },
  ],
};

// ============================================================================
// Pricing Section Configuration
// ============================================================================

export interface PricingPlan {
  id: number;
  name: string;
  price: string;
  unit: string;
  featured: boolean;
  features: string[];
  notIncluded?: string[];
}

export interface PricingConfig {
  title: string;
  subtitle: string;
  ctaButtonText: string;
  plans: PricingPlan[];
}

export const pricingConfig: PricingConfig = {
  title: "Des offres pensées pour votre stade de croissance",
  subtitle: "Choisissez le plan qui correspond à vos besoins. Évoluez à votre rythme.",
  ctaButtonText: "Commencer",
  plans: [
    {
      id: 1,
      name: "Starter",
      price: "299",
      unit: "€/mois",
      featured: false,
      features: [
        "Tableau de bord IA (stocks + prédiction)",
        "1 canal de vente (web)",
        "Rapport carbone mensuel",
        "Support email 5j/7",
      ],
      notIncluded: [
        "Logistique mutualisée",
        "API partenaires",
      ],
    },
    {
      id: 2,
      name: "Growth",
      price: "799",
      unit: "€/mois",
      featured: true,
      features: [
        "Tout le plan Starter",
        "Logistique mutualisée (hub urbain)",
        "3 canaux de vente (web, mobile, marketplace)",
        "Rapport CSRD exportable PDF",
        "Support téléphone 6j/7",
        "Intégrations ERP / CRM",
      ],
    },
    {
      id: 3,
      name: "Enterprise",
      price: "Sur devis",
      unit: "",
      featured: false,
      features: [
        "Tout le plan Growth",
        "API complète et documentation dédiée",
        "Manager de compte dédié",
        "SLA garanti 99,9%",
        "Audit logistique offert",
        "Onboarding personnalisé",
      ],
    },
  ],
};

// ============================================================================
// FAQ Section Configuration
// ============================================================================

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQConfig {
  title: string;
  faqs: FAQItem[];
}

export const faqConfig: FAQConfig = {
  title: "Vos questions, nos réponses",
  faqs: [
    {
      question: "Combien de temps faut-il pour être opérationnel ?",
      answer: "En moyenne 3 semaines. Semaine 1 : connexion à vos outils existants (ERP, Shopify, etc.). Semaine 2 : import de vos données historiques. Semaine 3 : go live avec support dédié.",
    },
    {
      question: "Mes données clients restent-elles vraiment miennes ?",
      answer: "Oui, contractuellement et techniquement. Vos données sont hébergées dans un environnement isolé sur des serveurs européens (conformité RGPD). Eco-Sync n'y accède jamais à des fins commerciales.",
    },
    {
      question: "Comment fonctionne la logistique mutualisée concrètement ?",
      answer: "Vos colis partent de votre entrepôt vers notre hub urbain le plus proche (partenariat avec 12 hubs en France). De là, des coursiers à vélo-cargo ou en véhicule électrique assurent le dernier kilomètre. Vous n'avez rien à changer dans votre processus de préparation de commande.",
    },
    {
      question: "L'IA de prédiction de stock est-elle vraiment fiable ?",
      answer: "Nos algorithmes sont entraînés sur des données sectorielles e-commerce européennes. Sur nos clients actuels, la précision de prédiction atteint 87% à 30 jours. Plus vous utilisez la plateforme, plus le modèle s'affine à votre contexte.",
    },
    {
      question: "Que se passe-t-il si je veux quitter la plateforme ?",
      answer: "Vos données vous appartiennent. Un export complet est disponible à tout moment en un clic (CSV, JSON). Aucune période d'engagement minimum au-delà de 3 mois.",
    },
    {
      question: "La conformité CSRD est-elle vraiment automatique ?",
      answer: "Pour l'empreinte carbone liée à votre logistique : oui, c'est 100% automatique. Pour les autres dimensions de la CSRD (gouvernance, social), nous vous fournissons les modèles et les données pré-remplies à valider.",
    },
    {
      question: "Proposez-vous une période d'essai ?",
      answer: "Oui. 30 jours d'essai gratuit sur le plan Growth, sans carte bancaire. Accès à toutes les fonctionnalités, données réelles.",
    },
  ],
};

// ============================================================================
// Blog Section Configuration
// ============================================================================

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  image: string;
  category: string;
}

export interface BlogConfig {
  title: string;
  subtitle: string;
  allPostsLabel: string;
  readMoreLabel: string;
  readTimePrefix: string;
  posts: BlogPost[];
}

export const blogConfig: BlogConfig = {
  title: "Ressources",
  subtitle: "Insights et guides pour votre transformation durable.",
  allPostsLabel: "Voir tout",
  readMoreLabel: "Lire la suite",
  readTimePrefix: "Lecture ",
  posts: [
    {
      id: 1,
      title: "Guide CSRD 2026 : Ce que les PME doivent savoir",
      excerpt: "Tout ce que vous devez comprendre sur la nouvelle directive européenne et comment vous préparer.",
      readTime: "8 min",
      date: "Jan 15, 2026",
      image: "/problem-csrd.jpg",
      category: "Conformité",
    },
    {
      id: 2,
      title: "L'IA dans l'e-commerce : Mythes et Réalités",
      excerpt: "Découvrez comment l'intelligence artificielle transforme réellement la gestion des stocks.",
      readTime: "6 min",
      date: "Jan 10, 2026",
      image: "/pillar-ai.jpg",
      category: "Technologie",
    },
  ],
};

// ============================================================================
// Contact Section Configuration
// ============================================================================

export interface ContactFormOption {
  value: string;
  label: string;
}

export interface ContactConfig {
  title: string;
  subtitle: string;
  nameLabel: string;
  emailLabel: string;
  projectTypeLabel: string;
  projectTypePlaceholder: string;
  projectTypeOptions: ContactFormOption[];
  messageLabel: string;
  submitButtonText: string;
  image: string;
}

export const contactConfig: ContactConfig = {
  title: "Prêt à reprendre le contrôle ?",
  subtitle: "Discutons de votre situation en 20 minutes. Réservez votre démo personnalisée.",
  nameLabel: "Prénom / Nom *",
  emailLabel: "Email professionnel *",
  projectTypeLabel: "Volume de commandes quotidien",
  projectTypePlaceholder: "Sélectionnez...",
  projectTypeOptions: [
    { value: "<20", label: "Moins de 20" },
    { value: "20-50", label: "20 à 50" },
    { value: "50-200", label: "50 à 200" },
    { value: "200-500", label: "200 à 500" },
    { value: "500+", label: "Plus de 500" },
  ],
  messageLabel: "Message (optionnel)",
  submitButtonText: "Réserver ma démo gratuite",
  image: "/hero-dashboard.jpg",
};

// ============================================================================
// Footer Configuration
// ============================================================================

export interface FooterLink {
  label: string;
  href: string;
  icon?: string;
}

export interface FooterConfig {
  marqueeText: string;
  marqueeHighlightChars: string[];
  navLinks1: FooterLink[];
  navLinks2: FooterLink[];
  ctaText: string;
  ctaHref: string;
  copyright: string;
  tagline: string;
}

export const footerConfig: FooterConfig = {
  marqueeText: "Vendez plus. Livrez mieux. Prouvez-le.",
  marqueeHighlightChars: ["V", "L", "P"],
  navLinks1: [
    { label: "Fonctionnalités", href: "#features" },
    { label: "Tarifs", href: "#pricing" },
    { label: "À propos", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
  navLinks2: [
    { label: "LinkedIn", href: "#", icon: "Linkedin" },
    { label: "Twitter", href: "#", icon: "Twitter" },
  ],
  ctaText: "Demander une démo",
  ctaHref: "#contact",
  copyright: "© 2026 Eco-Sync B2B. Tous droits réservés.",
  tagline: "Sustainable Headless Commerce pour les PME européennes.",
};
