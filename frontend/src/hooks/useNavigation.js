import { useMemo } from 'react'
import { useSiteContent } from '@/context/SiteContentContext'
import { groupMenuColumns } from '@/lib/content'

/**
 * The site's navigation tree, built from database content. The header
 * mega-menu, the mobile drawer and the footer all read from here, so they can
 * never list different divisions from one another.
 */
export function useNavigation() {
  const { navigation, aboutPages, units } = useSiteContent()

  return useMemo(() => {
    const labels = navigation.labels || {}

    const primary = [
      { id: 'home', label: labels.home, to: '/' },
      { id: 'about', label: labels.about, to: '/about', children: 'about' },
      { id: 'group', label: labels.group, to: '/group', children: 'group' },
      { id: 'career', label: labels.career, to: '/career' },
      { id: 'contact', label: labels.contact, to: '/contact' },
    ]

    const aboutLinks = aboutPages.map((page) => ({
      label: page.navLabel || page.title,
      to: page.path,
      contentStatus: page.contentStatus,
    }))

    const groupColumns = groupMenuColumns(units, navigation.groupMenu)
    const groupLinks = groupColumns.flatMap((column) =>
      column.clusters.flatMap((cluster) => cluster.links)
    )

    const footerColumns = [
      {
        id: 'about',
        title: labels.about,
        links: [{ label: labels.overview, to: '/about' }, ...aboutLinks],
      },
      {
        id: 'group',
        title: labels.group,
        links: [{ label: labels.allDivisions, to: '/group' }, ...groupLinks],
      },
      {
        id: 'connect',
        title: labels.connect,
        links: [
          { label: labels.career, to: '/career' },
          { label: labels.contact, to: '/contact' },
        ],
      },
    ]

    return {
      labels,
      primary,
      aboutLinks,
      groupColumns,
      footerColumns,
      headerCtaLabel: navigation.headerCtaLabel,
      aboutMenuHeading: navigation.aboutMenuHeading,
      groupMenu: navigation.groupMenu || {},
    }
  }, [navigation, aboutPages, units])
}
