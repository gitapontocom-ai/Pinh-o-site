import { useState, useEffect } from 'react';

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Floating reserve button */}
      <a
        href="#reserve"
        aria-label="Reserve a table"
        className={`fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-gold shadow-2xl flex items-center justify-center no-underline transition-all duration-500 hover:bg-gold-light hover:scale-110 active:scale-95 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
        style={{ boxShadow: '0 8px 32px rgba(212,175,119,0.4)' }}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#0a1f1f"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
          <line x1="8" y1="14" x2="8" y2="14" strokeWidth="2.5" />
          <line x1="12" y1="14" x2="12" y2="14" strokeWidth="2.5" />
          <line x1="16" y1="14" x2="16" y2="14" strokeWidth="2.5" />
        </svg>
      </a>

      {/* Sticky phone bar on mobile only */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-30 md:hidden transition-all duration-500 ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
        }`}
      >
        <a
          href="tel:+351282769643"
          className="flex items-center justify-center gap-3 bg-ocean border-t border-gold/20 py-4 no-underline"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#d4af77"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012.18 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.29 6.29l1.28-1.29a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
          </svg>
          <span className="text-gold text-sm font-medium tracking-wide">
            +351 282 769 643
          </span>
          <span className="text-beige/50 text-xs">· Call to Reserve</span>
        </a>
      </div>
    </>
  );
}
