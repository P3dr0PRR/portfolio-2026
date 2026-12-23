export function Footer() {
  return (
    <div className="hidden flex-col gap-2 p-4 text-sm text-muted md:flex items-center">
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
    </div>
  );
}
