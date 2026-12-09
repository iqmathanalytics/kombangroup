import type { CourseDetailContent } from "@/data/course-pages/types";

export const itilFoundationBridgePage: CourseDetailContent = {
  slug: "itil-foundation-2",
  registerTitle: "ITIL® Foundation Bridge (Version 5)",
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Trainings", href: "/#exam-training" },
    { label: "IT Service Management", href: "/#exam-training" },
    { label: "ITIL® Foundation Bridge" },
  ],
  navLabel: "Course sections",
  nav: [
    { id: "overview", label: "Overview" },
    { id: "what-is", label: "What is the Bridge" },
    { id: "learn", label: "What you learn" },
    { id: "syllabus", label: "Syllabus" },
    { id: "audience", label: "Who should attend" },
    { id: "reviews", label: "Reviews" },
    { id: "eligibility", label: "Eligibility" },
    { id: "delivery", label: "Delivery" },
    { id: "exam", label: "Exam" },
    { id: "fees", label: "Fees" },
    { id: "schedule", label: "Schedule" },
    { id: "faq", label: "FAQ" },
  ],
  hero: {
    eyebrow: "IT Service Management · Certification Training",
    title: "ITIL® Foundation Bridge (Version 5) Training & Certification",
    headline: "Upgrade your ITIL 4 knowledge and earn the ITIL Foundation (Version 5) certification.",
    lead: "Focused transition training for eligible ITIL 4-certified professionals — covering Version 5 updates without repeating the full Foundation syllabus.",
    facts: [
      { icon: "clock", label: "1 day · PeopleCert Bridge programme" },
      { icon: "monitor", label: "Classroom · Virtual · Hybrid" },
      { icon: "ticket", label: "PeopleCert exam support" },
      { icon: "badge-check", label: "Eligible ITIL 4 required" },
    ],
    primaryCtaLabel: "Register your interest",
    secondaryCta: { label: "View syllabus", href: "#syllabus" },
  },
  overview: {
    eyebrow: "Overview",
    title: "ITIL Foundation Bridge Course (Version 5) – Overview",
    highlight:
      "Already hold an ITIL 4 certification and want to update your knowledge to the latest ITIL framework? The ITIL Foundation Bridge (Version 5) course provides a focused transition pathway for eligible ITIL 4-certified professionals.",
    paragraphs: [
      "Instead of repeating the complete Foundation syllabus, the ITIL Foundation Bridge course focuses on the key updates, revised terminology and enhanced concepts introduced in ITIL Version 5. It helps experienced professionals understand the evolution of digital product and service management, value creation and modern AI-enabled environments.",
      "KOMBAN Consulting provides structured, instructor-led ITIL Foundation Bridge Version 5 training to help eligible candidates understand the updated framework, prepare for the PeopleCert examination and progress towards ITIL Foundation (Version 5) certification.",
      "ITIL Foundation Bridge (Version 5) concentrates on the changes introduced in the latest ITIL framework, including updated concepts, terminology, digital product and service management, value creation and modern technology environments. The programme builds on your existing ITIL 4 knowledge rather than repeating the complete Foundation syllabus.",
      "ITIL Version 5 reflects the evolution of IT service management towards connected digital products and services, outcome-focused delivery and increasingly complex technology environments. Through the PeopleCert ITIL Foundation Bridge Version 5 pathway, eligible professionals can demonstrate their understanding of the updated Foundation-level concepts and achieve the ITIL Foundation (Version 5) certification by passing the Bridge examination.",
      "Compared with ITIL 4, the Bridge focus updates terminology and core concepts, evolves digital product and service management, refines value creation, and addresses modern digital and AI-enabled environments — so you apply new guidance without relearning material you already know.",
    ],
  },
  whatIs: {
    eyebrow: "The certification",
    title: "What Is ITIL Foundation Bridge (Version 5)?",
    lead: "The ITIL Foundation Bridge (Version 5) is a transition certification module designed for professionals holding eligible ITIL 4 qualifications. It focuses on the changes introduced between ITIL 4 and ITIL Version 5, allowing candidates to build on their previous certification knowledge.",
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
        icon: "route",
        title: "Focused transition",
        body: "Rather than studying the complete Foundation programme again, candidates concentrate on updated terminology, concepts and guidance relevant to modern digital product and service management.",
      },
      {
        icon: "badge-check",
        title: "Certification outcome",
        body: "Successful completion of the Bridge examination leads to the ITIL Foundation (Version 5) certification and a digital badge.",
      },
      {
        icon: "compass",
        title: "Why take the Bridge route",
        body: "Build on existing ITIL 4 knowledge, avoid repeating previously covered content, understand modern digital service management, update your professional certification, and support further ITIL Version 5 development.",
      },
    ],
  },
  learn: {
    eyebrow: "Learning outcomes",
    title: "What Will You Learn in ITIL Foundation Bridge Training?",
    lead: "The ITIL V5 Foundation Bridge course focuses on the updated knowledge areas introduced in the latest framework.",
    items: [
      {
        tag: "Version 5 enhancements",
        body: "Understand the changes between ITIL 4 and ITIL Version 5, including updated terminology, concepts and structural developments",
      },
      {
        tag: "Digital products",
        body: "Understand how ITIL has evolved to address modern digital products and services throughout the product and service lifecycle",
      },
      {
        tag: "Terminology",
        body: "Explore updated concepts relating to products, services, service offerings, service relationships, stakeholders and value creation",
      },
      {
        tag: "Value co-creation",
        body: "Understand how service providers, consumers, partners and stakeholders collaborate to create value",
      },
      {
        tag: "Value system",
        body: "Understand how the ITIL Value System and guiding principles support decision-making, collaboration, service delivery and continual improvement",
      },
      {
        tag: "Four dimensions",
        body: "Organisations and people; information and technology; partners and suppliers; value streams and processes",
      },
      {
        tag: "Lifecycle",
        body: "Explore the updated understanding of product and service lifecycle activities and how they contribute to value creation",
      },
      {
        tag: "Value streams",
        body: "Understand how organisations identify, map and manage value streams to improve workflow, efficiency and business outcomes",
      },
      {
        tag: "AI & digital",
        body: "Explore how ITIL supports organisations operating with artificial intelligence, automation, DevOps and evolving digital technologies",
      },
      {
        tag: "Application",
        body: "Learn how to integrate updated ITIL concepts into your existing knowledge and apply them in modern ITSM environments",
      },
    ],
  },
  syllabus: {
    eyebrow: "Curriculum",
    title: "ITIL Foundation Bridge Version 5 Syllabus Focus",
    lead: "Key update areas covered in the Bridge programme for eligible ITIL 4-certified professionals.",
    moduleLabel: "Topic",
    topics: [
      "Key Enhancements in ITIL Version 5",
      "Digital Product and Service Management",
      "Updated ITIL Terminology and Core Concepts",
      "Value Creation and Co-Creation",
      "ITIL Value System and Guiding Principles",
      "Four Dimensions of Product and Service Management",
      "Product and Service Lifecycle",
      "Value Stream Mapping and Management",
      "ITIL in AI-Enabled Digital Environments",
      "Applying ITIL Version 5 Updates",
    ],
  },
  audience: {
    eyebrow: "Audience",
    title: "Who Should Attend ITIL Foundation Bridge Training?",
    lead: "Candidates who do not hold an eligible ITIL 4 qualification should consider the full ITIL Foundation (Version 5) certification instead of the Bridge route.",
    items: [
      { icon: "badge-check", label: "ITIL 4 Foundation-certified professionals seeking to upgrade to Version 5" },
      { icon: "graduation-cap", label: "Professionals holding eligible ITIL 4 certifications" },
      { icon: "users", label: "IT service managers and service delivery professionals" },
      { icon: "headset", label: "Service desk, IT operations and technical support professionals" },
      { icon: "layers", label: "Digital product and service management professionals" },
      { icon: "briefcase", label: "IT consultants and business analysts" },
      { icon: "workflow", label: "DevOps and Agile practitioners" },
      { icon: "route", label: "Professionals responsible for continual improvement and service quality" },
    ],
  },
  eligibility: {
    eyebrow: "Eligibility",
    title: "ITIL Foundation Bridge Certification Eligibility",
    body: "The ITIL Foundation Bridge Version 5 certification is designed for professionals who already hold an eligible ITIL 4 certification. According to PeopleCert, the eligibility requirement includes any ITIL 4 certification except ITIL 4 Specialist: Acquiring and Managing Cloud Services, and ITIL 4 Specialist: Sustainability in Digital and IT. Candidates must provide proof of their eligible previous certification. Examination results will not be released without the required evidence.",
    facts: [
      "Eligible ITIL 4 certification required",
      "Proof of previous qualification mandatory",
      "Excludes Acquiring and Managing Cloud Services",
      "Excludes Sustainability in Digital and IT",
      "Not suitable without an eligible ITIL 4 qualification",
    ],
  },
  delivery: {
    eyebrow: "Duration & delivery",
    title: "ITIL Foundation Bridge Training Duration and Delivery Options",
    lead: "KOMBAN provides instructor-led learning arrangements for eligible professionals looking to upgrade their ITIL 4 knowledge to Version 5. PeopleCert describes the official Bridge programme as a one-day course; confirm KOMBAN's schedule before registration.",
    stats: [
      { value: 1, unit: "Day" },
      { value: 20, unit: "Exam Qs" },
    ],
    options: [
      {
        icon: "map-pin",
        title: "Instructor-Led Classroom Training",
        body: "Participate in structured training sessions led by an experienced instructor. Learn about the updated ITIL concepts through explanations, discussions and practical examples.",
      },
      {
        icon: "monitor",
        title: "Live Virtual ITIL Foundation Bridge Training",
        body: "Join scheduled instructor-led virtual training sessions remotely. Suitable for professionals who prefer to attend without travelling to a classroom.",
      },
      {
        icon: "shuffle",
        title: "Hybrid ITIL Bridge Training",
        body: "Explore a combination of classroom and virtual learning, subject to the available batch arrangements.",
        ctaLabel: "Enquire about hybrid training",
      },
    ],
    notes: [
      "Contact KOMBAN to confirm the training schedule, delivery mode and availability.",
      "Official PeopleCert Bridge programme duration: one day.",
    ],
  },
  exam: {
    eyebrow: "Examination",
    title: "ITIL Foundation Bridge Version 5 Examination Details",
    lead: "The PeopleCert ITIL Foundation Bridge examination assesses your understanding of the updates introduced in ITIL Version 5. Unlike the full Foundation examination, the Bridge assessment concentrates specifically on the updated Foundation-level content.",
    stats: [
      { value: 20, label: "Multiple-choice questions" },
      { value: 30, suffix: " min", label: "Examination duration" },
      { value: 65, suffix: "%", label: "Passing score (13 of 20)" },
    ],
    tableCaption: "ITIL Foundation Bridge examination information",
    columns: ["Examination detail", "Information"],
    rows: [
      { label: "Certification", value: "ITIL Foundation Bridge (Version 5)" },
      { label: "Examination provider", value: "PeopleCert" },
      { label: "Question format", value: "Multiple-choice" },
      { label: "Number of questions", value: "20" },
      { label: "Examination duration", value: "30 minutes" },
      { label: "Examination type", value: "Closed-book" },
      { label: "Passing score", value: "65% (13 out of 20)" },
      { label: "Assessment coverage", value: "ITIL Version 5 updates" },
    ],
    notes: [
      {
        icon: "list-checks",
        title: "Exam preparation",
        body: "Concentrate on key ITIL 4 vs Version 5 changes, updated terminology, digital product and service management, the value system and guiding principles, the four dimensions, value creation, the product and service lifecycle, and original practice questions with explanations.",
      },
      {
        icon: "ticket",
        title: "Practice materials",
        body: "KOMBAN provides structured examination preparation, practice questions and trainer guidance. Practice material is for revision and knowledge assessment — not official PeopleCert examination questions.",
      },
    ],
  },
  fees: {
    eyebrow: "Investment",
    title: "ITIL Foundation Bridge Course Fees and Enrolment",
    priceLabel: "Course fee",
    taxNote: "+ taxes",
    priceFallback: "₹18,000 + applicable taxes — contact us to confirm",
    includesLabel: "Confirm with KOMBAN before registering",
    includes: [
      "Current listed fee confirmation",
      "Training schedule and duration",
      "Classroom, virtual or hybrid availability",
      "PeopleCert examination voucher inclusion",
      "Official learning materials",
      "Examination booking assistance",
      "Eligibility verification requirements",
    ],
    ctaLabel: "Contact KOMBAN for course details",
  },
  why: {
    eyebrow: "Why KOMBAN",
    title: "How KOMBAN Prepares You for ITIL Version 5 Bridge Certification",
    items: [
      {
        icon: "book-open",
        title: "Structured, exam-focused training",
        body: "Learn through organised sessions covering the new and refined concepts introduced in the latest ITIL framework.",
      },
      {
        icon: "route",
        title: "ITIL 4 to Version 5 changes",
        body: "Get clear explanations of the differences between existing ITIL 4 knowledge and updated Version 5 guidance.",
      },
      {
        icon: "workflow",
        title: "Practical learning approach",
        body: "Understand how updated concepts apply to digital products, service delivery, value creation and modern technology environments.",
      },
      {
        icon: "list-checks",
        title: "Examination preparation",
        body: "Strengthen your understanding through original practice questions, mock examinations and trainer guidance.",
      },
      {
        icon: "shield-check",
        title: "Certification support",
        body: "Receive assistance with eligibility verification, examination arrangements and your next steps in the ITIL certification pathway.",
      },
      {
        icon: "award",
        title: "Update your credentials",
        body: "Successfully complete the Bridge examination to achieve ITIL Foundation (Version 5) certification and support further professional development.",
      },
    ],
  },
  schedule: {
    eyebrow: "Batches",
    title: "Upcoming ITIL Foundation Bridge Training Schedule",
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
    eyebrow: "Course highlights",
    title: "ITIL Foundation Bridge Course Highlights",
    items: [
      {
        icon: "route",
        title: "Focused transition",
        body: "Focused ITIL 4 to Version 5 transition training",
      },
      {
        icon: "book-open",
        title: "Updated concepts",
        body: "Updated ITIL concepts and terminology",
      },
      {
        icon: "layers",
        title: "Digital products",
        body: "Digital product and service management",
      },
      {
        icon: "workflow",
        title: "Value & modern ITSM",
        body: "Understanding of value creation and modern digital environments",
      },
      {
        icon: "list-checks",
        title: "Exam preparation",
        body: "Examination preparation and practice questions",
      },
      {
        icon: "shield-check",
        title: "Eligibility support",
        body: "Support with certification eligibility and examination arrangements",
      },
      {
        icon: "award",
        title: "Listed course fee",
        body: "Current listed course fee: ₹18,000 + applicable taxes",
      },
      {
        icon: "ticket",
        title: "Confirm inclusions",
        body: "Contact KOMBAN to confirm fee, schedule and examination voucher inclusions",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Frequently Asked Questions About ITIL Foundation Bridge (Version 5)",
    items: [
      {
        question: "What is ITIL Foundation Bridge (Version 5)?",
        answer:
          "ITIL Foundation Bridge (Version 5) is a focused transition qualification for eligible ITIL 4 certification holders. It covers the key updates introduced in the latest ITIL framework and provides a route to ITIL Foundation (Version 5) certification through a short assessment.",
      },
      {
        question: "Who is eligible for the ITIL Foundation Bridge Version 5 course?",
        answer:
          "Professionals holding eligible ITIL 4 certifications can take the Bridge qualification. PeopleCert excludes ITIL 4 Specialist: Acquiring and Managing Cloud Services and ITIL 4 Specialist: Sustainability in Digital and IT from the eligibility requirement. Proof of the previous qualification is required.",
      },
      {
        question: "Do I need ITIL 4 Foundation certification to take the Bridge course?",
        answer:
          "An eligible ITIL 4 qualification is required. ITIL 4 Foundation is one qualifying route, but PeopleCert also recognises other eligible ITIL 4 certifications, subject to its exclusions and evidence requirements.",
      },
      {
        question: "What is the difference between ITIL Foundation and ITIL Foundation Bridge Version 5?",
        answer:
          "The full ITIL Foundation (Version 5) programme introduces the complete Foundation-level syllabus. The Bridge module is specifically for eligible ITIL 4-certified professionals and concentrates on the key updates introduced in Version 5.",
      },
      {
        question: "What is the ITIL Foundation Bridge Version 5 exam format?",
        answer:
          "The PeopleCert Bridge examination contains 20 multiple-choice questions. Candidates have 30 minutes to complete the closed-book examination and must achieve at least 65% to pass.",
      },
      {
        question: "How difficult is the ITIL Foundation Bridge exam?",
        answer:
          "The difficulty depends on a candidate's familiarity with the updated Version 5 concepts and terminology. Candidates should understand the differences between ITIL 4 and Version 5, review the Bridge syllabus and practise relevant multiple-choice questions.",
      },
      {
        question: "Are ITIL Foundation Bridge exam questions and mock tests available?",
        answer:
          "KOMBAN provides practice questions and examination preparation support as part of its training approach. These are learning resources created for revision and are not official or actual PeopleCert examination questions.",
      },
      {
        question: "Is ITIL Foundation Bridge training mandatory?",
        answer:
          "PeopleCert offers different learning and purchase options for the Bridge qualification, including self-study examination bundles and learning options. Candidates should select an appropriate preparation route and verify the current requirements with PeopleCert.",
      },
      {
        question: "Is ITIL 4 still valid after the introduction of ITIL Version 5?",
        answer:
          "Yes. PeopleCert recognises eligible ITIL 4 qualifications as valid prerequisites for progression to higher-level ITIL Version 5 certifications. The Bridge route is an optional way to update Foundation-level knowledge and obtain the ITIL Foundation Version 5 certification.",
      },
      {
        question: "Does ITIL Foundation certification expire?",
        answer:
          "PeopleCert certifications follow a three-year renewal cycle. Eligible renewal options include maintaining 60 CPD points over three consecutive years through PeopleCert Plus or completing another certification within the same product suite before the renewal date.",
      },
      {
        question: "How long does the ITIL Foundation Bridge training take?",
        answer:
          "PeopleCert describes the official ITIL Foundation Bridge (Version 5) programme as a one-day course. KOMBAN's instructor-led training schedule should be confirmed separately with the training team before registration.",
      },
      {
        question: "How much does ITIL Foundation Bridge training cost?",
        answer:
          "The current listed KOMBAN course fee is ₹18,000 plus applicable taxes. Contact the training team to confirm the latest fee and whether the PeopleCert examination voucher and learning materials are included.",
      },
      {
        question: "Do I need to complete the Bridge course to progress to other ITIL Version 5 certifications?",
        answer:
          "No. PeopleCert recognises eligible ITIL 4 certifications as prerequisites for higher-level ITIL Version 5 qualifications. The Bridge module is an optional route for professionals who want to update their Foundation-level knowledge and earn the Version 5 Foundation certificate.",
      },
      {
        question: "How can I register for ITIL Foundation Bridge training with KOMBAN?",
        answer:
          "You can contact KOMBAN Consulting through the website enquiry form or call +91 9342202291 to enquire about training availability, course fees, examination arrangements and eligibility verification.",
      },
    ],
  },
  reviews: {
    eyebrow: "Learner reviews",
    title: "What Our Learners Say About ITIL Training",
    lead: "Feedback from professionals who have upgraded their ITIL knowledge with KOMBAN — covering training quality, Version 5 explanations and examination support.",
    prevLabel: "Previous review",
    nextLabel: "Next review",
    pauseLabel: "Pause reviews",
    playLabel: "Play reviews",
  },
  cta: {
    eyebrow: "Upgrade your certification",
    title: "Upgrade Your ITIL Certification with KOMBAN",
    lead: "Already have an eligible ITIL 4 certification? Build on your existing knowledge and understand the latest developments in digital product and service management through ITIL Foundation Bridge (Version 5) training. Prepare for the PeopleCert Bridge assessment with structured learning, practical explanations and examination support from KOMBAN.",
    points: ["1-day Bridge programme", "₹18,000 + taxes listed", "Classroom · Virtual · Hybrid"],
    registerLabel: "Register your interest",
    callLabel: "Call now",
    phone: "+91 9342202291",
  },
  enquiry: {
    eyebrow: "Register your interest",
    title: "ITIL® Foundation Bridge (Version 5)",
    priceNote: "+ taxes · Confirm voucher inclusions",
    originalPriceLabel: "Original price",
    saveLabel: "Save",
    nextBatchLabel: "Next batch",
    modeLabel: "Preferred mode",
    modes: ["Online", "Classroom", "Hybrid"],
    batchLabel: "Batch",
    batchUnsure: "Not sure yet",
    personaLabel: "Enquiring as",
    submitLabel: "Register now",
    submittingLabel: "Submitting…",
    privacyNote: "We use your details only to respond to this enquiry.",
    talkLabel: "Prefer to talk?",
    mobileBarLabel: "Register now",
  },
};
