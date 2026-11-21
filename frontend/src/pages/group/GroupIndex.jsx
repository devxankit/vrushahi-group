import Seo from '@/components/seo/Seo'
import PageHero from '@/components/layout/PageHero'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import BusinessUnitGrid from '@/components/home/BusinessUnitGrid'
import CtaBand from '@/components/home/CtaBand'
import { useSiteContent } from '@/context/SiteContentContext'
import { clusterOrder } from '@/lib/content'

/**
 * /group — the divisions overview. Page text is managed in Admin → Site
 * Content → Group Page; clusters follow the order of the Group mega-menu
 * (Admin → Site Content → Navigation); divisions come from Divisions Manager.
 */
export default function GroupIndex() {
  const { units, groupPage: page, navigation, t } = useSiteContent()
  const clusters = clusterOrder(units, navigation.groupMenu)
  const standalone = units.filter((unit) => !unit.cluster)

  return (
    <>
      <Seo title={page.seoTitle} description={t(page.seoDescription)} />

      <PageHero
        eyebrow={page.eyebrow}
        title={t(page.title)}
        description={t(page.description)}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: page.seoTitle || 'Group' }]}
        image={{
          alt: page.imageAlt || '',
          label: page.eyebrow,
          src: page.image || null,
          status: page.image ? 'final' : 'placeholder',
        }}
      />

      {clusters.map((cluster, index) => {
        const clusterUnits = units.filter((unit) => unit.cluster === cluster)
        if (!clusterUnits.length) return null

        return (
          <section
            key={cluster}
            className={
              index % 2 === 0
                ? 'py-16 sm:py-20'
                : 'border-y border-ink-200 bg-ink-50 py-16 sm:py-20'
            }
          >
            <Container width="wide">
              <SectionHeading eyebrow={page.clusterEyebrow} title={cluster} />
              <div className="mt-10">
                <BusinessUnitGrid units={clusterUnits} />
              </div>
            </Container>
          </section>
        )
      })}

      {standalone.length > 0 && (
        <section className="py-16 sm:py-20">
          <Container width="wide">
            <SectionHeading eyebrow={page.standaloneEyebrow} title={page.standaloneTitle} />
            <div className="mt-10">
              <BusinessUnitGrid units={standalone} />
            </div>
          </Container>
        </section>
      )}

      <CtaBand />
    </>
  )
}
