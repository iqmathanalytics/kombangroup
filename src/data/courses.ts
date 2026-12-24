import type {
  CourseHeroBenefit,
  CourseHeroValueProp,
} from "@/data/course-hero-defaults";

export type CourseBulletSection = {
  title: string;
  items: string[];
};

export type CourseContent = {
  slug: string;
  eyebrow: string;
  title: string;
  homeTeaser: string;
  heroHeadline: string;
  heroSubline: string;
  overview: string[];
  sections: CourseBulletSection[];
  bridgeTitle?: string;
  bridgeBody?: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  knowMoreLabel: string;
  enquireLabel: string;
  /** Optional hero overrides — fall back to shared defaults. */
  heroValueProps?: CourseHeroValueProp[];
  heroBenefits?: CourseHeroBenefit[];
  durationLabel?: string;
  deliveryLabel?: string;
  registerLabel?: string;
  heroImage?: { src: string; alt: string };
};

export const courses: CourseContent[] = [
  {
    slug: "prince2-foundation",
    eyebrow: "Project Management",
    title: "PRINCE2 Foundation Certification Training (Version 7)",
    homeTeaser:
      "Build a strong understanding of structured project management with PRINCE2 Foundation certification training at KOMBAN. Learn how to plan, organise, monitor and manage projects using the PRINCE2 Project Management methodology.",
    heroHeadline: "Build a strong understanding of structured project management",
    heroSubline:
      "The PRINCE2 Project Management Foundation (Version 7) certification introduces the seven principles, seven practices and seven processes that provide a structured approach to successful project delivery.",
    overview: ["PRINCE2® Foundation is the entry-level certification in the PRINCE2® Project Management framework. It introduces a structured, process-based approach to managing projects, helping professionals understand how projects are planned, organised, monitored, and delivered in line with business objectives.","The certification covers the PRINCE2® principles, practices, and processes, along with the importance of people, communication, sustainability, and digital and data management in modern projects. Whether you are starting your project management career or looking to formalise your existing knowledge, this course provides a practical foundation for working effectively within a structured project environment."],
    sections: [{"title":"What You Will Learn","items":["The seven PRINCE2® principles and how they guide effective project management","The PRINCE2® practices covering business case, organisation, plans, quality, risk, issues, and progress","The seven PRINCE2® processes, from starting up a project to closing a project","Project governance, roles, responsibilities, and stakeholder relationships","How to plan, monitor, and control project activities, resources, risks, and quality","The importance of people, communication, sustainability, and digital and data management","How PRINCE2® can be tailored to suit different project sizes, complexities, and business environments"]},{"title":"Why Take This Certification","items":["Globally recognised: Earn a project management credential awarded through PeopleCert's official certification scheme.","Structured approach: Understand a consistent methodology for planning, managing, and delivering projects.","Career-ready: Build foundational knowledge relevant to project coordination, project support, business analysis, and project management roles.","Practical knowledge: Learn how project governance, risk management, planning, and progress control support successful outcomes.","Gateway to more: Establish the foundation for progressing to PRINCE2® Practitioner and further project management development."]},{"title":"Who Should Attend","items":["Professionals starting a career in project management","Aspiring project managers and project coordinators","Project support officers and PMO team members","Business analysts and change management professionals","Team leaders and professionals involved in project delivery","Functional managers and operational professionals working on projects","Professionals seeking a structured understanding of project management"]},{"title":"How KOMBAN Prepares You","items":["Structured, exam-focused sessions led by experienced trainers","Clear explanations of PRINCE2® principles, practices, and processes","Real-world project scenarios and practical case discussions","Practice questions and mock exams to build exam confidence","Guidance on exam preparation and certification requirements","Post-course guidance on progressing to PRINCE2® Practitioner"]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=PRINCE2%C2%AE+Foundation#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/prince2-foundation.jpg",
      alt: "PRINCE2® Foundation course banner",
    },
  },
  {
    slug: "prince2-foundation-chennai",
    eyebrow: "Project Management · Chennai",
    title: "PRINCE2® Foundation Training in Chennai",
    homeTeaser:
      "PRINCE2® Foundation training in Chennai with live instructor-led sessions, PeopleCert exam voucher included, and classroom, online or hybrid delivery. Build a strong foundation in structured project management with KOMBAN.",
    heroHeadline: "Build a strong foundation in structured project management",
    heroSubline:
      "Exam-ready PRINCE2® Foundation training in Chennai that takes you from project management fundamentals to official PeopleCert certification.",
    overview: [
      "Looking for PRINCE2® Foundation training in Chennai? KOMBAN offers structured PRINCE2® Foundation learning for professionals who want to understand project management principles, practices and processes while preparing for the PeopleCert certification examination.",
      "The programme covers the essential PRINCE2® concepts and helps learners build a foundation for managing projects using a structured methodology.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "The seven PRINCE2® principles and how they guide effective project management",
          "The PRINCE2® practices covering business case, organisation, plans, quality, risk, issues, and progress",
          "The seven PRINCE2® processes, from starting up a project to closing a project",
        ],
      },
    ],
    primaryCta: {
      label: "Enquire Now",
      href: "/?program=PRINCE2%C2%AE+Foundation#contact",
    },
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/prince2-foundation.jpg",
      alt: "PRINCE2® Foundation training in Chennai",
    },
  },
  {
    slug: "prince2-foundation-hyderabad",
    eyebrow: "Project Management · Hyderabad",
    title: "PRINCE2® Foundation Training in Hyderabad",
    homeTeaser:
      "PRINCE2® Foundation training in Hyderabad with live instructor-led sessions, PeopleCert exam voucher included, and classroom, online or hybrid delivery. Build a strong foundation in structured project management with KOMBAN.",
    heroHeadline: "Build a strong foundation in structured project management",
    heroSubline:
      "Exam-ready PRINCE2® Foundation training in Hyderabad that takes you from project management fundamentals to official PeopleCert certification.",
    overview: [
      "Looking for PRINCE2® Foundation training in Hyderabad? KOMBAN offers structured PRINCE2® Foundation learning for professionals who want to understand project management principles, practices and processes while preparing for the PeopleCert certification examination.",
      "The programme covers the essential PRINCE2® concepts and helps learners build a foundation for managing projects using a structured methodology.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "The seven PRINCE2® principles and how they guide effective project management",
          "The PRINCE2® practices covering business case, organisation, plans, quality, risk, issues, and progress",
          "The seven PRINCE2® processes, from starting up a project to closing a project",
        ],
      },
    ],
    primaryCta: {
      label: "Enquire Now",
      href: "/?program=PRINCE2%C2%AE+Foundation#contact",
    },
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/prince2-foundation.jpg",
      alt: "PRINCE2® Foundation training in Hyderabad",
    },
  },
  {
    slug: "prince2-practitioner",
    eyebrow: "Project Management",
    title: "PRINCE2 Practitioner Certification Training (Version 7)",
    homeTeaser:
      "Learn to apply and tailor the PRINCE2 Project Management methodology through PRINCE2 Practitioner certification training at KOMBAN. Develop practical project management skills, understand project governance and learn to apply PRINCE2 principles, practices and processes to different project environments.",
    heroHeadline: "Learn to apply and tailor the PRINCE2 Project Management methodology",
    heroSubline:
      "This advanced-level training is designed for professionals who want to strengthen their ability to manage projects, lead teams, control project performance and make informed decisions using a structured project management methodology.",
    overview: ["PRINCE2® Practitioner is an advanced application-level certification that focuses on using the PRINCE2® Project Management framework in practical project environments. It enables professionals to move beyond understanding the methodology and develop the ability to apply and tailor its principles, practices, and processes to different project contexts.","The certification emphasises scenario-based decision-making, effective project leadership, stakeholder collaboration, risk management, planning, and performance monitoring. It also addresses the importance of people, sustainability, and digital and data management in delivering successful projects. For professionals looking to strengthen their project management capabilities, this course provides a pathway to applying structured project management methods in line with organisational objectives."],
    sections: [{"title":"What You Will Learn","items":["How to apply the seven PRINCE2® principles to real-world project situations","How to adapt PRINCE2® practices to suit project objectives, risks, complexity, and organisational requirements","How to apply and tailor PRINCE2® processes throughout the project lifecycle","How to evaluate business justification, project plans, quality requirements, risks, issues, and progress","How to define and apply project roles, responsibilities, governance, and escalation procedures","How to manage people, communication, stakeholder relationships, and collaboration for effective project delivery","How to incorporate sustainability, digital tools, and data management into project decision-making","How to analyse project scenarios and select appropriate actions in line with PRINCE2® guidance"]},{"title":"Why Take This Certification","items":["Globally recognised: Earn an advanced PRINCE2® project management credential through PeopleCert's official certification scheme.","Application-focused: Develop the ability to apply and tailor a structured project management methodology to different situations.","Career advancement: Strengthen your professional profile for project management and project leadership opportunities.","Improved project control: Build skills in managing risks, quality, resources, changes, and project performance.","Practical decision-making: Learn to assess project scenarios, respond to challenges, and make informed management decisions.","Professional progression: Build on your Foundation-level knowledge and strengthen your project management expertise."]},{"title":"Who Should Attend","items":["Certified PRINCE2® Foundation professionals seeking to advance their skills","Project managers responsible for planning and delivering projects","Project leads and team managers overseeing project activities","PMO professionals and project support managers","Business analysts and project consultants","Project board members and professionals involved in project governance","Change managers and functional managers responsible for project outcomes","Professionals seeking to apply structured project management methods in complex environments"]},{"title":"How KOMBAN Prepares You","items":["Structured, exam-focused sessions led by experienced trainers","Scenario-based exercises to develop practical application skills","Real-world case studies covering project planning, governance, risk, and delivery","Practice questions and mock exams aligned with the Practitioner exam format","Guidance on applying and tailoring PRINCE2® principles, practices, and processes","Support with exam preparation, eligibility requirements, and certification planning"]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=PRINCE2%C2%AE+Practitioner#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/prince2-practitioner.jpg",
      alt: "PRINCE2® Practitioner course banner",
    },
  },
  {
    slug: "prince2-practitioner-chennai",
    eyebrow: "Project Management · Chennai",
    title: "PRINCE2® Practitioner Training in Chennai",
    homeTeaser:
      "PRINCE2® Practitioner training in Chennai with live instructor-led sessions, exam support included, and classroom, online or hybrid delivery. Build and certify with KOMBAN.",
    heroHeadline: "Apply proven project management methods to deliver successful outcomes",
    heroSubline:
      "Exam-ready PRINCE2® Practitioner training in Chennai with live instructor-led sessions and exam preparation support.",
    overview: [
      "Looking for PRINCE2® Practitioner training in Chennai? KOMBAN offers structured learning for professionals preparing for certification with practical, exam-focused sessions.",
      "At KOMBAN Consulting, we run online and offline batches in Chennai as per client and candidate convenience.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "Core concepts, principles, and practices covered in the PRINCE2® Practitioner syllabus",
          "How to apply the learning in real workplace scenarios",
          "Focused preparation for the certification examination",
        ],
      },
    ],
    primaryCta: {"label":"Enquire Now","href":"/?program=PRINCE2%C2%AE+Practitioner#contact"},
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/prince2-practitioner.jpg",
      alt: "PRINCE2® Practitioner training in Chennai",
    },
  },
  {
    slug: "prince2-practitioner-hyderabad",
    eyebrow: "Project Management · Hyderabad",
    title: "PRINCE2® Practitioner Training in Hyderabad",
    homeTeaser:
      "PRINCE2® Practitioner training in Hyderabad with live instructor-led sessions, exam support included, and classroom, online or hybrid delivery. Build and certify with KOMBAN.",
    heroHeadline: "Apply proven project management methods to deliver successful outcomes",
    heroSubline:
      "Exam-ready PRINCE2® Practitioner training in Hyderabad with live instructor-led sessions and exam preparation support.",
    overview: [
      "Looking for PRINCE2® Practitioner training in Hyderabad? KOMBAN offers structured learning for professionals preparing for certification with practical, exam-focused sessions.",
      "At KOMBAN Consulting, we run online and offline batches in Hyderabad as per client and candidate convenience.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "Core concepts, principles, and practices covered in the PRINCE2® Practitioner syllabus",
          "How to apply the learning in real workplace scenarios",
          "Focused preparation for the certification examination",
        ],
      },
    ],
    primaryCta: {"label":"Enquire Now","href":"/?program=PRINCE2%C2%AE+Practitioner#contact"},
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/prince2-practitioner.jpg",
      alt: "PRINCE2® Practitioner training in Hyderabad",
    },
  },
  {
    slug: "prince2-practitioner-bengaluru",
    eyebrow: "Project Management · Bengaluru",
    title: "PRINCE2 Practitioner Certification Training in Bengaluru",
    homeTeaser:
      "Get PRINCE2 Practitioner training in Bengaluru with KOMBAN. Learn to apply PRINCE2 Version 7, manage project risks and prepare for the PeopleCert exam.",
    heroHeadline:
      "Advance your project management capabilities with PRINCE2 Practitioner training in Bengaluru",
    heroSubline:
      "Advance your project management capabilities with PRINCE2 Practitioner training in Bengaluru from KOMBAN. Learn how to apply and tailor the PRINCE2 Project Management methodology to real-world projects.",
    overview: [
      "Advance your project management capabilities with PRINCE2 Practitioner training in Bengaluru from KOMBAN. Learn how to apply and tailor the PRINCE2 Project Management methodology to real-world projects, manage project risks, establish effective governance and make informed decisions throughout the project lifecycle.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "Apply the seven PRINCE2 principles",
          "Apply and tailor PRINCE2 practices",
          "Apply PRINCE2 processes throughout the project lifecycle",
        ],
      },
    ],
    primaryCta: {
      label: "Enquire Now",
      href: "/?program=PRINCE2%C2%AE+Practitioner#contact",
    },
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/prince2-practitioner.jpg",
      alt: "PRINCE2 Practitioner training in Bengaluru",
    },
  },
  {
    slug: "prince2-practitioner-pune",
    eyebrow: "Project Management · Pune",
    title: "PRINCE2 Practitioner Certification Training in Pune",
    homeTeaser:
      "Prepare for PRINCE2 Practitioner certification with KOMBAN's 2-day training in Pune. Learn to apply PRINCE2 Version 7 and prepare for the PeopleCert exam.",
    heroHeadline: "Looking for PRINCE2 Practitioner training in Pune?",
    heroSubline:
      "KOMBAN offers structured, instructor-led PRINCE2 Practitioner training for professionals who want to strengthen their project management capabilities.",
    overview: [
      "Looking for PRINCE2 Practitioner training in Pune? KOMBAN offers structured, instructor-led PRINCE2 Practitioner training for professionals who want to strengthen their project management capabilities and apply the PRINCE2 methodology in real-world project environments.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "Apply the seven PRINCE2 principles to different project environments",
          "Adapt PRINCE2 practices according to project objectives, risks, complexity, and organisational requirements",
          "Apply and tailor PRINCE2 processes throughout the project lifecycle",
        ],
      },
    ],
    primaryCta: {
      label: "Enquire Now",
      href: "/?program=PRINCE2%C2%AE+Practitioner#contact",
    },
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/prince2-practitioner.jpg",
      alt: "PRINCE2 Practitioner training in Pune",
    },
  },
  {
    slug: "prince2-practitioner-kochi",
    eyebrow: "Project Management · Kochi",
    title: "PRINCE2 Practitioner Certification Training in Kochi",
    homeTeaser:
      "Prepare for the PRINCE2 Practitioner exam with 2-day training in Kochi. Learn project governance, risk management and how to tailor PRINCE2 Version 7.",
    heroHeadline:
      "Develop practical project management skills with PRINCE2 Practitioner training in Kochi",
    heroSubline:
      "Develop practical project management skills with PRINCE2 Practitioner training in Kochi from KOMBAN.",
    overview: [
      "Develop practical project management skills with PRINCE2 Practitioner training in Kochi from KOMBAN. Learn how to apply and tailor the PRINCE2 Project Management methodology to real-world projects, manage project risks, establish effective governance and make informed decisions throughout the project lifecycle.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "Apply the seven PRINCE2 principles",
          "Apply and tailor PRINCE2 practices",
          "Apply PRINCE2 processes throughout the project lifecycle",
        ],
      },
    ],
    primaryCta: {
      label: "Enquire Now",
      href: "/?program=PRINCE2%C2%AE+Practitioner#contact",
    },
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/prince2-practitioner.jpg",
      alt: "PRINCE2 Practitioner training in Kochi",
    },
  },
  {
    slug: "mop-foundation",
    eyebrow: "Project Management",
    title: "MoP® Foundation",
    homeTeaser: "MoP® Foundation introduces the core concepts of Management of Portfolios, focusing on strategic alignment, investment prioritisation, benefits realisation, risk management, governance, and effective resource allocation. It provides a common understanding of how organisations select, prioritise, and manage projects and programmes to maximise business value and achieve strategic objectives.",
    heroHeadline: "Master strategic portfolio management to maximise business value",
    heroSubline: "Exam-ready training that takes you from portfolio management fundamentals to official PeopleCert certification, equipping you with the knowledge to align investments, prioritise change initiatives, and support organisational success.",
    overview: ["MoP® Foundation is the entry-level certification in the Management of Portfolios framework. It introduces the principles, practices, and techniques used to manage an organisation's portfolio of projects and programmes, ensuring that investments in business change are aligned with strategic objectives and organisational priorities.","The certification explores how organisations balance competing initiatives, allocate resources effectively, manage portfolio-level risks, and track expected benefits. Whether you are beginning your portfolio management journey or looking to strengthen your understanding of strategic business change, this course provides a practical foundation for making informed investment and portfolio decisions."],
    sections: [{"title":"What You Will Learn","items":["The core concepts, principles, and terminology of Management of Portfolios","How to align projects and programmes with organisational strategy and business objectives","Portfolio prioritisation techniques for evaluating and selecting change initiatives","The importance of benefits management and benefits realisation","Portfolio governance, decision-making structures, and management responsibilities","How to identify, assess, and manage portfolio-level risks and dependencies","Resource allocation, capacity planning, and balancing change initiatives with business-as-usual activities","The portfolio definition and delivery practices used to establish, manage, and optimise a portfolio"]},{"title":"Why Take This Certification","items":["Globally recognised: Earn a portfolio management credential through PeopleCert's official certification scheme.","Strategy-focused: Understand how to connect organisational strategy with investment decisions and business change.","Value-driven: Learn how to prioritise initiatives and maximise returns from projects and programmes.","Career-ready: Build foundational knowledge relevant to portfolio offices, programme management, business change, and strategic planning.","Gateway to more: Establish the foundation for progressing to MoP® Practitioner and further portfolio management development."]},{"title":"Who Should Attend","items":["Professionals starting a career in portfolio management","Project and programme managers involved in strategic change initiatives","Portfolio office and PMO team members","Business analysts and business change professionals","Benefits managers and benefits realisation specialists","Senior responsible owners and investment decision-makers","Managers responsible for resource allocation and organisational change","Management board members and professionals involved in strategic planning"]},{"title":"How KOMBAN Prepares You","items":["Structured, exam-focused sessions led by experienced trainers","Clear explanations of portfolio management principles, practices, and techniques","Real-world examples and case discussions on portfolio prioritisation and governance","Practice questions and mock exams to build exam confidence","Guidance on strategic alignment, risk management, and benefits realisation","Post-course guidance on progressing to MoP® Practitioner"]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=MoP%C2%AE+Foundation#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/mop-foundation.jpg",
      alt: "MoP® Foundation course banner",
    },
  },
  {
    slug: "mop-practitioner",
    eyebrow: "Project Management",
    title: "MoP® Practitioner",
    homeTeaser: "MoP® Practitioner develops the skills required to apply and tailor Management of Portfolios guidance in real-world organisational environments. It focuses on strategic investment decisions, portfolio prioritisation, benefits realisation, governance, risk management, and optimising resources across projects and programmes to ensure business change delivers measurable value.",
    heroHeadline: "Apply strategic portfolio management to drive organisational transformation",
    heroSubline: "Exam-ready training that builds on your portfolio management knowledge and prepares you to apply and tailor MoP® guidance to real-world business scenarios, with the skills to optimise investments, manage competing priorities, and maximise strategic outcomes.",
    overview: ["MoP® Practitioner is the advanced certification in the Management of Portfolios framework. It focuses on applying and tailoring portfolio management principles, practices, and techniques to help organisations make effective investment decisions and manage their portfolio of projects and programmes in line with strategic objectives.","The certification develops practical skills in portfolio analysis, investment prioritisation, governance, risk management, resource optimisation, and benefits realisation. It enables professionals to assess portfolio information, evaluate competing business priorities, and recommend appropriate actions based on organisational needs. For professionals looking to take on greater responsibility in portfolio management and business transformation, this course provides a pathway to applying structured portfolio management practices in complex business environments."],
    sections: [{"title":"What You Will Learn","items":["How to apply and tailor MoP® principles and practices to different organisational and portfolio contexts","How to evaluate portfolio information and align investment decisions with strategic objectives","How to assess, prioritise, and balance projects and programmes based on business value, risk, and resource availability","How to apply portfolio definition practices to identify, categorise, evaluate, and select change initiatives","How to apply portfolio delivery practices to monitor performance and maintain effective portfolio control","How to evaluate portfolio-level risks, dependencies, constraints, and opportunities","How to establish effective portfolio governance, decision-making, and reporting arrangements","How to monitor benefits realisation and assess whether investments are delivering expected business outcomes","How to analyse portfolio documentation, management roles, and scenario-based challenges to recommend appropriate actions"]},{"title":"Why Take This Certification","items":["Globally recognised: Earn an advanced portfolio management credential through PeopleCert's official certification scheme.","Strategic decision-making: Develop the ability to evaluate investment opportunities and align portfolios with business priorities.","Value optimisation: Strengthen your ability to prioritise initiatives, optimise resources, and maximise benefits from organisational change.","Career advancement: Enhance your professional profile for portfolio management, programme leadership, and business transformation roles.","Practical application: Learn to apply and tailor portfolio management guidance to real-world scenarios and organisational challenges.","Professional progression: Build on your MoP® Foundation knowledge and strengthen your expertise in strategic portfolio management."]},{"title":"Who Should Attend","items":["MoP® Foundation-certified professionals seeking to advance their portfolio management skills","Portfolio managers responsible for strategic investment and portfolio performance","Programme and project managers involved in organisational transformation","PMO and portfolio office leaders","Business change managers and benefits realisation specialists","Senior responsible owners and investment decision-makers","Business analysts, business case writers, and project appraisers","Directors of change and management board members involved in strategic governance","Professionals responsible for portfolio prioritisation, resource allocation, and business value delivery"]},{"title":"How KOMBAN Prepares You","items":["Structured, exam-focused sessions led by experienced trainers","Scenario-based exercises to develop portfolio analysis and decision-making skills","Real-world case studies covering investment prioritisation, governance, and benefits realisation","Practice questions and mock exams aligned with the Practitioner examination format","Guidance on applying and tailoring MoP® practices to different portfolio environments","Support with exam preparation, prerequisite requirements, and certification planning"]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=MoP%C2%AE+Practitioner#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/mop-practitioner.jpg",
      alt: "MoP® Practitioner course banner",
    },
  },
  {
    slug: "msp-foundation",
    eyebrow: "Project Management",
    title: "MSP® Foundation",
    homeTeaser: "MSP® Foundation introduces the core concepts of Managing Successful Programmes, focusing on strategic alignment, benefits realisation, governance, stakeholder engagement, risk management, and transformational change. It provides a common understanding of how organisations coordinate multiple related projects and activities to achieve strategic outcomes, deliver measurable benefits, and support successful business transformation.",
    heroHeadline: "Master programme management to drive strategic business transformation",
    heroSubline: "Exam-ready training that takes you from programme management fundamentals to official PeopleCert certification, equipping you with the knowledge to align programmes with organisational strategy, manage change effectively, and deliver sustainable business value.",
    overview: ["MSP® Foundation is the entry-level certification in the Managing Successful Programmes framework. It introduces the principles, governance themes, and processes used to manage programmes that coordinate multiple projects and change activities to achieve strategic organisational objectives.","The certification explores how programmes are identified, designed, planned, delivered, and evaluated to ensure that intended outcomes and benefits are achieved. It also covers programme governance, leadership, stakeholder engagement, risk management, and the importance of adapting programme management practices to different organisational environments. Whether you are starting your programme management career or looking to strengthen your understanding of business transformation, this course provides a practical foundation for managing change initiatives effectively."],
    sections: [{"title":"What You Will Learn","items":["The core concepts, principles, and terminology of Managing Successful Programmes","How to align programme objectives with organisational strategy and business priorities","The MSP® governance themes and their role in effective programme management","The programme lifecycle and transformational flow, from identifying a programme to its closure","How to define programme vision, outcomes, capabilities, and expected benefits","The importance of benefits realisation, stakeholder engagement, and effective communication","How to identify, assess, and manage programme-level risks, issues, and dependencies","Programme governance, leadership, assurance, and decision-making responsibilities","How to tailor MSP® guidance to suit different programme environments and organisational needs"]},{"title":"Why Take This Certification","items":["Globally recognised: Earn a programme management credential through PeopleCert's official certification scheme.","Strategy-focused: Understand how programmes translate organisational strategy into measurable outcomes.","Value-driven: Learn how to identify, track, and realise benefits from business change initiatives.","Career-ready: Build foundational knowledge relevant to programme management, business change, and project delivery roles.","Transformation-focused: Understand how multiple projects and activities can work together to deliver organisational change.","Gateway to more: Establish the foundation for progressing to MSP® Practitioner and further programme management development."]},{"title":"Who Should Attend","items":["Professionals starting a career in programme management","Project and programme managers seeking a structured management framework","Programme office and PMO team members","Business change managers and transformation professionals","Project delivery team members and project coordinators","Business analysts involved in organisational change initiatives","Benefits managers and benefits realisation specialists","Senior responsible owners and professionals involved in programme governance","Managers responsible for strategic initiatives and business transformation"]},{"title":"How KOMBAN Prepares You","items":["Structured, exam-focused sessions led by experienced trainers","Clear explanations of MSP® principles, governance themes, and processes","Real-world examples and case discussions on programme delivery and transformation","Practice questions and mock exams to build exam confidence","Guidance on benefits realisation, stakeholder engagement, governance, and risk management","Post-course guidance on progressing to MSP® Practitioner"]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=MSP%C2%AE+Foundation#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/msp-foundation.jpg",
      alt: "MSP® Foundation course banner",
    },
  },
  {
    slug: "msp-practitioner",
    eyebrow: "Project Management",
    title: "MSP® Practitioner",
    homeTeaser: "MSP® Practitioner develops the skills required to apply and tailor the Managing Successful Programmes framework to real-world business transformation environments. It focuses on strategic alignment, programme governance, stakeholder engagement, benefits realisation, resource optimisation, and risk management to help professionals lead complex programmes and deliver measurable organisational value.",
    heroHeadline: "Apply proven programme management practices to deliver successful transformation",
    heroSubline: "Exam-ready training that builds on your programme management knowledge and prepares you to apply and tailor MSP® guidance to real-world programme scenarios, with the skills to lead change, manage complex dependencies, and deliver measurable business benefits.",
    overview: ["MSP® Practitioner is the application-level certification in the Managing Successful Programmes framework. It focuses on applying MSP® principles, governance themes, and processes to practical programme management scenarios, helping professionals lead and manage programmes that deliver organisational change and strategic value.","The certification develops practical capabilities in programme governance, stakeholder engagement, benefits realisation, resource management, risk assessment, and decision-making. It enables professionals to evaluate programme challenges, adapt management approaches to changing circumstances, and ensure that programme activities remain aligned with strategic objectives. For professionals looking to strengthen their leadership capabilities and manage complex business transformation initiatives, this course provides a pathway to applying structured programme management practices in real-world environments."],
    sections: [{"title":"What You Will Learn","items":["How to apply and tailor MSP® principles to different programme environments and organisational contexts","How to apply MSP® governance themes to establish effective programme management and control","How to use the transformational flow to identify, design, plan, deliver, and close programmes","How to define programme vision, outcomes, capabilities, and measurable benefits","How to develop and apply benefits management approaches to track and realise intended business value","How to establish effective programme governance, accountability, assurance, and decision-making structures","How to manage stakeholder relationships, communication, leadership, and collaboration throughout the programme lifecycle","How to identify, assess, and manage programme risks, issues, dependencies, and changing business conditions","How to optimise resources and coordinate related projects to support programme objectives","How to analyse programme scenarios and determine appropriate actions using MSP® guidance"]},{"title":"Why Take This Certification","items":["Globally recognised: Earn an advanced programme management credential through PeopleCert's official certification scheme.","Practical application: Develop the ability to apply and tailor MSP® guidance to complex programme scenarios.","Strategic leadership: Strengthen your ability to align programmes with organisational priorities and lead transformational change.","Benefits-focused: Build expertise in measuring, managing, and realising business benefits from programme investments.","Career advancement: Enhance your professional profile for programme management, business transformation, and strategic change leadership roles.","Professional progression: Build on your Foundation-level knowledge and strengthen your expertise in managing successful programmes."]},{"title":"Who Should Attend","items":["MSP® Foundation-certified professionals seeking to advance their programme management skills","Programme managers responsible for complex change initiatives","Senior project managers coordinating multiple related projects","Programme office and PMO leaders","Business change managers and transformation leads","Benefits managers and benefits realisation specialists","Senior responsible owners and programme sponsors","Business analysts and organisational change professionals","Professionals responsible for programme governance, stakeholder engagement, and strategic delivery"]},{"title":"How KOMBAN Prepares You","items":["Structured, exam-focused sessions led by experienced trainers","Scenario-based exercises to develop programme application and decision-making skills","Real-world case studies covering governance, stakeholder engagement, and benefits realisation","Practice questions and mock exams aligned with the Practitioner examination format","Guidance on applying and tailoring MSP® principles, governance themes, and processes","Support with exam preparation, prerequisite requirements, and certification planning"]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=MSP%C2%AE+Practitioner#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/msp-practitioner.jpg",
      alt: "MSP® Practitioner course banner",
    },
  },
  {
    slug: "p3o-foundation",
    eyebrow: "Project Management",
    title: "P3O® Foundation",
    homeTeaser: "P3O® Foundation introduces the core concepts of Portfolio, Programme and Project Offices, focusing on strategic alignment, effective governance, decision support, resource management, reporting, and performance monitoring. It provides a common understanding of how offices support projects, programmes, and portfolios to improve decision-making, strengthen organisational control, and deliver business value.",
    heroHeadline: "Build a strong foundation in portfolio, programme, and project office management",
    heroSubline: "Exam-ready training that takes you from P3O® fundamentals to official PeopleCert certification, equipping you with the knowledge to support effective governance, improve management information, and enable successful project, programme, and portfolio delivery.",
    overview: ["P3O® Foundation introduces the principles, structures, roles, and practices of the Portfolio, Programme and Project Offices guidance. It explains how organisations establish and operate offices that provide consistent support, oversight, information, and decision-making capabilities across projects, programmes, and portfolios.","The certification explores the purpose of P3O® models, the services provided by different office structures, and how these offices contribute to strategic alignment, effective governance, and organisational performance. Whether you are starting a career in a project management office or looking to strengthen your understanding of portfolio and programme support, this course provides a practical foundation for working effectively within a P3O® environment."],
    sections: [{"title":"What You Will Learn","items":["The core concepts, principles, and terminology of Portfolio, Programme and Project Offices","The purpose, benefits, and key components of a P3O® model","Different P3O® structures and how they support organisational needs","How project, programme, and portfolio offices contribute to strategic alignment","Key roles, responsibilities, functions, and services within a P3O® model","How governance, reporting, assurance, and management information support effective decision-making","The importance of business cases, stakeholder engagement, and communication","How P3O® tools and techniques support planning, resource management, risk management, and performance monitoring","How to evaluate the value of a P3O® model and its contribution to organisational objectives"]},{"title":"Why Take This Certification","items":["Globally recognised: Earn a professional certification through PeopleCert's official P3O® certification scheme.","Governance-focused: Understand how structured office functions improve oversight and decision-making.","Career-ready: Build foundational knowledge relevant to PMO, project support, programme office, and portfolio management roles.","Business-aligned: Learn how office structures and services support strategic priorities and organisational objectives.","Operationally effective: Understand how reporting, standards, assurance, and management information improve delivery performance.","Gateway to more: Establish the foundation for progressing to P3O® Practitioner and further professional development."]},{"title":"Who Should Attend","items":["Professionals starting a career in project, programme, or portfolio offices","PMO analysts and PMO team members","Project coordinators and project support officers","Programme office and portfolio office professionals","Project and programme managers seeking to understand P3O®","Business analysts and business change professionals","Professionals involved in governance, reporting, and assurance","Managers responsible for project support services and delivery standards","Professionals seeking to improve their understanding of organisational project management structures"]},{"title":"How KOMBAN Prepares You","items":["Structured, exam-focused sessions led by experienced trainers","Clear explanations of P3O® concepts, structures, roles, and functions","Real-world examples and case discussions on governance and office operations","Practice questions and mock exams to build exam confidence","Guidance on P3O® services, reporting, stakeholder engagement, and decision support","Post-course guidance on progressing to P3O® Practitioner"]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=P3O%C2%AE+Foundation#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/p3o-foundation.jpg",
      alt: "P3O® Foundation course banner",
    },
  },
  {
    slug: "p3o-practitioner",
    eyebrow: "Project Management",
    title: "P3O® Practitioner",
    homeTeaser: "P3O® Practitioner develops the skills required to design, implement, manage, or work effectively within a Portfolio, Programme and Project Office model. It focuses on strategic alignment, office design, business case development, governance, stakeholder engagement, and management tools and techniques to help organisations improve decision-making and maximise the value of their project, programme, and portfolio investments.",
    heroHeadline: "Apply P3O® best practices to build high-performing project management offices",
    heroSubline: "Exam-ready training that builds on your P3O® knowledge and prepares you to apply the guidance to real-world organisational scenarios, with the skills to design effective office structures, strengthen governance, improve decision support, and enable successful business delivery.",
    overview: ["P3O® Practitioner is the advanced application-level certification in the Portfolio, Programme and Project Offices guidance. It focuses on applying P3O® concepts, principles, tools, and techniques to design, implement, manage, or work within an appropriate office model that supports organisational strategy and delivery objectives.","The certification develops practical capabilities in office design, business case development, governance, stakeholder engagement, service delivery, and performance improvement. It enables professionals to assess organisational requirements, select appropriate office structures, define services and responsibilities, and establish effective management and reporting arrangements. For professionals looking to strengthen their PMO leadership and organisational governance capabilities, this course provides a pathway to applying P3O® guidance in real-world business environments."],
    sections: [{"title":"What You Will Learn","items":["How to apply and tailor P3O® guidance to different organisational structures and business requirements","How to design an appropriate P3O® model aligned with organisational strategy and portfolio priorities","How to evaluate office structures, services, roles, and responsibilities to meet business needs","How to develop a business case to justify the implementation or improvement of a P3O® model","How to establish effective governance structures, reporting arrangements, and decision-support mechanisms","How to select and apply tools and techniques for planning, resource management, risk management, and performance monitoring","How to engage stakeholders and communicate the value of P3O® services across an organisation","How to implement, manage, and continuously improve project, programme, and portfolio office functions","How to assess organisational maturity, identify improvement opportunities, and demonstrate the value delivered by a P3O® model","How to analyse case-study scenarios and recommend suitable P3O® structures, services, and management approaches"]},{"title":"Why Take This Certification","items":["Globally recognised: Earn an advanced P3O® credential through PeopleCert's official certification scheme.","Practical application: Develop the ability to apply P3O® guidance to real-world organisational scenarios.","PMO leadership: Strengthen your skills in designing, implementing, and managing effective office functions.","Improved governance: Learn how to establish effective oversight, reporting, assurance, and decision-making arrangements.","Business value: Develop the ability to demonstrate how P3O® services support strategic alignment and delivery performance.","Career advancement: Enhance your professional profile for PMO leadership, portfolio support, programme office management, and organisational governance roles."]},{"title":"Who Should Attend","items":["P3O® Foundation-certified professionals seeking to advance their skills","PMO managers and PMO directors","Heads of project, programme, or portfolio offices","Portfolio analysts and portfolio management professionals","Project and programme managers responsible for governance and delivery support","Business change managers and transformation professionals","Senior managers responsible for project and programme delivery functions","Professionals involved in designing or implementing PMO structures","Consultants supporting portfolio, programme, and project management improvements"]},{"title":"How KOMBAN Prepares You","items":["Structured, exam-focused sessions led by experienced trainers","Scenario-based exercises to develop practical P3O® application skills","Real-world case studies covering office design, governance, and service delivery","Practice questions and mock exams aligned with the Practitioner examination format","Guidance on developing business cases and selecting suitable P3O® tools and techniques","Support with exam preparation, prerequisite requirements, and certification planning"]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=P3O%C2%AE+Practitioner#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/p3o-practitioner.jpg",
      alt: "P3O® Practitioner course banner",
    },
  },
  {
    slug: "itil-foundation",
    eyebrow: "IT Service Management",
    title: "ITIL® Foundation (Version 5) Training & Certification",
    homeTeaser:
      "Join ITIL Foundation Version 5 training with KOMBAN. Learn digital product and service management through instructor-led training and prepare for PeopleCert certification.",
    heroHeadline:
      "Build a strong foundation in modern IT Service Management and digital product management.",
    heroSubline:
      "Exam-ready, instructor-led ITIL V5 training that helps you understand the framework, develop practical knowledge, and prepare for the official PeopleCert examination.",
    overview: [
      "ITIL® Foundation (Version 5) introduces the essential concepts, principles and practices required to manage digital products and services in modern organisations.",
      "KOMBAN Consulting provides structured, instructor-led ITIL V5 training designed to help learners understand the ITIL framework, develop practical knowledge and prepare for the official PeopleCert ITIL Foundation certification examination.",
      "Whether you are starting your career in IT Service Management or expanding your existing knowledge, this course provides a structured introduction to managing digital products and services in an AI-enabled business environment.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "ITIL concepts, terminology, guiding principles and the value system",
          "Four dimensions of product and service management",
          "Product and service lifecycle and management practices",
          "Value creation, continual improvement and value streams",
          "How ITIL works with AI, automation, DevOps and other frameworks",
        ],
      },
      {
        title: "Why Take This Certification",
        items: [
          "Understand modern IT Service Management and digital products",
          "Develop future-ready skills for AI-enabled service environments",
          "Strengthen professional credentials with PeopleCert certification",
          "Build a foundation for advanced ITIL (Version 5) qualifications",
        ],
      },
      {
        title: "Who Should Attend",
        items: [
          "IT professionals, service desk and support teams",
          "Project managers, business analysts and product owners",
          "DevOps and Agile practitioners",
          "Managers, team leaders, beginners and career changers",
        ],
      },
      {
        title: "How KOMBAN Prepares You",
        items: [
          "Structured instructor-led sessions with experienced trainers",
          "Real-world examples, practice questions and mock examinations",
          "PeopleCert examination voucher and booking support",
          "Post-course certification pathway guidance",
        ],
      },
    ],
    bridgeTitle: "Already Hold ITIL 4 Certification?",
    bridgeBody:
      "If you already hold an eligible ITIL 4 qualification, you may not need to start again with the full Foundation learning programme. KOMBAN also offers the ITIL Foundation Bridge Course (Version 5), designed for eligible ITIL 4-certified professionals who want to transition to the latest version of the framework. The Bridge programme focuses on the new and updated concepts introduced in ITIL Version 5.",
    primaryCta: {
      label: "Enquire Now",
      href: "/?program=ITIL%C2%AE+Foundation+%28Version+5%29#contact",
    },
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/itil-foundation.jpg",
      alt: "ITIL® Foundation (Version 5) Training & Certification",
    },
  },
  {
    slug: "itil-foundation-chennai",
    eyebrow: "IT Service Management · Chennai",
    title: "ITIL® Foundation (Version 5) Training in Chennai",
    homeTeaser:
      "Join ITIL Foundation Version 5 training in Chennai with KOMBAN. Learn ITIL concepts through instructor-led classroom, online and hybrid training with PeopleCert exam preparation.",
    heroHeadline: "Master digital product and service management for an AI-enabled world",
    heroSubline:
      "Exam-ready ITIL® Foundation (Version 5) training in Chennai that takes you from first principles to official PeopleCert certification.",
    overview: [
      "Looking for ITIL Foundation training in Chennai? KOMBAN Consulting offers professional ITIL® Foundation (Version 5) training designed for individuals and working professionals who want to develop practical knowledge of modern IT Service Management.",
      "The training programme covers essential ITIL concepts, guiding principles, management practices, the ITIL value system, and modern approaches to digital product and service management.",
      "KOMBAN provides ITIL V5 training in Chennai through instructor-led learning, with classroom sessions at our Chennai office in OMR, Kazhipattur, as well as live online and hybrid training options.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "The ITIL® guiding principles and how to apply them in a modern environment",
          "The ITIL® value system and how value is co-created through products and services",
          "The product and service lifecycle, from planning to continual improvement",
        ],
      },
    ],
    primaryCta: {
      label: "Enquire Now",
      href: "/?program=ITIL%C2%AE+Foundation+%28Version+5%29#contact",
    },
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/itil-foundation.jpg",
      alt: "ITIL® Foundation (Version 5) training in Chennai",
    },
  },
  {
    slug: "itil-foundation-hyderabad",
    eyebrow: "IT Service Management · Hyderabad",
    title: "ITIL® Foundation (Version 5) Training in Hyderabad",
    homeTeaser:
      "Get ITIL Foundation Version 5 training for Hyderabad professionals with KOMBAN. Prepare for PeopleCert certification through instructor-led online training, exam preparation and flexible learning options.",
    heroHeadline: "Master digital product and service management for an AI-enabled world",
    heroSubline:
      "Exam-ready ITIL® Foundation (Version 5) training in Hyderabad that takes you from first principles to official PeopleCert certification.",
    overview: [
      "Looking for ITIL Foundation Version 5 training in Hyderabad? KOMBAN Consulting offers structured ITIL Foundation training for professionals who want to develop practical knowledge of modern IT Service Management and prepare for the PeopleCert certification examination.",
      "Our ITIL course helps learners understand how organisations manage digital products and services, improve service delivery, and create value through technology.",
      "KOMBAN provides instructor-led ITIL V5 training for professionals based in Hyderabad through live online sessions, with corporate and classroom arrangements discussed based on availability.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "The ITIL® guiding principles and how to apply them in a modern environment",
          "The ITIL® value system and how value is co-created through products and services",
          "The product and service lifecycle, from planning to continual improvement",
        ],
      },
    ],
    primaryCta: {
      label: "Enquire Now",
      href: "/?program=ITIL%C2%AE+Foundation+%28Version+5%29#contact",
    },
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/itil-foundation.jpg",
      alt: "ITIL® Foundation (Version 5) training in Hyderabad",
    },
  },
  {
    slug: "itil-foundation-pune",
    eyebrow: "IT Service Management · Pune",
    title: "ITIL® Foundation (Version 5) Training in Pune",
    homeTeaser:
      "Explore ITIL Foundation Version 5 training in Pune with KOMBAN. Learn the ITIL syllabus, exam details, course fees and available training options.",
    heroHeadline:
      "Build a strong foundation in modern IT Service Management with ITIL® Foundation (Version 5) training in Pune.",
    heroSubline:
      "Instructor-led ITIL V5 training for Pune professionals, with flexible online and corporate delivery options and PeopleCert exam preparation support.",
    overview: [
      "Build a strong foundation in modern IT Service Management with ITIL® Foundation (Version 5) training in Pune offered by KOMBAN.",
      "KOMBAN helps professionals in Pune access ITIL certification training through instructor-led online sessions and other confirmed delivery options, including corporate training at the client office on demand.",
      "The programme covers the Version 5 syllabus, examination details, fees and flexible weekday or weekend batch arrangements.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "Understand the fundamentals of ITIL (Version 5)",
          "Learn how digital products and services are created, delivered and improved",
          "Explore the ITIL lifecycle, value creation, principles and management practices",
          "Prepare for the official ITIL Foundation (Version 5) examination",
        ],
      },
    ],
    primaryCta: {
      label: "Enquire Now",
      href: "/?program=ITIL%C2%AE+Foundation+%28Version+5%29#contact",
    },
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/itil-foundation.jpg",
      alt: "ITIL® Foundation (Version 5) training in Pune",
    },
  },
  {
    slug: "itil-foundation-kochi",
    eyebrow: "IT Service Management · Kochi",
    title: "ITIL® Foundation (Version 5) Training in Kochi",
    homeTeaser:
      "Explore ITIL Foundation Version 5 training in Kochi with KOMBAN. Learn the syllabus, certification exam details, course fees and available training options.",
    heroHeadline:
      "Build practical IT Service Management skills with ITIL® Foundation (Version 5) training in Kochi.",
    heroSubline:
      "Instructor-led ITIL V5 training for Kochi professionals, with live online sessions, client-premises classroom options on demand, and PeopleCert exam preparation support.",
    overview: [
      "ITIL Foundation training in Kochi helps professionals understand best practices for managing IT services, improving business operations and delivering better customer experiences.",
      "KOMBAN provides instructor-led ITIL V5 training through live online sessions, with classroom training available at the client office premises on demand.",
      "The programme covers the Version 5 syllabus, examination details, fees and flexible delivery options for Kochi professionals and organisations.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "Understand the fundamentals of ITIL (Version 5) and IT Service Management",
          "Learn how digital products and services are planned, managed and improved",
          "Explore value creation, service delivery and modern digital environments",
          "Prepare for the official ITIL Foundation (Version 5) examination",
        ],
      },
    ],
    primaryCta: {
      label: "Enquire Now",
      href: "/?program=ITIL%C2%AE+Foundation+%28Version+5%29#contact",
    },
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/itil-foundation.jpg",
      alt: "ITIL® Foundation (Version 5) training in Kochi",
    },
  },
  {
    slug: "itil-foundation-bengaluru",
    eyebrow: "IT Service Management · Bengaluru",
    title: "ITIL® Foundation (Version 5) Training in Bengaluru",
    homeTeaser:
      "Explore ITIL Foundation Version 5 training in Bengaluru with KOMBAN. Learn the syllabus, certification exam details, course fees and available training options.",
    heroHeadline:
      "Build practical IT Service Management skills with ITIL® Foundation (Version 5) training in Bengaluru.",
    heroSubline:
      "Looking for ITIL Foundation Version 5 training in Bengaluru? KOMBAN offers structured learning with PeopleCert exam preparation and flexible online, classroom or hybrid options.",
    overview: [
      "ITIL® Foundation (Version 5) introduces the principles and practices behind modern digital product and service management, including how AI, automation and DevOps fit into everyday service delivery.",
      "KOMBAN offers structured ITIL Foundation learning for Bengaluru professionals who want to understand modern IT Service Management principles while preparing for the PeopleCert certification examination.",
      "The programme covers essential ITIL concepts, the Version 5 syllabus, examination details, fees and flexible delivery options for Bengaluru professionals and organisations.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "The ITIL® guiding principles and how to apply them in a modern environment",
          "The ITIL® value system and how value is co-created through products and services",
          "The product and service lifecycle, from planning to continual improvement",
          "How ITIL® works alongside AI, automation, DevOps and other frameworks",
        ],
      },
    ],
    primaryCta: {
      label: "Enquire Now",
      href: "/?program=ITIL%C2%AE+Foundation+%28Version+5%29#contact",
    },
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/itil-foundation.jpg",
      alt: "ITIL® Foundation (Version 5) training in Bengaluru",
    },
  },
  {
    slug: "itil-foundation-2",
    eyebrow: "IT Service Management",
    title: "ITIL® Foundation Bridge (Version 5) Training & Certification",
    homeTeaser:
      "Upgrade from ITIL 4 with KOMBAN's ITIL Foundation Bridge (Version 5) course. Check eligibility, exam details, fees and PeopleCert support.",
    heroHeadline: "Upgrade your ITIL 4 knowledge and earn the ITIL Foundation (Version 5) certification.",
    heroSubline:
      "Focused transition training for eligible ITIL 4-certified professionals — covering Version 5 updates without repeating the full Foundation syllabus.",
    overview: [
      "Already hold an eligible ITIL 4 certification and looking for an ITIL 5 Bridge course? The ITIL Foundation Bridge (Version 5) provides a focused transition pathway for professionals who want to update their Foundation-level knowledge and understand the latest changes in the ITIL framework without repeating the complete Foundation syllabus.",
      "KOMBAN Consulting offers instructor-led ITIL Foundation Bridge training, helping eligible professionals understand updated terminology, digital product and service management, value creation and modern AI-enabled environments while preparing for the PeopleCert Bridge examination.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "Key enhancements between ITIL 4 and ITIL Version 5",
          "Digital product and service management updates",
          "Updated terminology, value creation and the ITIL value system",
          "Four dimensions, value streams and AI-enabled digital environments",
        ],
      },
      {
        title: "Who Should Attend",
        items: [
          "Eligible ITIL 4-certified professionals",
          "IT service managers and service delivery professionals",
          "Service desk, operations and technical support teams",
          "DevOps, Agile and digital product practitioners",
        ],
      },
    ],
    primaryCta: {
      label: "Enquire Now",
      href: "/?program=ITIL+Foundation+Bridge+Course+%28Version+5%29#contact",
    },
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/itil-foundation-2.jpg",
      alt: "ITIL® Foundation Bridge (Version 5) Training & Certification",
    },
  },
  {
    slug: "itil-foundation-2-chennai",
    eyebrow: "IT Service Management · Chennai",
    title: "ITIL Foundation Bridge Course (Version 5) Training in Chennai",
    homeTeaser:
      "ITIL Foundation Bridge Course (Version 5) training in Chennai with live instructor-led sessions, PeopleCert exam voucher included, and classroom, online or hybrid delivery. Upgrade from ITIL® 4 to Version 5 with KOMBAN.",
    heroHeadline: "Upgrade your ITIL® expertise for the next generation of digital service management",
    heroSubline:
      "Focused ITIL Foundation Bridge training in Chennai that builds on your ITIL® 4 knowledge and prepares you for Version 5 certification.",
    overview: [
      "Looking for ITIL Foundation Bridge Course Version 5 training in Chennai? KOMBAN offers a focused upgrade path for ITIL® 4-certified professionals who want to update their knowledge to the latest ITIL® framework.",
      "The programme covers the key changes, enhanced concepts, and updated terminology introduced in Version 5.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "The key changes, updated terminology, and enhanced concepts introduced in ITIL® Version 5",
          "How value is co-created through collaboration between service providers, consumers, partners, and stakeholders",
          "How ITIL® adapts to AI, automation, DevOps, and evolving digital technologies",
        ],
      },
    ],
    primaryCta: {
      label: "Enquire Now",
      href: "/?program=ITIL+Foundation+Bridge+Course+%28Version+5%29#contact",
    },
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/itil-foundation-2.jpg",
      alt: "ITIL Foundation Bridge Course (Version 5) training in Chennai",
    },
  },
  {
    slug: "itil-foundation-2-hyderabad",
    eyebrow: "IT Service Management · Hyderabad",
    title: "ITIL Foundation Bridge Course (Version 5) Training in Hyderabad",
    homeTeaser:
      "ITIL Foundation Bridge Course (Version 5) training in Hyderabad with live instructor-led sessions, PeopleCert exam voucher included, and classroom, online or hybrid delivery. Upgrade from ITIL® 4 to Version 5 with KOMBAN.",
    heroHeadline: "Upgrade your ITIL® expertise for the next generation of digital service management",
    heroSubline:
      "Focused ITIL Foundation Bridge training in Hyderabad that builds on your ITIL® 4 knowledge and prepares you for Version 5 certification.",
    overview: [
      "Looking for ITIL Foundation Bridge Course Version 5 training in Hyderabad? KOMBAN offers a focused upgrade path for ITIL® 4-certified professionals who want to update their knowledge to the latest ITIL® framework.",
      "The programme covers the key changes, enhanced concepts, and updated terminology introduced in Version 5.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "The key changes, updated terminology, and enhanced concepts introduced in ITIL® Version 5",
          "How value is co-created through collaboration between service providers, consumers, partners, and stakeholders",
          "How ITIL® adapts to AI, automation, DevOps, and evolving digital technologies",
        ],
      },
    ],
    primaryCta: {
      label: "Enquire Now",
      href: "/?program=ITIL+Foundation+Bridge+Course+%28Version+5%29#contact",
    },
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/itil-foundation-2.jpg",
      alt: "ITIL Foundation Bridge Course (Version 5) training in Hyderabad",
    },
  },
  {
    slug: "itil-product-v5",
    eyebrow: "IT Service Management",
    title: "ITIL Product (Version 5) Certification Training",
    homeTeaser:
      "Prepare for the ITIL Product (Version 5) certification with instructor-led training. Learn digital product lifecycle management with KOMBAN.",
    heroHeadline:
      "Prepare for the ITIL Product (Version 5) certification through KOMBAN's instructor-led training.",
    heroSubline:
      "A specialist ITIL qualification that helps professionals manage digital products throughout their lifecycle, from discovery and design to development, transition, operation, delivery and support.",
    overview: [
      "The ITIL Product (Version 5) course explores how organisations integrate digital products, services, technology, people and business capabilities to deliver measurable value.",
      "Learn how to align product decisions with customer expectations, improve product performance and apply modern practices such as automation, AI-enabled ways of working and continual improvement.",
      "KOMBAN offers structured, exam-focused training through classroom, virtual and hybrid delivery options.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "Discover and design digital products around customer needs and business requirements",
          "Acquire, build and transition products into live environments",
          "Operate, deliver and support digital products for reliability and continual improvement",
          "Prepare for the PeopleCert ITIL Product (Version 5) open-book examination",
        ],
      },
    ],
    primaryCta: {"label":"Enquire Now","href":"/?program=ITIL%C2%AE+Product#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/itil-product-v5.jpg",
      alt: "ITIL Product (Version 5) Certification Training",
    },
  },
  {
    slug: "itil-product-v5-chennai",
    eyebrow: "IT Service Management · Chennai",
    title: "ITIL® Product Training in Chennai",
    homeTeaser:
      "ITIL® Product training in Chennai with live instructor-led sessions, exam support included, and classroom, online or hybrid delivery. Build and certify with KOMBAN.",
    heroHeadline: "Master digital product management to deliver measurable business value",
    heroSubline:
      "Exam-ready ITIL® Product training in Chennai with live instructor-led sessions and exam preparation support.",
    overview: [
      "Looking for ITIL® Product training in Chennai? KOMBAN offers structured learning for professionals preparing for certification with practical, exam-focused sessions.",
      "At KOMBAN Consulting, we run online and offline batches in Chennai as per client and candidate convenience.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "Core concepts, principles, and practices covered in the ITIL® Product syllabus",
          "How to apply the learning in real workplace scenarios",
          "Focused preparation for the certification examination",
        ],
      },
    ],
    primaryCta: {"label":"Enquire Now","href":"/?program=ITIL%C2%AE+Product#contact"},
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/itil-product-v5.jpg",
      alt: "ITIL® Product training in Chennai",
    },
  },
  {
    slug: "itil-strategy-v5",
    eyebrow: "IT Service Management",
    title: "ITIL Strategy (Version 5) Certification Training",
    homeTeaser:
      "Join ITIL Strategy (Version 5) training with KOMBAN. Learn digital strategy, strategic alignment, AI governance and execution with exam-focused guidance.",
    heroHeadline:
      "Develop the skills to create, implement and optimise business and digital strategies.",
    heroSubline:
      "Specialist ITIL Strategy (Version 5) training that helps professionals align business objectives, technology investments and organisational capabilities to deliver measurable value.",
    overview: [
      "ITIL Strategy (Version 5) training from KOMBAN helps professionals create, implement and optimise business and digital strategies.",
      "The course covers strategic direction, decision-making in complex environments, strategy implementation, governance, sustainability and AI governance.",
      "Instructor-led classroom, virtual and hybrid learning options are available, with structured certification preparation support.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "Key ITIL Strategy concepts and strategy in digital and AI-driven environments",
          "Strategy development (Observe, Orient, Decide, Plan) and implementation (Plan, Execute, Synthesize, Reflect)",
          "Operating models, complex decision-making, governance, risk, sustainability and AI governance",
          "Prepare for the PeopleCert ITIL Strategy (Version 5) open-book examination",
        ],
      },
    ],
    primaryCta: {"label":"Enquire Now","href":"/?program=ITIL%C2%AE+Strategy#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/itil-strategy-v5.jpg",
      alt: "ITIL Strategy (Version 5) Certification Training",
    },
  },
  {
    slug: "itil-strategy-v5-chennai",
    eyebrow: "IT Service Management · Chennai",
    title: "ITIL® Strategy Training in Chennai",
    homeTeaser:
      "ITIL® Strategy training in Chennai with live instructor-led sessions, exam support included, and classroom, online or hybrid delivery. Build and certify with KOMBAN.",
    heroHeadline: "Master digital strategy to drive business value in an AI-enabled world",
    heroSubline:
      "Exam-ready ITIL® Strategy training in Chennai with live instructor-led sessions and exam preparation support.",
    overview: [
      "Looking for ITIL® Strategy training in Chennai? KOMBAN offers structured learning for professionals preparing for certification with practical, exam-focused sessions.",
      "At KOMBAN Consulting, we run online and offline batches in Chennai as per client and candidate convenience.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "Core concepts, principles, and practices covered in the ITIL® Strategy syllabus",
          "How to apply the learning in real workplace scenarios",
          "Focused preparation for the certification examination",
        ],
      },
    ],
    primaryCta: {"label":"Enquire Now","href":"/?program=ITIL%C2%AE+Strategy#contact"},
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/itil-strategy-v5.jpg",
      alt: "ITIL® Strategy training in Chennai",
    },
  },
  {
    slug: "itil-transformation-v5",
    eyebrow: "IT Service Management",
    title: "ITIL® Transformation",
    homeTeaser: "ITIL® Transformation develops the knowledge and skills required to lead, implement, and sustain organisational change across digital products and services. It focuses on transformation governance, execution, strategic alignment, performance measurement, continual learning, and AI-enabled change, helping professionals manage complex transformation initiatives and deliver measurable, sustainable business value.",
    heroHeadline: "Lead digital transformation and deliver lasting business value in an AI-enabled world",
    heroSubline: "Exam-ready training that equips you with the knowledge to apply the ITIL® Transformation Model, align governance with execution, and manage organisational change effectively, with the skills to improve performance, strengthen resilience, and deliver measurable outcomes.",
    overview: ["ITIL® Transformation is a core module within the ITIL® Version 5 qualification scheme, supporting the Practice Manager, Managing Professional, and Strategic Leader pathways. It focuses on embedding, sustaining, and optimising change across digital products and services, helping organisations translate strategic objectives into measurable transformation outcomes.","The certification explores the ITIL® Transformation Model, transformation governance, execution approaches, measurement, and continual learning. It also examines how organisations manage complexity, adapt to changing business environments, and use AI governance, value stream mapping, Objectives and Key Results (OKRs), and maturity assessments to improve transformation performance. Whether you are a transformation manager, IT leader, service management professional, or digital change practitioner, this course provides practical guidance for managing change and delivering sustainable organisational value."],
    sections: [{"title":"What You Will Learn","items":["The core concepts of ITIL® Transformation and how transformation connects with the ITIL® Value System and Product and Service Lifecycle","How to apply the ITIL® Transformation Model, including its layers, stages, and steps","How to manage transformation in complex, uncertain, and rapidly changing organisational environments","The different transformation initiation, governance, and execution patterns and how to select appropriate approaches","How to align transformation governance with strategic objectives, accountability, and organisational priorities","How to plan, coordinate, and execute transformation initiatives across teams, products, and services","How to measure transformation progress, evaluate outcomes, and demonstrate business value","How to embed continual learning, feedback, and improvement throughout transformation activities","How to use value stream mapping, Objectives and Key Results (OKRs), and the ITIL® Maturity Model to support transformation decisions","How the ITIL® AI Capability Model and AI governance support transformation readiness, responsible adoption, and adaptive execution"]},{"title":"Why Take This Certification","items":["Globally recognised: Earn a specialist ITIL® certification through PeopleCert's official certification scheme.","Transformation-focused: Develop the ability to manage change across digital products, services, and organisational functions.","Future-focused: Understand how AI-enabled environments and emerging technologies influence transformation planning and execution.","Governance-driven: Learn how to balance accountability, oversight, flexibility, and effective delivery.","Value-oriented: Build the skills to measure outcomes, improve performance, and sustain transformation benefits.","Professional progression: Complete a core module that supports progression through the ITIL® Practice Manager, Managing Professional, and Strategic Leader pathways."]},{"title":"Who Should Attend","items":["Digital transformation managers and transformation leads","IT directors, technology leaders, and senior IT managers","IT service management and service delivery professionals","Project and programme managers responsible for organisational change","Business change managers and transformation consultants","Digital product and service managers","Portfolio managers and professionals involved in strategic initiatives","Governance, risk, and compliance professionals","Continual improvement and organisational development specialists","Professionals responsible for AI adoption, operating model changes, and business transformation"]},{"title":"How KOMBAN Prepares You","items":["Structured, exam-focused sessions led by experienced trainers","Clear explanations of the ITIL® Transformation Model, its stages, layers, and steps","Real-world examples and case discussions covering governance, execution, and organisational change","Scenario-based exercises to strengthen transformation planning and decision-making skills","Practice questions and mock exams to build exam confidence","Practical guidance on performance measurement, continual learning, value stream mapping, OKRs, and AI governance","Support with exam preparation, prerequisite requirements, and certification planning"]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=ITIL%C2%AE+Transformation#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/itil-transformation-v5.jpg",
      alt: "ITIL® Transformation course banner",
    },
  },
  {
    slug: "itil-transformation-v5-chennai",
    eyebrow: "IT Service Management · Chennai",
    title: "ITIL® Transformation Training in Chennai",
    homeTeaser:
      "ITIL® Transformation training in Chennai with live instructor-led sessions, exam support included, and classroom, online or hybrid delivery. Build and certify with KOMBAN.",
    heroHeadline: "Lead digital transformation and deliver lasting business value in an AI-enabled world",
    heroSubline:
      "Exam-ready ITIL® Transformation training in Chennai with live instructor-led sessions and exam preparation support.",
    overview: [
      "Looking for ITIL® Transformation training in Chennai? KOMBAN offers structured learning for professionals preparing for certification with practical, exam-focused sessions.",
      "At KOMBAN Consulting, we run online and offline batches in Chennai as per client and candidate convenience.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "Core concepts, principles, and practices covered in the ITIL® Transformation syllabus",
          "How to apply the learning in real workplace scenarios",
          "Focused preparation for the certification examination",
        ],
      },
    ],
    primaryCta: {"label":"Enquire Now","href":"/?program=ITIL%C2%AE+Transformation#contact"},
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/itil-transformation-v5.jpg",
      alt: "ITIL® Transformation training in Chennai",
    },
  },
  {
    slug: "itil-ai-governance-v5",
    eyebrow: "IT Service Management",
    title: "ITIL® AI Governance",
    homeTeaser: "ITIL® AI Governance introduces the principles and practices required to govern artificial intelligence responsibly across digital products, services, operations, and organisational workflows. It focuses on AI risk management, accountability, transparency, ethical safeguards, regulatory compliance, and governance maturity, helping professionals balance innovation with trust, safety, and sustainable business value.",
    heroHeadline: "Master responsible AI governance to build trust and unlock business value",
    heroSubline: "Exam-ready training that equips you with the knowledge to assess AI opportunities and risks, establish effective governance controls, and support responsible AI adoption, with the skills to align innovation, accountability, and organisational objectives in an AI-enabled world.",
    overview: ["ITIL® AI Governance is an extension module within the ITIL® Version 5 qualification scheme. It focuses on establishing, implementing, and continually improving governance practices that help organisations adopt and scale artificial intelligence responsibly across their products, services, operations, and decision-making processes.","The certification explores AI fundamentals, governance principles, organisational readiness, AI capability assessment, risk management, and the development of proportionate governance controls. It also examines how the ITIL® AI Capability Model and ITIL® AI Governance Improvement Model help organisations evaluate their current governance arrangements, address emerging risks, and establish effective oversight. Whether you are an IT leader, AI specialist, risk professional, or business manager, this course provides practical guidance for enabling trustworthy AI adoption while protecting organisational and stakeholder interests."],
    sections: [{"title":"What You Will Learn","items":["The core concepts of ITIL®, AI fundamentals, and AI governance in modern organisational environments","The benefits, opportunities, limitations, and risks associated with adopting artificial intelligence","How AI influences digital products, services, operations, workflows, and organisational decision-making","The principles of good AI governance, including accountability, transparency, trust, and responsible use","How to assess AI governance maturity and identify gaps in existing policies, controls, and organisational practices","How to apply the ITIL® AI Capability Model to evaluate AI capabilities and determine appropriate governance requirements","How to use the ITIL® AI Governance Improvement Model to assess current arrangements, plan improvements, and monitor governance effectiveness","How to establish appropriate AI governance controls, responsibilities, oversight mechanisms, and escalation procedures","How regulatory requirements and other governance frameworks influence AI policies, risk management, and compliance","How to integrate AI governance with existing organisational governance structures, risk management practices, and management frameworks","How to monitor AI governance performance and continually improve controls as technologies, risks, and business requirements evolve"]},{"title":"Why Take This Certification","items":["Globally recognised: Earn an AI governance certification through PeopleCert's official ITIL® certification scheme.","Future-focused: Develop practical knowledge for governing AI adoption in rapidly evolving digital environments.","Risk-aware: Learn how to identify AI-related risks and establish proportionate governance controls.","Trust and accountability: Strengthen your understanding of transparency, ethical safeguards, oversight, and responsible decision-making.","Business-aligned: Understand how to balance AI innovation with organisational objectives, regulatory expectations, and stakeholder needs.","Flexible learning pathway: Pursue this standalone extension certification without a mandatory prerequisite or the need to complete an ITIL® designation pathway."]},{"title":"Who Should Attend","items":["IT directors and digital transformation leaders","AI governance specialists and responsible AI professionals","Governance, risk, and compliance (GRC) professionals","AI, data science, automation, and technology specialists","Digital product managers and product owners","IT service managers and service delivery professionals","Business leaders responsible for AI adoption and organisational strategy","Information security, privacy, and risk management professionals","Operations managers and professionals overseeing AI-enabled workflows","Consultants advising organisations on AI governance, compliance, and digital transformation","Professionals responsible for implementing responsible AI practices across their organisations"]},{"title":"How KOMBAN Prepares You","items":["Structured, exam-focused sessions led by experienced trainers","Clear explanations of AI governance principles, concepts, models, and terminology","Real-world examples and case discussions covering AI opportunities, risks, and organisational challenges","Scenario-based exercises to strengthen AI governance assessment and decision-making skills","Practice questions and mock exams to build exam confidence","Practical guidance on the ITIL® AI Capability Model, governance improvement, risk assessment, and control design","Support with exam preparation and guidance on applying responsible AI governance in the workplace"]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=ITIL%C2%AE+AI+Governance#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/itil-ai-governance-v5.jpg",
      alt: "ITIL® AI Governance course banner",
    },
  },
  {
    slug: "itil-ai-governance-v5-chennai",
    eyebrow: "IT Service Management · Chennai",
    title: "ITIL® AI Governance Training in Chennai",
    homeTeaser:
      "ITIL® AI Governance training in Chennai with live instructor-led sessions, PeopleCert exam voucher included, and classroom, online or hybrid delivery. Learn responsible AI governance with KOMBAN.",
    heroHeadline: "Master responsible AI governance to build trust and unlock business value",
    heroSubline:
      "Exam-ready ITIL® AI Governance training in Chennai that equips you to assess AI opportunities and risks and establish effective governance controls.",
    overview: [
      "Looking for ITIL® AI Governance training in Chennai? KOMBAN offers structured learning for professionals who want to govern artificial intelligence responsibly across products, services, and operations.",
      "The programme covers AI fundamentals, governance principles, organisational readiness, risk management, and proportionate governance controls.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "The core concepts of ITIL®, AI fundamentals, and AI governance in modern organisational environments",
          "The principles of good AI governance, including accountability, transparency, trust, and responsible use",
          "How to apply the ITIL® AI Capability Model and AI Governance Improvement Model",
        ],
      },
    ],
    primaryCta: {
      label: "Enquire Now",
      href: "/?program=ITIL%C2%AE+AI+Governance#contact",
    },
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/itil-ai-governance-v5.jpg",
      alt: "ITIL® AI Governance training in Chennai",
    },
  },
  {
    slug: "itil-ai-governance-v5-hyderabad",
    eyebrow: "IT Service Management · Hyderabad",
    title: "ITIL® AI Governance (Version 5) Training in Hyderabad",
    homeTeaser:
      "ITIL® AI Governance (Version 5) training in Hyderabad with live instructor-led sessions, PeopleCert exam voucher included, and online, onsite corporate or hybrid delivery. Learn responsible AI governance with KOMBAN.",
    heroHeadline:
      "Develop the knowledge to govern artificial intelligence responsibly and support trustworthy AI adoption",
    heroSubline:
      "Exam-ready ITIL® AI Governance training in Hyderabad covering AI governance principles, organisational readiness, risk management and PeopleCert certification preparation.",
    overview: [
      "Looking for ITIL AI Governance training in Hyderabad? KOMBAN Consulting provides structured, instructor-led ITIL® AI Governance (Version 5) training for professionals who want to understand how organisations can adopt, manage and scale artificial intelligence responsibly.",
      "The programme covers AI governance principles, the ITIL AI Capability Model, the AI Governance Improvement Model, organisational readiness, risk management, accountability and proportionate governance controls.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "AI fundamentals and responsible AI governance principles",
          "How to apply the ITIL AI Capability Model and AI Governance Improvement Model",
          "AI risk management, accountability, transparency and regulatory considerations",
        ],
      },
    ],
    primaryCta: {
      label: "Enquire Now",
      href: "/?program=ITIL%C2%AE+AI+Governance#contact",
    },
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/itil-ai-governance-v5.jpg",
      alt: "ITIL® AI Governance (Version 5) training in Hyderabad",
    },
  },
  {
    slug: "itil-ai-governance-v5-bengaluru",
    eyebrow: "IT Service Management · Bengaluru",
    title: "ITIL® AI Governance (Version 5) Training in Bengaluru",
    homeTeaser:
      "ITIL® AI Governance (Version 5) training in Bengaluru with live instructor-led sessions, PeopleCert exam voucher included, and online, onsite corporate or hybrid delivery. Learn responsible AI governance with KOMBAN.",
    heroHeadline:
      "Learn responsible AI governance, risk management and prepare for the PeopleCert exam",
    heroSubline:
      "Looking for ITIL AI Governance training in Bengaluru? KOMBAN offers instructor-led training covering AI fundamentals, governance models and organisational readiness.",
    overview: [
      "Looking for ITIL AI Governance training in Bengaluru? KOMBAN offers instructor-led training for professionals who want to understand how organisations can govern artificial intelligence responsibly across digital products, services, operations and business processes.",
      "The programme covers AI fundamentals, responsible AI governance, organisational readiness, risk management and the ITIL AI Capability Model and AI Governance Improvement Model.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "AI fundamentals and responsible AI governance principles",
          "How to apply the ITIL AI Capability Model and AI Governance Improvement Model",
          "AI risk management, accountability, transparency and regulatory considerations",
        ],
      },
    ],
    primaryCta: {
      label: "Enquire Now",
      href: "/?program=ITIL%C2%AE+AI+Governance#contact",
    },
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/itil-ai-governance-v5.jpg",
      alt: "ITIL® AI Governance (Version 5) training in Bengaluru",
    },
  },
  {
    slug: "itil-ai-governance-v5-pune",
    eyebrow: "IT Service Management · Pune",
    title: "ITIL® AI Governance (Version 5) Training in Pune",
    homeTeaser:
      "ITIL® AI Governance (Version 5) training in Pune with live instructor-led sessions, PeopleCert exam voucher included, and online, onsite corporate or hybrid delivery. Learn responsible AI governance with KOMBAN.",
    heroHeadline:
      "Learn responsible AI governance, risk management and prepare for the PeopleCert certification exam",
    heroSubline:
      "Looking for ITIL AI Governance training in Pune? KOMBAN offers instructor-led training covering AI fundamentals, governance models and organisational readiness.",
    overview: [
      "Looking for ITIL AI Governance training in Pune? KOMBAN offers instructor-led training for professionals who want to understand how organisations can govern artificial intelligence responsibly across digital products, services, operations and business processes.",
      "The programme covers AI fundamentals, responsible AI governance, organisational readiness, risk management and the ITIL AI Capability Model and AI Governance Improvement Model.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "AI fundamentals and responsible AI governance principles",
          "How to apply the ITIL AI Capability Model and AI Governance Improvement Model",
          "AI risk management, accountability, transparency and regulatory considerations",
        ],
      },
    ],
    primaryCta: {
      label: "Enquire Now",
      href: "/?program=ITIL%C2%AE+AI+Governance#contact",
    },
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/itil-ai-governance-v5.jpg",
      alt: "ITIL® AI Governance (Version 5) training in Pune",
    },
  },
  {
    slug: "itil-ai-governance-v5-kochi",
    eyebrow: "IT Service Management · Kochi",
    title: "ITIL® AI Governance (Version 5) Training in Kochi",
    homeTeaser:
      "ITIL® AI Governance (Version 5) training in Kochi with live instructor-led sessions, PeopleCert exam voucher included, and online, onsite corporate or hybrid delivery. Learn responsible AI governance with KOMBAN.",
    heroHeadline:
      "Learn responsible AI governance, risk management and prepare for the PeopleCert exam",
    heroSubline:
      "Looking for ITIL AI Governance training in Kochi? KOMBAN offers instructor-led training covering AI fundamentals, governance models and organisational readiness.",
    overview: [
      "Looking for ITIL AI Governance training in Kochi? KOMBAN offers instructor-led training for professionals who want to understand how organisations can govern artificial intelligence responsibly across digital products, services, operations and business processes.",
      "The programme covers AI fundamentals, responsible AI governance, organisational readiness, risk management and the ITIL AI Capability Model and AI Governance Improvement Model.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "AI fundamentals and responsible AI governance principles",
          "How to apply the ITIL AI Capability Model and AI Governance Improvement Model",
          "AI risk management, accountability, transparency and regulatory considerations",
        ],
      },
    ],
    primaryCta: {
      label: "Enquire Now",
      href: "/?program=ITIL%C2%AE+AI+Governance#contact",
    },
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/itil-ai-governance-v5.jpg",
      alt: "ITIL® AI Governance (Version 5) training in Kochi",
    },
  },
  {
    slug: "itil-4-specialist-cai",
    eyebrow: "IT Service Management",
    title: "ITIL® 4 Specialist: Collaborate, Assure and Improve",
    homeTeaser: "ITIL® 4 Specialist: Collaborate, Assure and Improve develops the knowledge and skills required to strengthen collaboration, service quality, supplier relationships, information security, and continual improvement. It covers five essential ITIL® practices, helping professionals improve stakeholder engagement, manage service commitments, assess performance, and ensure that digital products and services deliver consistent business value.",
    heroHeadline: "Strengthen collaboration, service assurance, and continual improvement",
    heroSubline: "Exam-ready training that equips you with the knowledge to apply five essential ITIL® practices, improve stakeholder relationships, manage suppliers effectively, and enhance service performance, with the skills to support secure, reliable, and value-driven service delivery.",
    overview: ["ITIL® 4 Specialist: Collaborate, Assure and Improve is a practice-based certification that covers five key ITIL® management practices: Relationship Management, Supplier Management, Service Level Management, Continual Improvement, and Information Security Management.","The course explores how organisations build productive stakeholder relationships, manage supplier performance, establish meaningful service levels, improve services continuously, and protect information assets. It also examines practice success factors, key performance metrics, roles and responsibilities, and the use of information and technology to support effective service management. Whether you work in IT operations, service management, supplier coordination, information security, or continual improvement, this course provides practical guidance for enhancing collaboration, assurance, and service outcomes."],
    sections: [{"title":"What You Will Learn","items":["The core concepts, principles, and terminology of the five ITIL® practices covered in the module","How to establish, manage, and improve relationships with customers, stakeholders, partners, and suppliers","How to evaluate supplier performance, manage supplier relationships, and support effective sourcing decisions","How to define, agree, monitor, and review service levels in line with business and customer requirements","How to establish a continual improvement culture and identify opportunities to enhance products, services, and workflows","How to apply information security management principles to protect organisational information and support business resilience","The practice success factors, key activities, and metrics used to evaluate and improve practice performance","How roles, responsibilities, competencies, and organisational structures support effective service management","How information, technology, partners, and suppliers enable collaboration, assurance, and continual improvement","How to integrate the five practices into service value streams to improve service quality and customer satisfaction"]},{"title":"Why Take This Certification","items":["Globally recognised: Earn an industry-recognised ITIL® certification through PeopleCert's official certification scheme.","Collaboration-focused: Improve your ability to manage stakeholder relationships and work effectively with suppliers and partners.","Quality-driven: Learn how to define and monitor service levels and improve service performance.","Security-conscious: Strengthen your understanding of information security management and organisational risk.","Improvement-oriented: Develop practical skills to identify improvement opportunities and measure results.","Career-ready: Build capabilities relevant to IT service management, supplier management, service quality, and operational improvement roles."]},{"title":"Who Should Attend","items":["IT service managers and service delivery professionals","IT operations managers and support team leaders","Supplier and vendor management professionals","Service level managers and relationship managers","Information security and risk management professionals","Continual improvement specialists","IT consultants and business analysts","Service desk and technical support professionals","Professionals responsible for service quality, governance, and stakeholder engagement","IT managers seeking to strengthen collaboration and service assurance capabilities"]},{"title":"How KOMBAN Prepares You","items":["Structured, exam-focused sessions led by experienced trainers","Clear explanations of the five ITIL® practices and their practical applications","Real-world examples and case discussions covering supplier relationships, service levels, and information security","Practice questions and mock exams to build exam confidence","Practical guidance on continual improvement, practice metrics, and stakeholder collaboration","Support with exam preparation, prerequisite requirements, and certification planning"]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=ITIL%C2%AE+4+Specialist%3A+Collaborate%2C+Assure+and+Improve#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/itil-4-specialist-cai.jpg",
      alt: "ITIL® 4 Specialist: Collaborate, Assure and Improve course banner",
    },
  },
  {
    slug: "itil-4-specialist-cai-chennai",
    eyebrow: "IT Service Management · Chennai",
    title: "ITIL® 4 Specialist: Collaborate, Assure and Improve Training in Chennai",
    homeTeaser:
      "ITIL® 4 Specialist: Collaborate, Assure and Improve training in Chennai with live instructor-led sessions, exam support included, and classroom, online or hybrid delivery. Build and certify with KOMBAN.",
    heroHeadline: "Strengthen collaboration, service assurance, and continual improvement",
    heroSubline:
      "Exam-ready ITIL® 4 Specialist: Collaborate, Assure and Improve training in Chennai with live instructor-led sessions and exam preparation support.",
    overview: [
      "Looking for ITIL® 4 Specialist: Collaborate, Assure and Improve training in Chennai? KOMBAN offers structured learning for professionals preparing for certification with practical, exam-focused sessions.",
      "At KOMBAN Consulting, we run online and offline batches in Chennai as per client and candidate convenience.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "Core concepts, principles, and practices covered in the ITIL® 4 Specialist: Collaborate, Assure and Improve syllabus",
          "How to apply the learning in real workplace scenarios",
          "Focused preparation for the certification examination",
        ],
      },
    ],
    primaryCta: {"label":"Enquire Now","href":"/?program=ITIL%C2%AE+4+Specialist%3A+Collaborate%2C+Assure+and+Improve#contact"},
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/itil-4-specialist-cai.jpg",
      alt: "ITIL® 4 Specialist: Collaborate, Assure and Improve training in Chennai",
    },
  },
  {
    slug: "itil-4-specialist-cai-hyderabad",
    eyebrow: "IT Service Management · Hyderabad",
    title: "ITIL® 4 Specialist: Collaborate, Assure and Improve Training in Hyderabad",
    homeTeaser:
      "ITIL® 4 Specialist: Collaborate, Assure and Improve training in Hyderabad with live instructor-led sessions, exam support included, and classroom, online or hybrid delivery. Build and certify with KOMBAN.",
    heroHeadline: "Strengthen collaboration, service assurance, and continual improvement",
    heroSubline:
      "Exam-ready ITIL® 4 Specialist: Collaborate, Assure and Improve training in Hyderabad with live instructor-led sessions and exam preparation support.",
    overview: [
      "Looking for ITIL® 4 Specialist: Collaborate, Assure and Improve training in Hyderabad? KOMBAN offers structured learning for professionals preparing for certification with practical, exam-focused sessions.",
      "At KOMBAN Consulting, we run online and offline batches in Hyderabad as per client and candidate convenience.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "Core concepts, principles, and practices covered in the ITIL® 4 Specialist: Collaborate, Assure and Improve syllabus",
          "How to apply the learning in real workplace scenarios",
          "Focused preparation for the certification examination",
        ],
      },
    ],
    primaryCta: {"label":"Enquire Now","href":"/?program=ITIL%C2%AE+4+Specialist%3A+Collaborate%2C+Assure+and+Improve#contact"},
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/itil-4-specialist-cai.jpg",
      alt: "ITIL® 4 Specialist: Collaborate, Assure and Improve training in Hyderabad",
    },
  },
  {
    slug: "itil-4-specialist-pic",
    eyebrow: "IT Service Management",
    title: "ITIL® 4 Specialist: Plan, Implement and Control",
    homeTeaser: "ITIL® 4 Specialist: Plan, Implement and Control develops the knowledge and skills required to manage changes, deployments, releases, service configurations, and IT assets effectively. It focuses on controlled implementation, risk management, asset lifecycle management, configuration accuracy, and service stability, helping professionals coordinate IT changes while minimising disruption and maintaining reliable service delivery.",
    heroHeadline: "Master change, deployment, and control practices for reliable IT service delivery",
    heroSubline: "Exam-ready training that equips you with the knowledge to plan and control changes, manage deployments and releases, maintain accurate service configuration information, and optimise IT assets, with the skills to improve operational efficiency and minimise service disruption.",
    overview: ["ITIL® 4 Specialist: Plan, Implement and Control is a practice-based certification covering five essential ITIL® management practices: Change Enablement, Deployment Management, Release Management, Service Configuration Management, and IT Asset Management.","The course explores how organisations assess and authorise changes, coordinate deployments, manage releases, maintain reliable configuration information, and oversee IT assets throughout their lifecycles. It also covers practice success factors, key metrics, roles and responsibilities, and the integration of these practices into service value streams. Whether you work in IT operations, change management, infrastructure, software delivery, or configuration management, this course provides practical guidance for implementing changes safely, maintaining control, and supporting dependable digital services."],
    sections: [{"title":"What You Will Learn","items":["The core concepts, principles, and terminology of the five ITIL® practices covered in the module","How to assess, prioritise, authorise, and manage changes while balancing risk and business value","How to plan, coordinate, and control deployments across development, testing, and production environments","How to manage releases and ensure that new or changed services and features are available for use","How to maintain accurate information about service components, configuration items, and their relationships","How to manage IT assets throughout their lifecycles, including acquisition, utilisation, maintenance, and disposal","How to assess risks, minimise disruption, and maintain service stability during changes and deployments","The practice success factors, key activities, roles, and metrics used to evaluate performance and effectiveness","How information, technology, automation, and supporting tools enable effective planning, implementation, and control","How to integrate the five practices into service value streams to improve coordination, traceability, and operational efficiency"]},{"title":"Why Take This Certification","items":["Globally recognised: Earn an industry-recognised ITIL® certification through PeopleCert's official certification scheme.","Control-focused: Develop practical knowledge of managing changes, releases, deployments, configurations, and IT assets.","Risk-aware: Learn how to assess change risks and reduce disruption to business-critical services.","Operationally effective: Improve coordination, traceability, and control across IT service management activities.","Value-driven: Understand how effective asset and configuration management support service reliability and cost optimisation.","Career-ready: Build capabilities relevant to change management, release management, IT asset management, configuration management, and IT operations roles."]},{"title":"Who Should Attend","items":["IT service managers and IT operations professionals","Change enablement and change management practitioners","Release managers and deployment coordinators","IT asset managers and configuration managers","Infrastructure and systems administrators","Software delivery and DevOps professionals","Service transition and implementation teams","IT support and technical operations professionals","Configuration management database (CMDB) administrators","Professionals responsible for change governance, service stability, and operational control"]},{"title":"How KOMBAN Prepares You","items":["Structured, exam-focused sessions led by experienced trainers","Clear explanations of the five ITIL® practices and their practical applications","Real-world examples and case discussions covering change approval, deployment coordination, and release planning","Practice questions and mock exams to build exam confidence","Practical guidance on configuration control, IT asset lifecycle management, risk assessment, and performance metrics","Support with exam preparation, prerequisite requirements, and certification planning"]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=ITIL%C2%AE+4+Specialist%3A+Plan%2C+Implement+and+Control#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/itil-4-specialist-pic.jpg",
      alt: "ITIL® 4 Specialist: Plan, Implement and Control course banner",
    },
  },
  {
    slug: "itil-4-specialist-pic-chennai",
    eyebrow: "IT Service Management · Chennai",
    title: "ITIL® 4 Specialist: Plan, Implement and Control Training in Chennai",
    homeTeaser:
      "ITIL® 4 Specialist: Plan, Implement and Control training in Chennai with live instructor-led sessions, exam support included, and classroom, online or hybrid delivery. Build and certify with KOMBAN.",
    heroHeadline: "Master change, deployment, and control practices for reliable IT service delivery",
    heroSubline:
      "Exam-ready ITIL® 4 Specialist: Plan, Implement and Control training in Chennai with live instructor-led sessions and exam preparation support.",
    overview: [
      "Looking for ITIL® 4 Specialist: Plan, Implement and Control training in Chennai? KOMBAN offers structured learning for professionals preparing for certification with practical, exam-focused sessions.",
      "At KOMBAN Consulting, we run online and offline batches in Chennai as per client and candidate convenience.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "Core concepts, principles, and practices covered in the ITIL® 4 Specialist: Plan, Implement and Control syllabus",
          "How to apply the learning in real workplace scenarios",
          "Focused preparation for the certification examination",
        ],
      },
    ],
    primaryCta: {"label":"Enquire Now","href":"/?program=ITIL%C2%AE+4+Specialist%3A+Plan%2C+Implement+and+Control#contact"},
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/itil-4-specialist-pic.jpg",
      alt: "ITIL® 4 Specialist: Plan, Implement and Control training in Chennai",
    },
  },
  {
    slug: "itil-4-specialist-pic-hyderabad",
    eyebrow: "IT Service Management · Hyderabad",
    title: "ITIL® 4 Specialist: Plan, Implement and Control Training in Hyderabad",
    homeTeaser:
      "ITIL® 4 Specialist: Plan, Implement and Control training in Hyderabad with live instructor-led sessions, exam support included, and classroom, online or hybrid delivery. Build and certify with KOMBAN.",
    heroHeadline: "Master change, deployment, and control practices for reliable IT service delivery",
    heroSubline:
      "Exam-ready ITIL® 4 Specialist: Plan, Implement and Control training in Hyderabad with live instructor-led sessions and exam preparation support.",
    overview: [
      "Looking for ITIL® 4 Specialist: Plan, Implement and Control training in Hyderabad? KOMBAN offers structured learning for professionals preparing for certification with practical, exam-focused sessions.",
      "At KOMBAN Consulting, we run online and offline batches in Hyderabad as per client and candidate convenience.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "Core concepts, principles, and practices covered in the ITIL® 4 Specialist: Plan, Implement and Control syllabus",
          "How to apply the learning in real workplace scenarios",
          "Focused preparation for the certification examination",
        ],
      },
    ],
    primaryCta: {"label":"Enquire Now","href":"/?program=ITIL%C2%AE+4+Specialist%3A+Plan%2C+Implement+and+Control#contact"},
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/itil-4-specialist-pic.jpg",
      alt: "ITIL® 4 Specialist: Plan, Implement and Control training in Hyderabad",
    },
  },
  {
    slug: "itil-4-specialist-msf",
    eyebrow: "IT Service Management",
    title: "ITIL® 4 Specialist: Monitor, Support and Fulfil",
    homeTeaser: "The ITIL® 4 Specialist: Monitor, Support and Fulfil certification helps IT professionals strengthen service operations by developing practical knowledge of incident management, service desk operations, service request management, monitoring and event management, and problem management. Learn how to identify service issues, respond to incidents, fulfil user requests efficiently, and improve the reliability and quality of IT services.",
    heroHeadline: "Improve IT Service Operations with Effective Monitoring, Support, and Fulfilment",
    heroSubline: "Build the skills to monitor IT services, resolve incidents, support users, manage service requests, and identify the root causes of recurring problems. The ITIL® 4 Specialist: Monitor, Support and Fulfil certification helps professionals apply ITIL practices to improve operational performance, enhance user satisfaction, and deliver reliable IT services. (Enquire Now)",
    overview: ["The ITIL® 4 Specialist: Monitor, Support and Fulfil certification focuses on five essential ITIL 4 management practices: Incident Management, Service Desk, Service Request Management, Monitoring and Event Management, and Problem Management.","This certification helps learners understand how these practices work together across IT service operations. It covers the key concepts, processes, roles, performance measures, and enabling technologies required to monitor service health, respond to disruptions, support users, fulfil service requests, and reduce the impact of recurring incidents.","Through this learning, IT professionals can develop a structured approach to operational support, strengthen collaboration between teams, and contribute to consistent service delivery and continual improvement."],
    sections: [{"title":"What You Will Learn","items":["Incident Management: Understand how to restore normal service operation quickly and minimise the impact of incidents on users and business activities.","Service Desk Operations: Learn how the service desk acts as a central point of contact between service providers and users, supporting effective communication and user experience.","Service Request Management: Understand how to handle predefined, user-initiated service requests efficiently and consistently.","Monitoring and Event Management: Learn how to observe services and service components, identify significant events, and support timely responses to potential issues.","Problem Management: Develop an understanding of identifying actual and potential causes of incidents, managing workarounds and known errors, and reducing the likelihood of recurrence.","Practice Processes and Workflows: Explore key activities and how the five practices integrate into IT service value streams.","Roles, Responsibilities, and Competencies: Understand the capabilities and responsibilities needed for effective service monitoring, support, and fulfilment.","Metrics and Continual Improvement: Learn how practice success factors and key metrics can help assess performance and identify opportunities for improvement.","Technology and Supplier Collaboration: Understand how tools, information, partners, and suppliers can enable more effective service operations."]},{"title":"Why Take This Certification","items":["Strengthen Operational Performance: Develop a structured approach to handling service interruptions, support activities, and user requests.","Improve User Satisfaction: Enhance service desk effectiveness, communication, and the overall user support experience.","Reduce Recurring Issues: Understand problem management techniques that help identify root causes and prevent repeated incidents.","Support Reliable IT Services: Learn how monitoring and event management can help teams identify issues and respond appropriately.","Improve Cross-Team Collaboration: Understand how service operations practices work together to support end-to-end service delivery.","Build Professional Credibility: Demonstrate knowledge of key ITIL 4 service operation and support practices.","Support Career Development: Strengthen skills relevant to IT service management, IT operations, service desk, incident management, and support leadership roles."]},{"title":"Who Should Attend","items":["IT professionals involved in service operations and IT service management.","Service desk analysts, service desk managers, and technical support professionals.","Incident managers and problem management professionals.","IT operations engineers and monitoring teams.","Service request coordinators and fulfilment teams.","IT service managers and operational team leaders.","Professionals responsible for service performance, user experience, and continual improvement.","Individuals seeking to strengthen their ITIL 4 practice knowledge and advance their service management careers."]},{"title":"How KOMBAN Prepares You","items":["Structured Learning: Build an understanding of the five ITIL practices and their role in effective service operations.","Practice-Focused Coverage: Explore incident handling, service desk operations, service request fulfilment, monitoring, event management, and problem management.","Process Understanding: Learn how activities, roles, responsibilities, and workflows support effective operational outcomes.","Real-World Application: Connect ITIL concepts with common service support scenarios and operational challenges.","Performance and Improvement Focus: Understand the role of metrics, practice success factors, and continual improvement in service management.","Exam Preparation: Reinforce key concepts and terminology to help prepare for the certification assessment.","Career-Oriented Learning: Develop knowledge that can support service desk, IT operations, incident management, problem management, and IT service management responsibilities."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=ITIL%C2%AE+4+Specialist%3A+Monitor%2C+Support+and+Fulfil#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/itil-4-specialist-msf.jpg",
      alt: "ITIL® 4 Specialist: Monitor, Support and Fulfil course banner",
    },
  },
  {
    slug: "itil-4-specialist-msf-chennai",
    eyebrow: "IT Service Management · Chennai",
    title: "ITIL® 4 Specialist: Monitor, Support and Fulfil Training in Chennai",
    homeTeaser:
      "ITIL® 4 Specialist: Monitor, Support and Fulfil training in Chennai with live instructor-led sessions, exam support included, and classroom, online or hybrid delivery. Build and certify with KOMBAN.",
    heroHeadline: "Improve IT Service Operations with Effective Monitoring, Support, and Fulfilment",
    heroSubline:
      "Exam-ready ITIL® 4 Specialist: Monitor, Support and Fulfil training in Chennai with live instructor-led sessions and exam preparation support.",
    overview: [
      "Looking for ITIL® 4 Specialist: Monitor, Support and Fulfil training in Chennai? KOMBAN offers structured learning for professionals preparing for certification with practical, exam-focused sessions.",
      "At KOMBAN Consulting, we run online and offline batches in Chennai as per client and candidate convenience.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "Core concepts, principles, and practices covered in the ITIL® 4 Specialist: Monitor, Support and Fulfil syllabus",
          "How to apply the learning in real workplace scenarios",
          "Focused preparation for the certification examination",
        ],
      },
    ],
    primaryCta: {"label":"Enquire Now","href":"/?program=ITIL%C2%AE+4+Specialist%3A+Monitor%2C+Support+and+Fulfil#contact"},
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/itil-4-specialist-msf.jpg",
      alt: "ITIL® 4 Specialist: Monitor, Support and Fulfil training in Chennai",
    },
  },
  {
    slug: "professional-scrum-master-i-psm-i",
    eyebrow: "Scrum and Agile",
    title: "Professional Scrum Master I (PSM I) Training",
    homeTeaser: "Join KOMBAN's 2-day PSM I training. Learn Scrum accountabilities, events and artifacts through practical sessions and assessment preparation. Enquire today.",
    heroHeadline: "Build your understanding of Agile and Scrum",
    heroSubline: "Instructor-led Professional Scrum Master I (PSM I) training covering the Scrum framework, accountabilities, events, artifacts and commitments, with preparation for the Scrum.org PSM I assessment.",
    overview: ["Professional Scrum Master I (PSM I) is a foundational certification from Scrum.org that validates your understanding of the Scrum framework and the responsibilities of a Scrum Master. It introduces the principles of empiricism, transparency, inspection, and adaptation, helping professionals understand how Scrum supports effective teamwork and continuous value delivery.","The course covers Scrum accountabilities, events, artifacts, and commitments, along with the Scrum values that guide successful implementation. Whether you are beginning your Agile journey or looking to formalise your existing Scrum knowledge, this course provides a practical foundation for working effectively in Scrum-based environments."],
    sections: [{"title":"What You Will Learn","items":["The fundamentals of Scrum, including empiricism, Scrum values, transparency, inspection, and adaptation","The accountabilities of the Scrum Master, Product Owner, and Developers","The purpose and application of Scrum events, including Sprint Planning, Daily Scrum, Sprint Review, and Sprint Retrospective","Scrum artifacts and their commitments, including the Product Backlog, Sprint Backlog, and Increment","How to support self-managing teams through collaboration, facilitation, and continuous improvement","The role of the Scrum Master in removing impediments and promoting effective team interactions","How Scrum supports product value, stakeholder engagement, and iterative delivery","How to apply Scrum concepts to practical workplace scenarios and prepare for the PSM I assessment"]},{"title":"Why Take This Certification","items":["Globally recognised: Validate your Scrum knowledge through Scrum.org's Professional Scrum certification.","Strong foundation: Develop a clear understanding of Scrum principles, accountabilities, events, and artifacts.","Career-ready: Build foundational knowledge relevant to Scrum Master, project coordination, Agile delivery, and product development roles.","Practical knowledge: Understand how Scrum encourages collaboration, adaptability, transparency, and continuous improvement.","Gateway to more: Establish a foundation for advanced Professional Scrum learning and further Agile career development."]},{"title":"Who Should Attend","items":["Professionals starting their Agile or Scrum journey","Aspiring Scrum Masters and Agile practitioners","Project managers and project coordinators","Business analysts and product team members","Software developers, testers, and quality assurance professionals","Product Owners and professionals involved in product delivery","Team leaders and managers working with cross-functional teams","Professionals seeking to validate their understanding of the Scrum framework"]},{"title":"How KOMBAN Prepares You","items":["Structured, exam-focused sessions led by experienced trainers","Clear explanations of Scrum principles, accountabilities, events, and artifacts","Real-world examples and practical Scrum scenarios","Interactive discussions on team collaboration, impediments, and continuous improvement","Practice questions and mock assessments to build exam confidence","Guidance on PSM I assessment preparation and certification requirements","Post-course guidance on progressing to advanced Scrum and Agile certifications"]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=PROFESSIONAL+SCRUM+MASTER+I+%28PSM+I%29#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/professional-scrum-master-i-psm-i.jpg",
      alt: "PROFESSIONAL SCRUM MASTER I (PSM I) course banner",
    },
  },
  {
    slug: "professional-scrum-master-i-psm-i-chennai",
    eyebrow: "Scrum and Agile · Chennai",
    title: "Professional Scrum Master I (PSM I) Training in Chennai",
    homeTeaser:
      "Join KOMBAN's 2-day PSM I training in Chennai. Learn Scrum accountabilities, events and artifacts through instructor-led sessions and exam preparation.",
    heroHeadline: "Build your understanding of Agile and Scrum",
    heroSubline:
      "Instructor-led Professional Scrum Master I (PSM I) training in Chennai covering the Scrum framework, accountabilities, events, artifacts and assessment preparation.",
    overview: [
      "KOMBAN Consulting offers Professional Scrum Master I training for individuals and organisations in Chennai who want to strengthen their understanding of Scrum and prepare for the official Scrum.org assessment.",
      "Online, classroom and hybrid delivery arrangements are available, subject to batch availability. Classroom sessions can be arranged at KOMBAN's OMR, Kazhipattur office or at client premises.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "Scrum theory, empiricism, values and the Scrum framework",
          "Scrum Team accountabilities, events, artifacts and commitments",
          "Assessment preparation for the Scrum.org PSM I assessment",
        ],
      },
    ],
    primaryCta: {"label":"Enquire Now","href":"/?program=PROFESSIONAL+SCRUM+MASTER+I+%28PSM+I%29#contact"},
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/professional-scrum-master-i-psm-i.jpg",
      alt: "PROFESSIONAL SCRUM MASTER I (PSM I) training in Chennai",
    },
  },
  {
    slug: "professional-scrum-master-i-psm-i-bengaluru",
    eyebrow: "Scrum and Agile · Bengaluru",
    title: "Professional Scrum Master I (PSM I) Training in Bengaluru",
    homeTeaser:
      "Join KOMBAN's 2-day PSM I training in Bengaluru. Learn Scrum principles, team accountabilities and exam preparation online or at your office.",
    heroHeadline: "Build your Scrum knowledge and prepare for the PSM I certification",
    heroSubline:
      "Instructor-led Professional Scrum Master I (PSM I) training in Bengaluru covering the Scrum framework, accountabilities, events, artifacts and assessment preparation.",
    overview: [
      "KOMBAN offers Professional Scrum Master I training for individuals and organisations in Bengaluru who want to strengthen their understanding of Scrum and prepare for the Scrum.org PSM I assessment.",
      "Live virtual training is available, with classroom delivery at client-office premises in Bengaluru on request and hybrid delivery by arrangement.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "Scrum theory, empiricism, values and the Scrum framework",
          "Scrum Team accountabilities, events, artifacts and commitments",
          "Assessment preparation for the Scrum.org PSM I assessment",
        ],
      },
    ],
    primaryCta: {
      label: "Enquire Now",
      href: "/?program=PROFESSIONAL+SCRUM+MASTER+I+%28PSM+I%29#contact",
    },
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/professional-scrum-master-i-psm-i.jpg",
      alt: "Professional Scrum Master I (PSM I) training in Bengaluru",
    },
  },
  {
    slug: "professional-scrum-master-i-psm-i-kochi",
    eyebrow: "Scrum and Agile · Kochi",
    title: "Professional Scrum Master I (PSM I) Training in Kochi",
    homeTeaser:
      "Join KOMBAN's 2-day PSM I training in Kochi. Learn Scrum accountabilities, events and artifacts through instructor-led sessions and exam preparation.",
    heroHeadline: "Develop your understanding of Agile and Scrum",
    heroSubline:
      "Instructor-led Professional Scrum Master I (PSM I) training in Kochi covering the Scrum framework, accountabilities, events, artifacts and assessment preparation.",
    overview: [
      "KOMBAN offers Professional Scrum Master I training for individuals and organisations in Kochi who want to strengthen their understanding of Scrum and prepare for the official Scrum.org assessment.",
      "Online delivery is available, with classroom arrangements at client-office premises in Kochi on request and hybrid delivery by arrangement.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "Scrum theory, empiricism, values and the Scrum framework",
          "Scrum Team accountabilities, events, artifacts and commitments",
          "Assessment preparation for the Scrum.org PSM I assessment",
        ],
      },
    ],
    primaryCta: {
      label: "Enquire Now",
      href: "/?program=PROFESSIONAL+SCRUM+MASTER+I+%28PSM+I%29#contact",
    },
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/professional-scrum-master-i-psm-i.jpg",
      alt: "Professional Scrum Master I (PSM I) training in Kochi",
    },
  },
  {
    slug: "professional-scrum-master-i-psm-i-pune",
    eyebrow: "Scrum and Agile · Pune",
    title: "Professional Scrum Master I (PSM I) Training in Pune",
    homeTeaser:
      "Join KOMBAN's 2-day PSM I training in Pune. Learn Scrum accountabilities, events and artifacts through instructor-led sessions and exam preparation.",
    heroHeadline: "Build your understanding of Agile and Scrum",
    heroSubline:
      "Instructor-led Professional Scrum Master I (PSM I) training in Pune covering the Scrum framework, accountabilities, events, artifacts and assessment preparation.",
    overview: [
      "KOMBAN offers Professional Scrum Master I training for individuals and organisations in Pune who want to develop their understanding of Scrum and prepare for the official Scrum.org assessment.",
      "Online delivery is available, with classroom arrangements at client-office premises in Pune on request and hybrid delivery by arrangement.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "Scrum theory, empiricism, values and the Scrum framework",
          "Scrum Team accountabilities, events, artifacts and commitments",
          "Assessment preparation for the Scrum.org PSM I assessment",
        ],
      },
    ],
    primaryCta: {
      label: "Enquire Now",
      href: "/?program=PROFESSIONAL+SCRUM+MASTER+I+%28PSM+I%29#contact",
    },
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/professional-scrum-master-i-psm-i.jpg",
      alt: "Professional Scrum Master I (PSM I) training in Pune",
    },
  },
  {
    slug: "professional-scrum-master-advanced-psm-a",
    eyebrow: "Scrum and Agile",
    title: "PROFESSIONAL SCRUM MASTER – ADVANCED (PSM-A)",
    homeTeaser: "Professional Scrum Master – Advanced (PSM-A) develops advanced Scrum Master capabilities, focusing on servant leadership, team coaching, conflict resolution, impediment removal, stakeholder collaboration, and organisational agility. It provides practical guidance for experienced Scrum practitioners seeking to improve team effectiveness, strengthen Agile leadership, and help organisations create an environment that supports continuous improvement and value delivery.",
    heroHeadline: "Advance your Scrum Master expertise and Agile leadership skills",
    heroSubline: "Advanced, practice-focused training that helps experienced Scrum practitioners strengthen their coaching, facilitation, and leadership capabilities while preparing to apply Scrum effectively in complex team and organisational environments.",
    overview: ["Professional Scrum Master – Advanced (PSM-A) is an advanced Scrum Master development course associated with Scrum.org's Professional Scrum learning pathway. It focuses on strengthening the knowledge, behaviours, and practical skills required to help Scrum Teams and organisations improve their effectiveness.","The course explores servant leadership, facilitation, coaching, conflict management, impediment removal, and continuous improvement. It also examines how Scrum Masters support Developers, Product Owners, stakeholders, and organisational leaders in overcoming challenges and creating conditions for successful Scrum implementation. Whether you are an experienced Scrum Master or looking to deepen your Agile leadership capabilities, this course helps you develop a more effective approach to supporting teams and delivering value."],
    sections: [{"title":"What You Will Learn","items":["Advanced Scrum Master responsibilities and how to apply Scrum principles in complex situations","Servant leadership, coaching, mentoring, and facilitation techniques","How to support Developers in improving collaboration, self-management, and delivery effectiveness","How to help Product Owners maximise product value and improve stakeholder engagement","Techniques for identifying and addressing team conflicts, impediments, and organisational barriers","How to build transparency, accountability, trust, and continuous improvement within Scrum Teams","Ways to work with managers and stakeholders to encourage organisational agility","How to identify ineffective Scrum practices and facilitate meaningful improvements","Practical approaches to improving team performance and resolving complex Scrum challenges","How to prepare for advanced Professional Scrum assessment scenarios"]},{"title":"Why Take This Certification","items":["Advanced professional development: Deepen your understanding of the Scrum Master's role and responsibilities.","Stronger leadership: Develop coaching, facilitation, conflict resolution, and servant-leadership capabilities.","Practical problem-solving: Learn how to address complex team dynamics and organisational challenges.","Improved team effectiveness: Build the skills needed to encourage self-management, collaboration, and continuous improvement.","Career advancement: Strengthen your professional profile for experienced Scrum Master, Agile Coach, and Agile delivery leadership roles.","Gateway to more: Support your continued development through advanced Scrum and Agile learning pathways."]},{"title":"Who Should Attend","items":["Practising Scrum Masters seeking to improve their effectiveness","Experienced professionals working with Scrum Teams","Agile Coaches and team coaches","Delivery managers and Agile delivery leads","Project managers working in Agile environments","Scrum Masters preparing for advanced Professional Scrum assessment","Professionals responsible for resolving team impediments and improving collaboration","Leaders involved in Agile transformation and organisational change"]},{"title":"How KOMBAN Prepares You","items":["Structured, advanced training sessions focused on real-world Scrum Master challenges","Experienced trainers explaining advanced Scrum practices and leadership behaviours","Case discussions covering team conflicts, impediments, and stakeholder relationships","Interactive activities focused on coaching, facilitation, and team effectiveness","Scenario-based practice to strengthen decision-making and assessment readiness","Guidance on the relevant Professional Scrum assessment and preparation requirements","Post-course guidance on continued development in Scrum and Agile leadership"]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=PROFESSIONAL+SCRUM+MASTER+%E2%80%93+ADVANCED+%28PSM-A%29#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/professional-scrum-master-advanced-psm-a.jpg",
      alt: "PROFESSIONAL SCRUM MASTER – ADVANCED (PSM-A) course banner",
    },
  },
  {
    slug: "professional-scrum-master-advanced-psm-a-chennai",
    eyebrow: "Scrum and Agile · Chennai",
    title: "PROFESSIONAL SCRUM MASTER – ADVANCED (PSM-A) Training in Chennai",
    homeTeaser:
      "PROFESSIONAL SCRUM MASTER – ADVANCED (PSM-A) training in Chennai with live instructor-led sessions, exam support included, and classroom, online or hybrid delivery. Build and certify with KOMBAN.",
    heroHeadline: "Advance your Scrum Master expertise and Agile leadership skills",
    heroSubline:
      "Exam-ready PROFESSIONAL SCRUM MASTER – ADVANCED (PSM-A) training in Chennai with live instructor-led sessions and exam preparation support.",
    overview: [
      "Looking for PROFESSIONAL SCRUM MASTER – ADVANCED (PSM-A) training in Chennai? KOMBAN offers structured learning for professionals preparing for certification with practical, exam-focused sessions.",
      "At KOMBAN Consulting, we run online and offline batches in Chennai as per client and candidate convenience.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "Core concepts, principles, and practices covered in the PROFESSIONAL SCRUM MASTER – ADVANCED (PSM-A) syllabus",
          "How to apply the learning in real workplace scenarios",
          "Focused preparation for the certification examination",
        ],
      },
    ],
    primaryCta: {"label":"Enquire Now","href":"/?program=PROFESSIONAL+SCRUM+MASTER+%E2%80%93+ADVANCED+%28PSM-A%29#contact"},
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/professional-scrum-master-advanced-psm-a.jpg",
      alt: "PROFESSIONAL SCRUM MASTER – ADVANCED (PSM-A) training in Chennai",
    },
  },
  {
    slug: "certified-scrum-master-csm",
    eyebrow: "Scrum and Agile",
    title: "CERTIFIED SCRUM MASTER (CSM®)",
    homeTeaser: "Certified Scrum Master (CSM®) introduces the core principles and practices of Scrum, focusing on Agile methodologies, Scrum accountabilities, events, artifacts, servant leadership, and team collaboration. It provides a practical understanding of how Scrum Masters facilitate teamwork, remove obstacles, support self-managing teams, and promote continuous improvement to help organisations deliver valuable products and services.",
    heroHeadline: "Build your Agile skills and become a confident ScrumMaster",
    heroSubline: "Instructor-led training that takes you from Scrum fundamentals to Certified Scrum Master certification, equipping you with the knowledge and practical skills to facilitate collaboration, support Agile teams, and contribute to successful product delivery.",
    overview: ["Certified Scrum Master (CSM®) is a foundational certification offered by Scrum Alliance that introduces the Scrum framework and the responsibilities of a Scrum Master. It helps professionals understand how Scrum supports transparency, teamwork, iterative development, and continuous improvement in modern business environments.","The course covers Scrum accountabilities, events, artifacts, and values, along with the practical skills required to facilitate team collaboration and support effective Scrum implementation. It also explores servant leadership, communication, impediment removal, and the importance of creating an environment where teams can work productively. Whether you are starting your Agile career or transitioning from traditional project management, this course provides a practical foundation for working effectively with Scrum Teams."],
    sections: [{"title":"What You Will Learn","items":["The fundamentals of Agile and Scrum, including Scrum values and principles","The accountabilities of the Scrum Master, Product Owner, and Developers","The purpose and application of Scrum events, including Sprint Planning, Daily Scrum, Sprint Review, and Sprint Retrospective","Scrum artifacts, including the Product Backlog, Sprint Backlog, and Increment","The role of the Scrum Master in facilitating collaboration and supporting self-managing teams","Servant leadership, communication, facilitation, and coaching techniques","How to identify impediments and help Scrum Teams overcome barriers to progress","How to encourage transparency, accountability, and continuous improvement","How to support Product Owners and stakeholders in achieving effective product delivery","How to apply Scrum principles and practices to real-world workplace situations"]},{"title":"Why Take This Certification","items":["Industry recognition: Earn a foundational Scrum Master credential from Scrum Alliance after meeting the required training and assessment criteria.","Strong Agile foundation: Develop a clear understanding of Scrum principles, accountabilities, events, and artifacts.","Career-ready: Build relevant skills for Scrum Master, project management, business analysis, and Agile delivery roles.","Practical knowledge: Learn how to facilitate collaboration, address impediments, and improve team effectiveness.","Leadership development: Strengthen communication, facilitation, and servant-leadership capabilities.","Gateway to more: Establish a foundation for further Scrum Master development and advanced Agile certifications."]},{"title":"Who Should Attend","items":["Professionals starting their Agile or Scrum journey","Aspiring and new Scrum Masters","Project managers and project coordinators","Software developers, testers, and IT professionals","Business analysts and product team members","Product Owners and professionals involved in Agile delivery","Team leaders and managers seeking to improve collaboration","Professionals transitioning from traditional project management to Agile ways of working"]},{"title":"How KOMBAN Prepares You","items":["Structured training sessions led by appropriately qualified trainers","Clear explanations of Scrum principles, accountabilities, events, and artifacts","Real-world examples and practical Scrum scenarios","Group discussions and activities to develop facilitation and collaboration skills","Practice questions and assessment preparation support","Guidance on Scrum Alliance CSM® certification requirements and assessment procedures","Post-course guidance on applying Scrum in the workplace and progressing to further Agile learning"]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=CERTIFIED+SCRUM+MASTER+%28CSM%C2%AE%29#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/certified-scrum-master-csm.jpg",
      alt: "CERTIFIED SCRUM MASTER (CSM®) course banner",
    },
  },
  {
    slug: "certified-scrum-master-csm-chennai",
    eyebrow: "Scrum and Agile · Chennai",
    title: "Scrum Master Training in Chennai – Certified ScrumMaster® (CSM®)",
    homeTeaser:
      "Join Certified ScrumMaster (CSM®) training in Chennai with KOMBAN. Learn Scrum roles, events and facilitation through 16-hour instructor-led training.",
    heroHeadline:
      "Develop practical Scrum skills and prepare for the Certified ScrumMaster® (CSM®) certification.",
    heroSubline:
      "Instructor-led CSM® training in Chennai covering the Scrum framework, Agile team facilitation and Scrum Alliance certification preparation.",
    overview: [
      "Looking for Scrum Master training in Chennai? KOMBAN Consulting offers instructor-led Certified ScrumMaster (CSM®) training for professionals who want to understand the Scrum framework and develop Agile team facilitation skills.",
      "The programme covers Scrum principles, values, accountabilities, events and artifacts, with classroom, live online and hybrid options.",
      "Course fee: ₹16,000 + applicable taxes, subject to current fee confirmation.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "Agile and Scrum fundamentals, values and empirical process control",
          "Scrum Team accountabilities, events, artifacts and commitments",
          "Scrum Master facilitation, coaching and impediment-removal skills",
          "Preparation for the Scrum Alliance CSM assessment",
        ],
      },
    ],
    primaryCta: {
      label: "Enquire Now",
      href: "/?program=Certified+ScrumMaster+%28CSM%C2%AE%29#contact",
    },
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/certified-scrum-master-csm.jpg",
      alt: "Scrum Master Training in Chennai – Certified ScrumMaster® (CSM®)",
    },
  },
  {
    slug: "certified-scrum-product-owner-cspo",
    eyebrow: "Scrum and Agile",
    title: "CERTIFIED SCRUM PRODUCT OWNER (CSPO)",
    homeTeaser: "Certified Scrum Product Owner (CSPO®) introduces the core principles and practices of Agile product ownership, focusing on product vision, stakeholder collaboration, Product Backlog management, prioritisation, and value maximisation. It provides a practical understanding of how Product Owners connect business objectives with customer needs, guide product development, and help Scrum Teams deliver valuable products in changing business environments.",
    heroHeadline: "Master Agile product ownership and maximise business value",
    heroSubline: "Instructor-led training that takes you from product ownership fundamentals to practical Agile product management, equipping you with the skills to define product goals, prioritise requirements, collaborate with stakeholders, and maximise value through Scrum.",
    overview: ["Certified Scrum Product Owner (CSPO®) is a foundational product ownership certification offered by Scrum Alliance. It introduces the responsibilities and practices involved in guiding product development, aligning business objectives with customer needs, and ensuring that Scrum Teams focus on delivering meaningful value.","The course covers product vision, stakeholder engagement, Product Backlog management, prioritisation, and collaboration with Scrum Masters and Developers. It also explores how Product Owners communicate product goals, manage competing requirements, and make informed decisions throughout product development. Whether you are starting a career in product ownership or looking to strengthen your existing product management skills, this course provides a practical foundation for working effectively in Agile environments."],
    sections: [{"title":"What You Will Learn","items":["The fundamentals of Agile product ownership and the role of the Product Owner in Scrum","How to define product vision, goals, and business outcomes","Techniques for identifying customer needs and engaging stakeholders","How to create, manage, refine, and prioritise the Product Backlog","Approaches to maximising product value and aligning product decisions with business objectives","How to collaborate effectively with Scrum Masters, Developers, customers, and stakeholders","Techniques for managing competing priorities, expectations, and changing requirements","How to communicate product goals and support effective product delivery","The importance of feedback, experimentation, and continuous product improvement","How to apply product ownership practices to practical business scenarios"]},{"title":"Why Take This Certification","items":["Industry recognition: Develop your product ownership knowledge through Scrum Alliance's CSPO learning pathway.","Customer-focused mindset: Learn to connect customer needs with product strategy and business objectives.","Value-driven development: Build the skills to prioritise work based on business value and customer outcomes.","Career-ready: Develop foundational capabilities relevant to Product Owner, product management, business analysis, and Agile delivery roles.","Practical knowledge: Understand how to manage stakeholder expectations, refine backlogs, and support product decisions.","Professional development: Establish a foundation for continued learning in product management and Agile product ownership."]},{"title":"Who Should Attend","items":["Aspiring and practising Product Owners","Product managers and product development professionals","Business analysts and business consultants","Project managers and project coordinators","Entrepreneurs and business owners involved in product development","Marketing professionals and customer experience specialists","Scrum Masters and Agile practitioners seeking to understand product ownership","Professionals responsible for product strategy, requirements, and stakeholder engagement"]},{"title":"How KOMBAN Prepares You","items":["Structured, interactive training sessions led by appropriately qualified trainers","Clear explanations of product ownership principles and responsibilities","Practical exercises on product vision, backlog management, and prioritisation","Real-world examples and stakeholder management scenarios","Group discussions focused on customer needs and value-driven decisions","Guidance on Scrum Alliance CSPO training requirements and certification procedures","Post-course guidance on applying product ownership skills in the workplace and pursuing further Agile learning"]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=CERTIFIED+SCRUM+PRODUCT+OWNER+%28CSPO%29#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/certified-scrum-product-owner-cspo.jpg",
      alt: "CERTIFIED SCRUM PRODUCT OWNER (CSPO) course banner",
    },
  },
  {
    slug: "professional-scrum-product-owner-i-pspo-i",
    eyebrow: "Scrum and Agile",
    title: "Professional Scrum Product Owner I (PSPO I)",
    homeTeaser: "Professional Scrum Product Owner I (PSPO I) introduces the fundamental principles and practices of Scrum product ownership, focusing on product value, Product Backlog management, stakeholder engagement, product goals, and evidence-based decision-making. It provides a common understanding of how Product Owners maximise product value, align customer needs with business objectives, and collaborate with Scrum Teams to deliver successful products through iterative development.",
    heroHeadline: "Build product ownership expertise and maximise product value",
    heroSubline: "Exam-focused training that takes you from Scrum product ownership fundamentals to Professional Scrum Product Owner I assessment preparation, equipping you with the knowledge to manage product priorities, engage stakeholders, and make value-driven decisions in Agile environments.",
    overview: ["Professional Scrum Product Owner I (PSPO I) is a foundational certification from Scrum.org that validates an individual's understanding of Scrum product ownership and the responsibilities of the Product Owner. It focuses on the relationship between product management, business strategy, customer needs, and value delivery within the Scrum framework.","The course covers the Scrum framework, Product Owner accountability, product vision, Product Goals, Product Backlog management, stakeholder collaboration, and product value optimisation. It also explores how Product Owners use feedback, transparency, and empirical decision-making to guide product development. Whether you are new to product ownership or looking to formalise your existing Agile knowledge, this course provides a strong foundation for making effective product decisions and preparing for the PSPO I assessment."],
    sections: [{"title":"What You Will Learn","items":["The fundamentals of Scrum and the Product Owner's accountability within the Scrum Team","How to develop a product vision and establish meaningful Product Goals","The relationship between customer needs, business objectives, product strategy, and product value","How to create, manage, refine, and order the Product Backlog","Techniques for prioritising product work based on value, risk, and business impact","How to engage stakeholders and communicate product goals and priorities","The importance of empiricism, transparency, inspection, and adaptation in product decisions","How to collaborate with Developers and the Scrum Master to maximise product value","Approaches to measuring product outcomes, gathering feedback, and supporting continuous improvement","How to apply Scrum product ownership concepts to practical situations and prepare for the PSPO I assessment"]},{"title":"Why Take This Certification","items":["Globally accessible certification: Validate your product ownership knowledge through Scrum.org's Professional Scrum certification.","Value-driven mindset: Learn how to prioritise product decisions based on customer needs and business outcomes.","Practical product skills: Develop knowledge of Product Backlog management, stakeholder engagement, and product goals.","Career-ready: Build foundational capabilities relevant to Product Owner, product management, business analysis, and Agile delivery roles.","Evidence-based decisions: Understand how feedback and empirical approaches support better product outcomes.","Gateway to more: Establish a foundation for advanced Professional Scrum Product Owner learning and further product management development."]},{"title":"Who Should Attend","items":["Aspiring and practising Product Owners","Product managers and product development professionals","Business analysts and business consultants","Project managers working in Agile environments","Entrepreneurs and professionals responsible for product strategy","Scrum Masters and Agile practitioners","Professionals involved in backlog management and stakeholder engagement","Anyone seeking to understand product ownership within the Scrum framework"]},{"title":"How KOMBAN Prepares You","items":["Structured, exam-focused sessions led by experienced trainers","Clear explanations of Scrum principles and Product Owner accountability","Practical exercises covering product goals, backlog ordering, and value maximisation","Real-world examples involving stakeholder needs and product prioritisation","Practice questions and mock assessments to strengthen exam readiness","Guidance on the Scrum.org PSPO I assessment process and preparation","Post-course guidance on advanced product ownership and Agile certification pathways"]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=Professional+Scrum+Product+Owner+I+%28PSPO+I%29#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/professional-scrum-product-owner-i-pspo-i.jpg",
      alt: "Professional Scrum Product Owner I (PSPO I) course banner",
    },
  },
  {
    slug: "professional-scrum-product-owner-i-pspo-i-chennai",
    eyebrow: "Scrum and Agile · Chennai",
    title: "Professional Scrum Product Owner I (PSPO I) Training in Chennai",
    homeTeaser:
      "Professional Scrum Product Owner I (PSPO I) training in Chennai with live instructor-led sessions, exam support included, and classroom, online or hybrid delivery. Build and certify with KOMBAN.",
    heroHeadline: "Build product ownership expertise and maximise product value",
    heroSubline:
      "Exam-ready Professional Scrum Product Owner I (PSPO I) training in Chennai with live instructor-led sessions and exam preparation support.",
    overview: [
      "Looking for Professional Scrum Product Owner I (PSPO I) training in Chennai? KOMBAN offers structured learning for professionals preparing for certification with practical, exam-focused sessions.",
      "At KOMBAN Consulting, we run online and offline batches in Chennai as per client and candidate convenience.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "Core concepts, principles, and practices covered in the Professional Scrum Product Owner I (PSPO I) syllabus",
          "How to apply the learning in real workplace scenarios",
          "Focused preparation for the certification examination",
        ],
      },
    ],
    primaryCta: {"label":"Enquire Now","href":"/?program=Professional+Scrum+Product+Owner+I+%28PSPO+I%29#contact"},
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/professional-scrum-product-owner-i-pspo-i.jpg",
      alt: "Professional Scrum Product Owner I (PSPO I) training in Chennai",
    },
  },
  {
    slug: "professional-scrum-product-owner-advanced-pspo-a",
    eyebrow: "Scrum and Agile",
    title: "Professional Scrum Product Owner – Advanced (PSPO-A)",
    homeTeaser: "Professional Scrum Product Owner – Advanced (PSPO-A) develops advanced product ownership capabilities, focusing on product strategy, stakeholder alignment, value optimisation, product discovery, outcome-driven planning, and evidence-based decision-making. It provides practical guidance for experienced Product Owners and product professionals seeking to improve product performance, navigate complex business challenges, and align product development with customer needs and organisational goals.",
    heroHeadline: "Elevate your product strategy and advanced product ownership skills",
    heroSubline: "Advanced, practice-focused training that helps experienced Product Owners strengthen their strategic thinking, stakeholder collaboration, and value management capabilities to make better product decisions and drive meaningful business outcomes in complex Agile environments.",
    overview: ["Professional Scrum Product Owner – Advanced (PSPO-A) is an advanced product ownership learning pathway associated with Scrum.org. It is designed for Product Owners and product professionals who want to move beyond foundational Scrum knowledge and improve their ability to manage products strategically, maximise value, and respond effectively to changing customer and business needs.","The course focuses on product strategy, product discovery, stakeholder engagement, value optimisation, and outcome-driven decision-making. It explores how Product Owners align product goals with business strategy, evaluate opportunities, manage competing priorities, and use evidence to guide product development. Whether you are an experienced Product Owner or a product professional looking to strengthen your strategic capabilities, this course helps you develop a more effective and outcome-focused approach to product ownership."],
    sections: [{"title":"What You Will Learn","items":["Advanced Product Owner accountability and how to connect product decisions with business strategy","How to develop and communicate product vision, product strategy, and measurable goals","Techniques for identifying customer needs, validating assumptions, and exploring product opportunities","How to maximise product value through effective Product Backlog management and prioritisation","Approaches to balancing stakeholder expectations, customer outcomes, risks, and business constraints","How to use evidence, feedback, and product metrics to support informed decision-making","Techniques for improving collaboration between Product Owners, Scrum Masters, Developers, and stakeholders","How to evaluate product outcomes and adapt strategy based on changing market and customer needs","Ways to manage uncertainty and make decisions in complex product development environments","How to strengthen product ownership practices through continuous learning and improvement"]},{"title":"Why Take This Certification","items":["Advanced professional development: Deepen your product ownership knowledge beyond foundational Scrum practices.","Strategic thinking: Develop the ability to connect product vision, strategy, and delivery with business objectives.","Value optimisation: Strengthen your approach to prioritisation, product discovery, and outcome measurement.","Complex problem-solving: Improve your ability to address competing stakeholder needs and changing product requirements.","Career advancement: Build capabilities relevant to senior Product Owner, product management, and product leadership roles.","Continued learning: Expand your knowledge through advanced Professional Scrum product ownership development."]},{"title":"Who Should Attend","items":["Experienced Product Owners seeking to strengthen their strategic capabilities","Product managers and product leaders","Professionals responsible for product strategy and value delivery","Business analysts involved in product discovery and prioritisation","Entrepreneurs and business leaders responsible for digital products","Agile practitioners with product ownership experience","Professionals managing stakeholder expectations and complex product requirements","Product professionals seeking to improve evidence-based decision-making and product outcomes"]},{"title":"How KOMBAN Prepares You","items":["Structured, advanced learning sessions focused on real-world product ownership challenges","Experienced trainers explaining product strategy, value optimisation, and stakeholder alignment","Practical case studies involving product discovery, prioritisation, and business outcomes","Interactive exercises on product goals, customer needs, and evidence-based decisions","Scenario-based discussions to strengthen strategic thinking and decision-making","Guidance on the relevant Professional Scrum learning and assessment pathway","Post-course guidance on continued development in product management and Agile leadership"]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=Professional+Scrum+Product+Owner+%E2%80%93+Advanced+%28PSPO-A%29#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/professional-scrum-product-owner-advanced-pspo-a.jpg",
      alt: "Professional Scrum Product Owner – Advanced (PSPO-A) course banner",
    },
  },
  {
    slug: "professional-scrum-product-owner-advanced-pspo-a-chennai",
    eyebrow: "Scrum and Agile · Chennai",
    title: "Professional Scrum Product Owner – Advanced (PSPO-A) Training in Chennai",
    homeTeaser:
      "Professional Scrum Product Owner – Advanced (PSPO-A) training in Chennai with live instructor-led sessions, exam support included, and classroom, online or hybrid delivery. Build and certify with KOMBAN.",
    heroHeadline: "Elevate your product strategy and advanced product ownership skills",
    heroSubline:
      "Exam-ready Professional Scrum Product Owner – Advanced (PSPO-A) training in Chennai with live instructor-led sessions and exam preparation support.",
    overview: [
      "Looking for Professional Scrum Product Owner – Advanced (PSPO-A) training in Chennai? KOMBAN offers structured learning for professionals preparing for certification with practical, exam-focused sessions.",
      "At KOMBAN Consulting, we run online and offline batches in Chennai as per client and candidate convenience.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "Core concepts, principles, and practices covered in the Professional Scrum Product Owner – Advanced (PSPO-A) syllabus",
          "How to apply the learning in real workplace scenarios",
          "Focused preparation for the certification examination",
        ],
      },
    ],
    primaryCta: {"label":"Enquire Now","href":"/?program=Professional+Scrum+Product+Owner+%E2%80%93+Advanced+%28PSPO-A%29#contact"},
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/professional-scrum-product-owner-advanced-pspo-a.jpg",
      alt: "Professional Scrum Product Owner – Advanced (PSPO-A) training in Chennai",
    },
  },
  {
    slug: "prince2-agile-foundation",
    eyebrow: "Scrum and Agile",
    title: "PRINCE2 Agile Foundation",
    homeTeaser: "PRINCE2 Agile Foundation introduces the core principles of combining structured project management with Agile ways of working, focusing on Agile values, project governance, stakeholder engagement, iterative delivery, risk management, and continuous improvement. It provides a practical understanding of how organisations can balance project control with flexibility, respond to changing requirements, and deliver business value through Agile practices.",
    heroHeadline: "Combine structured project management with Agile ways of working",
    heroSubline: "Exam-ready training that takes you from Agile fundamentals to PRINCE2 Agile Foundation certification, equipping you with the knowledge to integrate Agile practices with structured project governance and support successful project delivery in dynamic business environments.",
    overview: ["PRINCE2 Agile Foundation (Version 2) is a foundational certification offered by PeopleCert that combines the governance and control of PRINCE2 Project Management with the flexibility of Agile approaches. It introduces the principles, concepts, and practices required to understand how Agile can be applied within a structured project management environment.","The course covers the Agile mindset, stakeholder engagement, project roles and responsibilities, risk and change control, progress monitoring, and value-driven delivery. It also explores how organisations can tailor Agile practices to suit different project environments while maintaining appropriate governance and business alignment. Whether you are beginning your project management career or looking to expand your Agile knowledge, this course provides a practical foundation for working effectively in hybrid and Agile project environments."],
    sections: [{"title":"What You Will Learn","items":["The fundamentals of Agile, including Agile values, principles, behaviours, and mindset","The relationship between PRINCE2 Project Management and Agile ways of working","How to combine structured project governance with iterative and incremental delivery","The roles and responsibilities involved in Agile project environments","Techniques for engaging stakeholders and aligning project outcomes with business objectives","How to manage risks, changes, quality, and progress in Agile projects","The importance of collaboration, communication, and leadership in Agile delivery","How to monitor progress using Agile-appropriate measures and visual management techniques","The fundamentals of tailoring and scaling Agile practices across different project environments","How to prioritise value, respond to changing requirements, and support continuous improvement"]},{"title":"Why Take This Certification","items":["Globally recognised: Earn a PRINCE2 Agile qualification through PeopleCert's official certification scheme.","Flexible project management: Learn how to combine structured governance with Agile delivery practices.","Future-focused: Develop knowledge relevant to organisations adopting Agile and hybrid project management approaches.","Career-ready: Build foundational skills relevant to project managers, business analysts, project coordinators, and Agile team members.","Practical knowledge: Understand how to manage risks, stakeholder expectations, and project progress while responding to change.","Gateway to more: Establish a foundation for progressing to PRINCE2 Agile Practitioner and further project management development."]},{"title":"Who Should Attend","items":["Professionals starting a career in project management","Aspiring project managers and project coordinators","Business analysts and project support professionals","Scrum Masters and Agile practitioners","Product Owners and product managers","Team leaders and professionals involved in project delivery","Consultants supporting business transformation and organisational change","Managers seeking to understand Agile project management within a structured governance framework"]},{"title":"How KOMBAN Prepares You","items":["Structured, exam-focused sessions led by experienced trainers","Clear explanations of PRINCE2 Agile concepts, principles, and practices","Practical examples demonstrating the integration of governance and Agile delivery","Real-world scenarios covering stakeholder engagement, risk management, and project control","Practice questions and mock assessments to build exam confidence","Guidance on PRINCE2 Agile Foundation (Version 2) assessment preparation and certification requirements","Post-course guidance on progressing to PRINCE2 Agile Practitioner and further project management qualifications"]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=PRINCE2+Agile+Foundation#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/prince2-agile-foundation.jpg",
      alt: "PRINCE2 Agile Foundation course banner",
    },
  },
  {
    slug: "prince2-agile-foundation-chennai",
    eyebrow: "Scrum and Agile · Chennai",
    title: "PRINCE2 Agile Foundation Training in Chennai",
    homeTeaser:
      "PRINCE2 Agile Foundation training in Chennai with live instructor-led sessions, exam support included, and classroom, online or hybrid delivery. Build and certify with KOMBAN.",
    heroHeadline: "Combine structured project management with Agile ways of working",
    heroSubline:
      "Exam-ready PRINCE2 Agile Foundation training in Chennai with live instructor-led sessions and exam preparation support.",
    overview: [
      "Looking for PRINCE2 Agile Foundation training in Chennai? KOMBAN offers structured learning for professionals preparing for certification with practical, exam-focused sessions.",
      "At KOMBAN Consulting, we run online and offline batches in Chennai as per client and candidate convenience.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "Core concepts, principles, and practices covered in the PRINCE2 Agile Foundation syllabus",
          "How to apply the learning in real workplace scenarios",
          "Focused preparation for the certification examination",
        ],
      },
    ],
    primaryCta: {"label":"Enquire Now","href":"/?program=PRINCE2+Agile+Foundation#contact"},
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/prince2-agile-foundation.jpg",
      alt: "PRINCE2 Agile Foundation training in Chennai",
    },
  },
  {
    slug: "prince2-agile-practitioner",
    eyebrow: "Scrum and Agile",
    title: "PRINCE2 Agile Practitioner",
    homeTeaser: "PRINCE2 Agile Practitioner develops advanced skills in applying and tailoring Agile practices within a structured project management framework, focusing on Agile leadership, iterative delivery, project governance, stakeholder collaboration, risk management, and value-driven outcomes. It provides practical guidance for professionals seeking to adapt PRINCE2 Agile to different project environments, lead collaborative teams, manage changing requirements, and deliver successful project outcomes while maintaining effective control.",
    heroHeadline: "Apply Agile project management with confidence and flexibility",
    heroSubline: "Advanced, application-focused training that takes you beyond Agile fundamentals to applying PRINCE2 Agile in real-world projects, equipping you with the skills to tailor project management practices, guide Agile teams, manage delivery challenges, and achieve measurable business value.",
    overview: ["PRINCE2 Agile Practitioner (Version 2) is an advanced certification offered by PeopleCert that focuses on applying and tailoring PRINCE2 Agile in practical project environments. It builds on foundational knowledge and helps professionals understand how to combine structured project management controls with Agile delivery techniques to meet the needs of different projects.","The course explores how to tailor PRINCE2 Agile to different levels of complexity, guide Agile delivery, manage projects through stages, and apply Agile tools and techniques. It also covers value-driven delivery, team collaboration, stakeholder engagement, and the practical application of Agile principles. Whether you are an experienced project manager or an Agile practitioner seeking to strengthen your project leadership skills, this course helps you apply a flexible yet controlled approach to project delivery."],
    sections: [{"title":"What You Will Learn","items":["How to apply and tailor PRINCE2 Agile principles to different project environments","Techniques for combining project governance with Agile values and delivery practices","How to guide Agile teams and encourage collaboration, adaptability, and accountability","How to manage projects through stages while maintaining flexibility in delivery","The practical application of Agile techniques, including MoSCoW prioritisation, Kanban boards, and burn charts","How to manage project risks, issues, changes, quality, and progress in Agile environments","Techniques for balancing project constraints with customer needs and business priorities","How to engage stakeholders and maintain alignment with project objectives","How to monitor delivery performance and evaluate whether project increments provide business value","How to apply PRINCE2 Agile concepts to complex project scenarios and prepare for the Practitioner assessment"]},{"title":"Why Take This Certification","items":["Advanced professional development: Strengthen your ability to apply Agile practices within a structured project management framework.","Practical application: Develop the skills to tailor PRINCE2 Agile to different projects, teams, and organisational environments.","Stronger leadership: Improve your ability to guide teams, manage stakeholders, and support collaborative delivery.","Effective project control: Learn to balance flexibility and responsiveness with governance, risk management, and quality.","Career advancement: Build relevant capabilities for project managers, Agile delivery leads, consultants, and transformation professionals.","Professional progression: Develop advanced PRINCE2 Agile expertise and work towards the PRINCE2 Agile Expert designation by completing the required Foundation and Practitioner qualifications."]},{"title":"Who Should Attend","items":["Project managers seeking to apply Agile practices within structured projects","Professionals who have completed PRINCE2 Agile Foundation (Version 2) or meet another accepted prerequisite","Scrum Masters and Agile delivery leads","Agile Coaches and project management consultants","Business analysts and product management professionals","Project coordinators and project support professionals","Change managers involved in Agile transformation initiatives","Team leaders responsible for project delivery and stakeholder coordination"]},{"title":"How KOMBAN Prepares You","items":["Structured, application-focused training sessions led by experienced trainers","Clear explanations of PRINCE2 Agile principles, practices, and tailoring techniques","Real-world project scenarios covering governance, Agile delivery, and stakeholder management","Practical exercises using Agile techniques such as MoSCoW prioritisation, Kanban, and burn charts","Case studies focused on risk management, progress monitoring, and value delivery","Practice questions and mock assessments to strengthen exam readiness","Guidance on PRINCE2 Agile Practitioner (Version 2) assessment requirements and preparation","Post-course guidance on continued development in Agile project management and progression towards PRINCE2 Agile Expert"]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=PRINCE2+Agile+Practitioner#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/prince2-agile-practitioner.jpg",
      alt: "PRINCE2 Agile Practitioner course banner",
    },
  },
  {
    slug: "iso-9001-foundation",
    eyebrow: "ISO",
    title: "ISO 9001 Foundation",
    homeTeaser: "ISO 9001 Foundation introduces the fundamental principles and requirements of the ISO 9001 Quality Management System (QMS) standard. Learn about quality management principles, process-based approaches, risk-based thinking, customer satisfaction, and continual improvement. This course helps professionals understand how organizations establish and maintain effective quality management systems to improve consistency, efficiency, and customer confidence.",
    heroHeadline: "Build a Strong Foundation in ISO 9001 Quality Management Systems",
    heroSubline: "Develop essential knowledge of ISO 9001 and its role in improving organizational quality and performance. Explore the standard’s requirements, quality management principles, process approach, risk-based thinking, and continual improvement practices. Gain the foundational understanding needed to support quality management initiatives and contribute to effective QMS implementation.",
    overview: ["ISO 9001 Foundation provides an introduction to the principles, terminology, and requirements of ISO 9001, an internationally recognized standard for Quality Management Systems. The course explains how organizations use a structured quality management approach to consistently meet customer requirements, fulfil applicable obligations, and improve operational performance.","Participants learn about the core concepts of quality management, including customer focus, leadership, engagement of people, process-based management, improvement, evidence-based decision-making, and relationship management. The course also introduces the structure of ISO 9001, documented information, risk-based thinking, internal audits, and continual improvement.","Whether you are beginning your career in quality management or seeking to understand ISO 9001 requirements, this course provides the foundational knowledge needed to participate in quality initiatives and support an organization’s QMS journey."],
    sections: [{"title":"What You Will Learn","items":["The purpose, scope, and benefits of ISO 9001 Quality Management Systems.","The fundamental principles of quality management and their organizational applications.","The structure, terminology, and key clauses of the ISO 9001 standard.","The process approach and how organizations manage interconnected processes.","The importance of customer focus, leadership, and employee engagement.","The basics of risk-based thinking and identifying opportunities for improvement.","The role of documented information, records, and process controls in a QMS.","The fundamentals of performance evaluation, monitoring, and measurement.","The importance of internal audits, corrective actions, and continual improvement.","How ISO 9001 supports consistent product and service quality and customer satisfaction."]},{"title":"Why Take This Certification","items":["Strong Foundation: Build an understanding of ISO 9001 requirements and quality management principles.","Quality Improvement: Learn how structured processes and continual improvement can enhance operational performance.","International Standard Awareness: Understand a widely used framework for establishing and maintaining a Quality Management System.","Career Development: Strengthen your knowledge for entry-level roles in quality assurance, quality control, and QMS support.","Organizational Effectiveness: Understand how risk-based thinking and process management contribute to consistent outcomes.","Progression Opportunities: Establish a foundation for further learning in ISO 9001 internal auditing, lead auditing, and implementation."]},{"title":"Who Should Attend","items":["Professionals beginning their journey in quality management.","Quality assurance and quality control personnel.","Production, manufacturing, and operations professionals.","Process owners and department coordinators.","Document controllers and QMS support staff.","Project managers and team leaders involved in quality initiatives.","Business professionals seeking to understand ISO 9001 requirements.","Individuals preparing for further training in ISO 9001 auditing or implementation."]},{"title":"How KOMBAN Prepares You","items":["Structured training sessions covering ISO 9001 concepts, terminology, and requirements.","Clear explanations of quality management principles and the standard’s key clauses.","Practical examples demonstrating process management, risk-based thinking, and continual improvement.","Interactive discussions on customer satisfaction, quality performance, and corrective action.","Knowledge checks to reinforce understanding of important ISO 9001 concepts.","Guidance on relevant course assessments and the requirements of the selected certification provider.","Advice on progressing to ISO 9001 Internal Auditor, Lead Auditor, and Lead Implementer training."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=ISO+9001+Foundation#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/iso-9001-foundation.jpg",
      alt: "ISO 9001 Foundation course banner",
    },
  },
  {
    slug: "iso-9001-foundation-chennai",
    eyebrow: "ISO · Chennai",
    title: "ISO 9001 Foundation Training in Chennai",
    homeTeaser:
      "ISO 9001 Foundation training in Chennai with live instructor-led sessions, exam support included, and classroom, online or hybrid delivery. Build and certify with KOMBAN.",
    heroHeadline: "Build a Strong Foundation in ISO 9001 Quality Management Systems",
    heroSubline:
      "Exam-ready ISO 9001 Foundation training in Chennai with live instructor-led sessions and exam preparation support.",
    overview: [
      "Looking for ISO 9001 Foundation training in Chennai? KOMBAN offers structured learning for professionals preparing for certification with practical, exam-focused sessions.",
      "At KOMBAN Consulting, we run online and offline batches in Chennai as per client and candidate convenience.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "Core concepts, principles, and practices covered in the ISO 9001 Foundation syllabus",
          "How to apply the learning in real workplace scenarios",
          "Focused preparation for the certification examination",
        ],
      },
    ],
    primaryCta: {"label":"Enquire Now","href":"/?program=ISO+9001+Foundation#contact"},
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/iso-9001-foundation.jpg",
      alt: "ISO 9001 Foundation training in Chennai",
    },
  },
  {
    slug: "iso-9001-internal-auditor",
    eyebrow: "ISO",
    title: "ISO 9001 Internal Auditor",
    homeTeaser: "ISO 9001 Internal Auditor training develops the knowledge and skills required to conduct internal audits of a Quality Management System. Learn how to plan audits, review documented information, gather objective evidence, identify nonconformities, and report audit findings against ISO 9001 requirements. This course helps professionals support compliance, process effectiveness, and continual improvement.",
    heroHeadline: "Develop Practical Skills in ISO 9001 Internal Auditing",
    heroSubline: "Gain the knowledge needed to plan, conduct, report, and follow up on internal audits based on ISO 9001 requirements. Explore audit principles, audit planning, checklists, interviews, objective evidence, nonconformity reporting, and corrective action follow-up. Develop a systematic approach to evaluating QMS conformity and identifying opportunities for improvement.",
    overview: ["ISO 9001 Internal Auditor training focuses on the principles and practices involved in auditing a Quality Management System against ISO 9001 requirements. Internal audits help organizations determine whether their processes conform to planned arrangements and applicable standard requirements, while identifying opportunities to improve effectiveness.","Participants learn how to prepare an audit programme, define audit objectives and scope, review documented information, conduct interviews, collect and verify evidence, and document audit findings. The course also covers the identification of nonconformities, audit reporting, corrective action follow-up, and the importance of auditor objectivity and impartiality.","Through practical examples and audit scenarios, participants develop a structured approach to internal auditing and understand how audit results can support management review, risk management, compliance, and continual improvement."],
    sections: [{"title":"What You Will Learn","items":["The purpose, principles, and benefits of internal auditing within a QMS.","The structure and relevant requirements of ISO 9001.","The fundamentals of ISO 19011 guidance for auditing management systems, where applicable to the course.","How to establish audit objectives, scope, criteria, and schedules.","How to prepare audit plans, checklists, and supporting documentation.","Techniques for reviewing documented information and process records.","How to conduct opening meetings, interviews, observations, and closing meetings.","How to gather, verify, and record objective audit evidence.","How to identify and document nonconformities and other audit findings.","How to prepare audit reports and communicate findings effectively.","The importance of corrective action, follow-up audits, and verification of effectiveness.","How to maintain auditor impartiality, confidentiality, and professional conduct."]},{"title":"Why Take This Certification","items":["Practical Audit Skills: Learn the core stages involved in conducting an internal ISO 9001 audit.","Compliance Support: Develop the ability to evaluate processes against relevant QMS requirements.","Improved Process Performance: Identify weaknesses, inconsistencies, and improvement opportunities through structured auditing.","Risk Awareness: Understand how audit findings can help organizations address process risks.","Professional Development: Strengthen your profile for quality auditing, QMS coordination, and compliance-related roles.","Continual Improvement: Learn how effective audit reporting and corrective action follow-up contribute to a stronger QMS."]},{"title":"Who Should Attend","items":["Quality assurance and quality control professionals.","Existing or aspiring internal auditors.","QMS coordinators and quality managers.","Document controllers and process owners.","Production and operations personnel involved in quality systems.","Compliance and management system professionals.","Department heads and supervisors responsible for process conformity.","Professionals who have completed ISO 9001 Foundation training or have equivalent knowledge."]},{"title":"How KOMBAN Prepares You","items":["Structured training covering ISO 9001 requirements and internal audit principles.","Step-by-step explanations of audit planning, preparation, execution, and reporting.","Practical audit scenarios to help participants identify evidence and nonconformities.","Exercises involving audit checklists, interview questions, and audit observations.","Guidance on writing clear audit findings and supporting corrective action follow-up.","Knowledge checks and practice assessments to reinforce learning.","Guidance on the relevant certification or course assessment requirements."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=ISO+9001+Internal+Auditor#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/iso-9001-internal-auditor.jpg",
      alt: "ISO 9001 Internal Auditor course banner",
    },
  },
  {
    slug: "iso-9001-lead-auditor",
    eyebrow: "ISO",
    title: "ISO 9001 Lead Auditor",
    homeTeaser: "ISO 9001 Lead Auditor training develops the advanced knowledge and auditing skills required to lead Quality Management System audits against ISO 9001 requirements. Learn how to manage audit programmes, lead audit teams, evaluate objective evidence, report nonconformities, and assess QMS effectiveness. This course supports professionals seeking to lead audits and contribute to organizational quality assurance and compliance.",
    heroHeadline: "Build the Skills to Lead ISO 9001 Quality Management System Audits",
    heroSubline: "Develop the competence to plan, manage, and lead ISO 9001 audits using a systematic and evidence-based approach. Explore audit programme management, risk-based audit planning, team leadership, audit sampling, evidence evaluation, nonconformity classification, reporting, and follow-up. Gain the knowledge needed to assess QMS conformity and effectiveness across organizational processes.",
    overview: ["ISO 9001 Lead Auditor training focuses on the principles, methods, and leadership responsibilities involved in conducting and managing Quality Management System audits. It is designed for professionals who want to develop their auditing competence beyond basic internal audit activities and learn how to lead audit teams and manage audit assignments.","Participants explore audit planning, audit team responsibilities, risk-based approaches, review of documented information, interviewing techniques, evidence collection, and evaluation of conformity with ISO 9001 requirements. The course also addresses audit communication, the preparation of findings, nonconformity reporting, closing meetings, and follow-up activities.","Depending on the programme, training may cover first-party, second-party, and third-party auditing concepts. Participants gain an understanding of how audits support confidence in a QMS, identify weaknesses, and encourage continual improvement. Successful completion of training alone does not automatically establish professional auditor registration or authorization to conduct certification audits; these may require additional qualifications and experience."],
    sections: [{"title":"What You Will Learn","items":["The purpose, principles, and different types of Quality Management System audits.","The structure and requirements of ISO 9001 and their relevance to audit criteria.","The use of applicable auditing guidance, including ISO 19011 principles.","How to establish audit objectives, scope, criteria, resources, and schedules.","How to develop audit plans and coordinate audit activities.","The responsibilities of a lead auditor and the management of an audit team.","How to conduct opening meetings, interviews, observations, and closing meetings.","Techniques for collecting, sampling, verifying, and evaluating objective evidence.","How to assess conformity, identify nonconformities, and document audit findings.","How to prepare audit reports and communicate conclusions to relevant stakeholders.","How to manage follow-up audits and evaluate corrective action effectiveness.","The importance of auditor ethics, impartiality, confidentiality, and professional judgement."]},{"title":"Why Take This Certification","items":["Advanced Auditing Knowledge: Develop a deeper understanding of ISO 9001 auditing practices and requirements.","Audit Leadership: Learn how to coordinate audit teams and manage audit activities systematically.","Evidence-Based Evaluation: Strengthen your ability to evaluate processes and document findings objectively.","Career Advancement: Support career development in quality management, auditing, and compliance.","Organizational Assurance: Understand how structured audits help assess QMS conformity and effectiveness.","Professional Progression: Build knowledge relevant to advanced auditing roles and applicable auditor qualification pathways."]},{"title":"Who Should Attend","items":["Experienced quality assurance and quality control professionals.","Internal auditors seeking to advance their auditing skills.","Quality managers and QMS coordinators.","Management system auditors and consultants.","Compliance professionals and process improvement specialists.","Professionals responsible for supplier or second-party audits.","Individuals seeking to pursue third-party auditing roles, subject to applicable qualification requirements.","Participants with prior knowledge of ISO 9001 requirements and preferably internal auditing principles."]},{"title":"How KOMBAN Prepares You","items":["Structured training covering ISO 9001 requirements and audit methodology.","Detailed explanations of audit planning, leadership, execution, and reporting.","Practical case studies involving audit evidence, nonconformities, and audit conclusions.","Exercises to develop audit plans, evaluate evidence, and prepare findings.","Guidance on leading audit meetings and coordinating audit team activities.","Practice questions and mock assessments aligned with the selected course syllabus.","Guidance on certification examination requirements and any additional experience or registration criteria established by the certification provider."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=ISO+9001+Lead+Auditor#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/iso-9001-lead-auditor.jpg",
      alt: "ISO 9001 Lead Auditor course banner",
    },
  },
  {
    slug: "iso-9001-lead-implementer",
    eyebrow: "ISO",
    title: "ISO 9001 Lead Implementer",
    homeTeaser: "ISO 9001 Lead Implementer training equips professionals with the knowledge and skills needed to establish, implement, manage, and continually improve a Quality Management System. Learn how to assess organizational needs, plan QMS implementation, define processes, manage documented information, address risks, and prepare for certification audits. This course supports professionals responsible for leading ISO 9001 implementation initiatives.",
    heroHeadline: "Develop the Skills to Implement and Maintain an Effective ISO 9001 QMS",
    heroSubline: "Learn how to plan and lead the implementation of an ISO 9001 Quality Management System aligned with organizational objectives and customer requirements. Explore gap analysis, project planning, process definition, risk-based thinking, documented information, performance monitoring, internal audits, management review, and continual improvement. Gain the knowledge needed to coordinate implementation activities and support QMS readiness for certification.",
    overview: ["ISO 9001 Lead Implementer training focuses on the activities and responsibilities involved in establishing, implementing, maintaining, and improving a Quality Management System in accordance with ISO 9001 requirements. The course explains how organizations can align quality objectives, operational processes, and management responsibilities within a structured QMS.","Participants learn how to assess the existing quality management environment, perform a gap analysis, define implementation priorities, assign responsibilities, and develop an implementation plan. The course also covers process mapping, risk-based thinking, documented information, operational controls, performance evaluation, internal audits, management review, and corrective action.","By exploring the complete QMS implementation lifecycle, participants develop the knowledge needed to coordinate stakeholders, monitor progress, address implementation challenges, and prepare the organization for an external certification audit. Certification outcomes depend on the selected provider's requirements and the organization's actual implementation and audit results."],
    sections: [{"title":"What You Will Learn","items":["The purpose, structure, and requirements of ISO 9001.","The fundamental principles of quality management and their application to organizational processes.","How to assess organizational context, interested parties, and the scope of a QMS.","How to conduct a gap analysis and identify areas requiring improvement.","How to develop a QMS implementation plan with objectives, milestones, roles, and responsibilities.","How to establish quality policies, measurable objectives, and process controls.","The role of risk-based thinking in identifying risks and opportunities.","How to determine and manage documented information required for an effective QMS.","How to support operational planning, process monitoring, and control of nonconforming outputs.","How to establish performance indicators and evaluate QMS effectiveness.","The role of internal audits, management reviews, corrective actions, and continual improvement.","How to prepare an organization for certification audits and respond to audit findings."]},{"title":"Why Take This Certification","items":["Implementation Expertise: Develop a structured understanding of how to establish and maintain an ISO 9001 QMS.","Project Leadership: Learn how to coordinate implementation tasks, resources, stakeholders, and timelines.","Process Improvement: Understand how effective process controls and risk-based thinking can improve consistency and performance.","Certification Readiness: Learn the activities that help prepare an organization for an external QMS certification audit.","Career Development: Strengthen your profile for QMS implementation, quality management, and consulting roles.","Continual Improvement: Learn how performance evaluation, corrective action, and management review support ongoing QMS effectiveness."]},{"title":"Who Should Attend","items":["Quality managers and QMS coordinators.","Quality assurance and quality control professionals.","ISO consultants and management system implementation specialists.","Process owners and department managers.","Operations and manufacturing professionals responsible for quality systems.","Project managers leading quality improvement or certification initiatives.","Compliance and management system professionals.","Professionals with ISO 9001 Foundation knowledge or equivalent experience who want to lead implementation activities."]},{"title":"How KOMBAN Prepares You","items":["Structured training covering ISO 9001 requirements and QMS implementation methodology.","Step-by-step guidance through gap analysis, implementation planning, and process development.","Practical examples involving quality objectives, risk assessment, documented information, and process controls.","Exercises to help participants identify implementation gaps and prioritize corrective actions.","Explanations of performance monitoring, internal audits, management reviews, and continual improvement.","Practice questions and mock assessments aligned with the selected course syllabus.","Guidance on the applicable certification examination and provider-specific requirements for successful completion."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=ISO+9001+Lead+Implementer#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/iso-9001-lead-implementer.jpg",
      alt: "ISO 9001 Lead Implementer course banner",
    },
  },
  {
    slug: "iso-iec-20000-foundation",
    eyebrow: "ISO",
    title: "ISO/IEC 20000 Foundation",
    homeTeaser: "ISO/IEC 20000 Foundation introduces the fundamental principles and requirements of an IT Service Management System (SMS). Learn how organizations establish, deliver, manage, and improve IT services through structured processes, service management practices, risk management, and continual improvement. This course helps professionals understand how ISO/IEC 20000 supports reliable service delivery, customer satisfaction, and effective IT service management.",
    heroHeadline: "Build a Strong Foundation in ISO/IEC 20000 IT Service Management",
    heroSubline: "Develop essential knowledge of ISO/IEC 20000 and its role in establishing an effective Service Management System. Explore service management principles, service delivery processes, incident and problem management, service continuity, performance evaluation, and continual improvement. Gain the foundational understanding needed to support IT service management initiatives and improve service quality.",
    overview: ["ISO/IEC 20000 Foundation provides an introduction to the principles, terminology, and requirements of the ISO/IEC 20000 standard for IT Service Management Systems. The course explains how organizations use a structured management system to plan, deliver, monitor, and improve services that meet customer and business requirements.","Participants learn about the Service Management System (SMS), service management policies, roles and responsibilities, service lifecycle activities, risk management, performance evaluation, and continual improvement. The course also introduces key service management practices, including incident management, problem management, service request management, change management, service level management, and service continuity.","Whether you are beginning your career in IT service management or seeking to strengthen your understanding of service management standards, this course provides a foundation for supporting service quality, operational consistency, and customer satisfaction."],
    sections: [{"title":"What You Will Learn","items":["The purpose, scope, and benefits of ISO/IEC 20000.","The fundamental concepts and terminology of IT Service Management Systems.","The structure and key requirements of the ISO/IEC 20000-1 standard.","The role of service management policies, objectives, leadership, and responsibilities.","The fundamentals of service planning, delivery, monitoring, and improvement.","The basics of incident management, problem management, and service request management.","The importance of service level management and service reporting.","The role of change management, release management, and configuration management.","The fundamentals of service continuity, availability, capacity, and information security management within service management.","How performance evaluation, internal audits, and continual improvement support an effective SMS."]},{"title":"Why Take This Certification","items":["Strong Foundation: Develop a clear understanding of ISO/IEC 20000 requirements and service management principles.","Service Quality: Learn how structured processes can improve service reliability and consistency.","Operational Efficiency: Understand how service management practices help organizations manage incidents, changes, and service performance.","Career Development: Strengthen your knowledge for IT service management, service delivery, and quality-related roles.","Standard Awareness: Understand an internationally recognized framework for IT Service Management Systems.","Progression Opportunities: Build a foundation for further learning in ISO/IEC 20000 auditing and implementation."]},{"title":"Who Should Attend","items":["IT service management professionals.","IT service desk and technical support personnel.","Service delivery managers and coordinators.","IT operations and infrastructure professionals.","Incident, problem, change, and configuration management professionals.","Quality assurance and compliance professionals working in IT services.","IT consultants and project managers.","Professionals seeking foundational knowledge of ISO/IEC 20000."]},{"title":"How KOMBAN Prepares You","items":["Structured training covering ISO/IEC 20000 concepts, terminology, and requirements.","Clear explanations of Service Management System principles and key service management practices.","Practical examples illustrating service delivery, incident management, and continual improvement.","Interactive discussions on service performance, customer expectations, and process effectiveness.","Knowledge checks to reinforce understanding of important standard requirements.","Guidance on the relevant course assessment and certification provider requirements.","Advice on progressing to ISO/IEC 20000 Internal Auditor, Lead Auditor, and Lead Implementer training."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=ISO%2FIEC+20000+Foundation#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/iso-iec-20000-foundation.jpg",
      alt: "ISO/IEC 20000 Foundation course banner",
    },
  },
  {
    slug: "iso-iec-20000-internal-auditor",
    eyebrow: "ISO",
    title: "ISO/IEC 20000 Internal Auditor",
    homeTeaser: "ISO/IEC 20000 Internal Auditor training develops the knowledge and skills required to conduct internal audits of an IT Service Management System. Learn how to plan audits, evaluate service management processes, collect objective evidence, identify nonconformities, and report findings against applicable requirements. This course helps professionals assess SMS conformity and contribute to improved IT service quality and continual improvement.",
    heroHeadline: "Develop Practical Skills in ISO/IEC 20000 Internal Auditing",
    heroSubline: "Gain the knowledge needed to plan, conduct, report, and follow up on internal audits of an IT Service Management System. Explore audit principles, audit planning, checklists, interviews, evidence collection, nonconformity reporting, and corrective action follow-up. Develop a systematic approach to evaluating service management processes and identifying opportunities for improvement.",
    overview: ["ISO/IEC 20000 Internal Auditor training focuses on the principles and methods used to audit an IT Service Management System against the applicable requirements of ISO/IEC 20000-1. Internal audits help organizations evaluate whether service management activities are implemented as planned and whether the SMS meets its defined requirements.","Participants learn how to establish audit objectives and scope, prepare audit plans, review documented information, interview process owners, and gather verifiable audit evidence. The course also covers the assessment of service management processes, identification of nonconformities, audit reporting, corrective action follow-up, and verification of action effectiveness.","Through practical examples and audit scenarios, participants develop the skills needed to support an internal audit programme and help organizations strengthen service delivery, process consistency, and continual improvement."],
    sections: [{"title":"What You Will Learn","items":["The purpose, principles, and benefits of internal auditing for an IT Service Management System.","The structure and applicable requirements of ISO/IEC 20000-1.","The fundamentals of management system auditing and relevant ISO 19011 guidance.","How to establish audit objectives, scope, criteria, schedules, and responsibilities.","How to prepare audit plans, checklists, and supporting documentation.","How to review service management policies, procedures, records, and process documentation.","Techniques for conducting interviews, observations, and evidence-based assessments.","How to audit relevant service management practices, including incident, problem, change, and service level management.","How to identify and document nonconformities and other audit findings.","How to prepare audit reports and communicate findings to relevant stakeholders.","How to follow up on corrective actions and verify their effectiveness.","The importance of auditor impartiality, confidentiality, and professional conduct."]},{"title":"Why Take This Certification","items":["Practical Audit Skills: Learn the stages involved in auditing an IT Service Management System.","Compliance Support: Develop the ability to assess service management processes against applicable requirements.","Service Improvement: Identify process weaknesses and opportunities to improve service quality.","Risk Awareness: Understand how audit findings can help address service delivery risks.","Career Development: Strengthen your profile for ITSM auditing, quality assurance, and compliance-related roles.","Continual Improvement: Learn how audit results and corrective actions contribute to a more effective SMS."]},{"title":"Who Should Attend","items":["IT service management professionals.","Internal auditors and aspiring SMS auditors.","Service delivery managers and coordinators.","IT operations and service desk professionals.","Quality assurance and compliance personnel.","Process owners responsible for IT service management activities.","IT consultants and management system coordinators.","Professionals with ISO/IEC 20000 Foundation knowledge or equivalent understanding."]},{"title":"How KOMBAN Prepares You","items":["Structured training covering ISO/IEC 20000 requirements and internal audit principles.","Step-by-step explanations of audit planning, preparation, execution, and reporting.","Practical scenarios involving service management processes and audit evidence.","Exercises to help identify nonconformities and prepare clear audit findings.","Guidance on corrective action follow-up and verification of effectiveness.","Knowledge checks and practice assessments to reinforce learning.","Guidance on the applicable course assessment and certification requirements."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=ISO%2FIEC+20000+Internal+Auditor#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/iso-iec-20000-internal-auditor.jpg",
      alt: "ISO/IEC 20000 Internal Auditor course banner",
    },
  },
  {
    slug: "iso-iec-20000-lead-auditor",
    eyebrow: "ISO",
    title: "ISO/IEC 20000 Lead Auditor",
    homeTeaser: "ISO/IEC 20000 Lead Auditor training develops the advanced knowledge and skills required to lead audits of IT Service Management Systems. Learn how to manage audit programmes, lead audit teams, evaluate objective evidence, assess service management processes, and report audit findings. This course helps professionals strengthen their auditing capabilities and contribute to effective IT service management and compliance.",
    heroHeadline: "Build the Skills to Lead ISO/IEC 20000 Service Management Audits",
    heroSubline: "Develop the knowledge needed to plan, manage, and lead audits of an IT Service Management System against applicable ISO/IEC 20000-1 requirements. Explore audit programme management, risk-based audit planning, team leadership, evidence evaluation, nonconformity reporting, and follow-up. Gain the skills to assess SMS conformity and evaluate the effectiveness of service management processes.",
    overview: ["ISO/IEC 20000 Lead Auditor training focuses on the principles, methods, and responsibilities involved in leading audits of IT Service Management Systems. It is designed for professionals seeking to develop advanced auditing competence and manage audit assignments systematically.","Participants learn how to establish audit objectives, scope, and criteria; prepare audit plans; coordinate audit teams; review documented information; conduct interviews; and evaluate evidence against applicable requirements. The course also covers audit communication, nonconformity classification, report preparation, closing meetings, and follow-up activities.","Depending on the selected programme, the training may address first-party, second-party, and third-party audit scenarios. Participants develop an understanding of how audits evaluate the conformity and effectiveness of an SMS and identify opportunities for improvement. Completion of a training course alone does not automatically authorize a person to conduct certification audits; additional qualifications, experience, and registration may apply."],
    sections: [{"title":"What You Will Learn","items":["The purpose, principles, and different types of IT Service Management System audits.","The structure and requirements of ISO/IEC 20000-1 and their relevance to audit criteria.","The application of relevant management system auditing guidance, including ISO 19011 principles.","How to establish audit objectives, scope, criteria, schedules, and resource requirements.","How to develop audit plans and coordinate audit activities.","The responsibilities of a lead auditor and the effective management of an audit team.","How to assess service management policies, procedures, records, and operational processes.","Techniques for gathering, sampling, verifying, and evaluating objective audit evidence.","How to evaluate conformity and document nonconformities and audit conclusions.","How to conduct opening meetings, audit interviews, closing meetings, and stakeholder discussions.","How to prepare audit reports and communicate findings clearly and objectively.","How to manage audit follow-up and evaluate corrective action effectiveness.","The importance of auditor ethics, impartiality, confidentiality, and professional judgement."]},{"title":"Why Take This Certification","items":["Advanced Auditing Knowledge: Develop a deeper understanding of ISO/IEC 20000 auditing principles and requirements.","Audit Leadership: Learn how to coordinate audit teams and manage audit activities effectively.","Evidence-Based Evaluation: Strengthen your ability to evaluate service management processes and document findings objectively.","Compliance and Assurance: Understand how audits help assess SMS conformity and service management effectiveness.","Career Advancement: Support career development in IT service management, auditing, and compliance.","Professional Progression: Build knowledge relevant to advanced auditing roles and applicable auditor qualification pathways."]},{"title":"Who Should Attend","items":["Experienced IT service management professionals.","Internal auditors seeking to advance their auditing skills.","Service management managers and SMS coordinators.","Management system auditors and consultants.","IT service delivery and operations managers.","Compliance and quality assurance professionals.","Professionals responsible for supplier or second-party audits.","Individuals seeking to pursue third-party auditing roles, subject to applicable qualification requirements.","Participants with prior knowledge of ISO/IEC 20000 requirements and auditing principles."]},{"title":"How KOMBAN Prepares You","items":["Structured training covering ISO/IEC 20000-1 requirements and auditing methodology.","Detailed explanations of audit planning, team leadership, execution, and reporting.","Practical case studies involving service management processes, audit evidence, and nonconformities.","Exercises to develop audit plans, evaluate evidence, and prepare audit findings.","Guidance on leading audit meetings and coordinating audit team activities.","Practice questions and mock assessments aligned with the selected course syllabus.","Guidance on examination requirements and any additional experience or registration criteria established by the certification provider."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=ISO%2FIEC+20000+Lead+Auditor#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/iso-iec-20000-lead-auditor.jpg",
      alt: "ISO/IEC 20000 Lead Auditor course banner",
    },
  },
  {
    slug: "iso-iec-20000-lead-implementer",
    eyebrow: "ISO",
    title: "ISO/IEC 20000 Lead Implementer",
    homeTeaser: "ISO/IEC 20000 Lead Implementer training equips professionals with the knowledge and skills needed to establish, implement, manage, and continually improve an IT Service Management System. Learn how to assess organizational needs, plan implementation activities, define service management processes, manage risks, monitor performance, and prepare for certification audits. This course supports professionals responsible for leading ISO/IEC 20000 implementation initiatives.",
    heroHeadline: "Develop the Skills to Implement and Maintain an Effective ISO/IEC 20000 Service Management System",
    heroSubline: "Learn how to plan and lead the implementation of an IT Service Management System aligned with ISO/IEC 20000-1 requirements and organizational objectives. Explore gap analysis, project planning, service management processes, documented information, risk management, performance evaluation, internal audits, management reviews, and continual improvement. Gain the knowledge needed to coordinate implementation activities and support organizational readiness for certification.",
    overview: ["ISO/IEC 20000 Lead Implementer training focuses on the activities and responsibilities involved in establishing, implementing, maintaining, and improving an IT Service Management System in accordance with ISO/IEC 20000-1 requirements.","Participants learn how to assess existing service management practices, conduct a gap analysis, define the SMS scope, establish implementation priorities, assign responsibilities, and develop an implementation plan. The course also explores service management policies, process definition, service level management, incident and problem management, change management, documented information, and performance measurement.","The training explains how organizations can integrate service management activities into daily operations, monitor service performance, address nonconformities, and establish continual improvement practices. Participants also learn how internal audits, management reviews, and corrective actions contribute to readiness for an external certification audit."],
    sections: [{"title":"What You Will Learn","items":["The purpose, structure, and requirements of ISO/IEC 20000-1.","The fundamental concepts and benefits of an IT Service Management System.","How to determine organizational context, interested parties, and SMS scope.","How to assess existing practices and conduct an ISO/IEC 20000 gap analysis.","How to develop an SMS implementation plan with objectives, milestones, resources, and responsibilities.","How to establish service management policies, objectives, and documented information.","How to define and manage service management processes and their interactions.","The role of risk-based thinking in identifying and addressing service management risks and opportunities.","How to establish and manage practices related to incident, problem, change, release, and service level management.","How to monitor service performance through measurement, reporting, and relevant indicators.","The role of internal audits, management reviews, corrective actions, and continual improvement.","How to prepare an organization for certification audits and address audit findings."]},{"title":"Why Take This Certification","items":["Implementation Expertise: Develop a structured understanding of how to establish and maintain an ISO/IEC 20000-compliant SMS.","Project Leadership: Learn how to coordinate implementation tasks, resources, timelines, and stakeholders.","Service Quality Improvement: Understand how effective service management processes can improve reliability and customer satisfaction.","Certification Readiness: Learn the activities that help prepare an organization for an external SMS certification audit.","Career Development: Strengthen your profile for ITSM implementation, service management, consulting, and compliance roles.","Continual Improvement: Learn how performance monitoring, corrective action, and management review support ongoing SMS effectiveness."]},{"title":"Who Should Attend","items":["IT service management managers and coordinators.","IT service delivery managers and service owners.","IT operations and infrastructure professionals.","ISO/IEC 20000 consultants and implementation specialists.","Quality assurance and compliance professionals working in IT services.","Project managers leading service improvement or certification initiatives.","Process owners responsible for service management practices.","Professionals with ISO/IEC 20000 Foundation knowledge or equivalent experience who want to lead implementation activities."]},{"title":"How KOMBAN Prepares You","items":["Structured training covering ISO/IEC 20000-1 requirements and implementation methodology.","Step-by-step guidance through gap analysis, implementation planning, and process development.","Practical examples involving service management policies, risks, process controls, and performance indicators.","Exercises to help identify implementation gaps and prioritize improvement actions.","Explanations of internal audits, management reviews, corrective actions, and continual improvement.","Practice questions and mock assessments aligned with the selected course syllabus.","Guidance on the applicable certification examination and provider-specific requirements for successful completion."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=ISO%2FIEC+20000+Lead+Implementer#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/iso-iec-20000-lead-implementer.jpg",
      alt: "ISO/IEC 20000 Lead Implementer course banner",
    },
  },
  {
    slug: "iso-22301-business-continuity-management-system-bcms-foundation",
    eyebrow: "ISO",
    title: "ISO 22301 Business Continuity Management System (BCMS) Foundation",
    homeTeaser: "ISO 22301 Business Continuity Management System (BCMS) Foundation introduces the fundamental principles and requirements for establishing and maintaining business continuity. Learn how organizations identify potential disruptions, assess business risks, develop continuity strategies, and prepare for unexpected incidents. This course provides foundational knowledge to help professionals support organizational resilience, protect critical operations, and maintain essential services during disruptions.",
    heroHeadline: "Build a Strong Foundation in Business Continuity Management",
    heroSubline: "Develop essential knowledge of ISO 22301 and its role in strengthening organizational resilience. Explore business continuity principles, risk assessment, business impact analysis, continuity strategies, incident response, and continual improvement. Gain the foundational skills needed to support Business Continuity Management System (BCMS) initiatives and help organizations prepare for and recover from disruptive events.",
    overview: ["ISO 22301 BCMS Foundation provides an introduction to the principles, terminology, and requirements of ISO 22301, the international standard for Business Continuity Management Systems. The course explains how organizations prepare for disruptions, maintain critical activities, and restore operations within acceptable timeframes.","Participants learn about the structure and requirements of a BCMS, organizational context, leadership responsibilities, risk assessment, business impact analysis, business continuity strategies, and performance evaluation. The course also introduces continuity plans, incident response, exercising and testing, and continual improvement.","Whether you are beginning your journey in business continuity or seeking to understand how organizations manage operational disruptions, this course provides a foundation for contributing to business continuity planning and organizational resilience."],
    sections: [{"title":"What You Will Learn","items":["The purpose, scope, and benefits of ISO 22301 Business Continuity Management Systems.","The fundamental principles and terminology of business continuity management.","The structure and key requirements of the ISO 22301 standard.","The importance of organizational context, leadership, and business continuity policy.","The fundamentals of risk assessment and business impact analysis (BIA).","How to identify critical business activities, dependencies, and recovery priorities.","The basics of business continuity strategies and solutions.","The purpose of business continuity plans, incident response, and crisis communication.","The importance of recovery objectives, including Recovery Time Objective (RTO), where applicable.","How exercising, testing, performance evaluation, and internal audits support BCMS effectiveness.","The role of corrective action and continual improvement in strengthening organizational resilience."]},{"title":"Why Take This Certification","items":["Strong Foundation: Build an understanding of ISO 22301 requirements and business continuity principles.","Organizational Resilience: Learn how organizations prepare for and respond to disruptive incidents.","Risk Awareness: Understand how risk assessment and business impact analysis support continuity planning.","Operational Protection: Learn how continuity strategies help protect critical activities and services.","Career Development: Strengthen your profile for business continuity, risk management, compliance, and resilience-related roles.","Progression Opportunities: Establish a foundation for further learning in ISO 22301 internal auditing, lead auditing, and implementation."]},{"title":"Who Should Attend","items":["Professionals beginning their careers in business continuity management.","Business continuity and operational resilience personnel.","Risk management and compliance professionals.","IT disaster recovery and IT service management professionals.","Operations managers and business process owners.","Crisis management and emergency response coordinators.","Quality assurance and management system professionals.","Professionals involved in business continuity planning and organizational resilience."]},{"title":"How KOMBAN Prepares You","items":["Structured training sessions covering ISO 22301 concepts, terminology, and requirements.","Clear explanations of business impact analysis, risk assessment, and continuity planning.","Practical examples illustrating operational disruptions and recovery strategies.","Interactive discussions on critical business activities, dependencies, and response arrangements.","Knowledge checks to reinforce understanding of key BCMS concepts.","Guidance on the relevant course assessment and certification provider requirements.","Advice on progressing to ISO 22301 Internal Auditor, Lead Auditor, and Lead Implementer training."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=ISO+22301+Business+Continuity+Management+System+%28BCMS%29+Foundation#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/iso-22301-business-continuity-management-system-bcms-foundation.jpg",
      alt: "ISO 22301 Business Continuity Management System (BCMS) Foundation course banner",
    },
  },
  {
    slug: "iso-22301-bcms-internal-auditor",
    eyebrow: "ISO",
    title: "ISO 22301 BCMS Internal Auditor",
    homeTeaser: "ISO 22301 BCMS Internal Auditor training develops the knowledge and skills required to audit a Business Continuity Management System against applicable ISO 22301 requirements. Learn how to plan audits, review continuity plans, evaluate documented information, collect objective evidence, identify nonconformities, and report findings. This course helps professionals assess BCMS conformity and contribute to improved organizational resilience and business continuity preparedness.",
    heroHeadline: "Develop Practical Skills in ISO 22301 Internal Auditing",
    heroSubline: "Gain the knowledge needed to plan, conduct, report, and follow up on internal audits of a Business Continuity Management System. Explore audit principles, audit planning, evidence collection, interviews, continuity plan reviews, nonconformity reporting, and corrective action follow-up. Develop a systematic approach to evaluating BCMS conformity and identifying opportunities to strengthen business continuity preparedness.",
    overview: ["ISO 22301 BCMS Internal Auditor training focuses on the principles and methods used to audit a Business Continuity Management System against applicable ISO 22301 requirements. Internal audits help organizations determine whether their continuity management arrangements are implemented as planned, maintained effectively, and aligned with the requirements of the standard.","Participants learn how to establish audit objectives and scope, prepare audit plans, review documented information, interview process owners, and gather objective evidence. The course also addresses the review of business impact analyses, risk assessments, continuity strategies, business continuity plans, incident response arrangements, and exercising and testing records.","Through practical scenarios, participants develop the skills needed to identify nonconformities, prepare audit reports, recommend corrective action, and verify whether actions taken address identified issues. The course highlights how internal auditing can help organizations improve continuity preparedness and strengthen their ability to respond to disruptions."],
    sections: [{"title":"What You Will Learn","items":["The purpose, principles, and benefits of internal auditing within a BCMS.","The structure and applicable requirements of ISO 22301.","The fundamentals of management system auditing and relevant ISO 19011 guidance.","How to establish audit objectives, scope, criteria, schedules, and responsibilities.","How to prepare audit plans, checklists, and supporting documentation.","How to review business continuity policies, procedures, plans, and records.","How to assess business impact analysis and business continuity risk assessment activities.","Techniques for conducting interviews, observations, and evidence-based assessments.","How to evaluate continuity strategies, recovery arrangements, and incident response procedures.","How to identify and document nonconformities and other audit findings.","How to prepare audit reports and communicate findings to relevant stakeholders.","How to follow up on corrective actions and verify their effectiveness.","The importance of auditor impartiality, confidentiality, and professional conduct."]},{"title":"Why Take This Certification","items":["Practical Audit Skills: Learn the essential stages involved in conducting an internal BCMS audit.","Compliance Support: Develop the ability to evaluate business continuity arrangements against applicable requirements.","Improved Preparedness: Identify gaps in continuity plans, recovery arrangements, and supporting processes.","Risk Awareness: Understand how audit findings can help address weaknesses that may affect organizational resilience.","Career Development: Strengthen your profile for business continuity auditing, risk management, and compliance roles.","Continual Improvement: Learn how audit findings and corrective actions contribute to a more effective BCMS."]},{"title":"Who Should Attend","items":["Business continuity and operational resilience professionals.","Existing and aspiring internal auditors.","Risk management and compliance personnel.","Business continuity coordinators and BCMS managers.","IT disaster recovery and IT service management professionals.","Quality assurance and management system coordinators.","Process owners responsible for continuity-related activities.","Professionals with ISO 22301 Foundation knowledge or equivalent understanding."]},{"title":"How KOMBAN Prepares You","items":["Structured training covering ISO 22301 requirements and internal audit principles.","Step-by-step explanations of audit planning, preparation, execution, and reporting.","Practical scenarios involving business impact analysis, continuity plans, and recovery arrangements.","Exercises to help identify nonconformities and prepare clear audit findings.","Guidance on corrective action follow-up and verification of effectiveness.","Knowledge checks and practice assessments to reinforce learning.","Guidance on the applicable course assessment and certification requirements."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=ISO+22301+BCMS+Internal+Auditor#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/iso-22301-bcms-internal-auditor.jpg",
      alt: "ISO 22301 BCMS Internal Auditor course banner",
    },
  },
  {
    slug: "iso-22301-bcms-lead-implementer",
    eyebrow: "ISO",
    title: "ISO 22301 BCMS Lead Implementer",
    homeTeaser: "ISO 22301 BCMS Lead Implementer training equips professionals with the knowledge and skills needed to establish, implement, manage, and continually improve a Business Continuity Management System. Learn how to assess business continuity risks, conduct business impact analysis, develop continuity strategies, establish recovery plans, and prepare for certification audits. This course supports professionals responsible for leading business continuity implementation initiatives and strengthening organizational resilience.",
    heroHeadline: "Develop the Skills to Implement and Maintain an Effective ISO 22301 BCMS",
    heroSubline: "Learn how to plan and lead the implementation of a Business Continuity Management System aligned with ISO 22301 requirements and organizational objectives. Explore gap analysis, project planning, business impact analysis, risk assessment, continuity strategies, recovery planning, performance evaluation, internal audits, and continual improvement. Gain the knowledge needed to coordinate implementation activities and support organizational readiness for certification.",
    overview: ["ISO 22301 BCMS Lead Implementer training focuses on the activities and responsibilities involved in establishing, implementing, maintaining, and improving a Business Continuity Management System in accordance with ISO 22301 requirements.","Participants learn how to evaluate existing business continuity arrangements, determine the BCMS scope, conduct a gap analysis, identify implementation priorities, and develop a structured implementation plan. The course explores organizational context, leadership responsibilities, business continuity policies, business impact analysis, risk assessment, continuity strategies, and documented information.","Participants also learn how to develop and maintain business continuity plans, establish recovery priorities, coordinate incident response arrangements, and evaluate continuity readiness through exercising and testing. The course explains how monitoring, internal audits, management reviews, and corrective actions contribute to BCMS effectiveness and certification readiness."],
    sections: [{"title":"What You Will Learn","items":["The purpose, structure, and requirements of ISO 22301.","The fundamental concepts and benefits of a Business Continuity Management System.","How to determine organizational context, interested parties, and BCMS scope.","How to assess existing continuity practices and conduct an ISO 22301 gap analysis.","How to develop a BCMS implementation plan with objectives, milestones, resources, and responsibilities.","How to establish business continuity policies, objectives, roles, and documented information.","How to conduct business impact analysis and identify critical activities and dependencies.","How to assess business continuity risks and determine appropriate risk treatment measures.","How to develop continuity strategies and solutions based on recovery priorities.","How to establish business continuity plans, incident response procedures, and crisis communication arrangements.","How to define recovery objectives and coordinate recovery activities.","How to plan exercises and tests to evaluate the effectiveness of continuity arrangements.","The role of performance monitoring, internal audits, management reviews, and corrective actions.","How to prepare an organization for certification audits and address audit findings."]},{"title":"Why Take This Certification","items":["Implementation Expertise: Develop a structured understanding of how to establish and maintain an ISO 22301-compliant BCMS.","Project Leadership: Learn how to coordinate implementation tasks, resources, timelines, and stakeholders.","Risk Preparedness: Understand how business impact analysis and risk assessment support continuity planning.","Organizational Resilience: Learn how continuity strategies and recovery plans help organizations prepare for disruptive incidents.","Certification Readiness: Understand the activities that help prepare an organization for an external BCMS certification audit.","Career Development: Strengthen your profile for business continuity management, resilience consulting, risk management, and compliance roles.","Continual Improvement: Learn how exercises, audits, performance evaluation, and corrective actions support ongoing BCMS effectiveness."]},{"title":"Who Should Attend","items":["Business continuity managers and coordinators.","Operational resilience and enterprise risk management professionals.","ISO consultants and management system implementation specialists.","IT disaster recovery and crisis management professionals.","Operations managers and business process owners.","Project managers leading continuity or certification initiatives.","Compliance and quality management professionals.","Professionals with ISO 22301 Foundation knowledge or equivalent experience who want to lead implementation activities."]},{"title":"How KOMBAN Prepares You","items":["Structured training covering ISO 22301 requirements and implementation methodology.","Step-by-step guidance through gap analysis, implementation planning, and continuity programme development.","Practical examples involving business impact analysis, risk assessment, recovery priorities, and continuity strategies.","Exercises to help identify critical business activities and implementation gaps.","Explanations of continuity plan development, testing, internal audits, and management reviews.","Practice questions and mock assessments aligned with the selected course syllabus.","Guidance on the applicable certification examination and provider-specific requirements for successful completion."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=ISO+22301+BCMS+Lead+Implementer#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/iso-22301-bcms-lead-implementer.jpg",
      alt: "ISO 22301 BCMS Lead Implementer course banner",
    },
  },
  {
    slug: "iso-iec-27001-isms-foundation",
    eyebrow: "ISO",
    title: "ISO/IEC 27001 ISMS – Foundation",
    homeTeaser: "Build a strong foundation in Information Security Management Systems (ISMS) with ISO/IEC 27001 Foundation training. Learn the essential concepts, principles, requirements, and benefits of implementing an effective information security management framework to protect organizational information and manage security risks.",
    heroHeadline: "Build Your Knowledge of Information Security Management with ISO/IEC 27001",
    heroSubline: "Information security is essential for protecting sensitive data, maintaining customer trust, and ensuring business continuity. The ISO/IEC 27001 ISMS Foundation course introduces participants to the key principles, structure, and requirements of an Information Security Management System. Understand how organizations identify information security risks, implement appropriate controls, and establish a systematic approach to safeguarding information assets. Through KOMBAN’s structured training, participants gain the knowledge needed to understand ISO/IEC 27001 terminology, recognize the purpose of ISMS controls, and support information security initiatives within their organizations.",
    overview: ["The ISO/IEC 27001 ISMS Foundation course provides an introduction to the concepts and requirements of an Information Security Management System. It explains how organizations establish, implement, maintain, and continually improve an ISMS to protect the confidentiality, integrity, and availability of information.","Participants learn about information security risks, management responsibilities, risk treatment, documented information, performance evaluation, and continual improvement. The course is suitable for professionals who want to understand the standard before progressing to auditor, implementer, or information security management training."],
    sections: [{"title":"What You Will Learn","items":["Understand the purpose, scope, and benefits of ISO/IEC 27001.","Learn the fundamental concepts and terminology of an ISMS.","Understand the principles of confidentiality, integrity, and availability.","Identify the importance of information security risk assessment and risk treatment.","Gain an overview of the structure and key requirements of ISO/IEC 27001.","Understand the role of security controls in managing information security risks.","Learn about leadership, policies, objectives, and organizational responsibilities.","Understand performance evaluation and continual improvement within an ISMS."]},{"title":"Why Take This Certification","items":["Develop foundational knowledge of information security management.","Understand how ISO/IEC 27001 supports information protection and risk management.","Strengthen your awareness of information security responsibilities.","Build a foundation for further ISO/IEC 27001 auditor or implementer training.","Improve your ability to participate in organizational information security initiatives.","Support professional development in information security, governance, risk, and compliance."]},{"title":"Who Should Attend","items":["Beginners interested in information security management.","IT professionals and information security team members.","Risk management, governance, and compliance professionals.","Quality and management system professionals.","Employees involved in information security policies and procedures.","Managers and business professionals seeking an understanding of ISMS principles.","Individuals planning to pursue advanced ISO/IEC 27001 training."]},{"title":"How KOMBAN Prepares You","items":["Structured training covering essential ISO/IEC 27001 concepts.","Practical explanations of ISMS principles and organizational applications.","Guidance on information security risks, controls, and management responsibilities.","Examples that connect standard requirements with workplace practices.","Learning support to reinforce understanding of key terminology and concepts.","Preparation aligned with the selected course syllabus and applicable assessment requirements."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=ISO%2FIEC+27001+ISMS+%E2%80%93+Foundation#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/iso-iec-27001-isms-foundation.jpg",
      alt: "ISO/IEC 27001 ISMS – Foundation course banner",
    },
  },
  {
    slug: "iso-iec-27001-isms-internal-auditor",
    eyebrow: "ISO",
    title: "ISO/IEC 27001 ISMS – Internal Auditor",
    homeTeaser: "Develop the skills to assess and evaluate an Information Security Management System with ISO/IEC 27001 Internal Auditor training. Learn how to plan internal audits, gather objective evidence, evaluate compliance with ISMS requirements, document findings, and support corrective actions and continual improvement.",
    heroHeadline: "Strengthen Information Security Through Effective Internal Auditing",
    heroSubline: "Internal audits help organizations determine whether their Information Security Management System meets applicable requirements and operates effectively. The ISO/IEC 27001 ISMS Internal Auditor course equips participants with the knowledge and practical techniques required to conduct structured internal audits and identify opportunities for improvement. Through KOMBAN’s training, participants learn how to interpret relevant ISO/IEC 27001 requirements, prepare audit plans and checklists, conduct interviews, review documented information, collect objective evidence, and report audit results. The course emphasizes a systematic, evidence-based approach to evaluating ISMS conformity and effectiveness.",
    overview: ["The ISO/IEC 27001 ISMS Internal Auditor course focuses on the principles, methods, and practices involved in auditing an Information Security Management System. Participants explore the internal audit process, from defining the audit scope and preparing an audit programme to conducting audit activities, documenting nonconformities, and following up on corrective actions.","The training helps professionals understand how internal audits support compliance, risk management, and continual improvement. It is suitable for individuals who participate in or are preparing to support internal ISMS audits within their organizations."],
    sections: [{"title":"What You Will Learn","items":["Understand the purpose, principles, and benefits of ISMS internal auditing.","Interpret relevant ISO/IEC 27001 requirements from an auditor’s perspective.","Understand audit criteria, scope, objectives, and audit programmes.","Plan and prepare internal audits using audit plans and checklists.","Conduct opening meetings, interviews, document reviews, and audit activities.","Collect, verify, and evaluate objective audit evidence.","Identify and document nonconformities and observations accurately.","Prepare clear audit findings and reports.","Understand corrective action, follow-up, and verification of effectiveness.","Apply professional conduct, confidentiality, impartiality, and evidence-based judgment during audits."]},{"title":"Why Take This Certification","items":["Build practical knowledge of internal ISMS auditing.","Improve the ability to evaluate conformity with applicable ISO/IEC 27001 requirements.","Help identify weaknesses and opportunities for improving information security processes.","Support internal compliance, risk management, and governance initiatives.","Develop structured audit planning, interviewing, and reporting skills.","Strengthen your professional profile in information security and management systems."]},{"title":"Who Should Attend","items":["Information security professionals and ISMS team members.","IT managers, system administrators, and security personnel.","Internal auditors and compliance professionals.","Risk management and governance team members.","Quality and management system auditors seeking to expand their skills.","Employees responsible for monitoring or improving information security processes.","Professionals preparing to participate in internal ISO/IEC 27001 audits."]},{"title":"How KOMBAN Prepares You","items":["Structured training on internal audit principles and ISO/IEC 27001 requirements.","Guidance on audit planning, checklists, evidence collection, and reporting.","Practical scenarios covering audit interviews and document reviews.","Examples of nonconformity identification and corrective action follow-up.","Focus on impartiality, confidentiality, and professional audit conduct.","Preparation aligned with the selected course syllabus and applicable assessment requirements."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=ISO%2FIEC+27001+ISMS+%E2%80%93+Internal+Auditor#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/iso-iec-27001-isms-internal-auditor.jpg",
      alt: "ISO/IEC 27001 ISMS – Internal Auditor course banner",
    },
  },
  {
    slug: "iso-iec-27001-isms-lead-auditor",
    eyebrow: "ISO",
    title: "ISO/IEC 27001 ISMS – Lead Auditor",
    homeTeaser: "Develop advanced auditing skills with ISO/IEC 27001 ISMS Lead Auditor training. Learn to plan, lead, conduct, and report ISMS audits, evaluate conformity with ISO/IEC 27001 requirements, manage audit teams, and communicate findings that support effective information security management.",
    heroHeadline: "Lead Information Security Management System Audits with Confidence",
    heroSubline: "Organizations rely on effective information security management to protect data, manage risks, and maintain stakeholder confidence. ISO/IEC 27001 ISMS Lead Auditor training prepares professionals to lead systematic audits of Information Security Management Systems and evaluate whether the system conforms to applicable requirements and supports its intended outcomes. KOMBAN’s structured training covers audit planning, risk-based audit approaches, audit team coordination, evidence evaluation, nonconformity reporting, and follow-up activities. Participants develop the knowledge and leadership skills needed to manage audit activities professionally and communicate clear, evidence-based conclusions.",
    overview: ["The ISO/IEC 27001 ISMS Lead Auditor course develops the competencies needed to lead audits of an Information Security Management System. It covers audit principles and methodology, audit programme management, preparation and execution of audit activities, team responsibilities, communication with auditees, reporting, and audit follow-up.","Participants learn how to evaluate documented information and operational evidence against applicable ISMS requirements, assess whether processes are implemented effectively, and report audit conclusions objectively. The course is designed for professionals seeking advanced auditing competence and may support progression toward relevant auditor credentials, subject to the certification provider’s requirements."],
    sections: [{"title":"What You Will Learn","items":["Understand ISO/IEC 27001 requirements and their application during audits.","Apply audit principles, methods, and professional conduct.","Establish audit objectives, scope, criteria, and programmes.","Develop audit plans and coordinate audit activities and resources.","Lead opening and closing meetings and communicate with relevant stakeholders.","Assign responsibilities and coordinate audit team activities.","Conduct interviews, examine documented information, and collect objective evidence.","Evaluate audit evidence and determine conformity or nonconformity against audit criteria.","Assess the implementation and effectiveness of relevant ISMS processes and controls.","Document findings, prepare audit reports, and communicate conclusions.","Manage follow-up activities and evaluate corrective action responses.","Understand the importance of impartiality, confidentiality, independence, and evidence-based conclusions."]},{"title":"Why Take This Certification","items":["Develop advanced knowledge of ISO/IEC 27001 auditing practices.","Strengthen audit leadership, planning, and coordination skills.","Learn to assess ISMS conformity systematically and objectively.","Improve the ability to communicate findings to management and stakeholders.","Support organizational certification readiness and ongoing compliance activities.","Enhance career opportunities in information security auditing, governance, risk, and compliance.","Build a foundation for pursuing relevant auditor credentials, where eligibility requirements are met."]},{"title":"Who Should Attend","items":["Experienced information security professionals.","ISMS managers and management system coordinators.","Internal auditors seeking to advance to lead auditor responsibilities.","Compliance, risk, and governance professionals.","Consultants supporting ISO/IEC 27001 implementation and audit preparation.","Quality and management system auditors expanding into information security.","Professionals intending to pursue a recognized ISO/IEC 27001 Lead Auditor credential."]},{"title":"How KOMBAN Prepares You","items":["Comprehensive coverage of relevant ISO/IEC 27001 requirements and audit methodology.","Guidance on audit programme management, planning, and team coordination.","Practical exercises involving audit scenarios, evidence evaluation, and findings.","Examples of nonconformity documentation and audit report preparation.","Emphasis on professional judgment, impartiality, and clear stakeholder communication.","Preparation aligned with the selected training and certification provider’s syllabus and assessment requirements."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=ISO%2FIEC+27001+ISMS+%E2%80%93+Lead+Auditor#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/iso-iec-27001-isms-lead-auditor.jpg",
      alt: "ISO/IEC 27001 ISMS – Lead Auditor course banner",
    },
  },
  {
    slug: "iso-iec-27001-isms-lead-implementer",
    eyebrow: "ISO",
    title: "ISO/IEC 27001 ISMS – Lead Implementer",
    homeTeaser: "Learn to establish, implement, maintain, and continually improve an Information Security Management System with ISO/IEC 27001 ISMS Lead Implementer training. Develop the skills to assess organizational risks, plan security controls, manage implementation activities, and align information security practices with ISO/IEC 27001 requirements.",
    heroHeadline: "Lead ISO/IEC 27001 Implementation and Build a Strong Information Security Framework",
    heroSubline: "Implementing an effective Information Security Management System requires structured planning, leadership commitment, risk assessment, appropriate security controls, and continuous improvement. ISO/IEC 27001 ISMS Lead Implementer training equips professionals with the knowledge and methods needed to guide organizations through the ISMS implementation lifecycle. KOMBAN’s training covers defining the ISMS scope, understanding organizational context, conducting information security risk assessments, developing policies and procedures, selecting appropriate controls, managing implementation activities, and preparing for internal and external audits. Participants learn how to coordinate implementation projects and establish an ISMS that supports organizational objectives and information security needs.",
    overview: ["The ISO/IEC 27001 ISMS Lead Implementer course focuses on the practical steps required to establish, implement, maintain, and continually improve an Information Security Management System.","Participants learn how to interpret the standard’s requirements, evaluate organizational needs, identify information security risks, plan risk treatment, and establish the policies, processes, and controls needed to support the ISMS. The course also addresses implementation planning, resource allocation, awareness, operational monitoring, performance evaluation, internal audits, management reviews, and corrective action.","This training is suitable for professionals responsible for implementing or coordinating an ISMS and for consultants supporting organizations in their information security management journey."],
    sections: [{"title":"What You Will Learn","items":["Understand the structure, purpose, and requirements of ISO/IEC 27001.","Define the ISMS scope and assess organizational context and stakeholder requirements.","Establish implementation objectives, responsibilities, and project plans.","Conduct information security risk assessments and develop risk treatment plans.","Understand the Statement of Applicability and the selection of relevant security controls.","Develop and maintain information security policies, procedures, and documented information.","Establish processes for managing information security risks and operational activities.","Promote leadership involvement, employee awareness, and organizational participation.","Monitor ISMS performance using suitable metrics and evaluation methods.","Plan internal audits and management reviews as part of the ISMS framework.","Manage nonconformities, corrective actions, and continual improvement.","Prepare the organization for an external certification audit, where applicable."]},{"title":"Why Take This Certification","items":["Develop the skills to coordinate or lead an ISMS implementation project.","Learn how to translate ISO/IEC 27001 requirements into practical organizational processes.","Improve information security risk management and control planning.","Support the protection of sensitive information and critical business assets.","Strengthen readiness for internal assessments and external certification audits.","Build expertise in information security governance, risk, and compliance.","Enhance professional opportunities in ISMS implementation, consulting, and security management."]},{"title":"Who Should Attend","items":["Information security managers and professionals.","IT managers and security team leaders.","ISMS coordinators and implementation project managers.","Risk management, governance, and compliance professionals.","Consultants assisting organizations with ISO/IEC 27001 implementation.","Professionals responsible for security policies, procedures, and controls.","Internal auditors and management system professionals seeking implementation knowledge.","Individuals planning to pursue a relevant ISO/IEC 27001 Lead Implementer credential."]},{"title":"How KOMBAN Prepares You","items":["Structured training covering the ISO/IEC 27001 implementation lifecycle.","Guidance on scope definition, risk assessment, risk treatment, and control selection.","Practical examples of ISMS policies, procedures, and implementation documentation.","Training on implementation planning, roles, responsibilities, and awareness.","Guidance on performance evaluation, internal audits, and management reviews.","Examples of corrective action and continual improvement processes.","Preparation aligned with the selected course syllabus and certification provider’s assessment requirements."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=ISO%2FIEC+27001+ISMS+%E2%80%93+Lead+Implementer#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/iso-iec-27001-isms-lead-implementer.jpg",
      alt: "ISO/IEC 27001 ISMS – Lead Implementer course banner",
    },
  },
  {
    slug: "build-a-strong-foundation-in-artificial-intelligence-management-systems-with-iso",
    eyebrow: "ISO",
    title: "ISO/IEC 42001 Foundation",
    homeTeaser: "Build a strong foundation in Artificial Intelligence Management Systems with ISO/IEC 42001 Foundation training. Learn the core principles, requirements, and benefits of establishing a structured framework for managing AI responsibly, addressing AI-related risks, and supporting transparency, accountability, and continual improvement.",
    heroHeadline: "Build Your Knowledge of AI Governance with ISO/IEC 42001",
    heroSubline: "As artificial intelligence becomes increasingly integrated into business operations, organizations need structured approaches to managing AI-related risks, responsibilities, and impacts. ISO/IEC 42001 provides requirements for establishing, implementing, maintaining, and continually improving an Artificial Intelligence Management System (AIMS). KOMBAN’s ISO/IEC 42001 AIMS Foundation course introduces participants to the standard’s key concepts, management system requirements, and approach to responsible AI governance. Learn how organizations can establish oversight, assess AI-related risks, define responsibilities, and promote the responsible development, provision, and use of AI systems.",
    overview: ["The ISO/IEC 42001 AIMS Foundation course provides an introduction to the principles and requirements of an Artificial Intelligence Management System. It explains how organizations can manage AI-related opportunities, risks, and impacts through structured policies, processes, responsibilities, and controls.","Participants explore the role of leadership, organizational context, risk assessment, impact assessment, operational planning, performance evaluation, and continual improvement. The course is suitable for professionals seeking foundational knowledge of AI management systems and responsible AI governance."],
    sections: [{"title":"What You Will Learn","items":["Understand the purpose, scope, and benefits of ISO/IEC 42001.","Learn the fundamental concepts and terminology of an Artificial Intelligence Management System.","Understand the importance of responsible AI governance and organizational accountability.","Explore AI-related risks, opportunities, and potential impacts.","Understand the role of leadership, policies, objectives, and assigned responsibilities.","Gain an overview of AIMS planning, operational controls, and documented information.","Understand the purpose of AI risk assessment and AI system impact assessment.","Learn about performance evaluation, internal audits, and continual improvement.","Recognize how management system practices support transparency and responsible AI use."]},{"title":"Why Take This Certification","items":["Develop foundational knowledge of AI management systems.","Understand how ISO/IEC 42001 supports structured AI governance.","Improve awareness of AI-related risks, responsibilities, and organizational controls.","Build a foundation for further AIMS auditor or implementer training.","Support responsible AI initiatives within your organization.","Strengthen your professional profile in AI governance, risk management, compliance, and technology management."]},{"title":"Who Should Attend","items":["Beginners interested in AI governance and management systems.","AI and machine learning professionals.","IT managers and technology leaders.","Risk management, compliance, and governance professionals.","Data protection and information security professionals.","Quality and management system professionals.","Business leaders and project managers involved in AI initiatives.","Individuals planning to pursue advanced ISO/IEC 42001 training."]},{"title":"How KOMBAN Prepares You","items":["Structured training covering essential ISO/IEC 42001 concepts.","Clear explanations of AIMS principles and management system requirements.","Practical examples of AI governance, risk management, and organizational accountability.","Guidance on AI-related policies, roles, and management controls.","Learning support to reinforce understanding of key concepts and terminology.","Preparation aligned with the selected course syllabus and applicable assessment requirements."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=Build+a+strong+foundation+in+Artificial+Intelligence+Management+Systems+with+ISO%2FIEC+42001+Foundation#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/build-a-strong-foundation-in-artificial-intelligence-management-systems-with-iso.jpg",
      alt: "ISO/IEC 42001 Foundation course banner",
    },
  },
  {
    slug: "iso-iec-42001-aims-internal-auditor",
    eyebrow: "ISO",
    title: "ISO/IEC 42001 AIMS – Internal Auditor",
    homeTeaser: "Develop the skills to evaluate an Artificial Intelligence Management System with ISO/IEC 42001 Internal Auditor training. Learn how to plan audits, gather objective evidence, assess conformity with AIMS requirements, document findings, and support responsible AI governance and continual improvement.",
    heroHeadline: "Strengthen AI Governance Through Effective Internal Auditing",
    heroSubline: "Organizations need effective oversight to ensure that AI systems are managed responsibly and that AI-related risks are addressed systematically. ISO/IEC 42001 AIMS Internal Auditor training equips professionals with the knowledge and techniques required to audit an Artificial Intelligence Management System against applicable requirements and organizational policies. Through KOMBAN’s structured training, participants learn how to prepare audit plans and checklists, review documented information, conduct interviews, evaluate objective evidence, identify nonconformities, and report findings. The course emphasizes a systematic, impartial, and evidence-based approach to assessing AI management processes and identifying opportunities for improvement.",
    overview: ["The ISO/IEC 42001 AIMS Internal Auditor course focuses on the principles, methods, and practices used to audit an Artificial Intelligence Management System. Participants explore the internal audit lifecycle, from establishing audit objectives and scope to conducting audit activities, reporting findings, and following up on corrective actions.","The training helps professionals assess whether relevant AIMS processes are established and maintained in accordance with applicable requirements. It also introduces auditing considerations related to AI governance, risk management, impact assessment, documented information, and organizational responsibilities."],
    sections: [{"title":"What You Will Learn","items":["Understand the purpose, principles, and benefits of AIMS internal auditing.","Interpret relevant ISO/IEC 42001 requirements from an auditor’s perspective.","Define audit objectives, scope, criteria, and responsibilities.","Prepare audit plans, programmes, and checklists.","Conduct audit interviews, document reviews, and evidence-gathering activities.","Evaluate objective evidence against applicable audit criteria.","Examine AI governance processes, risk management practices, and assigned responsibilities.","Understand how to assess relevant AI risk and impact assessment processes.","Identify and document nonconformities and opportunities for improvement.","Prepare clear audit reports and communicate findings effectively.","Understand corrective action, follow-up, and verification of effectiveness.","Apply impartiality, confidentiality, and professional judgment throughout the audit process."]},{"title":"Why Take This Certification","items":["Develop practical knowledge of ISO/IEC 42001 internal auditing.","Improve your ability to evaluate AIMS conformity and implementation.","Help identify weaknesses in AI governance and management processes.","Support organizational compliance and responsible AI initiatives.","Strengthen audit planning, evidence evaluation, and reporting skills.","Build professional capabilities in AI governance, risk, and compliance.","Prepare for further development in AI management system auditing."]},{"title":"Who Should Attend","items":["AI governance and management system professionals.","AI and machine learning team members.","Internal auditors and compliance professionals.","IT, information security, and risk management professionals.","Data governance and responsible AI practitioners.","Quality and management system auditors.","Professionals responsible for monitoring AI-related processes and controls.","Individuals preparing to participate in internal AIMS audits."]},{"title":"How KOMBAN Prepares You","items":["Structured training on ISO/IEC 42001 requirements and internal audit principles.","Guidance on audit planning, checklists, and evidence collection.","Practical scenarios involving AI governance and management system processes.","Examples of nonconformity documentation and audit reporting.","Guidance on corrective actions and audit follow-up.","Emphasis on objective assessment, confidentiality, and professional conduct.","Preparation aligned with the selected course syllabus and applicable assessment requirements."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=ISO%2FIEC+42001+AIMS+%E2%80%93+Internal+Auditor#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/iso-iec-42001-aims-internal-auditor.jpg",
      alt: "ISO/IEC 42001 AIMS – Internal Auditor course banner",
    },
  },
  {
    slug: "iso-iec-42001-aims-lead-auditor",
    eyebrow: "ISO",
    title: "ISO/IEC 42001 AIMS – Lead Auditor",
    homeTeaser: "Develop advanced auditing and leadership skills with ISO/IEC 42001 AIMS Lead Auditor training. Learn to plan, lead, conduct, and report Artificial Intelligence Management System audits, evaluate conformity with applicable requirements, coordinate audit teams, and assess AI governance and risk management practices.",
    heroHeadline: "Lead AI Management System Audits with Confidence",
    heroSubline: "As organizations adopt AI technologies, effective governance and risk oversight become increasingly important. ISO/IEC 42001 AIMS Lead Auditor training prepares professionals to lead systematic audits of Artificial Intelligence Management Systems and evaluate whether management processes conform to applicable requirements and support responsible AI practices. KOMBAN’s structured training covers audit planning, audit team coordination, evidence evaluation, nonconformity reporting, stakeholder communication, and audit follow-up. Participants develop the knowledge and leadership skills needed to assess AIMS implementation, examine AI governance practices, and communicate clear, evidence-based audit conclusions.",
    overview: ["The ISO/IEC 42001 AIMS Lead Auditor course develops the competencies required to lead audits of an Artificial Intelligence Management System. It covers audit principles, audit programme management, planning and execution, team responsibilities, evidence collection, reporting, and follow-up activities.","Participants learn to evaluate documented information and operational evidence against applicable AIMS requirements and audit criteria. The course also addresses how auditors can examine organizational approaches to AI-related risks, impacts, responsibilities, and controls without substituting personal technical opinions for objective audit evidence.","The training is intended for professionals seeking advanced AIMS auditing knowledge. Any formal Lead Auditor credential remains subject to the relevant training and certification provider’s examination, experience, and other eligibility requirements."],
    sections: [{"title":"What You Will Learn","items":["Understand ISO/IEC 42001 requirements and their application during audits.","Apply audit principles, methodologies, and professional conduct.","Establish audit objectives, scope, criteria, and programmes.","Develop audit plans and coordinate audit activities and resources.","Lead opening and closing meetings and communicate with stakeholders.","Assign responsibilities and coordinate audit team activities.","Conduct interviews, review documented information, and gather objective evidence.","Evaluate conformity and document nonconformities against defined audit criteria.","Assess relevant AI governance, risk management, and impact assessment processes.","Examine the implementation of applicable AIMS policies, procedures, and controls.","Prepare audit reports and communicate findings and conclusions.","Manage audit follow-up and evaluate corrective action responses.","Apply impartiality, confidentiality, independence, and evidence-based judgment."]},{"title":"Why Take This Certification","items":["Develop advanced knowledge of ISO/IEC 42001 auditing.","Strengthen audit leadership, planning, and team coordination skills.","Learn to evaluate AIMS conformity systematically and objectively.","Improve the ability to communicate audit results to management and stakeholders.","Support AIMS assessment, compliance, and continual improvement initiatives.","Build professional capabilities in AI governance, auditing, risk, and compliance.","Prepare for relevant Lead Auditor credentials, subject to the provider’s requirements."]},{"title":"Who Should Attend","items":["Experienced AI governance and management system professionals.","AIMS managers and coordinators.","Internal auditors seeking to develop lead auditor competencies.","AI risk, compliance, and governance professionals.","Consultants supporting ISO/IEC 42001 implementation and assessment.","IT, data governance, and responsible AI professionals.","Management system auditors expanding into AI governance.","Professionals pursuing a recognized ISO/IEC 42001 Lead Auditor credential."]},{"title":"How KOMBAN Prepares You","items":["Comprehensive coverage of applicable ISO/IEC 42001 requirements and audit methodology.","Guidance on audit programme management, planning, and team coordination.","Practical exercises involving audit scenarios, evidence evaluation, and findings.","Examples of nonconformity documentation and audit report preparation.","Guidance on evaluating AI governance and risk management processes.","Emphasis on impartiality, professional judgment, and stakeholder communication.","Preparation aligned with the selected training and certification provider’s syllabus and assessment requirements."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=ISO%2FIEC+42001+AIMS+%E2%80%93+Lead+Auditor#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/iso-iec-42001-aims-lead-auditor.jpg",
      alt: "ISO/IEC 42001 AIMS – Lead Auditor course banner",
    },
  },
  {
    slug: "iso-iec-42001-aims-lead-implementer",
    eyebrow: "ISO",
    title: "ISO/IEC 42001 AIMS – Lead Implementer",
    homeTeaser: "Learn to establish, implement, maintain, and continually improve an Artificial Intelligence Management System with ISO/IEC 42001 AIMS Lead Implementer training. Develop the skills to plan AI governance initiatives, assess AI-related risks and impacts, establish management controls, and align AI practices with organizational objectives and ISO/IEC 42001 requirements.",
    heroHeadline: "Lead ISO/IEC 42001 Implementation and Build a Responsible AI Framework",
    heroSubline: "Implementing an effective Artificial Intelligence Management System requires clear governance, leadership commitment, risk assessment, operational controls, and continuous improvement. ISO/IEC 42001 AIMS Lead Implementer training equips professionals with the knowledge and methods needed to guide organizations through the AIMS implementation lifecycle. KOMBAN’s structured training covers defining the AIMS scope, assessing organizational context, establishing AI governance policies, managing AI-related risks and impacts, assigning responsibilities, and developing supporting processes and documentation. Participants learn how to coordinate implementation activities and establish a management system that supports responsible AI development, provision, and use.",
    overview: ["The ISO/IEC 42001 AIMS Lead Implementer course focuses on the practical steps required to establish, implement, maintain, and continually improve an Artificial Intelligence Management System.","Participants learn how to interpret relevant requirements, understand organizational needs, identify AI-related risks and opportunities, and establish policies, processes, and controls to support the AIMS. The course also covers implementation planning, resource allocation, employee awareness, operational management, performance evaluation, internal audits, management reviews, corrective action, and continual improvement.","This training is suitable for professionals responsible for leading or coordinating AI management system implementation projects and consultants supporting organizations in establishing structured AI governance practices."],
    sections: [{"title":"What You Will Learn","items":["Understand the purpose, structure, and requirements of ISO/IEC 42001.","Define the AIMS scope and assess organizational context and stakeholder needs.","Establish implementation objectives, project plans, roles, and responsibilities.","Develop AI governance policies and management processes.","Identify AI-related risks, opportunities, and potential impacts.","Understand AI risk assessment and impact assessment processes.","Determine appropriate risk treatment measures and management controls.","Establish documented information, procedures, and operational processes.","Support responsible AI practices through defined accountability and oversight.","Integrate applicable AI governance requirements into organizational workflows.","Establish performance monitoring, evaluation, and reporting processes.","Plan internal audits and management reviews.","Manage nonconformities, corrective actions, and continual improvement.","Prepare the organization for an external certification audit, where applicable."]},{"title":"Why Take This Certification","items":["Develop the skills to lead or coordinate an AIMS implementation project.","Learn to translate ISO/IEC 42001 requirements into practical organizational processes.","Strengthen AI governance and risk management capabilities.","Support responsible, accountable, and systematic AI management.","Improve readiness for internal assessments and external certification audits.","Build expertise in AI management systems, governance, risk, and compliance.","Enhance professional opportunities in AI governance, implementation consulting, and technology management.","Prepare for relevant Lead Implementer credentials, subject to provider-specific requirements."]},{"title":"Who Should Attend","items":["AI governance managers and professionals.","AI, machine learning, and data science team leaders.","IT managers and technology project managers.","Risk management, governance, and compliance professionals.","AIMS coordinators and implementation project managers.","Consultants supporting AI governance and ISO/IEC 42001 implementation.","Data governance and responsible AI practitioners.","Internal auditors and management system professionals seeking implementation knowledge.","Individuals planning to pursue a relevant ISO/IEC 42001 Lead Implementer credential."]},{"title":"How KOMBAN Prepares You","items":["Structured training covering the ISO/IEC 42001 implementation lifecycle.","Guidance on scope definition, organizational context, and governance planning.","Practical examples of AI policies, procedures, and implementation documentation.","Training on AI-related risk assessment, impact assessment, and risk treatment.","Guidance on roles, responsibilities, awareness, and operational controls.","Examples of performance evaluation, internal audits, and management reviews.","Guidance on corrective action and continual improvement.","Preparation aligned with the selected course syllabus and certification provider’s assessment requirements."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=ISO%2FIEC+42001+AIMS+%E2%80%93+Lead+Implementer#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/iso-iec-42001-aims-lead-implementer.jpg",
      alt: "ISO/IEC 42001 AIMS – Lead Implementer course banner",
    },
  },
  {
    slug: "certified-business-information-security-officer-cbiso",
    eyebrow: "Governance, Risk and Compliance",
    title: "Certified Business Information Security Officer (CBISO)",
    homeTeaser: "The Certified Business Information Security Officer (CBISO) certification helps professionals develop the knowledge and skills required to align information security with business objectives. Learn how to identify security risks, support governance and compliance, strengthen security controls, and coordinate information security initiatives across business functions. Build a practical understanding of how effective security management can protect business information, support informed decision-making, and improve organizational resilience.",
    heroHeadline: "Align Business Goals with Effective Information Security Management",
    heroSubline: "Develop the skills to connect business priorities with information security requirements, manage security risks, support regulatory compliance, and strengthen organizational security practices. The Certified Business Information Security Officer (CBISO) certification helps professionals understand how information security supports business continuity, protects critical information assets, and contributes to effective risk-based decision-making. (Enquire Now)",
    overview: ["The Certified Business Information Security Officer (CBISO) certification focuses on the relationship between business objectives, information security governance, risk management, compliance, and operational security.","The course helps learners understand how to identify and assess information security risks, communicate security requirements to business stakeholders, support the implementation of security policies and controls, and coordinate security initiatives across departments. It also explores the importance of regulatory requirements, risk awareness, incident preparedness, and business continuity in maintaining a secure business environment.","Through this learning, professionals can develop a structured approach to business-aligned information security, improve collaboration between business and technical teams, and contribute to the protection of organizational information assets."],
    sections: [{"title":"What You Will Learn","items":["Information Security Governance: Understand how security policies, standards, procedures, and governance structures support organizational objectives and accountability.","Business Risk Management: Learn how to identify, assess, prioritize, and communicate information security risks based on their potential business impact.","Regulatory Compliance and Security Standards: Develop an understanding of compliance obligations, security frameworks, and organizational requirements that influence information security practices.","Security Controls and Risk Mitigation: Explore how administrative, technical, and operational controls help protect business information and reduce exposure to security threats.","Business and IT Alignment: Understand how to align information security initiatives with business priorities, operational requirements, and organizational risk tolerance.","Security Awareness and Stakeholder Communication: Learn how to communicate security responsibilities, promote awareness, and encourage collaboration between business units and IT teams.","Incident Management and Business Continuity: Understand the importance of incident response, recovery planning, and continuity measures in reducing business disruption.","Security Performance and Reporting: Explore how risk indicators, security metrics, compliance reports, and management updates support informed decision-making.","Third-Party and Information Asset Risk: Understand the importance of assessing supplier risks, protecting business information, and maintaining appropriate security expectations across business relationships.","Continual Improvement: Learn how to review security practices, identify gaps, and support improvements in the organization's information security posture."]},{"title":"Why Take This Certification","items":["Align Security with Business Objectives: Develop an understanding of how information security can support business priorities and organizational goals.","Strengthen Risk-Based Decision-Making: Learn to evaluate security risks in terms of their potential impact on business operations, information assets, and service delivery.","Support Governance and Compliance: Build knowledge of security policies, control requirements, and compliance practices that contribute to responsible information management.","Improve Business and IT Collaboration: Strengthen communication between business stakeholders, security teams, IT departments, and management.","Promote Security Awareness: Understand how employee awareness and clearly defined responsibilities contribute to a stronger security culture.","Support Business Resilience: Learn how incident preparedness, recovery planning, and continuity measures help organizations manage disruptions.","Build Professional Credibility: Demonstrate knowledge of business-oriented information security management and risk coordination.","Support Career Development: Strengthen skills relevant to information security coordination, business risk management, governance, compliance, and security management roles."]},{"title":"Who Should Attend","items":["Business professionals responsible for information security coordination and risk awareness.","Information security analysts and security management professionals.","IT managers and professionals working with business and security teams.","Governance, Risk, and Compliance (GRC) professionals.","Risk management and compliance officers.","Business continuity and operational risk professionals.","Internal auditors and professionals involved in security control assessments.","Project managers responsible for incorporating security into business initiatives.","Professionals involved in third-party risk management and information asset protection.","Individuals seeking to strengthen their understanding of business-aligned information security."]},{"title":"How KOMBAN Prepares You","items":["Structured Learning: Learn concepts step by step, from fundamentals to practical application.","Exam Preparation: Prepare for the relevant certification exam with focused learning and practice.","Real-World Examples: Understand concepts through practical project examples and real-life scenarios.","Technology & Tools Coverage: Get familiar with relevant technologies, tools, and their applications.","Practical Application: Connect what you learn to real workplace tasks and challenges.","Career-Relevant Skills: Build knowledge you can apply in your role and future career."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=Certified+Business+Information+Security+Officer+%28CBISO%29#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/certified-business-information-security-officer-cbiso.jpg",
      alt: "Certified Business Information Security Officer (CBISO) course banner",
    },
  },
  {
    slug: "certified-information-security-officer-ciso",
    eyebrow: "Governance, Risk and Compliance",
    title: "Certified Information Security Officer (CISO)",
    homeTeaser: "The Certified Information Security Officer (CISO) certification helps professionals develop the knowledge and leadership skills needed to manage and strengthen an organization's information security program. Learn how to establish security governance, manage cybersecurity risks, implement security controls, support regulatory compliance, and oversee security operations. Build an understanding of how to align information security strategies with business objectives, protect critical information assets, and support organizational resilience.",
    heroHeadline: "Lead Information Security with Strategic Cybersecurity Management",
    heroSubline: "Develop the skills to establish security strategies, manage organizational risks, oversee security operations, and align information protection initiatives with business goals. The Certified Information Security Officer (CISO) certification helps professionals understand the strategic, managerial, and technical responsibilities involved in protecting organizational information assets, strengthening security governance, and building a resilient cybersecurity environment. (Enquire Now)",
    overview: ["The Certified Information Security Officer (CISO) certification focuses on the principles and practices required to manage an organization's information security program. It covers key areas such as information security governance, risk management, security controls, regulatory compliance, security operations, incident response, and strategic planning.","The course helps learners understand how to develop security policies, assess organizational risks, oversee the implementation of security controls, coordinate security initiatives, and monitor the effectiveness of information security measures. It also explores leadership responsibilities, security budgeting, business continuity, stakeholder communication, and the alignment of security programs with organizational objectives.","Through this learning, professionals can develop a structured approach to information security management, strengthen collaboration between technical and business teams, and contribute to the effective protection of information assets against evolving cybersecurity threats."],
    sections: [{"title":"What You Will Learn","items":["Information Security Governance and Strategy: Understand how to establish security governance structures, develop information security policies, define responsibilities, and align security programs with organizational objectives.","Cybersecurity Risk Management: Learn how to identify threats and vulnerabilities, assess business risks, evaluate potential impacts, and implement appropriate risk treatment strategies.","Security Controls and Compliance: Explore the selection, implementation, monitoring, and assessment of security controls to support organizational security requirements and compliance obligations.","Security Program Management: Understand how to plan, coordinate, implement, and monitor information security initiatives, including the management of security projects and operational priorities.","Security Operations Management: Develop an understanding of security monitoring, vulnerability management, access controls, threat detection, and operational processes that help protect information systems.","Incident Response and Business Continuity: Learn the importance of incident response planning, escalation procedures, disaster recovery, and business continuity in reducing the impact of security incidents.","Information Security Architecture: Understand the role of secure system design, network security, application security, encryption, and access management in protecting organizational information assets.","Regulatory Compliance and Audit Management: Explore how security assessments, audits, documentation, and compliance monitoring help evaluate the effectiveness of information security practices.","Security Leadership and Stakeholder Management: Understand how security leaders communicate risks, coordinate teams, engage senior management, and promote a security-conscious organizational culture.","Security Budgeting and Resource Management: Learn the importance of security investment planning, resource allocation, cost-benefit analysis, and performance measurement when managing security programs.","Third-Party and Supplier Risk Management: Understand how to assess supplier security risks, evaluate security requirements in business relationships, and support appropriate oversight of external service providers.","Security Metrics and Continual Improvement: Explore how key performance indicators, risk indicators, audit findings, and management reports support security program evaluation and ongoing improvement."]},{"title":"Why Take This Certification","items":["Strengthen Security Leadership: Develop the knowledge needed to understand and oversee information security programs, policies, and organizational responsibilities.","Improve Cybersecurity Risk Management: Learn how to evaluate security risks, prioritize mitigation activities, and support informed risk-based decisions.","Align Security with Business Strategy: Understand how information security investments and initiatives can support business objectives and operational priorities.","Enhance Governance and Compliance: Build knowledge of security governance, control management, audit practices, and regulatory requirements.","Improve Security Operations: Understand the processes and controls involved in monitoring threats, managing vulnerabilities, and responding to security incidents.","Support Organizational Resilience: Learn how incident response, disaster recovery, and business continuity planning contribute to operational stability.","Strengthen Executive Communication: Develop an understanding of how to communicate security risks, performance, and resource requirements to management and other stakeholders.","Build Professional Credibility: Demonstrate knowledge of information security management, cybersecurity governance, and security program oversight.","Support Career Development: Strengthen skills relevant to information security management, cybersecurity leadership, risk management, security governance, and CISO-track responsibilities."]},{"title":"Who Should Attend","items":["Chief Information Security Officers and aspiring CISO professionals.","Information security managers and cybersecurity team leaders.","IT managers responsible for information security and risk oversight.","Information security analysts seeking to develop management capabilities.","Cybersecurity architects and security operations professionals.","Governance, Risk, and Compliance (GRC) managers and specialists.","Risk management, compliance, and internal audit professionals.","Security consultants and information security program managers.","IT directors and technology leaders responsible for security strategy.","Professionals involved in security policy development, incident management, and business continuity.","Experienced IT professionals seeking to progress into information security leadership roles."]},{"title":"How KOMBAN Prepares You","items":["Structured Learning: Learn concepts step by step, from fundamentals to practical application.","Exam Preparation: Prepare for the relevant certification exam with focused learning and practice.","Real-World Examples: Understand concepts through practical project examples and real-life scenarios.","Technology & Tools Coverage: Get familiar with relevant technologies, tools, and their applications.","Practical Application: Connect what you learn to real workplace tasks and challenges.","Career-Relevant Skills: Build knowledge you can apply in your role and future career.."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=Certified+Information+Security+Officer+%28CISO%29#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/certified-information-security-officer-ciso.jpg",
      alt: "Certified Information Security Officer (CISO) course banner",
    },
  },
  {
    slug: "certified-chief-artificial-intelligence-officer-ccaio",
    eyebrow: "Governance, Risk and Compliance",
    title: "Certified Chief Artificial Intelligence Officer (CCAIO)",
    homeTeaser: "The Certified Chief Artificial Intelligence Officer (CCAIO) certification helps professionals develop the strategic knowledge and leadership skills required to drive AI adoption across organizations. Learn how to develop AI strategies, establish governance frameworks, manage AI risks, promote responsible AI practices, and align artificial intelligence initiatives with business objectives. Build an understanding of how to lead AI transformation, oversee AI projects, and support innovation through effective AI management.",
    heroHeadline: "Lead AI Transformation with Strategic Artificial Intelligence Management",
    heroSubline: "Develop the skills to define AI strategies, oversee AI initiatives, establish governance practices, and align artificial intelligence investments with business goals. The Certified Chief Artificial Intelligence Officer (CCAIO) certification helps professionals understand the strategic, managerial, ethical, and operational responsibilities involved in implementing AI solutions, managing AI-related risks, and driving responsible AI adoption across the enterprise. (Enquire Now)",
    overview: ["The Certified Chief Artificial Intelligence Officer (CCAIO) certification focuses on the strategic leadership and management capabilities required to guide artificial intelligence initiatives within an organization. It covers key areas such as AI strategy, governance, responsible AI, risk management, AI technologies, project management, and organizational transformation.","The course helps learners understand how to identify AI opportunities, evaluate business use cases, establish AI policies, oversee implementation initiatives, and assess the business value of AI solutions. It also explores the importance of data management, ethical considerations, regulatory awareness, stakeholder collaboration, and performance measurement in achieving sustainable AI adoption.","Through this learning, professionals can develop a structured approach to AI leadership, strengthen collaboration between business and technical teams, and contribute to innovation, operational efficiency, and responsible AI-driven transformation."],
    sections: [{"title":"What You Will Learn","items":["AI Strategy and Business Alignment: Understand how to identify AI opportunities, define strategic priorities, and align AI initiatives with organizational goals and business outcomes.","AI Governance and Policy Development: Learn how governance structures, policies, standards, and accountability mechanisms support the responsible development and use of AI systems.","AI Technologies and Applications: Develop an executive-level understanding of artificial intelligence, machine learning, generative AI, and their applications across business functions.","Responsible AI and Ethics: Explore fairness, transparency, accountability, explainability, and other principles that contribute to responsible AI development and deployment.","AI Risk Management: Understand how to identify and assess AI-related risks, establish mitigation measures, and support appropriate oversight throughout the AI lifecycle.","AI Project and Program Management: Learn how to plan, coordinate, implement, and monitor AI projects while managing resources, timelines, stakeholders, and expected business outcomes.","Data Management and AI Readiness: Understand the importance of data quality, data governance, privacy, accessibility, and infrastructure in supporting effective AI implementation.","AI Implementation and Organizational Transformation: Explore how to integrate AI solutions into business processes, manage organizational change, and support adoption across teams.","AI Performance and Value Measurement: Learn how to evaluate AI initiatives using suitable performance indicators, business value measures, operational outcomes, and continual improvement practices.","Leadership and Stakeholder Management: Understand how to communicate AI opportunities and risks, guide cross-functional teams, and support informed decision-making at the executive level.","AI Security and Compliance Awareness: Develop an understanding of security, privacy, legal, and regulatory considerations relevant to organizational AI initiatives.","Emerging AI Trends and Innovation: Explore evolving AI capabilities and their potential implications for business strategy, competitiveness, and long-term organizational growth."]},{"title":"Why Take This Certification","items":["Develop AI Leadership Capabilities: Build knowledge relevant to leading AI initiatives and coordinating AI adoption across organizational functions.","Align AI with Business Goals: Understand how to connect AI investments with business priorities, operational requirements, and measurable outcomes.","Strengthen AI Governance: Learn how governance policies, accountability structures, and oversight mechanisms support responsible AI use.","Manage AI-Related Risks: Develop an understanding of AI risks, ethical concerns, privacy requirements, and appropriate mitigation strategies.","Drive Digital Transformation: Explore how AI technologies can support innovation, process improvement, and new business opportunities.","Improve Strategic Decision-Making: Understand how to evaluate AI use cases, assess feasibility, prioritize investments, and measure business value.","Promote Responsible AI Adoption: Build awareness of transparency, fairness, accountability, and human oversight in AI-enabled processes.","Build Professional Credibility: Demonstrate knowledge of AI strategy, governance, management, and organizational implementation.","Support Career Development: Strengthen skills relevant to AI leadership, AI program management, digital transformation, technology strategy, and executive AI responsibilities."]},{"title":"Who Should Attend","items":["Chief Artificial Intelligence Officers and aspiring AI executives.","Chief Information Officers, Chief Technology Officers, and digital transformation leaders.","AI directors, AI managers, and AI program or project managers.","Business leaders responsible for AI adoption and innovation initiatives.","Data science and machine learning leaders.","IT and technology professionals involved in enterprise AI implementation.","AI consultants and digital transformation consultants.","Governance, Risk, and Compliance (GRC) professionals working with AI initiatives.","Product managers responsible for AI-enabled products and services.","Senior managers responsible for technology strategy, operational transformation, and innovation.","Professionals seeking to develop executive-level AI management and leadership capabilities."]},{"title":"How KOMBAN Prepares You","items":["Structured Learning: Learn concepts step by step, from fundamentals to practical application.","Exam Preparation: Prepare for the relevant certification exam with focused learning and practice.","Real-World Examples: Understand concepts through practical project examples and real-life scenarios.","Technology & Tools Coverage: Get familiar with relevant technologies, tools, and their applications.","Practical Application: Connect what you learn to real workplace tasks and challenges.","Career-Relevant Skills: Build knowledge you can apply in your role and future career."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=Certified+Chief+Artificial+Intelligence+Officer+%28CCAIO%29#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/certified-chief-artificial-intelligence-officer-ccaio.jpg",
      alt: "Certified Chief Artificial Intelligence Officer (CCAIO) course banner",
    },
  },
  {
    slug: "certified-chief-artificial-intelligence-officer-ccaio-chennai",
    eyebrow: "Governance, Risk and Compliance · Chennai",
    title: "Certified Chief Artificial Intelligence Officer (CCAIO) Training in Chennai",
    homeTeaser:
      "Certified Chief Artificial Intelligence Officer (CCAIO) training in Chennai with live instructor-led sessions, exam support included, and classroom, online or hybrid delivery. Build and certify with KOMBAN.",
    heroHeadline: "Lead AI Transformation with Strategic Artificial Intelligence Management",
    heroSubline:
      "Exam-ready Certified Chief Artificial Intelligence Officer (CCAIO) training in Chennai with live instructor-led sessions and exam preparation support.",
    overview: [
      "Looking for Certified Chief Artificial Intelligence Officer (CCAIO) training in Chennai? KOMBAN offers structured learning for professionals preparing for certification with practical, exam-focused sessions.",
      "At KOMBAN Consulting, we run online and offline batches in Chennai as per client and candidate convenience.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "Core concepts, principles, and practices covered in the Certified Chief Artificial Intelligence Officer (CCAIO) syllabus",
          "How to apply the learning in real workplace scenarios",
          "Focused preparation for the certification examination",
        ],
      },
    ],
    primaryCta: {"label":"Enquire Now","href":"/?program=Certified+Chief+Artificial+Intelligence+Officer+%28CCAIO%29#contact"},
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/certified-chief-artificial-intelligence-officer-ccaio.jpg",
      alt: "Certified Chief Artificial Intelligence Officer (CCAIO) training in Chennai",
    },
  },
  {
    slug: "certified-ai-security-officer-caiso",
    eyebrow: "Governance, Risk and Compliance",
    title: "Certified AI Security Officer (CAISO)",
    homeTeaser: "The Certified AI Security Officer (CAISO) certification helps professionals develop the knowledge and skills required to protect AI systems, manage AI-specific cybersecurity threats, and strengthen security throughout the AI lifecycle. Learn how to identify vulnerabilities in AI models, secure data and AI infrastructure, assess emerging threats, support AI governance, and implement appropriate security controls. Build an understanding of how to improve the confidentiality, integrity, availability, and resilience of AI-enabled systems.",
    heroHeadline: "Secure AI Systems with Effective Artificial Intelligence Security Management",
    heroSubline: "Develop the skills to identify AI-specific security threats, assess vulnerabilities, protect sensitive data, and strengthen security controls across AI development and deployment. The Certified AI Security Officer (CAISO) certification helps professionals understand how to integrate cybersecurity principles with AI governance, manage threats targeting AI models and applications, and support the secure and responsible use of artificial intelligence across the organization. (Enquire Now)",
    overview: ["The Certified AI Security Officer (CAISO) certification focuses on the security challenges associated with developing, deploying, and managing artificial intelligence systems. It covers key areas such as AI security governance, threat identification, model protection, data security, access management, vulnerability assessment, incident response, and secure AI lifecycle management.","The course helps learners understand how AI systems can be exposed to threats such as data poisoning, adversarial attacks, prompt injection, model manipulation, sensitive information disclosure, and unauthorized access. It also explores security controls, secure AI architecture, third-party AI risks, monitoring, and incident response practices that help protect AI-enabled applications and infrastructure.","Through this learning, professionals can develop a structured approach to AI security, strengthen collaboration between cybersecurity, data science, engineering, and governance teams, and contribute to the secure implementation and operation of AI technologies."],
    sections: [{"title":"What You Will Learn","items":["AI Security Fundamentals: Understand the security principles and concepts required to protect artificial intelligence systems, machine learning models, AI applications, and supporting infrastructure.","AI Threats and Vulnerabilities: Learn to recognize AI-specific threats, including adversarial manipulation, data poisoning, model extraction, prompt injection, and attacks against AI-enabled applications.","AI Security Governance: Understand how security policies, organizational responsibilities, risk controls, and governance frameworks support the secure development and use of AI.","Secure AI Lifecycle Management: Explore how security requirements can be incorporated into AI design, development, testing, deployment, monitoring, maintenance, and retirement.","Data Protection and Privacy: Learn how to protect training data, inference data, sensitive information, and personal data through appropriate security and privacy controls.","AI Model and Application Security: Understand the importance of model integrity, secure deployment, access restrictions, output validation, and protection against unauthorized manipulation.","Cloud and AI Infrastructure Security: Explore security considerations for AI platforms, cloud environments, APIs, computing infrastructure, and AI development pipelines.","Identity and Access Management: Understand how authentication, authorization, least-privilege access, and identity controls help protect AI systems and their supporting resources.","AI Security Risk Assessment: Learn how to identify security weaknesses, assess threats, evaluate potential business impacts, and prioritize appropriate mitigation measures.","AI Security Monitoring and Incident Response: Understand how logging, monitoring, threat detection, incident investigation, and recovery planning contribute to AI system security.","Third-Party and Supply Chain Security: Explore risks associated with external AI models, datasets, APIs, vendors, open-source components, and AI service providers.","AI Security Compliance and Assurance: Develop an understanding of security assessments, documentation, testing, audits, and relevant standards and regulatory considerations.","Security Metrics and Continual Improvement: Learn how security indicators, vulnerability findings, incident trends, and periodic assessments can support improvements in AI security posture."]},{"title":"Why Take This Certification","items":["Strengthen AI Security Expertise: Develop knowledge of the unique cybersecurity challenges associated with AI models, applications, and infrastructure.","Identify Emerging AI Threats: Understand how attackers may exploit AI systems and how suitable controls can reduce exposure.","Improve Secure AI Deployment: Learn how security requirements can be integrated throughout the AI development and deployment lifecycle.","Protect Sensitive Data and Models: Build awareness of data protection, model integrity, access control, and information disclosure risks.","Support AI Governance and Compliance: Understand how security requirements and governance practices contribute to responsible AI implementation.","Enhance Incident Preparedness: Develop an understanding of AI security monitoring, incident response, investigation, and recovery planning.","Strengthen Cross-Functional Collaboration: Learn how cybersecurity, AI engineering, data science, and risk management teams can work together to protect AI systems.","Build Professional Credibility: Demonstrate knowledge of AI security principles, threat management, and security governance.","Support Career Development: Strengthen skills relevant to AI security management, cybersecurity, security architecture, AI risk assessment, and secure AI implementation."]},{"title":"Who Should Attend","items":["AI security professionals and aspiring AI Security Officers.","Chief Information Security Officers (CISOs) and cybersecurity managers.","Information security analysts and security architects.","AI and machine learning engineers responsible for system security.","Data scientists and AI developers involved in secure model development.","Security operations and threat detection professionals.","Cloud security and application security professionals.","AI governance, risk, and compliance specialists.","IT risk managers and technology assurance professionals.","Professionals responsible for securing generative AI applications and enterprise AI platforms.","Consultants supporting AI security assessments and cybersecurity programs.","Individuals seeking to develop specialized knowledge of AI security and cybersecurity risk management."]},{"title":"How KOMBAN Prepares You","items":["Structured Learning: Learn concepts step by step, from fundamentals to practical application.","Exam Preparation: Prepare for the relevant certification exam with focused learning and practice.","Real-World Examples: Understand concepts through practical project examples and real-life scenarios.","Technology & Tools Coverage: Get familiar with relevant technologies, tools, and their applications.","Practical Application: Connect what you learn to real workplace tasks and challenges.","Career-Relevant Skills: Build knowledge you can apply in your role and future career."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=Certified+AI+Security+Officer+%28CAISO%29#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/certified-ai-security-officer-caiso.jpg",
      alt: "Certified AI Security Officer (CAISO) course banner",
    },
  },
  {
    slug: "certified-ai-security-officer-caiso-chennai",
    eyebrow: "Governance, Risk and Compliance · Chennai",
    title: "Certified AI Security Officer (CAISO) Training in Chennai",
    homeTeaser:
      "Certified AI Security Officer (CAISO) training in Chennai with live instructor-led sessions, exam support included, and classroom, online or hybrid delivery. Build and certify with KOMBAN.",
    heroHeadline: "Secure AI Systems with Effective Artificial Intelligence Security Management",
    heroSubline:
      "Exam-ready Certified AI Security Officer (CAISO) training in Chennai with live instructor-led sessions and exam preparation support.",
    overview: [
      "Looking for Certified AI Security Officer (CAISO) training in Chennai? KOMBAN offers structured learning for professionals preparing for certification with practical, exam-focused sessions.",
      "At KOMBAN Consulting, we run online and offline batches in Chennai as per client and candidate convenience.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "Core concepts, principles, and practices covered in the Certified AI Security Officer (CAISO) syllabus",
          "How to apply the learning in real workplace scenarios",
          "Focused preparation for the certification examination",
        ],
      },
    ],
    primaryCta: {"label":"Enquire Now","href":"/?program=Certified+AI+Security+Officer+%28CAISO%29#contact"},
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/certified-ai-security-officer-caiso.jpg",
      alt: "Certified AI Security Officer (CAISO) training in Chennai",
    },
  },
  {
    slug: "certified-ai-risk-officer-cairo",
    eyebrow: "Governance, Risk and Compliance",
    title: "Certified AI Risk Officer (CAIRO)",
    homeTeaser: "The Certified AI Risk Officer (CAIRO) certification helps professionals develop the knowledge and skills required to identify, assess, manage, and monitor risks associated with artificial intelligence systems. Learn how to evaluate AI-related business, operational, ethical, security, privacy, and compliance risks while supporting responsible AI adoption. Build an understanding of AI risk governance, assessment methodologies, mitigation strategies, and continual monitoring to help organizations make informed decisions and strengthen trust in AI technologies.",
    heroHeadline: "Manage AI Risks with Effective Governance and Responsible AI Practices",
    heroSubline: "Develop the skills to identify AI-related risks, evaluate their potential impact, establish risk mitigation strategies, and support responsible AI governance across the AI lifecycle. The Certified AI Risk Officer (CAIRO) certification helps professionals understand how to assess uncertainty, address ethical and regulatory challenges, monitor AI system performance, and align AI risk management with organizational objectives. (Enquire Now)",
    overview: ["The Certified AI Risk Officer (CAIRO) certification focuses on the principles and practices required to identify, assess, manage, and monitor risks associated with artificial intelligence systems. It covers key areas such as AI risk governance, risk assessment methodologies, responsible AI, regulatory compliance, data privacy, model reliability, and risk mitigation.","The course helps learners understand how AI risks can emerge during data collection, model development, testing, deployment, and ongoing operation. It also explores the importance of transparency, fairness, accountability, explainability, human oversight, and continuous monitoring in reducing potential harm and supporting responsible AI use.","Through this learning, professionals can develop a structured approach to AI risk management, improve collaboration between technical teams and business stakeholders, and contribute to effective governance, regulatory readiness, and informed AI-related decision-making."],
    sections: [{"title":"What You Will Learn","items":["AI Risk Management Fundamentals: Understand the concepts, principles, and methodologies used to identify, assess, prioritize, and manage risks associated with artificial intelligence systems.","AI Risk Governance and Accountability: Learn how governance structures, risk ownership, organizational policies, and oversight mechanisms support effective AI risk management.","AI Risk Identification and Assessment: Explore how to identify potential risks throughout the AI lifecycle and evaluate their likelihood, severity, business impact, and potential consequences.","Responsible AI and Ethical Risk: Understand risks associated with bias, discrimination, fairness, transparency, accountability, explainability, and the responsible use of AI technologies.","Regulatory Compliance and Standards: Develop an understanding of applicable AI regulations, risk management frameworks, privacy requirements, and organizational compliance obligations.","Data Quality, Privacy, and Security Risks: Learn how inaccurate data, poor data quality, privacy violations, unauthorized access, and data misuse can affect AI system reliability and organizational trust.","Model Reliability and Performance Risks: Understand how inaccurate predictions, model drift, hallucinations, unreliable outputs, and limitations in model performance can create operational and business risks.","AI Risk Mitigation Strategies: Explore how technical controls, governance measures, human oversight, testing, validation, and documented procedures can help reduce AI-related risks.","AI Lifecycle Risk Management: Learn how to incorporate risk assessment and mitigation into AI planning, development, testing, deployment, monitoring, and retirement.","Third-Party and AI Supply Chain Risk: Understand how external AI providers, foundation models, datasets, APIs, and technology partners can introduce additional risks.","AI Incident Management and Escalation: Develop an understanding of how to identify AI-related incidents, evaluate their impact, coordinate responses, and support corrective actions.","Risk Monitoring and Reporting: Learn how risk indicators, performance measures, audit findings, and management reports support ongoing oversight and informed decision-making.","Human Oversight and Stakeholder Engagement: Understand the importance of human review, clearly defined responsibilities, stakeholder communication, and escalation mechanisms in AI risk management.","Continual Risk Assessment and Improvement: Explore how periodic assessments, monitoring results, incident analysis, and governance reviews can improve AI risk management practices over time."]},{"title":"Why Take This Certification","items":["Strengthen AI Risk Management Capabilities: Develop knowledge of methods used to identify, evaluate, prioritize, and mitigate AI-related risks.","Support Responsible AI Adoption: Understand how ethical principles, accountability, transparency, and human oversight contribute to responsible AI implementation.","Improve Risk-Based Decision-Making: Learn how to evaluate potential AI risks in relation to business objectives, operational requirements, and organizational risk tolerance.","Enhance Governance and Compliance: Build awareness of AI governance practices, relevant regulations, standards, and documentation requirements.","Reduce Operational and Business Risks: Understand how risk assessment, testing, validation, and ongoing monitoring can help identify issues before they cause significant disruption.","Address Ethical and Reputational Concerns: Develop an understanding of how bias, unfair outcomes, privacy violations, and unreliable AI outputs can affect stakeholders and organizational trust.","Strengthen AI Accountability: Learn how risk ownership, oversight mechanisms, and reporting practices support responsible AI decision-making.","Improve Cross-Functional Collaboration: Understand how risk management, legal, compliance, cybersecurity, data science, and business teams can work together to address AI-related challenges.","Build Professional Credibility: Demonstrate knowledge of AI risk governance, assessment, mitigation, and responsible AI management.","Support Career Development: Strengthen skills relevant to AI risk management, AI governance, compliance, technology risk, and responsible AI oversight."]},{"title":"Who Should Attend","items":["AI Risk Officers and professionals aspiring to specialize in AI risk management.","Enterprise risk managers and technology risk professionals.","Governance, Risk, and Compliance (GRC) specialists.","AI governance and responsible AI professionals.","Information security and cybersecurity risk managers.","Data scientists and machine learning professionals involved in model risk assessment.","AI project managers and technology program managers.","Legal, regulatory, compliance, and internal audit professionals working with AI initiatives.","Data protection and privacy professionals.","Business leaders responsible for AI adoption, risk oversight, and organizational governance.","Consultants supporting AI risk assessments, compliance, and governance initiatives.","Professionals seeking to develop expertise in AI risk management and responsible AI implementation."]},{"title":"How KOMBAN Prepares You","items":["Structured Learning: Learn concepts step by step, from fundamentals to practical application.","Exam Preparation: Prepare for the relevant certification exam with focused learning and practice.","Real-World Examples: Understand concepts through practical project examples and real-life scenarios.","Technology & Tools Coverage: Get familiar with relevant technologies, tools, and their applications.","Practical Application: Connect what you learn to real workplace tasks and challenges.","Career-Relevant Skills: Build knowledge you can apply in your role and future career."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=Certified+AI+Risk+Officer+%28CAIRO%29#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/certified-ai-risk-officer-cairo.jpg",
      alt: "Certified AI Risk Officer (CAIRO) course banner",
    },
  },
  {
    slug: "certified-ai-risk-officer-cairo-chennai",
    eyebrow: "Governance, Risk and Compliance · Chennai",
    title: "Certified AI Risk Officer (CAIRO) Training in Chennai",
    homeTeaser:
      "Certified AI Risk Officer (CAIRO) training in Chennai with live instructor-led sessions, exam support included, and classroom, online or hybrid delivery. Build and certify with KOMBAN.",
    heroHeadline: "Manage AI Risks with Effective Governance and Responsible AI Practices",
    heroSubline:
      "Exam-ready Certified AI Risk Officer (CAIRO) training in Chennai with live instructor-led sessions and exam preparation support.",
    overview: [
      "Looking for Certified AI Risk Officer (CAIRO) training in Chennai? KOMBAN offers structured learning for professionals preparing for certification with practical, exam-focused sessions.",
      "At KOMBAN Consulting, we run online and offline batches in Chennai as per client and candidate convenience.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "Core concepts, principles, and practices covered in the Certified AI Risk Officer (CAIRO) syllabus",
          "How to apply the learning in real workplace scenarios",
          "Focused preparation for the certification examination",
        ],
      },
    ],
    primaryCta: {"label":"Enquire Now","href":"/?program=Certified+AI+Risk+Officer+%28CAIRO%29#contact"},
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/certified-ai-risk-officer-cairo.jpg",
      alt: "Certified AI Risk Officer (CAIRO) training in Chennai",
    },
  },
  {
    slug: "certified-blockchain-security-professional",
    eyebrow: "Governance, Risk and Compliance",
    title: "Certified Blockchain Security Professional",
    homeTeaser: "The Certified Blockchain Security Professional certification helps professionals develop the knowledge and skills required to identify security risks, protect blockchain infrastructure, and strengthen the security of decentralized applications. Learn how to assess smart contract vulnerabilities, understand blockchain attack vectors, secure digital assets, and implement effective security controls. Build an understanding of blockchain architecture, cryptographic principles, consensus mechanisms, and security assessment practices to support reliable and resilient blockchain solutions.",
    heroHeadline: "Strengthen Blockchain Security with Effective Risk Assessment and Protection",
    heroSubline: "Develop the skills to identify blockchain vulnerabilities, assess smart contract risks, secure decentralized applications, and protect blockchain-based systems against emerging threats. The Certified Blockchain Security Professional certification helps professionals understand blockchain security principles, common attack techniques, risk mitigation strategies, and security assessment practices to support the development and operation of trustworthy blockchain solutions. (Enquire Now)",
    overview: ["The Certified Blockchain Security Professional certification focuses on the security principles and practices required to protect blockchain networks, smart contracts, decentralized applications, and digital assets. It covers key areas such as blockchain architecture, cryptography, consensus mechanisms, smart contract security, vulnerability assessment, access control, and incident response.","The course helps learners understand how security weaknesses can emerge in blockchain protocols, application code, wallet implementations, transaction processes, and decentralized systems. It also explores the importance of secure development, code review, threat modeling, key management, and ongoing security monitoring in reducing vulnerabilities and protecting blockchain environments.","Through this learning, professionals can develop a structured approach to blockchain security, strengthen their ability to identify and assess vulnerabilities, and contribute to the secure design, implementation, and maintenance of blockchain-based solutions."],
    sections: [{"title":"What You Will Learn","items":["Blockchain Architecture and Security Fundamentals: Understand blockchain components, distributed ledgers, network structures, and the security principles underlying decentralized systems.","Cryptography and Digital Signatures: Learn the role of cryptographic hashing, public-key cryptography, digital signatures, and key management in protecting blockchain transactions and information integrity.","Consensus Mechanisms and Network Security: Explore how consensus protocols operate and understand potential security risks involving network participants, validation processes, and consensus manipulation.","Smart Contract Security: Develop an understanding of common smart contract vulnerabilities, secure coding principles, code review, and methods for identifying weaknesses before deployment.","Blockchain Threats and Attack Vectors: Learn about common blockchain security threats, including 51% attacks, Sybil attacks, phishing, transaction manipulation, and vulnerabilities affecting decentralized applications.","Decentralized Application Security: Understand how to identify risks in decentralized applications, blockchain integrations, APIs, and application-level business logic.","Digital Asset and Wallet Security: Explore key storage, wallet protection, transaction authorization, access management, and safeguards against unauthorized transfers or asset loss.","Vulnerability Assessment and Security Testing: Learn how security reviews, vulnerability scanning, penetration testing, and code analysis can help identify blockchain-related weaknesses.","Blockchain Risk Management: Understand how to assess security risks, evaluate potential business impacts, prioritize vulnerabilities, and recommend suitable mitigation measures.","Secure Blockchain Development and Deployment: Explore security considerations throughout the design, development, testing, deployment, and maintenance of blockchain solutions.","Incident Response and Security Monitoring: Develop an understanding of blockchain incident investigation, suspicious transaction monitoring, incident documentation, and recovery planning.","Third-Party and Ecosystem Security: Understand the risks associated with external smart contracts, bridges, decentralized finance protocols, libraries, and blockchain service providers.","Security Governance and Compliance: Learn how security policies, audit practices, documentation, and applicable regulatory requirements support responsible blockchain implementation.","Continual Security Improvement: Explore how vulnerability reviews, incident analysis, security testing, and periodic assessments help strengthen blockchain security over time."]},{"title":"Why Take This Certification","items":["Strengthen Blockchain Security Expertise: Develop knowledge of blockchain architecture, smart contract vulnerabilities, and decentralized system security.","Identify Security Weaknesses: Understand how to recognize common attack vectors and evaluate potential vulnerabilities in blockchain applications and infrastructure.","Improve Smart Contract Security: Build awareness of secure coding, code review, and testing practices that help reduce smart contract risks.","Protect Digital Assets: Learn about cryptographic key management, wallet security, transaction controls, and asset protection.","Support Secure Blockchain Development: Understand how to integrate security practices into blockchain design, development, testing, and deployment.","Enhance Risk Assessment Capabilities: Develop an understanding of blockchain risk identification, vulnerability prioritization, and mitigation planning.","Strengthen Incident Preparedness: Learn how security monitoring, incident investigation, and response planning contribute to blockchain resilience.","Build Professional Credibility: Demonstrate knowledge of blockchain security principles, vulnerability assessment, and decentralized application protection.","Support Career Development: Strengthen skills relevant to blockchain security, application security, cybersecurity analysis, smart contract auditing, and blockchain risk management."]},{"title":"Who Should Attend","items":["Blockchain security professionals and aspiring blockchain security specialists.","Cybersecurity analysts and information security professionals.","Blockchain developers and smart contract developers.","Smart contract auditors and application security professionals.","Web3 developers and decentralized application engineers.","Security architects and penetration testers.","Blockchain solution architects and technology consultants.","Digital asset security and wallet security professionals.","IT risk management and technology assurance professionals.","Professionals involved in blockchain testing, auditing, and vulnerability assessment.","Individuals seeking to develop specialized knowledge of blockchain security."]},{"title":"How KOMBAN Prepares You","items":["Structured Learning: Learn concepts step by step, from fundamentals to practical application.","Exam Preparation: Prepare for the relevant certification exam with focused learning and practice.","Real-World Examples: Understand concepts through practical project examples and real-life scenarios.","Technology & Tools Coverage: Get familiar with relevant technologies, tools, and their applications.","Practical Application: Connect what you learn to real workplace tasks and challenges.","Career-Relevant Skills: Build knowledge you can apply in your role and future career."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=Certified+Blockchain+Security+Professional#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/certified-blockchain-security-professional.jpg",
      alt: "Certified Blockchain Security Professional course banner",
    },
  },
  {
    slug: "certified-blockchain-security-professional-chennai",
    eyebrow: "Governance, Risk and Compliance · Chennai",
    title: "Certified Blockchain Security Professional Training in Chennai",
    homeTeaser:
      "Certified Blockchain Security Professional training in Chennai with live instructor-led sessions, exam support included, and classroom, online or hybrid delivery. Build and certify with KOMBAN.",
    heroHeadline: "Strengthen Blockchain Security with Effective Risk Assessment and Protection",
    heroSubline:
      "Exam-ready Certified Blockchain Security Professional training in Chennai with live instructor-led sessions and exam preparation support.",
    overview: [
      "Looking for Certified Blockchain Security Professional training in Chennai? KOMBAN offers structured learning for professionals preparing for certification with practical, exam-focused sessions.",
      "At KOMBAN Consulting, we run online and offline batches in Chennai as per client and candidate convenience.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "Core concepts, principles, and practices covered in the Certified Blockchain Security Professional syllabus",
          "How to apply the learning in real workplace scenarios",
          "Focused preparation for the certification examination",
        ],
      },
    ],
    primaryCta: {"label":"Enquire Now","href":"/?program=Certified+Blockchain+Security+Professional#contact"},
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/certified-blockchain-security-professional.jpg",
      alt: "Certified Blockchain Security Professional training in Chennai",
    },
  },
  {
    slug: "certified-cybersecurity-framework-professional-ccfp",
    eyebrow: "Governance, Risk and Compliance",
    title: "Certified Cybersecurity Framework Professional (CCFP)",
    homeTeaser: "The Certified Cybersecurity Framework Professional (CCFP) certification helps professionals develop the knowledge and skills required to implement, assess, and improve organizational cybersecurity frameworks. Learn how to identify cybersecurity risks, establish security policies, implement appropriate controls, assess security maturity, and align cybersecurity practices with business objectives. Build an understanding of cybersecurity governance, risk management, compliance, and continual improvement to help organizations strengthen their security posture and resilience.",
    heroHeadline: "Strengthen Organizational Cybersecurity with Effective Framework Implementation",
    heroSubline: "Develop the skills to assess cybersecurity risks, implement security controls, establish governance practices, and improve organizational security maturity. The Certified Cybersecurity Framework Professional (CCFP) certification helps professionals understand how cybersecurity frameworks can guide risk-based decision-making, support compliance, standardize security practices, and improve an organization's ability to prevent, detect, respond to, and recover from cybersecurity incidents. (Enquire Now)",
    overview: ["The Certified Cybersecurity Framework Professional (CCFP) certification focuses on the principles and practices required to establish, implement, assess, and improve cybersecurity frameworks within organizations. It covers key areas such as cybersecurity governance, risk assessment, security controls, framework implementation, compliance, performance measurement, and continual improvement.","The course helps learners understand how to evaluate an organization's existing cybersecurity posture, identify gaps, establish security objectives, select appropriate controls, and monitor implementation effectiveness. It also explores how cybersecurity frameworks can support risk management, regulatory compliance, security assessments, incident preparedness, and coordination between business and technical teams.","Through this learning, professionals can develop a structured approach to cybersecurity framework implementation, strengthen organizational security governance, and contribute to consistent, measurable, and risk-informed cybersecurity practices."],
    sections: [{"title":"What You Will Learn","items":["Cybersecurity Framework Fundamentals: Understand the purpose, structure, and benefits of cybersecurity frameworks in establishing consistent security practices and managing organizational risks.","Cybersecurity Governance and Policies: Learn how governance structures, security policies, standards, procedures, and defined responsibilities support effective cybersecurity management.","Risk Assessment and Management: Develop an understanding of how to identify threats, evaluate vulnerabilities, assess business impact, prioritize risks, and establish appropriate risk treatment plans.","Framework Selection and Implementation: Explore how organizations can select and adapt suitable cybersecurity frameworks based on business objectives, industry requirements, risk exposure, and organizational maturity.","Security Controls and Best Practices: Understand how preventive, detective, and corrective controls help protect information assets, technology infrastructure, applications, and business processes.","Cybersecurity Gap Assessment: Learn how to compare existing security practices against defined framework requirements, identify control gaps, and prioritize remediation activities.","Security Maturity and Capability Assessment: Understand how to evaluate cybersecurity capabilities, measure implementation progress, and identify opportunities to improve organizational security maturity.","Regulatory Compliance and Standards Alignment: Explore how cybersecurity frameworks can support compliance activities and alignment with applicable standards, regulations, and industry requirements.","Incident Response and Resilience: Learn how security frameworks support incident preparation, detection, response, recovery, and business continuity planning.","Third-Party and Supply Chain Risk: Understand how to assess supplier-related cybersecurity risks and establish appropriate security expectations for external service providers.","Cybersecurity Metrics and Reporting: Learn how key performance indicators, risk indicators, assessment results, and management reports can measure framework effectiveness and support informed decisions.","Audit and Assurance Practices: Develop an understanding of control testing, evidence collection, documentation, internal assessments, and audit readiness.","Framework Integration and Cross-Team Collaboration: Explore how cybersecurity practices can be integrated into business processes, IT operations, risk management, and organizational governance.","Continual Improvement: Understand how periodic reviews, assessment findings, incident lessons, and changing threat conditions can drive ongoing cybersecurity improvements."]},{"title":"Why Take This Certification","items":["Build Framework Implementation Skills: Develop knowledge of the processes involved in adopting, implementing, and maintaining cybersecurity frameworks.","Strengthen Cybersecurity Governance: Understand how policies, defined responsibilities, and oversight mechanisms support consistent security management.","Improve Risk-Based Decision-Making: Learn how risk assessments and prioritization help organizations allocate security resources effectively.","Identify and Address Security Gaps: Develop an understanding of gap assessments, control reviews, remediation planning, and security maturity improvement.","Support Compliance and Audit Readiness: Build awareness of how framework alignment, documentation, and evidence management support compliance and assurance activities.","Improve Security Performance Measurement: Understand how metrics, reporting, and periodic reviews help evaluate the effectiveness of cybersecurity controls.","Enhance Organizational Resilience: Learn how framework-based practices support incident response, recovery planning, and operational continuity.","Strengthen Cross-Functional Collaboration: Understand how security teams, IT departments, risk managers, auditors, and business stakeholders can work together to improve cybersecurity outcomes.","Build Professional Credibility: Demonstrate knowledge of cybersecurity framework implementation, risk management, governance, and assessment practices.","Support Career Development: Strengthen skills relevant to cybersecurity governance, risk and compliance, security consulting, framework implementation, and information security management."]},{"title":"Who Should Attend","items":["Cybersecurity professionals and security framework practitioners.","Information security managers and cybersecurity team leaders.","Governance, Risk, and Compliance (GRC) professionals.","IT risk managers and enterprise risk professionals.","Cybersecurity consultants and security advisors.","Internal auditors and IT assurance professionals.","Security analysts and security architects.","Compliance officers responsible for information security requirements.","IT managers involved in security governance and control implementation.","Professionals responsible for cybersecurity assessments and maturity reviews.","Project managers coordinating cybersecurity improvement initiatives.","Individuals seeking to develop expertise in cybersecurity frameworks, security governance, and risk management."]},{"title":"How KOMBAN Prepares You","items":["Structured Learning: Learn concepts step by step, from fundamentals to practical application.","Exam Preparation: Prepare for the relevant certification exam with focused learning and practice.","Real-World Examples: Understand concepts through practical project examples and real-life scenarios.","Technology & Tools Coverage: Get familiar with relevant technologies, tools, and their applications.","Practical Application: Connect what you learn to real workplace tasks and challenges.","Career-Relevant Skills: Build knowledge you can apply in your role and future career."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=Certified+Cybersecurity+Framework+Professional+%28CCFP%29#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/certified-cybersecurity-framework-professional-ccfp.jpg",
      alt: "Certified Cybersecurity Framework Professional (CCFP) course banner",
    },
  },
  {
    slug: "certified-ai-governance-officer-caigo",
    eyebrow: "Governance, Risk and Compliance",
    title: "Certified AI Governance Officer (CAIGO)",
    homeTeaser: "The Certified AI Governance Officer (CAIGO) certification helps professionals develop the knowledge and skills required to establish governance structures, oversee AI systems, and promote responsible artificial intelligence adoption. Learn how to develop AI policies, define accountability, manage ethical and regulatory considerations, assess AI-related risks, and support transparency throughout the AI lifecycle. Build an understanding of responsible AI principles, governance frameworks, compliance, and oversight practices to help organizations implement AI systems responsibly and maintain stakeholder trust.",
    heroHeadline: "Establish Responsible AI Practices with Effective AI Governance",
    heroSubline: "Develop the skills to establish AI governance frameworks, define organizational responsibilities, oversee AI systems, and support compliance with applicable requirements. The Certified AI Governance Officer (CAIGO) certification helps professionals understand how to develop AI policies, promote ethical AI practices, manage governance risks, and establish accountability mechanisms across AI development and deployment. Learn how effective AI governance can support transparency, responsible innovation, and trustworthy AI adoption across the organization. (Enquire Now)",
    overview: ["The Certified AI Governance Officer (CAIGO) certification focuses on the principles and practices required to govern artificial intelligence systems throughout their lifecycle. It covers key areas such as AI governance frameworks, policy development, responsible AI, ethical considerations, risk oversight, regulatory compliance, accountability, and performance monitoring.","The course helps learners understand how to establish governance structures, define roles and responsibilities, evaluate AI use cases, document AI-related decisions, and implement oversight mechanisms for AI systems. It also explores the importance of transparency, fairness, explainability, privacy, human oversight, and continuous monitoring in supporting responsible AI development and deployment.","Through this learning, professionals can develop a structured approach to AI governance, strengthen collaboration between business, technical, legal, and compliance teams, and contribute to the responsible, transparent, and accountable use of AI technologies."],
    sections: [{"title":"What You Will Learn","items":["AI Governance Fundamentals: Understand the principles, objectives, and organizational benefits of AI governance and its role in supporting responsible AI development and deployment.","AI Governance Frameworks and Policies: Learn how governance frameworks, policies, standards, and procedures help establish consistent requirements for AI systems across an organization.","Responsible AI Principles: Explore fairness, transparency, accountability, explainability, privacy, safety, and human oversight as important considerations in AI governance.","AI Roles and Accountability: Understand how to define governance responsibilities, establish ownership, assign decision-making authority, and create accountability mechanisms for AI initiatives.","AI Risk Governance: Learn how governance structures support the identification, assessment, prioritization, escalation, and oversight of AI-related risks.","AI Lifecycle Governance: Understand how governance requirements can be incorporated into AI planning, design, development, testing, deployment, monitoring, and retirement.","AI Regulatory Compliance: Develop an understanding of applicable AI regulations, standards, organizational obligations, and compliance monitoring practices.","Data Governance and Privacy: Explore how data quality, data provenance, privacy protection, access controls, and appropriate data usage contribute to responsible AI systems.","Transparency and Explainability: Learn why AI documentation, explainability, traceability, and clear communication are important for governance and stakeholder confidence.","AI Impact Assessment: Understand how AI use cases can be evaluated for potential ethical, social, operational, legal, and business impacts before and during implementation.","Human Oversight and Decision-Making: Explore governance approaches that support appropriate human review, intervention, escalation, and accountability in AI-assisted decisions.","Third-Party AI Governance: Learn how to assess governance considerations associated with external AI vendors, foundation models, AI platforms, and third-party service providers.","AI Monitoring and Assurance: Understand how audits, periodic reviews, performance monitoring, documentation, and governance assessments help evaluate the effectiveness of AI oversight.","AI Incident Management and Escalation: Develop an understanding of how AI-related incidents, policy violations, unexpected outputs, and governance failures can be reported and addressed.","Governance Metrics and Continual Improvement: Learn how governance indicators, audit findings, risk reports, and periodic reviews can help strengthen AI governance practices over time."]},{"title":"Why Take This Certification","items":["Strengthen AI Governance Expertise: Develop knowledge of the structures, policies, and oversight mechanisms required for responsible AI management.","Promote Responsible AI Adoption: Understand how ethical principles, transparency, accountability, and human oversight support trustworthy AI use.","Improve Regulatory Readiness: Build awareness of AI-related regulatory requirements, governance standards, documentation, and compliance practices.","Establish Clear Accountability: Learn how defined roles, responsibilities, approval processes, and escalation mechanisms support effective AI oversight.","Support AI Risk Oversight: Understand how governance practices help organizations identify AI-related risks and establish appropriate mitigation and monitoring measures.","Improve Transparency and Trust: Explore how documentation, explainability, impact assessments, and stakeholder communication contribute to confidence in AI systems.","Strengthen Cross-Functional Collaboration: Understand how governance teams, business leaders, technical specialists, legal professionals, and compliance teams can work together to oversee AI initiatives.","Support Responsible Innovation: Learn how governance structures can help organizations balance innovation with appropriate risk management and accountability.","Build Professional Credibility: Demonstrate knowledge of AI governance, responsible AI principles, policy development, and oversight practices.","Support Career Development: Strengthen skills relevant to AI governance, responsible AI, technology compliance, AI risk oversight, and governance management roles."]},{"title":"Who Should Attend","items":["AI Governance Officers and professionals aspiring to specialize in AI governance.","Chief Artificial Intelligence Officers and AI program leaders.","Governance, Risk, and Compliance (GRC) professionals.","Legal, regulatory, and compliance professionals working with AI initiatives.","Responsible AI and AI ethics specialists.","Information security and technology risk management professionals.","Data governance and data protection professionals.","AI product managers and AI program managers.","Data scientists and AI engineers involved in governance and responsible AI practices.","Internal auditors and technology assurance professionals.","Business leaders responsible for AI adoption, policy implementation, and organizational oversight.","Consultants supporting AI governance, compliance, and responsible AI implementation.","Professionals seeking to develop expertise in AI governance and organizational accountability."]},{"title":"How KOMBAN Prepares You","items":["Structured Learning: Learn concepts step by step, from fundamentals to practical application.","Exam Preparation: Prepare for the relevant certification exam with focused learning and practice.","Real-World Examples: Understand concepts through practical project examples and real-life scenarios.","Technology & Tools Coverage: Get familiar with relevant technologies, tools, and their applications.","Practical Application: Connect what you learn to real workplace tasks and challenges.","Career-Relevant Skills: Build knowledge you can apply in your role and future career."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=Certified+AI+Governance+Officer+%28CAIGO%29#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/certified-ai-governance-officer-caigo.jpg",
      alt: "Certified AI Governance Officer (CAIGO) course banner",
    },
  },
  {
    slug: "certified-ai-governance-officer-caigo-chennai",
    eyebrow: "Governance, Risk and Compliance · Chennai",
    title: "Certified AI Governance Officer (CAIGO) Training in Chennai",
    homeTeaser:
      "Certified AI Governance Officer (CAIGO) training in Chennai with live instructor-led sessions, exam support included, and classroom, online or hybrid delivery. Build and certify with KOMBAN.",
    heroHeadline: "Establish Responsible AI Practices with Effective AI Governance",
    heroSubline:
      "Exam-ready Certified AI Governance Officer (CAIGO) training in Chennai with live instructor-led sessions and exam preparation support.",
    overview: [
      "Looking for Certified AI Governance Officer (CAIGO) training in Chennai? KOMBAN offers structured learning for professionals preparing for certification with practical, exam-focused sessions.",
      "At KOMBAN Consulting, we run online and offline batches in Chennai as per client and candidate convenience.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "Core concepts, principles, and practices covered in the Certified AI Governance Officer (CAIGO) syllabus",
          "How to apply the learning in real workplace scenarios",
          "Focused preparation for the certification examination",
        ],
      },
    ],
    primaryCta: {"label":"Enquire Now","href":"/?program=Certified+AI+Governance+Officer+%28CAIGO%29#contact"},
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/certified-ai-governance-officer-caigo.jpg",
      alt: "Certified AI Governance Officer (CAIGO) training in Chennai",
    },
  },
  {
    slug: "certified-data-protection-engineer-cdpe",
    eyebrow: "Governance, Risk and Compliance",
    title: "Certified Data Protection Engineer (CDPE)",
    homeTeaser: "The Certified Data Protection Engineer (CDPE) certification helps professionals develop the technical knowledge and skills required to protect sensitive information, implement data security controls, and strengthen organizational data protection practices. Learn how to secure data throughout its lifecycle, manage encryption and access controls, support privacy requirements, and reduce risks associated with unauthorized access, data exposure, and loss. Build an understanding of data protection technologies, security architecture, and practical implementation approaches to help organizations maintain data confidentiality, integrity, and availability.",
    heroHeadline: "Protect Critical Information with Effective Data Protection Engineering",
    heroSubline: "Develop the skills to design, implement, and maintain data protection controls that safeguard sensitive information across systems, applications, and cloud environments. The Certified Data Protection Engineer (CDPE) certification helps professionals understand how to apply encryption, access management, data loss prevention, secure data handling, and monitoring practices to strengthen data security and support organizational privacy and compliance requirements. (Enquire Now)",
    overview: ["The Certified Data Protection Engineer (CDPE) certification focuses on the technical principles and practices required to protect organizational data throughout its lifecycle. It covers key areas such as data classification, encryption, access control, data loss prevention, database security, cloud data protection, backup and recovery, and security monitoring.","The course helps learners understand how to identify sensitive information, assess data-related risks, implement appropriate protection mechanisms, and maintain secure data processing and storage environments. It also explores the importance of privacy-by-design principles, secure data transfer, identity management, data retention, and incident response in reducing the risk of unauthorized disclosure, alteration, or loss of information.","Through this learning, professionals can develop a structured approach to data protection engineering, strengthen collaboration between security, infrastructure, application, and compliance teams, and contribute to the secure handling of business-critical information."],
    sections: [{"title":"What You Will Learn","items":["Data Protection Fundamentals: Understand the principles of data confidentiality, integrity, availability, and protection throughout the information lifecycle.","Data Classification and Discovery: Learn how to identify, classify, and locate sensitive information to determine appropriate protection requirements.","Encryption and Cryptographic Controls: Explore encryption at rest and in transit, key management, digital certificates, and cryptographic practices used to protect sensitive data.","Identity and Access Management: Understand authentication, authorization, least-privilege access, role-based access control, and privileged access management for data protection.","Data Loss Prevention (DLP): Learn how data loss prevention technologies and policies help identify, monitor, and restrict unauthorized transfer or disclosure of sensitive information.","Database and Storage Security: Develop an understanding of database access controls, secure storage configurations, data masking, and protection against unauthorized access or modification.","Cloud Data Protection: Explore data security considerations in cloud environments, including encryption, access management, storage security, and shared responsibility models.","Privacy-by-Design and Secure Data Processing: Understand how privacy and security requirements can be integrated into system architecture, application development, and data processing workflows.","Data Retention and Secure Disposal: Learn how retention policies, archival practices, and secure deletion help manage information throughout its lifecycle.","Backup, Recovery, and Data Resilience: Understand how secure backups, recovery testing, and restoration procedures help protect against data loss, corruption, and operational disruptions.","Data Security Monitoring and Incident Response: Explore logging, monitoring, incident investigation, and response practices for detecting and addressing data security incidents.","Data Protection Risk Assessment: Learn how to identify data-related threats, evaluate vulnerabilities, prioritize risks, and implement appropriate mitigation measures.","Compliance and Audit Support: Understand how technical controls, documentation, assessments, and evidence collection support applicable data protection and information security obligations.","Data Protection Architecture and Integration: Learn how to incorporate data security controls into enterprise systems, applications, APIs, and infrastructure.","Continual Improvement: Explore how security assessments, monitoring results, incident lessons, and control reviews can strengthen data protection practices over time."]},{"title":"Why Take This Certification","items":["Strengthen Technical Data Protection Skills: Develop knowledge of the technologies and controls used to safeguard sensitive organizational information.","Improve Data Security: Understand how encryption, access management, monitoring, and data loss prevention help reduce exposure to data-related threats.","Support Privacy and Compliance: Build awareness of technical measures that contribute to data protection obligations and organizational security requirements.","Reduce Data Breach Risks: Learn how to identify weaknesses in data handling, storage, transmission, and access management.","Enhance Cloud and Database Security: Understand the protection requirements associated with cloud platforms, databases, and enterprise storage environments.","Improve Data Resilience: Explore how backup, recovery, retention, and secure disposal practices contribute to reliable data management.","Strengthen Security Architecture: Learn how data protection controls can be integrated into systems, applications, and business processes.","Build Professional Credibility: Demonstrate knowledge of data protection engineering, information security controls, and secure data handling practices.","Support Career Development: Strengthen skills relevant to data security engineering, information security, cloud security, privacy engineering, and security architecture."]},{"title":"Who Should Attend","items":["Data protection engineers and aspiring data security specialists.","Information security engineers and cybersecurity professionals.","Security architects and infrastructure engineers.","Database administrators and database security professionals.","Cloud security engineers and cloud administrators.","Data engineers and application developers responsible for sensitive information.","Data protection and privacy professionals working with technical teams.","Security operations and incident response professionals.","Governance, Risk, and Compliance (GRC) professionals involved in data protection.","IT auditors and security assessment professionals.","Professionals responsible for encryption, access controls, data loss prevention, and secure storage.","Individuals seeking to strengthen their technical expertise in data protection and information security."]},{"title":"How KOMBAN Prepares You","items":["Structured Learning: Learn concepts step by step, from fundamentals to practical application.","Exam Preparation: Prepare for the relevant certification exam with focused learning and practice.","Real-World Examples: Understand concepts through practical project examples and real-life scenarios.","Technology & Tools Coverage: Get familiar with relevant technologies, tools, and their applications.","Practical Application: Connect what you learn to real workplace tasks and challenges.","Career-Relevant Skills: Build knowledge you can apply in your role and future career."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=Certified+Data+Protection+Engineer+%28CDPE%29#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/certified-data-protection-engineer-cdpe.jpg",
      alt: "Certified Data Protection Engineer (CDPE) course banner",
    },
  },
  {
    slug: "certified-data-protection-engineer-cdpe-chennai",
    eyebrow: "Governance, Risk and Compliance · Chennai",
    title: "Certified Data Protection Engineer (CDPE) Training in Chennai",
    homeTeaser:
      "Certified Data Protection Engineer (CDPE) training in Chennai with live instructor-led sessions, exam support included, and classroom, online or hybrid delivery. Build and certify with KOMBAN.",
    heroHeadline: "Protect Critical Information with Effective Data Protection Engineering",
    heroSubline:
      "Exam-ready Certified Data Protection Engineer (CDPE) training in Chennai with live instructor-led sessions and exam preparation support.",
    overview: [
      "Looking for Certified Data Protection Engineer (CDPE) training in Chennai? KOMBAN offers structured learning for professionals preparing for certification with practical, exam-focused sessions.",
      "At KOMBAN Consulting, we run online and offline batches in Chennai as per client and candidate convenience.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "Core concepts, principles, and practices covered in the Certified Data Protection Engineer (CDPE) syllabus",
          "How to apply the learning in real workplace scenarios",
          "Focused preparation for the certification examination",
        ],
      },
    ],
    primaryCta: {"label":"Enquire Now","href":"/?program=Certified+Data+Protection+Engineer+%28CDPE%29#contact"},
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/certified-data-protection-engineer-cdpe.jpg",
      alt: "Certified Data Protection Engineer (CDPE) training in Chennai",
    },
  },
  {
    slug: "certified-chief-risk-officer-ccro",
    eyebrow: "Governance, Risk and Compliance",
    title: "Certified Chief Risk Officer (CCRO)",
    homeTeaser: "The Certified Chief Risk Officer (CCRO) certification helps professionals develop the strategic knowledge and leadership skills required to identify, assess, manage, and oversee organizational risks. Learn how to establish enterprise risk management frameworks, strengthen risk governance, evaluate emerging threats, support regulatory compliance, and align risk management with business objectives. Build an understanding of risk assessment, mitigation strategies, business continuity, and executive risk reporting to help organizations improve resilience and make informed strategic decisions.",
    heroHeadline: "Strengthen Enterprise Resilience with Strategic Risk Management",
    heroSubline: "Develop the skills to establish risk management strategies, assess enterprise-wide exposures, oversee mitigation measures, and integrate risk considerations into organizational decision-making. The Certified Chief Risk Officer (CCRO) certification helps professionals understand the leadership responsibilities involved in enterprise risk management, governance, compliance, business continuity, and risk reporting. Learn how structured risk management can help organizations anticipate uncertainty, protect business value, and support sustainable growth. (Enquire Now)",
    overview: ["The Certified Chief Risk Officer (CCRO) certification focuses on the strategic principles and practices required to oversee organizational risk management. It covers key areas such as enterprise risk management, risk governance, risk identification and assessment, mitigation planning, regulatory compliance, operational resilience, and executive reporting.","The course helps learners understand how to establish risk management policies, identify internal and external risk factors, assess potential business impacts, and prioritize appropriate risk treatment measures. It also explores the importance of risk appetite, risk tolerance, internal controls, emerging risk monitoring, business continuity, and stakeholder communication in supporting effective organizational governance.","Through this learning, professionals can develop a structured approach to enterprise risk management, strengthen collaboration between business functions, and contribute to informed decision-making, organizational resilience, and the protection of business value."],
    sections: [{"title":"What You Will Learn","items":["Enterprise Risk Management (ERM): Understand how enterprise risk management frameworks support the identification, assessment, monitoring, and management of risks across an organization.","Risk Governance and Strategy: Learn how risk policies, governance structures, accountability mechanisms, and oversight responsibilities support organizational objectives.","Risk Identification and Assessment: Explore how to identify strategic, operational, financial, technological, compliance, and reputational risks and evaluate their potential impact.","Risk Appetite and Tolerance: Understand how organizations define acceptable levels of risk and use risk appetite statements and tolerance thresholds to guide decisions.","Risk Mitigation and Treatment: Learn how to evaluate risk treatment options, implement controls, assign ownership, and monitor mitigation activities.","Risk Analysis and Evaluation: Develop an understanding of qualitative and quantitative risk assessment, scenario analysis, impact evaluation, and risk prioritization techniques.","Operational and Strategic Risk Management: Explore how process failures, technology disruptions, strategic decisions, and changing business conditions can create organizational exposures.","Regulatory Compliance and Internal Controls: Understand how policies, internal controls, compliance assessments, and assurance activities contribute to effective risk oversight.","Financial and Business Risk Awareness: Learn how financial exposures, market conditions, resource constraints, and business dependencies can affect organizational performance and stability.","Cybersecurity and Technology Risk: Understand how cyber threats, technology failures, data incidents, and digital transformation initiatives can introduce enterprise-level risks.","Business Continuity and Crisis Management: Explore how continuity planning, crisis response, disaster recovery, and resilience measures help organizations prepare for disruptions.","Third-Party and Supply Chain Risk: Learn how to assess supplier dependencies, external service risks, contractual obligations, and supply chain vulnerabilities.","Risk Reporting and Executive Communication: Understand how risk registers, key risk indicators, dashboards, and management reports support leadership decisions and board-level oversight.","Emerging Risk and Scenario Planning: Explore how horizon scanning, scenario analysis, and risk monitoring help organizations anticipate evolving threats and uncertainties.","Risk Culture and Stakeholder Engagement: Learn how communication, training, leadership involvement, and clearly defined responsibilities contribute to a risk-aware organizational culture.","Risk Performance and Continual Improvement: Understand how risk reviews, control assessments, incident analysis, and performance indicators support ongoing improvements in risk management."]},{"title":"Why Take This Certification","items":["Strengthen Strategic Risk Leadership: Develop knowledge relevant to overseeing enterprise-wide risk management and integrating risk considerations into strategic planning.","Improve Risk-Based Decision-Making: Learn how risk assessments, scenario analysis, and risk prioritization support informed business decisions.","Enhance Governance and Accountability: Understand how policies, risk ownership, internal controls, and executive oversight contribute to effective risk governance.","Improve Organizational Resilience: Explore how business continuity, crisis management, and recovery planning help organizations prepare for unexpected events.","Support Regulatory Compliance: Build awareness of compliance obligations, internal control requirements, and risk reporting practices.","Identify Emerging Threats: Develop an understanding of how organizations can monitor changing risk conditions and prepare appropriate responses.","Strengthen Executive Reporting: Learn how to communicate risk exposure, mitigation progress, and emerging concerns to senior management and other stakeholders.","Promote a Risk-Aware Culture: Understand how leadership engagement, employee awareness, and clear accountability can improve risk management across departments.","Build Professional Credibility: Demonstrate knowledge of enterprise risk management, governance, risk assessment, and organizational resilience.","Support Career Development: Strengthen skills relevant to enterprise risk management, risk governance, compliance, operational resilience, and senior risk leadership responsibilities."]},{"title":"Who Should Attend","items":["Chief Risk Officers and aspiring enterprise risk leaders.","Enterprise risk managers and risk management directors.","Governance, Risk, and Compliance (GRC) professionals.","Operational risk and business risk managers.","Financial risk and strategic risk professionals.","Compliance officers and internal audit managers.","Business continuity and crisis management professionals.","Information security and technology risk managers.","Legal and regulatory risk professionals.","Senior business leaders responsible for risk oversight and organizational governance.","Consultants involved in enterprise risk assessments and risk management transformation.","Professionals seeking to develop leadership capabilities in enterprise risk management."]},{"title":"How KOMBAN Prepares You","items":["Structured Learning: Learn concepts step by step, from fundamentals to practical application.","Exam Preparation: Prepare for the relevant certification exam with focused learning and practice.","Real-World Examples: Understand concepts through practical project examples and real-life scenarios.","Technology & Tools Coverage: Get familiar with relevant technologies, tools, and their applications.","Practical Application: Connect what you learn to real workplace tasks and challenges.","Career-Relevant Skills: Build knowledge you can apply in your role and future career."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=Certified+Chief+Risk+Officer+%28CCRO%29#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/certified-chief-risk-officer-ccro.jpg",
      alt: "Certified Chief Risk Officer (CCRO) course banner",
    },
  },
  {
    slug: "certified-third-party-security-manager-ctpsm",
    eyebrow: "Governance, Risk and Compliance",
    title: "Certified Third Party Security Manager (CTPSM)",
    homeTeaser: "The Certified Third Party Security Manager (CTPSM) certification helps professionals develop the knowledge and skills required to assess, manage, and monitor security risks associated with third-party vendors, suppliers, contractors, and service providers. Learn how to conduct vendor security assessments, establish security requirements, evaluate supplier controls, manage contractual obligations, and monitor third-party compliance. Build an understanding of third-party risk management, supply chain security, due diligence, and ongoing assurance to help organizations protect sensitive information and strengthen their security posture.",
    heroHeadline: "Strengthen Third-Party Security with Effective Vendor Risk Management",
    heroSubline: "Develop the skills to assess supplier security risks, establish vendor security requirements, monitor third-party controls, and manage security throughout the vendor relationship lifecycle. The Certified Third Party Security Manager (CTPSM) certification helps professionals understand how to evaluate external service providers, address supply chain vulnerabilities, support contractual security obligations, and reduce risks associated with outsourcing and business partnerships. (Enquire Now)",
    overview: ["The Certified Third Party Security Manager (CTPSM) certification focuses on the principles and practices required to manage information security risks arising from third-party relationships. It covers key areas such as third-party risk assessment, vendor due diligence, security questionnaires, contractual security requirements, supplier monitoring, compliance, and risk remediation.","The course helps learners understand how to identify and evaluate vendor-related security risks before establishing business relationships and throughout the vendor lifecycle. It also explores the importance of security assessments, access management, data protection, incident notification, subcontractor oversight, and exit planning in maintaining appropriate security standards across external relationships.","Through this learning, professionals can develop a structured approach to third-party security management, strengthen collaboration between procurement, legal, compliance, IT, and security teams, and contribute to supply chain resilience and the protection of organizational information assets."],
    sections: [{"title":"What You Will Learn","items":["Third-Party Security Fundamentals: Understand third-party security risk management principles and the importance of assessing external parties that access organizational systems, data, or services.","Third-Party Risk Identification: Learn how to identify security risks associated with vendors, suppliers, contractors, outsourcing partners, cloud providers, and other external service providers.","Vendor Due Diligence and Assessment: Explore how security questionnaires, documentation reviews, certifications, and due diligence activities help evaluate vendor security capabilities before onboarding.","Third-Party Risk Classification: Understand how to categorize vendors according to their access to sensitive information, business criticality, service dependencies, and potential risk exposure.","Security Requirements and Contract Management: Learn how to define security expectations in contracts, including confidentiality, access restrictions, incident notification, audit rights, and data protection responsibilities.","Vendor Security Controls: Understand how to assess administrative, technical, and organizational controls relating to identity management, encryption, vulnerability management, and information security.","Data Protection and Privacy Risks: Explore how to evaluate third-party handling of sensitive information, personal data, data transfers, retention, and secure disposal.","Supply Chain Security Management: Learn how to identify risks associated with supplier dependencies, subcontractors, external technology components, and complex service delivery chains.","Third-Party Compliance and Assurance: Understand how security certifications, audit reports, control assessments, and compliance evidence can support vendor assurance activities.","Ongoing Vendor Monitoring: Learn how periodic reviews, security questionnaires, performance indicators, threat intelligence, and reassessments help identify changes in vendor risk.","Risk Remediation and Exception Management: Explore how to document security gaps, prioritize remediation actions, establish deadlines, and manage exceptions to organizational security requirements.","Third-Party Incident Management: Understand the importance of vendor incident reporting, escalation procedures, coordinated response, investigation, and recovery planning.","Access and Relationship Management: Learn how to manage vendor access permissions, privileged accounts, remote access, and information sharing throughout the business relationship.","Business Continuity and Vendor Resilience: Understand how supplier continuity planning, disaster recovery capabilities, and contingency arrangements support business resilience.","Vendor Offboarding and Exit Management: Explore how to revoke access, recover organizational assets, transfer services, and verify the return or secure deletion of information when a vendor relationship ends.","Third-Party Risk Reporting and Improvement: Learn how risk registers, vendor dashboards, key risk indicators, and management reports support oversight and continual improvement."]},{"title":"Why Take This Certification","items":["Strengthen Third-Party Risk Management: Develop knowledge of the processes used to identify, assess, prioritize, and manage vendor security risks.","Improve Vendor Due Diligence: Learn how to evaluate third-party security capabilities before granting access to organizational systems or sensitive information.","Reduce Supply Chain Security Risks: Understand how vendor assessments, security controls, and ongoing monitoring can help identify potential weaknesses across the supply chain.","Support Contractual Security Requirements: Build awareness of how security clauses, audit rights, incident notification, and data protection obligations contribute to vendor accountability.","Improve Regulatory and Compliance Readiness: Understand how third-party assessments and assurance activities support applicable security and compliance requirements.","Protect Sensitive Information: Learn how access controls, data handling requirements, and vendor security monitoring help protect organizational information.","Enhance Incident Preparedness: Develop an understanding of vendor incident escalation, coordinated response, and business continuity planning.","Strengthen Cross-Functional Collaboration: Understand how procurement, legal, compliance, IT, and cybersecurity teams can work together to manage external security risks.","Build Professional Credibility: Demonstrate knowledge of vendor security assessments, third-party risk governance, supply chain security, and assurance practices.","Support Career Development: Strengthen skills relevant to third-party risk management, vendor security, supplier assurance, cybersecurity governance, and information security management."]},{"title":"Who Should Attend","items":["Third-party security managers and aspiring vendor security professionals.","Third-party risk management and supplier assurance specialists.","Information security managers and cybersecurity professionals.","Governance, Risk, and Compliance (GRC) professionals.","Vendor risk analysts and supplier risk managers.","Procurement and vendor management professionals involved in security assessments.","IT risk managers and security assurance specialists.","Compliance officers and internal auditors.","Cloud security professionals and professionals managing external service providers.","Legal and contract management professionals involved in security obligations.","Business continuity and supply chain risk professionals.","Consultants supporting vendor assessments and third-party risk management programs.","Professionals responsible for supplier onboarding, security monitoring, and vendor offboarding."]},{"title":"How KOMBAN Prepares You","items":["Structured Learning: Learn concepts step by step, from fundamentals to practical application.","Exam Preparation: Prepare for the relevant certification exam with focused learning and practice.","Real-World Examples: Understand concepts through practical project examples and real-life scenarios.","Technology & Tools Coverage: Get familiar with relevant technologies, tools, and their applications.","Practical Application: Connect what you learn to real workplace tasks and challenges.","Career-Relevant Skills: Build knowledge you can apply in your role and future career."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=Certified+Third+Party+Security+Manager+%28CTPSM%29#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/certified-third-party-security-manager-ctpsm.jpg",
      alt: "Certified Third Party Security Manager (CTPSM) course banner",
    },
  },
  {
    slug: "certified-devsecops-professional",
    eyebrow: "Governance, Risk and Compliance",
    title: "Certified DevSecOps Professional",
    homeTeaser: "The Certified DevSecOps Professional certification helps professionals develop the knowledge and skills required to integrate security into the software development and deployment lifecycle. Learn how to implement secure coding practices, automate security testing, identify vulnerabilities, protect CI/CD pipelines, and strengthen application security across development and operations. Build an understanding of DevSecOps principles, security automation, container security, infrastructure as code, and continuous monitoring to help organizations deliver secure and reliable software.",
    heroHeadline: "Integrate Security into Every Stage of Software Delivery with DevSecOps",
    heroSubline: "Develop the skills to embed security into development workflows, automate security assessments, protect software delivery pipelines, and identify vulnerabilities early in the development lifecycle. The Certified DevSecOps Professional certification helps professionals understand how to combine development, security, and operations practices to reduce security risks, improve software quality, and support faster and more secure application delivery. (Enquire Now)",
    overview: ["The Certified DevSecOps Professional certification focuses on the principles, tools, and practices required to integrate security throughout the software development lifecycle. It covers key areas such as DevSecOps fundamentals, secure software development, CI/CD pipeline security, automated security testing, vulnerability management, container security, cloud security, and infrastructure as code.","The course helps learners understand how to incorporate security requirements into development workflows, automate security checks, identify vulnerabilities in application code and dependencies, and address risks before software reaches production. It also explores the importance of security collaboration, continuous monitoring, secrets management, access controls, and compliance requirements in maintaining secure software delivery processes.","Through this learning, professionals can develop a structured approach to DevSecOps implementation, strengthen collaboration between development, security, and operations teams, and contribute to the delivery of secure, reliable, and maintainable software."],
    sections: [{"title":"What You Will Learn","items":["DevSecOps Fundamentals: Understand the principles of integrating security into development and operations workflows and the benefits of shifting security practices earlier in the software lifecycle.","Secure Software Development: Learn how secure coding practices, code reviews, threat modeling, and security requirements help reduce application vulnerabilities.","CI/CD Pipeline Security: Understand how to secure continuous integration and continuous delivery pipelines, control access, protect build environments, and maintain software delivery integrity.","Static and Dynamic Application Security Testing: Explore how SAST, DAST, and related testing methods help identify vulnerabilities in source code and running applications.","Software Composition Analysis: Learn how to identify vulnerable third-party libraries, open-source dependencies, outdated components, and software supply chain risks.","Infrastructure as Code Security: Understand how to assess infrastructure configurations, identify misconfigurations, and incorporate security checks into automated infrastructure deployment.","Container and Kubernetes Security: Explore container image scanning, runtime protection, configuration security, access controls, and security considerations for container orchestration environments.","Cloud Security Integration: Learn how security controls, identity management, configuration monitoring, and workload protection can be incorporated into cloud-based development and deployment processes.","Secrets and Access Management: Understand how to protect credentials, API keys, tokens, certificates, and other sensitive secrets used in software development and deployment.","Vulnerability Management and Remediation: Learn how to prioritize security findings, assess potential impacts, coordinate remediation, and verify that identified vulnerabilities have been addressed.","Security Automation and Policy Enforcement: Explore how automated controls, policy checks, and security gates can help enforce security requirements consistently across development workflows.","Software Supply Chain Security: Understand the importance of dependency management, artifact integrity, provenance, and protection against software supply chain attacks.","Security Monitoring and Incident Response: Learn how logging, monitoring, alerting, and incident response practices support the detection and investigation of security issues in deployed applications.","Compliance and Security Metrics: Understand how audit trails, security metrics, reporting, and compliance checks support secure software delivery and continual improvement.","DevSecOps Culture and Collaboration: Explore how development, security, and operations teams can share responsibility for security and improve communication throughout the software lifecycle."]},{"title":"Why Take This Certification","items":["Integrate Security Earlier: Learn how to identify and address vulnerabilities before they become costly production issues.","Improve Software Security: Develop an understanding of secure coding, automated testing, dependency scanning, and vulnerability remediation.","Strengthen CI/CD Pipeline Protection: Understand how access controls, secrets management, and pipeline security measures protect software delivery workflows.","Automate Security Practices: Explore how automated security testing and policy enforcement can improve consistency and efficiency.","Reduce Software Supply Chain Risks: Learn how to assess dependencies, third-party components, and software artifacts for potential security weaknesses.","Support Cloud-Native Security: Build awareness of container, Kubernetes, cloud, and infrastructure configuration security.","Improve Collaboration: Understand how developers, security specialists, and operations teams can work together to deliver secure software.","Support Compliance Requirements: Learn how security documentation, audit trails, and control validation contribute to organizational assurance.","Build Professional Credibility: Demonstrate knowledge of DevSecOps principles, security automation, and secure software delivery.","Support Career Development: Strengthen skills relevant to DevSecOps engineering, application security, cloud security, security automation, and software security management."]},{"title":"Who Should Attend","items":["DevSecOps engineers and aspiring DevSecOps professionals.","DevOps engineers and platform engineers.","Software developers and application engineers.","Application security engineers and security analysts.","Cloud engineers and cloud security professionals.","Site Reliability Engineers (SREs) involved in secure service delivery.","CI/CD pipeline administrators and build engineers.","Infrastructure as Code and configuration management specialists.","Container and Kubernetes engineers.","Security architects and cybersecurity consultants.","IT professionals responsible for secure software development and deployment.","Professionals seeking to strengthen their application security and security automation skills."]},{"title":"How KOMBAN Prepares You","items":["Structured Learning: Learn concepts step by step, from fundamentals to practical application.","Exam Preparation: Prepare for the relevant certification exam with focused learning and practice.","Real-World Examples: Understand concepts through practical project examples and real-life scenarios.","Technology & Tools Coverage: Get familiar with relevant technologies, tools, and their applications.","Practical Application: Connect what you learn to real workplace tasks and challenges.","Career-Relevant Skills: Build knowledge you can apply in your role and future career."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=Certified+DevSecOps+Professional#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/certified-devsecops-professional.jpg",
      alt: "Certified DevSecOps Professional course banner",
    },
  },
  {
    slug: "certified-security-penetration-tester",
    eyebrow: "Governance, Risk and Compliance",
    title: "Certified Security Penetration Tester",
    homeTeaser: "The Certified Security Penetration Tester certification helps professionals develop the knowledge and skills required to identify security vulnerabilities, assess attack surfaces, and evaluate the effectiveness of organizational security controls. Learn how to conduct authorized penetration tests, perform reconnaissance, assess applications and networks, validate security weaknesses, and document findings with practical remediation recommendations. Build an understanding of penetration testing methodologies, vulnerability assessment, exploitation techniques, and professional reporting to help organizations strengthen their cybersecurity defenses.",
    heroHeadline: "Identify Security Weaknesses with Professional Penetration Testing",
    heroSubline: "Develop the skills to assess network and application security, identify exploitable vulnerabilities, validate potential attack paths, and recommend effective remediation measures. The Certified Security Penetration Tester certification helps professionals understand how to plan and execute authorized security assessments, evaluate technical risks, and communicate findings that support stronger organizational security and improved resilience against cyber threats. (Enquire Now)",
    overview: ["The Certified Security Penetration Tester certification focuses on the methodologies, technical knowledge, and assessment practices required to evaluate the security of systems, networks, applications, and digital infrastructure. It covers key areas such as penetration testing fundamentals, reconnaissance, vulnerability analysis, network security testing, web application security, exploitation concepts, privilege escalation, and security reporting.","The course helps learners understand how to define testing scope, gather information, identify weaknesses, validate vulnerabilities within authorized boundaries, and assess their potential impact. It also explores the importance of evidence collection, risk prioritization, remediation recommendations, and professional reporting in helping organizations address security gaps.","Through this learning, professionals can develop a structured approach to penetration testing, improve their ability to evaluate security controls, and contribute to proactive vulnerability management and cybersecurity improvement."],
    sections: [{"title":"What You Will Learn","items":["Penetration Testing Fundamentals: Understand penetration testing objectives, assessment methodologies, authorization requirements, rules of engagement, and the importance of defined testing boundaries.","Reconnaissance and Information Gathering: Learn how publicly available information and authorized discovery techniques can help identify potential attack surfaces.","Network Discovery and Security Assessment: Understand how to assess network services, exposed ports, system configurations, and potential weaknesses in network infrastructure.","Vulnerability Assessment and Analysis: Explore how to identify, validate, classify, and prioritize security vulnerabilities based on severity, exploitability, and potential business impact.","Web Application Security Testing: Learn about common web application vulnerabilities, authentication weaknesses, access control issues, input validation problems, and insecure application configurations.","Operating System and Service Security: Understand how misconfigurations, outdated software, excessive privileges, and insecure services can create exploitable security weaknesses.","Authentication and Access Control Testing: Explore methods for evaluating authentication mechanisms, authorization policies, password security, and session management within authorized assessments.","Exploitation Concepts and Validation: Develop an understanding of how identified vulnerabilities may be validated in controlled environments to determine their practical security impact.","Privilege Escalation and Post-Exploitation Assessment: Learn how security testers evaluate privilege boundaries and demonstrate the potential impact of weaknesses within explicitly authorized testing scopes.","Wireless and Cloud Security Assessment: Understand common security considerations for wireless environments, cloud configurations, identity controls, and exposed cloud resources.","Security Testing Tools and Techniques: Explore the role of network analysis, vulnerability scanners, web testing tools, and other assessment utilities in structured penetration testing.","Reporting and Evidence Collection: Learn how to document findings, collect relevant evidence, communicate technical details, and prepare clear penetration testing reports.","Risk Prioritization and Remediation: Understand how to assess vulnerability severity, recommend practical corrective actions, and support remediation verification.","Legal, Ethical, and Professional Responsibilities: Learn the importance of explicit authorization, confidentiality, responsible handling of findings, and compliance with applicable laws and organizational policies.","Retesting and Continual Improvement: Explore how follow-up testing and security reviews can verify remediation and help organizations improve their security posture."]},{"title":"Why Take This Certification","items":["Strengthen Practical Security Assessment Skills: Develop knowledge of the processes used to assess networks, applications, systems, and infrastructure for security weaknesses.","Identify Vulnerabilities Proactively: Learn how structured testing can reveal security gaps before they are exploited by malicious actors.","Improve Risk Evaluation: Understand how to assess vulnerability severity, evaluate potential impact, and prioritize remediation activities.","Enhance Application and Network Security: Build awareness of common weaknesses affecting web applications, operating systems, network services, and cloud environments.","Support Vulnerability Management: Learn how penetration testing findings can inform remediation planning, security control improvements, and risk reduction.","Develop Technical Reporting Skills: Understand how to document findings and communicate actionable recommendations to technical teams and management.","Promote Ethical Security Testing: Build awareness of authorization, scope management, confidentiality, and responsible testing practices.","Build Professional Credibility: Demonstrate knowledge of penetration testing methodologies, vulnerability validation, and security assessment reporting.","Support Career Development: Strengthen skills relevant to penetration testing, vulnerability assessment, application security, security consulting, and offensive security roles."]},{"title":"Who Should Attend","items":["Aspiring penetration testers and ethical security testing professionals.","Cybersecurity analysts and information security specialists.","Network security engineers and system administrators.","Application security professionals and software security testers.","Vulnerability assessment specialists.","Security operations professionals seeking to understand offensive testing techniques.","Cloud security engineers and infrastructure security professionals.","Security consultants and cybersecurity assessors.","IT auditors involved in technical security assessments.","Security engineers responsible for vulnerability remediation.","Professionals seeking to strengthen their technical cybersecurity assessment capabilities."]},{"title":"How KOMBAN Prepares You","items":["Structured Learning: Learn concepts step by step, from fundamentals to practical application.","Exam Preparation: Prepare for the relevant certification exam with focused learning and practice.","Real-World Examples: Understand concepts through practical project examples and real-life scenarios.","Technology & Tools Coverage: Get familiar with relevant technologies, tools, and their applications.","Practical Application: Connect what you learn to real workplace tasks and challenges.","Career-Relevant Skills: Build knowledge you can apply in your role and future career."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=Certified+Security+Penetration+Tester#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/certified-security-penetration-tester.jpg",
      alt: "Certified Security Penetration Tester course banner",
    },
  },
  {
    slug: "cobit-5-foundation",
    eyebrow: "Governance, Risk and Compliance",
    title: "COBIT 5 Foundation",
    homeTeaser: "COBIT 5 Foundation introduces the fundamental principles and practices of IT governance and management, focusing on the COBIT 5 framework, governance principles, process models, enablers, risk management, and business-IT alignment. It provides a foundational understanding of how organizations can optimize IT resources, manage risks, improve performance, and ensure that technology investments support business objectives.",
    heroHeadline: "Build a Strong Foundation in IT Governance and Management",
    heroSubline: "Develop a comprehensive understanding of the COBIT 5 framework through structured, exam-focused training that covers governance principles, process models, enablers, performance measurement, and the alignment of IT with business goals. Gain the knowledge needed to understand and apply COBIT 5 concepts in organizational environments.",
    overview: ["COBIT 5 Foundation provides an introduction to the COBIT 5 framework, developed by ISACA to help organizations establish effective governance and management of enterprise IT. The course explains how businesses can align IT objectives with organizational goals, optimize technology investments, manage IT-related risks, and improve the value delivered through information and technology.","The course covers the five principles of COBIT 5, the governance and management framework, process reference models, enablers, and performance measurement. It also introduces the relationship between business requirements, IT processes, organizational resources, and risk management.","Whether you are beginning your journey in IT governance or looking to formalize your existing knowledge, this course provides a structured foundation for understanding how COBIT 5 supports effective decision-making, accountability, compliance, and continuous improvement."],
    sections: [{"title":"What You Will Learn","items":["The fundamentals of COBIT 5 and its role in enterprise IT governance and management.","The five principles of COBIT 5 and how they support business-IT alignment.","The difference between governance and management in an enterprise environment.","The COBIT 5 process reference model and its governance and management processes.","The seven enablers of COBIT 5 and their contribution to organizational performance.","How COBIT 5 supports stakeholder needs, business value creation, and IT resource optimization.","The fundamentals of risk management, compliance, and information security within IT governance.","How process capability and performance measurement support governance improvement.","How to apply COBIT 5 concepts to workplace scenarios and prepare for relevant course assessments."]},{"title":"Why Take This Certification","items":["Globally Recognized Framework: Develop knowledge of an established IT governance framework used across industries.","Strong Foundation: Understand governance principles, processes, enablers, and performance measurement.","Business-IT Alignment: Learn how IT activities can support organizational objectives and stakeholder expectations.","Risk and Compliance Awareness: Build foundational knowledge of IT-related risks, controls, and accountability.","Career Development: Strengthen your knowledge for roles in IT governance, IT service management, risk, compliance, and audit.","Further Learning Opportunities: Establish a foundation for additional IT governance and management training."]},{"title":"Who Should Attend","items":["IT professionals seeking foundational knowledge of IT governance.","IT managers and service management professionals.","Aspiring IT governance and risk management practitioners.","IT auditors and compliance professionals.","Information security and cybersecurity professionals.","Project managers and IT project coordinators.","Business analysts and technology consultants.","Professionals involved in IT controls, risk assessment, and regulatory compliance.","Individuals seeking to understand the COBIT 5 framework and its organizational applications."]},{"title":"How KOMBAN Prepares You","items":["Structured training sessions covering the key concepts and principles of COBIT 5.","Clear explanations of governance, management, processes, and framework enablers.","Practical examples illustrating business-IT alignment and IT governance challenges.","Interactive discussions on risk management, controls, accountability, and performance improvement.","Practice questions and mock assessments to strengthen conceptual understanding.","Guidance on relevant course assessments and applicable certification requirements.","Post-course guidance on further learning in IT governance, risk management, audit, and compliance."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=COBIT+5+Foundation#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/cobit-5-foundation.jpg",
      alt: "COBIT 5 Foundation course banner",
    },
  },
  {
    slug: "cobit-5-assessor",
    eyebrow: "Governance, Risk and Compliance",
    title: "COBIT 5 Assessor",
    homeTeaser: "COBIT 5 Assessor focuses on evaluating IT process capability using the COBIT 5 Process Assessment Model (PAM). The course develops an understanding of assessment principles, process capability indicators, evidence collection, process evaluation, and the identification of improvement opportunities. It helps professionals understand how structured process assessments can support governance effectiveness, process improvement, and better IT performance.",
    heroHeadline: "Develop Expertise in IT Process Capability Assessment",
    heroSubline: "Build your understanding of process assessment using the COBIT 5 framework. This specialized training explores the COBIT 5 Process Assessment Model, assessment planning, evidence-based evaluation, capability rating, and process improvement recommendations to help you understand how organizations assess and strengthen their IT governance and management processes.",
    overview: ["COBIT 5 Assessor training focuses on the systematic assessment of IT process capability using the COBIT 5 Process Assessment Model (PAM). It introduces the concepts and methods used to determine how effectively organizational processes are implemented, managed, and improved in accordance with defined requirements.","The course explores assessment scope, process reference models, process attributes, capability indicators, evidence gathering, and capability rating. Participants develop an understanding of how assessors examine process practices and work products to evaluate process performance and identify areas requiring improvement.","Through structured examples and practical assessment scenarios, learners explore how process capability assessments can support IT governance, internal controls, risk management, compliance, and continuous improvement. The course is particularly relevant to professionals involved in IT audit, governance, process assessment, and organizational improvement initiatives."],
    sections: [{"title":"What You Will Learn","items":["The fundamentals and purpose of the COBIT 5 Process Assessment Model.","The relationship between COBIT 5 processes and process capability assessment.","The principles and structure of a systematic process assessment.","How to define assessment scope and identify the processes to be evaluated.","The role of process capability indicators, process attributes, and assessment evidence.","How to collect and evaluate evidence from process practices and work products.","How to understand capability levels and process attribute ratings.","How to identify process strengths, weaknesses, gaps, and improvement opportunities.","How to interpret assessment findings and communicate results to relevant stakeholders.","How process assessments can support governance improvement, risk management, and compliance objectives."]},{"title":"Why Take This Certification","items":["Specialized Assessment Knowledge: Develop an understanding of structured IT process capability assessment.","Process Improvement: Learn how assessment findings can identify gaps and support targeted improvement initiatives.","Governance Effectiveness: Understand how process assessments contribute to stronger IT governance and management.","Evidence-Based Evaluation: Build knowledge of assessment evidence, process attributes, and capability ratings.","Audit and Compliance Relevance: Strengthen foundational knowledge relevant to IT audit, controls, governance, and assurance activities.","Professional Development: Expand your understanding of IT process assessment and continuous improvement practices."]},{"title":"Who Should Attend","items":["IT auditors and assurance professionals.","IT governance and risk management practitioners.","Process improvement specialists.","IT quality management professionals.","Compliance and internal control professionals.","IT service management practitioners.","Consultants involved in governance and process assessment projects.","Professionals responsible for evaluating IT process effectiveness.","Individuals with foundational COBIT 5 knowledge seeking specialized assessment training."]},{"title":"How KOMBAN Prepares You","items":["Structured sessions explaining the COBIT 5 Process Assessment Model and its assessment concepts.","Clear explanations of process capability levels, attributes, and assessment indicators.","Practical scenarios covering assessment planning, evidence collection, and evaluation.","Guided exercises on interpreting process assessment findings and identifying gaps.","Discussions on process improvement, governance effectiveness, and stakeholder reporting.","Practice questions and assessment exercises to reinforce learning.","Guidance on relevant course assessments and available professional development pathways."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=COBIT+5+Assessor#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/cobit-5-assessor.jpg",
      alt: "COBIT 5 Assessor course banner",
    },
  },
  {
    slug: "cobit-5-implementation",
    eyebrow: "Governance, Risk and Compliance",
    title: "COBIT 5 Implementation",
    homeTeaser: "COBIT 5 Implementation explores how organizations can apply the COBIT 5 framework to establish, improve, and sustain effective IT governance and management. The course covers implementation planning, stakeholder engagement, business drivers, current-state assessment, target-state definition, improvement initiatives, and performance monitoring. It provides practical guidance for professionals seeking to align IT governance improvements with organizational objectives and deliver measurable business value.",
    heroHeadline: "Transform IT Governance Through Practical COBIT 5 Implementation",
    heroSubline: "Learn how to translate COBIT 5 principles into actionable governance and management improvements. This implementation-focused training explores the implementation lifecycle, organizational readiness, gap analysis, improvement planning, change management, and performance monitoring, helping professionals understand how to establish and sustain effective IT governance practices.",
    overview: ["COBIT 5 Implementation provides a practical understanding of how organizations can introduce, apply, and integrate the COBIT 5 framework into their IT governance and management environments. It focuses on translating governance objectives into structured improvement initiatives that address organizational needs, business priorities, IT-related risks, and performance expectations.","The course explores the COBIT 5 implementation lifecycle, including identifying business drivers, establishing the appropriate implementation environment, assessing current governance practices, defining desired outcomes, planning improvements, implementing changes, and monitoring results.","Participants also learn about stakeholder engagement, organizational change management, implementation challenges, and the importance of maintaining improvement momentum. The course helps professionals understand how to approach governance improvement as a structured and continuous process rather than a one-time initiative.","Whether you are involved in IT governance, risk management, compliance, consulting, or enterprise technology management, this course provides a practical foundation for understanding how COBIT 5 can be implemented to improve accountability, optimize IT resources, manage risk, and support business objectives."],
    sections: [{"title":"What You Will Learn","items":["The purpose, principles, and benefits of implementing COBIT 5 in an organization.","The COBIT 5 implementation lifecycle and its key phases.","How to identify business drivers, governance challenges, and improvement opportunities.","How to assess the current state of IT governance and management practices.","How to define target states and establish realistic improvement objectives.","How to identify gaps between existing practices and desired governance outcomes.","How to prioritize implementation initiatives based on business needs, risks, and available resources.","The importance of stakeholder engagement, leadership support, communication, and organizational change management.","How to develop implementation roadmaps and support the execution of governance improvement initiatives.","How to monitor implementation progress, measure outcomes, and sustain continuous improvement."]},{"title":"Why Take This Certification","items":["Practical Implementation Knowledge: Understand how to translate COBIT 5 concepts into governance improvement initiatives.","Structured Improvement Approach: Learn the key stages involved in planning, executing, and sustaining governance changes.","Business Alignment: Understand how implementation initiatives can support strategic objectives and stakeholder expectations.","Risk and Control Improvement: Develop knowledge of how governance improvements can strengthen IT risk management and accountability.","Change Management Awareness: Explore the importance of stakeholder participation, communication, and organizational readiness.","Career Development: Build relevant knowledge for IT governance, consulting, risk management, compliance, and technology management roles.","Continuous Improvement: Understand how to evaluate outcomes and maintain progress after implementation."]},{"title":"Who Should Attend","items":["IT managers and IT governance professionals.","Enterprise IT and technology management professionals.","IT governance, risk, and compliance practitioners.","Project managers and program managers involved in governance initiatives.","IT consultants and governance implementation specialists.","Internal auditors and IT control professionals.","Information security and risk management professionals.","Business leaders responsible for IT strategy and governance improvement.","Professionals involved in organizational change and process improvement.","Individuals with foundational COBIT knowledge seeking to understand governance implementation."]},{"title":"How KOMBAN Prepares You","items":["Structured training sessions covering the COBIT 5 implementation lifecycle.","Clear explanations of business drivers, governance gaps, target states, and improvement planning.","Practical examples demonstrating how organizations approach IT governance improvement.","Interactive discussions on implementation challenges, stakeholder engagement, and organizational change.","Guided exercises on prioritizing improvement initiatives and developing implementation roadmaps.","Practice questions and scenario-based activities to reinforce understanding."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=COBIT+5+Implementation#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/cobit-5-implementation.jpg",
      alt: "COBIT 5 Implementation course banner",
    },
  },
  {
    slug: "six-sigma-yellow-belt-iassc",
    eyebrow: "Six Sigma and Quality",
    title: "Six Sigma Yellow Belt – IASSC",
    homeTeaser: "Six Sigma Yellow Belt introduces the fundamental principles and tools of Six Sigma, focusing on process improvement, quality management, waste reduction, and problem-solving techniques. The course provides an understanding of the DMAIC methodology (Define, Measure, Analyze, Improve, and Control), basic statistical concepts, and the role of team members in supporting continuous improvement initiatives. It helps professionals develop foundational skills to contribute to quality improvement projects and enhance operational efficiency.",
    heroHeadline: "Build a Strong Foundation in Six Sigma and Quality Improvement",
    heroSubline: "Develop essential knowledge of Six Sigma methodologies through structured, exam-focused training covering the DMAIC framework, process analysis, quality tools, and waste reduction techniques. Gain the foundational skills needed to participate in process improvement initiatives, support project teams, and contribute to operational excellence.",
    overview: ["Six Sigma Yellow Belt provides a foundational understanding of Six Sigma principles and their application in improving business processes, product quality, and operational performance. The course introduces a structured, data-driven approach to identifying process problems, reducing defects, minimizing waste, and improving consistency.","Participants learn the DMAIC methodology, basic quality management concepts, process mapping, root cause analysis, and fundamental statistical tools. The course also explains how Yellow Belt professionals contribute to improvement projects by supporting data collection, identifying inefficiencies, and collaborating with Green Belt and Black Belt practitioners.","Whether you are new to quality management or looking to strengthen your problem-solving skills, this course provides a practical introduction to continuous improvement and the role of Six Sigma in achieving measurable business results."],
    sections: [{"title":"What You Will Learn","items":["The fundamentals of Six Sigma, including its principles, benefits, and applications.","The DMAIC methodology and its role in structured process improvement.","The basics of process mapping, process analysis, and identifying inefficiencies.","How to recognize defects, variation, waste, and opportunities for improvement.","Fundamental quality tools, including check sheets, Pareto charts, and cause-and-effect diagrams.","The basics of root cause analysis and data-driven problem-solving.","Introductory statistical concepts used in quality and process improvement.","The role of Yellow Belt professionals in supporting Six Sigma projects and improvement teams.","How to contribute to continuous improvement, customer satisfaction, and operational efficiency.","How to prepare for the relevant IASSC-aligned Six Sigma Yellow Belt assessment."]},{"title":"Why Take This Certification","items":["Recognized Certification Pathway: Build foundational knowledge aligned with the IASSC Six Sigma Yellow Belt Body of Knowledge.","Strong Foundation: Understand core Six Sigma concepts, DMAIC, and basic quality improvement tools.","Practical Problem-Solving: Develop skills to identify process inefficiencies and support corrective actions.","Operational Excellence: Learn how reducing defects and waste can improve quality and productivity.","Career Development: Strengthen your profile for entry-level quality, operations, process support, and improvement-related roles.","Progression Opportunities: Establish a foundation for further learning in Six Sigma Green Belt and other quality management disciplines."]},{"title":"Who Should Attend","items":["Professionals beginning their Six Sigma journey.","Quality assurance and quality control professionals.","Production and manufacturing personnel.","Operations and process support professionals.","Project coordinators and team members.","Business analysts and process improvement beginners.","Customer service and administrative professionals interested in quality improvement.","Team leaders and supervisors involved in operational performance.","Professionals seeking foundational knowledge of continuous improvement."]},{"title":"How KOMBAN Prepares You","items":["Structured training sessions covering the Six Sigma Yellow Belt Body of Knowledge.","Clear explanations of DMAIC, quality concepts, and fundamental improvement tools.","Practical examples demonstrating process inefficiencies and defect reduction.","Interactive discussions on problem-solving and continuous improvement.","Practice questions and mock assessments to strengthen exam readiness.","Guidance on the applicable IASSC certification examination requirements.","Post-course guidance on progressing to Six Sigma Green Belt and advanced quality improvement training."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=Six+Sigma+Yellow+Belt+%E2%80%93+IASSC#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/six-sigma-yellow-belt-iassc.jpg",
      alt: "Six Sigma Yellow Belt – IASSC course banner",
    },
  },
  {
    slug: "six-sigma-green-belt-iassc",
    eyebrow: "Six Sigma and Quality",
    title: "Six Sigma Green Belt – IASSC",
    homeTeaser: "Six Sigma Green Belt develops practical knowledge of data-driven process improvement, focusing on the DMAIC methodology, statistical analysis, process capability, root cause identification, and quality management tools. The course prepares professionals to analyze process performance, identify improvement opportunities, support or lead improvement projects, and contribute to measurable business outcomes. It provides a structured understanding of Six Sigma techniques aligned with the IASSC Green Belt Body of Knowledge.",
    heroHeadline: "Advance Your Process Improvement Skills with Six Sigma Green Belt",
    heroSubline: "Build the skills to analyze business processes, identify root causes, and implement measurable improvements through structured Six Sigma training. Explore DMAIC, statistical methods, process capability, hypothesis testing, and quality improvement tools to strengthen your ability to support and lead data-driven improvement initiatives.",
    overview: ["Six Sigma Green Belt provides an intermediate understanding of Six Sigma methodologies and their application to improving process performance, reducing variation, and enhancing product and service quality. The course builds on foundational quality concepts and introduces analytical techniques that help professionals make informed decisions based on process data.","The curriculum covers the five phases of DMAIC: Define, Measure, Analyze, Improve, and Control. Participants explore project definition, process measurement, statistical analysis, root cause investigation, solution development, and the establishment of controls to sustain improvements.","The course also introduces topics such as measurement system analysis, process capability, hypothesis testing, correlation and regression, and statistical process control. These techniques help professionals identify the causes of performance gaps, evaluate potential solutions, and monitor the effectiveness of improvement initiatives.","Whether you are working in quality management, manufacturing, operations, project management, or business process improvement, this course provides practical knowledge to support continuous improvement and operational excellence."],
    sections: [{"title":"What You Will Learn","items":["The principles, objectives, and applications of Six Sigma and the DMAIC methodology.","How to define improvement projects, identify customer requirements, and establish project objectives.","Techniques for process mapping, data collection, measurement planning, and baseline performance assessment.","How to evaluate process variation, measurement systems, and process capability.","Statistical concepts, probability distributions, and hypothesis testing for process analysis.","How to identify root causes using data analysis and structured problem-solving techniques.","The application of correlation, regression, and other analytical tools to investigate process relationships.","How to generate, evaluate, and implement process improvement solutions.","Techniques for risk assessment, process control, and sustaining improvement results.","How to apply Six Sigma tools to workplace scenarios and prepare for the relevant IASSC Green Belt examination."]},{"title":"Why Take This Certification","items":["Industry-Relevant Knowledge: Develop knowledge aligned with the IASSC Certified Lean Six Sigma Green Belt Body of Knowledge.","Data-Driven Decision-Making: Learn to use statistical methods and process data to identify improvement opportunities.","Project Contribution and Leadership: Build skills to support or lead appropriately scoped process improvement initiatives.","Quality and Efficiency: Understand how to reduce defects, variation, and waste while improving performance.","Career Advancement: Strengthen your profile for quality engineering, process improvement, operations, and business excellence roles.","Continuous Improvement Expertise: Develop practical knowledge applicable across manufacturing, healthcare, IT, finance, and service industries."]},{"title":"Who Should Attend","items":["Quality assurance and quality control professionals.","Process improvement and operational excellence practitioners.","Manufacturing and production engineers.","Operations managers and supervisors.","Project managers and business analysts.","Industrial and process engineers.","Supply chain and logistics professionals.","Professionals involved in performance measurement and data analysis.","Yellow Belt holders seeking to advance their Six Sigma knowledge.","Professionals preparing for the IASSC Certified Lean Six Sigma Green Belt examination."]},{"title":"How KOMBAN Prepares You","items":["Structured training sessions covering the Green Belt Body of Knowledge and DMAIC methodology.","Clear explanations of statistical techniques, process capability, and quality improvement tools.","Practical case studies illustrating process analysis and root cause identification.","Guided exercises involving data interpretation, hypothesis testing, and process improvement.","Interactive discussions on project selection, solution implementation, and control planning.","Practice questions and mock assessments to build examination confidence.","Guidance on the applicable IASSC examination requirements and further professional development in Lean Six Sigma."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=Six+Sigma+Green+Belt+%E2%80%93+IASSC#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/six-sigma-green-belt-iassc.jpg",
      alt: "Six Sigma Green Belt – IASSC course banner",
    },
  },
  {
    slug: "six-sigma-black-belt-iassc",
    eyebrow: "Six Sigma and Quality",
    title: "Six Sigma Black Belt – IASSC",
    homeTeaser: "Six Sigma Black Belt develops advanced expertise in process improvement, statistical analysis, project leadership, and organizational performance management. The course covers advanced DMAIC applications, design of experiments, regression analysis, statistical process control, process optimization, and Lean Six Sigma principles. It equips professionals with the knowledge to lead complex improvement projects, reduce process variation, improve quality, and deliver sustainable business results.",
    heroHeadline: "Master Advanced Six Sigma Techniques and Lead Process Improvement",
    heroSubline: "Develop advanced analytical and project leadership skills through comprehensive Six Sigma Black Belt training. Explore statistical methods, design of experiments, process optimization, risk analysis, and performance control to strengthen your ability to lead complex improvement initiatives and drive measurable organizational results.",
    overview: ["Six Sigma Black Belt provides advanced knowledge of Six Sigma methodologies and their application to complex process improvement and business performance challenges. The course focuses on using statistical analysis, structured problem-solving, and project leadership to reduce defects, minimize process variation, improve operational efficiency, and achieve sustainable quality outcomes.","The curriculum covers the DMAIC framework in depth, including advanced measurement techniques, statistical inference, regression analysis, design of experiments, process optimization, and statistical process control. Participants also explore project management, risk assessment, change management, and the methods used to evaluate and sustain process improvements.","Black Belt professionals are equipped to lead improvement projects, work with cross-functional teams, interpret complex data, and support organizational initiatives focused on quality, productivity, and customer satisfaction. The course also emphasizes translating analytical findings into practical recommendations and measurable business benefits.","Whether you are an experienced quality professional, process improvement specialist, engineer, or operations leader, this course provides advanced knowledge for leading structured improvement initiatives across a wide range of industries."],
    sections: [{"title":"What You Will Learn","items":["Advanced Six Sigma principles, Lean concepts, and the application of DMAIC to complex business problems.","How to define strategic improvement projects, establish project goals, and align initiatives with business objectives.","Advanced measurement techniques, measurement system analysis, and process capability assessment.","Statistical inference, hypothesis testing, and analytical methods for identifying significant process factors.","Regression analysis and other statistical techniques for understanding relationships between process variables.","Design of experiments (DOE) and methods for optimizing process performance.","Root cause analysis, failure mode and effects analysis (FMEA), and structured risk assessment.","How to develop, evaluate, and validate process improvement solutions.","Statistical process control, control plans, and methods for sustaining long-term improvement.","Project leadership, stakeholder engagement, team facilitation, and change management techniques.","How to evaluate project performance, quantify business benefits, and communicate improvement results.","How to apply advanced Six Sigma concepts to workplace scenarios and prepare for the relevant IASSC Black Belt examination."]},{"title":"Why Take This Certification","items":["Advanced Professional Knowledge: Develop expertise aligned with the IASSC Certified Lean Six Sigma Black Belt Body of Knowledge.","Complex Problem-Solving: Strengthen your ability to analyze complex processes and address challenging quality issues.","Project Leadership: Build the knowledge needed to lead cross-functional improvement teams and major process improvement initiatives.","Statistical Expertise: Expand your understanding of advanced analytical methods, experimental design, and process optimization.","Business Impact: Learn how structured improvement projects can reduce costs, improve productivity, and enhance customer satisfaction.","Career Advancement: Strengthen your professional profile for senior quality, operational excellence, process improvement, and continuous improvement leadership roles.","Sustainable Performance: Develop knowledge of process control and continuous improvement practices that help organizations maintain results."]},{"title":"Who Should Attend","items":["Experienced Six Sigma Green Belt professionals.","Quality managers and quality engineering professionals.","Senior process improvement and operational excellence specialists.","Manufacturing, industrial, and process engineers.","Operations managers and business performance leaders.","Project and program managers responsible for complex improvement initiatives.","Data analysts and professionals involved in statistical process analysis.","Supply chain, logistics, and production management professionals.","Consultants supporting Lean Six Sigma and business transformation projects.","Professionals preparing for the IASSC Certified Lean Six Sigma Black Belt examination."]},{"title":"How KOMBAN Prepares You","items":["Structured training sessions covering advanced Six Sigma concepts and the Black Belt Body of Knowledge.","Detailed explanations of statistical analysis, regression, design of experiments, and process optimization.","Practical case studies involving complex process challenges and improvement opportunities.","Guided exercises on data interpretation, root cause analysis, and solution validation.","Interactive discussions on project leadership, stakeholder engagement, risk management, and change implementation.","Practice questions and mock assessments to strengthen examination readiness.","Guidance on applicable IASSC examination requirements and continued professional development in Lean Six Sigma."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=Six+Sigma+Black+Belt+%E2%80%93+IASSC#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/six-sigma-black-belt-iassc.jpg",
      alt: "Six Sigma Black Belt – IASSC course banner",
    },
  },
  {
    slug: "machine-learning",
    eyebrow: "Data Science and AI",
    title: "Machine Learning",
    homeTeaser: "Machine Learning\nMachine Learning introduces the fundamental concepts and techniques that enable computers to learn from data and make predictions or decisions. The course covers supervised and unsupervised learning, regression, classification, clustering, model evaluation, and data preprocessing. It provides a foundation for understanding how machine learning algorithms identify patterns, automate analytical tasks, and support data-driven decision-making across industries.",
    heroHeadline: "Build Intelligent Solutions with Machine Learning",
    heroSubline: "Develop a strong foundation in machine learning through structured training covering essential algorithms, data preparation, model development, and performance evaluation. Gain the knowledge needed to understand how machine learning models identify patterns, generate predictions, and solve practical business problems using data-driven techniques.",
    overview: ["Machine Learning is a branch of artificial intelligence that enables computer systems to learn from data, recognize patterns, and make predictions or decisions without being explicitly programmed for every task. The course introduces the core principles of machine learning and explains how algorithms can be used to solve problems involving prediction, classification, clustering, and pattern recognition.","The curriculum covers supervised and unsupervised learning, data preprocessing, feature selection, model training, model evaluation, and algorithm selection. Participants explore how machine learning techniques are applied to real-world challenges such as customer segmentation, demand forecasting, fraud detection, recommendation systems, and predictive analytics.","The course also introduces important concepts such as overfitting, underfitting, model validation, and performance metrics. Through practical examples and hands-on exercises, learners develop an understanding of the machine learning workflow, from preparing datasets to evaluating model performance.","Whether you are beginning your journey in artificial intelligence or looking to expand your analytical skills, this course provides a foundation for understanding machine learning concepts and their applications across different industries."],
    sections: [{"title":"What You Will Learn","items":["The fundamentals of machine learning, its key concepts, and real-world applications.","The differences between supervised, unsupervised, and other machine learning approaches.","How to collect, clean, preprocess, and prepare data for model development.","The fundamentals of regression and classification algorithms.","How clustering techniques can be used to identify patterns and group similar data points.","The importance of feature selection, feature engineering, and data quality.","How to train, validate, and evaluate machine learning models.","The concepts of overfitting, underfitting, bias, variance, and model generalization.","How to select suitable evaluation metrics for different machine learning problems.","How to apply machine learning concepts to practical scenarios involving prediction and data analysis.","The fundamentals of implementing machine learning workflows using appropriate tools and programming libraries."]},{"title":"Why Take This Certification","items":["In-Demand Skills: Develop foundational knowledge in a growing field of artificial intelligence and data-driven technology.","Strong Technical Foundation: Understand machine learning algorithms, model development, and evaluation techniques.","Practical Problem-Solving: Learn how to approach real-world problems using data and predictive models.","Cross-Industry Applications: Explore applications in finance, healthcare, retail, manufacturing, technology, and other sectors.","Career Development: Build relevant knowledge for aspiring machine learning practitioners, data analysts, and AI professionals.","Further Learning Opportunities: Establish a foundation for advanced studies in artificial intelligence, deep learning, and data science."]},{"title":"Who Should Attend","items":["Students and graduates interested in artificial intelligence.","Aspiring machine learning engineers.","Data analysts and business analysts.","Data science beginners.","Software developers seeking to expand their AI skills.","IT professionals interested in predictive analytics.","Engineers and technical professionals working with data.","Professionals involved in automation and business intelligence.","Researchers and analysts interested in computational methods.","Individuals seeking foundational knowledge of machine learning algorithms."]},{"title":"How KOMBAN Prepares You","items":["Structured training sessions covering machine learning fundamentals and essential algorithms.","Clear explanations of supervised learning, unsupervised learning, and model evaluation.","Practical examples demonstrating how machine learning solves real-world problems.","Hands-on exercises involving data preparation, algorithm selection, and model development.","Interactive discussions on model performance, data quality, and common implementation challenges.","Practice exercises and assessments to reinforce conceptual understanding.","Guidance on further learning in machine learning, artificial intelligence, and advanced data analytics."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=Machine+Learning#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/machine-learning.jpg",
      alt: "Machine Learning course banner",
    },
  },
  {
    slug: "data-science",
    eyebrow: "Data Science and AI",
    title: "Data Science",
    homeTeaser: "Data Science\nData Science introduces the methods and techniques used to extract meaningful insights from structured and unstructured data. The course covers data collection, data cleaning, exploratory data analysis, statistical concepts, data visualization, predictive analytics, and interpretation of results. It provides a foundation for understanding how data science supports business decision-making, identifies trends, solves complex problems, and transforms raw data into actionable insights.",
    heroHeadline: "Turn Data into Insights with Data Science",
    heroSubline: "Develop a strong foundation in data science through structured training covering data analysis, statistics, data visualization, exploratory analysis, and predictive techniques. Gain the knowledge needed to interpret complex datasets, identify meaningful patterns, communicate findings, and support data-driven decisions in real-world business environments.",
    overview: ["Data Science is an interdisciplinary field that combines statistics, analytical methods, programming, and domain knowledge to extract meaningful insights from data. It helps organizations understand historical performance, identify emerging trends, investigate business challenges, and make informed decisions using evidence-based analysis.","The course introduces the data science lifecycle, including data collection, cleaning, transformation, exploratory data analysis, statistical interpretation, visualization, and insight generation. Participants learn how to work with different types of datasets, identify data quality issues, explore relationships between variables, and communicate analytical findings effectively.","The curriculum also introduces the fundamentals of predictive analytics and machine learning, explaining how analytical models can be used to identify patterns and support forecasting. Through practical examples and case studies, learners develop an understanding of how data science is applied in industries such as finance, healthcare, retail, manufacturing, marketing, and technology.","Whether you are starting your journey in analytics or looking to strengthen your data-driven decision-making skills, this course provides a foundation for understanding the tools, techniques, and processes used in modern data science."],
    sections: [{"title":"What You Will Learn","items":["The fundamentals of data science, its applications, and the data science lifecycle.","The differences between data science, data analytics, business intelligence, and machine learning.","How to collect, organize, clean, and prepare datasets for analysis.","Fundamental statistical concepts, including measures of central tendency, dispersion, and probability.","How to perform exploratory data analysis to identify patterns, trends, relationships, and anomalies.","Techniques for data transformation, handling missing values, and improving data quality.","How to create meaningful charts, graphs, and visual representations of data.","The fundamentals of correlation, regression, and predictive analytics.","How machine learning supports data science workflows and analytical problem-solving.","How to interpret analytical findings and communicate insights to stakeholders.","How to approach practical business problems using data-driven methods and structured analysis."]},{"title":"Why Take This Certification","items":["Data-Driven Decision-Making: Develop the ability to analyze information and support informed business decisions.","Strong Analytical Foundation: Understand statistics, data preparation, visualization, and exploratory analysis.","Practical Problem-Solving: Learn how to investigate business challenges using data and analytical techniques.","Cross-Industry Applications: Explore how data science contributes to finance, healthcare, retail, manufacturing, and technology.","Career Development: Build relevant knowledge for aspiring data scientists, data analysts, business analysts, and analytics professionals.","Future-Ready Skills: Establish a foundation for further learning in machine learning, artificial intelligence, and advanced analytics."]},{"title":"Who Should Attend","items":["Students and graduates interested in data science and analytics.","Aspiring data scientists and data analysts.","Business analysts and reporting professionals.","IT professionals seeking to develop analytical skills.","Software developers interested in data-driven applications.","Professionals working in business intelligence and decision support.","Finance, marketing, and operations professionals who work with data.","Engineers and researchers interested in statistical analysis.","Professionals seeking to improve data interpretation and visualization skills.","Individuals planning to pursue careers in analytics and data science."]},{"title":"How KOMBAN Prepares You","items":["Structured training sessions covering data science fundamentals and analytical workflows.","Clear explanations of statistics, data preparation, exploratory analysis, and visualization.","Practical examples demonstrating how data science addresses real-world business problems.","Hands-on exercises involving data cleaning, analysis, interpretation, and insight generation.","Interactive discussions on data quality, analytical reasoning, and communicating findings.","Practice exercises and assessments to reinforce conceptual understanding.","Guidance on further learning in Python, machine learning, advanced analytics, and related data science disciplines."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=Data+Science#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/data-science.jpg",
      alt: "Data Science course banner",
    },
  },
  {
    slug: "data-science-with-python",
    eyebrow: "Data Science and AI",
    title: "Data Science with Python",
    homeTeaser: "Data Science with Python\nData Science with Python introduces the practical application of Python programming for data analysis, visualization, statistical exploration, and predictive modeling. The course covers Python fundamentals, NumPy, Pandas, data cleaning, exploratory data analysis, data visualization, and introductory machine learning techniques. It provides hands-on knowledge to transform raw datasets into meaningful insights and develop data-driven solutions for real-world business problems.",
    heroHeadline: "Master Data Analysis and Visualization with Python",
    heroSubline: "Develop practical data science skills using Python through structured training covering programming fundamentals, data manipulation, statistical analysis, visualization, and machine learning. Learn how to work with datasets, identify patterns, build analytical workflows, and communicate meaningful insights using widely adopted Python libraries.",
    overview: ["Data Science with Python combines data science principles with the flexibility of Python programming to help professionals analyze information, uncover patterns, and generate actionable insights. Python is widely used in data science because its libraries support data manipulation, statistical analysis, visualization, and machine learning within a unified workflow.","The course begins with Python programming fundamentals and progresses to working with data using libraries such as NumPy and Pandas. Participants learn how to import datasets, clean and transform information, handle missing values, perform exploratory data analysis, and summarize findings through meaningful visualizations.","The curriculum also introduces statistical analysis, correlation, regression, and fundamental machine learning techniques using suitable Python libraries. Through practical exercises and real-world datasets, learners gain experience in developing analytical workflows and interpreting results to support business decisions.","Whether you are a beginner looking to enter the data science field or a professional seeking to strengthen your technical capabilities, this course provides practical knowledge of using Python to solve data-related problems across different industries."],
    sections: [{"title":"What You Will Learn","items":["The fundamentals of Python programming, including variables, data types, control structures, functions, and data structures.","How to work with Python libraries commonly used in data science, including NumPy and Pandas.","Techniques for importing, cleaning, transforming, and organizing datasets.","How to handle missing values, duplicate records, inconsistent data, and common data quality issues.","How to use NumPy for numerical computations and array-based operations.","How to manipulate, filter, aggregate, and analyze datasets using Pandas.","The fundamentals of descriptive statistics, probability, correlation, and regression.","How to perform exploratory data analysis to discover patterns, trends, and relationships.","How to create charts and visualizations using libraries such as Matplotlib and Seaborn.","The fundamentals of applying machine learning algorithms using scikit-learn.","How to prepare data, train models, and evaluate basic regression and classification tasks.","How to develop practical Python-based data analysis workflows and communicate analytical findings."]},{"title":"Why Take This Certification","items":["Practical Programming Skills: Learn how to use Python and its libraries to work with real-world datasets.","Data Analysis Expertise: Develop skills in data cleaning, transformation, statistical exploration, and interpretation.","Effective Visualization: Learn how to present analytical findings through clear and meaningful visualizations.","Introduction to Machine Learning: Understand how Python can be used to develop and evaluate basic predictive models.","Industry-Relevant Applications: Explore data science techniques applicable to finance, healthcare, retail, marketing, manufacturing, and technology.","Career Development: Build relevant skills for aspiring data scientists, Python data analysts, and business intelligence professionals.","Further Learning Opportunities: Establish a foundation for advanced machine learning, predictive analytics, and artificial intelligence."]},{"title":"Who Should Attend","items":["Students and graduates interested in data science and Python programming.","Aspiring data scientists and data analysts.","Beginners seeking practical skills in data analysis.","Business analysts and reporting professionals.","Software developers interested in data-driven applications.","IT professionals looking to expand their analytical capabilities.","Finance, marketing, and operations professionals working with datasets.","Engineers and researchers involved in data analysis and experimentation.","Professionals interested in machine learning and predictive analytics.","Individuals preparing for careers in Python-based analytics and data science."]},{"title":"How KOMBAN Prepares You","items":["Structured training sessions covering Python fundamentals and the data science workflow.","Clear explanations of NumPy, Pandas, data manipulation, and analytical techniques.","Hands-on exercises using Python to clean, transform, and analyze datasets.","Practical demonstrations of data visualization and exploratory data analysis.","Guided exercises involving statistical analysis and introductory machine learning.","Real-world case studies that connect technical concepts with business problems.","Practice exercises and assessments to strengthen practical understanding.","Guidance on further learning in advanced Python, machine learning, and data science."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=Data+Science+with+Python#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/data-science-with-python.jpg",
      alt: "Data Science with Python course banner",
    },
  },
  {
    slug: "deep-learning",
    eyebrow: "Data Science and AI",
    title: "Deep Learning",
    homeTeaser: "Deep Learning\nDeep Learning introduces advanced machine learning techniques that use artificial neural networks to learn complex patterns from large datasets. The course covers neural network fundamentals, deep learning architectures, backpropagation, convolutional neural networks (CNNs), recurrent neural networks (RNNs), and model training and evaluation. It provides a foundation for understanding how deep learning powers applications such as image recognition, speech processing, natural language processing, and intelligent automation.",
    heroHeadline: "Unlock Advanced AI Capabilities with Deep Learning",
    heroSubline: "Develop a strong understanding of deep learning through structured training covering neural networks, model architectures, training techniques, and practical AI applications. Learn how deep learning models process complex data, identify meaningful patterns, and support intelligent solutions across computer vision, language processing, and predictive analytics.",
    overview: ["Deep Learning is a specialized branch of machine learning that uses multi-layered artificial neural networks to learn representations and patterns from data. It enables computers to process complex information, including images, audio, text, and sequential data, supporting a wide range of modern artificial intelligence applications.","The course introduces the mathematical and computational foundations of deep learning, including neural network architecture, activation functions, loss functions, gradient descent, and backpropagation. Participants explore how models are trained, validated, and optimized to improve accuracy and generalization.","The curriculum also covers key deep learning architectures, including convolutional neural networks for image-related tasks and recurrent neural networks for sequential data. Depending on the training pathway, learners may also explore transformers, transfer learning, and modern deep learning frameworks such as TensorFlow and PyTorch.","Through practical examples and hands-on exercises, participants develop an understanding of how deep learning can be applied to image classification, speech recognition, natural language processing, and other data-intensive problems. The course provides a foundation for further learning in advanced machine learning and artificial intelligence."],
    sections: [{"title":"What You Will Learn","items":["The fundamentals of deep learning and its relationship to artificial intelligence and machine learning.","The structure and working principles of artificial neural networks.","The role of neurons, layers, activation functions, loss functions, and optimizers.","How backpropagation and gradient descent are used to train neural networks.","Techniques for preparing data and selecting suitable model architectures.","How to train, validate, evaluate, and optimize deep learning models.","The concepts of overfitting, regularization, dropout, and model generalization.","The fundamentals of convolutional neural networks for image processing and computer vision.","The principles of recurrent neural networks and their applications to sequential data.","An introduction to transformers and their role in modern AI applications.","How deep learning frameworks can be used to build and experiment with neural network models.","How to apply deep learning concepts to practical AI problems and evaluate model performance."]},{"title":"Why Take This Certification","items":["Advanced AI Knowledge: Develop a deeper understanding of neural networks and modern machine learning techniques.","Practical Technical Skills: Learn the concepts behind training, evaluating, and improving deep learning models.","Real-World Applications: Explore applications in computer vision, speech recognition, language processing, and intelligent automation.","Career Development: Build relevant knowledge for aspiring deep learning engineers, machine learning engineers, and AI practitioners.","Emerging Technologies: Establish a foundation for exploring generative AI, large language models, and advanced AI systems.","Further Learning Opportunities: Prepare for more specialized study in neural networks, computer vision, natural language processing, and AI research."]},{"title":"Who Should Attend","items":["Students and graduates interested in artificial intelligence.","Machine learning and data science professionals.","Aspiring deep learning engineers.","Software developers interested in AI applications.","Data analysts seeking to expand their machine learning knowledge.","Engineers and researchers working with complex datasets.","IT professionals exploring advanced AI technologies.","Professionals interested in computer vision and natural language processing.","Individuals with foundational Python and machine learning knowledge seeking to advance their skills."]},{"title":"How KOMBAN Prepares You","items":["Structured training sessions covering deep learning fundamentals and neural network architectures.","Clear explanations of model training, optimization, and performance evaluation.","Practical examples demonstrating deep learning applications in real-world scenarios.","Hands-on exercises involving neural network development and experimentation.","Guided activities covering data preparation, model selection, and evaluation techniques.","Interactive discussions on overfitting, generalization, and common model development challenges.","Practice exercises and assessments to reinforce technical understanding.","Guidance on further learning in advanced machine learning, generative AI, and specialized deep learning applications."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=Deep+Learning#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/deep-learning.jpg",
      alt: "Deep Learning course banner",
    },
  },
  {
    slug: "generative-ai",
    eyebrow: "Data Science and AI",
    title: "Generative AI",
    homeTeaser: "Generative AI\nGenerative AI introduces the technologies and techniques used to generate new content, including text, images, code, audio, and other forms of media. The course covers generative AI fundamentals, large language models (LLMs), prompt engineering, transformer architectures, AI-powered applications, and responsible AI practices. It provides a foundation for understanding how generative AI can automate tasks, enhance creativity, improve productivity, and support intelligent business solutions.",
    heroHeadline: "Unlock Innovation and Productivity with Generative AI",
    heroSubline: "Develop practical knowledge of generative AI through structured training covering large language models, prompt engineering, AI-powered content generation, and real-world applications. Learn how to interact effectively with generative AI tools, design useful prompts, explore AI-assisted workflows, and understand how organizations can apply these technologies responsibly.",
    overview: ["Generative AI is a branch of artificial intelligence that focuses on creating new content based on patterns learned from training data. It can generate text, images, code, audio, and other types of content, making it useful across industries for content creation, knowledge discovery, software development, customer support, and business process automation.","The course introduces the core concepts behind generative AI, including large language models, transformer-based architectures, tokens, embeddings, and the fundamentals of how generative models produce responses. Participants explore prompt engineering techniques to improve the relevance, clarity, and usefulness of AI-generated outputs.","The curriculum also introduces practical applications such as AI-assisted writing, summarization, information extraction, coding assistance, conversational systems, and content generation. Depending on the training pathway, learners may explore retrieval-augmented generation (RAG), AI application development, and the integration of generative AI models into business workflows.","Responsible AI is an important part of the learning experience, including understanding hallucinations, bias, privacy, security, and the importance of verifying AI-generated information. Through practical exercises and real-world scenarios, learners develop an understanding of how generative AI can be used effectively while recognizing its limitations.","Whether you are a business professional, developer, analyst, or technology enthusiast, this course provides a foundation for exploring generative AI tools and identifying opportunities to apply them in everyday work and organizational environments."],
    sections: [{"title":"What You Will Learn","items":["The fundamentals of generative AI and its relationship to artificial intelligence and machine learning.","The differences between traditional AI, predictive machine learning, and generative AI.","The basic concepts behind large language models and transformer architectures.","How prompts influence the quality, relevance, and structure of AI-generated outputs.","Prompt engineering techniques, including role-based prompting, contextual instructions, and structured outputs.","How generative AI can be used for text generation, summarization, content creation, and information extraction.","The applications of generative AI in coding assistance, customer support, research, and business productivity.","The fundamentals of embeddings, vector representations, and semantic search.","An introduction to retrieval-augmented generation (RAG) and how it connects language models with external information sources.","How to evaluate AI-generated outputs for accuracy, relevance, consistency, and usefulness.","The risks associated with hallucinations, bias, privacy, data security, and responsible AI adoption.","How to identify suitable generative AI use cases and apply these technologies to practical workplace challenges."]},{"title":"Why Take This Certification","items":["Emerging Technology Skills: Develop foundational knowledge of one of the major areas of modern artificial intelligence.","Productivity Enhancement: Learn how generative AI can support writing, research, summarization, analysis, and everyday tasks.","Practical AI Applications: Explore ways to incorporate AI tools into business processes and professional workflows.","Prompt Engineering Skills: Understand how to communicate with generative AI systems to obtain more useful outputs.","Business Innovation: Identify opportunities to improve efficiency, customer experiences, and knowledge management.","Responsible AI Awareness: Understand important considerations involving accuracy, privacy, security, and ethical use.","Further Learning Opportunities: Establish a foundation for advanced learning in LLM applications, RAG, AI agents, and generative AI development."]},{"title":"Who Should Attend","items":["Students and graduates interested in artificial intelligence.","Business professionals seeking to improve productivity using AI tools.","Software developers interested in AI-powered application development.","Data analysts and data science professionals.","Digital marketing, content creation, and communications professionals.","Business analysts and process improvement specialists.","IT professionals exploring generative AI technologies.","Project managers and team leaders interested in AI-enabled workflows.","Entrepreneurs and consultants exploring AI-based business solutions.","Professionals seeking to understand the capabilities, limitations, and responsible use of generative AI."]},{"title":"How KOMBAN Prepares You","items":["Structured training sessions covering generative AI concepts and practical applications.","Clear explanations of large language models, transformer concepts, and prompt engineering.","Practical demonstrations of AI-assisted writing, summarization, research, and content generation.","Hands-on exercises to develop and refine prompts for different professional scenarios.","Guided activities exploring generative AI use cases and AI-powered workflow improvements.","Introduction to RAG and other techniques for developing context-aware AI applications, where included in the course curriculum.","Interactive discussions on AI limitations, hallucinations, privacy, security, and responsible usage.","Practice exercises and assessments to reinforce understanding.","Guidance on further learning in advanced generative AI, LLM application development, and AI automation."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=Generative+AI#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/generative-ai.jpg",
      alt: "Generative AI course banner",
    },
  },
  {
    slug: "nextgen-ai-engineering",
    eyebrow: "Data Science and AI",
    title: "Nextgen AI Engineering Program",
    homeTeaser:
      "Nextgen AI Engineering is a hands-on professional programme that helps participants move beyond basic prompting and learn how to design, build, integrate and deploy intelligent AI agents. Delivered across 32 hours over 4 days, with weekend and weekday batches, the programme combines foundational concepts with guided Python-based labs, tool integration, memory and knowledge retrieval, multi-agent workflows, business process automation, security and deployment — culminating in a KOMBAN Group certificate of completion.",
    heroHeadline: "Build and deploy practical Agentic AI solutions for business transformation",
    heroSubline:
      "A 32-hour, 4-day instructor-led programme with weekend and weekday batches. Learn agent architecture, RAG, multi-agent systems and deployment through guided labs and a capstone project — with a KOMBAN Group course completion certificate.",
    overview: [
      "Looking to build practical skills in Agentic AI? KOMBAN’s Nextgen AI Engineering Program is a hands-on professional course designed to help participants move beyond basic prompting and learn how to design, build, integrate and deploy intelligent AI agents.",
      "Delivered across 32 hours over 4 days, with weekend and weekday batch options, the programme combines foundational concepts with guided Python-based labs, tool integration, memory and knowledge retrieval, multi-agent workflows, business process automation, security and deployment. Participants work towards building and demonstrating an end-to-end Agentic AI application through a capstone project.",
      "Agentic AI refers to AI systems designed to pursue goals by planning tasks, using tools, accessing information and taking actions with an appropriate level of autonomy. An AI agent typically combines a language model with instructions, tools, memory, planning and an execution process. Depending on the use case, multiple specialised agents can also collaborate, with each agent responsible for a particular role or task.",
      "The learning approach is designed around approximately 30% concepts and 70% practical implementation. Successful participants who meet the assessment requirements receive a KOMBAN Group Certificate of Completion. The programme does not include an external certification examination.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "Understand the foundations of Artificial Intelligence, Generative AI, Machine Learning, Deep Learning and Large Language Models (LLMs)",
          "Explain Agentic AI and distinguish AI agents from Generative AI tools and conventional AI assistants",
          "Design agent architectures using instructions, tools, memory, planning and actions",
          "Apply prompt engineering, context engineering, structured outputs, function calling and tool calling",
          "Use Python fundamentals, APIs and LLM APIs to develop AI agent applications",
          "Build agents using frameworks such as LangChain, LangGraph, OpenAI Agents SDK and CrewAI",
          "Implement short-term and long-term memory, embeddings, vector databases and Retrieval-Augmented Generation (RAG)",
          "Design multi-agent systems with role-based collaboration, supervisor and worker patterns, and task orchestration",
          "Integrate agents with external systems, enterprise applications, browser automation and Model Context Protocol (MCP)",
          "Identify business processes suitable for AI-agent-driven automation and evaluate business value",
          "Apply security, privacy, access control, human oversight, monitoring and responsible AI governance practices",
          "Deploy, test, monitor and demonstrate an end-to-end Agentic AI solution",
        ],
      },
      {
        title: "Course Syllabus",
        items: [
          "Module 1: Introduction to Generative AI — AI evolution, LLMs, tokens, embeddings and context windows",
          "Module 2: Understanding Agentic AI — agent characteristics, architecture and the execution loop",
          "Module 3: Prompt Engineering and AI Tools — context engineering, structured outputs and tool calling",
          "Module 4: Practical Workshop — build a basic AI assistant with search and structured responses",
          "Module 5: AI Agent Architecture — ReAct, task decomposition, tool selection and error handling",
          "Module 6: Programming for AI Agents — Python fundamentals, JSON, LLM APIs and API key management",
          "Module 7: Agent Development Frameworks — LangChain, LangGraph, OpenAI Agents SDK and CrewAI",
          "Module 8: Practical Workshop — build an AI research agent and structured research report",
          "Module 9: Memory and Knowledge Management — embeddings, vector databases and RAG",
          "Module 10: Multi-Agent Systems — collaboration, supervisor/worker patterns and orchestration",
          "Module 11: Advanced Agent Capabilities — human-in-the-loop, browser automation and MCP",
          "Module 12: Practical Workshop — multi-agent business research system",
          "Module 13: Business Process Automation Using AI Agents — workflows, ROI and enterprise integrations",
          "Module 14: Agent Security and Governance — privacy, access control, prompt injection and auditability",
          "Module 15: Deployment and Monitoring — FastAPI, Streamlit, logging, cost and token management",
          "Module 16: Capstone Project — design, develop and demonstrate an end-to-end Agentic AI application",
        ],
      },
      {
        title: "Who Should Attend",
        items: [
          "IT professionals and software developers interested in building AI-powered applications",
          "Working professionals across business functions who want to understand AI-agent-based workflows",
          "College students and fresh graduates seeking practical exposure to Generative AI and Agentic AI",
          "Managers and team leads exploring AI-enabled process improvement and automation",
          "Entrepreneurs and business owners interested in applying AI agents to business operations",
          "Technology, data and automation professionals looking to explore agent frameworks, RAG and multi-agent systems",
        ],
      },
      {
        title: "Eligibility and Prerequisites",
        items: [
          "No specific degree or educational qualification is required",
          "Previous experience with Python and programming knowledge is preferred",
          "Assessment is based on practical implementation and participation across the programme deliverables",
        ],
      },
      {
        title: "Duration and Delivery",
        items: [
          "32-hour professional training programme delivered over 4 days",
          "Weekend and weekday batch options available",
          "Instructor-led online training with meeting access after enrolment",
          "Classroom training in Chennai at OMR–Kazhipattur, or at the client office on request",
          "Hybrid delivery combining online and offline sessions subject to demand",
        ],
      },
      {
        title: "Why Choose KOMBAN",
        items: [
          "Practical learning approach with approximately 70% of the programme focused on guided labs and workshops",
          "Progressive project experience: AI assistant, research agent, multi-agent application and capstone",
          "End-to-end coverage from LLM foundations and agent architecture to integration, deployment and monitoring",
          "Relevant technology exposure: Python, LLM APIs, agent frameworks, vector databases, RAG, Streamlit and FastAPI",
          "Business-focused applications across customer support, HR, IT service management, research and sales",
          "Responsible implementation covering security, privacy, access controls, human oversight and governance",
          "KOMBAN Group Certificate of Completion for participants who successfully complete the programme",
        ],
      },
      {
        title: "Frequently Asked Questions",
        items: [
          "What is Agentic AI training? It teaches participants how to design, build and integrate AI agents that can use tools, retrieve information, plan tasks and execute workflows, including workshops and a capstone project.",
          "How long is the programme? 32 hours across 4 days, with weekend and weekday batches available.",
          "Is the programme hands-on? Yes — approximately 30% concepts and 70% practical learning.",
          "Do I need Python knowledge? Yes — Python and programming knowledge is preferred for this course.",
          "Which tools are covered? Python, OpenAI API / Agents SDK, LangChain, LangGraph, CrewAI, Chroma and vector databases, Streamlit and FastAPI, with exposure to MCP, browser automation and deployment.",
          "Will I build an AI agent? Yes — a basic assistant, research agent, multi-agent system and an end-to-end capstone application.",
          "Will I receive a certificate? Participants who successfully complete the programme and meet assessment requirements receive a KOMBAN Group Certificate of Completion. There is no external certification exam.",
          "What is the fee? Contact KOMBAN to confirm the current course fee and batch inclusions.",
        ],
      },
    ],
    primaryCta: {
      label: "Enquire Now",
      href: "/?program=Nextgen+AI+Engineering+Program#contact",
    },
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    durationLabel: "4 days · 32 hours",
    deliveryLabel: "Weekend & weekday · Online · Classroom · Hybrid",
    heroImage: {
      src: "/images/courses/nextgen-ai-engineering.jpg",
      alt: "Nextgen AI Engineering Program course banner",
    },
  },
  {
    slug: "devops-foundation",
    eyebrow: "DevOps",
    title: "DevOps Foundation",
    homeTeaser: "DevOps Foundation introduces the core principles, practices, and cultural values of DevOps, focusing on collaboration, automation, continuous integration, continuous delivery, and efficient software development and operations. The course provides an understanding of the DevOps lifecycle, key tools, Agile principles, and the importance of monitoring and feedback in delivering reliable software. It helps professionals build foundational skills to support DevOps initiatives, improve deployment efficiency, and enhance collaboration between development and operations teams.",
    heroHeadline: "Build a Strong Foundation in DevOps Practices and Principles",
    heroSubline: "Develop essential knowledge of DevOps methodologies through structured, exam-focused training covering DevOps culture, automation, continuous integration, continuous delivery, infrastructure management, and monitoring practices. Gain the foundational skills needed to understand modern software delivery processes, support cross-functional teams, and contribute to faster, more reliable, and efficient software releases.",
    overview: ["DevOps Foundation provides a foundational understanding of the principles and practices that bring software development and IT operations together to improve collaboration, efficiency, and service delivery. The course introduces a culture of shared responsibility, automation, continuous improvement, and faster feedback throughout the software delivery lifecycle.","Participants learn the DevOps lifecycle, the relationship between DevOps and Agile, continuous integration and continuous delivery concepts, configuration management, infrastructure automation, and monitoring practices. The course also explains how effective collaboration and automated workflows can help reduce deployment failures, improve release consistency, and accelerate the delivery of business value.","Whether you are new to DevOps or looking to strengthen your understanding of modern IT delivery practices, this course provides a practical introduction to the DevOps mindset, its essential concepts, and its role in improving software quality and operational performance."],
    sections: [{"title":"What You Will Learn","items":["The fundamentals of DevOps, including its principles, benefits, and business value.","The relationship between DevOps, Agile, Lean, and IT service management.","The stages of the DevOps lifecycle and the importance of collaboration throughout software delivery.","The concepts of continuous integration, continuous delivery, and continuous deployment.","How automation improves build, testing, deployment, and operational workflows.","The basics of infrastructure management, configuration management, and infrastructure as code.","The importance of monitoring, logging, feedback, and continuous improvement.","How DevOps practices help improve software quality, deployment frequency, and service reliability.","The roles and responsibilities of development, operations, and cross-functional DevOps teams.","How to prepare for the applicable DevOps Foundation certification assessment."]},{"title":"Why Take This Certification","items":["Recognized Certification Pathway: Build foundational knowledge aligned with the applicable DevOps Foundation certification syllabus.","Strong Technical Foundation: Understand essential DevOps concepts, workflows, and software delivery practices.","Improved Collaboration: Learn how development and operations teams can work together more effectively.","Automation Awareness: Understand how automated processes support consistent and efficient software delivery.","Career Development: Strengthen your profile for DevOps, software delivery, IT operations, and technical support roles.","Progression Opportunities: Establish a foundation for further learning in DevOps engineering, automation, cloud operations, and DevSecOps."]},{"title":"Who Should Attend","items":["Professionals beginning their DevOps journey.","Software developers and application engineers.","IT operations and infrastructure professionals.","System administrators and technical support personnel.","Quality assurance and software testing professionals.","Project coordinators and delivery team members.","Cloud computing and automation beginners.","IT service management professionals.","Business analysts working with software delivery teams.","Professionals interested in modern software development and operational practices."]},{"title":"How KOMBAN Prepares You","items":["Structured training sessions covering the relevant DevOps Foundation syllabus.","Clear explanations of DevOps culture, principles, lifecycle stages, and terminology.","Practical examples demonstrating continuous integration, delivery, automation, and monitoring.","Interactive discussions on collaboration, shared responsibility, and continuous improvement.","Scenario-based exercises connecting DevOps concepts with real-world software delivery challenges.","Practice questions and mock assessments to strengthen exam readiness.","Guidance on the applicable certification examination requirements and progression to advanced DevOps training."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=DevOps+Foundation#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/devops-foundation.jpg",
      alt: "DevOps Foundation course banner",
    },
  },
  {
    slug: "devops-leader",
    eyebrow: "DevOps",
    title: "DevOps Leader",
    homeTeaser: "DevOps Leader focuses on the leadership, cultural, and organizational changes required to adopt and scale DevOps successfully. The course explores value stream management, team empowerment, collaboration, organizational transformation, continuous improvement, and leadership strategies for modern software delivery. It helps managers, team leaders, and transformation professionals develop the knowledge needed to foster a DevOps culture, align technology initiatives with business objectives, and improve organizational performance.",
    heroHeadline: "Lead DevOps Transformation and Drive Organizational Excellence",
    heroSubline: "Develop essential leadership capabilities for successful DevOps adoption through structured, exam-focused training covering organizational culture, value streams, team collaboration, leadership models, measurement, and continuous improvement. Learn how to remove organizational barriers, empower teams, align DevOps initiatives with business outcomes, and build an environment that supports sustainable transformation and faster value delivery.",
    overview: ["DevOps Leader provides an understanding of the leadership practices and organizational principles required to implement and sustain DevOps transformation. The course focuses on how leadership behavior, organizational culture, communication, and team structures influence the effectiveness of software development and IT operations.","Participants explore the challenges associated with traditional organizational silos, the importance of value stream thinking, and strategies for building collaborative, empowered, and outcome-focused teams. The course also introduces approaches for measuring DevOps performance, encouraging experimentation, improving workflows, and connecting technology delivery with customer and business value.","Whether you are responsible for leading teams, managing technology initiatives, or supporting organizational change, this course provides insights into the leadership mindset and practical approaches needed to establish a collaborative culture and drive continuous improvement across the software delivery lifecycle."],
    sections: [{"title":"What You Will Learn","items":["The principles and objectives of DevOps leadership and organizational transformation.","How organizational culture influences DevOps adoption and long-term success.","The importance of collaboration, communication, trust, and shared responsibility.","How to identify organizational barriers and reduce silos between development and operations.","The fundamentals of value stream management and identifying workflow bottlenecks.","How to empower teams through autonomy, accountability, and effective leadership.","The role of leadership in encouraging experimentation, learning, and continuous improvement.","How to connect DevOps initiatives with customer needs and measurable business outcomes.","The importance of metrics, feedback, and performance measurement in DevOps transformation.","How to prepare for the applicable DevOps Leader certification assessment."]},{"title":"Why Take This Certification","items":["Leadership Development: Build the knowledge required to guide teams through DevOps adoption and organizational change.","Strategic Alignment: Understand how to connect technology delivery practices with business priorities.","Cultural Transformation: Learn approaches to encourage collaboration, trust, accountability, and continuous learning.","Improved Value Delivery: Explore how value stream optimization can reduce delays and improve delivery outcomes.","Career Advancement: Strengthen your professional profile for IT leadership, delivery management, transformation, and technology management roles.","Further Learning: Build a foundation for advanced DevOps leadership, organizational change management, and digital transformation initiatives."]},{"title":"Who Should Attend","items":["IT managers and technology leaders.","DevOps managers and team leaders.","Project and program managers.","Software development and engineering managers.","IT operations and infrastructure managers.","Digital transformation professionals.","Agile coaches and Scrum Masters.","Product owners and product managers.","Organizational change and process improvement professionals.","Senior professionals responsible for technology delivery and operational performance."]},{"title":"How KOMBAN Prepares You","items":["Structured training sessions covering the relevant DevOps Leader syllabus.","Clear explanations of leadership principles, organizational culture, and transformation strategies.","Practical scenarios exploring collaboration, team empowerment, and organizational challenges.","Discussions on value streams, performance metrics, and business alignment.","Case-based learning to understand DevOps adoption and continuous improvement.","Practice questions and mock assessments to strengthen exam readiness.","Guidance on the applicable certification examination requirements and further leadership development pathways."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=DevOps+Leader#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/devops-leader.jpg",
      alt: "DevOps Leader course banner",
    },
  },
  {
    slug: "devsecops-foundation",
    eyebrow: "DevOps",
    title: "DevSecOps Foundation",
    homeTeaser: "DevSecOps Foundation introduces the principles and practices of integrating security into the DevOps lifecycle, focusing on security automation, risk management, compliance, secure software development, and collaboration between development, security, and operations teams. The course provides an understanding of security culture, application security, identity and access management, governance, risk and compliance, and continuous monitoring. It helps professionals build foundational skills to identify security risks early, support secure software delivery, and integrate security into everyday workflows.",
    heroHeadline: "Build a Strong Foundation in DevSecOps and Secure Software Delivery",
    heroSubline: "Develop essential knowledge of DevSecOps principles through structured, exam-focused training covering security integration, secure development practices, risk management, identity and access management, application security, and compliance. Learn how to incorporate security throughout the software delivery lifecycle, identify vulnerabilities earlier, and support collaboration between development, security, and operations teams to deliver reliable and secure applications.",
    overview: ["DevSecOps Foundation provides a foundational understanding of how security can be integrated into DevOps practices to support the development and delivery of secure software. The course introduces the concept of shifting security earlier in the software development lifecycle, helping organizations identify vulnerabilities, manage risks, and address security requirements before they become costly problems.","Participants learn about DevSecOps culture, security principles, application security, identity and access management, operational security, governance, risk and compliance, and security monitoring. The course also explores how security automation, continuous feedback, and shared responsibility can help organizations improve security without unnecessarily slowing down software delivery.","Whether you are new to DevSecOps or looking to strengthen your understanding of secure software delivery, this course provides a practical introduction to integrating security into development and operations workflows while supporting organizational security and compliance objectives."],
    sections: [{"title":"What You Will Learn","items":["The fundamentals of DevSecOps, including its principles, benefits, and business value.","The relationship between DevOps, cybersecurity, and secure software development.","The importance of integrating security throughout the software development lifecycle.","How to apply the shift-left security approach to identify and address vulnerabilities earlier.","The fundamentals of security culture, collaboration, and shared responsibility.","The basics of identity and access management, authentication, and authorization.","Key application security and operational security concepts.","The role of governance, risk management, compliance, and audit in DevSecOps.","The importance of logging, monitoring, incident response, and security feedback.","How to prepare for the applicable DevSecOps Foundation certification assessment."]},{"title":"Why Take This Certification","items":["Recognized Certification Pathway: Build foundational knowledge aligned with the DevSecOps Foundation syllabus.","Security-First Mindset: Understand how to incorporate security into everyday development and operational activities.","Early Risk Identification: Learn why identifying vulnerabilities earlier can reduce security risks and remediation effort.","Compliance Awareness: Develop an understanding of governance, risk, compliance, and audit requirements.","Career Development: Strengthen your profile for application security, DevSecOps support, software development, IT operations, and cybersecurity-related roles.","Progression Opportunities: Establish a foundation for further learning in DevSecOps implementation, security automation, cloud security, and secure software delivery."]},{"title":"Who Should Attend","items":["Professionals beginning their DevSecOps journey.","Software developers and application engineers.","DevOps engineers and practitioners.","Cybersecurity and information security professionals.","Application security and vulnerability management professionals.","IT operations and infrastructure personnel.","Quality assurance and software testing professionals.","Cloud engineers and cloud security beginners.","Compliance, governance, risk, and audit professionals.","Project managers, product owners, and technology team leaders.","Professionals involved in secure software delivery and digital transformation."]},{"title":"How KOMBAN Prepares You","items":["Structured training sessions covering the relevant DevSecOps Foundation syllabus.","Clear explanations of DevSecOps principles, security culture, and shift-left practices.","Practical examples demonstrating application security, access management, and security monitoring.","Interactive discussions on security risks, compliance, and shared responsibility.","Scenario-based exercises exploring how security can be integrated into software delivery workflows.","Practice questions and mock assessments to strengthen exam readiness.","Guidance on the applicable certification examination requirements and progression to DevSecOps Practitioner training."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=DevSecOps+Foundation#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/devsecops-foundation.jpg",
      alt: "DevSecOps Foundation course banner",
    },
  },
  {
    slug: "devsecops-practitioner",
    eyebrow: "DevOps",
    title: "DevSecOps Practitioner",
    homeTeaser: "DevSecOps Practitioner builds on foundational DevSecOps knowledge and focuses on the practical implementation of security throughout the software delivery lifecycle. The course explores DevSecOps architecture, secure infrastructure, security integration in delivery pipelines, performance metrics, automation, and continuous monitoring. It helps professionals strengthen their technical understanding of DevSecOps, improve collaboration across people, processes, and technology, and contribute to more secure, efficient, and mature software delivery practices.",
    heroHeadline: "Advance Your Skills in DevSecOps Implementation and Security Automation",
    heroSubline: "Develop practical knowledge of DevSecOps implementation through structured, exam-focused training covering security architecture, pipeline integration, infrastructure considerations, applied metrics, security automation, and outcome measurement. Learn how to combine people, processes, and technology to improve security practices, strengthen software delivery pipelines, and support continuous improvement across development, security, and operations teams.",
    overview: ["DevSecOps Practitioner provides a deeper understanding of the technical and organizational practices required to implement and improve DevSecOps within modern software delivery environments. Building on foundational concepts, the course explores how security can be incorporated into delivery pipelines, infrastructure, operational workflows, and continuous improvement initiatives.","Participants learn about advanced DevSecOps concepts, applied metrics, architecture and planning, infrastructure considerations, pipeline implementation, and the evaluation of DevSecOps outcomes. The course also examines how people, processes, and technology must work together to improve security maturity, strengthen collaboration, and support faster, safer software delivery.","Through practical scenarios and implementation-focused discussions, participants develop an understanding of how DevSecOps practices can be evaluated, adapted, and improved to meet organizational requirements. The course is particularly relevant to professionals who want to move beyond security awareness and gain a stronger understanding of implementing and measuring DevSecOps practices."],
    sections: [{"title":"What You Will Learn","items":["Advanced DevSecOps concepts and their application in modern software delivery environments.","How to assess and improve DevSecOps practices using people, process, and technology considerations.","The fundamentals of DevSecOps architecture, planning, and infrastructure design.","How security considerations can be incorporated into software delivery pipelines.","The role of automation in improving security consistency and reducing manual effort.","How to identify appropriate metrics for evaluating DevSecOps performance and maturity.","The importance of integrating security practices into development, testing, deployment, and operations.","How to monitor DevSecOps outcomes and use feedback to drive continuous improvement.","How to evaluate technical and organizational approaches to strengthening secure software delivery.","How to prepare for the applicable DevSecOps Practitioner certification assessment."]},{"title":"Why Take This Certification","items":["Advanced Skill Development: Build on foundational DevSecOps knowledge and explore implementation-oriented practices.","Practical Implementation Focus: Understand how architecture, infrastructure, and delivery pipelines support secure software development.","Security Automation: Learn how automation can strengthen security integration and improve workflow consistency.","Performance Measurement: Develop awareness of metrics used to assess DevSecOps effectiveness and improvement opportunities.","Career Advancement: Strengthen your profile for DevSecOps engineering, application security, software delivery, cloud security, and technical leadership roles.","Continuous Improvement: Learn how to evaluate DevSecOps practices and identify opportunities to improve security maturity and delivery performance."]},{"title":"Who Should Attend","items":["DevSecOps professionals seeking to deepen their practical knowledge.","DevOps engineers involved in secure delivery pipelines.","Software engineers and application developers.","Cybersecurity and application security practitioners.","Cloud engineers and infrastructure professionals.","Site Reliability Engineers (SREs).","Security automation and platform engineering professionals.","IT managers and technical team leaders.","Product owners and Scrum Masters involved in software delivery.","Consultants and change agents supporting DevSecOps adoption.","Professionals responsible for improving security practices, delivery pipelines, and DevSecOps maturity."]},{"title":"How KOMBAN Prepares You","items":["Structured training sessions covering the relevant DevSecOps Practitioner syllabus.","Detailed explanations of DevSecOps architecture, infrastructure, and pipeline concepts.","Practical examples illustrating security integration and automation throughout software delivery.","Interactive discussions on applied metrics, security outcomes, and continuous improvement.","Scenario-based learning focused on implementation challenges across people, processes, and technology.","Practice questions and mock assessments to strengthen exam readiness.","Guidance on applicable certification examination requirements and further development in DevSecOps engineering and security automation."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=DevSecOps+Practitioner#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/devsecops-practitioner.jpg",
      alt: "DevSecOps Practitioner course banner",
    },
  },
  {
    slug: "site-reliability-engineer",
    eyebrow: "DevOps",
    title: "SRE Foundation",
    homeTeaser: "Site Reliability Engineering (SRE) Foundation introduces the fundamental principles and practices of SRE, focusing on service reliability, automation, monitoring, observability, and continuous improvement. The course provides an understanding of Service Level Indicators (SLIs), Service Level Objectives (SLOs), error budgets, toil reduction, and learning from failures. It helps professionals develop foundational skills to improve system reliability, support efficient IT operations, and deliver dependable digital services.",
    heroHeadline: "Build a Strong Foundation in Site Reliability Engineering",
    heroSubline: "Develop essential knowledge of Site Reliability Engineering through structured, exam-focused training covering SRE principles, service level objectives, error budgets, monitoring, observability, automation, and reliability improvement practices. Gain the foundational skills needed to support reliable systems, reduce operational overhead, improve service performance, and contribute to effective collaboration between development and operations teams.",
    overview: ["Site Reliability Engineering (SRE) Foundation provides a foundational understanding of the principles and practices used to maintain reliable, scalable, and efficient software services. The course introduces an engineering-driven approach to IT operations, emphasizing automation, measurable reliability objectives, proactive monitoring, and continuous learning.","Participants learn the relationship between SRE and DevOps, the importance of Service Level Indicators (SLIs) and Service Level Objectives (SLOs), and how error budgets help organizations balance reliability with the pace of change. The course also covers toil reduction, monitoring, observability, automation, and learning from failures to strengthen system resilience.","Whether you are new to SRE or looking to strengthen your understanding of modern reliability engineering, this course provides a practical introduction to the methods and concepts used to improve service availability, operational efficiency, and customer experience."],
    sections: [{"title":"What You Will Learn","items":["The fundamentals of Site Reliability Engineering, including its principles, objectives, and benefits.","The relationship between SRE, DevOps, software engineering, and IT operations.","The importance of Service Level Indicators (SLIs), Service Level Objectives (SLOs), and Service Level Agreements (SLAs).","How error budgets support informed decisions about reliability and software releases.","The concept of operational toil and techniques for reducing repetitive manual work.","The fundamentals of monitoring, observability, and service health measurement.","How automation can improve operational efficiency and system consistency.","The importance of learning from incidents, failures, and operational feedback.","How SRE practices contribute to system resilience, scalability, and continuous improvement.","How to prepare for the applicable SRE Foundation certification assessment."]},{"title":"Why Take This Certification","items":["Recognized Certification Pathway: Build foundational knowledge aligned with the DevOps Institute SRE Foundation syllabus.","Reliability Engineering Fundamentals: Understand the core practices used to improve service availability, stability, and performance.","Data-Driven Decision-Making: Learn how SLIs, SLOs, and error budgets support reliability-focused decisions.","Operational Efficiency: Understand how automation and toil reduction can improve productivity.","Career Development: Strengthen your profile for SRE, IT operations, DevOps, infrastructure, and cloud engineering roles.","Progression Opportunities: Establish a foundation for further learning in SRE Practitioner, observability, incident management, and advanced reliability engineering."]},{"title":"Who Should Attend","items":["Professionals beginning their Site Reliability Engineering journey.","DevOps engineers and practitioners.","Software developers and application engineers.","IT operations and infrastructure professionals.","System administrators and technical support engineers.","Cloud engineers and cloud operations professionals.","Monitoring and observability specialists.","Quality assurance and software testing professionals.","IT service management professionals.","Technical team leaders and project managers.","Professionals responsible for application availability, performance, and reliability."]},{"title":"How KOMBAN Prepares You","items":["Structured training sessions covering the relevant SRE Foundation syllabus.","Clear explanations of SRE principles, reliability objectives, and essential terminology.","Practical examples illustrating SLIs, SLOs, error budgets, and service health measurement.","Interactive discussions on monitoring, observability, automation, and toil reduction.","Scenario-based exercises exploring incident learning and reliability improvement.","Practice questions and mock assessments to strengthen exam readiness.","Guidance on the applicable certification examination requirements and progression to SRE Practitioner training."]}],
    primaryCta: {"label":"Enquire Now","href":"/?program=SRE+Foundation#contact"},
    secondaryCta: {"label":"Contact Sales","href":"/#contact"},
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
    heroImage: {
      src: "/images/courses/site-reliability-engineer.jpg",
      alt: "SRE Foundation course banner",
    },
  },
  {
    slug: "sre-practitioner",
    eyebrow: "DevOps",
    title: "SRE Practitioner",
    homeTeaser:
      "SRE Practitioner builds on SRE Foundation and focuses on applying reliability engineering in real service environments. The course covers designing service level objectives, managing error budgets, reducing toil, strengthening observability, and learning from incidents. It helps professionals put SRE practices to work across development and operations so services stay reliable as they change.",
    heroHeadline: "Apply Site Reliability Engineering in Practice",
    heroSubline:
      "Move from SRE principles to practical reliability work. Learn how to set service level objectives, use error budgets, reduce operational toil, design observability, and improve services from real incidents.",
    overview: [
      "SRE Practitioner is for professionals who already understand the foundations of Site Reliability Engineering and want to apply those practices to live services. The course focuses on how teams define reliability targets, balance change with stability, and reduce repetitive operational work.",
      "Participants work through service level objectives, error budgets, observability, automation, and incident learning. The course also covers how SRE teams collaborate with development and operations so reliability is treated as a shared responsibility.",
      "Whether you support production services, platform engineering, or DevOps delivery, this course helps you turn SRE concepts into day-to-day practices that improve availability, performance, and operational efficiency.",
    ],
    sections: [
      {
        title: "What You Will Learn",
        items: [
          "How to design Service Level Indicators and Service Level Objectives for real services.",
          "How error budgets guide release decisions and reliability trade-offs.",
          "How to find and reduce operational toil through automation and process change.",
          "How monitoring and observability support service health and faster diagnosis.",
          "How to run incident reviews and turn failures into reliability improvements.",
          "How SRE practices fit with DevOps, platform engineering, and IT operations.",
          "How to prepare for the applicable SRE Practitioner certification assessment.",
        ],
      },
      {
        title: "Why Take This Certification",
        items: [
          "Practical reliability skills: Apply SLOs, error budgets, and toil reduction beyond introductory concepts.",
          "Stronger operations: Improve how teams detect issues, respond to incidents, and recover service.",
          "Shared ownership: Connect development and operations around measurable reliability goals.",
          "Career development: Build on SRE Foundation toward practitioner-level reliability engineering work.",
        ],
      },
      {
        title: "Who Should Attend",
        items: [
          "Professionals who have completed SRE Foundation or equivalent study.",
          "Site reliability engineers and aspiring SRE practitioners.",
          "DevOps, platform, and cloud engineers responsible for production services.",
          "IT operations, infrastructure, and monitoring specialists.",
          "Technical leads who coordinate reliability across development and operations.",
        ],
      },
      {
        title: "How KOMBAN Prepares You",
        items: [
          "Structured sessions that build on SRE Foundation concepts.",
          "Worked examples of SLIs, SLOs, error budgets, and service health.",
          "Discussion of toil, automation, observability, and incident learning.",
          "Practice questions and guidance for the applicable practitioner assessment.",
        ],
      },
    ],
    primaryCta: {
      label: "Enquire Now",
      href: "/?program=SRE+Practitioner#contact",
    },
    secondaryCta: { label: "Contact Sales", href: "/#contact" },
    knowMoreLabel: "Know More",
    enquireLabel: "Enquire Now",
  },
];

export const coursesBySlug: Record<string, CourseContent> = Object.fromEntries(
  courses.map((course) => [course.slug, course]),
);

export function getCourse(slug: string): CourseContent | undefined {
  return coursesBySlug[slug];
}

export const courseSlugs = courses.map((course) => course.slug);
