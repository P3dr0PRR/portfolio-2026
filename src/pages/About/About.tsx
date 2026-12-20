import { lastUpdated } from "../Overview/OverviewContent.ts";
import { Header } from "../../components/header.tsx";
import {
  buildSrcSet,
  photoSizes,
  bio,
  shortDesc,
  details,
} from "./AboutContent.ts";

export function About() {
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
    </section>
  );
}
