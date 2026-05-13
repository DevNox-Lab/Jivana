import { motion } from 'framer-motion';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Navigation,
  Instagram,
  Facebook,
} from 'lucide-react';
import { businessData } from '../data/businessData';
import SectionHeader from './SectionHeader';

export default function LocationSection() {
  const { maps, hours, social } = businessData;

  return (
    <section id="location" className="section bg-sand-50 relative">
      <div className="container-x">
        <SectionHeader
          eyebrow="Location · Contact · Hours"
          title="Avenue Ennasser · El Jadida 24000."
          subtitle="A sea-facing setting that's easy to find for locals and tourists. Free parking, daily hours, and direct contact below."
          maxWidth="max-w-3xl"
        />

        <div className="mt-10 grid lg:grid-cols-12 gap-6">
          {/* Map card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 card overflow-hidden"
          >
            <div className="relative h-72 sm:h-[420px] bg-charcoal-100">
              <iframe
                title="Restaurant Jivana on Google Maps"
                src={maps.embed}
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full border-0"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal-900/35 via-transparent to-transparent" />
              <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                <span className="pill"><MapPin className="h-3.5 w-3.5 text-ocean-700" />Sea-facing location</span>
                <span className="pill"><Clock className="h-3.5 w-3.5 text-ocean-700" />Open daily</span>
              </div>
            </div>
            <div className="p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <p className="font-display text-lg text-charcoal-900">{businessData.name}</p>
                <p className="text-sm text-charcoal-600">{businessData.address}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <a
                  href={maps.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn-primary"
                >
                  <Navigation className="h-4 w-4" />
                  Open Directions
                </a>
                <a href={businessData.phoneHref} className="btn-outline">
                  <Phone className="h-4 w-4" />
                  Call Now
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact stack */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5 }}
              className="card p-6"
            >
              <p className="eyebrow"><Phone className="h-3.5 w-3.5" />Contact</p>
              <ul className="mt-4 space-y-3">
                <li className="flex items-start gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-ocean-50 text-ocean-700">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-charcoal-400">Phone</p>
                    <a href={businessData.phoneHref} className="font-display text-base text-charcoal-900 hover:text-ocean-700">
                      {businessData.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-ocean-50 text-ocean-700">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-charcoal-400">Email</p>
                    <a href={businessData.emailHref} className="font-display text-base text-charcoal-900 hover:text-ocean-700 break-all">
                      {businessData.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-ocean-50 text-ocean-700">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-charcoal-400">Address</p>
                    <p className="font-display text-base text-charcoal-900">{businessData.address}</p>
                    <p className="mt-0.5 text-[11px] text-charcoal-500">
                      Coordinates · {maps.lat}, {maps.lng}
                    </p>
                  </div>
                </li>
              </ul>

              <div className="mt-5 flex gap-2">
                <a
                  href={social.instagram.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn-ghost"
                >
                  <Instagram className="h-4 w-4" />
                  Instagram
                </a>
                <a
                  href={social.facebook.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn-ghost"
                >
                  <Facebook className="h-4 w-4" />
                  Facebook
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="card p-6"
            >
              <p className="eyebrow"><Clock className="h-3.5 w-3.5" />Opening hours</p>
              <p className="mt-2 font-display text-lg text-charcoal-900">{hours.label}</p>
              <ul className="mt-3 divide-y divide-charcoal-100">
                {hours.days.map((d) => (
                  <li key={d.day} className="flex items-center justify-between py-2 text-sm">
                    <span className="text-charcoal-600">{d.day}</span>
                    <span className="font-medium text-charcoal-900">{d.hours}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-xl bg-sunset-100 border border-sunset-200 px-3 py-2">
                  <p className="uppercase tracking-wider text-sunset-700">Peak</p>
                  <p className="font-semibold text-charcoal-900 mt-0.5">{hours.peak}</p>
                </div>
                <div className="rounded-xl bg-ocean-50 border border-ocean-100 px-3 py-2">
                  <p className="uppercase tracking-wider text-ocean-700">Weekend</p>
                  <p className="font-semibold text-charcoal-900 mt-0.5">{hours.weekend}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
