export type AssistantOption = {
  id: string;
  title: string;
  description: string;
};

export type AssistantFlowId = "training" | "corporate" | "consulting";

export const assistantContent = {
  name: "KOMBI",
  statusLabel: "Your friendly AI companion",
  launcherLabel: "Open KOMBI assistant",
  closeLabel: "Close",
  backLabel: "Back",
  flowLabel: "Assistant flow",
  startBadge: "Start here",
  startHeadline:
    "Find the Right Training or Consulting Solution with KOMBAN",
  startDescription:
    "Answer a few quick questions to help us understand your goals. Our team will recommend the right certification, training programme, or consulting solution for you.",
  restartLabel: "Start over",
  submitLabel: "Submit details",
  submittingLabel: "Sending…",
  successTitle: "You are all set",
  successMessage:
    "Thank you. Our team will review your details and follow up with recommended programmes, dates, and next steps.",
  errorMessage: "Something went wrong. Please try again or use the contact form.",
  quickLinksLabel: "Quick links",
  quickLinks: [
    { label: "Explore trainings", href: "/#exam-training" },
    { label: "Training calendar", href: "/training-calendar" },
    { label: "Contact us", href: "/#contact" },
  ],
  flows: [
    {
      id: "training" as const,
      title: "Individual Training & Certifications",
      description:
        "For Students, Freshers, and Working Professionals looking to upskill, earn industry-recognised certifications, and advance their careers.",
    },
    {
      id: "corporate" as const,
      title: "Corporate & Team Training",
      description:
        "For organisations, L&D teams, and managers seeking customised training, corporate learning programmes, and team capability development.",
    },
    {
      id: "consulting" as const,
      title: "Consulting & Advisory Services",
      description:
        "For businesses seeking expert guidance in IT Service Management (ITSM), Project Management, Governance, Risk & Compliance (GRC), Cybersecurity, ISO standards, and Business Transformation.",
    },
  ] satisfies AssistantOption[],
  personas: [
    { id: "fresher", label: "Fresher / Early-Career Professional" },
    { id: "professional", label: "Working Professional" },
  ],
  teamSizes: [
    { id: "1-10", label: "1 – 10" },
    { id: "11-20", label: "11 – 20" },
    { id: "20-50", label: "20 – 50" },
    { id: "50+", label: "Above 50" },
  ],
  consultingFocus: [
    { id: "ai-cyber", label: "AI & Cybersecurity" },
    { id: "assurance", label: "Assurance & Compliance" },
    { id: "privacy", label: "Privacy & Data Protection" },
    { id: "health", label: "Health Information Security" },
    { id: "automotive", label: "Automotive Cybersecurity" },
    { id: "risk", label: "Risk & Governance" },
    { id: "itsm-bc", label: "IT Service & Business Continuity" },
    { id: "quality", label: "Quality & Environmental" },
  ],
  steps: {
    persona: {
      title: "Who is the training for?",
      description:
        "Tell us who the training is intended for so we can recommend the most suitable programmes and certifications.",
    },
    teamSize: {
      title: "How many people will be attending the training?",
      description: "Approximate headcount for the training cohort.",
    },
    program: {
      title: "Which area would you like to explore?",
      description:
        "Choose a training category to start — you can refine the exact programme later with our advisors.",
    },
    consulting: {
      title: "Which area do you need advisory support in?",
      description: "Select the focus closest to your enquiry.",
    },
    details: {
      title: "Your contact details",
      description: "We will use these to share schedules and next steps.",
    },
    detailsCorporate: {
      title: "Your contact details",
      description:
        "We’ll use this information to plan and discuss your training plans and next steps.",
    },
    detailsConsulting: {
      title: "Your contact details",
      description:
        "We’ll use these details to share next steps and arrange a consultation.",
    },
  },
  fields: {
    firstName: "First name",
    lastName: "Last name",
    email: "Email",
    phone: "Phone",
    countryCode: "Country code",
    notes: "Anything else we should know? (optional)",
    notesPlaceholder: "Preferred dates, exam goals, or team context…",
  },
  errors: {
    firstName: "Enter your first name.",
    lastName: "Enter your last name.",
    email: "Enter a valid email.",
    phone: "Enter a valid phone number.",
  },
  notSureCategory: "Not sure — need guidance",
};
