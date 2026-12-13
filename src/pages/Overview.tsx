import {
  getReleaseStepState,
  releaseSteps,
  currentStepIndex,
  DataOfMilestone,
} from "./Overview.ts";

export function Overview() {
  return (
    <section className="mx-auto flex max-w-5xl flex-col gap-10 px-0 py-4 md:gap-14 md:py-12">
      {/* <div className="flex flex-col gap-5 justify-center items-center">
        <h1 className="max-w-4xl text-center text-3xl font-bold text-balance text-primary italic md:text-5xl md:leading-tight">
          I build and run the internal systems companies work in every day
        </h1>

        <p className="max-w-2xl text-lg text-pretty text-center text-muted">
          Full-stack developer working with React, Next.js, and NestJS. I'm the
          only developer on a workplace safety platform that covers 5,000+
          employees. Based in Brazil, moving to Dublin in 2027.
        </p>
      </div>
      <div className="flex flex-col w-full border-step">
        <div className="flex items-center justify-between py-2 px-4 bg-surface border-step">
          <h2 className="font-bold">Status</h2>
          <p className="bg-primary text-white px-3 py-1 rounded-md transition-all hover:scale-105">
            Open to work
          </p>
        </div>

        <div className="border border-step">
          <div className=" w-full px-4 pt-8 flex items-center justify-between">
            <span className="size-4 rounded-full bg-primary"></span>
            <span className="h-0.5 flex-1 bg-line"></span>
            <span className="size-4 rounded-full border-4 border-primary"></span>
          </div>
          <dl className="flex justify-between gap-6 px-4 pt-3 pb-8">
            <div className="text-left">
              <dt className="text-muted">Based in</dt>
              <dd className="text-lg font-bold md:text-2xl">
                Uberlândia, Brazil
              </dd>
            </div>
            <div className="text-right">
              <dt className="text-muted">Next stop</dt>
              <dd className="text-lg font-bold md:text-2xl">
                Dublin, Ireland, May 2027
              </dd>
            </div>
          </dl>
        </div>

        <dl className="flex items-center justify-between p-4 bg-surface border-step">
          <dt className="text-muted">Studying for</dt>
          <dd className="font-bold">Microsoft SC-900</dd>
        </dl>
      </div>

      <div className="flex flex-col w-full border-step">
        <div className="flex items-center justify-between py-2 px-4 bg-surface border-step">
          <h2 className="font-bold">Next project</h2>
          <p className="bg-white text-primary border-2 border-primary px-2 rounded-md transition-all hover:scale-105">
            In progress
          </p>
        </div>

        <div className="border border-step flex flex-col gap-4 p-4">
          <p className="text-lg font-bold md:text-2xl">Permit Watch</p>
          <p className="text-muted">
            Helps companies in Ireland keep track of their employees'
            immigration permissions, so no one misses an expiry date.
          </p>
        </div>

        <ol className="grid grid-cols-[repeat(3,1fr)_auto] p-4 border-step">
          {releaseSteps.map((step, index) => {
            const state = getReleaseStepState(
              index,
              currentStepIndex,
              releaseSteps.length,
            );

            return (
              <li key={step} className="flex flex-col gap-3">
                <div className="flex items-center">
                  <span
                    className={`size-4 shrink-0 rounded-full border-4 border-primary ${
                      state.isReached ? "bg-primary" : ""
                    }`}
                  />

                  {!state.isLastStep && (
                    <span
                      className={`h-0.5 flex-1 ${
                        state.isReached && !state.isCurrent
                          ? "bg-primary"
                          : "bg-line"
                      }`}
                    />
                  )}
                </div>

                <span className={state.isCurrent ? "font-bold" : "text-muted"}>
                  {step}
                </span>
              </li>
            );
          })}
        </ol>

        <dl className="flex items-center justify-between p-4 bg-surface border-step">
          <dt className="text-muted">Built with</dt>
          <dd className="font-bold">Next.js, NestJS, Prisma, PostgreSQL</dd>
        </dl>
      </div>

      <div className="flex flex-col w-full border-step">
        <div className="flex items-center w-full py-2 px-4 gap-4 bg-surface border-step">
          <h2 className="font-bold">Milestones</h2>
          <i className="fa-solid fa-trophy text-xl" aria-hidden="true"></i>
        </div>

        {DataOfMilestone.map((milestone, index) => (
          <div
            key={milestone.description}
            className="flex gap-4 p-4 border-step items-center"
          >
            <span
              className={`size-4 shrink-0 rounded-full border-4 border-primary ${
                index === 0 ? "bg-primary" : ""
              }`}
            />
            <dl className="flex gap-2">
              <dt className="shrink-0 font-bold whitespace-nowrap">
                {milestone.date}
              </dt>
              <dd className="text-muted">{milestone.description}</dd>
            </dl>
          </div>
        ))}
      </div> */}
    </section>
  );
}
