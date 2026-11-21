/** Shared helpers for the About sub-pages. */

export function aboutBreadcrumbs(about, page) {
  return [
    { label: 'Home', to: '/' },
    { label: about.overview?.seoTitle || 'About', to: '/about' },
    { label: page.navLabel || page.title },
  ]
}

export function heroImage(page) {
  return {
    alt: page.imageAlt || '',
    label: page.title,
    src: page.image || null,
    status: page.image ? 'final' : 'placeholder',
  }
}
