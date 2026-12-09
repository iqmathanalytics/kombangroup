import type { CourseDetailContent } from "@/data/course-pages/types";

export const itilProductV5Page: CourseDetailContent = {
  slug: "itil-product-v5",
  registerTitle: "ITIL Product (Version 5)",
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Trainings", href: "/#exam-training" },
    { label: "IT Service Management", href: "/#exam-training" },
    { label: "ITIL Product (Version 5)" },
  ],
  navLabel: "Course sections",
  nav: [
    { id: "overview", label: "Overview" },
    { id: "what-is", label: "What is ITIL Product" },
    { id: "learn", label: "What you learn" },
    { id: "syllabus", label: "Syllabus" },
    { id: "audience", label: "Who should attend" },
    { id: "reviews", label: "Reviews" },
    { id: "eligibility", label: "Prerequisites" },
    { id: "delivery", label: "Delivery" },
    { id: "exam", label: "Exam" },
    { id: "fees", label: "Fees" },
    { id: "schedule", label: "Schedule" },
    { id: "faq", label: "FAQ" },
  ],
  hero: {
    eyebrow: "IT Service Management · Certification Training",
    title: "ITIL Product (Version 5) Certification Training",
    headline:
      "Prepare for the ITIL Product (Version 5) certification through KOMBAN's instructor-led training.",
    lead: "A specialist ITIL qualification that helps professionals manage digital products throughout their lifecycle — from discovery and design to development, transition, operation, delivery and support.",
    facts: [
      { icon: "clock", label: "2 days · 16 hours" },
      { icon: "monitor", label: "Classroom · Virtual · Hybrid" },
      { icon: "ticket", label: "PeopleCert exam support" },
      { icon: "badge-check", label: "ITIL Foundation prerequisite" },
    ],
    primaryCtaLabel: "Enquire now",
    secondaryCta: { label: "View syllabus", href: "#syllabus" },
  },
  overview: {
    eyebrow: "Overview",
    title: "ITIL Product (Version 5) Certification Training",
    highlight:
      "Prepare for the ITIL Product (Version 5) certification through KOMBAN's instructor-led training. This specialist ITIL qualification helps professionals manage digital products throughout their lifecycle, from discovery and design to development, transition, operation, delivery and support.",
    paragraphs: [
      "The ITIL Product (Version 5) course explores how organisations integrate digital products, services, technology, people and business capabilities to deliver measurable value. Learn how to align product decisions with customer expectations, improve product performance and apply modern practices such as automation, AI-enabled ways of working and continual improvement.",
      "KOMBAN offers structured, exam-focused training through classroom, virtual and hybrid delivery options.",
      "ITIL Product (Version 5) is a specialist certification within the ITIL (Version 5) qualification scheme. It focuses on managing digital products as integrated value streams, connecting product capabilities, services and business outcomes across the product lifecycle.",
    ],
  },
  whatIs: {
    eyebrow: "The certification",
    title: "What Is ITIL Product (Version 5)?",
    lead: "ITIL Product (Version 5) is a specialist certification within the ITIL (Version 5) qualification scheme. It focuses on managing digital products as integrated value streams, connecting product capabilities, services and business outcomes across the product lifecycle.",
    acronym: [
      { key: "I", rest: "nformation" },
      { key: "T", rest: "echnology" },
      { key: "I", rest: "nfrastructure" },
      { key: "L", rest: "ibrary" },
    ],
    acronymSuffix: "",
    acronymCaption: "ITIL stands for Information Technology Infrastructure Library.",
    cards: [
      {
        icon: "workflow",
        title: "Product lifecycle guidance",
        body: "The module provides guidance on how organisations discover customer needs, design product experiences, acquire resources, build and improve digital products, and manage their transition into operational environments.",
      },
      {
        icon: "badge-check",
        title: "Modern product practices",
        body: "It explores how product teams use data, feedback, automation, AI-enabled practices and continual improvement to ensure that digital products remain reliable, useful and aligned with business objectives.",
      },
      {
        icon: "compass",
        title: "Specialist vs transition route",
        body: "ITIL Product (Version 5) is an individual specialist module focused on digital product management. ITIL Managing Professional Transition (Version 5) is a structured transition route covering Product, Service, Experience and Transformation through two required examinations.",
      },
    ],
  },
  learn: {
    eyebrow: "Learning outcomes",
    title: "ITIL Product and Service Lifecycle: What Will You Learn?",
    lead: "The ITIL Product (Version 5) module covers the following lifecycle activities, and explores how the ITIL Product and Service Lifecycle works as an integrated approach to managing digital products and services.",
    items: [
      {
        tag: "Discover",
        body: "Understand customer needs, business requirements and opportunities. Learn how to identify product opportunities, evaluate priorities and define product direction.",
      },
      {
        tag: "Design",
        body: "Explore human-centred design principles, product specifications, user expectations and design decisions that support effective digital products.",
      },
      {
        tag: "Acquire",
        body: "Understand how to identify and obtain the resources, technology, suppliers and capabilities required to develop and manage digital products.",
      },
      {
        tag: "Build",
        body: "Learn how product components are developed, configured, integrated, tested and validated to meet business and customer requirements.",
      },
      {
        tag: "Transition",
        body: "Understand how to prepare products for live environments through operational readiness, change management, release planning and deployment.",
      },
      {
        tag: "Operate",
        body: "Explore how to manage digital products in live environments, including performance, reliability, availability, monitoring and operational continuity.",
      },
      {
        tag: "Deliver",
        body: "Understand how products and associated services are made available to customers and users in line with business requirements and expected outcomes.",
      },
      {
        tag: "Support",
        body: "Learn how to maintain product and service performance through support activities, feedback, issue resolution and continual improvement.",
      },
    ],
  },
  syllabus: {
    eyebrow: "Curriculum",
    title: "ITIL Product (Version 5) Course Syllabus",
    lead: "Lifecycle activities covered in the ITIL Product (Version 5) module.",
    moduleLabel: "Activity",
    topics: [
      "Discover — customer needs, business requirements and product opportunities",
      "Design — human-centred design, specifications and user expectations",
      "Acquire — resources, technology, suppliers and capabilities",
      "Build — development, configuration, integration, testing and validation",
      "Transition — operational readiness, change, release planning and deployment",
      "Operate — performance, reliability, availability, monitoring and continuity",
      "Deliver — making products and associated services available to customers and users",
      "Support — support activities, feedback, issue resolution and continual improvement",
    ],
  },
  audience: {
    eyebrow: "Audience",
    title: "Who Should Attend ITIL Product (Version 5) Training?",
    lead: "This certification is relevant to professionals involved in digital product development, management and delivery, and to those who want to understand how product capabilities, services, technology and customer outcomes can be managed together.",
    items: [
      { icon: "layers", label: "Digital product managers and product owners" },
      { icon: "workflow", label: "Product development and engineering professionals" },
      { icon: "users", label: "Business analysts and product business analysts" },
      { icon: "headset", label: "IT service management professionals" },
      { icon: "route", label: "DevOps practitioners and digital delivery teams" },
      { icon: "briefcase", label: "Service delivery and IT operations managers" },
      { icon: "building", label: "Enterprise and solutions architects" },
      { icon: "target", label: "Portfolio managers and professionals responsible for product strategy" },
    ],
  },
  eligibility: {
    eyebrow: "Prerequisites",
    title: "ITIL Product (Version 5) Certification Prerequisites",
    body: "Candidates must meet the applicable PeopleCert prerequisite requirements before taking the ITIL Product (Version 5) examination. You must hold any ITIL 4 certification, ITIL Foundation (Version 5), or ITIL Foundation Bridge (Version 5). Candidates must also complete the required training through an Accredited Training Organization or official ITIL eLearning. Proof of training completion is required for examination results to be released. Professionals who already hold an ITIL 4 certification can use their existing qualification as an accepted prerequisite for this higher-level ITIL (Version 5) module, and do not necessarily need to retake the new Foundation examination.",
    facts: [
      "Any ITIL 4 certification",
      "ITIL Foundation (Version 5)",
      "ITIL Foundation Bridge (Version 5)",
      "Accredited Training Organization or official ITIL eLearning required",
      "Proof of training completion required for results",
    ],
  },
  delivery: {
    eyebrow: "Duration & delivery",
    title: "ITIL Product (Version 5) Training Duration and Delivery Options",
    lead: "KOMBAN offers structured, exam-focused ITIL Product (Version 5) training through classroom, virtual and hybrid delivery options. Contact KOMBAN to enquire about upcoming training schedules, delivery options and certification preparation.",
    stats: [
      { value: 2, unit: "Days" },
      { value: 16, unit: "Hours" },
    ],
    options: [
      {
        icon: "map-pin",
        title: "Instructor-Led Classroom Training",
        body: "Participate in structured classroom sessions covering the digital product lifecycle, product and service integration, and examination preparation.",
      },
      {
        icon: "monitor",
        title: "Live Virtual Training",
        body: "Join scheduled instructor-led virtual sessions remotely. Suitable for professionals who prefer to attend training without travelling to a classroom.",
      },
      {
        icon: "shuffle",
        title: "Hybrid Training",
        body: "Explore a combination of classroom and virtual learning, subject to the available batch arrangements.",
        ctaLabel: "Enquire about hybrid training",
      },
    ],
    notes: [
      "Course duration: 2 days (16 hours)",
      "Confirm the training schedule, delivery mode and availability with KOMBAN before registration.",
    ],
  },
  exam: {
    eyebrow: "Examination",
    title: "ITIL Product (Version 5) Certification Exam Details",
    lead: "The ITIL Product (Version 5) certification includes an open-book examination designed to assess candidates' understanding and application of product management concepts. Candidates should understand the product and service lifecycle, the activities involved in each lifecycle stage, and how to apply ITIL guidance to practical product management scenarios.",
    stats: [
      { value: 40, label: "Multiple-choice questions" },
      { value: 90, suffix: " min", label: "Examination duration" },
      { value: 70, suffix: "%", label: "Passing score" },
    ],
    tableCaption: "ITIL Product (Version 5) examination information",
    columns: ["Exam detail", "Information"],
    rows: [
      { label: "Certification", value: "ITIL Product (Version 5)" },
      { label: "Exam format", value: "Multiple-choice questions" },
      { label: "Number of questions", value: "40" },
      { label: "Exam duration", value: "90 minutes" },
      { label: "Examination type", value: "Open-book" },
      { label: "Passing score", value: "70%" },
      { label: "Certification body", value: "PeopleCert" },
    ],
    notes: [
      {
        icon: "list-checks",
        title: "Exam preparation",
        body: "Focus on the product and service lifecycle, the activities in each lifecycle stage, and applying ITIL guidance to practical product management scenarios.",
      },
      {
        icon: "ticket",
        title: "PeopleCert examination",
        body: "KOMBAN provides structured training and examination preparation support, including guidance on prerequisites, voucher arrangements and exam booking.",
      },
    ],
  },
  fees: {
    eyebrow: "Investment",
    title: "ITIL Product (Version 5) Course Fees and Enrolment",
    priceLabel: "Course fee",
    taxNote: "+ taxes",
    priceFallback: "Contact us for the current course fee",
    includesLabel: "Confirm with KOMBAN before registering",
    includes: [
      "2-day (16-hour) instructor-led training",
      "Classroom, virtual or hybrid delivery",
      "Examination preparation support",
      "PeopleCert examination voucher inclusion",
      "Training completion evidence for PeopleCert",
      "Upcoming training schedule and availability",
    ],
    ctaLabel: "Enquire now",
  },
  why: {
    eyebrow: "Why this certification",
    title: "Why Choose ITIL Product (Version 5) Certification?",
    items: [
      {
        icon: "route",
        title: "Manage digital products throughout their lifecycle",
        body: "Understand how to manage digital products from discovery and design through acquisition, development, transition, operation, delivery and support.",
      },
      {
        icon: "workflow",
        title: "Connect products, services and business outcomes",
        body: "Learn how product capabilities and digital services work together to create value for customers and organisations.",
      },
      {
        icon: "gauge",
        title: "Improve product decisions using data",
        body: "Understand how to use feedback, performance metrics and evidence-based decisions to evaluate product outcomes and identify improvement opportunities.",
      },
      {
        icon: "layers",
        title: "Build modern product management capabilities",
        body: "Explore human-centred design, value stream optimisation, automation, quality engineering and AI-enabled ways of working.",
      },
      {
        icon: "briefcase",
        title: "Develop your professional capabilities",
        body: "Build knowledge relevant to digital product management, product ownership, IT delivery, service management and technology operations.",
      },
      {
        icon: "badge-check",
        title: "PeopleCert specialist pathway",
        body: "Prepare for the official PeopleCert ITIL Product (Version 5) examination through structured, exam-focused training.",
      },
    ],
  },
  schedule: {
    eyebrow: "Batches",
    title: "Upcoming ITIL Product (Version 5) Training Schedule",
    lead: "View upcoming batches and reserve your place. Contact KOMBAN to confirm schedule and delivery mode.",
    columns: {
      batch: "Batch",
      start: "Start date",
      end: "End date",
      time: "Time",
      status: "Status",
      action: "",
    },
    statusLabels: { open: "Open", ongoing: "In progress", closed: "Full" },
    registerLabel: "Reserve",
    closedLabel: "Closed",
    loadingLabel: "Loading upcoming batches…",
    emptyMessage:
      "New batches are being scheduled. Register your interest and we will share the next available dates.",
    calendarLink: { label: "View full training calendar", href: "/training-calendar" },
    timezoneNote: "Times shown in IST (Asia/Kolkata).",
  },
  features: {
    eyebrow: "At a glance",
    title: "ITIL Product (Version 5) Course Highlights",
    items: [
      {
        icon: "badge-check",
        title: "Specialist certification",
        body: "ITIL Product (Version 5) within the ITIL (Version 5) qualification scheme",
      },
      { icon: "clock", title: "Course duration", body: "2 days (16 hours)" },
      {
        icon: "monitor",
        title: "Flexible delivery",
        body: "Classroom, virtual and hybrid instructor-led training",
      },
      {
        icon: "list-checks",
        title: "Exam format",
        body: "40 multiple-choice questions, 90 minutes, open-book, 70% pass mark",
      },
      {
        icon: "workflow",
        title: "Lifecycle coverage",
        body: "Discover, design, acquire, build, transition, operate, deliver and support",
      },
      {
        icon: "users",
        title: "Enquiry support",
        body: "Contact KOMBAN for schedules, delivery options and certification preparation",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Frequently Asked Questions About ITIL Product (Version 5)",
    items: [
      {
        question: "What is the latest ITIL version?",
        answer:
          "ITIL (Version 5) is the current version of the ITIL qualification scheme as of December 2026. It builds on earlier ITIL guidance and places greater emphasis on integrated product and service management, value delivery, modern digital practices and AI-enabled ways of working.",
      },
      {
        question: "What is ITIL Version 5?",
        answer:
          "ITIL (Version 5) is the updated ITIL qualification scheme for managing digital products, services and technology-enabled value delivery. It includes Foundation, specialist modules and professional progression routes.",
      },
      {
        question: "When was ITIL Version 5 released?",
        answer:
          "PeopleCert introduced ITIL (Version 5) through a phased rollout during 2026. The ITIL Product (Version 5) module was featured in PeopleCert's announcements on 12 March 2026. Candidates should refer to the official PeopleCert product page for current examination and availability details.",
      },
      {
        question: "Does ITIL Version 5 replace ITIL 4?",
        answer:
          "ITIL (Version 5) is the newer qualification scheme, but PeopleCert has allowed ITIL 4 and ITIL (Version 5) to run alongside each other during the transition period. PeopleCert's current plan is to sunset all ITIL 4 modules on 31 December 2027.",
      },
      {
        question: "Does ITIL 4 certification expire?",
        answer:
          "PeopleCert's planned sunset date for ITIL 4 modules is 31 December 2027. This should be distinguished from certification renewal: ITIL certificates have a three-year renewal date, and holders should check their PeopleCert account for their individual renewal requirements and available options.",
      },
      {
        question: "Is ITIL Product (Version 5) suitable for ITIL 4 certified professionals?",
        answer:
          "Yes. An ITIL 4 certification is an accepted prerequisite for ITIL Product (Version 5). ITIL 4 certified professionals can progress to eligible higher-level ITIL (Version 5) modules without necessarily retaking Foundation.",
      },
      {
        question: "What is the difference between ITIL Product (Version 5) and ITIL MPT Product, Service and Experience (Version 5)?",
        answer:
          "ITIL Product (Version 5) is a standalone specialist module. The ITIL Managing Professional Transition (Version 5) is a broader transition route for eligible experienced professionals, covering Product, Service, Experience and Transformation through two examinations.",
      },
      {
        question: "Does ITIL Version 5 have an official book or PDF?",
        answer:
          "PeopleCert provides an official eBook and learning resources for ITIL Product (Version 5). Candidates should use the official study materials provided through their authorised training or certification route and check PeopleCert for the latest resource information.",
      },
    ],
  },
  reviews: {
    eyebrow: "Learner reviews",
    title: "What Our Learners Say About ITIL Training",
    lead: "Feedback from professionals who have trained with KOMBAN — covering training quality, product lifecycle explanations and examination support.",
    prevLabel: "Previous review",
    nextLabel: "Next review",
    pauseLabel: "Pause reviews",
    playLabel: "Play reviews",
  },
  cta: {
    eyebrow: "Prepare with KOMBAN",
    title: "Prepare for Your ITIL Product (Version 5) Certification with KOMBAN",
    lead: "Build your digital product management capabilities with structured, exam-focused ITIL Product (Version 5) training from KOMBAN. Learn how to manage the complete digital product lifecycle, align product and service capabilities with business objectives, and apply ITIL guidance to modern product management environments. Contact KOMBAN to enquire about upcoming training schedules, delivery options and certification preparation.",
    points: ["2 days · 16 hours", "Open-book exam · 70% pass", "Classroom · Virtual · Hybrid"],
    registerLabel: "Enquire now",
    callLabel: "Call now",
    phone: "+91 9342202291",
  },
  enquiry: {
    eyebrow: "Register your interest",
    title: "ITIL Product (Version 5)",
    priceNote: "+ taxes · Confirm voucher inclusions",
    originalPriceLabel: "Original price",
    saveLabel: "Save",
    nextBatchLabel: "Next batch",
    modeLabel: "Preferred mode",
    modes: ["Online", "Classroom", "Hybrid"],
    batchLabel: "Batch",
    batchUnsure: "Not sure yet",
    personaLabel: "Enquiring as",
    submitLabel: "Enquire now",
    submittingLabel: "Submitting…",
    privacyNote: "We use your details only to respond to this enquiry.",
    talkLabel: "Prefer to talk?",
    mobileBarLabel: "Enquire now",
  },
};
