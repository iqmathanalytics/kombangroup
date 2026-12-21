import type { CourseDetailContent } from "@/data/course-pages/types";

export const prince2FoundationPage: CourseDetailContent = {
  slug: "prince2-foundation",
  registerTitle: "PRINCE2® Foundation (Version 7)",
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Trainings", href: "/#exam-training" },
    { label: "Project Management", href: "/#exam-training" },
    { label: "PRINCE2® Foundation" },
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
    title: "PRINCE2 Foundation Certification Training (Version 7)",
    headline:
      "Build a strong understanding of structured project management",
    lead: "Build a strong understanding of structured project management with PRINCE2 Foundation certification training at KOMBAN. Learn how to plan, organise, monitor and manage projects using the PRINCE2 Project Management methodology.",
    facts: [
      { icon: "clock", label: "2 days · 16 hours" },
      { icon: "monitor", label: "Classroom · Virtual · Hybrid" },
      { icon: "list-checks", label: "Practice questions and mock exams" },
      { icon: "user-check", label: "No prerequisites" },
    ],
    primaryCtaLabel: "Register now",
    secondaryCta: { label: "View syllabus", href: "#syllabus" },
  },
  overview: {
    eyebrow: "Overview",
    title: "PRINCE2 Foundation Certification Training (Version 7)",
    highlight:
      "The PRINCE2 Project Management Foundation (Version 7) certification introduces the seven principles, seven practices and seven processes that provide a structured approach to successful project delivery.",
    paragraphs: [
      "The course also covers project governance, people management, communication, sustainability, and digital and data management.",
      "Whether you are starting a career in project management or looking to formalise your existing knowledge, KOMBAN's instructor-led training helps you understand the PRINCE2 methodology and prepare for the PeopleCert Foundation examination.",
    ],
  },
  whatIs: {
    eyebrow: "The certification",
    title: "Overview: What Is PRINCE2 Foundation Certification?",
    lead: "PRINCE2 Foundation is the entry-level certification in the PRINCE2 Project Management framework. It introduces a structured, process-based approach to managing projects and helps professionals understand how projects are planned, organised, monitored and delivered in line with business objectives.",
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
        title: "What it covers",
        body: "The PRINCE2 Foundation certification covers the seven principles, seven practices and seven processes of the methodology. It also explains how project roles, responsibilities, stakeholder relationships and governance arrangements contribute to successful project delivery.",
      },
      {
        icon: "badge-check",
        title: "Version 7 focus",
        body: "The Version 7 framework places additional emphasis on people, communication, sustainability, and digital and data management. It also explains how PRINCE2 can be tailored to different project sizes, complexities and business environments.",
      },
      {
        icon: "compass",
        title: "What you build",
        body: "By completing this course, learners develop a foundation for contributing to project teams, supporting project activities and progressing towards more advanced project management responsibilities.",
      },
    ],
  },
  learn: {
    eyebrow: "Learning outcomes",
    title: "What Will You Learn in PRINCE2 Foundation Training?",
    lead: "The PRINCE2 Foundation course introduces the main concepts and elements of the project management methodology.",
    items: [
      {
        tag: "PRINCE2 principles",
        body: "Understand the seven principles that guide project management decisions and actions.",
      },
      {
        tag: "PRINCE2 practices",
        body: "Learn about the seven practices covering business case, organising, plans, quality, risk, issues and progress.",
      },
      {
        tag: "PRINCE2 processes",
        body: "Understand the seven processes involved in managing a project from starting up to closing.",
      },
      {
        tag: "Project governance",
        body: "Understand project roles, responsibilities, reporting structures and stakeholder relationships.",
      },
      {
        tag: "Planning and control",
        body: "Learn how project activities, resources, risks, quality and progress are managed.",
      },
      {
        tag: "People management",
        body: "Understand the importance of leadership, communication, collaboration and stakeholder engagement in project environments.",
      },
      {
        tag: "Sustainability",
        body: "Explore how sustainability considerations can be incorporated into project management.",
      },
      {
        tag: "Digital and data management",
        body: "Understand the role of digital tools and data in supporting project activities and decisions.",
      },
      {
        tag: "Tailoring PRINCE2",
        body: "Learn how PRINCE2 can be adapted to different project sizes, complexities and organisational contexts.",
      },
    ],
  },
  syllabus: {
    eyebrow: "Curriculum",
    title: "PRINCE2 Foundation Course Syllabus",
    lead: "The KOMBAN instructor-led training programme covers the following topics.",
    moduleLabel: "Module",
    topics: [
      "Introduction to Project Management and PRINCE2",
      "Key Concepts, Project Characteristics and Project Context",
      "The Seven PRINCE2 Project Management Principles",
      "People, Leadership, Stakeholder Engagement and Communication",
      "The Seven PRINCE2 Project Management Practices",
      "Business Case and Organising",
      "Plans and Quality Management",
      "Risk, Issues and Progress Management",
      "The Seven PRINCE2 Project Management Processes",
      "Project Governance, Roles and Responsibilities",
      "Sustainability, Digital and Data Management",
      "Tailoring PRINCE2 and Exam Preparation",
    ],
  },
  audience: {
    eyebrow: "Audience",
    title: "Who Should Attend PRINCE2 Foundation Training?",
    lead: "PRINCE2 Foundation training is suitable for professionals who want to understand structured project management and contribute effectively to project delivery.",
    items: [
      {
        icon: "graduation-cap",
        label: "Professionals starting a career in project management",
      },
      {
        icon: "briefcase",
        label: "Aspiring project managers and project coordinators",
      },
      {
        icon: "workflow",
        label: "Project support officers and PMO team members",
      },
      {
        icon: "headset",
        label: "Business analysts and change management professionals",
      },
      {
        icon: "users",
        label: "Team leaders and professionals involved in project delivery",
      },
      {
        icon: "building",
        label: "Functional managers and operational professionals working on projects",
      },
      {
        icon: "target",
        label: "Professionals seeking a structured understanding of project management",
      },
      {
        icon: "route",
        label: "Individuals planning to progress to PRINCE2 Practitioner",
      },
    ],
  },
  eligibility: {
    eyebrow: "Eligibility",
    title: "PRINCE2 Foundation Eligibility and Prerequisites",
    body: "There is no previous PRINCE2 certification required to take the PRINCE2 Project Management Foundation (Version 7) examination. The Foundation qualification is an entry-level certification suitable for people beginning their project management learning journey, as well as professionals who want to formalise their existing knowledge. A specific academic degree or previous project management certification is not required for the Foundation examination.",
    facts: [
      "No previous PRINCE2 certification required",
      "Entry-level certification",
      "No specific academic degree required",
      "No previous project management certification required",
    ],
  },
  delivery: {
    eyebrow: "Duration & delivery",
    title: "PRINCE2 Foundation Training Duration and Delivery Options",
    lead: "KOMBAN offers a 2-day (16-hour) instructor-led PRINCE2 Foundation training programme. Participants can select a suitable learning format based on their schedule and requirements.",
    stats: [
      { value: 2, unit: "Days" },
      { value: 16, unit: "Hours" },
    ],
    options: [
      {
        icon: "building",
        title: "Instructor-led classroom training",
        body: "Attend classroom sessions with structured explanations of PRINCE2 principles, practices and processes. Contact KOMBAN to confirm available classroom locations and batch schedules.",
        ctaLabel: "Enquire about classroom training",
      },
      {
        icon: "monitor",
        title: "Virtual training",
        body: "Attend live online PRINCE2 Foundation training from your location. Meeting access details are shared after enrolment.",
      },
      {
        icon: "shuffle",
        title: "Hybrid training",
        body: "A hybrid learning option is available based on training requirements and participant availability.",
        ctaLabel: "Enquire about hybrid training",
      },
    ],
  },
  exam: {
    eyebrow: "Examination",
    title: "PRINCE2 Foundation Exam Details",
    lead: "The PRINCE2 Project Management Foundation (Version 7) examination is administered by PeopleCert. Candidates must answer at least 36 questions correctly to achieve the 60% passing score. The examination is closed-book, so candidates should prepare by understanding the PRINCE2 concepts, principles, practices and processes.",
    stats: [
      { value: 60, label: "Multiple-choice questions" },
      { value: 60, suffix: " min", label: "Examination duration" },
      { value: 60, suffix: "%", label: "Passing score (36 of 60)" },
    ],
    tableCaption: "PRINCE2 Foundation examination information",
    columns: ["Examination detail", "Information"],
    rows: [
      {
        label: "Certification",
        value: "PRINCE2 Project Management Foundation (Version 7)",
      },
      { label: "Examination provider", value: "PeopleCert" },
      { label: "Examination format", value: "Multiple-choice questions" },
      { label: "Number of questions", value: "60" },
      { label: "Examination duration", value: "60 minutes" },
      { label: "Passing score", value: "36 out of 60 (60%)" },
      { label: "Exam type", value: "Closed-book" },
      {
        label: "Prerequisite",
        value: "No previous PRINCE2 qualification required",
      },
    ],
    notes: [
      {
        icon: "ticket",
        title: "Examination voucher",
        body: "For information about examination voucher inclusion, official learning materials and the complete course package, contact the KOMBAN team before enrolment.",
      },
      {
        icon: "shield-check",
        title: "Certification renewal",
        body: "PeopleCert certifications follow a three-year renewal cycle. Available renewal options include logging 60 CPD points over three years through PeopleCert Plus or passing another examination within the same product suite before the renewal date.",
      },
    ],
  },
  fees: {
    eyebrow: "Investment",
    title: "PRINCE2 Foundation Certification Course Fees",
    priceLabel: "Course fee",
    taxNote: "+ applicable taxes",
    priceFallback: "₹30,000 + applicable taxes — contact us to confirm",
    includesLabel: "Package details",
    includes: [
      "2 days (16 hours) of instructor-led training",
      "Practice questions and mock examination preparation",
      "Foundation-level project management knowledge",
      "Confirm examination voucher inclusion and learning materials before enrolment",
      "Classroom, virtual and hybrid delivery options",
    ],
    ctaLabel: "Register now",
  },
  why: {
    eyebrow: "Why this certification",
    title: "Why Take the PRINCE2 Foundation Certification?",
    lead: "PRINCE2 Foundation helps professionals understand a structured approach to planning, managing and delivering projects.",
    items: [
      {
        icon: "award",
        title: "Globally recognised certification",
        body: "Earn a project management credential through PeopleCert's official PRINCE2 certification scheme.",
      },
      {
        icon: "workflow",
        title: "Structured project management knowledge",
        body: "Understand a consistent methodology for organising, planning and controlling projects.",
      },
      {
        icon: "briefcase",
        title: "Career development",
        body: "Build foundational knowledge relevant to project coordination, project support, business analysis and project management roles.",
      },
      {
        icon: "shield-check",
        title: "Better project governance",
        body: "Learn how responsibilities, reporting, risk management and progress controls support project delivery.",
      },
      {
        icon: "target",
        title: "Practical understanding",
        body: "Develop knowledge of how project management principles, practices and processes work together.",
      },
      {
        icon: "route",
        title: "Progression to Practitioner",
        body: "Establish the knowledge required to pursue PRINCE2 Practitioner, subject to its eligibility requirements.",
      },
    ],
  },
  schedule: {
    eyebrow: "Batches",
    title: "Upcoming PRINCE2 Foundation Training Schedule",
    lead: "Contact the team to enquire about upcoming batches and enrolment details. Explore the KOMBAN training calendar for available dates, timings and delivery formats.",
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
      "New batches are being scheduled. Enquire about upcoming batches and enrolment details.",
    calendarLink: {
      label: "View full training calendar",
      href: "/training-calendar",
    },
    timezoneNote: "Times shown in IST (Asia/Kolkata).",
  },
  features: {
    eyebrow: "Preparation",
    title: "How KOMBAN Prepares You for the PRINCE2 Foundation Exam",
    lead: "KOMBAN's training programme combines structured instruction with examination-focused learning.",
    items: [
      {
        icon: "headset",
        title: "Structured instructor-led sessions",
        body: "Understand the key PRINCE2 principles, practices and processes.",
      },
      {
        icon: "book-open",
        title: "Clear concept explanations",
        body: "Learn the methodology and its important project management terminology.",
      },
      {
        icon: "workflow",
        title: "Practical project scenarios",
        body: "Understand how PRINCE2 concepts apply in project environments.",
      },
      {
        icon: "list-checks",
        title: "Practice questions",
        body: "Review your understanding and become familiar with the examination question format.",
      },
      {
        icon: "target",
        title: "Mock examination preparation",
        body: "Identify knowledge gaps and revise important topics before the exam.",
      },
      {
        icon: "route",
        title: "Practitioner progression guidance",
        body: "Understand the next steps for advancing to PRINCE2 Practitioner.",
      },
      {
        icon: "clock",
        title: "Course duration",
        body: "2 days (16 hours) of instructor-led training",
      },
      {
        icon: "award",
        title: "Certification",
        body: "PRINCE2 Project Management Foundation (Version 7)",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Frequently Asked Questions About PRINCE2 Foundation Certification",
    items: [
      {
        question: "What is PRINCE2 Foundation certification?",
        answer:
          "PRINCE2 Foundation is an entry-level project management certification that introduces the principles, practices and processes of the PRINCE2 methodology. It helps professionals understand how projects are organised, planned, monitored and controlled.",
      },
      {
        question: "What is the PRINCE2 Foundation exam format?",
        answer:
          "The PeopleCert PRINCE2 Foundation (Version 7) examination consists of 60 multiple-choice questions. Candidates have 60 minutes to complete the closed-book examination.",
      },
      {
        question: "What is the passing score for the PRINCE2 Foundation exam?",
        answer:
          "Candidates must answer at least 36 out of 60 questions correctly to pass the examination. This represents a passing score of 60%.",
      },
      {
        question: "How can I prepare for the PRINCE2 Foundation exam?",
        answer:
          "You should review the PRINCE2 principles, practices, processes and key terminology. KOMBAN's training includes structured explanations, practice questions and mock examination preparation to help candidates revise the syllabus.",
      },
      {
        question:
          "Does the PRINCE2 Foundation exam include multiple-choice questions?",
        answer:
          "Yes. The Foundation examination consists of 60 multiple-choice questions covering the PRINCE2 Project Management methodology.",
      },
      {
        question: "What is included in the PRINCE2 Foundation syllabus?",
        answer:
          "The syllabus covers the seven PRINCE2 principles, seven practices and seven processes. It also addresses project management concepts, people, roles and responsibilities, communication, sustainability, digital and data management, and tailoring the methodology.",
      },
      {
        question:
          "How much does PRINCE2 Foundation certification training cost?",
        answer:
          "KOMBAN's current listed training fee is ₹30,000 + applicable taxes. Contact the team to confirm the current package and whether the PeopleCert exam voucher is included.",
      },
      {
        question: "Is PRINCE2 Foundation suitable for beginners?",
        answer:
          "Yes. PRINCE2 Foundation is an entry-level certification suitable for individuals starting their project management journey and professionals who want to build structured project management knowledge.",
      },
      {
        question:
          "Do I need previous project management experience to take PRINCE2 Foundation?",
        answer:
          "No previous PRINCE2 qualification or specific project management experience is required for the Foundation examination.",
      },
      {
        question:
          "What is the difference between PRINCE2 Foundation and Practitioner?",
        answer:
          "PRINCE2 Foundation focuses on understanding the methodology, including its principles, practices and processes. Practitioner focuses on applying and tailoring that knowledge to project scenarios. Candidates must meet PeopleCert's accepted prerequisite requirements before taking the Practitioner examination.",
      },
      {
        question: "Can I take PRINCE2 Foundation training online?",
        answer:
          "Yes. KOMBAN provides virtual training, along with classroom and hybrid delivery options based on availability.",
      },
      {
        question:
          "Can I study PRINCE2 Foundation through self-study or online courses?",
        answer:
          "Yes. Candidates can prepare through self-study or instructor-led training. PeopleCert offers self-study purchase options, while KOMBAN provides structured instructor-led sessions, practice questions and exam preparation support. A third-party learning course, including one purchased through an online learning platform, does not itself award the PeopleCert certification. Candidates must pass the official examination.",
      },
      {
        question: "Does PRINCE2 Foundation certification expire?",
        answer:
          "PeopleCert certifications follow a three-year renewal cycle. Available renewal options include logging 60 CPD points over three years through PeopleCert Plus or passing another examination within the same product suite before the renewal date.",
      },
      {
        question: "Can I progress from PRINCE2 Foundation to Practitioner?",
        answer:
          "Yes. PRINCE2 Foundation provides the knowledge base for further project management learning. You can progress to PRINCE2 Practitioner after meeting one of the accepted PeopleCert prerequisite qualifications.",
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
    title:
      "Build your project management knowledge with PRINCE2 Foundation certification training at KOMBAN.",
    lead: "Contact the team to enquire about upcoming batches and enrolment details.",
    points: [
      "2 days · 16 hours",
      "Practice questions and mock examination preparation",
      "Classroom, virtual and hybrid",
    ],
    registerLabel: "Register now",
    callLabel: "Call now",
    phone: "+91 9342202291",
  },
  enquiry: {
    eyebrow: "Register your interest",
    title: "PRINCE2® Foundation (Version 7)",
    priceNote: "+ applicable taxes · Confirm package inclusions",
    originalPriceLabel: "Original price",
    saveLabel: "Save",
    nextBatchLabel: "Next batch",
    modeLabel: "Preferred mode",
    modes: ["Virtual", "Classroom", "Hybrid"],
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
