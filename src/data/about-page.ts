export type AboutPageCta = {
  label: string;
  href: string;
};

export type AboutPageContent = {
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    primaryCta: AboutPageCta;
    secondaryCta: AboutPageCta;
    image: { src: string; alt: string };
  };
  story: {
    eyebrow: string;
    title: string;
    lead: string;
    paragraphs: string[];
  };
  vision: {
    eyebrow: string;
    title: string;
    body: string;
  };
  mission: {
    eyebrow: string;
    title: string;
    body: string;
  };
  cta: {
    eyebrow: string;
    title: string;
    lead: string;
    primaryCta: AboutPageCta;
    secondaryCta: AboutPageCta;
  };
};

export const aboutPage: AboutPageContent = {
  hero: {
    eyebrow: "Who we are",
    title: "About Us",
    lead: "We have been in the training industry for over a decade, helping individuals and organisations learn new skills, improve their knowledge, and grow professionally.",
    primaryCta: { label: "Contact Sales", href: "/#contact" },
    secondaryCta: { label: "Explore Trainings", href: "/#exam-training" },
    image: {
      src: "/images/discover.png",
      alt: "KOMBAN consultants leading a strategy discussion in a modern office",
    },
  },
  story: {
    eyebrow: "Our story",
    title: "Learning, growing, and finding better ways to serve",
    lead: "From classroom programmes across India to consulting that supports organisations beyond training.",
    paragraphs: [
      "We have been in the training industry for over a decade, helping individuals and organisations learn new skills, improve their knowledge, and grow professionally. Over the years, we have built strong relationships with clients across India and expanded our presence to the UAE in 2025.",
      "We conduct training programmes across India through both online and classroom sessions. We also offer online training to clients outside India. To deliver the programmes our clients need, we work with a network of experienced trainers and subject matter experts from different parts of the world. This allows us to bring the right people and expertise for every training requirement.",
      "Our work is not limited to delivering training programmes. We also work closely with organisations to understand their training needs through Training Needs Analysis (TNA) and Training Needs Identification (TNI). We help teams plan their annual training calendars and support them in carrying out those plans, making sure the training is relevant to their people and business requirements.",
      "In 2026, we took another step forward by introducing consulting services. We now support organisations in areas such as ISO standards, compliance and other related requirements. This gives us an opportunity to work more closely with businesses and support them beyond employee training.",
      "Our journey so far has been about learning, growing and finding better ways to serve our clients. We want to continue that journey by becoming a single point of contact for all their learning and development needs.",
    ],
  },
  vision: {
    eyebrow: "Our vision",
    title: "A one-stop solution for learning and development",
    body: "To become a one-stop solution for all learning and development needs of individuals and organisations.",
  },
  mission: {
    eyebrow: "Our mission",
    title: "Training that makes a real difference at work",
    body: "To provide quality training programmes that make a real difference at the workplace. We want every learner to take away practical knowledge that they can use in their day-to-day work, while helping them grow in their careers. At the same time, we aim to help organisations build skilled, confident and capable teams.",
  },
  cta: {
    eyebrow: "Work with us",
    title: "Ready to plan your next programme?",
    lead: "Talk to our team about consulting, certification training, or building an annual learning calendar for your organisation.",
    primaryCta: { label: "Contact Sales", href: "/#contact" },
    secondaryCta: { label: "Explore Trainings", href: "/#exam-training" },
  },
};
