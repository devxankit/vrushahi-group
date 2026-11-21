import Seo from '@/components/seo/Seo'
import PageHero from '@/components/layout/PageHero'
import Container from '@/components/ui/Container'
import Badge from '@/components/ui/Badge'
import ContentPendingNotice from '@/components/ui/ContentPendingNotice'
import StaggerGroup from '@/components/motion/StaggerGroup'
import StaggerItem from '@/components/motion/StaggerItem'
import CtaBand from '@/components/home/CtaBand'
import { useSiteContent } from '@/context/SiteContentContext'
import { aboutBreadcrumbs, heroImage } from './aboutShared'

/** Content managed in Admin → Site Content → About Pages. */
export default function Values() {
  const { about } = useSiteContent()
  const page = about.values || {}
  const pillars = page.pillars || []
  const isPending = page.contentStatus === 'placeholder'

  return (
    <>
      <Seo title={page.title} description={page.summary} />

      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.summary}
        breadcrumbs={aboutBreadcrumbs(about, page)}
        badge={isPending ? <Badge variant="pending">Content pending</Badge> : null}
        image={heroImage(page)}
      />

      <section className="py-20 sm:py-24">
        <Container width="wide">
          {isPending ? <ContentPendingNotice className="mb-10" /> : null}

          <StaggerGroup className="grid gap-6 items-stretch lg:grid-cols-3" stagger={0.1}>
            {pillars.map((pillar, index) => (
              <StaggerItem key={`${index}-${pillar.title}`} variant="rise" className="h-full">
                <article className="flex h-full flex-col gap-4 rounded-3xl border border-ink-200 bg-white p-8 shadow-card transition-shadow duration-300 hover:shadow-card-hover">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-amber-brand-500 font-display text-sm font-bold text-white">
                    {index + 1}
                  </span>

                  <h2 className="font-display text-xl font-semibold text-ink-900">
                    {pillar.title}
                  </h2>

                  <p className="flex-1 text-base leading-relaxed text-ink-600 text-justify">
                    {pillar.body}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      <CtaBand />
    </>
  )
}
