import Seo from '@/components/seo/Seo'
import PageHero from '@/components/layout/PageHero'
import Container from '@/components/ui/Container'
import Badge from '@/components/ui/Badge'
import ContentPendingNotice from '@/components/ui/ContentPendingNotice'
import Reveal from '@/components/motion/Reveal'
import StaggerGroup from '@/components/motion/StaggerGroup'
import StaggerItem from '@/components/motion/StaggerItem'
import CtaBand from '@/components/home/CtaBand'
import { useSiteContent } from '@/context/SiteContentContext'
import { aboutBreadcrumbs, heroImage } from './aboutShared'

/** Content managed in Admin → Site Content → About Pages. */
export default function CorporateStrategies() {
  const { about } = useSiteContent()
  const page = about.corporateStrategies || {}
  const strategies = page.strategies || []
  const isPending = page.contentStatus === 'placeholder'

  return (
    <>
      <Seo title={page.title} description={page.summary} />

      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        breadcrumbs={aboutBreadcrumbs(about, page)}
        badge={isPending ? <Badge variant="pending">Content pending</Badge> : null}
        image={heroImage(page)}
      />

      <section className="py-20 sm:py-24">
        <Container width="prose">
          {isPending ? <ContentPendingNotice className="mb-10" /> : null}

          {page.intro ? (
            <Reveal as="p" className="text-lg leading-relaxed text-ink-600 sm:text-xl">
              {page.intro}
            </Reveal>
          ) : null}

          {page.listIntro ? (
            <Reveal
              as="h2"
              delay={0.08}
              className="mt-14 font-display text-xs font-semibold tracking-[0.2em] text-brand-700 uppercase"
            >
              {page.listIntro}
            </Reveal>
          ) : null}

          <StaggerGroup as="ol" className="mt-7 flex flex-col gap-4" stagger={0.07}>
            {strategies.map((strategy, index) => (
              <StaggerItem
                as="li"
                key={`${index}-${strategy.slice(0, 40)}`}
                className="flex gap-5 rounded-2xl border border-ink-200 bg-white p-6 shadow-card transition-shadow duration-300 hover:shadow-card-hover"
              >
                <span
                  aria-hidden="true"
                  className="font-display text-sm font-bold text-brand-500 tabular-nums"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <p className="flex-1 leading-relaxed text-ink-600">{strategy}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      <CtaBand />
    </>
  )
}
