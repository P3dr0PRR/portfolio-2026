import { SquareArrowOutUpRight } from "lucide-react";

export const lastUpdated = "Dec 2026";

export const photoWidths = [400, 800, 1200];
export const photoSizes = '(max-width: 640px) 90vw, 400px';

export const buildSrcSet = (extension: string) =>
  photoWidths.map((width) => `/images/pedro-${width}.${extension} ${width}w`).join(', ')

export const shortDesc =
  "Full-Stack developer in Brazil, moving to Dublin IRL in May 2027"

export const bio =
  "Full-stack developer working with React, Next.js and NestJS. I'm the only developer on a workplace safety platform used by 5,000+ employees, each with their own login. Based in Brazil, moving to Dublin in 2027.";

export const details = [
  {
    label: "Based in",
    value: "Minas Gerais, Brazil",
  },
  {
    label: "Moving to",
    value: "Dublin, Ireland",
  },
  {
    label: "Time zone",
    value: "(UTC-3) today and (GMT, UTC+0) after the move",
  },
];

export const why = [
  {
    place: "Why Dublin",
    motive: "I wanna  go to Dublin because I want to grow my skills of work, idioms and learn how to survive in another country. I'm moving in May 2027 on a Stamp 2, studying while I put down roots, and I'm looking for a place to stay for the long run, not for one season.",
  }
];

export const whyDetails = [
  "Moving May 2027",
  "Stamp 2",
  "Open to employment permit sponsorship",
];

export const whyIBuild = [
  {
    title: "Why I build the Travelgram",
    motive: "I created Travelgram while I was studying front-end techniques and responsive design.",
  }
];

export const aboutWhyLinksItems = [
  {
    label: "Read in case study",
    href: "https://github.com/P3dr0PRR/Travelgram",
    external: true,
  },
  {
    demoLabel: "Live demo",
    hrefLabel: "https://travelgram-murex-beta.vercel.app/",
    external: true,
    icon: SquareArrowOutUpRight,
  }
];

export const howIWork = {
  title: "How I work",
  how: "Four habits that keep me standing since 2023",
  habits: [
    {
      habitName: "Planning",
      habitDesc: "First I like to plan what I will do, to keep the system safety and follow the original idea every time",
      why: "Because, by doing this, I am able to give my absolute best",
    },
    {
      habitName: "Study",
      habitDesc: "I like to study more and more ever I can, to improve my results",
      why: "Because, improving my results, I able to be more and more better",
    },
    {
      habitName: "Review my own diff first",
      habitDesc: "Before anyone else reviews my code, I read every file I changed. Nothing ships that I haven't checked myself",
      why: "In practice: no stray console.logs, test scripts or commented-out code in my pull requests, and each one stays inside its feature",
    },
    {
      habitName: "Write code the next developer can read",
      habitDesc: "Clear names, no duplicated logic, and I follow the patterns the project already has instead of inventing new ones",
      why: "In practice: as the only developer on four systems, I keep each one readable enough to hand over tomorrow",
    },
  ],
};

export const languages = [
  {
    languagept: "Portuguese PT-BR",
    levelpt: "Native",
  },
  {
    language: "English",
    level: "B1 intermediate",
  }
];

export const languagesSession = {

  title: "Languages",
  motive: "The straight answer, so there are no surprises on the first call",

};

export const whatICanDoInBat =
  "What I can do in Bat";

export const whatICanDoInBatList = [
  "Follow night meetings and pollination plans",
  "Write clear messages and docs",
  "Explain my work and ask when something isn't clear"
];

export const WhatStillTakesEffort =
  "What still takes effort";

export const WhatStillTakesEffortList = [
  "Fast talk with natives",
  "Remember the exact words in the first try",
];

export const LetsTalk =
{
  title: "Let's talk",
  phrase: "If you've read this far, I'd like to hear what you're liking, let's talk ? I reply within a day"
}


