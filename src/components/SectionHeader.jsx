import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  invert = false,
  maxWidth = 'max-w-2xl',
}) {
  const alignment =
    align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left';

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      className={`flex flex-col ${alignment} ${maxWidth}`}
    >
      {eyebrow && (
        <span className={`eyebrow ${invert ? 'text-gold-400' : 'text-ocean-700'}`}>
          <span className="h-px w-6 bg-current" />
          {eyebrow}
        </span>
      )}
      <h2
        className={`mt-3 heading-lg text-balance ${
          invert ? 'text-sand-50' : 'text-charcoal-900'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 lede ${
            invert ? 'text-sand-100/90' : 'text-charcoal-600'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
