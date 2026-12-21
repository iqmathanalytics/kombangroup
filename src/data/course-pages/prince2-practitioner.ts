import type { CourseDetailContent } from "@/data/course-pages/types";

export const prince2PractitionerPage: CourseDetailContent = {
  slug: "prince2-practitioner",
  registerTitle: "PRINCE2® Practitioner (Version 7)",
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Trainings", href: "/#exam-training" },
    { label: "Project Management", href: "/#exam-training" },
    { label: "PRINCE2® Practitioner" },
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
    title: "PRINCE2 Practitioner Certification Training (Version 7)",
    headline:
      "Learn to apply and tailor the PRINCE2 Project Management methodology",
    lead: "Learn to apply and tailor the PRINCE2 Project Management methodology through PRINCE2 Practitioner certification training at KOMBAN. Develop practical project management skills, understand project governance and learn to apply PRINCE2 principles, practices and processes to different project environments.",
    facts: [
      { icon: "clock", label: "2 days · 16 hours" },
      { icon: "monitor", label: "Online · Classroom · Hybrid" },
      { icon: "ticket", label: "PeopleCert examination support" },
      { icon: "user-check", label: "Eligible prerequisite required" },
    ],
    primaryCtaLabel: "Register now",
    secondaryCta: { label: "View syllabus", href: "#syllabus" },
  },
  overview: {
    eyebrow: "Overview",
    title: "PRINCE2 Practitioner Certification Training (Version 7)",
    highlight:
      "This advanced-level training is designed for professionals who want to strengthen their ability to manage projects, lead teams, control project performance and make informed decisions using a structured project management methodology.",
    paragraphs: [
      "With instructor-led training, scenario-based exercises and exam preparation, KOMBAN helps you build the knowledge required to apply PRINCE2 Project Management (Version 7) in real-world project situations.",
    ],
  },
  whatIs: {
    eyebrow: "The certification",
    title: "Overview: What Is PRINCE2 Practitioner Certification?",
    lead: "PRINCE2 Practitioner is an advanced project management certification that focuses on applying and tailoring the PRINCE2 Project Management methodology to real-world project environments.",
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
        title: "Applying the methodology",
        body: "While Foundation-level learning introduces the key concepts and terminology, the Practitioner qualification focuses on how to use the methodology in practical situations. It develops your ability to evaluate project scenarios, adapt project management practices and make appropriate decisions based on project objectives, risks, complexity and organisational requirements.",
      },
      {
        icon: "badge-check",
        title: "What it covers",
        body: "The PRINCE2 Practitioner certification covers the application of seven principles, seven practices and seven processes throughout the project lifecycle. It also addresses project roles and responsibilities, people management, sustainability, digital and data management, communication and effective project governance.",
      },
      {
        icon: "compass",
        title: "What you build",
        body: "By completing this training, professionals can strengthen their ability to manage project delivery, coordinate stakeholders, monitor progress and apply a structured approach to project management.",
      },
    ],
  },
  learn: {
    eyebrow: "Learning outcomes",
    title: "What Will You Learn in PRINCE2 Practitioner Training?",
    lead: "The PRINCE2 Practitioner course focuses on applying project management knowledge to practical scenarios.",
    items: [
      {
        tag: "Apply PRINCE2 principles",
        body: "Understand how to apply the seven PRINCE2 principles when managing projects in different organisational environments.",
      },
      {
        tag: "Tailor PRINCE2 practices",
        body: "Adapt PRINCE2 practices to suit project objectives, risks, complexity, scale and organisational requirements.",
      },
      {
        tag: "Apply project processes",
        body: "Understand how to use PRINCE2 processes throughout the project lifecycle, from project initiation to delivery and closure.",
      },
      {
        tag: "Evaluate project performance",
        body: "Assess business justification, project plans, quality requirements, risks, issues and project progress.",
      },
      {
        tag: "Manage project governance",
        body: "Define project roles, responsibilities, governance arrangements and escalation procedures.",
      },
      {
        tag: "Manage people and stakeholders",
        body: "Improve communication, stakeholder relationships, team collaboration and project leadership.",
      },
      {
        tag: "Sustainability and digital management",
        body: "Understand how sustainability, digital tools and data management influence project decisions.",
      },
      {
        tag: "Analyse project scenarios",
        body: "Evaluate project situations and select suitable actions based on PRINCE2 guidance.",
      },
    ],
  },
  syllabus: {
    eyebrow: "Curriculum",
    title: "PRINCE2 Practitioner Course Syllabus",
    lead: "The KOMBAN training programme covers the following topics.",
    moduleLabel: "Module",
    topics: [
      "Introduction to PRINCE2 Project Management",
      "PRINCE2 Principles",
      "People and Project Management Roles",
      "PRINCE2 Practices",
      "Business Case and Project Justification",
      "Organising and Managing Project Teams",
      "Plans, Quality and Risk Management",
      "Managing Issues and Changes",
      "PRINCE2 Processes and Project Lifecycle",
      "Applying and Tailoring PRINCE2 to Project Scenarios",
      "Monitoring Project Progress, Controlling Stages and Managing Delivery",
      "PRINCE2 Practitioner Exam Preparation and Practice Questions",
    ],
  },
  audience: {
    eyebrow: "Audience",
    title: "Who Should Attend PRINCE2 Practitioner Training?",
    lead: "PRINCE2 Practitioner training is suitable for professionals who want to apply structured project management methods and strengthen their project delivery capabilities.",
    items: [
      {
        icon: "badge-check",
        label: "Certified PRINCE2 Foundation professionals seeking to advance their skills",
      },
      {
        icon: "briefcase",
        label: "Project managers responsible for planning and delivering projects",
      },
      {
        icon: "users",
        label: "Project leads and team managers overseeing project activities",
      },
      {
        icon: "workflow",
        label: "PMO professionals and project support managers",
      },
      {
        icon: "headset",
        label: "Business analysts and project consultants",
      },
      {
        icon: "graduation-cap",
        label: "Project board members involved in project governance",
      },
      {
        icon: "target",
        label: "Change managers and functional managers responsible for project outcomes",
      },
      {
        icon: "route",
        label: "Professionals responsible for managing complex projects and project teams",
      },
    ],
  },
  eligibility: {
    eyebrow: "Eligibility",
    title: "PRINCE2 Practitioner Eligibility and Prerequisites",
    body: "Candidates must hold an eligible prerequisite qualification recognised by PeopleCert before taking the PRINCE2 Practitioner examination. A specific academic degree is not the main prerequisite. Candidates should confirm that their existing qualification is accepted by PeopleCert before enrolling.",
    facts: [
      "PRINCE2 Project Management Foundation (Version 7)",
      "PRINCE2 6th Edition Foundation or Practitioner",
      "PRINCE2 5th Edition Foundation or Practitioner",
      "Project Management Professional (PMP)",
      "Certified Associate in Project Management (CAPM)",
      "Other recognised project management qualifications accepted by PeopleCert, subject to its current eligibility requirements",
    ],
  },
  delivery: {
    eyebrow: "Duration & delivery",
    title: "PRINCE2 Practitioner Training Duration and Delivery Options",
    lead: "KOMBAN offers a 2-day (16-hour) instructor-led PRINCE2 Practitioner training programme. Participants can select a suitable learning format based on their schedule and training requirements.",
    stats: [
      { value: 2, unit: "Days" },
      { value: 16, unit: "Hours" },
    ],
    options: [
      {
        icon: "monitor",
        title: "Instructor-led online training",
        body: "Attend live online sessions led by an instructor. Meeting access details are provided after enrolment.",
      },
      {
        icon: "building",
        title: "Classroom training",
        body: "Attend classroom training through the available KOMBAN training arrangements. Contact the team to confirm the current classroom location and schedule.",
        ctaLabel: "Enquire about classroom training",
      },
      {
        icon: "shuffle",
        title: "Hybrid training",
        body: "A hybrid option can be arranged based on the training requirements and participant availability.",
        ctaLabel: "Enquire about hybrid training",
      },
    ],
  },
  exam: {
    eyebrow: "Examination",
    title: "PRINCE2 Practitioner Exam Details",
    lead: "The PRINCE2 Project Management Practitioner (Version 7) examination is administered by PeopleCert. The examination assesses your ability to apply and tailor the PRINCE2 methodology to project scenarios. Candidates should understand how to interpret project information and select appropriate actions based on PRINCE2 guidance.",
    stats: [
      { value: 56, label: "Questions and sub-questions" },
      { value: 150, suffix: " min", label: "Examination duration" },
      { value: 60, suffix: "%", label: "Passing score (42 of 70)" },
    ],
    tableCaption: "PRINCE2 Practitioner examination information",
    columns: ["Examination detail", "Information"],
    rows: [
      {
        label: "Certification",
        value: "PRINCE2 Project Management Practitioner (Version 7)",
      },
      { label: "Examination provider", value: "PeopleCert" },
      { label: "Examination format", value: "Objective testing" },
      { label: "Number of questions and sub-questions", value: "56" },
      { label: "Total marks", value: "70" },
      { label: "Examination duration", value: "150 minutes" },
      { label: "Passing score", value: "42 out of 70 (60%)" },
      { label: "Exam type", value: "Open-book" },
    ],
    notes: [
      {
        icon: "ticket",
        title: "PeopleCert examination support",
        body: "The training package and PeopleCert exam voucher inclusion should be confirmed with the team before enrolment.",
      },
      {
        icon: "shield-check",
        title: "Certification renewal",
        body: "The certification follows a three-year renewal cycle. PeopleCert provides renewal options through its CPD programme, another qualification within the same product suite or retaking the same certification examination.",
      },
    ],
  },
  fees: {
    eyebrow: "Investment",
    title: "PRINCE2 Practitioner Training Fees",
    priceLabel: "Course fee",
    taxNote: "+ applicable taxes",
    priceFallback:
      "Contact KOMBAN for the current PRINCE2 Practitioner training fee and package details",
    includesLabel: "Package details",
    includes: [
      "2 days (16 hours) of instructor-led training",
      "Scenario-based learning and exam preparation",
      "PeopleCert examination support",
      "Confirm PeopleCert exam voucher inclusion before enrolment",
      "Online, classroom and hybrid learning options",
    ],
    ctaLabel: "Register now",
  },
  why: {
    eyebrow: "Why this certification",
    title: "Why Take the PRINCE2 Practitioner Certification?",
    lead: "PRINCE2 Practitioner certification helps project management professionals move beyond understanding a methodology and develop the ability to apply it in different project environments.",
    items: [
      {
        icon: "award",
        title: "Advanced project management knowledge",
        body: "Develop an understanding of how to apply PRINCE2 principles, practices and processes to project scenarios.",
      },
      {
        icon: "shield-check",
        title: "Improved project governance",
        body: "Strengthen your ability to manage project responsibilities, controls, escalation and decision-making.",
      },
      {
        icon: "target",
        title: "Better risk and performance management",
        body: "Learn to assess project risks, manage issues and monitor project performance.",
      },
      {
        icon: "workflow",
        title: "Practical application",
        body: "Build the ability to tailor the PRINCE2 methodology based on project requirements and complexity.",
      },
      {
        icon: "badge-check",
        title: "Professional development",
        body: "Strengthen your project management credentials and demonstrate your knowledge of a globally recognised methodology.",
      },
      {
        icon: "route",
        title: "Career progression",
        body: "Develop skills relevant to project managers, PMO professionals, project leads and other professionals involved in project delivery.",
      },
    ],
  },
  schedule: {
    eyebrow: "Batches",
    title: "Upcoming PRINCE2 Practitioner Training Schedule",
    lead: "Explore the KOMBAN training calendar to find upcoming PRINCE2 Practitioner batches, available dates, timings and delivery formats. For corporate training requirements, contact the team to discuss a suitable training schedule.",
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
      "New batches are being scheduled. View upcoming batches and enquire now.",
    calendarLink: {
      label: "View full training calendar",
      href: "/training-calendar",
    },
    timezoneNote: "Times shown in IST (Asia/Kolkata).",
  },
  features: {
    eyebrow: "Preparation",
    title: "How KOMBAN Prepares You for the PRINCE2 Practitioner Exam",
    lead: "KOMBAN's training approach combines structured instruction with scenario-based learning and examination preparation.",
    items: [
      {
        icon: "headset",
        title: "Structured instructor-led sessions",
        body: "Review the key PRINCE2 principles, practices and processes.",
      },
      {
        icon: "workflow",
        title: "Scenario-based exercises",
        body: "Develop your ability to interpret project situations and apply the methodology.",
      },
      {
        icon: "book-open",
        title: "Practical case studies",
        body: "Explore project planning, governance, risk management and delivery challenges.",
      },
      {
        icon: "list-checks",
        title: "Practice questions",
        body: "Familiarise yourself with the examination format through practice activities.",
      },
      {
        icon: "target",
        title: "Mock examination preparation",
        body: "Review your understanding and identify areas that need further revision.",
      },
      {
        icon: "ticket",
        title: "Certification guidance",
        body: "Receive support with eligibility requirements, examination preparation and certification planning.",
      },
      {
        icon: "clock",
        title: "Course duration",
        body: "2 days (16 hours) of instructor-led training",
      },
      {
        icon: "monitor",
        title: "Learning options",
        body: "Online, classroom and hybrid learning options",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Frequently Asked Questions About PRINCE2 Practitioner Certification",
    items: [
      {
        question: "What is PRINCE2 Practitioner certification?",
        answer:
          "PRINCE2 Practitioner is an advanced project management certification that assesses a candidate's ability to apply and tailor the PRINCE2 methodology to real-world project environments.",
      },
      {
        question:
          "What is the difference between PRINCE2 Foundation and Practitioner?",
        answer:
          "PRINCE2 Foundation focuses on understanding the key concepts, principles, practices and processes of the methodology. PRINCE2 Practitioner focuses on applying and tailoring that knowledge to project scenarios and different organisational environments.",
      },
      {
        question:
          "Do I need PRINCE2 Foundation before taking the Practitioner exam?",
        answer:
          "You must meet one of PeopleCert's accepted prerequisite qualifications. PRINCE2 Foundation (Version 7) is one accepted option, but other recognised qualifications such as certain previous PRINCE2 certifications, PMP and CAPM may also be accepted.",
      },
      {
        question: "Who is eligible for PRINCE2 Practitioner certification?",
        answer:
          "Candidates must hold an eligible qualification recognised by PeopleCert. Check the current PeopleCert prerequisite list before booking the examination.",
      },
      {
        question: "What is the PRINCE2 Practitioner exam format?",
        answer:
          "The PRINCE2 Practitioner Version 7 examination uses objective testing. It contains 56 questions and sub-questions, worth a total of 70 marks.",
      },
      {
        question: "What is the passing score for the PRINCE2 Practitioner exam?",
        answer:
          "Candidates must score at least 60%, equivalent to 42 out of 70 marks, to pass the examination.",
      },
      {
        question: "Is the PRINCE2 Practitioner exam open-book?",
        answer:
          "Yes. The PRINCE2 Practitioner Version 7 examination is open-book. Candidates should follow PeopleCert's current examination rules regarding permitted reference materials.",
      },
      {
        question: "How long is the PRINCE2 Practitioner examination?",
        answer: "The examination duration is 150 minutes.",
      },
      {
        question:
          "What is the duration of KOMBAN's PRINCE2 Practitioner training?",
        answer:
          "KOMBAN's instructor-led training programme is scheduled for 2 days, covering 16 hours of training.",
      },
      {
        question:
          "Is the PRINCE2 Practitioner exam voucher included in the training fee?",
        answer:
          "Confirm the current course package with KOMBAN before booking. The team can clarify exam voucher inclusion and other package details.",
      },
      {
        question: "Does PRINCE2 Practitioner certification expire?",
        answer:
          "The certification follows a three-year renewal cycle. PeopleCert provides renewal options through its CPD programme, another qualification within the same product suite or retaking the same certification examination.",
      },
      {
        question: "Can I attend PRINCE2 Practitioner training online?",
        answer:
          "Yes. KOMBAN provides instructor-led online training, along with other delivery options based on availability and training requirements.",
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
      "Take the next step in your project management career with PRINCE2 Practitioner training.",
    lead: "Contact KOMBAN to discuss the upcoming training schedule and certification requirements.",
    points: [
      "2 days · 16 hours",
      "Scenario-based learning and exam preparation",
      "Online, classroom and hybrid",
    ],
    registerLabel: "Register now",
    callLabel: "Call now",
    phone: "+91 9342202291",
  },
  enquiry: {
    eyebrow: "Register your interest",
    title: "PRINCE2® Practitioner (Version 7)",
    priceNote: "+ applicable taxes · Confirm voucher inclusion",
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
