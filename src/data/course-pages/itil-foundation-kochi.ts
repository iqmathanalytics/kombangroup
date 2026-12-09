import type { CourseDetailContent } from "@/data/course-pages/types";

export const itilFoundationKochiPage: CourseDetailContent = {
  slug: "itil-foundation-kochi",
  catalogSlug: "itil-foundation",
  registerTitle: "ITIL® Foundation (Version 5)",
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Trainings", href: "/#exam-training" },
    { label: "IT Service Management", href: "/#exam-training" },
    { label: "ITIL® Foundation Kochi" },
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
    title: "ITIL® Foundation (Version 5) Training in Kochi",
    headline:
      "Build practical IT Service Management skills with ITIL® Foundation (Version 5) training in Kochi.",
    lead: "Instructor-led ITIL V5 training for Kochi professionals, with live online sessions, client-premises classroom options on demand, and PeopleCert exam preparation support.",
    facts: [
      { icon: "clock", label: "2 days · 16 hours" },
      { icon: "monitor", label: "Online · Classroom on demand · Hybrid" },
      { icon: "ticket", label: "PeopleCert exam voucher included" },
      { icon: "user-check", label: "No prerequisites" },
    ],
    primaryCtaLabel: "Register now",
    secondaryCta: { label: "View syllabus", href: "#syllabus" },
  },
  overview: {
    eyebrow: "Overview",
    title: "ITIL® Foundation (Version 5) Training in Kochi",
    highlight:
      "ITIL training in Kochi is designed to help professionals understand the best practices for managing IT services, improving business operations, and delivering better customer experiences. The training covers essential ITIL concepts, service management principles, key processes, and practical approaches that help organisations align IT services with business goals.",
    paragraphs: [
      "ITIL Foundation training in Kochi is suitable for IT professionals, fresh graduates, project managers, service desk executives, team leaders, and anyone looking to build a career in IT service management. Professionals in Kochi can enrol through KOMBAN and choose a schedule that fits their work commitments — including classroom sessions, live online instructor-led training, or hybrid arrangements.",
      "An ITIL course in Kochi also helps learners prepare for the certification examination through expert guidance, practice questions, mock tests, and a clear understanding of the exam pattern. With ITIL V5 training, learners explore updated approaches to modern digital service management and stay prepared for evolving industry requirements.",
      "The ITIL Foundation (Version 5) course in Kochi helps professionals understand how modern IT services and digital products are planned, managed and improved. ITIL Version 5 is designed for today's technology-driven workplaces, where businesses depend on digital platforms, cloud services, automation and artificial intelligence (AI) to deliver better customer experiences.",
      "The course introduces the fundamentals of IT Service Management (ITSM) and explains how organisations can manage their IT operations more effectively. It focuses not only on resolving technical issues but also on delivering reliable services, improving business performance and creating value for customers. KOMBAN delivers structured, instructor-led sessions with practical workplace examples and exam-focused preparation.",
    ],
  },
  location: {
    eyebrow: "Location",
    title: "ITIL Training Options for Professionals in Kochi",
    lead: "KOMBAN Consulting provides ITIL Foundation Version 5 training for professionals and organisations based in Kochi who want to develop their IT Service Management knowledge and earn the PeopleCert ITIL Foundation certification.",
    options: [
      {
        icon: "monitor",
        title: "ITIL Online Training for Kochi Professionals",
        body: "Professionals in Kochi can attend live instructor-led ITIL Foundation training remotely. Sessions cover the ITIL framework, key concepts, guiding principles, management practices and examination preparation. View upcoming batches on the training calendar.",
      },
      {
        icon: "building",
        title: "ITIL Classroom Training in Kochi",
        body: "Classroom trainings are available in Kochi at the client office premises on demand, subject to batch size, trainer availability and schedule confirmation.",
      },
    ],
    paragraphs: [
      "Hybrid arrangements can also be discussed based on team convenience. Contact our team to confirm the available training arrangement before registration.",
    ],
    notes: [
      "Course duration: 2 days (16 hours)",
      "Training format: Live online by default. Classroom at client premises and hybrid arrangements are subject to confirmation.",
    ],
  },
  whatIs: {
    eyebrow: "The certification",
    title: "What Is ITIL Foundation (Version 5) Certification?",
    lead: "ITIL Foundation (Version 5) is an entry-level professional certification that introduces the latest ITIL framework and its approach to digital product and service management. It helps learners understand how organisations can create, deliver and improve IT-enabled products and services to meet business and customer needs.",
    acronym: [
      { key: "I", rest: "nformation" },
      { key: "T", rest: "echnology" },
      { key: "I", rest: "nfrastructure" },
      { key: "L", rest: "ibrary" },
    ],
    acronymSuffix: "",
    acronymCaption:
      "ITIL originally stands for Information Technology Infrastructure Library. Today, ITIL is the name of a widely recognised framework for IT Service Management.",
    cards: [
      {
        icon: "workflow",
        title: "What is the ITIL framework?",
        body: "The ITIL framework is a collection of practical guidance, principles, concepts and management practices that organisations can use to manage their IT services effectively. It helps teams establish consistent working methods, manage risks, improve service performance and deliver better outcomes — for example, managing incidents, handling service requests and reducing repeated technical problems.",
      },
      {
        icon: "badge-check",
        title: "The certification",
        body: "ITIL Foundation (Version 5) confirms that a candidate understands the essential concepts, principles, practices and terminology of the latest ITIL framework. PeopleCert is the official examination and certification body.",
      },
      {
        icon: "compass",
        title: "Why Foundation is the starting point",
        body: "Foundation introduces the essential knowledge required to understand the wider ITIL framework. It gives learners a common understanding of service management concepts before they explore more specialised ITIL learning and certification options.",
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
        body: "Understand the fundamentals of ITIL (Version 5) and IT Service Management",
      },
      {
        tag: "Digital products",
        body: "Learn how digital products and services are planned, managed and improved",
      },
      {
        tag: "Value creation",
        body: "Explore value creation, service delivery and modern digital environments",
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
    lead: "Topics covered across the two-day ITIL Foundation (Version 5) programme. This syllabus reflects Version 5 guidance for modern digital product and service management.",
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
    title: "Who Should Attend ITIL Foundation Training in Kochi?",
    lead: "The ITIL Foundation course in Kochi is suitable for anyone who wants to understand how IT services are managed and improved in a business environment. It is especially useful for professionals working in IT, technology and service-related roles.",
    items: [
      {
        icon: "graduation-cap",
        label: "IT professionals who want to improve their IT Service Management knowledge",
      },
      {
        icon: "headset",
        label: "Service desk and technical support professionals handling requests and issues",
      },
      {
        icon: "users",
        label: "IT operations teams maintaining infrastructure, applications and daily services",
      },
      {
        icon: "briefcase",
        label: "Project managers aligning IT services with business objectives",
      },
      {
        icon: "layers",
        label: "Business analysts improving processes and service delivery",
      },
      {
        icon: "workflow",
        label: "DevOps practitioners supporting collaboration, automation and continuous delivery",
      },
      {
        icon: "target",
        label: "Product owners managing digital products that deliver customer value",
      },
      {
        icon: "route",
        label: "Beginners starting a career in IT Service Management — no prior IT experience required",
      },
    ],
  },
  eligibility: {
    eyebrow: "Eligibility",
    title: "ITIL Foundation Certification Eligibility and Prerequisites",
    body: "One of the advantages of ITIL Foundation (Version 5) is that it is open to both experienced professionals and beginners. You do not need a specific educational qualification, previous IT work experience or an earlier ITIL certification to take the Foundation examination. The regular Foundation course covers the complete ITIL Version 5 syllabus. The Bridge course is designed for eligible ITIL 4-certified professionals who want to learn the changes introduced in Version 5 without repeating the entire Foundation syllabus — and has separate eligibility requirements.",
    facts: [
      "Previous IT experience is not mandatory",
      "No earlier ITIL qualification required for full Foundation",
      "Open to students, fresh graduates and working professionals",
      "Bridge route has separate PeopleCert eligibility rules",
    ],
  },
  delivery: {
    eyebrow: "Duration & delivery",
    title: "ITIL Foundation Training Options in Kochi",
    lead: "KOMBAN delivers ITIL Foundation training through structured, instructor-led sessions. Training is available online, as classroom sessions at the client office on demand, and in hybrid formats subject to confirmation.",
    stats: [
      { value: 2, unit: "Days" },
      { value: 16, unit: "Hours" },
    ],
    options: [
      {
        icon: "monitor",
        title: "ITIL Online Training for Kochi Professionals",
        body: "Join instructor-led online ITIL Foundation sessions from Kochi. Check the training calendar for upcoming weekday and weekend batches.",
      },
      {
        icon: "building",
        title: "ITIL Classroom Training in Kochi",
        body: "Classroom trainings are available in Kochi in the client office premises on demand, subject to batch size, trainer availability and schedule confirmation.",
        ctaLabel: "Enquire about classroom training",
      },
      {
        icon: "shuffle",
        title: "Hybrid ITIL Training",
        body: "Hybrid arrangements combining online and in-person learning can be discussed based on team convenience and availability.",
        ctaLabel: "Enquire about hybrid training",
      },
    ],
    notes: [
      "Course duration: 2 days (16 hours)",
      "Training modes: Live online, classroom at client premises on demand, and hybrid arrangements subject to confirmation.",
    ],
  },
  exam: {
    eyebrow: "Examination",
    title: "ITIL Foundation Examination and Preparation",
    lead: "The ITIL Foundation (Version 5) certification exam is conducted by PeopleCert, the official examination and certification body for ITIL. The exam checks whether candidates understand the key ITIL concepts and can recognise how they apply in real workplace situations.",
    stats: [
      { value: 40, label: "Multiple-choice questions" },
      { value: 60, suffix: " min", label: "Examination duration" },
      { value: 65, suffix: "%", label: "Passing score (26 of 40)" },
    ],
    tableCaption: "ITIL Foundation examination information",
    columns: ["Exam details", "Information"],
    rows: [
      { label: "Examination provider", value: "PeopleCert" },
      { label: "Number of questions", value: "40" },
      { label: "Question format", value: "Multiple-choice questions (MCQs)" },
      { label: "Examination duration", value: "60 minutes" },
      { label: "Passing score", value: "65% (26 correct answers)" },
      { label: "Exam type", value: "Closed-book" },
      { label: "Negative marking", value: "No" },
      { label: "Examination language", value: "English and other available languages" },
    ],
    notes: [
      {
        icon: "ticket",
        title: "Examination voucher",
        body: "Candidates need a valid PeopleCert examination voucher to book their certification exam. The current course fee includes the official PeopleCert exam voucher along with study materials. Confirm voucher details, validity and exam booking arrangements with KOMBAN before enrolling.",
      },
      {
        icon: "list-checks",
        title: "Preparation and practice support",
        body: "During training, learners focus on understanding ITIL concepts, reviewing important terminology and practising sample questions. Mock examinations help candidates become familiar with the question format, improve time management and identify topics that need more attention.",
      },
    ],
  },
  fees: {
    eyebrow: "Investment",
    title: "ITIL Foundation Training Fees in Kochi",
    priceLabel: "Course fee",
    taxNote: "+ 18% GST",
    priceFallback: "₹32,000 + 18% GST — contact us to confirm",
    includesLabel: "Included in the fee",
    includes: [
      "16 hours of instructor-led training",
      "Study materials",
      "Official PeopleCert examination voucher",
      "Online or offline training as per available batches",
    ],
    ctaLabel: "Register now",
  },
  why: {
    eyebrow: "Why KOMBAN",
    title: "Why Choose KOMBAN for ITIL Foundation Training?",
    items: [
      {
        icon: "book-open",
        title: "Structured instructor-led training",
        body: "Learn ITIL concepts through well-organised sessions with clear explanations and practical examples.",
      },
      {
        icon: "award",
        title: "Experienced trainers",
        body: "Get guidance from trainers with relevant IT Service Management knowledge and industry experience.",
      },
      {
        icon: "list-checks",
        title: "Examination preparation",
        body: "Prepare for the PeopleCert certification exam with practice questions and exam-focused guidance.",
      },
      {
        icon: "headset",
        title: "Course support",
        body: "Get assistance with learning materials, doubts and exam-related queries.",
      },
      {
        icon: "monitor",
        title: "Flexible learning options",
        body: "Choose classroom, virtual or hybrid training based on your schedule.",
      },
      {
        icon: "users",
        title: "Registration assistance",
        body: "Get guidance with course enrolment, examination vouchers and certification booking.",
      },
    ],
  },
  schedule: {
    eyebrow: "Batches",
    title: "Upcoming ITIL Foundation Training Batches",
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
    title: "ITIL Foundation Training in Kochi — Highlights",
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
        body: "Live online, classroom at client premises on demand, and hybrid options",
      },
      {
        icon: "book-open",
        title: "Course inclusions",
        body: "Study materials and official PeopleCert examination voucher",
      },
      {
        icon: "building",
        title: "Classroom in Kochi",
        body: "On-demand classroom training at the client office premises",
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
    title: "Frequently Asked Questions About ITIL Foundation Training in Kochi",
    items: [
      {
        question: "What is ITIL Foundation certification?",
        answer:
          "ITIL Foundation is an entry-level certification that introduces the key concepts, principles and practices of IT Service Management. It helps professionals understand how to manage digital products and services effectively.",
      },
      {
        question: "Who can join the ITIL Foundation course in Kochi?",
        answer:
          "IT professionals, service desk executives, IT support teams, project managers, business analysts, DevOps practitioners and beginners interested in IT Service Management can join this course.",
      },
      {
        question: "Do I need previous IT experience to take ITIL Foundation certification?",
        answer:
          "No, previous IT experience is not mandatory. Beginners and fresh graduates can also enrol and learn the fundamentals of IT Service Management.",
      },
      {
        question: "How long does ITIL Foundation training take?",
        answer:
          "The training generally takes 2 days (16 hours). The exact schedule may vary depending on the selected training format and batch.",
      },
      {
        question: "What is the passing score for the ITIL Foundation exam?",
        answer:
          "The ITIL Foundation examination consists of 40 multiple-choice questions. Candidates need to score at least 65%, which means answering 26 questions correctly, to pass.",
      },
      {
        question: "Is ITIL Foundation certification useful for career growth?",
        answer:
          "Yes. ITIL Foundation helps professionals develop service management knowledge that is useful in IT support, service delivery, IT operations, project management and digital product management roles.",
      },
      {
        question: "Does KOMBAN provide online ITIL Foundation training in Kochi?",
        answer:
          "Yes. KOMBAN offers flexible learning options, including classroom as per client request, virtual and hybrid training. Learners can also get guidance with exam preparation, study materials and certification registration.",
      },
      {
        question: "How much does ITIL Foundation training cost in Kochi?",
        answer:
          "The current listed fee is ₹32,000 plus 18% GST. The fee includes a 16-hour training programme, study materials and the official PeopleCert examination voucher. Contact KOMBAN to confirm the latest batch pricing.",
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
    title: "Register for ITIL Foundation Version 5 Training in Kochi",
    lead: "Enquire about the course, fees, batch availability and training arrangements. Get started with instructor-led ITIL Foundation (Version 5) training and PeopleCert examination support.",
    points: ["2 days · 16 hours", "₹32,000 + GST", "Online · Classroom on demand · Hybrid"],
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
    modes: ["Online", "Classroom / Client premises", "Hybrid"],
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
