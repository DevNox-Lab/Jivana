import { motion } from 'framer-motion';
import { accessibilityItems } from '../data/businessData';
import Icon from './Icon';
import SectionHeader from './SectionHeader';

export default function AccessibilityConvenienceSection() {
  return (
    <section className="section bg-white relative">
      <div className="container-x">
        <SectionHeader
          eyebrow="Accessibility & Convenience"
          title="Easy to reach, easy to enjoy."
          subtitle="Free parking, Wi-Fi, accessible facilities, and every modern payment method. Small details that improve every step of the guest journey."
          maxWidth="max-w-3xl"
        />

        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {accessibilityItems.map((a, i) => (
            <motion.div
              key={a.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: i * 0.03 }}
              className="card p-4 hover:-translate-y-0.5 transition-transform"
            >
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gold-400/15 text-gold-600">
                <Icon name={a.icon} className="h-4 w-4" />
              </span>
              <p className="mt-3 text-sm font-semibold text-charcoal-900 leading-tight">
                {a.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
