import type { CourseDetailContent } from "@/data/course-pages/types";

export const itilFoundationPage: CourseDetailContent = {
  slug: "itil-foundation",
  registerTitle: "ITIL® Foundation (Version 5)",
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Trainings", href: "/#exam-training" },
    { label: "IT Service Management", href: "/#exam-training" },
    { label: "ITIL® Foundation" },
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
    { id: "delivery", label: "Delivery" },
    { id: "exam", label: "Exam" },
    { id: "fees", label: "Fees" },
    { id: "schedule", label: "Schedule" },
    { id: "faq", label: "FAQ" },
  ],
  hero: {
    eyebrow: "IT Service Management · Certification Training",
    title: "ITIL® Foundation (Version 5) Training & Certification",
    headline: "Build a strong foundation in modern IT Service Management and digital product management.",
    lead: "Exam-ready, instructor-led ITIL V5 training that helps you understand the framework, develop practical knowledge, and prepare for the official PeopleCert ITIL Foundation examination.",
    facts: [
      { icon: "clock", label: "2 days · 16 hours" },
      { icon: "monitor", label: "Classroom · Virtual · Hybrid" },
      { icon: "ticket", label: "PeopleCert exam voucher & booking support" },
      { icon: "user-check", label: "No prerequisites" },
    ],
    primaryCtaLabel: "Register now",
    secondaryCta: { label: "View syllabus", href: "#syllabus" },
  },
  overview: {
    eyebrow: "Overview",
    title: "ITIL® Foundation (Version 5) Course Overview",
    highlight:
      "ITIL® Foundation (Version 5) introduces the essential concepts, principles and practices required to manage digital products and services in modern organisations. It helps professionals understand how technology, people, processes and practices work together to create value through effective service delivery.",
    paragraphs: [
      "KOMBAN Consulting provides structured, instructor-led ITIL V5 training designed to help learners understand the ITIL framework, develop practical knowledge and prepare for the official PeopleCert ITIL Foundation certification examination.",
      "Whether you are starting your career in IT Service Management or expanding your existing knowledge, this ITIL Foundation course provides a structured introduction to managing digital products and services in an AI-enabled business environment.",
      "ITIL® Foundation (Version 5) is the entry-level certification in the ITIL (Version 5) qualification scheme. The ITIL framework provides organisations with a structured approach to understanding customer needs, creating value, managing services and improving business outcomes. It connects people, processes, technology and organisational capabilities to support effective service delivery.",
      "ITIL Version 5 also reflects the changing technology environment, including artificial intelligence, automation, digital transformation and modern ways of working. The ITIL Foundation certification helps professionals establish a common understanding of how digital products and services are managed throughout their lifecycle.",
      "KOMBAN's ITIL Foundation training combines structured instruction, practical examples, course materials and examination preparation to help learners understand the framework and apply its concepts in professional environments.",
      "Already hold an eligible ITIL 4 qualification? Explore the ITIL Foundation Bridge Course (Version 5) for a focused upgrade path covering the new and updated concepts in Version 5.",
    ],
  },
  whatIs: {
    eyebrow: "The certification",
    title: "What Is ITIL Foundation (Version 5) Certification?",
    lead: "ITIL Foundation (Version 5) is an entry-level professional certification that demonstrates an individual's understanding of the fundamental concepts of the ITIL framework. It introduces the ITIL value system, guiding principles, four dimensions, management practices, and product and service lifecycle.",
    acronym: [
      { key: "I", rest: "nformation" },
      { key: "T", rest: "echnology" },
      { key: "I", rest: "nfrastructure" },
      { key: "L", rest: "ibrary" },
    ],
    acronymSuffix: "",
    acronymCaption:
      "ITIL stands for Information Technology Infrastructure Library. It is a framework of guidance and practices that helps organisations manage IT-enabled products and services, improve service delivery, and create value through technology.",
    cards: [
      {
        icon: "workflow",
        title: "The framework",
        body: "ITIL provides a common language and structured approach for professionals working in IT operations, service management, digital product management and technology-related business functions.",
      },
      {
        icon: "badge-check",
        title: "The certification",
        body: "ITIL Foundation (Version 5) is the starting point for professionals looking to build knowledge of the ITIL framework and explore further ITIL qualifications.",
      },
      {
        icon: "compass",
        title: "Why choose Version 5",
        body: "Understand modern IT service management, digital products and services, future-ready skills with AI and DevOps, improved service delivery, stronger credentials, and a foundation for advanced ITIL qualifications.",
      },
    ],
  },
  learn: {
    eyebrow: "Learning outcomes",
    title: "What Will You Learn in ITIL Foundation Training?",
    lead: "The ITIL Foundation course covers the essential knowledge areas required to understand modern digital product and service management.",
    items: [
      {
        tag: "Concepts",
        body: "ITIL concepts and terminology — products, services, service offerings, value creation and service relationships",
      },
      {
        tag: "Principles",
        body: "ITIL guiding principles and how they support decision-making, collaboration and continual improvement",
      },
      {
        tag: "Value system",
        body: "The ITIL value system and how its components convert opportunities and demand into valuable outcomes",
      },
      {
        tag: "Dimensions",
        body: "Four dimensions of product and service management: organisations and people, information and technology, partners and suppliers, value streams and processes",
      },
      {
        tag: "Lifecycle",
        body: "How digital products and services are planned, designed, developed, transitioned, operated, delivered and supported",
      },
      {
        tag: "Practices",
        body: "The purpose and role of management practices in supporting effective IT service management",
      },
      {
        tag: "Value creation",
        body: "How organisations, customers, partners and stakeholders collaborate to co-create value",
      },
      {
        tag: "Continual improvement",
        body: "How organisations identify improvement opportunities and apply structured approaches to improve products, services and processes",
      },
      {
        tag: "Value streams",
        body: "Value stream mapping and management to improve the flow of products and services",
      },
      {
        tag: "AI & technology",
        body: "The relationship between ITIL, artificial intelligence, automation and digital transformation",
      },
      {
        tag: "Other frameworks",
        body: "How ITIL works alongside approaches such as DevOps and PRINCE2",
      },
    ],
  },
  syllabus: {
    eyebrow: "Curriculum",
    title: "ITIL Foundation (Version 5) Course Syllabus",
    lead: "The ITIL Foundation course introduces the following topics across the two-day training programme. The programme combines theoretical knowledge with practical explanations to help learners understand how ITIL concepts relate to real-world IT service environments.",
    moduleLabel: "Module",
    topics: [
      "Introduction to ITIL and Digital Product & Service Management",
      "Key ITIL Concepts and Terminology",
      "Value Creation and Value Co-Creation",
      "Four Dimensions of Product and Service Management",
      "ITIL Value System",
      "ITIL Guiding Principles",
      "Product and Service Lifecycle",
      "ITIL Management Practices",
      "Continual Improvement",
      "Value Stream Mapping and Management",
      "Modern Ways of Working and Digital Environments",
    ],
  },
  audience: {
    eyebrow: "Audience",
    title: "Who Should Attend ITIL Foundation Training?",
    lead: "ITIL Foundation (Version 5) is suitable for individuals who want to develop a structured understanding of IT Service Management and digital product management.",
    items: [
      { icon: "graduation-cap", label: "IT professionals in operations, infrastructure, support and service management" },
      { icon: "headset", label: "Service desk and support teams handling incidents, requests and day-to-day operations" },
      { icon: "briefcase", label: "Project managers and business analysts working with technology and digital services" },
      { icon: "workflow", label: "DevOps and Agile practitioners integrating ITIL with modern delivery practices" },
      { icon: "layers", label: "Product owners and digital product teams improving customer and user experiences" },
      { icon: "users", label: "Managers and team leaders responsible for service delivery and continual improvement" },
      { icon: "route", label: "Beginners and career changers establishing a foundation in IT Service Management" },
    ],
  },
  eligibility: {
    eyebrow: "Eligibility",
    title: "ITIL Foundation Certification Eligibility and Prerequisites",
    body: "ITIL Foundation (Version 5) is an entry-level certification designed for beginners and experienced professionals. There are no mandatory previous ITIL qualifications or specific academic prerequisites for taking the Foundation examination. Previous experience in IT can be helpful for understanding workplace examples, but it is not a mandatory prerequisite.",
    facts: [
      "Starting your career in IT Service Management",
      "Working in IT operations, service desk or technical support",
      "Wanting to understand modern digital product and service management",
      "Wanting to strengthen your understanding of ITIL practices",
      "Interested in pursuing advanced ITIL qualifications",
    ],
  },
  delivery: {
    eyebrow: "Duration & delivery",
    title: "ITIL Foundation Training Duration and Delivery Options",
    lead: "KOMBAN provides ITIL Foundation training through instructor-led sessions designed to help learners understand the course concepts and prepare for the certification examination. Contact the KOMBAN team to enquire about upcoming batches and suitable training arrangements.",
    stats: [
      { value: 2, unit: "Days" },
      { value: 16, unit: "Hours" },
    ],
    options: [
      {
        icon: "map-pin",
        title: "Instructor-Led Classroom Training",
        body: "Attend structured classroom sessions with an instructor. Learn the ITIL framework through explanations, examples, discussions and practice activities.",
      },
      {
        icon: "monitor",
        title: "Live Virtual ITIL Training",
        body: "Participate in instructor-led virtual training from your preferred location. Suitable for professionals who want to develop ITIL knowledge without travelling to a classroom.",
      },
      {
        icon: "shuffle",
        title: "Hybrid ITIL Training",
        body: "Choose a combination of classroom and online learning, subject to the availability and arrangements of the selected batch.",
        ctaLabel: "Enquire about hybrid training",
      },
      {
        icon: "building",
        title: "Corporate ITIL Training",
        body: "Organisations can enquire about dedicated ITIL Foundation training for their employees. Arrangements can be discussed based on team size, learning requirements, delivery preferences and schedule.",
        ctaLabel: "Enquire about corporate training",
      },
    ],
    notes: [
      "Course duration: 2 days (16 hours)",
      "Training modes: Classroom, virtual and hybrid.",
    ],
  },
  exam: {
    eyebrow: "Examination",
    title: "ITIL Foundation (Version 5) Examination Details",
    lead: "The ITIL 5 Foundation exam evaluates a candidate's understanding of the fundamental concepts, principles and practices of the ITIL framework. The official certification examination is administered through PeopleCert.",
    stats: [
      { value: 40, label: "Multiple-choice questions" },
      { value: 60, suffix: " min", label: "Examination duration" },
      { value: 65, suffix: "%", label: "Passing score (26 of 40)" },
    ],
    tableCaption: "ITIL Foundation exam format",
    columns: ["Exam detail", "Information"],
    rows: [
      { label: "Certification", value: "ITIL Foundation (Version 5)" },
      { label: "Examination provider", value: "PeopleCert" },
      { label: "Question format", value: "Multiple-choice questions" },
      { label: "Number of questions", value: "40" },
      { label: "Examination duration", value: "60 minutes" },
      { label: "Passing score", value: "26 out of 40 (65%)" },
      { label: "Examination type", value: "Closed-book" },
      { label: "Prerequisite", value: "No previous ITIL qualification required" },
    ],
    notes: [
      {
        icon: "list-checks",
        title: "How to prepare",
        body: "Focus on ITIL terminology, the four dimensions, the value system and guiding principles, the product and service lifecycle, key management practices, value streams and continual improvement, plus practice multiple-choice questions.",
      },
      {
        icon: "ticket",
        title: "Exam voucher & booking support",
        body: "KOMBAN provides structured training and examination preparation support, including guidance on the PeopleCert examination process, voucher arrangements and exam booking.",
      },
    ],
  },
  fees: {
    eyebrow: "Investment",
    title: "ITIL Foundation Course Fees and Registration",
    priceLabel: "Course fee",
    taxNote: "+ taxes",
    priceFallback: "₹30,000 + applicable taxes — contact us to confirm",
    includesLabel: "Included in the programme",
    includes: [
      "2-day (16-hour) instructor-led training",
      "Examination preparation and practice support",
      "Certification pathway guidance",
      "Classroom, virtual or hybrid delivery",
    ],
    ctaLabel: "Register now",
  },
  why: {
    eyebrow: "Why KOMBAN",
    title: "Why Choose KOMBAN for ITIL Training?",
    items: [
      {
        icon: "book-open",
        title: "Structured professional training",
        body: "Learn through a planned training programme covering the fundamental concepts and knowledge areas of ITIL Foundation.",
      },
      {
        icon: "workflow",
        title: "Practical learning approach",
        body: "Understand ITIL concepts through practical explanations, workplace examples and guided discussions.",
      },
      {
        icon: "monitor",
        title: "Flexible learning options",
        body: "Choose from classroom, virtual and hybrid training arrangements based on batch availability.",
      },
      {
        icon: "list-checks",
        title: "Examination preparation support",
        body: "Get guidance on the PeopleCert examination process, practice questions and certification preparation.",
      },
      {
        icon: "briefcase",
        title: "Professional development focus",
        body: "Build the knowledge required to understand IT Service Management and explore further professional qualifications.",
      },
      {
        icon: "headset",
        title: "Training support",
        body: "Get assistance with course enquiries, training schedules, registration and examination arrangements.",
      },
    ],
  },
  schedule: {
    eyebrow: "Batches",
    title: "Upcoming ITIL® Foundation Training Schedule",
    lead: "View upcoming batches and reserve your place. Register your interest to enquire about the next available dates.",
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
    title: "ITIL Foundation Course Highlights",
    items: [
      {
        icon: "badge-check",
        title: "Official certification prep",
        body: "Official ITIL Foundation (Version 5) certification preparation",
      },
      { icon: "clock", title: "Course duration", body: "2 days of instructor-led training (16 hours)" },
      {
        icon: "monitor",
        title: "Learning modes",
        body: "Classroom, virtual and hybrid learning options",
      },
      {
        icon: "briefcase",
        title: "Practical learning",
        body: "Practical explanations and real-world examples",
      },
      {
        icon: "list-checks",
        title: "Exam preparation",
        body: "Examination preparation and practice questions",
      },
      {
        icon: "ticket",
        title: "PeopleCert support",
        body: "PeopleCert examination voucher and booking support",
      },
      {
        icon: "award",
        title: "Listed course fee",
        body: "Course fee: ₹30,000 + applicable taxes",
      },
      {
        icon: "route",
        title: "Certification pathway",
        body: "Foundation for advanced ITIL (Version 5) qualifications",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Frequently Asked Questions About ITIL Foundation (Version 5)",
    items: [
      {
        question: "What is ITIL Foundation (Version 5)?",
        answer:
          "ITIL Foundation (Version 5) is an entry-level certification that introduces the fundamental concepts, principles, practices and models of the latest ITIL framework. It focuses on digital product and service management, value creation and continual improvement.",
      },
      {
        question: "What is ITIL 5 Foundation?",
        answer:
          "ITIL 5 Foundation is a commonly used shortened search phrase for ITIL Foundation (Version 5), the official qualification name. It introduces the core concepts required to understand and apply the ITIL framework.",
      },
      {
        question: "What is the ITIL V5 certification?",
        answer:
          "ITIL V5 certification refers to the certification pathway associated with ITIL (Version 5). The Foundation qualification is the starting point for professionals who want to establish their knowledge of digital product and service management.",
      },
      {
        question: "What is the difference between ITIL 4 and ITIL Version 5?",
        answer:
          "ITIL Version 5 builds on the core concepts of ITIL 4 while evolving the framework to address modern digital product and service management, AI-enabled environments and connected product and service lifecycles.",
      },
      {
        question: "Who can take the ITIL Foundation certification?",
        answer:
          "IT professionals, service desk employees, support teams, operations professionals, project managers, business analysts, DevOps practitioners and beginners interested in IT Service Management can take the Foundation certification.",
      },
      {
        question: "Are there any prerequisites for ITIL Foundation Version 5?",
        answer:
          "No previous ITIL qualification or specific academic qualification is required for ITIL Foundation (Version 5). PeopleCert also permits candidates to prepare through self-study; formal training is not mandatory for this Foundation examination.",
      },
      {
        question: "What is the ITIL 5 Foundation exam format?",
        answer:
          "The ITIL Foundation (Version 5) examination consists of 40 multiple-choice questions. Candidates have 60 minutes to complete the closed-book exam and need to score at least 65% to pass.",
      },
      {
        question: "How long does ITIL Foundation training take?",
        answer:
          "The KOMBAN ITIL Foundation training programme is conducted over two days, covering 16 hours of instructor-led learning.",
      },
      {
        question: "Is the PeopleCert examination included in the ITIL Foundation course fee?",
        answer:
          "KOMBAN provides examination voucher and booking support. Contact the team to confirm whether the voucher is included in the quoted fee for your selected training batch.",
      },
      {
        question: "What is the ITIL Foundation certification validity?",
        answer:
          "PeopleCert provides certification renewal options under its current certification renewal policy. Candidates should refer to the official PeopleCert guidance for the applicable renewal requirements.",
      },
      {
        question: "What are the benefits of ITIL Foundation certification?",
        answer:
          "The certification helps professionals understand IT Service Management, digital product management, service delivery, value creation and continual improvement. It can also support professional development in technology and service management roles.",
      },
      {
        question: "Can I attend ITIL Foundation training online?",
        answer:
          "Yes. KOMBAN offers instructor-led virtual training, allowing professionals to participate remotely. Classroom and hybrid training options are also available based on batch arrangements.",
      },
      {
        question: "What is the next certification after ITIL Foundation Version 5?",
        answer:
          "After completing ITIL Foundation, candidates can explore the available higher-level ITIL (Version 5) qualifications based on their professional interests and career goals.",
      },
      {
        question: "How can I enrol in ITIL Foundation training with KOMBAN?",
        answer:
          "You can register your interest through the KOMBAN website or contact the training team to enquire about fees, upcoming batches, training formats and examination arrangements.",
      },
    ],
  },
  reviews: {
    eyebrow: "Learner reviews",
    title: "What Our Learners Say About ITIL Training",
    lead: "Explore feedback from professionals who have attended ITIL Foundation and ITIL Version 5 training with KOMBAN. Read about their experiences with the training sessions, course explanations, examination preparation, and guidance provided by the trainers.",
    prevLabel: "Previous review",
    nextLabel: "Next review",
    pauseLabel: "Pause reviews",
    playLabel: "Play reviews",
  },
  cta: {
    eyebrow: "Start your certification journey",
    title: "Start Your ITIL Certification Journey with KOMBAN",
    lead: "Develop a strong understanding of modern IT Service Management with ITIL Foundation (Version 5) training. Learn the fundamental ITIL concepts, understand digital product and service management, and prepare for the official PeopleCert certification examination with structured instructor-led training.",
    points: [
      "2 days · 16 hours",
      "Classroom, virtual and hybrid",
      "PeopleCert ITIL Foundation (Version 5)",
    ],
    registerLabel: "Register now",
    callLabel: "Call now",
    phone: "+91 9342202291",
  },
  enquiry: {
    eyebrow: "Register your interest",
    title: "ITIL® Foundation (Version 5)",
    priceNote: "+ taxes · Exam voucher & booking support",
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
