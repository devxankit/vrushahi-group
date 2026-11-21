import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { fetchSiteContent } from '@/services/api'
import PageLoader from '@/components/ui/PageLoader'
import { aboutPageList, fill } from '@/lib/content'

/**
 * Loads every piece of public website content from the database
 * (GET /api/content) and shares it with the whole public site.
 *
 * The last successful response is cached in localStorage so repeat visits
 * render instantly; fresh content is fetched in the background on every page
 * load and replaces the cache. The cache only ever holds database data.
 */

const CACHE_KEY = 'vrushahi:site-content'
const SiteContentContext = createContext(null)

function readCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function writeCache(content) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(content))
  } catch {
    // storage full or blocked — the site still works without the cache
  }
}

function buildValue(raw) {
  const settings = raw.settings || {}
  const units = raw.units || []
  const vars = { count: units.length }

  return {
    site: settings.siteConfig || {},
    navigation: settings.navigation || {},
    home: settings.homePage || {},
    cta: settings.ctaBand || {},
    about: settings.aboutContent || {},
    aboutPages: aboutPageList(settings.aboutContent),
    groupPage: settings.groupPage || {},
    contractFarming: settings.contractFarming || {},
    careerPage: settings.careerPage || {},
    contactPage: settings.contactPage || {},
    privacyPolicy: settings.privacyPolicy || {},
    termsAndConditions: settings.termsAndConditions || {},
    units,
    getUnit: (slug) => units.find((unit) => unit.slug === slug),
    /** Fill {count} and similar tokens in admin-entered text. */
    t: (text) => fill(text, vars),
  }
}

export function SiteContentProvider({ children }) {
  const [raw, setRaw] = useState(() => readCache())
  const [error, setError] = useState(null)

  const load = useCallback(async () => {
    setError(null)
    try {
      const content = await fetchSiteContent()
      setRaw(content)
      writeCache(content)
    } catch (err) {
      setError(err)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const value = useMemo(() => (raw ? buildValue(raw) : null), [raw])

  if (!value) {
    if (error) return <ContentError onRetry={load} />
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <PageLoader />
      </div>
    )
  }

  return <SiteContentContext.Provider value={value}>{children}</SiteContentContext.Provider>
}

export function useSiteContent() {
  const context = useContext(SiteContentContext)
  if (!context) {
    throw new Error('useSiteContent must be used within a SiteContentProvider')
  }
  return context
}

function ContentError({ onRetry }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-5 bg-white px-6 text-center">
      <h1 className="font-display text-2xl font-semibold text-ink-900">
        We couldn’t load the website right now
      </h1>
      <p className="max-w-md text-ink-500">
        Please check your connection and try again in a moment.
      </p>
      <button
        type="button"
        onClick={onRetry}
        className="rounded-full bg-brand-500 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-600"
      >
        Try again
      </button>
    </div>
  )
}
