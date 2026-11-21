import Seo from '@/components/seo/Seo'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import Hero from '@/components/home/Hero'
import ValueProps from '@/components/home/ValueProps'
import ExperienceBlock from '@/components/home/ExperienceBlock'
import BusinessUnitGrid from '@/components/home/BusinessUnitGrid'
import CtaBand from '@/components/home/CtaBand'
import { useSiteContent } from '@/context/SiteContentContext'

export default function Home() {
  const { home, site, t } = useSiteContent()
  const groupSection = home.groupSection || {}

  return (
    <>
      <Seo title={home.seo?.title} description={home.seo?.description || site.description} />

      {/* The page's single <h1> lives in the hero — the legacy pages carried
          several per page (PRD B7). */}
      <Hero />
      <ValueProps />
      <ExperienceBlock />

      <section className="py-20 sm:py-28">
        <Container width="wide">
          <SectionHeading
            eyebrow={groupSection.eyebrow}
            title={t(groupSection.title)}
            description={t(groupSection.description)}
          />

          <div className="mt-14">
            <BusinessUnitGrid />
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  )
}
