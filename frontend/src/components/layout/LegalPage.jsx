import Seo from '@/components/seo/Seo'
import PageHero from '@/components/layout/PageHero'
import Container from '@/components/ui/Container'
import Prose from '@/components/ui/Prose'
import CtaBand from '@/components/home/CtaBand'

/**
 * Shared template for Privacy Policy and Terms & Conditions. Content comes from
 * the database (Admin → Site Content).
 */
export default function LegalPage({ page = {} }) {
  return (
    <>
      <Seo title={page.title} description={page.seoDescription} />

      <PageHero
        eyebrow="Legal & Trust"
        title={page.title}
        description={page.lastUpdated ? `Last Updated: ${page.lastUpdated}` : undefined}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: page.title }]}
      />

      <section className="py-20 sm:py-24">
        <Container width="prose">
          <Prose paragraphs={page.content || []} size="lg" />
        </Container>
      </section>

      <CtaBand />
    </>
  )
}
