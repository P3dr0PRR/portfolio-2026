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
    value: "Minas Gerais, Brazil",
  },
  {
    label: "Time zone",
    value: "(UTC-3) today and (GMT, UTC+0) after the move",
  },
];
