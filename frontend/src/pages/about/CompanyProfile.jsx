import Seo from '@/components/seo/Seo'
import PageHero from '@/components/layout/PageHero'
import Container from '@/components/ui/Container'
import Prose from '@/components/ui/Prose'
import Badge from '@/components/ui/Badge'
import ContentPendingNotice from '@/components/ui/ContentPendingNotice'
import PlaceholderImage from '@/components/ui/PlaceholderImage'
import Reveal from '@/components/motion/Reveal'
import CtaBand from '@/components/home/CtaBand'
import { useSiteContent } from '@/context/SiteContentContext'
import { aboutBreadcrumbs, heroImage } from './aboutShared'

/** Content managed in Admin → Site Content → About Pages. */
export default function CompanyProfile() {
  const { about } = useSiteContent()
  const page = about.companyProfile || {}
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
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className={page.sideImage ? 'lg:col-span-7' : 'lg:col-span-12'}>
              {isPending ? <ContentPendingNotice className="mb-10" /> : null}
              <Prose paragraphs={page.paragraphs || []} size="lg" />
            </div>

            {page.sideImage ? (
              <Reveal variant="right" className="lg:col-span-5">
                <div className="overflow-hidden rounded-4xl shadow-card">
                  <PlaceholderImage
                    alt={page.sideImageAlt || ''}
                    label={page.title}
                    src={page.sideImage}
                    status="final"
                    aspect="aspect-[4/5]"
                  />
                </div>
              </Reveal>
            ) : null}
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  )
}
