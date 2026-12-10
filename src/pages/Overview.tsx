export function Overview() {
  return (
    <section className="mx-auto flex max-w-5xl flex-col gap-10 px-0 py-4 text-left md:gap-14 md:py-12">
      <div className="flex flex-col gap-5 justify-center items-center">
        <h1 className="max-w-4xl text-3xl font-bold text-balance text-primary italic md:text-5xl md:leading-tight">
          I build and run the internal systems companies work in every day
        </h1>

        <p className="max-w-2xl text-lg text-pretty text-center text-muted">
          Full-stack developer working with React, Next.js, and NestJS. I'm the
          only developer on a workplace safety platform that covers 5,000+
          employees. Based in Brazil, moving to Dublin in 2027.
        </p>
      </div>

      {/* <div className="overflow-hidden rounded border border-line">
        <div className="flex items-center justify-between gap-4 border-b border-line bg-surface px-5 py-3 md:px-8">
          <h2 className="text-xl font-bold">Status</h2>
          <p className="rounded bg-primary px-3 py-1 font-bold text-white">
            Open to work
          </p>
        </div>

        <div className="flex flex-col gap-4 px-5 py-8 md:px-8 md:py-10">
          <div className="flex items-center" aria-hidden="true">
            <span className="size-4 rounded-full bg-primary"></span>
            <span className="h-0.5 flex-1 bg-line"></span>
            <span className="size-4 rounded-full border-4 border-primary"></span>
          </div>

          <dl className="flex justify-between gap-6">
            <div>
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

        <dl className="flex flex-wrap items-baseline justify-between gap-x-6 border-t border-line px-5 py-4 md:px-8">
          <dt className="text-muted">Studying for</dt>
          <dd className="text-lg font-bold">Microsoft SC-900</dd>
        </dl>
      </div> */}

      <div className="flex flex-col w-full">
        <div className="flex justify-between py-2 px-4 bg-surface border-step">
          <h3 className="font-bold">Status</h3>
          <h3 className="bg-primary text-white px-3 py-1 rounded-md">
            Open to work
          </h3>
        </div>

        <div className="border border-step">
          <div className=" w-full p-10 flex items-center justify-between">
            <span className="size-4 rounded-full bg-primary"></span>
            <span className="h-0.5 flex-1 bg-line"></span>
            <span className="size-4 rounded-full border-4 border-primary"></span>
          </div>
          <div className="flex justify-between gap-6 px-10 py-4">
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
          </div>
        </div>

        <div className="flex justify-between p-4 bg-surface border-step">
          <h3 className="text-muted">Studying for</h3>
          <h3 className="font-bold">Microsoft SC-900</h3>
        </div>
      </div>
    </section>
  );
}
