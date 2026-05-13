import { motion } from 'framer-motion';
import { CalendarHeart, UtensilsCrossed, Phone, Sparkles } from 'lucide-react';
import { businessData } from '../data/businessData';

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden text-sand-50">
      <div className="absolute inset-0 scene-sunset" />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal-900/40 via-charcoal-900/30 to-charcoal-900/70" />
      <div className="absolute inset-0 grain pointer-events-none" />

      <div className="container-x relative py-24 sm:py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <span className="pill-dark">
            <Sparkles className="h-3.5 w-3.5 text-gold-400" />
            For the Jivana team
          </span>
          <p className="mt-4 text-sm uppercase tracking-[0.22em] text-sand-200/85">
            Internal note
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl leading-[1.05] text-balance">
            Turn every social view into a sea-view reservation, dinner booking, or visit.
          </h2>

          <div className="mt-10 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/15 p-6 sm:p-8">
            <p className="text-xs uppercase tracking-[0.22em] text-gold-400">For your guests</p>
            <p className="mt-3 font-display text-2xl sm:text-3xl text-sand-50 leading-snug text-balance">
              Reserve your sea-facing dining experience at Jivana today.
            </p>
            <p className="mt-3 text-sand-100/85 text-sm sm:text-base max-w-2xl">
              Rooftop seating, live music, cocktails, and sunset hours over the Atlantic. Pick
              your table — we’ll keep it ready.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#reserve" className="btn-primary">
                <CalendarHeart className="h-4 w-4" />
                Reserve a Sea-View Table
              </a>
              <a href="#menu" className="btn-secondary">
                <UtensilsCrossed className="h-4 w-4" />
                View Menu
              </a>
              <a href={businessData.phoneHref} className="btn-ghost">
                <Phone className="h-4 w-4" />
                Call Now
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
