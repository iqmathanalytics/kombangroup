import { countryDialCodes } from "@/data/country-codes";

export type NavItem = {
  label: string;
  href: string;
};

export type Cta = {
  label: string;
  href: string;
};

export type ServiceItem = {
  label: string;
  slug: string;
};

export type ServiceGroup = {
  title: string;
  items: ServiceItem[];
};

export type TrainingProgram = {
  name: string;
  description: string;
  inDemand?: boolean;
  slug?: string;
};

export type TrainingCategory = {
  id: string;
  title: string;
  description: string;
  programs: TrainingProgram[];
};

export type ContactPersona = {
  value: string;
  label: string;
};

export type CountryCode = {
  value: string;
  label: string;
};

export type ContactLocation = {
  region?: string;
  address?: string;
  phones: string[];
};

export type FooterLink = {
  label: string;
  href: string;
};

export type FooterOverviewGroup = {
  title: string;
  items: ServiceItem[];
};

export type FooterBrand = {
  name: string;
  description: string;
  href: string;
  linkLabel: string;
};

export type SocialLink = {
  label: string;
  href: string;
  icon: "linkedin" | "x" | "youtube" | "instagram";
};

export type StatItem = {
  value: string;
  numericValue: number;
  suffix: string;
  label: string;
};

export type ClientLogo = {
  name: string;
  src: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  program: string;
};

export type SiteContent = {
  site: {
    name: string;
    brandName: string;
    brandDescriptor: string;
    footerBrandName: string;
    tagline: string;
  };
  nav: NavItem[];
  header: {
    cta: Cta;
  };
  hero: {
    eyebrow: string;
    headline: string;
    headlineAccent: string;
    subline: string;
    primaryCta: Cta;
    secondaryCta: Cta;
    trustIndicators: string[];
    image: { src: string; alt: string };
    floatingStat: { value: string; label: string };
    visualBadge: string;
    secondaryStat: { value: string; label: string };
  };
  about: {
    eyebrow: string;
    title: string;
    intro: string;
    consultingTitle: string;
    consultingBody: string;
    trainingTitle: string;
    trainingBody: string;
    closing: string;
    focusAreas: string[];
    images: { src: string; alt: string }[];
    imageCaption: string;
    storyCta: Cta;
  };
  statsSection: {
    eyebrow: string;
    title: string;
    description: string;
  };
  stats: StatItem[];
  clients: {
    eyebrow: string;
    title: string;
    description: string;
    /** Two exclusive rows — a logo must appear in only one row */
    logoRows: [ClientLogo[], ClientLogo[]];
  };
  testimonials: {
    eyebrow: string;
    title: string;
    description: string;
    items: Testimonial[];
  };
  services: {
    eyebrow: string;
    title: string;
    description: string;
    groups: ServiceGroup[];
  };
  examTraining: {
    eyebrow: string;
    title: string;
    description: string;
    allTabLabel: string;
    allPanelTitle: string;
    allPanelDescription: string;
    emptyProgramsMessage: string;
    enquireLabel: string;
    knowMoreLabel: string;
    inDemandLabel: string;
    categories: TrainingCategory[];
    featuredSlug: string;
    calendarCta: Cta;
    contactCta: Cta;
  };
  contact: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    description: string;
    locations: ContactLocation[];
    image: { src: string; alt: string };
    imageCaption: string;
    imageTag: string;
    personas: ContactPersona[];
    countryCodes: CountryCode[];
    officesLabel: string;
    programOptions: string[];
    form: {
      firstNameLabel: string;
      lastNameLabel: string;
      phoneLabel: string;
      emailLabel: string;
      personaLabel: string;
      programLabel: string;
      programPlaceholder: string;
      requirementsLabel: string;
      submitLabel: string;
      successTitle: string;
      successMessage: string;
      sendAnotherLabel: string;
      countryCode: {
        selectLabel: string;
        searchPlaceholder: string;
        searchHint: string;
        suggestedLabel: string;
        noResults: string;
      };
      errors: {
        firstName: string;
        lastName: string;
        phone: string;
        email: string;
        persona: string;
        submit: string;
      };
    };
  };
  footer: {
    tagline: string;
    blurb: string;
    getStarted: Cta;
    email: string;
    emailLabel: string;
    backToTopLabel: string;
    columnTitles: {
      quickLinks: string;
      corporate: string;
      legal: string;
    };
    corporate: {
      company: string;
      registeredOfficeLabel: string;
      registeredOffice: string;
      cinLabel: string;
      cin: string;
      emailLabel: string;
      phoneLabel: string;
      phones: string[];
    };
    brandsIntro: string;
    brands: FooterBrand[];
    social: SocialLink[];
    copyright: string;
    links: FooterLink[];
    thoughtLeadership: FooterLink;
    overviewTitle: string;
    overview: FooterOverviewGroup[];
    disclaimer: string;
  };
};

