export default function Logo({ inverted = false }) {
  return (
    <a
      href="#top"
      className="group inline-flex items-center gap-3"
      aria-label="Restaurant Jivana — home"
    >
      <span className="relative grid h-12 w-12 place-items-center overflow-hidden rounded-xl bg-charcoal-950 ring-1 ring-gold-400/40 shadow-soft transition-transform group-hover:-translate-y-0.5">
        <img
          src="/jivana-logo.png"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-contain p-0.5"
          draggable="false"
        />
        <span className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full bg-gold-400 ring-2 ring-white" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-base font-semibold tracking-tight ${
            inverted ? 'text-sand-50' : 'text-charcoal-900'
          }`}
        >
          Restaurant Jivana
        </span>
        <span
          className={`mt-1 text-[10px] uppercase tracking-[0.22em] ${
            inverted ? 'text-sand-200/80' : 'text-ocean-700/80'
          }`}
        >
          El Jadida · Sea View
        </span>
      </span>
    </a>
  );
}
