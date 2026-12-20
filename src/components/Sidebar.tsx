import { NavLink } from "react-router";
import { navigationItems, socialItems } from "./SidebarContent";

export function Sidebar() {
  return (
    <aside className="sticky top-0 z-10 flex flex-col bg-surface border-r border-line md:h-screen">
      <div className="flex items-center justify-between border-b border-line px-2 md:border-b-0">
        <div className="flex flex-col items-start p-6">
          <h2 className="text-xl italic font-bold text-primary">Pedro Paulo</h2>
          <p className="text-base">Full-Stack Developer</p>
        </div>
        <nav className="flex gap-4 px-4 md:hidden">
          {socialItems.map(({ label, url, icon }) => (
            <a
              key={url}
              className="mobile-sidebar-link "
              href={url}
              target="_blank"
              rel="noreferrer"
            >
              <i className={`fa-brands ${icon} text-xl`} aria-hidden="true" />
              {label}
            </a>
          ))}
        </nav>
      </div>

      <div className="flex flex-col flex-1 justify-between gap-4 min-h-0 overflow-y-auto">
        <nav className="hidden flex-col gap-2 p-4 md:flex">
          {navigationItems.map(({ label, path, icon: Icon }) => (
            <NavLink key={path} className="sidebar-link hover-line" to={path}>
              <Icon size={20} aria-hidden="true" />
              {label}
            </NavLink>
          ))}
        </nav>
        <nav className="hidden flex-col gap-2 p-4 md:flex">
          {socialItems.map(({ label, url, icon }) => (
            <a
              key={url}
              className="sidebar-link bg-slate-400/60 shadow-2xl"
              href={url}
              target="_blank"
              rel="noreferrer"
            >
              <i className={`fa-brands ${icon} text-xl`} aria-hidden="true" />
              {label}
            </a>
          ))}
        </nav>
      </div>

      <nav className="fixed inset-x-0 bottom-0 grid grid-cols-5 bg-link-active text-black md:hidden bg-surface border-t border-line">
        {navigationItems.map(({ label, path, icon: Icon }) => (
          <NavLink key={path} className="mobile-sidebar-link" to={path}>
            <Icon size={20} aria-hidden="true" />
            {label}
          </NavLink>
        ))}
      </nav>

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
    </aside>
  );
}
