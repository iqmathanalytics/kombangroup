import type { CourseDetailContent } from "@/data/course-pages/types";

export const prince2FoundationHyderabadPage: CourseDetailContent = {
  slug: "prince2-foundation-hyderabad",
  catalogSlug: "prince2-foundation",
  registerTitle: "PRINCE2® Foundation",
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Trainings", href: "/#exam-training" },
    { label: "Project Management", href: "/#exam-training" },
    { label: "PRINCE2® Foundation Hyderabad" },
  ],
  navLabel: "Course sections",
  nav: [
    { id: "overview", label: "Overview" },
    { id: "what-is", label: "What is PRINCE2" },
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
    eyebrow: "Project Management · Certification Training",
    title: "PRINCE2® Foundation Training in Hyderabad",
    headline: "Build a strong foundation in structured project management",
    lead: "Exam-ready training that takes you from project management fundamentals to official PeopleCert certification, equipping you with the knowledge to understand and contribute to successful projects.",
    facts: [
      { icon: "clock", label: "2 days · 16 hours" },
      { icon: "monitor", label: "Online · Classroom · Hybrid" },
      { icon: "ticket", label: "PeopleCert exam voucher included" },
      { icon: "user-check", label: "No prerequisites" },
    ],
    primaryCtaLabel: "Register now",
    secondaryCta: { label: "View syllabus", href: "#syllabus" },
  },
  overview: {
    eyebrow: "Overview",
    title: "PRINCE2® Foundation Training in Hyderabad",
    highlight:
      "Looking for PRINCE2® Foundation training in Hyderabad? KOMBAN offers structured PRINCE2® Foundation learning for professionals who want to understand project management principles, practices and processes while preparing for the PeopleCert certification examination.",
    paragraphs: [
      "The programme covers the essential PRINCE2® concepts and helps learners build a foundation for managing projects using a structured methodology. PRINCE2® Foundation is the entry-level certification in the PRINCE2® Project Management framework. It introduces a structured, process-based approach to managing projects, helping professionals understand how projects are planned, organised, monitored, and delivered in line with business objectives.",
      "Entry-level professionals, project managers, project coordinators, functional managers and business analysts can take this training and certification. At KOMBAN Consulting, we run PRINCE2® Foundation batches online and offline, as per client and candidate convenience.",
      "We train you in the PRINCE2® principles, practices, and processes, along with the importance of people, communication, sustainability, and digital and data management in modern projects, and help you prepare for and excel in your exam. Whether you are starting your project management career or looking to formalise your existing knowledge, this course provides a practical foundation for working effectively within a structured project environment.",
    ],
  },
  whatIs: {
    eyebrow: "The certification",
    title: "What Is PRINCE2® Foundation Certification?",
    lead: "PRINCE2® is a widely recognised project management method that helps organisations plan, manage, and complete projects in a structured way.",
    acronym: [
      { key: "P", rest: "rojects" },
      { key: "IN", rest: "" },
      { key: "C", rest: "ontrolled" },
      { key: "E", rest: "nvironments" },
    ],
    acronymSuffix: "2",
    acronymCaption: "PRINCE2 stands for Projects IN Controlled Environments.",
    cards: [
      {
        icon: "workflow",
        title: "The method",
        body: "PRINCE2® Project Management provides a clear approach to managing a project from start to finish. It defines roles and responsibilities, breaks the project into manageable stages, and helps teams keep track of progress, costs, and risks.",
      },
      {
        icon: "badge-check",
        title: "The certification",
        body: "PRINCE2® Foundation is an entry-level qualification that confirms your understanding of the PRINCE2® method. It validates your knowledge of its key principles, practices, processes, and terminology, and shows that you understand how PRINCE2® can be used to manage projects effectively.",
      },
      {
        icon: "compass",
        title: "In simple terms",
        body: "PRINCE2® Foundation helps you build a basic understanding of project management and how to manage projects in a more organised and controlled way.",
      },
    ],
  },
  learn: {
    eyebrow: "Learning outcomes",
    title: "What Will You Learn in PRINCE2® Foundation Training?",
    lead: "The major knowledge areas that help you understand and apply a structured approach to project management.",
    items: [
      {
        tag: "Principles",
        body: "The seven PRINCE2® principles and how they guide effective project management",
      },
      {
        tag: "Practices",
        body: "The PRINCE2® practices covering business case, organisation, plans, quality, risk, issues, and progress",
      },
      {
        tag: "Processes",
        body: "The seven PRINCE2® processes, from starting up a project to closing a project",
      },
      {
        tag: "Governance",
        body: "Project governance, roles, responsibilities, and stakeholder relationships",
      },
      {
        tag: "Control",
        body: "How to plan, monitor, and control project activities, resources, risks, and quality",
      },
      {
        tag: "People",
        body: "The importance of people, communication, sustainability, and digital and data management",
      },
      {
        tag: "Tailoring",
        body: "How PRINCE2® can be tailored to suit different project sizes, complexities, and business environments",
      },
    ],
  },
  syllabus: {
    eyebrow: "Curriculum",
    title: "PRINCE2® Foundation Course Syllabus",
    lead: "Topics covered across the two-day programme.",
    moduleLabel: "Module",
    topics: [
      "Introduction to Project Management and PRINCE2",
      "PRINCE2 Project Management Principles",
      "PRINCE2 Project Management People Element",
      "PRINCE2 Project Management Practices",
      "Business Case Practice",
      "Organizing Practice",
      "Plans Practice, Quality Practice",
      "Risk Practice, Issues Practice",
      "Progress Practice",
      "PRINCE2 Project Management Processes",
      "Project Performance and Sustainability",
      "Digital and Data Management",
      "Communication and Tailoring",
    ],
  },
  audience: {
    eyebrow: "Audience",
    title: "Who Should Attend PRINCE2® Foundation Training?",
    lead: "Useful for anyone who wants to develop a structured understanding of project management.",
    items: [
      { icon: "graduation-cap", label: "Professionals starting a career in project management" },
      { icon: "route", label: "Aspiring project managers and project coordinators" },
      { icon: "layers", label: "Project support officers and PMO team members" },
      { icon: "gauge", label: "Business analysts and change management professionals" },
      { icon: "users", label: "Team leaders and professionals involved in project delivery" },
      { icon: "building", label: "Functional managers and operational professionals working on projects" },
      { icon: "target", label: "Professionals seeking a structured understanding of project management" },
    ],
  },
  eligibility: {
    eyebrow: "Eligibility",
    title: "PRINCE2® Foundation Eligibility and Prerequisites",
    body: "There is no specific degree or educational qualification required to take the PRINCE2® Foundation certification. Previous project management experience is not mandatory, and both beginners and working professionals can take this certification.",
    facts: [
      "No specific degree or educational qualification required",
      "Previous project management experience is not mandatory",
      "Open to beginners and working professionals",
      "No prior certification prerequisite",
    ],
  },
  delivery: {
    eyebrow: "Duration & delivery",
    title: "PRINCE2® Foundation Training Duration and Delivery Options",
    lead: "The PRINCE2® Foundation programme is an extensive 2-day (16-hour) training programme. You can select an online or offline batch as per your convenience.",
    stats: [
      { value: 2, unit: "Days" },
      { value: 16, unit: "Hours" },
    ],
    options: [
      {
        icon: "monitor",
        title: "Instructor-Led Online Training",
        body: "For online training, you are given access to our live meeting links once you enrol for the training.",
      },
      {
        icon: "map-pin",
        title: "Classroom Training in Hyderabad",
        body: "Offline training takes place at our office premises in OMR, Kazhipattur, or at the client's office premises on request.",
      },
      {
        icon: "shuffle",
        title: "Hybrid Training",
        body: "A hybrid option is also available, combining online and offline sessions depending on the request and demand from the client.",
        ctaLabel: "Enquire about hybrid training",
      },
    ],
  },
  exam: {
    eyebrow: "Examination",
    title: "PRINCE2® Foundation Exam Details",
    stats: [
      { value: 60, label: "Multiple-choice questions" },
      { value: 60, suffix: " min", label: "Examination duration" },
      { value: 60, suffix: "%", label: "Passing score (36 of 60)" },
    ],
    tableCaption: "PRINCE2® Foundation examination information",
    columns: ["Exam detail", "Information"],
    rows: [
      { label: "Certification", value: "PRINCE2 Project Management Foundation" },
      { label: "Examination provider", value: "PeopleCert" },
      { label: "Examination format", value: "Multiple-choice questions" },
      { label: "Number of questions", value: "60" },
      { label: "Examination duration", value: "60 minutes" },
      { label: "Passing score", value: "36 out of 60 (60%)" },
      { label: "Open-book or closed-book", value: "Closed-book" },
      {
        label: "Prerequisite",
        value: "No previous PRINCE2 qualification required for Foundation",
      },
    ],
    notes: [
      {
        icon: "ticket",
        title: "Exam voucher included",
        body: "The programme cost includes both the training and the exam voucher.",
      },
      {
        icon: "shield-check",
        title: "Valid for 3 years",
        body: "PRINCE2® certification is valid for 3 years, and you can renew it by taking the exam.",
      },
    ],
  },
  fees: {
    eyebrow: "Investment",
    title: "PRINCE2® Foundation Course Fees in Hyderabad",
    priceLabel: "Course fee",
    taxNote: "+ taxes",
    priceFallback: "Contact us for the current course fee",
    includesLabel: "Included in the fee",
    includes: [
      "2-day (16-hour) instructor-led training",
      "PeopleCert PRINCE2® Foundation exam voucher",
      "Online, classroom or hybrid delivery",
    ],
    ctaLabel: "Register now",
  },
  why: {
    eyebrow: "Why KOMBAN",
    title: "Why Choose KOMBAN for PRINCE2® Training?",
    items: [
      {
        icon: "award",
        title: "Globally recognised",
        body: "Earn a project management credential awarded through PeopleCert's official certification scheme.",
      },
      {
        icon: "workflow",
        title: "Structured approach",
        body: "Understand a consistent methodology for planning, managing, and delivering projects.",
      },
      {
        icon: "briefcase",
        title: "Career-ready",
        body: "Build foundational knowledge relevant to project coordination, project support, business analysis, and project management roles.",
      },
      {
        icon: "list-checks",
        title: "Practical knowledge",
        body: "Learn how project governance, risk management, planning, and progress control support successful outcomes.",
      },
      {
        icon: "route",
        title: "Gateway to more",
        body: "Establish the foundation for progressing to PRINCE2® Practitioner and further project management development.",
      },
    ],
  },
  schedule: {
    eyebrow: "Batches",
    title: "Upcoming PRINCE2® Foundation Training Schedule",
    lead: "View upcoming batches and reserve your place.",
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
    title: "PRINCE2® Foundation Key Features",
    items: [
      { icon: "clock", title: "Course duration", body: "2 days (16 hours)" },
      { icon: "monitor", title: "Learning mode", body: "Online, classroom or hybrid" },
      { icon: "headset", title: "Instructor-led", body: "Live sessions with an instructor" },
      { icon: "book-open", title: "Course syllabus", body: "13 topics, from principles to tailoring" },
      { icon: "list-checks", title: "Exam preparation", body: "Focused preparation for the PeopleCert exam" },
      { icon: "ticket", title: "Exam voucher", body: "Included in the course fee" },
      { icon: "route", title: "Certification pathway", body: "Foundation for PRINCE2® Practitioner" },
      { icon: "users", title: "Enquiry support", body: "Talk to our team in Hyderabad" },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Frequently Asked Questions About PRINCE2® Foundation Training in Hyderabad",
    items: [
      {
        question: "How much does PRINCE2 Foundation training cost in Hyderabad?",
        answer:
          "KOMBAN Consulting, Hyderabad provides PRINCE2® Foundation training at ₹32,000 + taxes.",
      },
      {
        question: "Is PRINCE2 Foundation suitable for beginners?",
        answer:
          "Yes, it is completely suitable for freshers and entry-level professionals.",
      },
      {
        question: "What is the duration of PRINCE2 Foundation training?",
        answer: "It is a 2-day (16-hour) training programme.",
      },
      {
        question: "Is the PRINCE2 Foundation examination included in the course fee?",
        answer: "Yes, the programme cost includes both the training and the exam voucher.",
      },
      {
        question: "What is the passing score for the PRINCE2 Foundation exam?",
        answer: "The pass percentage is 60% (36 correct answers out of 60 questions).",
      },
      {
        question: "Can I attend PRINCE2 Foundation training online from Hyderabad?",
        answer:
          "Yes, KOMBAN Consulting, Hyderabad provides both online and offline training.",
      },
      {
        question: "Does PRINCE2 Foundation certification expire?",
        answer:
          "PRINCE2® certification is valid for 3 years, and you can renew it after 3 years by taking the exam.",
      },
      {
        question: "Where can I attend PRINCE2 Foundation classroom training in Hyderabad?",
        answer:
          "KOMBAN Consulting provides 2-day offline training at our office in Akshaya HQ, Kazhipattur, Hyderabad.",
      },
    ],
  },
  reviews: {
    eyebrow: "Learner reviews",
    title: "What Our Learners Say",
    lead: "Real feedback from professionals who trained and certified with our team.",
    prevLabel: "Previous review",
    nextLabel: "Next review",
    pauseLabel: "Pause reviews",
    playLabel: "Play reviews",
  },
  cta: {
    eyebrow: "Start your certification journey",
    title: "Looking for PRINCE2® Foundation Training in Hyderabad?",
    lead: "Get certified in just 2 days with live instructor-led training and the PeopleCert exam voucher included.",
    points: ["2 days · 16 hours", "Exam voucher included", "Online, classroom or hybrid"],
    registerLabel: "Register now",
    callLabel: "Call now",
    phone: "+91 9342202291",
  },
  enquiry: {
    eyebrow: "Register your interest",
    title: "PRINCE2® Foundation",
    priceNote: "+ taxes · Incl. exam voucher",
    originalPriceLabel: "Original price",
    saveLabel: "Save",
    nextBatchLabel: "Next batch",
    modeLabel: "Preferred mode",
    modes: ["Online", "Classroom (Hyderabad)", "Hybrid"],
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
