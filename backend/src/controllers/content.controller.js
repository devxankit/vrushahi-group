import SiteSetting from '../models/SiteSetting.js'
import BusinessUnit from '../models/BusinessUnit.js'

/**
 * GET /api/content — everything the public website renders, in one request:
 * every site setting (keyed by name) plus all divisions in display order.
 */
export async function getSiteContent(req, res) {
  const [settings, units] = await Promise.all([
    SiteSetting.find().lean(),
    BusinessUnit.find().sort({ order: 1, createdAt: 1 }).lean(),
  ])

  const content = Object.fromEntries(settings.map((setting) => [setting.key, setting.data]))

  res.set('Cache-Control', 'no-cache')
  res.json({ success: true, settings: content, units })
}
