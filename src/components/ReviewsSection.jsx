import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import { businessData, reviews } from '../data/businessData';
import Icon from './Icon';
import SectionHeader from './SectionHeader';

export default function ReviewsSection() {
  return (
    <section id="reviews" className="section bg-sand-50 relative overflow-hidden">
      <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-ocean-200/40 blur-3xl" />
      <div className="container-x relative">
        <SectionHeader
          eyebrow="Reviews · Reputation"
          title="A reputation built on the sea, the rooftop, and the evenings."
          subtitle="411 reviews, 218 five-star moments, and a Restaurant Guru 2024 recommendation. The website's job is to put the best of those voices in front of the right guest."
          maxWidth="max-w-3xl"
        />

        <div className="mt-10 grid lg:grid-cols-12 gap-6">
          {/* Stats panel */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4 card p-6 bg-gradient-to-br from-white to-sand-50"
          >
            <p className="eyebrow"><Icon name="Award" className="h-3.5 w-3.5" /> Reputation snapshot</p>
            <p className="mt-3 font-display text-5xl text-charcoal-900 leading-none">
              {businessData.rating.total}
              <span className="text-base text-charcoal-500 font-sans"> reviews</span>
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-gold-400/10 border border-gold-400/20 p-3">
                <p className="text-[11px] uppercase tracking-wider text-gold-700">Five-star</p>
                <p className="font-display text-2xl text-charcoal-900">218</p>
              </div>
              <div className="rounded-xl bg-ocean-50 border border-ocean-100 p-3">
                <p className="text-[11px] uppercase tracking-wider text-ocean-700">Guru</p>
                <p className="font-display text-2xl text-charcoal-900">2024</p>
              </div>
              <div className="rounded-xl bg-charcoal-900 text-sand-50 p-3">
                <p className="text-[11px] uppercase tracking-wider text-sand-300/80">Sea view</p>
                <p className="font-display text-2xl">Yes</p>
              </div>
              <div className="rounded-xl bg-sunset-100 border border-sunset-200 p-3">
                <p className="text-[11px] uppercase tracking-wider text-sunset-700">Rooftop</p>
                <p className="font-display text-2xl text-charcoal-900">Open</p>
              </div>
            </div>

            <p className="mt-5 text-sm text-charcoal-600 leading-relaxed">
              Guests describe Jivana as a memorable sea-facing spot with rooftop atmosphere, cocktails, and live music — exactly the experience worth funneling toward.
            </p>
          </motion.div>

          {/* Review cards */}
          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-5">
            {reviews.map((r, i) => (
              <motion.figure
                key={r.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className={`card p-6 relative ${i === 0 ? 'sm:col-span-2' : ''}`}
              >
                <Quote className="absolute right-5 top-5 h-8 w-8 text-ocean-100" />
                <div className="flex items-center gap-1">
                  {Array.from({ length: r.stars }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-gold-500 text-gold-500" />
                  ))}
                </div>
                <blockquote className="mt-4 font-display text-lg sm:text-xl text-charcoal-900 leading-snug text-balance">
                  “{r.body}”
                </blockquote>
                <figcaption className="mt-4 flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-sea-gradient text-sand-50 font-semibold">
                    {r.name.charAt(0)}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-charcoal-900">{r.name}</p>
                    <p className="text-xs text-charcoal-500">{r.role}</p>
                  </div>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>

        <div className="mt-10 rounded-2xl bg-white border border-charcoal-100 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-soft">
          <p className="text-sm text-charcoal-700">
            Reviews shown are curated placeholder messaging for the demo. Live reviews can be pulled from Google or hand-picked.
          </p>
          <a
            href={businessData.maps.url}
            target="_blank"
            rel="noreferrer noopener"
            className="btn-outline self-start sm:self-auto"
          >
            <Icon name="ExternalLink" className="h-4 w-4" />
            See all reviews on Google
          </a>
        </div>
      </div>
    </section>
  );
}
