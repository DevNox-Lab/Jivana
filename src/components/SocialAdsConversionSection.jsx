import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { conversionCards } from '../data/businessData';
import Icon from './Icon';
import SectionHeader from './SectionHeader';

export default function SocialAdsConversionSection() {
  return (
    <section id="conversion" className="section bg-sand-50 relative">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ocean-200 to-transparent" />
      <div className="container-x">
        <SectionHeader
          eyebrow="Social · Ads · Website"
          title="Turn social attention into sea-view reservations."
          subtitle="Jivana already has Instagram visibility, Facebook presence, and paid ads. A dedicated website can turn that traffic into reservations, calls, directions, menu views, and dinner bookings."
          maxWidth="max-w-3xl"
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {conversionCards.map((c, i) => (
            <motion.article
              key={c.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group relative card p-5 hover:shadow-glow-ocean transition-shadow"
            >
              <div className={`absolute inset-x-0 top-0 h-1 rounded-t-2xl bg-gradient-to-r ${c.accent}`} />
              <div className="flex items-center justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-ocean-50 text-ocean-700">
                  <Icon name={c.icon} className="h-5 w-5" />
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-charcoal-400">
                  Funnel
                </span>
              </div>
              <h3 className="mt-4 font-display text-xl text-charcoal-900 leading-tight">
                {c.title}
              </h3>
              <p className="mt-1 text-sm font-semibold text-ocean-700">{c.value}</p>
              <p className="mt-3 text-sm text-charcoal-600 leading-relaxed">{c.description}</p>
              <div className="mt-5 flex items-center gap-1 text-sm font-semibold text-charcoal-900 group-hover:text-ocean-700 transition-colors">
                Direct to website
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </div>
            </motion.article>
          ))}
        </div>

        {/* Conversion line */}
        <div className="mt-12 rounded-3xl bg-sea-gradient text-sand-50 p-6 sm:p-8 relative overflow-hidden">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold-400/30 blur-3xl" />
          <div className="absolute -left-10 -bottom-10 h-40 w-40 rounded-full bg-ocean-300/30 blur-3xl" />
          <div className="relative grid lg:grid-cols-5 items-center gap-6">
            <div className="lg:col-span-3">
              <p className="text-xs uppercase tracking-[0.22em] text-gold-400">
                Why a website matters for Jivana
              </p>
              <p className="mt-2 font-display text-2xl sm:text-3xl text-sand-50 text-balance">
                Don’t pay for ads that vanish in a feed. Send them to a sea-view reservation
                experience guests remember.
              </p>
            </div>
            <div className="lg:col-span-2">
              <div className="grid grid-cols-3 gap-3">
                {[
                  { k: '9.6k', l: 'Instagram' },
                  { k: '411', l: 'Reviews' },
                  { k: '218', l: '5-star' },
                ].map((s) => (
                  <div
                    key={s.l}
                    className="rounded-2xl bg-white/10 border border-white/15 p-4 text-center"
                  >
                    <p className="font-display text-2xl text-gold-400">{s.k}</p>
                    <p className="text-xs text-sand-100/80 mt-0.5">{s.l}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
