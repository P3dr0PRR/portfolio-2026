import { Header } from "../../components/header.tsx";
import { Footer } from "../../components/footer.tsx";

import {
  languagesSession,
  languages,
  whatICanDoInBat,
  whatICanDoInBatList,
  WhatStillTakesEffort,
  WhatStillTakesEffortList,
} from "../About/AboutContent.ts";

import { degree, certifications, certificates } from "./EducationContent.ts";

import { lastUpdated } from "./EducationContent.ts";

export function Education() {
  const certificateCount = certificates.length;
  const certificateLabel =
    certificateCount === 1 ? "certificate" : "certificates";

  return (
    <section className="mx-auto max-w-6xl items-stretch gap-8 px-4 py-6 md:gap-10 md:px-8 md:py-10">
      <header className="flex flex-col items-center gap-1 md:flex-row md:items-baseline md:justify-between">
        <h1 className="text-2xl md:text-3xl">Education</h1>
        <p className="text-sm text-muted">Last updated {lastUpdated}</p>
      </header>

      <Header />

      <div>
        <h2 className="titles my-4">{degree.title}</h2>
        <div className="rounded-xl border border-line-step bg-card p-6 gap-4 flex flex-col md:flex-row">
          <div className="flex flex-col gap-4">
            <p className="inline-flex items-center gap-2 self-start whitespace-nowrap rounded-full bg-status px-3 py-1 font-bold text-status-foreground">
              {degree.status}
            </p>

            <h1 className="text-start text-2xl md:text-3xl ">
              {degree.course}
            </h1>

            <p className="max-w-2xl text-pretty text-muted md:text-base">
              {degree.institution}
            </p>
            <p className="max-w-2xl text-pretty md:text-lg">
              {degree.description}
            </p>
          </div>
          <div className="rounded-xl border border-line-step bg-card-project p-1.5 w-full flex flex-col">
            <dl className="flex flex-1 flex-col gap-6 md:gap-0 md:divide-y md:divide-line-step">
              {degree.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex flex-1 items-center justify-between p-4"
                >
                  <dt className="font-bold">{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <div className="flex w-full flex-col items-center gap-1 md:flex-row md:items-baseline md:justify-between">
        <h2 className="text-2xl md:text-3xl">Certifications</h2>
        <p className="text-sm text-muted">Last updated {lastUpdated}</p>
      </div>
      <div className="flex w-full flex-col gap-6 rounded-xl border border-line-step bg-card p-6">
        <div className="flex flex-col items-start gap-4 md:flex-row md:items-center">
          <span className="inProgress shrink-0">{certifications.progress}</span>
          <p className="font-bold">{certifications.inProgress}</p>
        </div>

        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-bold">Certificates</h2>
          <p className="certificates-counter">
            {certificateCount} {certificateLabel}
          </p>
        </div>

        <ul className="flex flex-col">
          {certificates.map((certificate) => (
            <li
              key={certificate.name}
              className="flex flex-col gap-2 border-b border-line-step py-3 last:border-b-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
            >
              <div className="flex flex-col">
                <span className="font-bold">{certificate.name}</span>
                <span className="text-sm text-muted">{certificate.issuer}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm">{certificate.issued}</span>
                <a
                  href={certificate.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="view-button"
                >
                  View
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-xl border border-line-step bg-card p-6">
        <h2 className="titles">{languagesSession.title}</h2>
        <p className="text-muted mt-1 mb-6">{languagesSession.motive}</p>
        <div className="rounded-xl border border-line-step bg-card p-6">
          <dl className="grid overflow-hidden rounded-xl border border-line-step divide-y divide-line-step md:grid-cols-2 md:divide-y-0 md:divide-x">
            <div className="flex flex-col items-center p-6">
              <dt className="text-muted">{languages[0].languagept}</dt>
              <dd className="font-bold">{languages[0].levelpt}</dd>
            </div>
            <div className="flex flex-col items-center p-6">
              <dt className="text-muted">{languages[1].language}</dt>
              <dd className="font-bold">{languages[1].level}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between gap-4">
        <div className="rounded-xl border border-line-step bg-card p-1.5 w-full flex flex-col">
          <div className="flex flex-col p-4 gap-5 flex-1">
            <p className="text-positive-title max-w-2xl text-pretty md:text-lg font-bold sm:shrink-0">
              {whatICanDoInBat}
            </p>

            <div className="flex flex-col px-4">
              <ul className="flex flex-wrap gap-2 list-disc">
                {whatICanDoInBatList.map((ICan) => (
                  <li key={ICan}>{ICan}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-line-step bg-effort p-1.5 w-full flex flex-col">
          <div className="flex flex-col p-4 gap-5 flex-1">
            <h3 className="text-effort-title font-bold md:text-lg">
              {WhatStillTakesEffort}
            </h3>
            <ul className="flex flex-col gap-1 list-disc pl-5">
              {WhatStillTakesEffortList.map((effortItem) => (
                <li key={effortItem}>{effortItem}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <Footer />
    </section>
  );
}
