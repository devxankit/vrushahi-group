import Seo from '@/components/seo/Seo'
import PageHero from '@/components/layout/PageHero'
import Container from '@/components/ui/Container'
import Icon from '@/components/ui/Icon'
import Reveal from '@/components/motion/Reveal'
import CareerForm from '@/components/forms/CareerForm'
import { useSiteContent } from '@/context/SiteContentContext'

/**
 * Career page. All text and the banner image are managed in
 * Admin → Site Content → Career Page.
 */
export default function Career() {
  const { careerPage: page, t } = useSiteContent()
  const bullets = (page.bullets || []).filter(Boolean)

  return (
    <>
      <Seo title={page.seoTitle} description={page.seoDescription} />

      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.description}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: page.seoTitle || 'Career' }]}
        image={{
          alt: page.imageAlt || '',
          label: page.eyebrow,
          src: page.image || null,
          status: page.image ? 'final' : 'placeholder',
        }}
      />

      <section className="py-20 sm:py-24">
        <Container width="wide">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal variant="left" className="lg:col-span-5">
              <h2 className="font-display text-2xl font-semibold text-ink-900">
                {page.whyTitle}
              </h2>

              <p className="mt-5 leading-relaxed text-ink-600">{t(page.whyBody)}</p>

              {bullets.length ? (
                <ul className="mt-9 flex flex-col gap-4">
                  {bullets.map((bullet, index) => (
                    <li key={`${index}-${bullet}`} className="flex gap-3.5">
                      <Icon name="check" size={19} className="mt-0.5 shrink-0 text-success" />
                      <span className="leading-relaxed text-ink-600">{t(bullet)}</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              {page.noteLead || page.noteBody ? (
                <div className="mt-10 rounded-2xl border border-ink-200 bg-ink-50 p-5">
                  <p className="text-sm leading-relaxed text-ink-500">
                    {page.noteLead ? (
                      <span className="font-medium text-ink-700">{page.noteLead} </span>
                    ) : null}
                    {page.noteBody}
                  </p>
                </div>
              ) : null}
            </Reveal>

            <Reveal variant="right" delay={0.08} className="lg:col-span-7">
              <div className="rounded-4xl border border-ink-200 bg-white p-7 shadow-card sm:p-10">
                <h2 className="font-display text-2xl font-semibold text-ink-900">
                  {page.formTitle}
                </h2>
                <p className="mt-2 mb-8 text-sm text-ink-500">{page.formSubtitle}</p>

                <CareerForm />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  )
}
