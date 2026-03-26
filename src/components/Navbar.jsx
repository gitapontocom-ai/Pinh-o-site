import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'MENU', href: '#menu' },
    { label: 'OUR STORY', href: '#story' },
    { label: 'REVIEWS', href: '#reviews' },
    { label: 'RESERVE', href: '#reserve' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 nav-blur transition-all duration-500 ${
        scrolled
          ? 'bg-ocean/95 border-b border-gold/15 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group no-underline">
          <div className="w-10 h-10 rounded-full border-2 border-gold flex items-center justify-center bg-gold/10 group-hover:bg-gold/20 transition-colors duration-300">
            <span className="font-serif text-gold text-xl font-bold leading-none">P</span>
          </div>
          <span className="font-serif text-cream text-xl tracking-wide hidden sm:block">
            Pinhao
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-10">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="text-beige hover:text-gold tracking-widest text-xs font-medium transition-colors duration-300 no-underline relative group"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        {/* Right: Phone + CTA */}
        <div className="hidden lg:flex items-center gap-6">
          <a
            href="tel:+351282769643"
            className="text-beige hover:text-gold text-sm tracking-wide transition-colors duration-300 no-underline"
          >
            +351 282 769 643
          </a>
          <a href="#reserve" className="btn-gold text-xs px-6 py-3 no-underline">
            Reserve Now
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-gold transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-gold transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-gold transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-400 ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        } bg-ocean/98 border-t border-gold/15`}
      >
        <div className="px-6 py-6 flex flex-col gap-5">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="text-beige hover:text-gold tracking-widest text-sm font-medium transition-colors duration-300 no-underline"
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:+351282769643"
            className="text-beige hover:text-gold text-sm transition-colors no-underline"
          >
            +351 282 769 643
          </a>
          <a href="#reserve" onClick={() => setMenuOpen(false)} className="btn-gold text-xs text-center no-underline">
            Reserve Now
          </a>
        </div>
      </div>
    </nav>
  );
}
