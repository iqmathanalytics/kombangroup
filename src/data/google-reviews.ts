export type GoogleReview = {
  /** Course or programme the reviewer mentions. */
  course: string;
  body: string;
  rating: number;
  /** ISO date, YYYY-MM-DD. */
  date: string;
};

export type GoogleReviewSummary = {
  businessName: string;
  rating: number;
  ratingLabel: string;
  reviewCount: number;
  reviewCountLabel: string;
  sourceLabel: string;
  reviewerLabel: string;
  allReviewsLabel: string;
  allReviewsHref: string;
};

export const googleReviewSummary: GoogleReviewSummary = {
  businessName: "Technopundits",
  rating: 5,
  ratingLabel: "5.0",
  reviewCount: 48,
  reviewCountLabel: "48 Google reviews",
  sourceLabel: "Google review",
  reviewerLabel: "Verified learner",
  allReviewsLabel: "Read all 48 on Google",
  allReviewsHref:
    "https://www.google.com/maps/place/Technopundits/@12.811253,80.228733,17z/data=!4m8!3m7!1s0xa86b0922e6ab8513:0xd38b19fbb396c16c!8m2!3d12.811253!4d80.228733!9m1!1b1!16s%2Fg%2F11vxt7s1d2",
};

/**
 * Public 5-star Google reviews for Technopundits (training partner of KOMBAN).
 * Google Maps gates most of the 48 behind sign-in, so only the publicly readable
 * unique reviews are included here. Paste more into this array to expand the slider.
 */
export const googleReviews: GoogleReview[] = [
  {
    course: "ITIL® Foundation",
    rating: 5,
    date: "2026-10-21",
    body: "Had a great learning experience in the ITIL V5 course with Thomas sir. He explained the concepts clearly and made the sessions easy to understand. Really helpful and a great learning experience!",
  },
  {
    course: "Certification training",
    rating: 5,
    date: "2026-10-11",
    body: "Technopundits is always a trusted learning partner and has been providing great splendid support to achieve our learning goals and upskill ourselves to industry expectations and stay ahead of competition. Thanking Thomas and team for their real collaboration and support ending a seamless learning and transformation journey.",
  },
  {
    course: "ITIL® Version 5",
    rating: 5,
    date: "2026-08-11",
    body: "I would like to thank Thomas Sir for his excellent support in helping us complete Version 5 smoothly without any issues. The explanations provided during the sessions made it much easier to understand the concepts and were extremely helpful. Overall, the sessions were highly interactive, engaging, and informative.",
  },
  {
    course: "ITIL® 5",
    rating: 5,
    date: "2026-07-11",
    body: "The course structure was excellent. The institute delivered the new ITIL 5 concepts effectively, making the transition from previous versions smooth and highly relevant to modern, AI-native IT environments. The first attempt itself I cleared the exam with good %.",
  },
  {
    course: "ITIL® certification",
    rating: 5,
    date: "2025-12-08",
    body: "Completed my ITIL certification training! Huge thanks to the trainer for their clear, practical, and engaging sessions. Their expertise and real-world insights made learning easy and impactful. Highly recommend their training!",
  },
  {
    course: "Certification training",
    rating: 5,
    date: "2025-11-28",
    body: "I had an outstanding experience with Technopundits. The trainers were highly knowledgeable and explained complex concepts in a clear and practical manner. The course material was well-structured, and the hands-on sessions helped me gain real-world skills. Highly recommended for anyone looking to upskill and get certified!",
  },
  {
    course: "ITIL® certification",
    rating: 5,
    date: "2025-11-28",
    body: "Their deep knowledge of ITIL concepts and real-world examples made the sessions engaging and easy to understand. The trainer maintained a clear and structured approach, ensuring that complex topics were simplified without losing their essence. They encouraged interaction and answered all questions patiently.",
  },
  {
    course: "PSM I",
    rating: 5,
    date: "2025-09-11",
    body: "Thank you Thomas for the support, right from course registration to course certification went well. Did PSM1 certification here. Training, course materials provided were useful.",
  },
  {
    course: "Second certification",
    rating: 5,
    date: "2025-09-02",
    body: "This is my second certification with Mr. Thomas Komban, and I feel truly fortunate to have had the opportunity once again to learn under his guidance. He is a wonderful trainer, very knowledgeable, down to earth and teaches in the most approachable way, like a friend.",
  },
  {
    course: "ITIL® 4",
    rating: 5,
    date: "2025-08-14",
    body: "My trainer is Thomas Komban. Best ever trainer I can say he is without any hesitation. The way he taken through the class is super impressive, especially the real time example he given which you can remember for life time. Never felt bore or sleepy instead so interesting. He always available for your doubts even post courses completed.",
  },
  {
    course: "Scrum",
    rating: 5,
    date: "2025-07-21",
    body: "Excellent training. The trainer did an awesome job in teaching the best practices to be followed in Scrum. Good coach and guidance.",
  },
  {
    course: "PRINCE2® Foundation & Practitioner",
    rating: 5,
    date: "2025-06-24",
    body: "Last month I attended the 4 day online training program for PRINCE2 Foundation and Practitioner conducted by Technopundits Knowledge Solutions. And now I have successfully cleared both my exams with ease. The training provided was of high quality and the post training preparation program helped me to plan for my exam success.",
  },
];
