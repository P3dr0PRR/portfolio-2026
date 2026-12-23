import { useRef, useState } from "react";
import { lastUpdated } from "../Overview/OverviewContent.ts";
import { Header } from "../../components/header.tsx";
import {
  buildSrcSet,
  photoSizes,
  bio,
  shortDesc,
  details,
  why,
  whyDetails,
  whyIBuild,
  aboutWhyLinksItems,
  howIWork,
  languagesSession,
  languages,
  whatICanDoInBat,
  whatICanDoInBatList,
  WhatStillTakesEffort,
  WhatStillTakesEffortList,
  LetsTalk,
} from "./AboutContent.ts";

import {
  contactEmail,
  cvFile,
  overviewIcons,
} from "../Overview/OverviewContent.ts";

const [emailUser, emailDomain] = contactEmail.split("@");
const copiedFeedbackDurationInMs = 2000;

export function About() {
  const [isEmailCopied, setIsEmailCopied] = useState(false);
  const copiedFeedbackTimeout = useRef<number | undefined>(undefined);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setIsEmailCopied(true);
      window.clearTimeout(copiedFeedbackTimeout.current);
      copiedFeedbackTimeout.current = window.setTimeout(
        () => setIsEmailCopied(false),
        copiedFeedbackDurationInMs,
      );
    } catch {
      setIsEmailCopied(false);
    }
  }

  return (
    <section className="mx-auto max-w-6xl items-stretch gap-8 px-4 py-6 md:gap-10 md:px-8 md:py-10">
      <header className="flex flex-col items-center gap-1 md:flex-row md:items-baseline md:justify-between">
        <h1 className="text-2xl md:text-3xl">About</h1>
        <p className="text-sm text-muted">Last updated {lastUpdated}</p>
      </header>

      <Header />

      <div className="rounded-xl border border-line-step bg-card p-1.5">
        <div className="flex flex-col-reverse gap-8 xl:flex-row-reverse xl:items-stretch xl:gap-10">
          <div className="flex min-w-0 flex-1 flex-col justify-evenly gap-5">
            <h2 className="text-4xl font-bold italic text-primary md:text-5xl">
              Pedro Paulo
            </h2>
            <p className="max-w-2xl text-muted text-pretty md:text-md">
              {shortDesc}
            </p>
            <p className="max-w-2xl text-pretty md:text-lg">{bio}</p>
            <div className="flex flex-col gap-px overflow-hidden rounded-xl border border-gray-300 bg-gray-300 xl:flex-row">
              {details.map((detail) => (
                <div
                  key={detail.label}
                  className="flex flex-1 flex-col gap-2 bg-card p-5"
                >
                  <div className="flex flex-col justify-between h-full">
                    <p className="text-muted">{detail.label}</p>
                    <p className="text-sm text-line">{detail.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center gap-4">
            <picture className="mx-auto block w-full max-w-100">
              <source
                type="image/avif"
                srcSet={buildSrcSet("avif")}
                sizes={photoSizes}
              />
              <source
                type="image/webp"
                srcSet={buildSrcSet("webp")}
                sizes={photoSizes}
              />
              <img
                src="/images/pedro-800.jpg"
                srcSet={buildSrcSet("jpg")}
                sizes={photoSizes}
                alt="Pedro Paulo Ribeiro Rocha"
                width={800}
                height={1000}
                fetchPriority="high"
                className="h-auto w-full rounded-lg"
              />
            </picture>
            <p className="text-sm text-muted">Last updated {lastUpdated}</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between gap-4">
        <div className="rounded-xl border border-line-step bg-card p-1.5 w-full flex flex-col">
          <div className="flex flex-col p-4 gap-5 flex-1">
            {why.map((why) => (
              <div key={why.place} className="flex flex-col gap-2 bg-card">
                <div className="flex flex-col justify-between h-full">
                  <p className="font-bold sm:shrink-0">{why.place}</p>
                  <p className="text-sm">{why.motive}</p>
                </div>
              </div>
            ))}
            <div className="flex flex-col gap-2 mt-auto">
              <ul className="flex flex-wrap gap-2">
                {whyDetails.map((details) => (
                  <li key={details} className="stacks">
                    {details}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-line-step bg-card-project p-1.5 w-full flex flex-col justify-between">
          <div className="flex flex-col p-4 gap-5 flex-1">
            {whyIBuild.map((title) => (
              <div key={title.title} className="flex flex-col gap-2 bg-none">
                <div className="flex flex-col justify-between h-full">
                  <p className="font-bold sm:shrink-0">{title.title}</p>
                  <p className="text-sm">{title.motive}</p>
                </div>
              </div>
            ))}
            <div className="flex flex-col items-start gap-2 mt-auto">
              <ul className="flex justify-between gap-2">
                <a
                  href={aboutWhyLinksItems.find((item) => "href" in item)?.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="primary-button"
                >
                  {aboutWhyLinksItems.find((item) => "href" in item)?.label}
                </a>

                <a
                  href={
                    aboutWhyLinksItems.find((item) => "hrefLabel" in item)
                      ?.hrefLabel
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="action-button"
                >
                  {
                    aboutWhyLinksItems.find((item) => "hrefLabel" in item)
                      ?.demoLabel
                  }
                  {(() => {
                    const Icon = aboutWhyLinksItems.find(
                      (item) => item.icon,
                    )?.icon;
                    return Icon ? <Icon size={16} /> : null;
                  })()}
                </a>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-line-step bg-card p-6">
        <h2 className="titles">{howIWork.title}</h2>
        <p className="text-muted mt-1 mb-6">{howIWork.how}</p>

        <dl className="grid gap-6 md:grid-cols-4 md:gap-0 md:divide-x md:divide-line-step">
          {howIWork.habits.map((habit) => (
            <div
              key={habit.habitName}
              className="flex flex-col gap-2 md:px-5 md:first:pl-0 md:last:pr-0"
            >
              <dt className="font-bold text-lg text-primary">
                {habit.habitName}
              </dt>
              <dd className="text-pretty">{habit.habitDesc}</dd>
              <dd className="text-sm text-muted">{habit.why}</dd>
            </div>
          ))}
        </dl>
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

      <div className="flex flex-col md:flex-row gap-8 rounded-xl border border-line-step bg-card p-6">
        <div className="flex flex-col justify-evenly">
          <h2 className="titles">{LetsTalk.title}</h2>
          <p className="text-muted mt-1 mb-6">{LetsTalk.phrase}</p>
        </div>

        <div className="flex w-full flex-col gap-2 md:max-w-md xl:w-96 xl:shrink-0">
          <p className="font-semibold text-muted">Contact</p>

          <div className="flex items-center gap-2 rounded-xl border border-line-step bg-card py-1.5 pr-1.5 pl-3">
            <span className="min-w-0 flex-1 text-sm text-muted">
              {emailUser}@<wbr />
              {emailDomain}
            </span>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="action-button"
            >
              {isEmailCopied ? (
                <overviewIcons.emailCopied size={16} aria-hidden="true" />
              ) : (
                <overviewIcons.copyEmail size={16} aria-hidden="true" />
              )}
              <span aria-live="polite">
                {isEmailCopied ? "Copied" : "Copy"}
              </span>
            </button>
          </div>

          <a
            href={cvFile.path}
            download={cvFile.downloadName}
            className="primary-button"
          >
            <overviewIcons.downloadCv size={16} aria-hidden="true" />
            Download CV (PDF)
          </a>
        </div>
      </div>
      <footer className="hidden flex-col gap-2 p-4 text-sm text-muted md:flex items-center">
        <a
          href="https://github.com/P3dr0PRR/portfolio-2026"
          target="_blank"
          rel="noreferrer"
          className="text-primary sidebar-link"
        >
          Source code of this site
        </a>
        <p className="text-center">
          &copy; {new Date().getFullYear()} Pedro Paulo
        </p>
      </footer>
    </section>
  );
}
