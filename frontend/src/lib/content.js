/**
 * Pure helpers that shape database content for rendering. No content lives
 * here — every value comes from the /api/content response.
 */

/** About sub-pages: settings key → URL slug. Routes are code, so this is fixed. */
export const ABOUT_PAGES = [
  { key: 'companyProfile', slug: 'company-profile' },
  { key: 'visionMission', slug: 'vision-mission' },
  { key: 'values', slug: 'values' },
  { key: 'corporateStrategies', slug: 'corporate-strategies' },
  { key: 'foundation', slug: 'foundation' },
]

/** Social platforms the icon set supports. */
export const SOCIAL_PLATFORMS = {
  facebook: { label: 'Facebook', brandColor: '#3B5998' },
  instagram: { label: 'Instagram', brandColor: '#E1306C' },
  linkedin: { label: 'LinkedIn', brandColor: '#0A66C2' },
  twitter: { label: 'X / Twitter', brandColor: '#111111' },
  youtube: { label: 'YouTube', brandColor: '#FF0000' },
}

/** Icons an admin can pick for homepage feature cards. */
export const FEATURE_ICONS = [
  'shoppingBag',
  'arrowUpRight',
  'building',
  'home',
  'phone',
  'mail',
  'mapPin',
  'check',
  'image',
  'file',
]

/** Replaces the {count} token with the live number of divisions. */
export function fill(text, vars = {}) {
  if (typeof text !== 'string') return text ?? ''
  return text.replace(/\{(\w+)\}/g, (match, name) =>
    vars[name] !== undefined ? String(vars[name]) : match
  )
}

export function unitPath(unit) {
  return `/group/${unit.slug}`
}

export function aboutPath(slug) {
  return `/about/${slug}`
}

export function phoneHref(phone = '') {
  return `tel:${phone.replace(/[^0-9+]/g, '')}`
}

export function emailHref(email = '') {
  return `mailto:${email}`
}

export function mapUrls(map = {}) {
  const { latitude, longitude, zoom = 15 } = map
  const query = `${latitude},${longitude}`
  return {
    embedUrl: `https://www.google.com/maps?q=${query}&hl=en&z=${zoom}&output=embed`,
    directionsUrl: `https://www.google.com/maps/search/?api=1&query=${query}`,
  }
}

export function copyrightYears(startYear) {
  const now = new Date().getFullYear()
  const start = Number(startYear) || now
  return now > start ? `${start}–${now}` : `${start}`
}

export function socialLinks(socials = []) {
  return socials
    .filter((social) => social?.href && SOCIAL_PLATFORMS[social.platform])
    .map((social) => ({
      id: social.platform,
      href: social.href,
      ...SOCIAL_PLATFORMS[social.platform],
    }))
}

/** About pages in nav order, each with its slug and path attached. */
export function aboutPageList(aboutContent = {}) {
  return ABOUT_PAGES.filter(({ key }) => aboutContent[key]).map(({ key, slug }) => ({
    ...aboutContent[key],
    key,
    slug,
    path: aboutPath(slug),
  }))
}

/**
 * Group mega-menu columns. Each column lists clusters; each cluster lists the
 * divisions whose `cluster` matches. Divisions in a cluster that no column
 * mentions are collected into a trailing "More" column so nothing disappears
 * from the menu when an admin invents a new cluster.
 */
export function groupMenuColumns(units = [], groupMenu = {}) {
  const linkFor = (unit) => ({
    label: unit.shortLabel,
    to: unitPath(unit),
    contentStatus: unit.contentStatus,
  })

  const configured = (groupMenu.columns || []).map((column) => ({
    title: column.title,
    clusters: (column.clusters || [])
      .map((cluster) => ({
        title: cluster,
        links: units.filter((unit) => unit.cluster === cluster).map(linkFor),
      }))
      .filter((cluster) => cluster.links.length),
  }))

  const placed = new Set((groupMenu.columns || []).flatMap((column) => column.clusters || []))
  const leftovers = units.filter((unit) => !unit.cluster || !placed.has(unit.cluster))
  const leftoverClusters = [...new Set(leftovers.map((unit) => unit.cluster || ''))].map(
    (cluster) => ({
      title: cluster || 'Other divisions',
      links: leftovers.filter((unit) => (unit.cluster || '') === cluster).map(linkFor),
    })
  )

  const columns = configured.filter((column) => column.clusters.length)
  if (leftoverClusters.length) columns.push({ title: 'More', clusters: leftoverClusters })
  return columns
}

/** Cluster names in menu order, followed by any clusters not in the menu. */
export function clusterOrder(units = [], groupMenu = {}) {
  const ordered = (groupMenu.columns || []).flatMap((column) => column.clusters || [])
  const extra = units.map((unit) => unit.cluster).filter((cluster) => cluster && !ordered.includes(cluster))
  return [...new Set([...ordered, ...extra])]
}
