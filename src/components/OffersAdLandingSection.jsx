import { motion } from 'framer-motion';
import { ArrowRight, Megaphone } from 'lucide-react';
import { offers } from '../data/businessData';
import images from '../data/images';
import Icon from './Icon';
import SceneImage from './SceneImage';
import SectionHeader from './SectionHeader';

export default function OffersAdLandingSection() {
  return (
    <section id="offers" className="section bg-sand-50 relative overflow-hidden">
      <div className="absolute top-0 right-0 h-72 w-72 rounded-full bg-sunset-200/40 blur-3xl" />
      <div className="container-x relative">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <SectionHeader
            eyebrow="Ad Landing · Campaigns"
            title="Stop sending paid ads only to a social feed."
            subtitle="Because Jivana already runs ads, a campaign-style landing space turns ad clicks into reservations, calls, and visits — instead of disappearing inside Instagram."
            maxWidth="max-w-3xl"
          />
          <a href="#offers" className="btn-primary self-start lg:self-end">
            <Megaphone className="h-4 w-4" />
            View Offers
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {offers.map((o, i) => (
            <motion.article
              key={o.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="surface-tile bg-white"
            >
              <SceneImage
                src={images[o.image]}
                alt={o.title}
                scene={o.accent}
                overlay="bottom"
                className="aspect-[16/10]"
              >
                <div className="absolute inset-0 p-4 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="pill-dark">
                      <Icon name={o.icon} className="h-3.5 w-3.5 text-gold-400" />
                      {o.tag}
                    </span>
                    <span className="pill-dark"><Icon name="Megaphone" className="h-3.5 w-3.5 text-gold-400" />Campaign</span>
                  </div>
                  <h3 className="font-display text-2xl text-sand-50 leading-tight drop-shadow">
                    {o.title}
                  </h3>
                </div>
              </SceneImage>
              <div className="p-5 flex flex-col gap-4">
                <p className="text-sm text-charcoal-600 leading-relaxed">{o.body}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wider text-charcoal-400">
                    Ad-ready · 1-tap booking
                  </span>
                  <a href="#reserve" className="inline-flex items-center gap-1.5 text-sm font-semibold text-ocean-700 hover:text-ocean-800">
                    {o.cta}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 rounded-3xl bg-sea-gradient text-sand-50 p-6 sm:p-8 relative overflow-hidden">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold-400/30 blur-3xl" />
          <div className="grid lg:grid-cols-5 gap-6 items-center relative">
            <div className="lg:col-span-3">
              <p className="eyebrow text-gold-400">Send campaign traffic here</p>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl text-sand-50 text-balance">
                A real ad funnel — sea-view tables, weekend brunch, happy-hour drinks, birthdays,
                and live music nights.
              </h3>
            </div>
            <div className="lg:col-span-2 grid grid-cols-2 gap-3">
              <a href="#reserve" className="btn-primary justify-center">Reserve</a>
              <a href="#menu" className="btn-ghost justify-center">View Menu</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
