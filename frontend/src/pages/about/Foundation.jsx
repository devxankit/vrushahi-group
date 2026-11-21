import Seo from '@/components/seo/Seo'
import PageHero from '@/components/layout/PageHero'
import Container from '@/components/ui/Container'
import Badge from '@/components/ui/Badge'
import Prose from '@/components/ui/Prose'
import ContentPendingNotice from '@/components/ui/ContentPendingNotice'
import CtaBand from '@/components/home/CtaBand'
import { useSiteContent } from '@/context/SiteContentContext'
import { aboutBreadcrumbs, heroImage } from './aboutShared'

/** Content managed in Admin → Site Content → About Pages. */
export default function Foundation() {
  const { about } = useSiteContent()
  const page = about.foundation || {}
  const isPending = page.contentStatus === 'placeholder'

  return (
    <>
      <Seo title={page.title} description={page.summary} />

      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        description={isPending ? undefined : page.summary}
        breadcrumbs={aboutBreadcrumbs(about, page)}
        badge={isPending ? <Badge variant="pending">Content pending</Badge> : null}
        image={heroImage(page)}
      />

      <section className="py-20 sm:py-24">
        <Container width="prose">
          {isPending ? <ContentPendingNotice className="mb-10" /> : null}
          <Prose paragraphs={page.paragraphs || []} size="lg" />
        </Container>
      </section>

      <CtaBand />
    </>
  )
}
