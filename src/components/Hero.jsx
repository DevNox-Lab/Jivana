import { motion } from 'framer-motion';
import {
  CalendarHeart,
  UtensilsCrossed,
  MapPin,
  ArrowRight,
  Star,
  Sparkles,
} from 'lucide-react';
import { businessData, heroBadges } from '../data/businessData';
import images from '../data/images';
import Icon from './Icon';
import SceneImage from './SceneImage';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.05 * i, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-24 sm:pt-28">
      {/* Atmospheric backdrop — clean ocean-sunset gradient */}
      <div className="absolute inset-0 -z-10 scene-sea" />
      <div className="absolute inset-0 -z-10 grain pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-b from-transparent to-sand-50" />

      {/* Floating sun */}
      <div className="absolute right-[8%] top-32 -z-10 h-44 w-44 rounded-full bg-gold-400/70 blur-2xl animate-float" />
      <div className="absolute left-[10%] top-1/3 -z-10 h-24 w-24 rounded-full bg-ocean-300/40 blur-3xl" />

      <div className="container-x relative">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center pb-20 sm:pb-24 lg:pb-28">
          {/* Left content */}
          <div className="lg:col-span-7">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0}
              className="inline-flex items-center gap-2 pill-dark"
            >
              <Sparkles className="h-3.5 w-3.5 text-gold-400" />
              <span>Sea-facing dining in El Jadida</span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={1}
              className="mt-5 font-display text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.04] text-charcoal-900 text-balance"
            >
              Sea-facing dining and{' '}
              <span className="italic text-gold-600">rooftop evenings</span> in El Jadida.
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={2}
              className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-charcoal-700"
            >
              Experience Restaurant Jivana with ocean-side atmosphere, rooftop seating, live music,
              cocktails, desserts, breakfast, brunch, lunch, dinner, and late-night dining.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={3}
              className="mt-7 flex flex-wrap gap-3"
            >
              <a href="#reserve" className="btn-primary">
                <CalendarHeart className="h-4 w-4" />
                Reserve a Sea-View Table
                <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#menu" className="btn-secondary">
                <UtensilsCrossed className="h-4 w-4" />
                View Menu
              </a>
              <a href="#reserve" className="btn-ghost">
                <MapPin className="h-4 w-4" />
                Plan a Dinner Visit
              </a>
            </motion.div>

            {/* Badges */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={4}
              className="mt-8 flex flex-wrap gap-2"
            >
              {heroBadges.map((b) => (
                <span key={b.label} className="pill">
                  <Icon name={b.icon} className="h-3.5 w-3.5 text-ocean-700" />
                  {b.label}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right: visual stack */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="lg:col-span-5 px-3 sm:px-6 pt-6 pb-10"
          >
            <div className="relative">
              {/* Main sea-view tile — coastal dining at sunset */}
              <SceneImage
                src={images.heroSea}
                alt="Coastal dining room with ocean view at sunset"
                scene="scene-sea"
                overlay="none"
                eager
                rounded="rounded-2xl"
                className="aspect-[4/5] border border-white/40 shadow-soft"
              >
                <div className="absolute inset-0 p-5 sm:p-6 flex items-start">
                  <span className="pill-dark">
                    <Icon name="Waves" className="h-3.5 w-3.5 text-gold-400" />
                    Sea-view tables · Sunset hour
                  </span>
                </div>
              </SceneImage>

              {/* Floating card: reservation */}
              <motion.div
                initial={{ opacity: 0, y: 20, x: -10 }}
                animate={{ opacity: 1, y: 0, x: 0 }}
                transition={{ duration: 0.7, delay: 0.45 }}
                className="absolute -left-3 sm:-left-6 -bottom-4 sm:-bottom-6 w-56 rounded-2xl bg-white shadow-soft border border-white/70 p-4"
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ocean-700">
                  <CalendarHeart className="h-4 w-4" />
                  Reservation
                </div>
                <p className="mt-2 font-display text-lg text-charcoal-900 leading-tight">
                  Sea-view table for 2
                </p>
                <p className="text-xs text-charcoal-500 mt-0.5">Tonight · 8:30 PM</p>
                <div className="mt-3 flex items-center justify-between text-xs text-charcoal-700">
                  <span>Outdoor · Rooftop</span>
                  <span className="inline-flex items-center gap-1 text-emerald-600 font-semibold">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Available
                  </span>
                </div>
              </motion.div>

              {/* Floating card: rating chip */}
              <motion.div
                initial={{ opacity: 0, y: 20, x: 10 }}
                animate={{ opacity: 1, y: 0, x: 0 }}
                transition={{ duration: 0.7, delay: 0.55 }}
                className="absolute -right-3 -top-4 sm:-right-5 sm:-top-5 rounded-2xl bg-white shadow-soft border border-white/70 px-4 py-3"
              >
                <div className="flex items-center gap-2">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-gold-400/20 text-gold-600">
                    <Star className="h-4 w-4 fill-gold-500 text-gold-500" />
                  </span>
                  <div className="leading-tight">
                    <p className="text-xs text-charcoal-500">Restaurant Guru</p>
                    <p className="text-sm font-semibold text-charcoal-900">Recommended · 2024</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating card: hours */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.65 }}
                className="absolute -bottom-6 right-4 sm:right-10 rounded-2xl bg-charcoal-900 text-sand-50 shadow-glow-ocean border border-white/10 px-4 py-3"
              >
                <p className="text-[10px] uppercase tracking-[0.22em] text-sand-300/80">Open daily</p>
                <p className="text-sm font-semibold">7 AM — 12 AM</p>
              </motion.div>
            </div>

            {/* Helper text */}
            <p className="mt-8 text-xs text-charcoal-600 text-center lg:text-left">
              {businessData.shortAddress} · {businessData.phone}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
