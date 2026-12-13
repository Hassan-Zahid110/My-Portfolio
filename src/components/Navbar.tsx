import type React from 'react';

function handleNavClick(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
  e.preventDefault();
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
      inline: 'nearest',
    });
  }
}

export default function Navbar() {
  return (
    <header className="absolute top-0 left-0 right-0 z-30 p-4 sm:p-6">
      <nav className="container flex flex-wrap items-center justify-between gap-x-8 gap-y-2.5 mx-auto px-1 sm:px-4">
        {/* Minimal Brand Wordmark matching reference navbar */}
        <a
          href="#top"
          className="shrink-0 font-pixel text-sm sm:text-lg font-bold tracking-wider text-white [text-shadow:_0_2px_4px_rgb(0_0_0_/_45%)] hover:opacity-90 transition"
        >
          HASSAN.
        </a>

        {/* Navigation Links */}
        <div className="flex items-center gap-3.5 text-xs font-medium text-white/90 whitespace-nowrap sm:gap-6 sm:text-sm [text-shadow:_0_1px_3px_rgb(0_0_0_/_45%)]">
          <a
            href="#about"
            onClick={(e) => handleNavClick(e, 'about')}
            className="transition hover:text-white"
          >
            About
          </a>
          <a
            href="#projects"
            onClick={(e) => handleNavClick(e, 'projects')}
            className="transition hover:text-white"
          >
            Projects
          </a>
          <a
            href="#case-study"
            onClick={(e) => handleNavClick(e, 'case-study')}
            className="transition hover:text-white"
          >
            Case Study
          </a>
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, 'contact')}
            className="transition hover:text-white"
          >
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
}
