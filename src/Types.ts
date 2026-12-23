import type { LucideIcon } from "lucide-react";

export type CopiedFeedbackTimeoutId = number | undefined;

export type StatusItem = {
  text: string;
  highlight: string;
};

export type NavigationItem = {
  label: string;
  path: string;
  icon: LucideIcon;
};

export type SocialItem = {
  label: string;
  url: string;
  icon: string;
};

export type AboutDetail = {
  label: string;
  value: string;
};

export type OverviewDetail = {
  topic: string;
  answer: string;
};

export type AboutMeDetail = OverviewDetail & {
  status?: string;
};

export type CvFile = {
  path: string;
  downloadName: string;
};

export type FeaturedProject = {
  label: string;
  title: string;
  description: string;
  details: OverviewDetail[];
};

export type Metric = {
  metric: string;
  value: string;
  whatItCounts: string;
  isHighlighted?: boolean;
};

export type WorkArea = {
  icon: LucideIcon;
  area: string;
  description: string;
  tools: string;
};

export type OverviewIcons = {
  copyEmail: LucideIcon;
  emailCopied: LucideIcon;
  downloadCv: LucideIcon;
  highlightedMetric: LucideIcon;
};

export type AboutWhy = {
place: string;
motive: string;
};

export type AboutWhyDetails = string[];

export type AboutWhyIBuild = {
    title: string;
    motive: string;
};

export type AboutWhyLinks = {
    label: string;
    href: string;
    external: boolean;
    icon: string;
};

export type AboutHowIWork = {
    title: string;
    how: string;
    habits: AboutDetail[];
};

export type  AboutlanguagesSession = {

title: string;
motive: string;

};

export type AboutLanguages = {
    languagept: string;
    levelpt: string;
    language: string;
    level: string;
}

export type AboutLetsTalk = {
    title: string;
    phrase: string;
}

export type BuildSrcSet = (extension: string) => string;


