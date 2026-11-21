import SiteSetting from '../models/SiteSetting.js'
import { ApiError } from '../utils/ApiError.js'
import { SETTING_KEYS } from '../content/defaultSettings.js'

export async function getSetting(req, res) {
  const { key } = req.params
  const setting = await SiteSetting.findOne({ key })

  if (!setting) {
    throw new ApiError(404, `Setting "${key}" not found`)
  }

  res.json({
    success: true,
    key: setting.key,
    data: setting.data,
  })
}

export async function updateSetting(req, res) {
  const { key } = req.params
  const { data } = req.body

  if (!SETTING_KEYS.includes(key)) {
    throw new ApiError(400, `Unknown setting "${key}"`)
  }

  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw new ApiError(400, 'Data must be an object')
  }

  const setting = await SiteSetting.findOneAndUpdate(
    { key },
    { data },
    { upsert: true, returnDocument: 'after' }
  )

  res.json({
    success: true,
    key: setting.key,
    data: setting.data,
  })
}

export async function getAllSettings(req, res) {
  const settings = await SiteSetting.find()
  res.json({
    success: true,
    settings,
  })
}
