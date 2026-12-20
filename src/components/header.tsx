import { statusItems } from "./headerContent.ts";

export function Header() {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-line-step bg-card p-3 lg:flex-row lg:items-center lg:gap-6 lg:px-4">
      <p className="inline-flex items-center gap-2 self-start whitespace-nowrap rounded-full bg-status px-3 py-1 font-bold text-status-foreground lg:self-auto">
        <span
          aria-hidden="true"
          className="size-2 rounded-full bg-status-foreground"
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
  );
}
