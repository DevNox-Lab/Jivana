import { Instagram, Facebook, Phone, Mail, MapPin } from 'lucide-react';
import { businessData, navLinks } from '../data/businessData';

export default function Footer() {
  return (
    <footer className="bg-charcoal-900 text-sand-100/90">
      <div className="container-x py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="grid h-16 w-16 place-items-center overflow-hidden rounded-xl bg-charcoal-950 ring-1 ring-gold-400/40 shadow-glow-ocean">
                <img
                  src="/jivana-logo.png"
                  alt="Restaurant Jivana logo"
                  className="h-full w-full object-contain p-1"
                  draggable="false"
                />
              </span>
              <div className="leading-none">
                <p className="font-display text-xl text-sand-50 tracking-tight">Restaurant Jivana</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-sand-300/80">
                  El Jadida · Sea View
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm text-sand-200/85 leading-relaxed">
              Sea-facing dining, rooftop seating, live music, and cocktails in El Jadida. Built for
              romantic dinners, family lunches, weekend brunches, and tourist visits.
            </p>
            <div className="mt-5 flex gap-2">
              <a
                href={businessData.social.instagram.url}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 border border-white/15 hover:bg-white/15"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={businessData.social.facebook.url}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 border border-white/15 hover:bg-white/15"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs uppercase tracking-[0.22em] text-gold-400">Explore</p>
            <ul className="mt-4 space-y-2 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:text-sand-50">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs uppercase tracking-[0.22em] text-gold-400">Visit</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-sand-300/80 shrink-0" />
                <span>{businessData.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-sand-300/80" />
                <a href={businessData.phoneHref} className="hover:text-sand-50">{businessData.phone}</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-sand-300/80" />
                <a href={businessData.emailHref} className="hover:text-sand-50 break-all">
                  {businessData.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-white/10 pt-6 text-xs text-sand-300/70">
          <p>© {new Date().getFullYear()} Restaurant Jivana. Sea-facing dining in El Jadida.</p>
          <p>Premium client demo · React + Vite + Tailwind</p>
        </div>
      </div>
    </footer>
  );
}