export const content: SiteContent = {
  site: {
    name: "KOMBAN Group",
    brandName: "KOMBAN",
    brandDescriptor: "Group",
    footerBrandName: "KOMBAN Group",
    tagline:
      "Professional training, consulting, and certification that help organisations perform, transform, and grow.",
  },

  nav: [
    { label: "Home", href: "/#home" },
    { label: "Who we are", href: "/about" },
    { label: "Consulting Services", href: "/#services" },
    { label: "Explore Trainings", href: "/#exam-training" },
    { label: "Global Training Calendar", href: "/training-calendar" },
    { label: "Contact Us", href: "/#contact" },
  ],

  header: {
    cta: { label: "Contact Sales", href: "/#contact" },
  },

  hero: {
    eyebrow: "Professional Training · Consulting · Certification",
    headline:
      "Empowering businesses and individuals to perform, transform and grow",
    headlineAccent: "perform, transform and grow",
    subline:
      "From boardroom advisory to exam-ready certification pathways, we help organisations and professionals strengthen governance, sharpen skills, and compete with confidence in a global marketplace.",
    primaryCta: { label: "Explore Trainings", href: "/#exam-training" },
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    trustIndicators: [
      "Industry-recognised certifications",
      "20+ specialist consultants",
      "Client-first approach",
    ],
    image: {
      src: "/images/hero-classroom.jpg",
      alt: "KOMBAN instructor leading an ITIL training session with professionals in a modern classroom",
    },
    floatingStat: {
      value: "5,000+",
      label: "professionals trained",
    },
    visualBadge: "India · UAE · Global programmes",
    secondaryStat: {
      value: "75+",
      label: "certification programmes",
    },
  },

  about: {
    eyebrow: "Discover KOMBAN Consulting",
    title: "Where Advisory Meets Capability",
    intro:
      "KOMBAN is built on two complementary strengths, so organisations get both the strategy and the skills to deliver it.",
    consultingTitle: "Consulting",
    consultingBody:
      "Our advisory practice helps leaders strengthen governance, manage risk, and stay compliant, with clear recommendations and audit-ready controls you can rely on.",
    trainingTitle: "Training and Certification",
    trainingBody:
      "Our learning arm prepares teams and individuals for globally recognised credentials through structured, exam-ready programmes designed for real results.",
    closing:
      "Together, they ensure your controls, culture, and competence advance as one, with outcomes you can measure.",
    focusAreas: [
      "AI & Cybersecurity",
      "Assurance & Compliance",
      "Privacy & Data Protection",
      "Health Information Security",
      "Automotive Cybersecurity",
      "Risk & Governance",
      "IT Service & Business Continuity",
      "Quality & Environmental",
    ],
    images: [
      {
        src: "/images/about-collage-call.jpg",
        alt: "KOMBAN Consulting team collaborating live on a professional video call",
      },
      {
        src: "/images/about-collage-session.jpg",
        alt: "Professionals gathered with the KOMBAN team after a training session",
      },
      {
        src: "/images/about-collage-call-team.jpg",
        alt: "KOMBAN Consulting team and participants together on a professional video call",
      },
    ],
    imageCaption: "Advisory and capability, delivered as one",
    storyCta: { label: "Read our story", href: "/about" },
  },

  statsSection: {
    eyebrow: "Impact",
    title: "Metrics that matter. Results that count.",
    description:
      "The people, learning experiences, and partnerships that shape KOMBAN Consulting’s impact.",
  },

  stats: [
    {
      value: "1,000+",
      numericValue: 1000,
      suffix: "+",
      label: "Trainings delivered",
    },
    {
      value: "5,000+",
      numericValue: 5000,
      suffix: "+",
      label: "Students trained",
    },
    {
      value: "20+",
      numericValue: 20,
      suffix: "+",
      label: "Specialist consultants",
    },
    {
      value: "75+",
      numericValue: 75,
      suffix: "+",
      label: "Certification programmes",
    },
    {
      value: "30+",
      numericValue: 30,
      suffix: "+",
      label: "Organisations served",
    },
  ],

  clients: {
    eyebrow: "Clients",
    title: "Trusted by teams across industries",
    description:
      "Global enterprises and growth-stage organisations partner with KOMBAN for consulting, capability building, and certification excellence.",
    logoRows: [
      [
        { name: "BNP Paribas", src: "/clients/bnp-paribas.png" },
        { name: "Saint-Gobain", src: "/clients/saint-gobain.png" },
        { name: "Endava", src: "/clients/endava.png" },
        { name: "Flex", src: "/clients/flex.png" },
        { name: "Firstock", src: "/clients/firstock.png" },
        { name: "Ducis Group", src: "/clients/ducis.png" },
        { name: "Crayon", src: "/clients/crayon.png" },
        { name: "Dubai KHDA", src: "/clients/dubai-khda.png" },
      ],
      [
        { name: "Comcast", src: "/clients/comcast.png" },
        { name: "SoftwareOne", src: "/clients/software-one.png" },
        { name: "RailTel", src: "/clients/railtel.png" },
        { name: "City Union Bank", src: "/clients/cub.png" },
        { name: "Navitas Life Sciences", src: "/clients/navitas.png" },
        { name: "Gynosis", src: "/clients/gynosis.png" },
        { name: "KRAMSKI", src: "/clients/kramski.png" },
        { name: "RapidData", src: "/clients/rapiddata.png" },
      ],
    ],
  },

  testimonials: {
    eyebrow: "Testimonials",
    title: "Voices from learners and leadership teams",
    description:
      "Feedback from professionals who certified with us and organisations that trusted our advisory practice.",
    items: [
      {
        quote:
          "Attending the ITIL® Foundation Version 5 training with Thomas was an excellent learning experience! The sessions were engaging, well-structured, and packed with valuable insights. Thomas explained complex ITIL concepts with great clarity, using practical examples that made the learning both interesting and easy to understand.",
        name: "Ramya",
        role: "Technical Support Engineer",
        company: "Salesforce",
        program: "ITIL® Foundation Version 5",
      },
      {
        quote:
          "The ITIL programme was precise, practical, and examination-focused. I passed Foundation on the first attempt and applied the framework language in my role immediately.",
        name: "Ananya R.",
        role: "Service Delivery Analyst",
        company: "Global IT Services",
        program: "ITIL 4 Foundation",
      },
      {
        quote:
          "KOMBAN brought structure and clarity to our DPDP readiness programme. Priorities were clear, communication was consistent, and delivery was thoroughly professional.",
        name: "James M.",
        role: "Head of Risk",
        company: "Financial Services Group",
        program: "Governance, Risk & Compliance Advisory",
      },
      {
        quote:
          "As an early-career professional, the mock examinations and instructor support made certification attainable. Scheduling worked around my job search without compromise.",
        name: "Priya S.",
        role: "Junior Project Coordinator",
        company: "Regional Banking",
        program: "PRINCE2 Foundation",
      },
      {
        quote:
          "Our ISO 27001 Lead Implementer cohort left with a clear implementation roadmap—not just exam theory. The trainers understood how frameworks land in real organisations.",
        name: "Daniel K.",
        role: "Information Security Manager",
        company: "Cloud Services Firm",
        program: "ISO 27001 Lead Implementer",
      },
      {
        quote:
          "The Scrum Master sessions were energetic and grounded. Our delivery leads now facilitate stand-ups and retrospectives with far more confidence and consistency.",
        name: "Meera T.",
        role: "Engineering Manager",
        company: "Product Engineering",
        program: "Scrum Master",
      },
      {
        quote:
          "TISAX advisory from KOMBAN helped us close critical gaps ahead of assessment. The team was responsive, precise, and easy for our automotive stakeholders to work with.",
        name: "Lars H.",
        role: "Compliance Director",
        company: "Industrial Manufacturing",
        program: "TISAX Consulting",
      },
    ],
  },

  services: {
    eyebrow: "Consulting Services",
    title: "Advisory built for governance, risk, and assurance",
    description:
      "Structured consulting across AI and cybersecurity, assurance, privacy, healthcare, automotive, risk, IT service management, and quality — helping organisations close gaps, implement controls, and prepare for independent assessment.",
    groups: [
      {
        title: "AI & Cybersecurity",
        items: [
          { label: "ISO/IEC 42001 (AIMS)", slug: "iso-42001-aims" },
          {
            label: "ISO/IEC 27001 / ISO/IEC 27002 (ISMS)",
            slug: "iso-27001-isms",
          },
          {
            label: "ISO/IEC 27017 (Cloud Security)",
            slug: "iso-27017-cloud-security",
          },
          { label: "NIST Cybersecurity Framework (CSF)", slug: "nist-csf" },
          { label: "CMMC", slug: "cmmc" },
        ],
      },
      {
        title: "Assurance & Compliance",
        items: [
          { label: "PCI DSS", slug: "pci-dss" },
          { label: "SOC 1 & SOC 2", slug: "soc-1-soc-2" },
        ],
      },
      {
        title: "Privacy & Data Protection",
        items: [
          { label: "GDPR", slug: "gdpr" },
          { label: "Digital Personal Data Protection (DPDP)", slug: "dpdp" },
          { label: "ISO/IEC 27701 (PIMS)", slug: "iso-27701-pims" },
        ],
      },
      {
        title: "Health Information Security",
        items: [
          { label: "HITRUST", slug: "hitrust" },
          { label: "HIPAA", slug: "hipaa" },
        ],
      },
      {
        title: "Automotive Cybersecurity",
        items: [{ label: "TISAX®", slug: "tisax" }],
      },
      {
        title: "Risk & Governance",
        items: [
          { label: "ISO 31000 (Risk Management)", slug: "iso-31000" },
          { label: "COBIT (IT Governance)", slug: "cobit" },
        ],
      },
      {
        title: "IT Service & Business Continuity",
        items: [
          { label: "ISO/IEC 20000 (ITSM)", slug: "iso-20000-itsm" },
          { label: "ISO 22301 (BCMS)", slug: "iso-22301-bcms" },
        ],
      },
      {
        title: "Quality & Environmental",
        items: [
          { label: "ISO 9001 (QMS)", slug: "iso-9001-qms" },
          { label: "ISO 14001 (EMS)", slug: "iso-14001-ems" },
        ],
      },
    ],
  },

  examTraining: {
    eyebrow: "Explore Trainings",
    title: "Training and Certifications",
    description:
      "Globally recognised certifications, taught for the exam and built for the workplace.",
    allTabLabel: "All",
    allPanelTitle: "All certification programmes",
    allPanelDescription:
      "Browse every training track, or select a category to focus on Project Management, IT Service Management, and more.",
    emptyProgramsMessage:
      "Programme details for this track are coming soon. Enquire and we will share the next available dates.",
    enquireLabel: "Enquire Now",
    knowMoreLabel: "Know More",
    inDemandLabel: "In Demand Course",
    categories: [
      {
        id: "project-management",
        title: "Project Management",
        description:
          "PRINCE2®, MoP®, MSP®, and P3O® pathways for project, programme, and portfolio delivery.",
        programs: [
          {
            name: "PRINCE2® Foundation",
            description:
              "PRINCE2® Foundation introduces the core principles of structured project management, focusing on business justification, defined roles and responsibilities, effective planning, risk management, quality, and controlled project delivery. It provides a common language and practical understanding of how projects are organised, managed, and delivered successfully across different industries.",
            slug: "prince2-foundation",
          },
          {
            name: "PRINCE2® Practitioner",
            description:
              "PRINCE2® Practitioner develops the skills needed to apply and tailor the PRINCE2® project management method to real-world project environments. It focuses on practical decision-making, project governance, risk and quality management, stakeholder engagement, and adapting project practices and processes to meet specific business needs.",
            slug: "prince2-practitioner",
          },
          {
            name: "MoP® Foundation",
            description:
              "MoP® Foundation introduces the core concepts of Management of Portfolios, focusing on strategic alignment, investment prioritisation, benefits realisation, risk management, governance, and effective resource allocation. It provides a common understanding of how organisations select, prioritise, and manage projects and programmes to maximise business value and achieve strategic objectives.",
            slug: "mop-foundation",
          },
          {
            name: "MoP® Practitioner",
            description:
              "MoP® Practitioner develops the skills required to apply and tailor Management of Portfolios guidance in real-world organisational environments. It focuses on strategic investment decisions, portfolio prioritisation, benefits realisation, governance, risk management, and optimising resources across projects and programmes to ensure business change delivers measurable value.",
            slug: "mop-practitioner",
          },
          {
            name: "MSP® Foundation",
            description:
              "MSP® Foundation introduces the core concepts of Managing Successful Programmes, focusing on strategic alignment, benefits realisation, governance, stakeholder engagement, risk management, and transformational change. It provides a common understanding of how organisations coordinate multiple related projects and activities to achieve strategic outcomes, deliver measurable benefits, and support successful business transformation.",
            slug: "msp-foundation",
          },
          {
            name: "MSP® Practitioner",
            description:
              "MSP® Practitioner develops the skills required to apply and tailor the Managing Successful Programmes framework to real-world business transformation environments. It focuses on strategic alignment, programme governance, stakeholder engagement, benefits realisation, resource optimisation, and risk management to help professionals lead complex programmes and deliver measurable organisational value.",
            slug: "msp-practitioner",
          },
          {
            name: "P3O® Foundation",
            description:
              "P3O® Foundation introduces the core concepts of Portfolio, Programme and Project Offices, focusing on strategic alignment, effective governance, decision support, resource management, reporting, and performance monitoring. It provides a common understanding of how offices support projects, programmes, and portfolios to improve decision-making, strengthen organisational control, and deliver business value.",
            slug: "p3o-foundation",
          },
          {
            name: "P3O® Practitioner",
            description:
              "P3O® Practitioner develops the skills required to design, implement, manage, or work effectively within a Portfolio, Programme and Project Office model. It focuses on strategic alignment, office design, business case development, governance, stakeholder engagement, and management tools and techniques to help organisations improve decision-making and maximise the value of their project, programme, and portfolio investments.",
            slug: "p3o-practitioner",
          },
        ],
      },
      {
        id: "it-service-management",
        title: "IT Service Management",
        description:
          "ITIL® Version 5 and specialist pathways for modern digital product and service management.",
        programs: [
          {
            name: "ITIL® Foundation (Version 5)",
            description:
              "ITIL® Foundation (Version 5) introduces the core concepts of modern IT service management, focusing on value creation through services, continual improvement, collaboration, governance, and digital product and service management. It provides a common vocabulary and practical guidance for professionals involved in delivering, supporting, or improving IT-enabled services.",
            inDemand: true,
            slug: "itil-foundation",
          },
          {
            name: "ITIL Foundation Bridge Course (Version 5)",
            description:
              "ITIL Foundation Bridge Course (Version 5) provides a focused upgrade path for ITIL® 4-certified professionals, covering the key updates in modern digital product and service management. It focuses on updated terminology, value creation, evolving product and service lifecycles, AI-enabled environments, and contemporary service management practices, helping professionals build on their existing ITIL® knowledge and transition to the latest version of the framework.",
            slug: "itil-foundation-2",
          },
          {
            name: "ITIL® Product",
            description:
              "ITIL® Product introduces the practices and principles required to manage digital products throughout their lifecycle, focusing on product strategy, customer needs, value creation, product design, development, delivery, and continual improvement. It provides practical guidance for aligning product capabilities with business objectives, coordinating cross-functional teams, and managing digital products in modern, AI-enabled environments.",
            slug: "itil-product-v5",
          },
          {
            name: "ITIL® Strategy",
            description:
              "ITIL® Strategy develops the knowledge and skills required to define, implement, and optimise strategies for digital products and services. It focuses on strategic alignment, business and operating models, leadership, governance, risk management, sustainability, and AI governance, helping professionals connect business objectives with technology investments and deliver lasting organisational value.",
            slug: "itil-strategy-v5",
          },
          {
            name: "ITIL® Transformation",
            description:
              "ITIL® Transformation develops the knowledge and skills required to lead, implement, and sustain organisational change across digital products and services. It focuses on transformation governance, execution, strategic alignment, performance measurement, continual learning, and AI-enabled change, helping professionals manage complex transformation initiatives and deliver measurable, sustainable business value.",
            slug: "itil-transformation-v5",
          },
          {
            name: "ITIL® AI Governance",
            description:
              "ITIL® AI Governance introduces the principles and practices required to govern artificial intelligence responsibly across digital products, services, operations, and organisational workflows. It focuses on AI risk management, accountability, transparency, ethical safeguards, regulatory compliance, and governance maturity, helping professionals balance innovation with trust, safety, and sustainable business value.",
            slug: "itil-ai-governance-v5",
          },
          {
            name: "ITIL® 4 Specialist: Collaborate, Assure and Improve",
            description:
              "ITIL® 4 Specialist: Collaborate, Assure and Improve develops the knowledge and skills required to strengthen collaboration, service quality, supplier relationships, information security, and continual improvement. It covers five essential ITIL® practices, helping professionals improve stakeholder engagement, manage service commitments, assess performance, and ensure that digital products and services deliver consistent business value.",
            slug: "itil-4-specialist-cai",
          },
          {
            name: "ITIL® 4 Specialist: Plan, Implement and Control",
            description:
              "ITIL® 4 Specialist: Plan, Implement and Control develops the knowledge and skills required to manage changes, deployments, releases, service configurations, and IT assets effectively. It focuses on controlled implementation, risk management, asset lifecycle management, configuration accuracy, and service stability, helping professionals coordinate IT changes while minimising disruption and maintaining reliable service delivery.",
            slug: "itil-4-specialist-pic",
          },
          {
            name: "ITIL® 4 Specialist: Monitor, Support and Fulfil",
            description:
              "The ITIL® 4 Specialist: Monitor, Support and Fulfil certification helps IT professionals strengthen service operations by developing practical knowledge of incident management, service desk operations, service request management, monitoring and event management, and problem management. Learn how to identify service issues, respond to incidents, fulfil user requests efficiently, and improve the reliability and quality of IT services.",
            slug: "itil-4-specialist-msf",
          },
        ],
      },
      {
        id: "scrum-and-agile",
        title: "Scrum and Agile",
        description:
          "Agile delivery certifications for teams building products with speed and discipline.",
        programs: [
          {
            name: "PROFESSIONAL SCRUM MASTER I (PSM I)",
            description:
              "Professional Scrum Master I (PSM I) introduces the core principles and practices of Scrum, focusing on Agile ways of working, Scrum accountabilities, events, artifacts, team collaboration, and continuous improvement. It provides a common understanding of the Scrum framework and practical guidance for professionals involved in supporting Agile teams and delivering value through iterative product development.",
            slug: "professional-scrum-master-i-psm-i",
          },
          {
            name: "PROFESSIONAL SCRUM MASTER – ADVANCED (PSM-A)",
            description:
              "Professional Scrum Master – Advanced (PSM-A) develops advanced Scrum Master capabilities, focusing on servant leadership, team coaching, conflict resolution, impediment removal, stakeholder collaboration, and organisational agility. It provides practical guidance for experienced Scrum practitioners seeking to improve team effectiveness, strengthen Agile leadership, and help organisations create an environment that supports continuous improvement and value delivery.",
            slug: "professional-scrum-master-advanced-psm-a",
          },
          {
            name: "CERTIFIED SCRUM MASTER (CSM®)",
            description:
              "Certified Scrum Master (CSM®) introduces the core principles and practices of Scrum, focusing on Agile methodologies, Scrum accountabilities, events, artifacts, servant leadership, and team collaboration. It provides a practical understanding of how Scrum Masters facilitate teamwork, remove obstacles, support self-managing teams, and promote continuous improvement to help organisations deliver valuable products and services.",
            slug: "certified-scrum-master-csm",
          },
          {
            name: "CERTIFIED SCRUM PRODUCT OWNER (CSPO)",
            description:
              "Certified Scrum Product Owner (CSPO®) introduces the core principles and practices of Agile product ownership, focusing on product vision, stakeholder collaboration, Product Backlog management, prioritisation, and value maximisation. It provides a practical understanding of how Product Owners connect business objectives with customer needs, guide product development, and help Scrum Teams deliver valuable products in changing business environments.",
            slug: "certified-scrum-product-owner-cspo",
          },
          {
            name: "Professional Scrum Product Owner I (PSPO I)",
            description:
              "Professional Scrum Product Owner I (PSPO I) introduces the fundamental principles and practices of Scrum product ownership, focusing on product value, Product Backlog management, stakeholder engagement, product goals, and evidence-based decision-making. It provides a common understanding of how Product Owners maximise product value, align customer needs with business objectives, and collaborate with Scrum Teams to deliver successful products through iterative development.",
            slug: "professional-scrum-product-owner-i-pspo-i",
          },
          {
            name: "Professional Scrum Product Owner – Advanced (PSPO-A)",
            description:
              "Professional Scrum Product Owner – Advanced (PSPO-A) develops advanced product ownership capabilities, focusing on product strategy, stakeholder alignment, value optimisation, product discovery, outcome-driven planning, and evidence-based decision-making. It provides practical guidance for experienced Product Owners and product professionals seeking to improve product performance, navigate complex business challenges, and align product development with customer needs and organisational goals.",
            slug: "professional-scrum-product-owner-advanced-pspo-a",
          },
          {
            name: "PRINCE2 Agile Foundation",
            description:
              "PRINCE2 Agile Foundation introduces the core principles of combining structured project management with Agile ways of working, focusing on Agile values, project governance, stakeholder engagement, iterative delivery, risk management, and continuous improvement. It provides a practical understanding of how organisations can balance project control with flexibility, respond to changing requirements, and deliver business value through Agile practices.",
            slug: "prince2-agile-foundation",
          },
          {
            name: "PRINCE2 Agile Practitioner",
            description:
              "PRINCE2 Agile Practitioner develops advanced skills in applying and tailoring Agile practices within a structured project management framework, focusing on Agile leadership, iterative delivery, project governance, stakeholder collaboration, risk management, and value-driven outcomes. It provides practical guidance for professionals seeking to adapt PRINCE2 Agile to different project environments, lead collaborative teams, manage changing requirements, and deliver successful project outcomes while maintaining effective control.",
            slug: "prince2-agile-practitioner",
          },
        ],
      },
      {
        id: "iso",
        title: "ISO",
        description:
          "ISO-aligned training supporting quality, security, and management system competence.",
        programs: [
          {
            name: "ISO 9001 Foundation",
            description:
              "ISO 9001 Foundation introduces the fundamental principles and requirements of the ISO 9001 Quality Management System (QMS) standard. Learn about quality management principles, process-based approaches, risk-based thinking, customer satisfaction, and continual improvement. This course helps professionals understand how organizations establish and maintain effective quality management systems to improve consistency, efficiency, and customer confidence.",
            slug: "iso-9001-foundation",
          },
          {
            name: "ISO 9001 Internal Auditor",
            description:
              "ISO 9001 Internal Auditor training develops the knowledge and skills required to conduct internal audits of a Quality Management System. Learn how to plan audits, review documented information, gather objective evidence, identify nonconformities, and report audit findings against ISO 9001 requirements. This course helps professionals support compliance, process effectiveness, and continual improvement.",
            slug: "iso-9001-internal-auditor",
          },
          {
            name: "ISO 9001 Lead Auditor",
            description:
              "ISO 9001 Lead Auditor training develops the advanced knowledge and auditing skills required to lead Quality Management System audits against ISO 9001 requirements. Learn how to manage audit programmes, lead audit teams, evaluate objective evidence, report nonconformities, and assess QMS effectiveness. This course supports professionals seeking to lead audits and contribute to organizational quality assurance and compliance.",
            slug: "iso-9001-lead-auditor",
          },
          {
            name: "ISO 9001 Lead Implementer",
            description:
              "ISO 9001 Lead Implementer training equips professionals with the knowledge and skills needed to establish, implement, manage, and continually improve a Quality Management System. Learn how to assess organizational needs, plan QMS implementation, define processes, manage documented information, address risks, and prepare for certification audits. This course supports professionals responsible for leading ISO 9001 implementation initiatives.",
            slug: "iso-9001-lead-implementer",
          },
          {
            name: "ISO/IEC 20000 Foundation",
            description:
              "ISO/IEC 20000 Foundation introduces the fundamental principles and requirements of an IT Service Management System (SMS). Learn how organizations establish, deliver, manage, and improve IT services through structured processes, service management practices, risk management, and continual improvement. This course helps professionals understand how ISO/IEC 20000 supports reliable service delivery, customer satisfaction, and effective IT service management.",
            slug: "iso-iec-20000-foundation",
          },
          {
            name: "ISO/IEC 20000 Internal Auditor",
            description:
              "ISO/IEC 20000 Internal Auditor training develops the knowledge and skills required to conduct internal audits of an IT Service Management System. Learn how to plan audits, evaluate service management processes, collect objective evidence, identify nonconformities, and report findings against applicable requirements. This course helps professionals assess SMS conformity and contribute to improved IT service quality and continual improvement.",
            slug: "iso-iec-20000-internal-auditor",
          },
          {
            name: "ISO/IEC 20000 Lead Auditor",
            description:
              "ISO/IEC 20000 Lead Auditor training develops the advanced knowledge and skills required to lead audits of IT Service Management Systems. Learn how to manage audit programmes, lead audit teams, evaluate objective evidence, assess service management processes, and report audit findings. This course helps professionals strengthen their auditing capabilities and contribute to effective IT service management and compliance.",
            slug: "iso-iec-20000-lead-auditor",
          },
          {
            name: "ISO/IEC 20000 Lead Implementer",
            description:
              "ISO/IEC 20000 Lead Implementer training equips professionals with the knowledge and skills needed to establish, implement, manage, and continually improve an IT Service Management System. Learn how to assess organizational needs, plan implementation activities, define service management processes, manage risks, monitor performance, and prepare for certification audits. This course supports professionals responsible for leading ISO/IEC 20000 implementation initiatives.",
            slug: "iso-iec-20000-lead-implementer",
          },
          {
            name: "ISO 22301 Business Continuity Management System (BCMS) Foundation",
            description:
              "ISO 22301 Business Continuity Management System (BCMS) Foundation introduces the fundamental principles and requirements for establishing and maintaining business continuity. Learn how organizations identify potential disruptions, assess business risks, develop continuity strategies, and prepare for unexpected incidents. This course provides foundational knowledge to help professionals support organizational resilience, protect critical operations, and maintain essential services during disruptions.",
            slug: "iso-22301-business-continuity-management-system-bcms-foundation",
          },
          {
            name: "ISO 22301 BCMS Internal Auditor",
            description:
              "ISO 22301 BCMS Internal Auditor training develops the knowledge and skills required to audit a Business Continuity Management System against applicable ISO 22301 requirements. Learn how to plan audits, review continuity plans, evaluate documented information, collect objective evidence, identify nonconformities, and report findings. This course helps professionals assess BCMS conformity and contribute to improved organizational resilience and business continuity preparedness.",
            slug: "iso-22301-bcms-internal-auditor",
          },
          {
            name: "ISO 22301 BCMS Lead Implementer",
            description:
              "ISO 22301 BCMS Lead Implementer training equips professionals with the knowledge and skills needed to establish, implement, manage, and continually improve a Business Continuity Management System. Learn how to assess business continuity risks, conduct business impact analysis, develop continuity strategies, establish recovery plans, and prepare for certification audits. This course supports professionals responsible for leading business continuity implementation initiatives and strengthening organizational resilience.",
            slug: "iso-22301-bcms-lead-implementer",
          },
          {
            name: "ISO/IEC 27001 ISMS – Foundation",
            description:
              "Build a strong foundation in Information Security Management Systems (ISMS) with ISO/IEC 27001 Foundation training. Learn the essential concepts, principles, requirements, and benefits of implementing an effective information security management framework to protect organizational information and manage security risks.",
            slug: "iso-iec-27001-isms-foundation",
          },
          {
            name: "ISO/IEC 27001 ISMS – Internal Auditor",
            description:
              "Develop the skills to assess and evaluate an Information Security Management System with ISO/IEC 27001 Internal Auditor training. Learn how to plan internal audits, gather objective evidence, evaluate compliance with ISMS requirements, document findings, and support corrective actions and continual improvement.",
            slug: "iso-iec-27001-isms-internal-auditor",
          },
          {
            name: "ISO/IEC 27001 ISMS – Lead Auditor",
            description:
              "Develop advanced auditing skills with ISO/IEC 27001 ISMS Lead Auditor training. Learn to plan, lead, conduct, and report ISMS audits, evaluate conformity with ISO/IEC 27001 requirements, manage audit teams, and communicate findings that support effective information security management.",
            slug: "iso-iec-27001-isms-lead-auditor",
          },
          {
            name: "ISO/IEC 27001 ISMS – Lead Implementer",
            description:
              "Learn to establish, implement, maintain, and continually improve an Information Security Management System with ISO/IEC 27001 ISMS Lead Implementer training. Develop the skills to assess organizational risks, plan security controls, manage implementation activities, and align information security practices with ISO/IEC 27001 requirements.",
            slug: "iso-iec-27001-isms-lead-implementer",
          },
          {
            name: "ISO/IEC 42001 Foundation",
            description:
              "Build a strong foundation in Artificial Intelligence Management Systems with ISO/IEC 42001 Foundation training. Learn the core principles, requirements, and benefits of establishing a structured framework for managing AI responsibly, addressing AI-related risks, and supporting transparency, accountability, and continual improvement.",
            slug: "build-a-strong-foundation-in-artificial-intelligence-management-systems-with-iso",
          },
          {
            name: "ISO/IEC 42001 AIMS – Internal Auditor",
            description:
              "Develop the skills to evaluate an Artificial Intelligence Management System with ISO/IEC 42001 Internal Auditor training. Learn how to plan audits, gather objective evidence, assess conformity with AIMS requirements, document findings, and support responsible AI governance and continual improvement.",
            slug: "iso-iec-42001-aims-internal-auditor",
          },
          {
            name: "ISO/IEC 42001 AIMS – Lead Auditor",
            description:
              "Develop advanced auditing and leadership skills with ISO/IEC 42001 AIMS Lead Auditor training. Learn to plan, lead, conduct, and report Artificial Intelligence Management System audits, evaluate conformity with applicable requirements, coordinate audit teams, and assess AI governance and risk management practices.",
            slug: "iso-iec-42001-aims-lead-auditor",
          },
          {
            name: "ISO/IEC 42001 AIMS – Lead Implementer",
            description:
              "Learn to establish, implement, maintain, and continually improve an Artificial Intelligence Management System with ISO/IEC 42001 AIMS Lead Implementer training. Develop the skills to plan AI governance initiatives, assess AI-related risks and impacts, establish management controls, and align AI practices with organizational objectives and ISO/IEC 42001 requirements.",
            slug: "iso-iec-42001-aims-lead-implementer",
          },
        ],
      },
      {
        id: "grc",
        title: "Governance, Risk and Compliance",
        description:
          "Credentials and learning for risk, compliance, and governance professionals.",
        programs: [
          {
            name: "Certified Business Information Security Officer (CBISO)",
            description:
              "The Certified Business Information Security Officer (CBISO) certification helps professionals develop the knowledge and skills required to align information security with business objectives. Learn how to identify security risks, support governance and compliance, strengthen security controls, and coordinate information security initiatives across business functions. Build a practical understanding of how effective security management can protect business information, support informed decision-making, and improve organizational resilience.",
            slug: "certified-business-information-security-officer-cbiso",
          },
          {
            name: "Certified Information Security Officer (CISO)",
            description:
              "The Certified Information Security Officer (CISO) certification helps professionals develop the knowledge and leadership skills needed to manage and strengthen an organization's information security program. Learn how to establish security governance, manage cybersecurity risks, implement security controls, support regulatory compliance, and oversee security operations. Build an understanding of how to align information security strategies with business objectives, protect critical information assets, and support organizational resilience.",
            slug: "certified-information-security-officer-ciso",
          },
          {
            name: "Certified Chief Artificial Intelligence Officer (CCAIO)",
            description:
              "The Certified Chief Artificial Intelligence Officer (CCAIO) certification helps professionals develop the strategic knowledge and leadership skills required to drive AI adoption across organizations. Learn how to develop AI strategies, establish governance frameworks, manage AI risks, promote responsible AI practices, and align artificial intelligence initiatives with business objectives. Build an understanding of how to lead AI transformation, oversee AI projects, and support innovation through effective AI management.",
            slug: "certified-chief-artificial-intelligence-officer-ccaio",
          },
          {
            name: "Certified AI Security Officer (CAISO)",
            description:
              "The Certified AI Security Officer (CAISO) certification helps professionals develop the knowledge and skills required to protect AI systems, manage AI-specific cybersecurity threats, and strengthen security throughout the AI lifecycle. Learn how to identify vulnerabilities in AI models, secure data and AI infrastructure, assess emerging threats, support AI governance, and implement appropriate security controls. Build an understanding of how to improve the confidentiality, integrity, availability, and resilience of AI-enabled systems.",
            slug: "certified-ai-security-officer-caiso",
          },
          {
            name: "Certified AI Risk Officer (CAIRO)",
            description:
              "The Certified AI Risk Officer (CAIRO) certification helps professionals develop the knowledge and skills required to identify, assess, manage, and monitor risks associated with artificial intelligence systems. Learn how to evaluate AI-related business, operational, ethical, security, privacy, and compliance risks while supporting responsible AI adoption. Build an understanding of AI risk governance, assessment methodologies, mitigation strategies, and continual monitoring to help organizations make informed decisions and strengthen trust in AI technologies.",
            slug: "certified-ai-risk-officer-cairo",
          },
          {
            name: "Certified Blockchain Security Professional",
            description:
              "The Certified Blockchain Security Professional certification helps professionals develop the knowledge and skills required to identify security risks, protect blockchain infrastructure, and strengthen the security of decentralized applications. Learn how to assess smart contract vulnerabilities, understand blockchain attack vectors, secure digital assets, and implement effective security controls. Build an understanding of blockchain architecture, cryptographic principles, consensus mechanisms, and security assessment practices to support reliable and resilient blockchain solutions.",
            slug: "certified-blockchain-security-professional",
          },
          {
            name: "Certified Cybersecurity Framework Professional (CCFP)",
            description:
              "The Certified Cybersecurity Framework Professional (CCFP) certification helps professionals develop the knowledge and skills required to implement, assess, and improve organizational cybersecurity frameworks. Learn how to identify cybersecurity risks, establish security policies, implement appropriate controls, assess security maturity, and align cybersecurity practices with business objectives. Build an understanding of cybersecurity governance, risk management, compliance, and continual improvement to help organizations strengthen their security posture and resilience.",
            slug: "certified-cybersecurity-framework-professional-ccfp",
          },
          {
            name: "Certified AI Governance Officer (CAIGO)",
            description:
              "The Certified AI Governance Officer (CAIGO) certification helps professionals develop the knowledge and skills required to establish governance structures, oversee AI systems, and promote responsible artificial intelligence adoption. Learn how to develop AI policies, define accountability, manage ethical and regulatory considerations, assess AI-related risks, and support transparency throughout the AI lifecycle. Build an understanding of responsible AI principles, governance frameworks, compliance, and oversight practices to help organizations implement AI systems responsibly and maintain stakeholder trust.",
            slug: "certified-ai-governance-officer-caigo",
          },
          {
            name: "Certified Data Protection Engineer (CDPE)",
            description:
              "The Certified Data Protection Engineer (CDPE) certification helps professionals develop the technical knowledge and skills required to protect sensitive information, implement data security controls, and strengthen organizational data protection practices. Learn how to secure data throughout its lifecycle, manage encryption and access controls, support privacy requirements, and reduce risks associated with unauthorized access, data exposure, and loss. Build an understanding of data protection technologies, security architecture, and practical implementation approaches to help organizations maintain data confidentiality, integrity, and availability.",
            slug: "certified-data-protection-engineer-cdpe",
          },
          {
            name: "Certified Chief Risk Officer (CCRO)",
            description:
              "The Certified Chief Risk Officer (CCRO) certification helps professionals develop the strategic knowledge and leadership skills required to identify, assess, manage, and oversee organizational risks. Learn how to establish enterprise risk management frameworks, strengthen risk governance, evaluate emerging threats, support regulatory compliance, and align risk management with business objectives. Build an understanding of risk assessment, mitigation strategies, business continuity, and executive risk reporting to help organizations improve resilience and make informed strategic decisions.",
            slug: "certified-chief-risk-officer-ccro",
          },
          {
            name: "Certified Third Party Security Manager (CTPSM)",
            description:
              "The Certified Third Party Security Manager (CTPSM) certification helps professionals develop the knowledge and skills required to assess, manage, and monitor security risks associated with third-party vendors, suppliers, contractors, and service providers. Learn how to conduct vendor security assessments, establish security requirements, evaluate supplier controls, manage contractual obligations, and monitor third-party compliance. Build an understanding of third-party risk management, supply chain security, due diligence, and ongoing assurance to help organizations protect sensitive information and strengthen their security posture.",
            slug: "certified-third-party-security-manager-ctpsm",
          },
          {
            name: "Certified DevSecOps Professional",
            description:
              "The Certified DevSecOps Professional certification helps professionals develop the knowledge and skills required to integrate security into the software development and deployment lifecycle. Learn how to implement secure coding practices, automate security testing, identify vulnerabilities, protect CI/CD pipelines, and strengthen application security across development and operations. Build an understanding of DevSecOps principles, security automation, container security, infrastructure as code, and continuous monitoring to help organizations deliver secure and reliable software.",
            slug: "certified-devsecops-professional",
          },
          {
            name: "Certified Security Penetration Tester",
            description:
              "The Certified Security Penetration Tester certification helps professionals develop the knowledge and skills required to identify security vulnerabilities, assess attack surfaces, and evaluate the effectiveness of organizational security controls. Learn how to conduct authorized penetration tests, perform reconnaissance, assess applications and networks, validate security weaknesses, and document findings with practical remediation recommendations. Build an understanding of penetration testing methodologies, vulnerability assessment, exploitation techniques, and professional reporting to help organizations strengthen their cybersecurity defenses.",
            slug: "certified-security-penetration-tester",
          },
          {
            name: "COBIT 5 Foundation",
            description:
              "COBIT 5 Foundation introduces the fundamental principles and practices of IT governance and management, focusing on the COBIT 5 framework, governance principles, process models, enablers, risk management, and business-IT alignment. It provides a foundational understanding of how organizations can optimize IT resources, manage risks, improve performance, and ensure that technology investments support business objectives.",
            slug: "cobit-5-foundation",
          },
          {
            name: "COBIT 5 Assessor",
            description:
              "COBIT 5 Assessor focuses on evaluating IT process capability using the COBIT 5 Process Assessment Model (PAM). The course develops an understanding of assessment principles, process capability indicators, evidence collection, process evaluation, and the identification of improvement opportunities. It helps professionals understand how structured process assessments can support governance effectiveness, process improvement, and better IT performance.",
            slug: "cobit-5-assessor",
          },
          {
            name: "COBIT 5 Implementation",
            description:
              "COBIT 5 Implementation explores how organizations can apply the COBIT 5 framework to establish, improve, and sustain effective IT governance and management. The course covers implementation planning, stakeholder engagement, business drivers, current-state assessment, target-state definition, improvement initiatives, and performance monitoring. It provides practical guidance for professionals seeking to align IT governance improvements with organizational objectives and deliver measurable business value.",
            slug: "cobit-5-implementation",
          },
        ],
      },
      {
        id: "six-sigma-and-quality",
        title: "Six sigma and Quality",
        description:
          "Quality improvement and Six Sigma programmes for operational excellence.",
        programs: [
          {
            name: "Six Sigma Yellow Belt – IASSC",
            description:
              "Six Sigma Yellow Belt introduces the fundamental principles and tools of Six Sigma, focusing on process improvement, quality management, waste reduction, and problem-solving techniques. The course provides an understanding of the DMAIC methodology (Define, Measure, Analyze, Improve, and Control), basic statistical concepts, and the role of team members in supporting continuous improvement initiatives. It helps professionals develop foundational skills to contribute to quality improvement projects and enhance operational efficiency.",
            slug: "six-sigma-yellow-belt-iassc",
          },
          {
            name: "Six Sigma Green Belt – IASSC",
            description:
              "Six Sigma Green Belt develops practical knowledge of data-driven process improvement, focusing on the DMAIC methodology, statistical analysis, process capability, root cause identification, and quality management tools. The course prepares professionals to analyze process performance, identify improvement opportunities, support or lead improvement projects, and contribute to measurable business outcomes. It provides a structured understanding of Six Sigma techniques aligned with the IASSC Green Belt Body of Knowledge.",
            slug: "six-sigma-green-belt-iassc",
          },
          {
            name: "Six Sigma Black Belt – IASSC",
            description:
              "Six Sigma Black Belt develops advanced expertise in process improvement, statistical analysis, project leadership, and organizational performance management. The course covers advanced DMAIC applications, design of experiments, regression analysis, statistical process control, process optimization, and Lean Six Sigma principles. It equips professionals with the knowledge to lead complex improvement projects, reduce process variation, improve quality, and deliver sustainable business results.",
            slug: "six-sigma-black-belt-iassc",
          },
        ],
      },
      {
        id: "data-science-and-ai",
        title: "Data Science and AI",
        description:
          "Data and AI learning paths for teams building analytical and AI capability.",
        programs: [
          {
            name: "Nextgen AI Engineering Program",
            description:
              "Nextgen AI Engineering is a hands-on 32-hour, 4-day programme for designing, building, integrating and deploying intelligent AI agents. Weekend and weekday batches cover agent architecture, RAG, multi-agent systems, business automation, security and deployment, with a KOMBAN Group Certificate of Completion.",
            slug: "nextgen-ai-engineering",
          },
          {
            name: "Machine Learning",
            description:
              "Machine Learning\nMachine Learning introduces the fundamental concepts and techniques that enable computers to learn from data and make predictions or decisions. The course covers supervised and unsupervised learning, regression, classification, clustering, model evaluation, and data preprocessing. It provides a foundation for understanding how machine learning algorithms identify patterns, automate analytical tasks, and support data-driven decision-making across industries.",
            slug: "machine-learning",
          },
          {
            name: "Data Science",
            description:
              "Data Science\nData Science introduces the methods and techniques used to extract meaningful insights from structured and unstructured data. The course covers data collection, data cleaning, exploratory data analysis, statistical concepts, data visualization, predictive analytics, and interpretation of results. It provides a foundation for understanding how data science supports business decision-making, identifies trends, solves complex problems, and transforms raw data into actionable insights.",
            slug: "data-science",
          },
          {
            name: "Data Science with Python",
            description:
              "Data Science with Python\nData Science with Python introduces the practical application of Python programming for data analysis, visualization, statistical exploration, and predictive modeling. The course covers Python fundamentals, NumPy, Pandas, data cleaning, exploratory data analysis, data visualization, and introductory machine learning techniques. It provides hands-on knowledge to transform raw datasets into meaningful insights and develop data-driven solutions for real-world business problems.",
            slug: "data-science-with-python",
          },
          {
            name: "Deep Learning",
            description:
              "Deep Learning\nDeep Learning introduces advanced machine learning techniques that use artificial neural networks to learn complex patterns from large datasets. The course covers neural network fundamentals, deep learning architectures, backpropagation, convolutional neural networks (CNNs), recurrent neural networks (RNNs), and model training and evaluation. It provides a foundation for understanding how deep learning powers applications such as image recognition, speech processing, natural language processing, and intelligent automation.",
            slug: "deep-learning",
          },
          {
            name: "Generative AI",
            description:
              "Generative AI\nGenerative AI introduces the technologies and techniques used to generate new content, including text, images, code, audio, and other forms of media. The course covers generative AI fundamentals, large language models (LLMs), prompt engineering, transformer architectures, AI-powered applications, and responsible AI practices. It provides a foundation for understanding how generative AI can automate tasks, enhance creativity, improve productivity, and support intelligent business solutions.",
            slug: "generative-ai",
          },
        ],
      },
      {
        id: "devops",
        title: "DevOPS",
        description:
          "DevOps foundations and practices that connect development, operations, and delivery.",
        programs: [
          {
            name: "DevOps Foundation",
            description:
              "DevOps Foundation introduces the core principles, practices, and cultural values of DevOps, focusing on collaboration, automation, continuous integration, continuous delivery, and efficient software development and operations. The course provides an understanding of the DevOps lifecycle, key tools, Agile principles, and the importance of monitoring and feedback in delivering reliable software. It helps professionals build foundational skills to support DevOps initiatives, improve deployment efficiency, and enhance collaboration between development and operations teams.",
            slug: "devops-foundation",
          },
          {
            name: "DevOps Leader",
            description:
              "DevOps Leader focuses on the leadership, cultural, and organizational changes required to adopt and scale DevOps successfully. The course explores value stream management, team empowerment, collaboration, organizational transformation, continuous improvement, and leadership strategies for modern software delivery. It helps managers, team leaders, and transformation professionals develop the knowledge needed to foster a DevOps culture, align technology initiatives with business objectives, and improve organizational performance.",
            slug: "devops-leader",
          },
          {
            name: "DevSecOps Foundation",
            description:
              "DevSecOps Foundation introduces the principles and practices of integrating security into the DevOps lifecycle, focusing on security automation, risk management, compliance, secure software development, and collaboration between development, security, and operations teams. The course provides an understanding of security culture, application security, identity and access management, governance, risk and compliance, and continuous monitoring. It helps professionals build foundational skills to identify security risks early, support secure software delivery, and integrate security into everyday workflows.",
            slug: "devsecops-foundation",
          },
          {
            name: "DevSecOps Practitioner",
            description:
              "DevSecOps Practitioner builds on foundational DevSecOps knowledge and focuses on the practical implementation of security throughout the software delivery lifecycle. The course explores DevSecOps architecture, secure infrastructure, security integration in delivery pipelines, performance metrics, automation, and continuous monitoring. It helps professionals strengthen their technical understanding of DevSecOps, improve collaboration across people, processes, and technology, and contribute to more secure, efficient, and mature software delivery practices.",
            slug: "devsecops-practitioner",
          },
          {
            name: "SRE Foundation",
            description:
              "Site Reliability Engineering (SRE) Foundation introduces the fundamental principles and practices of SRE, focusing on service reliability, automation, monitoring, observability, and continuous improvement. The course provides an understanding of Service Level Indicators (SLIs), Service Level Objectives (SLOs), error budgets, toil reduction, and learning from failures. It helps professionals develop foundational skills to improve system reliability, support efficient IT operations, and deliver dependable digital services.",
            slug: "site-reliability-engineer",
          },
          {
            name: "SRE Practitioner",
            description:
              "SRE Practitioner builds on SRE Foundation and focuses on applying reliability engineering in real service environments. The course covers designing service level objectives, managing error budgets, reducing toil, strengthening observability, and learning from incidents. It helps professionals put SRE practices to work across development and operations so services stay reliable as they change.",
            slug: "sre-practitioner",
          },
        ],
      },
    ],
    featuredSlug: "itil-foundation",
    calendarCta: {
      label: "Global Training Calendar",
      href: "/training-calendar",
    },
    contactCta: { label: "Contact Us", href: "/#contact" },
  },

  contact: {
    eyebrow: "Contact Us",
    title: "Let's Talk.",
    titleAccent: "Let's Transform.",
    description:
      "Tell us about your goals—we'll help you find the right consulting engagement, professional certification, or learning pathway for your organisation or individual career.",
    locations: [
      {
        phones: [
          "+91 9342202291 (India)",
          "+91 9962006587 (India)",
          "+971 50 7104095 (UAE)",
        ],
      },
    ],
    image: {
      src: "/images/about-team.jpg",
      alt: "KOMBAN Consulting team and training participants together after a professional session",
    },
    imageCaption: "Ready when you are — India & UAE",
    imageTag: "Book a discovery call",
    personas: [
      { value: "individual", label: "Individual" },
      { value: "corporate", label: "Corporate" },
    ],
    countryCodes: countryDialCodes.map((code) => ({
      value: code.selectValue,
      label: code.label,
    })),
    officesLabel: "Contact us",
    programOptions: [
      "Training and certification",
      "Consulting services",
    ],
    form: {
      firstNameLabel: "First name",
      lastNameLabel: "Last name",
      phoneLabel: "Phone",
      emailLabel: "Email",
      personaLabel: "Enquiry type",
      programLabel: "Interested in",
      programPlaceholder: "Select an option",
      requirementsLabel: "Requirements",
      submitLabel: "Submit",
      successTitle: "Thank you",
      successMessage:
        "Your enquiry has been received. A member of our team will respond shortly.",
      sendAnotherLabel: "Send another enquiry",
      countryCode: {
        selectLabel: "Country code",
        searchPlaceholder: "Search country or code…",
        searchHint: "Showing matching countries",
        suggestedLabel: "Suggested — type to search all countries",
        noResults: "No countries match your search.",
      },
      errors: {
        firstName: "Please enter your first name.",
        lastName: "Please enter your last name.",
        phone: "Please enter a valid phone number.",
        email: "Please enter a valid email address.",
        persona: "Please select an enquiry type.",
        submit: "Something went wrong. Please try again.",
      },
    },
  },

  footer: {
    tagline: "Your strategic partner for your learning goals.",
    blurb:
      "KOMBAN GROUP is a diversified business brand bringing together specialised capabilities in consulting, professional training, education and eLearning through its portfolio of business brands.",
    getStarted: { label: "Contact Sales", href: "/#contact" },
    email: "support@kombangroup.com",
    emailLabel: "Email",
    backToTopLabel: "Back to top",
    columnTitles: {
      quickLinks: "Quick links",
      corporate: "Corporate Information",
      legal: "Legal",
    },
    corporate: {
      company: "Komban Consulting Private Limited",
      registeredOfficeLabel: "Registered Office",
      registeredOffice:
        "Office No 09, Third Floor, Akshaya HQ, OMR, Kazhipattur, Chennai 603103",
      cinLabel: "Company Identification Number",
      cin: "U85500TN2025PTC179092",
      emailLabel: "Email",
      phoneLabel: "Phone / WhatsApp",
      phones: [
        "+91 9342202291 (India)",
        "+91 9962006587 (India)",
        "+971 50 7104095 (UAE)",
      ],
    },
    brandsIntro:
      "KOMBAN GROUP is the corporate brand representing a portfolio of specialised business brands operated through its business structure.",
    brands: [
      {
        name: "KOMBAN Consulting",
        description:
          "Delivering business and technology consulting solutions that help organisations improve performance, strengthen governance and navigate transformation.",
        href: "https://www.kombangroup.com",
        linkLabel: "www.kombangroup.com",
      },
      {
        name: "Technopundits Knowledge Solutions",
        description:
          "Empowering professionals and organisations through industry-recognised certifications, corporate training and structured professional development.",
        href: "https://www.technopundits.in",
        linkLabel: "www.technopundits.in",
      },
      {
        name: "HeadSTART Education",
        description:
          "Supporting students and families through educational opportunities, academic development and guidance for international education pathways.",
        href: "https://www.headstart-education.in",
        linkLabel: "www.headstart-education.in",
      },
      {
        name: "Cloud ConneKt",
        description:
          "Making learning more accessible and engaging through digital learning experiences, eLearning solutions and technology-enabled education.",
        href: "https://www.cloudconnekt.com",
        linkLabel: "www.cloudconnekt.com",
      },
    ],
    social: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/",
        icon: "linkedin",
      },
      { label: "X", href: "https://x.com/", icon: "x" },
      {
        label: "YouTube",
        href: "https://www.youtube.com/",
        icon: "youtube",
      },
      {
        label: "Instagram",
        href: "https://www.instagram.com/",
        icon: "instagram",
      },
    ],
    copyright: "© 2026 Komban Consulting Private Limited. All rights reserved.",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms and Conditions", href: "/terms" },
    ],
    thoughtLeadership: {
      label: "Thought Leadership",
      href: "/blog",
    },
    overviewTitle: "Consulting and Services Overview",
    overview: [
      {
        title: "AI & Cybersecurity",
        items: [
          { label: "ISO/IEC 42001 (AIMS)", slug: "iso-42001-aims" },
          {
            label: "ISO/IEC 27001 / ISO/IEC 27002 (ISMS)",
            slug: "iso-27001-isms",
          },
          {
            label: "ISO/IEC 27017 (Cloud Security)",
            slug: "iso-27017-cloud-security",
          },
          { label: "NIST Cybersecurity Framework (CSF)", slug: "nist-csf" },
          { label: "CMMC", slug: "cmmc" },
        ],
      },
      {
        title: "Assurance & Compliance",
        items: [
          { label: "PCI DSS", slug: "pci-dss" },
          { label: "SOC 1 & SOC 2", slug: "soc-1-soc-2" },
        ],
      },
      {
        title: "Privacy & Data Protection",
        items: [
          { label: "GDPR", slug: "gdpr" },
          { label: "Digital Personal Data Protection (DPDP)", slug: "dpdp" },
          { label: "ISO/IEC 27701 (PIMS)", slug: "iso-27701-pims" },
        ],
      },
      {
        title: "Health Information Security",
        items: [
          { label: "HITRUST", slug: "hitrust" },
          { label: "HIPAA", slug: "hipaa" },
        ],
      },
      {
        title: "Automotive Cybersecurity",
        items: [{ label: "TISAX®", slug: "tisax" }],
      },
      {
        title: "Risk & Governance",
        items: [
          { label: "ISO 31000 (Risk Management)", slug: "iso-31000" },
          { label: "COBIT (IT Governance)", slug: "cobit" },
        ],
      },
      {
        title: "IT Service & Business Continuity",
        items: [
          { label: "ISO/IEC 20000 (ITSM)", slug: "iso-20000-itsm" },
          { label: "ISO 22301 (BCMS)", slug: "iso-22301-bcms" },
        ],
      },
      {
        title: "Quality & Environmental",
        items: [
          { label: "ISO 9001 (QMS)", slug: "iso-9001-qms" },
          { label: "ISO 14001 (EMS)", slug: "iso-14001-ems" },
        ],
      },
    ],
    disclaimer:
      "Accredited ITIL and PRINCE2 trainings are provided in partnership with Ducis Management Consulting Private Limited, accredited by PeopleCert. ITIL® is a registered trade mark of AXELOS Limited, used under permission of AXELOS Limited. The Swirl logo™ is a trade mark of AXELOS Limited, used under permission of AXELOS Limited. All rights reserved. All AXELOS®/PeopleCert trainings are accompanied with certifications. Purchase of examination vouchers are mandatory.",
  },
};
