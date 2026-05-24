// ============================================================
// BUSINESS CONFIG — WARM AIR MECHANICAL LLC
// ============================================================

const CONFIG = {
  // ----------------------------------------------------------
  // THEME
  // ----------------------------------------------------------
  theme: "home_services",

  // ----------------------------------------------------------
  // BUSINESS BASICS
  // ----------------------------------------------------------
  business: {
    name: "Warm Air Mechanical LLC",
    shortName: "Warm Air",
    tagline: "Your Trusted HVAC Partner",
    description:
      "Warm Air Mechanical LLC provides professional heating, ventilation, and air conditioning (HVAC) services for residential and commercial customers in Troy, Michigan. Our expertise includes installation, maintenance, and repair of furnaces, AC units, ductwork, and more.",
    type: "service",
    founded: "",
  },

  // ----------------------------------------------------------
  // COLORS & FONTS
  // ----------------------------------------------------------
  branding: {
    primaryColor: "#0066cc", // deep blue
    secondaryColor: "#33aaff", // bright blue
    accentColor: "#ffcc00", // warm amber
    textDark: "#1f2937",
    textLight: "#f9fafb",
    bgLight: "#e0f7ff",
    fontHeading: "Montserrat",
    fontBody: "Open Sans",
  },

  // ----------------------------------------------------------
  // CONTACT INFO
  // ----------------------------------------------------------
  contact: {
    phone: "(248) 224-1513",
    phoneRaw: "2482241513",
    email: "info@warmairmechanical.com",
    address: {
      street: "5933 Diamond Dr",
      city: "Troy",
      state: "MI",
      zip: "48085",
    },
    website: "www.warmairmechanical.com",
    mapsEmbed: "",
  },

  // ----------------------------------------------------------
  // HOURS
  // ----------------------------------------------------------
  hours: [
    { days: "Monday – Friday", time: "8:00 AM – 5:00 PM" },
    { days: "Saturday", time: "9:00 AM – 2:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],

  // ----------------------------------------------------------
  // ASSETS
  // ----------------------------------------------------------
  assets: { heroVideo: "" },

  // ----------------------------------------------------------
  // PRELOADER
  // ----------------------------------------------------------
  preloader: {
    text: "Preparing your climate comfort...",
    logoText: "Warm Air",
  },

  // ----------------------------------------------------------
  // NAVIGATION
  // ----------------------------------------------------------
  navigation: [
    { label: "Home", href: "#home", isAnchor: true },
    { label: "Services", href: "#services", isAnchor: true },
    { label: "About", href: "#story", isAnchor: true },
    { label: "Contact", href: "#contact", isAnchor: true },
  ],

  // ----------------------------------------------------------
  // HERO SECTION
  // ----------------------------------------------------------
  hero: {
    taglineWords: ["Comfort", "Efficiency", "Reliability", "Service"],
    title: "Warm Air Mechanical LLC",
    titleEmoji: "❄️",
    description:
      "Expert HVAC installation, maintenance, and repair services to keep your home or business comfortable year‑round.",
    stats: [
      { number: 0, label: "Projects Completed" },
      { number: 0, label: "Happy Clients" },
    ],
    primaryBtn: { label: "Request Service", href: "#contact" },
    secondaryBtn: { label: "Our Services", href: "#services" },
    scrollText: "Scroll to learn more",
  },

  // ----------------------------------------------------------
  // FEATURED SERVICES
  // ----------------------------------------------------------
  featured: {
    enabled: true,
    subtitle: "Our Services",
    heading: "Comprehensive HVAC Solutions",
    description:
      "From new furnace installations to emergency AC repairs, we provide fast, reliable service for all your climate control needs.",
    ctaLabel: "Schedule Service →",
    ctaHref: "#contact",
    items: [
      {
        name: "Installation",
        description:
          "Professional installation of furnaces, AC units, and ductwork.",
        badge: "",
      },
      {
        name: "Maintenance",
        description: "Routine servicing to keep systems running efficiently.",
        badge: "",
      },
      {
        name: "Repair",
        description:
          "Rapid diagnosis and repair of heating and cooling issues.",
        badge: "",
      },
    ],
  },

  // ----------------------------------------------------------
  // EXPERIENCE / PROCESS SECTION
  // ----------------------------------------------------------
  experience: {
    enabled: true,
    subtitle: "Our Process",
    heading: "Inspect • Repair • Maintain",
    badgeNumber: "01",
    badgeText: "Our Promise",
    imageAlt: "Technician working on HVAC system",
    features: [
      {
        icon: "🔧",
        title: "Expert Technicians",
        description: "Certified professionals with years of experience.",
      },
      {
        icon: "⏱️",
        title: "Fast Response",
        description: "Prompt service appointments and emergency support.",
      },
      {
        icon: "💡",
        title: "Energy Efficiency",
        description: "Solutions that reduce energy costs and improve comfort.",
      },
      {
        icon: "📋",
        title: "Transparent Pricing",
        description: "Clear estimates with no hidden fees.",
      },
    ],
  },

  // ----------------------------------------------------------
  // STORY / ABOUT SECTION
  // ----------------------------------------------------------
  story: {
    enabled: true,
    subtitle: "Our Story",
    heading: "Keeping Troy Comfortable",
    paragraphs: [
      "Warm Air Mechanical LLC was founded to provide reliable, high‑quality HVAC services to the Troy community. Our team is dedicated to ensuring every home and business stays comfortable in every season.",
      "We combine industry expertise with a commitment to customer satisfaction, offering personalized solutions for each client.",
    ],
    quote: "'Your comfort is our priority.'",
    quoteTranslation:
      "We strive to deliver reliable climate control solutions.",
    pullQuote: "Experience comfort you can trust.",
    pullQuoteAuthor: "Warm Air Team",
    ctaLabel: "Contact Us",
    ctaHref: "#contact",
  },

  // ----------------------------------------------------------
  // OFFERINGS / CTA CARDS
  // ----------------------------------------------------------
  offerings: {
    enabled: true,
    subtitle: "What We Offer",
    heading: "Installation, Maintenance, Repair",
    cards: [
      {
        emoji: "🏠",
        title: "Residential HVAC",
        body: "Full service for homes, from new installs to repairs.",
        ctaLabel: "Learn More →",
        ctaHref: "#services",
      },
      {
        emoji: "🏢",
        title: "Commercial HVAC",
        body: "Reliable solutions for businesses and office spaces.",
        ctaLabel: "Learn More →",
        ctaHref: "#services",
      },
      {
        emoji: "⚙️",
        title: "Emergency Repair",
        body: "24/7 emergency service to restore comfort quickly.",
        ctaLabel: "Request ASAP →",
        ctaHref: "#contact",
      },
    ],
  },

  // ----------------------------------------------------------
  // REVIEW BANNER
  // ----------------------------------------------------------
  pressQuote: {
    enabled: true,
    quote:
      "Professional, responsive, and knowledgeable – Warm Air kept our office comfortable all summer.",
    source: "Satisfied Client",
    stars: 5,
  },

  // ----------------------------------------------------------
  // SPECIALS / PROMOS
  // ----------------------------------------------------------
  specials: {
    enabled: true,
    emoji: "💲",
    items: [
      {
        label: "Free System Check",
        detail: "Complimentary inspection for new customers",
      },
      {
        label: "Seasonal Tune‑Up Discount",
        detail: "15% off spring/fall maintenance",
      },
    ],
  },

  // ----------------------------------------------------------
  // FOOTER
  // ----------------------------------------------------------
  footer: {
    tagline: "Warm Air Mechanical LLC — Comfort You Can Trust",
    copyright: "All rights reserved.",
    links: [
      { label: "Home", href: "index.html" },
      { label: "Services", href: "#services" },
      { label: "About", href: "#story" },
      { label: "Contact", href: "#contact" },
    ],
  },
};

// ============================================================
// END OF CONFIG
// ============================================================
