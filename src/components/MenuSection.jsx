import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, Filter } from 'lucide-react';
import { menuCategories, menuItems } from '../data/businessData';
import images from '../data/images';
import Icon from './Icon';
import SceneImage from './SceneImage';
import SectionHeader from './SectionHeader';

const labelStyles = {
  'Sea View': 'bg-ocean-50 text-ocean-700 border-ocean-100',
  Signature: 'bg-gold-400/15 text-gold-600 border-gold-400/30',
  Popular: 'bg-rose-50 text-rose-700 border-rose-100',
  Cocktail: 'bg-violet-50 text-violet-700 border-violet-100',
  Vegan: 'bg-emerald-50 text-emerald-700 border-emerald-100',
  Vegetarian: 'bg-lime-50 text-lime-700 border-lime-100',
  Kids: 'bg-sky-50 text-sky-700 border-sky-100',
  'Late Night': 'bg-charcoal-900 text-sand-50 border-charcoal-800',
};

const labelIcon = {
  'Sea View': 'Waves',
  Signature: 'Sparkles',
  Popular: 'Flame',
  Cocktail: 'Wine',
  Vegan: 'Leaf',
  Vegetarian: 'Salad',
  Kids: 'Baby',
  'Late Night': 'Moon',
};

export default function MenuSection() {
  const [active, setActive] = useState('All');
  const [query, setQuery] = useState('');
  const [added, setAdded] = useState({});

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return menuItems.filter((m) => {
      const inCat = active === 'All' || m.category === active;
      const matches =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q) ||
        m.labels.some((l) => l.toLowerCase().includes(q));
      return inCat && matches;
    });
  }, [active, query]);

  return (
    <section id="menu" className="section bg-white relative">
      <div className="container-x">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <SectionHeader
            eyebrow="Digital Menu"
            title="From breakfast on the terrace to late-night grill plates."
            subtitle="Search, browse by category, and request items with your reservation. Prices in MAD."
            maxWidth="max-w-2xl"
          />
          <div className="flex flex-wrap items-center gap-2">
            <span className="pill"><Icon name="Coins" className="h-3.5 w-3.5 text-gold-600" />25 – 160 MAD</span>
            <span className="pill"><Icon name="Utensils" className="h-3.5 w-3.5 text-ocean-700" />Halal kitchen</span>
            <span className="pill"><Icon name="Leaf" className="h-3.5 w-3.5 text-emerald-600" />Vegan & vegetarian</span>
          </div>
        </div>

        {/* Search + Filters */}
        <div className="mt-10 sticky top-16 sm:top-20 z-30">
          <div className="rounded-2xl bg-white/90 backdrop-blur-xl border border-charcoal-100 shadow-soft p-3 sm:p-4">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-charcoal-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search dishes, drinks, vegan, late night…"
                  className="w-full rounded-xl border border-charcoal-200 bg-white pl-10 pr-4 py-3 text-sm focus:border-ocean-500 focus:ring-2 focus:ring-ocean-200 outline-none transition"
                />
              </div>
              <div className="flex items-center gap-2 text-xs text-charcoal-500">
                <Filter className="h-4 w-4" /> {filtered.length} items
              </div>
            </div>

            <div className="mt-3 -mx-1 overflow-x-auto">
              <div className="flex gap-2 px-1 pb-1">
                {menuCategories.map((c) => (
                  <button
                    key={c}
                    onClick={() => setActive(c)}
                    className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold border transition ${
                      active === c
                        ? 'bg-charcoal-900 text-sand-50 border-charcoal-900'
                        : 'bg-white text-charcoal-700 border-charcoal-200 hover:border-ocean-300 hover:text-ocean-700'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Items */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <motion.article
                layout
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, delay: i * 0.03 }}
                className="group card overflow-hidden hover:-translate-y-0.5 hover:shadow-glow-ocean transition"
              >
                <SceneImage
                  src={images[item.image]}
                  alt={item.name}
                  scene={item.scene}
                  overlay="bottom"
                  className="aspect-[16/10]"
                >
                  <div className="absolute inset-0 p-3 flex flex-col justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {item.labels.slice(0, 2).map((l) => (
                        <span
                          key={l}
                          className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${
                            labelStyles[l] || 'bg-white/80 text-charcoal-700 border-white/60'
                          }`}
                        >
                          <Icon name={labelIcon[l] || 'Dot'} className="h-3 w-3" />
                          {l}
                        </span>
                      ))}
                    </div>
                    <div className="flex justify-end">
                      <span className="pill-dark">
                        <Icon name="Coins" className="h-3 w-3 text-gold-400" />
                        {item.price} MAD
                      </span>
                    </div>
                  </div>
                </SceneImage>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-lg text-charcoal-900 leading-tight">{item.name}</h3>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-charcoal-400">
                      {item.category}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-charcoal-600 leading-relaxed">{item.description}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {item.labels.slice(2).map((l) => (
                        <span
                          key={l}
                          className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${
                            labelStyles[l] || 'bg-white text-charcoal-700 border-charcoal-200'
                          }`}
                        >
                          <Icon name={labelIcon[l] || 'Dot'} className="h-3 w-3" />
                          {l}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setAdded((s) => ({ ...s, [item.id]: (s[item.id] || 0) + 1 }))
                      }
                      className="inline-flex items-center gap-1.5 rounded-full bg-charcoal-900 text-sand-50 px-3 py-1.5 text-xs font-semibold hover:bg-ocean-800 transition"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      {added[item.id] ? `Added (${added[item.id]})` : 'Add'}
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <div className="mt-10 rounded-2xl border border-dashed border-charcoal-200 bg-sand-50 p-10 text-center">
            <p className="font-display text-xl text-charcoal-800">No dishes match that search.</p>
            <p className="mt-1 text-sm text-charcoal-500">Try “sea”, “vegan”, “cocktail”, or “late night”.</p>
          </div>
        )}

        <div className="mt-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-2xl bg-sand-100/60 border border-sand-200 p-5">
          <p className="text-sm text-charcoal-700">
            Selected items can be sent with your reservation request — perfect for groups, birthdays,
            and brunch plans.
          </p>
          <a href="#reserve" className="btn-secondary self-start sm:self-auto">
            Request with Reservation
          </a>
        </div>
      </div>
    </section>
  );
}
