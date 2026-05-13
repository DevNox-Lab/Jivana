import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CalendarHeart,
  CheckCircle2,
  User,
  Phone,
  CalendarDays,
  Clock,
  Users,
  MessageSquare,
  Armchair,
  PartyPopper,
} from 'lucide-react';
import { seatingPreferences, occasions } from '../data/businessData';
import SectionHeader from './SectionHeader';

const initialForm = {
  fullName: '',
  phone: '',
  date: '',
  time: '19:30',
  guests: '2',
  seating: 'Sea-view table',
  occasion: 'Dinner',
  request: '',
};

function Field({ label, icon: Icon, children, hint }) {
  return (
    <label className="block">
      <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-charcoal-500">
        {Icon && <Icon className="h-3.5 w-3.5" />}
        {label}
      </span>
      <div className="mt-1.5">{children}</div>
      {hint && <p className="mt-1 text-[11px] text-charcoal-400">{hint}</p>}
    </label>
  );
}

export default function ReservationSection() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 6000);
  };

  return (
    <section id="reserve" className="section bg-sea-gradient text-sand-50 relative overflow-hidden">
      <div className="absolute -top-20 right-10 h-72 w-72 rounded-full bg-gold-400/30 blur-3xl" />
      <div className="absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-ocean-300/20 blur-3xl" />
      <div className="absolute inset-0 grain pointer-events-none" />

      <div className="container-x relative">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left: copy */}
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Reservations"
              title="Reserve your sea-view table at Jivana."
              subtitle="Dinner hours from 6 PM to 11 PM are high-demand windows. Reserve ahead for sea-view seating, rooftop dining, group tables, or weekend visits."
              invert
            />

            <div className="mt-8 space-y-3">
              {[
                { k: 'Dinner peak', v: '6 PM — 11 PM' },
                { k: 'Weekend demand', v: '12 PM — 11 PM' },
                { k: 'Daily hours', v: '7 AM — 12 AM' },
              ].map((b) => (
                <div
                  key={b.k}
                  className="flex items-center justify-between rounded-2xl bg-white/10 backdrop-blur border border-white/15 px-4 py-3"
                >
                  <span className="text-xs uppercase tracking-[0.22em] text-sand-200/80">{b.k}</span>
                  <span className="font-display text-base text-sand-50">{b.v}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl bg-white/10 backdrop-blur border border-white/15 p-5">
              <p className="text-xs uppercase tracking-[0.22em] text-gold-400">Why reserve through the website</p>
              <p className="mt-2 text-sand-100/90 text-sm leading-relaxed">
                A direct reservation flow captures the booking right where the customer makes the
                decision — no DMs, no missed Instagram messages, no losing tourists to another spot.
              </p>
            </div>
          </div>

          {/* Right: form */}
          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 rounded-3xl bg-white text-charcoal-800 shadow-soft border border-white/60 p-6 sm:p-8"
          >
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div>
                <p className="eyebrow"><CalendarHeart className="h-3.5 w-3.5" /> Booking form</p>
                <h3 className="mt-2 heading-md">Confirm your sea-view experience</h3>
              </div>
              <span className="pill"><Clock className="h-3.5 w-3.5 text-ocean-700" />Avg. response under 1 hour</span>
            </div>

            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              <Field label="Full name" icon={User}>
                <input
                  required
                  type="text"
                  value={form.fullName}
                  onChange={update('fullName')}
                  placeholder="Your full name"
                  className="w-full rounded-xl border border-charcoal-200 bg-white px-4 py-3 text-sm focus:border-ocean-500 focus:ring-2 focus:ring-ocean-200 outline-none transition"
                />
              </Field>

              <Field label="Phone number" icon={Phone}>
                <input
                  required
                  type="tel"
                  value={form.phone}
                  onChange={update('phone')}
                  placeholder="+212 ..."
                  className="w-full rounded-xl border border-charcoal-200 bg-white px-4 py-3 text-sm focus:border-ocean-500 focus:ring-2 focus:ring-ocean-200 outline-none transition"
                />
              </Field>

              <Field label="Date" icon={CalendarDays}>
                <input
                  required
                  type="date"
                  value={form.date}
                  onChange={update('date')}
                  className="w-full rounded-xl border border-charcoal-200 bg-white px-4 py-3 text-sm focus:border-ocean-500 focus:ring-2 focus:ring-ocean-200 outline-none transition"
                />
              </Field>

              <Field label="Time" icon={Clock}>
                <input
                  required
                  type="time"
                  value={form.time}
                  onChange={update('time')}
                  className="w-full rounded-xl border border-charcoal-200 bg-white px-4 py-3 text-sm focus:border-ocean-500 focus:ring-2 focus:ring-ocean-200 outline-none transition"
                />
              </Field>

              <Field label="Number of guests" icon={Users}>
                <select
                  value={form.guests}
                  onChange={update('guests')}
                  className="w-full rounded-xl border border-charcoal-200 bg-white px-4 py-3 text-sm focus:border-ocean-500 focus:ring-2 focus:ring-ocean-200 outline-none transition"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 14].map((n) => (
                    <option key={n} value={n}>{n} {n === 1 ? 'guest' : 'guests'}</option>
                  ))}
                  <option value="15+">15+ (group)</option>
                </select>
              </Field>

              <Field label="Seating preference" icon={Armchair}>
                <select
                  value={form.seating}
                  onChange={update('seating')}
                  className="w-full rounded-xl border border-charcoal-200 bg-white px-4 py-3 text-sm focus:border-ocean-500 focus:ring-2 focus:ring-ocean-200 outline-none transition"
                >
                  {seatingPreferences.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </Field>

              <Field label="Occasion" icon={PartyPopper}>
                <select
                  value={form.occasion}
                  onChange={update('occasion')}
                  className="w-full rounded-xl border border-charcoal-200 bg-white px-4 py-3 text-sm focus:border-ocean-500 focus:ring-2 focus:ring-ocean-200 outline-none transition"
                >
                  {occasions.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </Field>

              <Field label="Special request" icon={MessageSquare} hint="Birthday, accessibility, dietary needs, view preferences…">
                <input
                  type="text"
                  value={form.request}
                  onChange={update('request')}
                  placeholder="Anything we should know"
                  className="w-full rounded-xl border border-charcoal-200 bg-white px-4 py-3 text-sm focus:border-ocean-500 focus:ring-2 focus:ring-ocean-200 outline-none transition"
                />
              </Field>
            </div>

            <div className="mt-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <p className="text-xs text-charcoal-500">
                Demo only. No data is submitted or stored.
              </p>
              <button type="submit" className="btn-primary w-full sm:w-auto">
                <CalendarHeart className="h-4 w-4" />
                Confirm Reservation
              </button>
            </div>

            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-5 flex items-start gap-3 rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-800"
              >
                <CheckCircle2 className="h-5 w-5 mt-0.5 text-emerald-600 shrink-0" />
                <div>
                  <p className="font-semibold">Reservation request received (demo).</p>
                  <p className="text-emerald-700/90">
                    In a live site, this would notify the host team instantly and send a confirmation
                    SMS to {form.phone || 'the guest'}.
                  </p>
                </div>
              </motion.div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
