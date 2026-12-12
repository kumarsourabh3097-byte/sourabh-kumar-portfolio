// All personal content comes from Sourabh Kumar's CV and Personal Career Development Plan.
export const profile = {
  name: "Sourabh Kumar",
  primaryDirection: "Operations & Supply Chain Management",
  headline: "MBA Candidate | Operations & Supply Chain Management",
  secondary: "Marketing & Consumer Behaviour",
  intro:
    "Building a career in Operations and Supply Chain Management, grounded in practical experience in order processing, logistics coordination and financial operations, and strengthened through MBA education.",
  email: "kumarsourabh3097@gmail.com",
  phone: "+91-7091266522",
  phoneHref: "tel:+917091266522",
  linkedin: "https://www.linkedin.com/in/sourabh-kumar-58a473418",
   tags: ["Operations", "Supply Chain", "Business Management", "Analytics"],
};

export const bio = [
  "I am an MBA candidate at Lovely Professional University with a Bachelor's degree in Commerce, building my career in Operations and Supply Chain Management. My professional experience in order processing, logistics coordination and financial operations has shaped my understanding of how organisations manage processes, resources and day-to-day execution.",
  "Through management education, I am strengthening my capabilities in process improvement, analytical problem-solving and operational efficiency. Marketing and Consumer Behaviour are secondary, complementary interests: my sales activation project and academic learning help me understand customer needs alongside the operational processes that serve them.",
];

export const strengths = [
  {
    title: "Adaptability",
    text: "Adjusted to a new city, college and later a working environment on my own.",
  },
  {
    title: "Curiosity",
    text: "Explored what happens before and after an order, not just my own task.",
  },
  {
    title: "Patience",
    text: "Resolve record mismatches step by step instead of assuming the cause.",
  },
  { title: "Responsibility", text: "Took ownership as House Prefect and Badminton Captain." },
] as const;

export const values = ["Honesty", "Responsibility", "Continuous Learning"];

export const education = [
  {
    degree: "Master of Business Administration",
    short: "MBA",
    school: "Lovely Professional University",
    place: "Phagwara, Punjab",
    period: "2026 – Ongoing",
    current: true,
  },
  {
    degree: "Bachelor of Commerce",
    short: "B.Com",
    school: "Gossner College, Ranchi University",
    place: "Ranchi, Jharkhand",
    period: "2016 – 2019",
    current: false,
  },
  {
    degree: "Intermediate",
    short: "XII",
    school: "DAV Public School",
    place: "Jamshedpur, Jharkhand",
    period: "2014 – 2016",
    current: false,
  },
];

export const experience = {
  role: "Junior Accountant",
  company: "Shree Balaji Sales Agency",
  place: "Ranchi",
  period: "December 2020 – January 2024",
  highlights: [
    { value: "15–25", label: "daily transactions" },
    { value: "100+", label: "records / month" },
    { value: "15–30", label: "shipments / month" },
    { value: "5–15", label: "sample dispatches / month" },
  ],
  groups: [
    {
      key: "ops",
      title: "Operations & Process Management",
      points: [
        "Managed end-to-end order processing, from order entry to tracking and coordination.",
        "Maintained order and transaction records.",
        "Monitored order status and delivery schedules, conducting regular follow-ups.",
      ],
    },
    {
      key: "logistics",
      title: "Logistics & Stakeholder Coordination",
      points: [
        "Coordinated 15–30 monthly shipments.",
        "Collaborated with suppliers, courier partners and internal teams.",
        "Managed 5–15 sample dispatch requests monthly.",
      ],
    },
    {
      key: "finance",
      title: "Accounts & Financial Operations",
      points: [
        "Processed 15–25 daily financial transactions, including bills, payment vouchers, and outstanding records.",
        "Maintained 100+ financial and operational records monthly.",
        "Tracked receivables and outstanding payments and record reconciliation.",
      ],
    },
  ],
} as const;

export const awards = [
  {
    place: "1st",
    text: "Position among 2000+ students during undergraduate studies",
    org: "Ranchi University",
    year: "2019",
  },
  {
    place: "3rd",
    text: "Position in Badminton tournament during undergraduate studies",
    org: "Ranchi University",
    year: "2017",
  },
  {
    place: "2nd",
    text: "Position in Inter-School Badminton Competition",
    org: "DAV",
    year: "2015",
  },
];

export const leadership = [
  { title: "House Prefect", org: "DAV Public School", period: "2014–2016" },
  { title: "Badminton Captain", org: "DAV Public School", period: "2014–2016" },
];

export const iimMedals = [
  { medal: "Silver", course: "Digital Marketing" },
  { medal: "Bronze", course: "Corporate Strategy" },
  { medal: "Bronze", course: "Customer Relationship Management" },
  { medal: "Bronze", course: "Services Marketing" },
  { medal: "Bronze", course: "Marketing Management" },
] as const;

export const eyCerts = [
  {
    group: "AI & Technology",
    items: [
      "Agentic AI",
      "AI Literacy Essentials",
      "AI Powered Cybersecurity",
      "Responsible AI & Ethics",
    ],
  },
  {
    group: "AI at Work",
    items: [
      "AI for Productivity",
      "AI in Spreadsheets",
      "Prompt Engineering for Study and Work",
      "AI for Career Readiness",
    ],
  },
  {
    group: "Business & Creativity",
    items: [
      "Entrepreneurship & Innovation",
      "Design Thinking & UX/UI Fundamentals",
      "AI in Creativity",
      "Information & Media Literacy",
    ],
  },
];

export const skills = [
  {
    key: "tools",
    title: "Tools / Platforms",
    note: "From my CV",
    items: [
      "MS Excel",
      "Canva",
      "MS PowerPoint",
      "Power BI",
      "AI Tools",
      "Google Sheets",
      "Tableau",
    ],
  },
  {
    key: "power",
    title: "Power Skills",
    note: "From my CV",
    items: [
      "Analytical Thinking",
      "Adaptability & Learning Agility",
      "Leadership & Team Management",
    ],
  },
  {
    key: "primary",
    title: "Primary Interests",
    note: "Areas I'm building towards",
    items: [
      "Operations Management",
      "Supply Chain Management",
      "Logistics Coordination",
      "Process Management",
      "Operational Efficiency",
    ],
  },
  {
    key: "secondary",
    title: "Secondary Interests",
    note: "Complementary areas",
    items: ["Marketing", "Consumer Behaviour", "Customer Understanding"],
  },
] as const;

export const career = {
  primaryRoles: [
    "Operations Executive",
    "Supply Chain Analyst",
    "Operations Management Trainee",
    "Logistics and Distribution roles",
  ],
  secondaryRoles: ["Marketing Executive", "Brand Management"],
  industries: ["FMCG / Consumer Goods", "E-commerce", "Retail & Consumer Businesses"],
  organisations: ["HUL", "ITC", "Amazon", "Flipkart"],
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "skills", label: "Skills" },
  { id: "career", label: "Career" },
  { id: "contact", label: "Contact" },
];
