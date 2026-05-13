import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { businessData, trustHighlights } from '../data/businessData';
import Icon from './Icon';
import SectionHeader from './SectionHeader';

function RatingBar({ stars, count, total }) {
  const pct = Math.round((count / total) * 100);
  return (
    <div className="flex items-center gap-3">
      <span className="w-6 text-xs font-semibold text-charcoal-700">{stars}★</span>
      <div className="flex-1 h-2 rounded-full bg-charcoal-100 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${pct}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full bg-gradient-to-r from-gold-500 to-gold-400"
        />
      </div>
      <span className="w-10 text-right text-xs text-charcoal-500">{count}</span>
    </div>
  );
}

export default function TrustReputationSection() {
  const { rating } = businessData;

  return (
    <section className="section bg-white relative">
      <div className="container-x">
        <SectionHeader
          eyebrow="Trust & Reputation"
          title="Strong experience assets. A website helps shape the story."
          subtitle="Jivana has real reviews, a recommended listing, and a sea-facing location. A polished website can highlight the best parts of the venue and improve trust before guests arrive."
          maxWidth="max-w-3xl"
        />

        <div className="mt-12 grid lg:grid-cols-5 gap-8">
          {/* Rating panel */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 card p-6 sm:p-8 bg-gradient-to-br from-sand-50 to-white"
          >
            <div className="flex items-baseline gap-3">
              <p className="font-display text-6xl text-charcoal-900 leading-none">
                {rating.average}
              </p>
              <p className="text-sm text-charcoal-500">/ 5</p>
            </div>
            <div className="mt-2 flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-5 w-5 ${
                    i < Math.round(rating.average)
                      ? 'fill-gold-500 text-gold-500'
                      : 'text-charcoal-200'
                  }`}
                />
              ))}
              <span className="ml-2 text-sm text-charcoal-600">
                {rating.total.toLocaleString()} reviews
              </span>
            </div>

            <div className="mt-6 space-y-2.5">
              {[5, 4, 3, 2, 1].map((s) => (
                <RatingBar
                  key={s}
                  stars={s}
                  count={rating.distribution[s]}
                  total={rating.total}
                />
              ))}
            </div>

            <div className="mt-6 rounded-xl bg-ocean-50/70 border border-ocean-100 p-4 text-sm text-charcoal-700">
              <p className="font-semibold text-ocean-800">218 five-star reviews</p>
              <p className="mt-1 text-charcoal-600">
                The strongest review bucket. A website can amplify these voices on the home page,
                offers page, and reservation flow.
              </p>
            </div>
          </motion.div>

          {/* Highlights grid */}
          <div className="lg:col-span-3 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {trustHighlights.map((h, i) => (
              <motion.div
                key={h.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: i * 0.04 }}
                className="card p-4 hover:-translate-y-0.5 transition-transform"
              >
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-gold-400/15 text-gold-600">
                  <Icon name={h.icon} className="h-5 w-5" />
                </span>
                <p className="mt-3 text-xs uppercase tracking-wider text-charcoal-400">{h.label}</p>
                <p className="mt-0.5 font-display text-lg text-charcoal-900 leading-tight">
                  {h.value}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
