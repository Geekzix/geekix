const modules = [
  {
    index: "01",
    title: "Operations",
    detail: "Manage work with clarity",
  },
  {
    index: "02",
    title: "Workflows",
    detail: "Connect processes end to end",
  },
  {
    index: "03",
    title: "Decisions",
    detail: "See the whole picture",
  },
];

export function BusinessStage() {
  return (
    <figure className="tone-dark overflow-hidden rounded-[var(--radius-lg)] border border-paper/12 bg-stage-dark text-paper">
      <div className="relative aspect-[5/4] w-full overflow-hidden sm:aspect-[16/11]">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-line-grid-light opacity-80"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_18%,rgba(200,241,105,0.14),transparent_42%)]"
        />

        <div className="relative flex h-full flex-col p-5 sm:p-7">
          <div className="flex items-center justify-between gap-4 font-mono text-[0.625rem] font-medium uppercase leading-none tracking-[0.15em] text-paper/55">
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="h-1.5 w-1.5 bg-lime" />
              Geekix Business
            </span>
            <span>Concept study</span>
          </div>

          <div className="relative mt-8 flex flex-1 flex-col justify-center">
            <div
              aria-hidden="true"
              className="absolute bottom-6 left-[7px] top-6 w-px bg-paper/20 sm:left-[11px]"
            />
            <div className="relative flex flex-col gap-3 sm:gap-4">
              {modules.map((module, index) => (
                <div
                  key={module.index}
                  className={`relative flex items-center ${
                    index === 1 ? "sm:justify-end" : ""
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute left-[3px] top-1/2 z-10 h-[9px] w-[9px] -translate-y-1/2 sm:left-[7px] ${
                      index === 0 ? "bg-lime" : "bg-paper/45"
                    }`}
                  />
                  <div
                    className={`ml-7 flex w-[82%] items-center gap-3 rounded-md border border-paper/15 bg-[#1c1c1b] p-3.5 sm:ml-10 sm:w-[72%] sm:gap-4 sm:p-4 ${
                      index === 1 ? "sm:ml-0 sm:mr-10" : ""
                    }`}
                  >
                    <span
                      className={`h-9 w-1 shrink-0 rounded-full ${
                        index === 0 ? "bg-lime" : "bg-paper/20"
                      }`}
                      aria-hidden="true"
                    />
                    <span className="min-w-0">
                      <span className="flex items-baseline gap-2">
                        <span className="font-mono text-[0.5625rem] tracking-[0.14em] text-paper/60">
                          {module.index}
                        </span>
                        <span className="text-[clamp(0.95rem,1.7vw,1.15rem)] font-medium leading-tight tracking-[-0.025em]">
                          {module.title}
                        </span>
                      </span>
                      <span className="mt-1 block text-[0.75rem] leading-snug text-paper/55 sm:text-xs">
                        {module.detail}
                      </span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between gap-4 border-t border-paper/10 pt-4 font-mono text-[0.625rem] font-medium uppercase leading-none tracking-[0.14em] text-paper/55">
            <span>Connected operations</span>
            <span aria-hidden="true" className="text-paper/70">
              Structure / 02
            </span>
          </div>
        </div>
      </div>
      <figcaption className="flex items-center justify-between gap-4 border-t border-paper/10 bg-[#101010] px-5 py-3 font-mono text-[0.625rem] font-medium uppercase leading-none tracking-[0.14em] text-paper/55 sm:px-6">
        <span>Structure first</span>
        <span aria-hidden="true" className="text-paper/70">
          GX / B
        </span>
      </figcaption>
    </figure>
  );
}
