import { ArrowDownToLine, Check, Copy, Monitor, Server, ShieldCheck } from "lucide-react";

export type CopiedFeedbackTimeoutId = number | undefined;

export const overviewIcons = {
  copyEmail: Copy,
  emailCopied: Check,
  downloadCv: ArrowDownToLine,
  highlightedMetric: Check,
} as const;

export const lastUpdated = "Dec 2026";

export const contactEmail = "pedropaulo@interlinksistemas.com.br";

export const cvFile = {
  path: "/CV/Pedro%20Paulo%20CV%20PT-br%20-%20Fullstack.pdf",
  downloadName: "Pedro-Paulo-Rocha-CV.pdf",
} as const;

export const bio =
  "Full-stack developer working with React, Next.js and NestJS. I'm the only developer on a workplace safety platform used by 5,000+ employees, each with their own login. Based in Brazil, moving to Dublin in 2027.";

  export const ProjectBio =
  "A workplace safety platform that issues certificates to employees, visitors and visiting drivers, with five account roles: super admin, admin, employee, visitor and driver. I'm the only developer, building and running it end to end for 5,000+ users, each with their own login."

export const statusItems = [
  { text: "Dublin", highlight: "2027" },
  { text: "Work authorization:", highlight: "Stamp 2 from May 2027" },
  { text: "Open to", highlight: "employment permit sponsorship" },
] as const;

export const stacks = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "NestJS",
  "Prisma",
] as const;

export const OverviewHeader = [
  { About: "Dublin 2027"},
  { About: "Work Authorization:", When:"Stamp 2 from may 2027" },
  { About: "Transplant sponsorship" },
];

export const Stacks = [
  { Stack: "TypeScript"},
  { Stack: "React"},
  { Stack: "Next.js"},
  { Stack: "Node.js"},
  { Stack: "NestJS"},
  { Stack: "Prisma"}
];

export const featuredProject = {
  label: "Current work · Full-stack developer",
  title: "Safety Induction Platform",
  description:
    "Issues safety certificates to employees, visitors and visiting drivers. I'm the only developer, running it end to end for 5,000+ users, each with their own login.",
  details: [
    {
      topic: "Problem",
      answer: "Companies need proof that everyone on site completed safety training",
    },
    {
      topic: "How",
      answer: "Online training that issues a certificate, across five account roles",
    },
    {
      topic: "Why",
      answer: "No one enters the site without valid safety training",
    },
  ],
};

export const aboutMe = [
  { topic: "Based in", answer: "Uberlândia, Brazil" },
  { topic: "Moving to", answer: "Dublin, May 2027" },
  {
    topic: "Work authorization",
    answer: "Stamp 2 from May 2027: 20 hours a week during term, 40 during holidays",
  },
  { topic: "Sponsorship", answer: "Open to employment permit sponsorship" },
  {
    topic: "Studying",
    answer: "Microsoft SC-900: Security, Compliance, and Identity Fundamentals",
    status: "In progress",
  },
];

export const inNumbersTittles = [
"Metric",
"Value",
"What it counts"
];

export const metrics = [
  {
    metric: "Users",
    value: "5,000+",
    whatItCounts: "Each one with their own login: employees, visitors and drivers",
    isHighlighted: true,
  },
  {
    metric: "Systems I run solo",
    value: "4",
    whatItCounts: "Every JavaScript system at the company, front end and back end",
  },
  {
    metric: "Account roles",
    value: "5",
    whatItCounts: "Super admin, admin, employee, visitor and driver, each with its own access",
  },
];

export const whatIDo = [
  {
    icon: Monitor,
    area: "Front end",
    description:
      "Where users meet the system: I apply UI/UX principles to make every screen clean and easy to use.",
    tools: "React, Next.js, TypeScript, Tailwind CSS",
  },
  {
    icon: Server,
    area: "Back end",
    description:
      "The system behind the screens: APIs, business rules and databases, built following best practices.",
    tools: "Node.js, NestJS, Prisma, PostgreSQL",
  },
  {
    icon: ShieldCheck,
    area: "Security & Cloud",
    description:
      "I control who can do what: each user only accesses what their role allows.",
    tools: "Access control, SC-900 (in progress)",
  },
]