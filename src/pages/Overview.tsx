import { useEffect, useRef, useState } from "react";
import {
  bio,
  ProjectBio,
  contactEmail,
  cvFile,
  lastUpdated,
  stacks,
  statusItems,
  featuredProject,
  aboutMe,
  metrics,
  whatIDo,
  overviewIcons,
  type CopiedFeedbackTimeoutId,
} from "./Overview.ts";

const copiedFeedbackDurationInMs = 2000;
const [emailUser, emailDomain] = contactEmail.split("@");

export function Overview() {
  const [isEmailCopied, setIsEmailCopied] = useState(false);
  const copiedFeedbackTimeout = useRef<CopiedFeedbackTimeoutId>(undefined);

  useEffect(() => {
    return () => window.clearTimeout(copiedFeedbackTimeout.current);
  }, []);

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
        <h1 className="text-2xl md:text-3xl">Overview</h1>
        <p className="text-sm text-muted">Last updated {lastUpdated}</p>
      </header>

      <div className="flex flex-col gap-3 rounded-xl border-step bg-bg-cards p-3 lg:flex-row lg:items-center lg:gap-6 lg:px-4">
        <p className="inline-flex items-center gap-2 self-start whitespace-nowrap rounded-full bg-bg-status px-3 py-1 font-bold text-green-800 lg:self-auto">
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-status-span"
          />
          Open to work
        </p>

        <ul className="flex list-disc flex-col gap-1.5 pl-5 sm:flex-row sm:flex-wrap sm:gap-x-8">
          {statusItems.map((statusItem) => (
            <li key={statusItem.text}>
              {statusItem.text}{" "}
              <span className="font-bold">{statusItem.highlight}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-8 xl:flex-row xl:items-start xl:gap-10">
        <div className="flex min-w-0 flex-1 flex-col gap-5">
          <h2 className="text-4xl font-bold italic text-primary md:text-5xl">
            Pedro Paulo
          </h2>

          <p className="max-w-2xl text-base text-pretty md:text-lg">{bio}</p>

          <div className="flex flex-col gap-2">
            <p className="font-semibold text-muted">Stack</p>
            <ul className="flex flex-wrap gap-2">
              {stacks.map((stack) => (
                <li key={stack} className="stacks">
                  {stack}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex w-full flex-col gap-2 md:max-w-md xl:w-96 xl:shrink-0">
          <p className="font-semibold text-muted">Contact</p>

          <div className="flex items-center gap-2 rounded-xl border-step bg-bg-cards py-1.5 pr-1.5 pl-3">
            <span className="min-w-0 flex-1 text-sm text-muted">
              {emailUser}@<wbr />
              {emailDomain}
            </span>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="copy-button"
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

      <hr className="divisor" />
      <div className="flex flex-col gap-8 xl:flex-row-reverse xl:items-stretch xl:gap-10">
        <article className="flex flex-col gap-3 rounded-xl bg-project-card p-5 xl:w-2/5">
          <img
            src="/projects/Enterprise-diagram.jpeg"
            alt="Enterprise diagram"
          />
          <p className="project-status">Current work</p>
          <h3 className="titles">Safety Induction Platform</h3>
          <p className="text-muted">{ProjectBio}</p>
          <dl className="flex flex-col gap-1.5">
            {featuredProject.details.map((detail) => (
              <div key={detail.topic} className="flex gap-2">
                <dt className="w-20 shrink-0 font-bold">{detail.topic}</dt>
                <dd>{detail.answer}</dd>
              </div>
            ))}
          </dl>
          <a
            href="/projects/safety-induction-platform"
            className="primary-button mt-auto"
          >
            Read the case study
          </a>
        </article>

        <div className="flex min-w-0 flex-1 flex-col gap-8">
          <div className="flex flex-col gap-3">
            <h2 className="titles">Details</h2>
            <dl className="flex flex-col">
              {aboutMe.map((detail) => (
                <div key={detail.topic}>
                  <div className="flex flex-col gap-1 py-3 last:border-b-0 sm:flex-row sm:gap-4">
                    <dt className="font-bold sm:w-40 sm:shrink-0">
                      {detail.topic}
                    </dt>
                    <dd className="flex flex-1 items-start justify-between gap-3">
                      <span>{detail.answer}</span>
                      {detail.status && (
                        <span className="inProgress shrink-0">
                          {detail.status}
                        </span>
                      )}
                    </dd>
                  </div>
                  <hr className="divisor" />
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="titles">In numbers</h2>
            <div className="numbers-box">
              <table className="numbers-table">
                <thead>
                  <tr>
                    <th scope="col" className="numbers-head w-[30%]">
                      Metric
                    </th>
                    <th scope="col" className="numbers-head w-[18%]">
                      Value
                    </th>
                    <th scope="col" className="numbers-head w-[52%]">
                      What it counts
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {metrics.map((metric) => (
                    <tr key={metric.metric} className="group">
                      <th scope="row" className="numbers-cell font-semibold">
                        {metric.metric}
                      </th>
                      <td className="numbers-cell whitespace-nowrap text-xl font-bold tabular-nums">
                        {metric.value}
                      </td>
                      <td className="numbers-cell">
                        {metric.isHighlighted ? (
                          <span className="flex gap-1.5 font-semibold text-green-700">
                            <overviewIcons.highlightedMetric
                              size={16}
                              aria-hidden="true"
                              className="mt-0.5 shrink-0"
                            />
                            {metric.whatItCounts}
                          </span>
                        ) : (
                          <span className="text-muted">
                            {metric.whatItCounts}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="titles">What I do</h2>
        <div className="flex flex-col gap-px overflow-hidden rounded-xl border border-gray-300 bg-gray-300 xl:flex-row">
          {whatIDo.map((workArea) => (
            <div
              key={workArea.area}
              className="flex flex-1 flex-col gap-2 bg-bg-cards p-5"
            >
              <div className="flex items-start gap-2 text-primary">
                <workArea.icon size={20} aria-hidden="true" />
                <h3 className="text-lg font-bold italic">{workArea.area}</h3>
              </div>
              <div className="flex flex-col justify-between h-full">
                <p className="text-muted">{workArea.description}</p>
                <p className="text-sm text-line">{workArea.tools}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
