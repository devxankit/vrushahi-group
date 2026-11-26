import mongoose from 'mongoose'
import SiteSetting from '../models/SiteSetting.js'
import BusinessUnit from '../models/BusinessUnit.js'
import ContentMigration from '../models/ContentMigration.js'
import { defaultSettings } from '../content/defaultSettings.js'
import { defaultBusinessUnits } from '../content/defaultUnits.js'

/**
 * The old seed script wrote this invented address into `siteConfig`, but the
 * public site never showed it (it read a hardcoded file instead). Now that the
 * site reads the database, replace it with the real address — but only if it's
 * still exactly the untouched placeholder, so an admin edit always wins.
 */
const LEGACY_PLACEHOLDER_ADDRESS = [
  'Vrushahi Group Head Office',
  'Near Agri Market Centre, Sangli',
  'Maharashtra 416416, India',
]

function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

/**
 * Returns `existing` with any keys missing from it filled in from `defaults`.
 * Existing values always win; arrays are treated as whole values (never merged
 * item by item), so an admin who removes a list item keeps it removed.
 */
export function fillMissing(defaults, existing) {
  if (existing === undefined || existing === null) return defaults
  if (!isPlainObject(defaults) || !isPlainObject(existing)) return existing

  const result = { ...existing }
  for (const [key, value] of Object.entries(defaults)) {
    result[key] = fillMissing(value, existing[key])
  }
  return result
}

function migrateLegacyValues(key, data) {
  if (key !== 'siteConfig') return data

  const lines = data?.contact?.address?.lines
  if (
    Array.isArray(lines) &&
    lines.length === LEGACY_PLACEHOLDER_ADDRESS.length &&
    lines.every((line, i) => line === LEGACY_PLACEHOLDER_ADDRESS[i])
  ) {
    return {
      ...data,
      contact: {
        ...data.contact,
        address: {
          ...data.contact.address,
          lines: defaultSettings.siteConfig.contact.address.lines,
          postalCode: defaultSettings.siteConfig.contact.address.postalCode,
        },
      },
    }
  }
  return data
}

/**
 * One-time content updates for databases that already exist. Each runs at most
 * once per database (recorded in ContentMigration) and only touches content an
 * admin hasn't edited, so later admin changes — including deletions — stick.
 */
const ONE_TIME_MIGRATIONS = [
  {
    // Replace the untouched "content pending" Foundation page with the real content.
    name: '2026-11-foundation-content',
    async run() {
      const about = await SiteSetting.findOne({ key: 'aboutContent' }).lean()
      const current = about?.data?.foundation
      const untouched =
        !current ||
        (current.contentStatus === 'placeholder' &&
          (current.paragraphs || []).every((p) => /being prepared|get in touch/i.test(p)))
      if (!about || !untouched) return false

      await SiteSetting.updateOne(
        { key: 'aboutContent' },
        { $set: { 'data.foundation': { ...current, ...defaultSettings.aboutContent.foundation } } }
      )
      return true
    },
  },
  {
    // Add the Vrushahi Impex division card to databases seeded before it existed.
    name: '2026-11-add-vrushahi-impex',
    async run() {
      const slug = 'vrushahi-impex'
      if (await BusinessUnit.exists({ slug })) return false
      const unit = defaultBusinessUnits.find((u) => u.slug === slug)
      await BusinessUnit.create(unit)
      return true
    },
  },
]

async function runOneTimeMigrations(log) {
  for (const migration of ONE_TIME_MIGRATIONS) {
    if (await ContentMigration.exists({ name: migration.name })) continue
    const changed = await migration.run()
    await ContentMigration.create({ name: migration.name })
    if (changed) log(`✅ Content migration applied: ${migration.name}`)
  }
}

/**
 * Makes sure every content key the website needs exists in MongoDB.
 * Insert-only: never overwrites anything an admin has saved.
 */
export async function ensureDefaultContent({ log = console.log } = {}) {
  if (mongoose.connection.readyState !== 1) {
    log('⚠️ Skipping content bootstrap — MongoDB is not connected.')
    return
  }

  let created = 0
  let updated = 0

  for (const [key, defaults] of Object.entries(defaultSettings)) {
    const existing = await SiteSetting.findOne({ key }).lean()

    if (!existing) {
      await SiteSetting.create({ key, data: defaults })
      created += 1
      continue
    }

    const merged = migrateLegacyValues(key, fillMissing(defaults, existing.data))
    if (JSON.stringify(merged) !== JSON.stringify(existing.data)) {
      await SiteSetting.updateOne({ key }, { $set: { data: merged } })
      updated += 1
    }
  }

  const unitCount = await BusinessUnit.countDocuments()
  if (unitCount === 0) {
    await BusinessUnit.insertMany(defaultBusinessUnits)
    log(`✅ Inserted ${defaultBusinessUnits.length} default divisions (database was empty).`)
  }

  await runOneTimeMigrations(log)

  if (created || updated) {
    log(`✅ Site content ready — ${created} section(s) created, ${updated} filled with new fields.`)
  }
}
