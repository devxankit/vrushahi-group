import LegalPage from '@/components/layout/LegalPage'
import { useSiteContent } from '@/context/SiteContentContext'

/** Content managed in Admin → Site Content → Terms & Conditions. */
export default function TermsConditions() {
  const { termsAndConditions } = useSiteContent()
  return <LegalPage page={termsAndConditions} />
}
