import { useLanguage } from "../i18n/LanguageContext";
import { content } from "../data/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { BeakerIcon, BoltIcon, LinkIcon } from "./Icons";

/** Per-card visual treatment; copy comes from data/content.ts in card order. */
const CARD_STYLES = [
  {
    Icon: LinkIcon,
    iconColor: "text-violet-400",
    glow: (
      <div
        className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-violet-500/20 blur-3xl transition-opacity duration-500 group-hover:opacity-100 sm:opacity-70"
        aria-hidden="true"
      />
    ),
    topBar: <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-navy-500 to-violet-500" aria-hidden="true" />,
  },
  {
    Icon: BeakerIcon,
    iconColor: "text-magenta-400",
    glow: (
      <div
        className="absolute -bottom-24 left-1/2 h-56 w-72 -translate-x-1/2 rounded-full bg-magenta-500/10 blur-3xl"
        aria-hidden="true"
      />
    ),
    // The middle card carries the animated "liquid colour mixing" gradient
    topBar: <div className="dye-flow absolute inset-x-0 top-0 h-1.5" aria-hidden="true" />,
  },
  {
    Icon: BoltIcon,
    iconColor: "text-cyanic-400",
    glow: (
      <>
        <div
          className="absolute -left-16 -top-20 h-48 w-48 rounded-full bg-magenta-500/15 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-20 -right-16 h-48 w-48 rounded-full bg-cyanic-400/15 blur-3xl"
          aria-hidden="true"
        />
      </>
    ),
    topBar: <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-magenta-500 to-cyanic-400" aria-hidden="true" />,
  },
];

// The styles above pair with t.benefits.cards by position. Fail loudly in
// dev if the content array changes length without a matching style entry.
if (import.meta.env.DEV && CARD_STYLES.length !== content.en.benefits.cards.length) {
  console.error(
    "Benefits: CARD_STYLES must have one entry per card in data/content.ts (benefits.cards).",
  );
}

export default function Benefits() {
  const { t } = useLanguage();

  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t.benefits.eyebrow} title={t.benefits.title} sub={t.benefits.sub} />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {t.benefits.cards.map((card, i) => {
            const { Icon, iconColor, glow, topBar } = CARD_STYLES[i % CARD_STYLES.length];
            return (
              <Reveal key={card.title} delay={i * 120}>
                <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-ink-900 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-white/20">
                  {topBar}
                  {glow}
                  <div className="relative">
                    <div
                      className={`mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 ${iconColor}`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-semibold text-white">{card.title}</h3>
                    <p className="mt-3 leading-relaxed text-slate-400">{card.body}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
