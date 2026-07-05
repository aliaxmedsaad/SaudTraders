import { useLanguage } from "../i18n/LanguageContext";
import WhatsAppButton from "./WhatsAppButton";
import { ArrowIcon } from "./Icons";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative flex min-h-svh items-center overflow-hidden pb-24 pt-32 md:pt-40">
      {/* Dye-powder backdrop: drifting blurred colour blobs over a navy wash */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(36,64,143,0.28),transparent_62%)]" />
        <div className="animate-drift-a absolute -left-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-violet-500/25 blur-3xl" />
        <div className="animate-drift-b absolute -right-32 top-1/3 h-[30rem] w-[30rem] rounded-full bg-magenta-500/20 blur-3xl" />
        <div className="animate-drift-c absolute -bottom-16 left-1/4 h-96 w-96 rounded-full bg-cyanic-400/15 blur-3xl" />
        <div className="animate-drift-b absolute right-1/3 top-16 h-56 w-56 rounded-full bg-amber-450/10 blur-3xl" />
      </div>

      <div className="relative mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-6 inline-flex items-center rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-slate-300 backdrop-blur-sm sm:text-sm">
            {t.hero.badge}
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {t.hero.headline} <span className="dye-text">{t.hero.headlineAccent}</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {t.hero.sub}
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <WhatsAppButton label={t.hero.ctaPrimary} className="w-full sm:w-auto" />
            <a
              href="#dyes"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyanic-400 sm:w-auto"
            >
              <span>{t.hero.ctaSecondary}</span>
              <ArrowIcon className="h-5 w-5 rtl:-scale-x-100" />
            </a>
          </div>

          <ul className="mt-12 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400 sm:text-sm">
            {t.hero.roles.map((role, i) => (
              <li key={role} className="flex items-center gap-3">
                {i > 0 && <span className="h-1 w-1 rounded-full bg-slate-500" aria-hidden="true" />}
                {role}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Dye colour band along the hero's lower edge */}
      <div className="dye-band absolute inset-x-0 bottom-0 h-[3px] opacity-70" aria-hidden="true" />
    </section>
  );
}
