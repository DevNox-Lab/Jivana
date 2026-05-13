import { useEffect, useState } from 'react';
import { Menu, X, Phone, CalendarHeart } from 'lucide-react';
import { businessData, navLinks } from '../data/businessData';
import Logo from './Logo';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/85 backdrop-blur-xl border-b border-charcoal-100/80 shadow-soft'
          : 'bg-transparent'
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between sm:h-20">
        <Logo />

        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`px-3 py-2 text-sm font-medium transition-colors rounded-full ${
                scrolled
                  ? 'text-charcoal-700 hover:text-ocean-700 hover:bg-ocean-50'
                  : 'text-charcoal-800 hover:text-ocean-800 hover:bg-white/60'
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <a href={businessData.phoneHref} className="btn-ghost">
            <Phone className="h-4 w-4" strokeWidth={2} />
            <span className="hidden xl:inline">Call Now</span>
            <span className="xl:hidden">Call</span>
          </a>
          <a href="#reserve" className="btn-primary">
            <CalendarHeart className="h-4 w-4" strokeWidth={2} />
            Reserve
          </a>
        </div>

        <button
          type="button"
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/80 backdrop-blur border border-charcoal-100 text-charcoal-800"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-300 ${
          open ? 'max-h-[28rem] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="container-x pb-6">
          <div className="rounded-2xl border border-charcoal-100 bg-white/95 backdrop-blur-xl shadow-soft p-4">
            <nav className="flex flex-col">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="px-3 py-3 text-sm font-medium text-charcoal-800 hover:text-ocean-700 hover:bg-ocean-50 rounded-xl"
                >
                  {l.label}
                </a>
              ))}
            </nav>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <a href={businessData.phoneHref} className="btn-ghost">
                <Phone className="h-4 w-4" /> Call Now
              </a>
              <a href="#reserve" onClick={() => setOpen(false)} className="btn-primary">
                <CalendarHeart className="h-4 w-4" /> Reserve
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
