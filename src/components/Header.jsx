import { useState, useEffect } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { VscCode } from "react-icons/vsc";

function Header({ activeSection, onNavigate, sections }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (id) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "py-3 bg-bg/80 backdrop-blur-xl border-b border-border"
            : "py-5 bg-transparent"
        }`}
      >
        <div className="container flex items-center justify-between">
          {/* Logo - scrolls to home */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2 group"
            aria-label="Anurag.dev - Home"
          >
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center group-hover:scale-110 transition-transform">
              <VscCode className="text-bg text-sm" />
            </div>
            <span className="font-bold text-fg tracking-tight text-sm mono">
              Anurag<span className="text-accent">.</span>dev
            </span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1" role="navigation" aria-label="Main navigation">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => handleNavClick(section.id)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                  activeSection === section.id
                    ? "text-accent bg-accent-dim"
                    : "text-fg-muted hover:text-fg hover:bg-bg-elevated"
                }`}
              >
                {section.label}
              </button>
            ))}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/anurag-rajput-work"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary hidden md:inline-flex"
              aria-label="GitHub Profile"
            >
              GitHub
            </a>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="btn-ghost md:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <HiX className="icon-md" /> : <HiMenuAlt3 className="icon-md" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div id="mobile-menu" className="fixed inset-0 z-40 md:hidden pt-20 px-4 animate-fade-in">
          <div className="card rounded-xl p-6 border border-border space-y-2 max-w-sm mx-auto mt-4">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => handleNavClick(section.id)}
                className={`block w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeSection === section.id
                    ? "bg-accent-dim text-accent"
                    : "text-fg-muted hover:text-fg hover:bg-bg-elevated"
                }`}
              >
                {section.label}
              </button>
            ))}
            <div className="pt-2 border-t border-border">
              <a
                href="https://github.com/anurag-rajput-work"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary w-full justify-center"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Header;