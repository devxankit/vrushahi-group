import LegalPage from '@/components/layout/LegalPage'
import { useSiteContent } from '@/context/SiteContentContext'

/** Content managed in Admin → Site Content → Privacy Policy. */
export default function PrivacyPolicy() {
  const { privacyPolicy } = useSiteContent()
  return <LegalPage page={privacyPolicy} />
}
