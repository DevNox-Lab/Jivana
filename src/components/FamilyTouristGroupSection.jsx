import { motion } from 'framer-motion';
import { ArrowRight, Users2 } from 'lucide-react';
import { familyHighlights } from '../data/businessData';
import images from '../data/images';
import Icon from './Icon';
import SceneImage from './SceneImage';
import SectionHeader from './SectionHeader';

export default function FamilyTouristGroupSection() {
  return (
    <section className="section bg-white relative">
      <div className="container-x">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Visual side */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
              >
                <SceneImage
                  src={images.family}
                  alt="Family dining at Restaurant Jivana"
                  scene="scene-sand"
                  overlay="bottom"
                  rounded="rounded-2xl"
                  className="aspect-[4/5] border border-white/40 shadow-soft"
                >
                  <div className="absolute inset-0 p-5 sm:p-6 flex flex-col justify-between">
                    <div className="flex flex-wrap gap-2">
                      <span className="pill-dark"><Icon name="Compass" className="h-3.5 w-3.5 text-gold-400" />Tourists welcome</span>
                      <span className="pill-dark"><Icon name="Users" className="h-3.5 w-3.5 text-gold-400" />Family friendly</span>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.22em] text-sand-100/85">Daytime</p>
                      <p className="mt-1 font-display text-2xl text-sand-50 drop-shadow">Breakfast · Brunch · Lunch</p>
                      <p className="mt-1 text-sm text-sand-100/90">Kids menu, high chairs, free parking, group tables.</p>
                    </div>
                  </div>
                </SceneImage>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="absolute -right-4 top-6 rounded-2xl bg-charcoal-900 text-sand-50 shadow-glow-ocean px-4 py-3"
              >
                <p className="text-[10px] uppercase tracking-[0.22em] text-sand-300/80">Group table</p>
                <p className="text-sm font-semibold">Reserved for 8 guests</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="absolute -left-4 -bottom-4 rounded-2xl bg-white shadow-soft border border-charcoal-100 px-4 py-3"
              >
                <p className="eyebrow"><Icon name="Cake" className="h-3 w-3" /> Birthdays</p>
                <p className="mt-1 font-display text-base text-charcoal-900">Kids birthdays welcome</p>
              </motion.div>
            </div>
          </div>

          {/* Copy side */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <SectionHeader
              eyebrow="Families · Tourists · Groups"
              title="A daytime spot families love. A nighttime spot tourists remember."
              subtitle="Jivana works for every time of day — breakfast over the ocean, brunch on the rooftop, family lunches, group dinners, and tourist-friendly experiences."
              maxWidth="max-w-2xl"
            />

            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-3">
              {familyHighlights.map((h, i) => (
                <motion.div
                  key={h.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, delay: i * 0.04 }}
                  className="card p-4 hover:-translate-y-0.5 transition-transform"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-ocean-50 text-ocean-700">
                    <Icon name={h.icon} className="h-4 w-4" />
                  </span>
                  <p className="mt-3 text-sm font-semibold text-charcoal-900">{h.label}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-8">
              <a href="#reserve" className="btn-secondary">
                <Users2 className="h-4 w-4" />
                Plan a Group Visit
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
