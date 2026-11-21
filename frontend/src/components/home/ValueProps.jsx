import { Link } from 'react-router-dom'
import Container from '@/components/ui/Container'
import Icon from '@/components/ui/Icon'
import StaggerGroup from '@/components/motion/StaggerGroup'
import StaggerItem from '@/components/motion/StaggerItem'
import { useSiteContent } from '@/context/SiteContentContext'
import { unitPath } from '@/lib/content'

/**
 * Feature teasers under the hero. Which divisions appear (and their icons) is
 * chosen in Admin → Site Content → Home Page; each card pulls the division's
 * live summary from the database.
 */
export default function ValueProps() {
  const { home, getUnit } = useSiteContent()
  const featuredConfig = home.featured || {}
  const featured = (featuredConfig.items || [])
    .map((entry) => ({ ...entry, unit: getUnit(entry.slug) }))
    .filter((entry) => entry.unit)

  if (!featured.length) return null

  return (
    <section className="relative z-10 -mt-16 pb-20 sm:-mt-20 sm:pb-24">
      <Container width="wide">
        <StaggerGroup className="grid gap-5 items-stretch md:grid-cols-3" stagger={0.1}>
          {featured.map(({ slug, icon, unit }) => (
            <StaggerItem key={slug} variant="rise" className="h-full">
              <Link
                to={unitPath(unit)}
                className="group flex h-full flex-col gap-4 rounded-3xl border border-ink-200 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-card-hover"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-white">
                  <Icon name={icon} size={22} />
                </span>

                <h3 className="font-display text-lg font-semibold text-ink-900">
                  {unit.shortLabel}
                </h3>

                <p className="flex-1 text-sm leading-relaxed text-ink-500 text-justify">
                  {unit.summary}
                </p>

                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-700">
                  {featuredConfig.linkLabel}
                  <Icon
                    name="arrowRight"
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  )
}
