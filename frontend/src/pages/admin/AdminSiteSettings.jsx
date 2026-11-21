import { useEffect, useMemo, useState } from 'react'
import { fetchAllSettingsAdmin, fetchUnits, updateSettingAdmin } from '@/services/api'
import Icon from '@/components/ui/Icon'
import PageLoader from '@/components/ui/PageLoader'
import { FieldGrid } from '@/components/admin/ContentFields'
import { contentSections } from './contentSchemas'

/**
 * Admin → Site Content. One tab per content section of the public website;
 * every tab edits one SiteSetting document in MongoDB. Divisions themselves are
 * edited in Divisions Manager.
 */
export default function AdminSiteSettings() {
  const [settings, setSettings] = useState({})
  const [units, setUnits] = useState([])
  const [activeKey, setActiveKey] = useState(contentSections[0].key)
  const [draft, setDraft] = useState({})
  const [loadVersion, setLoadVersion] = useState(0)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })

  const section = contentSections.find((s) => s.key === activeKey)
  const saved = useMemo(() => settings[activeKey] || {}, [settings, activeKey])
  const isDirty = useMemo(() => JSON.stringify(draft) !== JSON.stringify(saved), [draft, saved])

  useEffect(() => {
    async function load() {
      try {
        setLoading(true)
        const [allSettings, allUnits] = await Promise.all([fetchAllSettingsAdmin(), fetchUnits()])
        setSettings(allSettings)
        setUnits(allUnits)
        setDraft(allSettings[contentSections[0].key] || {})
      } catch (err) {
        setMessage({ type: 'error', text: err.message || 'Failed to load site content.' })
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  // Warn before leaving the page with unsaved edits.
  useEffect(() => {
    if (!isDirty) return undefined
    const onBeforeUnload = (event) => {
      event.preventDefault()
      event.returnValue = ''
    }
    window.addEventListener('beforeunload', onBeforeUnload)
    return () => window.removeEventListener('beforeunload', onBeforeUnload)
  }, [isDirty])

  const switchTab = (key) => {
    if (key === activeKey) return
    if (isDirty && !window.confirm('You have unsaved changes on this tab. Discard them?')) return
    setActiveKey(key)
    setDraft(settings[key] || {})
    setLoadVersion((v) => v + 1)
    setMessage({ type: '', text: '' })
  }

  const handleDiscard = () => {
    setDraft(saved)
    setLoadVersion((v) => v + 1)
  }

  const handleSave = async (event) => {
    event.preventDefault()
    try {
      setSaving(true)
      const data = await updateSettingAdmin(activeKey, draft)
      setSettings((prev) => ({ ...prev, [activeKey]: data }))
      setDraft(data)
      setMessage({ type: 'success', text: `${section.label} saved. Changes are live on the website.` })
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'Failed to save.' })
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <PageLoader />

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-white">Site Content</h1>
        <p className="text-xs text-ink-400">
          Edit all text, images, links and contact details shown on the public website. Divisions are
          managed in Divisions Manager.
        </p>
      </div>

      {message.text && (
        <div
          className={`flex items-center justify-between rounded-xl p-4 text-xs font-medium ${
            message.type === 'success'
              ? 'border border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
              : 'border border-red-500/30 bg-red-500/10 text-red-300'
          }`}
        >
          <span>{message.text}</span>
          <button type="button" onClick={() => setMessage({ type: '', text: '' })}>
            <Icon name="close" size={16} />
          </button>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[14rem_1fr]">
        {/* Section list */}
        <nav className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
          {contentSections.map((s) => (
            <button
              key={s.key}
              type="button"
              onClick={() => switchTab(s.key)}
              className={`shrink-0 rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold transition-all ${
                s.key === activeKey
                  ? 'border border-brand-500/30 bg-brand-600/20 text-white'
                  : 'border border-transparent text-ink-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              {s.label}
            </button>
          ))}
        </nav>

        {/* Editor */}
        <form onSubmit={handleSave} className="min-w-0 space-y-5">
          <div className="rounded-3xl border border-white/10 bg-ink-900/80 p-6">
            <div className="mb-6 flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <h2 className="font-display text-base font-bold text-white">{section.label}</h2>
                <p className="mt-1 text-xs text-ink-400">{section.description}</p>
              </div>
              {section.preview ? (
                <a
                  href={section.preview}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-white/80 hover:bg-white/10"
                >
                  <Icon name="externalLink" size={13} />
                  View on site
                </a>
              ) : null}
            </div>

            <FieldGrid
              key={`${activeKey}-${loadVersion}`}
              fields={section.fields}
              value={draft}
              onChange={setDraft}
              ctx={{ units }}
              idPrefix={activeKey}
            />
          </div>

          <div className="sticky bottom-4 z-20 flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-ink-900/90 p-4 shadow-2xl backdrop-blur-md">
            <span className="text-xs text-ink-400">
              {isDirty ? 'You have unsaved changes.' : 'All changes saved.'}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleDiscard}
                disabled={!isDirty || saving}
                className="rounded-xl px-4 py-2.5 text-xs font-semibold text-ink-300 hover:text-white disabled:opacity-40"
              >
                Discard
              </button>
              <button
                type="submit"
                disabled={!isDirty || saving}
                className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-2.5 text-xs font-semibold text-white hover:bg-brand-500 disabled:opacity-50"
              >
                <Icon name="check" size={15} />
                {saving ? 'Saving…' : `Save ${section.label}`}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
