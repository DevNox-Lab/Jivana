import { motion } from 'framer-motion';
import { ArrowRight, CalendarHeart } from 'lucide-react';
import { seaViewHighlights } from '../data/businessData';
import images from '../data/images';
import Icon from './Icon';
import SceneImage from './SceneImage';
import SectionHeader from './SectionHeader';

export default function SeaViewExperienceSection() {
  return (
    <section id="sea-view" className="section bg-sand-50 relative overflow-hidden">
      <div className="absolute -top-24 -right-20 h-72 w-72 rounded-full bg-ocean-200/40 blur-3xl" />
      <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-gold-400/20 blur-3xl" />

      <div className="container-x relative">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <SectionHeader
            eyebrow="Sea-View Experience"
            title="Ocean-facing dining built for the moment."
            subtitle="Sea-facing tables, rooftop seating, and an upmarket atmosphere that feels both romantic and social. Sunset hour is when Jivana sells itself."
            maxWidth="max-w-2xl"
          />
          <a href="#reserve" className="btn-primary self-start lg:self-end">
            <CalendarHeart className="h-4 w-4" />
            Reserve a Sea-View Table
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {seaViewHighlights.map((h, i) => (
            <motion.article
              key={h.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: i * 0.06 }}
              className="surface-tile bg-white"
            >
              <SceneImage
                src={images[h.image]}
                alt={h.title}
                scene={h.scene}
                overlay="bottom"
                className="aspect-[5/4]"
              >
                <div className="absolute inset-0 p-4 flex flex-col justify-between">
                  <div className="flex">
                    <span className="pill-dark">
                      <Icon name={h.icon} className="h-3.5 w-3.5 text-gold-400" />
                      Jivana
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-xl text-sand-50 leading-tight drop-shadow">
                      {h.title}
                    </h3>
                  </div>
                </div>
              </SceneImage>
              <div className="p-5">
                <p className="text-sm text-charcoal-600 leading-relaxed">{h.body}</p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Wide rooftop tile */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mt-8"
        >
          <SceneImage
            src={images.heroRooftop}
            alt="Rooftop dining at sunset with cocktails and live music"
            scene="scene-sunset"
            overlay="strong"
            rounded="rounded-2xl"
            className="aspect-[16/7] sm:aspect-[16/5] border border-white/40 shadow-soft"
          >
            <div className="absolute inset-0 p-6 sm:p-10 flex flex-col justify-between text-sand-50">
            <div className="flex flex-wrap gap-2">
              <span className="pill-dark"><Icon name="Sunset" className="h-3.5 w-3.5 text-gold-400" /> Sunset Hour</span>
              <span className="pill-dark"><Icon name="Wine" className="h-3.5 w-3.5 text-gold-400" /> Cocktails</span>
              <span className="pill-dark"><Icon name="Music2" className="h-3.5 w-3.5 text-gold-400" /> Live music</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-sand-100/80">Tonight at Jivana</p>
                <p className="mt-1 font-display text-2xl sm:text-3xl text-sand-50 max-w-xl text-balance">
                  Romantic sea-facing dinners, rooftop tables, and the sound of the Atlantic at dusk.
                </p>
              </div>
              <a href="#reserve" className="btn-primary self-start sm:self-end">
                <CalendarHeart className="h-4 w-4" /> Reserve
              </a>
            </div>
          </div>
          </SceneImage>
        </motion.div>
      </div>
    </section>
  );
}
