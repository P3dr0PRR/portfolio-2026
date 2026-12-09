import { NavLink } from 'react-router'

const navigationItems = [
    { label: 'Overview', path: '/', icon: 'fa-house' },
    { label: 'Projects', path: '/projects', icon: 'fa-folder' },
    { label: 'Experience', path: '/experience', icon: 'fa-briefcase' },
    { label: 'About', path: '/about', icon: 'fa-user' },
]

const socialItems = [
    { label: 'GitHub', url: 'https://github.com/P3dr0PRR', icon: 'fa-github' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/pedrocadev', icon: 'fa-linkedin' },
]

export function Sidebar() {
    return (
        <aside className="sticky top-0 z-10 flex flex-col bg-surface border-r border-line md:h-screen">
            <div className="flex items-center justify-between px-2">
                <div className="flex flex-col items-start p-6">
                    <h2 className="text-xl italic font-bold text-primary">Pedro Paulo</h2>
                    <p className="text-base text-muted">Full-Stack Developer</p>
                </div>
                <nav className="flex gap-4 px-4 md:hidden">
                    {socialItems.map(({ label, url, icon }) => (
                        <a key={url} className="mobile-sidebar-link " href={url} target="_blank" rel="noreferrer">
                            <i className={`fa-brands ${icon} text-xl`} aria-hidden="true"></i>
                            {label}
                        </a>
                    ))}
                </nav>
            </div>

            <div className="flex flex-col flex-1 justify-between gap-4 min-h-0 overflow-y-auto">
                <nav className="hidden flex-col gap-2 p-4 md:flex">
                    {navigationItems.map(({ label, path, icon }) => (
                        <NavLink key={path} className="sidebar-link hover-line" to={path}>
                            <i className={`fa-solid ${icon} text-xl`} aria-hidden="true"></i>
                            {label}
                        </NavLink>
                    ))}
                </nav>
                <nav className="hidden flex-col gap-2 p-4 md:flex">
                    {socialItems.map(({ label, url, icon }) => (
                        <a key={url} className="sidebar-link" href={url} target="_blank" rel="noreferrer">
                            <i className={`fa-brands ${icon} text-xl`} aria-hidden="true"></i>
                            {label}
                        </a>
                    ))}
                </nav>
            </div>

            <nav className="fixed inset-x-0 bottom-0 grid grid-cols-4 bg-link text-black md:hidden">
                {navigationItems.map(({ label, path, icon }) => (
                    <NavLink key={path} className="mobile-sidebar-link" to={path}>
                        <i className={`fa-solid ${icon} text-xl`} aria-hidden="true"></i>
                        {label}
                    </NavLink>
                ))}
            </nav>
        </aside>
    )
}