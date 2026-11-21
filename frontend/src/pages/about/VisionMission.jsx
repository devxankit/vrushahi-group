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
export default function VisionMission() {
  const { about } = useSiteContent()
  const page = about.visionMission || {}
  const statements = page.statements || []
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

          <StaggerGroup className="grid gap-6 items-stretch lg:grid-cols-2" stagger={0.12}>
            {statements.map((statement, index) => (
              <StaggerItem key={`${index}-${statement.label}`} variant="rise" className="h-full">
                <article className="relative flex h-full flex-col gap-5 overflow-hidden rounded-4xl border border-ink-200 bg-white p-9 shadow-card sm:p-11">
                  <span
                    aria-hidden="true"
                    className="absolute -top-6 -right-2 font-display text-[7rem] leading-none font-bold text-ink-100 select-none"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <h2 className="relative font-display text-xs font-semibold tracking-[0.2em] text-brand-700 uppercase">
                    {statement.label}
                  </h2>

                  <p className="relative flex-1 text-lg leading-relaxed text-ink-700 sm:text-xl text-justify">
                    {statement.body}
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
