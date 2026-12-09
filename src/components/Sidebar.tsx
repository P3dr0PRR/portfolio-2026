export function Sidebar() {
    return (
        <aside className="sticky top-0 z-10 flex flex-col bg-surface border-r border-line md:h-screen">
            <div className=" flex items-center justify-between px-2">
<div className="flex flex-col items-start p-6">
                <h2 className="text-xl italic font-bold text-primary">Pedro Paulo</h2>
                <p className="text-base text-muted">Full-Stack Developer</p>
            </div>
           <nav className="flex gap-4 px-4 md:hidden">
    <a className="mobile-sidebar-link" href="https://github.com/P3dr0PRR" target="_blank" rel="noreferrer">
        <i className="fa-brands fa-github text-xl" aria-hidden="true"></i>
        GitHub
    </a>
    <a className="mobile-sidebar-link" href="https://www.linkedin.com/in/pedrocadev" target="_blank" rel="noreferrer">
        <i className="fa-brands fa-linkedin text-xl" aria-hidden="true"></i>
        LinkedIn
    </a>
</nav>
            </div>
            <div className="flex flex-col flex-1 justify-between gap-4 min-h-0 overflow-y-auto">
              <nav className="hidden flex-col gap-2 p-4 md:flex">
                      <a className="sidebar-link" href="#Overview">
        <i className="fa-solid fa-house text-xl" aria-hidden="true"></i>
        Overview
    </a>

      <a className="sidebar-link" href="#Projects">
        <i className="fa-solid fa-folder text-xl" aria-hidden="true"></i>
        Projects
    </a>

      <a className="sidebar-link" href="#Experience">
        <i className="fa-solid fa-briefcase text-xl" aria-hidden="true"></i>
        Experience
    </a>

                     <a className="sidebar-link" href="#About">
        <i className="fa-solid fa-user text-xl" aria-hidden="true"></i>
        About
    </a>
                </nav>
                <nav className="hidden md:flex flex-col gap-2 p-4">

                  <a className="sidebar-link" href="https://github.com/P3dr0PRR" target="_blank" rel="noreferrer">
        <i className="fa-brands fa-github text-xl" aria-hidden="true"></i>
        GitHub
    </a>


                     <a className="sidebar-link" href="https://www.linkedin.com/in/pedrocadev" target="_blank" rel="noreferrer">
        <i className="fa-brands fa-linkedin text-xl" aria-hidden="true"></i>
        LinkedIn
    </a>
                </nav>
            </div>
           <nav className="fixed inset-x-0 bottom-0 grid grid-cols-4 bg-link text-black md:hidden">
    <a className="mobile-sidebar-link" href="#overview">
        <i className="fa-solid fa-house text-xl" aria-hidden="true"></i>
        Overview
    </a>
    <a className="mobile-sidebar-link" href="#projects">
        <i className="fa-solid fa-folder text-xl" aria-hidden="true"></i>
        Projects
    </a>
    <a className="mobile-sidebar-link" href="#experience">
        <i className="fa-solid fa-briefcase text-xl" aria-hidden="true"></i>
        Experience
    </a>
    <a className="mobile-sidebar-link" href="#about">
        <i className="fa-solid fa-user text-xl" aria-hidden="true"></i>
        About
    </a>
</nav>
        </aside>
    )
}