import Seo from '@/components/seo/Seo'
import PageHero from '@/components/layout/PageHero'
import Container from '@/components/ui/Container'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Icon from '@/components/ui/Icon'
import Prose from '@/components/ui/Prose'
import SectionHeading from '@/components/ui/SectionHeading'
import ContentPendingNotice from '@/components/ui/ContentPendingNotice'
import Reveal from '@/components/motion/Reveal'
import StaggerGroup from '@/components/motion/StaggerGroup'
import StaggerItem from '@/components/motion/StaggerItem'
import CtaBand from '@/components/home/CtaBand'
import { useSiteContent } from '@/context/SiteContentContext'
import { aboutBreadcrumbs, heroImage } from './aboutShared'

/** Content managed in Admin → Site Content → About Pages → Vrushahi Foundation. */
export default function Foundation() {
  const { about } = useSiteContent()
  const page = about.foundation || {}
  const isPending = page.contentStatus === 'placeholder'

  const stats = (page.stats || []).filter((s) => s.value && s.label)
  const mission = (page.mission || []).filter(Boolean)
  const programs = (page.programs || []).filter((p) => p.title)
  const hasContact = page.contactEmail || page.contactPhone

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
        actions={
          page.websiteUrl ? (
            <Button href={page.websiteUrl} size="lg">
              Visit the Foundation website
            </Button>
          ) : null
        }
      />

      <section className="py-20 sm:py-24">
        <Container width="prose">
          {isPending ? <ContentPendingNotice className="mb-10" /> : null}

          {page.tagline ? (
            <Reveal
              as="p"
              className="mb-10 border-l-4 border-brand-500 pl-5 font-display text-2xl font-semibold text-ink-900"
            >
              {page.tagline}
            </Reveal>
          ) : null}

          <Prose paragraphs={page.paragraphs || []} size="lg" />
        </Container>
      </section>

      {stats.length ? (
        <section className="bg-ink-50 py-16 sm:py-20">
          <Container width="wide">
            <StaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4" stagger={0.07}>
              {stats.map((stat, i) => (
                <StaggerItem
                  key={`${i}-${stat.label}`}
                  className="rounded-2xl border border-ink-200 bg-white p-6 shadow-card"
                >
                  <div className="font-display text-4xl font-bold text-brand-700">{stat.value}</div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">{stat.label}</p>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </Container>
        </section>
      ) : null}

      {page.vision || mission.length ? (
        <section className="py-20 sm:py-24">
          <Container width="wide">
            <div className="grid gap-10 lg:grid-cols-2">
              {page.vision ? (
                <Reveal className="rounded-3xl border border-ink-200 bg-white p-8 shadow-card">
                  <SectionHeading title={page.visionTitle || 'Our Vision'} />
                  <p className="mt-5 text-lg leading-relaxed text-ink-600">{page.vision}</p>
                </Reveal>
              ) : null}
              {mission.length ? (
                <Reveal className="rounded-3xl border border-ink-200 bg-white p-8 shadow-card">
                  <SectionHeading title={page.missionTitle || 'Our Mission'} />
                  <ul className="mt-5 flex flex-col gap-3">
                    {mission.map((point) => (
                      <li key={point.slice(0, 48)} className="flex gap-3 leading-relaxed text-ink-600">
                        <Icon name="check" size={20} className="mt-0.5 shrink-0 text-brand-600" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ) : null}
            </div>
          </Container>
        </section>
      ) : null}

      {programs.length ? (
        <section className="bg-ink-50 py-20 sm:py-24">
          <Container width="wide">
            <SectionHeading title={page.programsTitle || 'Our Programmes'} />
            <StaggerGroup className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
              {programs.map((program, i) => (
                <StaggerItem
                  key={`${i}-${program.title}`}
                  className="rounded-2xl border border-ink-200 bg-white p-6 shadow-card transition-shadow duration-300 hover:shadow-card-hover"
                >
                  <h3 className="font-display text-lg font-semibold text-ink-900">{program.title}</h3>
                  <p className="mt-2.5 leading-relaxed text-ink-600">{program.body}</p>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </Container>
        </section>
      ) : null}

      {hasContact ? (
        <section className="py-16">
          <Container width="prose">
            <Reveal className="flex flex-col gap-4 rounded-3xl border border-ink-200 bg-white p-8 shadow-card sm:flex-row sm:items-center sm:justify-between">
              <h2 className="font-display text-xl font-semibold text-ink-900">Get in touch with the Foundation</h2>
              <div className="flex flex-col gap-2 text-ink-600">
                {page.contactPhone ? (
                  <a
                    href={`tel:${page.contactPhone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-2 hover:text-brand-700"
                  >
                    <Icon name="phone" size={18} /> {page.contactPhone}
                  </a>
                ) : null}
                {page.contactEmail ? (
                  <a
                    href={`mailto:${page.contactEmail}`}
                    className="inline-flex items-center gap-2 hover:text-brand-700"
                  >
                    <Icon name="mail" size={18} /> {page.contactEmail}
                  </a>
                ) : null}
              </div>
            </Reveal>
          </Container>
        </section>
      ) : null}

      <CtaBand />
    </>
  )
}
