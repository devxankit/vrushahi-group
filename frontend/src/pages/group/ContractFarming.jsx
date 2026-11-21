import Seo from '@/components/seo/Seo'
import PageHero from '@/components/layout/PageHero'
import Container from '@/components/ui/Container'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Icon from '@/components/ui/Icon'
import ContentPendingNotice from '@/components/ui/ContentPendingNotice'
import Reveal from '@/components/motion/Reveal'
import StaggerGroup from '@/components/motion/StaggerGroup'
import StaggerItem from '@/components/motion/StaggerItem'
import CtaBand from '@/components/home/CtaBand'
import { useSiteContent } from '@/context/SiteContentContext'

/**
 * /group/agriculture/contract-farming — content managed in
 * Admin → Site Content → Contract Farming. A section with no points shows its
 * "pending" note instead.
 */
export default function ContractFarming() {
  const { contractFarming } = useSiteContent()
  const parent = contractFarming.parent || {}
  const sections = contractFarming.sections || []
  const isPending = contractFarming.contentStatus === 'placeholder'

  return (
    <>
      <Seo title={contractFarming.title} description={contractFarming.summary} />

      <PageHero
        eyebrow={contractFarming.eyebrow}
        title={contractFarming.title}
        description={contractFarming.summary}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Group', to: '/group' },
          ...(parent.label ? [{ label: parent.label, to: parent.to }] : []),
          { label: contractFarming.title },
        ]}
        badge={isPending ? <Badge variant="pending">Content pending</Badge> : null}
        image={{
          alt: contractFarming.imageAlt || '',
          label: contractFarming.title,
          src: contractFarming.image || null,
          status: contractFarming.image ? 'final' : 'placeholder',
        }}
      />

      <section className="py-20 sm:py-24">
        <Container width="prose">
          {isPending ? (
            <ContentPendingNotice
              className="mb-12"
              title={contractFarming.pendingTitle}
              message={contractFarming.pendingMessage}
            />
          ) : null}

          <StaggerGroup className="flex flex-col gap-12" stagger={0.1}>
            {sections.map((section, sectionIndex) => (
              <StaggerItem key={`${sectionIndex}-${section.title}`} as="section">
                <h2 className="font-display text-2xl font-semibold text-ink-900 sm:text-3xl">
                  {section.title}
                </h2>

                {section.points?.length ? (
                  <ul className="mt-6 flex flex-col gap-3.5">
                    {section.points.map((point, pointIndex) => (
                      <li key={`${pointIndex}-${point.slice(0, 40)}`} className="flex gap-3.5">
                        <Icon
                          name="chevronRight"
                          size={18}
                          className="mt-1 shrink-0 text-brand-500"
                        />
                        <span className="leading-relaxed text-ink-600">{point}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="mt-5 rounded-2xl border border-dashed border-ink-300 bg-ink-50 p-6">
                    <p className="text-sm leading-relaxed text-ink-500">
                      <span className="font-medium text-ink-700">Content pending. </span>
                      {section.pendingNote}
                    </p>
                  </div>
                )}
              </StaggerItem>
            ))}
          </StaggerGroup>

          {parent.label && parent.to ? (
            <Reveal className="mt-16">
              <Button to={parent.to} variant="outline" icon="arrowRight">
                Back to {parent.label}
              </Button>
            </Reveal>
          ) : null}
        </Container>
      </section>

      <CtaBand />
    </>
  )
}
