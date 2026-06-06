import {
  Salad,
  HeartPulse,
  MessageCircle,
  CalendarCheck,
  ArrowRight,
  BarChart3,
} from "lucide-react"
import { ButtonLink } from "../components/ui/Button"
import { Card, CardContent } from "../components/ui/Card"
import { FadeIn, StaggerItem } from "../components/ui/PageMotion"
import { useI18n } from "../context/I18nContext"

export default function Landing() {
  const { t } = useI18n()

  const features = [
    { icon: Salad, title: t.landing.feature1Title, text: t.landing.feature1Text },
    { icon: HeartPulse, title: t.landing.feature2Title, text: t.landing.feature2Text },
    { icon: CalendarCheck, title: t.landing.feature3Title, text: t.landing.feature3Text },
    { icon: MessageCircle, title: t.landing.feature4Title, text: t.landing.feature4Text },
  ]

  return (
    <div className="animate-fade-in">
      <section className="relative overflow-hidden border-b border-line">
        <div
          className="absolute inset-0 bg-cover bg-no-repeat bg-[center_45%] lg:bg-[70%_center]"
          style={{ backgroundImage: "url(/images/hero-beyaynet.jpg)" }}
          aria-hidden
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, #1a3c22 0%, #1a3c22 34%, rgba(26, 60, 34, 0.88) 48%, rgba(26, 60, 34, 0.45) 62%, transparent 76%)",
          }}
          aria-hidden
        />

        <div className="page-container relative z-10">
          <FadeIn className="max-w-xl py-16 sm:py-20 lg:py-24">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/15">
              <BarChart3 size={14} />
              {t.landing.heroBadge}
            </span>
            <h1 className="mt-5 text-display-lg text-white">{t.landing.heroTitle}</h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-white/80">
              {t.landing.heroSubtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink to="/signup" size="lg">
                {t.landing.getStarted} <ArrowRight size={18} />
              </ButtonLink>
              <ButtonLink
                to="/login"
                variant="secondary"
                size="lg"
                className="border-white/35 bg-transparent text-white hover:border-white/50 hover:bg-white/10"
              >
                {t.nav.login}
              </ButtonLink>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="page-container py-16 sm:py-20">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            {t.landing.featuresLabel}
          </p>
          <h2 className="mt-2 text-display text-foreground">{t.landing.featuresTitle}</h2>
        </FadeIn>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <StaggerItem key={f.title} index={i}>
              <Card hover className="h-full">
                <CardContent>
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-light text-primary">
                    <f.icon size={22} />
                  </span>
                  <h3 className="mt-4 text-subheading text-foreground">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{f.text}</p>
                </CardContent>
              </Card>
            </StaggerItem>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-primary-light/40">
        <FadeIn className="page-container flex flex-col items-center py-16 text-center">
          <h2 className="max-w-xl text-display text-foreground">{t.landing.ctaTitle}</h2>
          <p className="mt-3 max-w-lg text-muted">{t.landing.ctaSubtitle}</p>
          <ButtonLink to="/signup" size="lg" className="mt-8">
            {t.landing.getStarted} <ArrowRight size={18} />
          </ButtonLink>
        </FadeIn>
      </section>

      <footer className="border-t border-line bg-surface">
        <div className="page-container flex flex-col items-center justify-between gap-3 py-8 text-sm text-muted sm:flex-row">
          <span className="font-semibold text-foreground">
            NutriLife <span className="text-primary">AI</span>
          </span>
          <span>{t.landing.footerPowered}</span>
        </div>
      </footer>
    </div>
  )
}
