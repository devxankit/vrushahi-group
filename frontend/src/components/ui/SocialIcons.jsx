import { motion } from 'motion/react'
import { useSiteContent } from '@/context/SiteContentContext'
import { socialLinks } from '@/lib/content'
import { cn } from '@/lib/cn'
import Icon from './Icon'

/**
 * Social profile links, managed in Admin → Site Content → General & Contact.
 * Only entries with a URL and a supported platform are shown.
 */
export default function SocialIcons({ className, iconSize = 18 }) {
  const { site } = useSiteContent()
  const socials = socialLinks(site.socials)

  if (!socials.length) return null

  return (
    <ul className={cn('flex items-center gap-2.5', className)}>
      {socials.map((social) => (
        <li key={social.id}>
          <motion.a
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${site.name} on ${social.label}`}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors duration-200 hover:text-white"
            whileHover={{
              scale: 1.08,
              backgroundColor: social.brandColor,
              borderColor: social.brandColor,
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          >
            <Icon name={social.id} size={iconSize} />
          </motion.a>
        </li>
      ))}
    </ul>
  )
}
