import type { CourseDetailContent } from "@/data/course-pages/types";

export const itilFoundationPunePage: CourseDetailContent = {
  slug: "itil-foundation-pune",
  catalogSlug: "itil-foundation",
  registerTitle: "ITIL® Foundation (Version 5)",
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Trainings", href: "/#exam-training" },
    { label: "IT Service Management", href: "/#exam-training" },
    { label: "ITIL® Foundation Pune" },
  ],
  navLabel: "Course sections",
  nav: [
    { id: "overview", label: "Overview" },
    { id: "what-is", label: "What is ITIL" },
    { id: "learn", label: "What you learn" },
    { id: "syllabus", label: "Syllabus" },
    { id: "audience", label: "Who should attend" },
    { id: "reviews", label: "Reviews" },
    { id: "eligibility", label: "Eligibility" },
    { id: "location", label: "Location" },
    { id: "delivery", label: "Delivery" },
    { id: "exam", label: "Exam" },
    { id: "fees", label: "Fees" },
    { id: "schedule", label: "Schedule" },
    { id: "faq", label: "FAQ" },
  ],
  hero: {
    eyebrow: "IT Service Management · Certification Training",
    title: "ITIL® Foundation (Version 5) Training in Pune",
    headline:
      "Build a strong foundation in modern IT Service Management with ITIL® Foundation (Version 5) training in Pune.",
    lead: "Instructor-led ITIL V5 training for Pune professionals, with flexible online and corporate delivery options and PeopleCert exam preparation support.",
    facts: [
      { icon: "clock", label: "2 days · 16 hours" },
      { icon: "monitor", label: "Live online · Corporate on demand" },
      { icon: "ticket", label: "PeopleCert exam voucher included" },
      { icon: "user-check", label: "No prerequisites" },
    ],
    primaryCtaLabel: "Register now",
    secondaryCta: { label: "View syllabus", href: "#syllabus" },
  },
  overview: {
    eyebrow: "Overview",
    title: "ITIL® Foundation (Version 5) Training in Pune",
    highlight:
      "Build a strong foundation in modern IT Service Management with ITIL® Foundation (Version 5) training in Pune offered by KOMBAN. This programme introduces the latest ITIL practices, principles and guidance to help professionals understand how organisations manage, deliver and continually improve digital products and services.",
    paragraphs: [
      "KOMBAN helps professionals in Pune access ITIL certification training through available instructor-led online or other confirmed training delivery options. This allows working professionals and aspiring ITSM practitioners to develop their knowledge without assuming the need to travel to a physical classroom.",
      "On completing the training, learners can prepare for the ITIL Foundation (Version 5) certification examination and demonstrate their understanding of essential ITIL concepts, terminology, principles and practices. The certification provides a recognised foundation for professionals seeking to strengthen their IT Service Management knowledge and explore further ITIL learning opportunities.",
      "Whether you are looking for ITIL Foundation training in Pune, comparing course fees, or reviewing the Version 5 syllabus before registering, this page covers the programme structure, eligibility, examination details, pricing and available delivery options.",
    ],
  },
  location: {
    eyebrow: "Location",
    title: "ITIL Training for Professionals in Pune",
    lead: "KOMBAN Consulting provides ITIL Foundation Version 5 training for professionals and organisations based in Pune who want to develop their IT Service Management knowledge and earn the PeopleCert ITIL Foundation certification.",
    options: [
      {
        icon: "monitor",
        title: "Instructor-Led Online ITIL Training",
        body: "Professionals in Pune can attend live instructor-led ITIL Foundation training remotely through weekday or weekend batches. Sessions cover the ITIL framework, key concepts, guiding principles, management practices and examination preparation.",
      },
      {
        icon: "building",
        title: "Corporate and Client-Premises Training",
        body: "Organisations in Pune can request dedicated ITIL Foundation training online or at the client office, subject to batch size, trainer availability and schedule confirmation.",
      },
    ],
    paragraphs: [
      "Hybrid and offline arrangements can also be discussed based on team convenience. Contact our team to confirm the available training arrangement before registration.",
    ],
    notes: [
      "Course duration: 2 days (16 hours)",
      "Training format: Live online by default. Corporate, hybrid or client-premises arrangements are subject to confirmation.",
    ],
  },
  whatIs: {
    eyebrow: "The certification",
    title: "What Is ITIL® Foundation (Version 5) Certification?",
    lead: "ITIL® Foundation (Version 5) is an entry-level certification that introduces the basics of IT Service Management and how organisations plan, deliver, manage and improve digital products and services.",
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
        title: "The framework",
        body: "The ITIL framework provides a structured way to manage IT services and improve how organisations use technology. It focuses on service delivery, value creation, customer experience, digital products and continuous improvement.",
      },
      {
        icon: "badge-check",
        title: "The certification",
        body: "ITIL® Foundation (Version 5) confirms that a candidate understands the basic concepts, principles, practices and terminology of ITIL. PeopleCert is the official examination and certification body.",
      },
      {
        icon: "compass",
        title: "In simple terms",
        body: "ITIL® Foundation (Version 5) helps you understand how IT services are managed in an organisation, how value is created through technology, and how services can be improved to meet changing business and customer needs.",
      },
    ],
  },
  learn: {
    eyebrow: "Learning outcomes",
    title: "What Will You Learn in ITIL® Foundation Training?",
    lead: "Understand the fundamentals of ITIL (Version 5) and prepare for the official PeopleCert examination.",
    items: [
      {
        tag: "Fundamentals",
        body: "Understand the fundamentals of ITIL (Version 5)",
      },
      {
        tag: "Digital products",
        body: "Learn how digital products and services are created, delivered and improved",
      },
      {
        tag: "Lifecycle & value",
        body: "Explore the ITIL lifecycle and value creation",
      },
      {
        tag: "Principles",
        body: "Understand ITIL principles, terminology and management practices",
      },
      {
        tag: "AI-enabled ITSM",
        body: "Develop an understanding of service management in AI-enabled environments",
      },
      {
        tag: "Exam readiness",
        body: "Prepare for the official ITIL Foundation (Version 5) examination",
      },
    ],
  },
  syllabus: {
    eyebrow: "Curriculum",
    title: "ITIL Foundation Version 5 Course Syllabus",
    lead: "Topics covered across the two-day ITIL Foundation (Version 5) programme. This syllabus reflects Version 5 guidance and does not use the legacy ITIL 4 lifecycle module structure.",
    moduleLabel: "Module",
    topics: [
      "Key ITIL Terms and Definitions",
      "Four Dimensions of Product and Service Management",
      "ITIL Product and Service Lifecycle",
      "ITIL Value System and Guiding Principles",
      "Value Stream Identification, Mapping and Management",
      "ITIL Management Practices and Continual Improvement",
      "ITIL and Modern Digital Environments",
    ],
  },
  audience: {
    eyebrow: "Audience",
    title: "Who Should Attend ITIL Foundation Training in Pune?",
    lead: "The ITIL course in Pune is suitable for professionals who want a structured starting point in IT Service Management — whether you are new to ITIL or updating your knowledge of modern practices.",
    items: [
      { icon: "graduation-cap", label: "IT professionals and IT service management practitioners" },
      { icon: "headset", label: "Service desk executives and IT support teams" },
      { icon: "briefcase", label: "Project managers and business analysts" },
      { icon: "users", label: "Service delivery managers and IT operations teams" },
      { icon: "workflow", label: "DevOps practitioners" },
      { icon: "route", label: "Freshers and career starters interested in IT Service Management" },
      { icon: "building", label: "Organisations seeking corporate ITIL training in Pune" },
    ],
  },
  eligibility: {
    eyebrow: "Eligibility",
    title: "ITIL Foundation Certification Eligibility and Prerequisites",
    body: "There is no specific prerequisite for ITIL Foundation (Version 5) training. Anyone interested in IT Service Management can attend — including freshers starting a career in IT and experienced ITSM professionals updating their knowledge.",
    facts: [
      "No mandatory previous ITIL qualification",
      "Open to freshers and career starters",
      "Suitable for experienced ITSM professionals",
      "No specific academic prerequisite",
    ],
  },
  delivery: {
    eyebrow: "Duration & delivery",
    title: "ITIL Foundation Training Options in Pune",
    lead: "ITIL Foundation (Version 5) is provided as an online live interactive session and can also be delivered at the client office on demand. Weekday and weekend batches are available, with morning and evening options based on schedule confirmation.",
    stats: [
      { value: 2, unit: "Days" },
      { value: 16, unit: "Hours" },
    ],
    options: [
      {
        icon: "monitor",
        title: "Live Online ITIL Training",
        body: "Join instructor-led online ITIL Foundation sessions from Pune. Weekday and weekend batches are available after enrolment.",
      },
      {
        icon: "building",
        title: "ITIL Corporate Training in Pune",
        body: "KOMBAN Consulting provides corporate training online and offline for teams. Experienced trainers deliver the programme as per the organisation's request, batch size and schedule.",
        ctaLabel: "Enquire about corporate training",
      },
      {
        icon: "shuffle",
        title: "Hybrid and Offline Arrangements",
        body: "Hybrid and offline training at the client space can be arranged on request, subject to availability and confirmation.",
        ctaLabel: "Enquire about hybrid or offline",
      },
    ],
    notes: [
      "Course duration: 2 days (16 hours)",
      "Training modes: Live online, corporate, hybrid and client-premises arrangements subject to confirmation.",
    ],
  },
  exam: {
    eyebrow: "Examination",
    title: "ITIL Foundation Examination Format and Preparation",
    lead: "The official ITIL Foundation (Version 5) examination is administered through PeopleCert. Successful candidates earn the ITIL Foundation (Version 5) certification.",
    stats: [
      { value: 40, label: "Multiple-choice questions" },
      { value: 60, suffix: " min", label: "Examination duration" },
      { value: 65, suffix: "%", label: "Passing score (26 of 40)" },
    ],
    tableCaption: "ITIL Foundation examination information",
    columns: ["Exam detail", "Information"],
    rows: [
      { label: "Certification", value: "ITIL Foundation (Version 5)" },
      { label: "Examination provider", value: "PeopleCert" },
      { label: "Examination format", value: "Multiple-choice questions" },
      { label: "Number of questions", value: "40" },
      { label: "Examination duration", value: "60 minutes" },
      { label: "Passing score", value: "26 out of 40 (65%)" },
      { label: "Open-book or closed-book", value: "Closed-book" },
      {
        label: "Prerequisite",
        value: "No previous ITIL qualification required for Foundation",
      },
    ],
    notes: [
      {
        icon: "ticket",
        title: "Exam voucher included",
        body: "The current course offering includes the PeopleCert examination voucher along with study materials, question bank and exam preparation support.",
      },
      {
        icon: "list-checks",
        title: "Exam preparation support",
        body: "Training includes focused exam preparation, practice questions and guidance to help you approach the PeopleCert examination with confidence.",
      },
    ],
  },
  fees: {
    eyebrow: "Investment",
    title: "ITIL Foundation Training Fees in Pune",
    priceLabel: "Course fee",
    taxNote: "+ 18% GST",
    priceFallback: "₹32,000 + 18% GST — contact us to confirm",
    includesLabel: "Included in the fee",
    includes: [
      "16 hours of instructor-led training",
      "Study materials",
      "Question bank",
      "Exam preparation support",
      "PeopleCert examination voucher",
    ],
    ctaLabel: "Register now",
  },
  why: {
    eyebrow: "Why KOMBAN",
    title: "Why Choose KOMBAN for ITIL Foundation Training?",
    items: [
      {
        icon: "award",
        title: "PeopleCert pathway",
        body: "Training is delivered by expert trainers, while the examination voucher and certification are from PeopleCert, the official ITIL certification body.",
      },
      {
        icon: "headset",
        title: "Practical instructor-led learning",
        body: "Learn through instructor-led sessions with relevant industry expertise, real-time examples and exam tips.",
      },
      {
        icon: "monitor",
        title: "Flexible batch options",
        body: "Online, offline and hybrid batches are available in morning and evening sessions on weekdays and weekends, subject to confirmation.",
      },
      {
        icon: "list-checks",
        title: "Exam and enrolment support",
        body: "Focused exam preparation, ongoing learning support and dedicated enrolment assistance help you register and get started with confidence.",
      },
    ],
  },
  schedule: {
    eyebrow: "Batches",
    title: "Upcoming ITIL Foundation Training Batches in Pune",
    lead: "View upcoming batches on the global training calendar and reserve your place.",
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
    title: "How to Choose the Best ITIL Foundation Training in Pune",
    items: [
      {
        icon: "badge-check",
        title: "Certification body",
        body: "PeopleCert is the official ITIL examination and certification provider",
      },
      { icon: "clock", title: "Course duration", body: "2 days (16 hours)" },
      {
        icon: "monitor",
        title: "Flexible delivery",
        body: "Online, offline and hybrid options for weekdays and weekends",
      },
      {
        icon: "book-open",
        title: "Course inclusions",
        body: "Study materials, question bank, exam prep and exam voucher",
      },
      {
        icon: "building",
        title: "Corporate training",
        body: "Dedicated online or client-premises training for Pune teams",
      },
      {
        icon: "users",
        title: "Learner support",
        body: "Enrolment assistance and genuine learner review insights",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Frequently Asked Questions About ITIL Foundation Training in Pune",
    items: [
      {
        question: "How much does ITIL Foundation training cost in Pune?",
        answer:
          "KOMBAN Consulting provides ITIL Foundation (Version 5) training at ₹32,000 plus applicable taxes (18% GST). Contact our team to confirm the latest batch pricing.",
      },
      {
        question: "Where can I attend ITIL Foundation classroom training in Pune?",
        answer:
          "KOMBAN provides online, hybrid and offline training. Offline sessions can be arranged at the client premises on request, subject to availability and confirmation.",
      },
      {
        question: "What is included in ITIL Foundation training?",
        answer:
          "The programme includes 16 hours of training sessions, study materials, a question bank, exam preparation support and the PeopleCert examination voucher.",
      },
      {
        question: "What is the ITIL Foundation Version 5 syllabus?",
        answer:
          "The Version 5 syllabus covers key ITIL terms and definitions, the four dimensions of product and service management, the product and service lifecycle, the ITIL value system and guiding principles, value stream mapping and management, management practices and continual improvement, and ITIL in modern digital environments. You can review the full syllabus section on this page.",
      },
      {
        question: "What is the ITIL Foundation exam format?",
        answer:
          "The ITIL Foundation (Version 5) examination consists of 40 multiple-choice questions, lasts 60 minutes and requires a minimum passing score of 65% (26 out of 40).",
      },
      {
        question: "Is ITIL Foundation certification suitable for beginners?",
        answer:
          "Yes. It is suitable for freshers and people who are starting their career in IT Service Management. There is no mandatory previous ITIL qualification.",
      },
      {
        question: "Can I attend ITIL Foundation online training from Pune?",
        answer:
          "Yes. Training is available fully online for both weekday and weekend batches.",
      },
      {
        question: "Can I get ITIL Foundation certification without attending a paid training course?",
        answer:
          "Yes. Candidates may prepare through self-study and sit the PeopleCert examination. Formal training adds structured explanations, real-time examples, and exam tips that help many learners prepare more effectively.",
      },
      {
        question: "Does KOMBAN provide corporate ITIL training in Pune?",
        answer:
          "Yes. KOMBAN provides corporate ITIL Foundation training in Pune, both online and offline, based on team requirements and schedule confirmation.",
      },
    ],
  },
  reviews: {
    eyebrow: "Learner reviews",
    title: "What Our Learners Say About ITIL Training",
    lead: "Genuine learner reviews offer insight into the training experience, course explanations, examination preparation and support provided by KOMBAN trainers.",
    prevLabel: "Previous review",
    nextLabel: "Next review",
    pauseLabel: "Pause reviews",
    playLabel: "Play reviews",
  },
  cta: {
    eyebrow: "Start your certification journey",
    title: "Register for ITIL Foundation Version 5 Training in Pune",
    lead: "Enquire about the course, fees, batch availability and training arrangements. Get started with instructor-led ITIL Foundation (Version 5) training and PeopleCert examination support.",
    points: ["2 days · 16 hours", "₹32,000 + GST", "Online · Corporate · Hybrid"],
    registerLabel: "Register now",
    callLabel: "Call now",
    phone: "+91 9342202291",
  },
  enquiry: {
    eyebrow: "Register your interest",
    title: "ITIL® Foundation (Version 5)",
    priceNote: "+ 18% GST · Incl. exam voucher",
    originalPriceLabel: "Original price",
    saveLabel: "Save",
    nextBatchLabel: "Next batch",
    modeLabel: "Preferred mode",
    modes: ["Online", "Corporate / Client premises", "Hybrid"],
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
