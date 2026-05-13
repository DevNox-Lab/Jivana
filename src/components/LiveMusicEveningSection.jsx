import { motion } from 'framer-motion';
import { ArrowRight, Music2 } from 'lucide-react';
import { eveningHighlights } from '../data/businessData';
import images from '../data/images';
import Icon from './Icon';
import SceneImage from './SceneImage';
import SectionHeader from './SectionHeader';

export default function LiveMusicEveningSection() {
  return (
    <section id="live-music" className="section bg-charcoal-900 text-sand-50 relative overflow-hidden">
      <div className="absolute inset-0 scene-night opacity-90" />
      <div className="absolute inset-0 grain pointer-events-none" />
      <div className="absolute -top-20 left-1/3 h-72 w-72 rounded-full bg-gold-400/20 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-ocean-500/30 blur-3xl" />

      <div className="container-x relative">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="Evenings · Live Music · Cocktails"
              title="When the sun sets, Jivana turns on."
              subtitle="Live music, signature cocktails, happy-hour windows, and late-night plates. Designed for romantic dinners, group nights, and weekend energy."
              invert
            />

            <div className="mt-8 flex flex-wrap gap-2.5">
              {eveningHighlights.map((h) => (
                <motion.span
                  key={h.label}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-xs font-medium text-sand-50 backdrop-blur"
                >
                  <Icon name={h.icon} className="h-3.5 w-3.5 text-gold-400" />
                  {h.label}
                </motion.span>
              ))}
            </div>

            <div className="mt-10 grid sm:grid-cols-3 gap-4">
              {[
                { k: 'Happy hour', v: 'Daily window', icon: 'GlassWater' },
                { k: 'Live music', v: 'Selected nights', icon: 'Music2' },
                { k: 'Late-night food', v: 'Until close', icon: 'Moon' },
              ].map((b) => (
                <div
                  key={b.k}
                  className="rounded-2xl bg-white/5 border border-white/10 p-5 backdrop-blur"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-gold-400/15 text-gold-400">
                    <Icon name={b.icon} className="h-5 w-5" />
                  </span>
                  <p className="mt-3 text-xs uppercase tracking-[0.22em] text-sand-200/70">{b.k}</p>
                  <p className="mt-0.5 font-display text-lg text-sand-50">{b.v}</p>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <a href="#reserve" className="btn-primary">
                <Music2 className="h-4 w-4" />
                Plan an Evening Visit
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Visual stack */}
          <div className="lg:col-span-5">
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
              >
                <SceneImage
                  src={images.liveMusic}
                  alt="Live music night with stage lighting and cocktails"
                  scene="scene-sunset"
                  overlay="bottom"
                  rounded="rounded-2xl"
                  className="aspect-[4/5] border border-white/40 shadow-soft"
                >
                  <div className="absolute inset-0 p-5 sm:p-6 flex flex-col justify-between">
                    <div className="flex flex-wrap gap-2">
                      <span className="pill-dark"><Icon name="Music2" className="h-3.5 w-3.5 text-gold-400" />Live tonight</span>
                      <span className="pill-dark"><Icon name="Wine" className="h-3.5 w-3.5 text-gold-400" />Cocktail hour</span>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.22em] text-sand-100/85">Evening lineup</p>
                      <p className="mt-1 font-display text-2xl text-sand-50 drop-shadow">Sunset → Late night</p>
                      <p className="mt-1 text-sm text-sand-100/90">Cocktails 6 PM · Music 8 PM · Late grill until close</p>
                    </div>
                  </div>
                </SceneImage>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="absolute -left-4 -bottom-4 w-56 rounded-2xl bg-white/95 backdrop-blur shadow-soft border border-white/70 p-4 text-charcoal-800"
              >
                <p className="eyebrow"><Icon name="Sparkles" className="h-3 w-3" /> Tonight</p>
                <p className="mt-1 font-display text-lg leading-tight">Live music · 8 PM</p>
                <p className="text-xs text-charcoal-500 mt-0.5">Rooftop · Sea-view tables</p>
                <div className="mt-3 flex items-center justify-between text-xs">
                  <span className="font-semibold text-ocean-700">Happy hour 6–8 PM</span>
                  <span className="inline-flex items-center gap-1 text-emerald-600 font-semibold">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Open
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
