import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { fetchUnitBySlug, fetchUnits, updateUnitAdmin, uploadImageAdmin } from '@/services/api'
import Icon from '@/components/ui/Icon'
import PageLoader from '@/components/ui/PageLoader'
import { FieldGrid } from '@/components/admin/ContentFields'

/** Extra division fields edited with the shared admin field kit. */
const extraFields = [
  {
    name: 'subPage',
    type: 'group',
    label: 'Linked sub-page (optional)',
    help: 'A highlighted link card shown below the body text, e.g. to the Contract Farming article. Leave the label empty to hide it.',
    fields: [
      { name: 'label', label: 'Link title', type: 'text' },
      { name: 'to', label: 'Link path', type: 'text', placeholder: '/group/agriculture/contract-farming' },
      { name: 'description', label: 'Description', type: 'textarea', rows: 2 },
    ],
  },
  {
    name: 'sections',
    type: 'list',
    label: 'Content sections (optional)',
    help: 'Extra headed sections below the body text — e.g. a list of services.',
    addLabel: 'Add section',
    newItem: () => ({ title: '', body: [], items: [] }),
    itemLabel: (item, i) => item.title || `Section ${i + 1}`,
    fields: [
      { name: 'title', label: 'Section heading', type: 'text', wide: true },
      { name: 'body', label: 'Intro paragraphs (blank line between paragraphs)', type: 'paragraphs', rows: 4 },
      {
        name: 'items',
        type: 'list',
        label: 'Cards in this section',
        addLabel: 'Add card',
        newItem: () => ({ title: '', body: '', cta: { label: '', to: '' } }),
        itemLabel: (item, i) => item.title || `Card ${i + 1}`,
        fields: [
          { name: 'title', label: 'Card title', type: 'text', wide: true },
          { name: 'body', label: 'Card text', type: 'textarea', rows: 3 },
          {
            name: 'cta',
            type: 'group',
            label: 'Card link (optional)',
            fields: [
              { name: 'label', label: 'Link text', type: 'text' },
              { name: 'to', label: 'Link path', type: 'text', placeholder: '/contact' },
            ],
          },
        ],
      },
    ],
  },
]

export default function AdminDivisionEdit() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [uploadingImage, setUploadingImage] = useState(false)
  const [uploadError, setUploadError] = useState('')
  const [message, setMessage] = useState({ type: '', text: '' })

  const [unit, setUnit] = useState({
    name: '',
    shortLabel: '',
    slug: '',
    cluster: '',
    heroImage: '',
    heroImageAlt: '',
    summary: '',
    body: [],
    externalSiteUrl: '',
    contentStatus: 'complete',
    imageStatus: 'final',
    sections: [],
    subPage: { label: '', to: '', description: '' },
    order: 0,
  })
  const [clusterOptions, setClusterOptions] = useState([])

  const [bodyText, setBodyText] = useState('')

  useEffect(() => {
    async function loadUnit() {
      try {
        setLoading(true)
        const [data, allUnits] = await Promise.all([fetchUnitBySlug(slug), fetchUnits()])
        setClusterOptions([...new Set(allUnits.map((u) => u.cluster).filter(Boolean))])
        if (data) {
          setUnit({
            ...data,
            cluster: data.cluster || '',
            heroImage: data.heroImage || '',
            externalSiteUrl: data.externalSiteUrl || '',
            sections: data.sections || [],
            subPage: data.subPage || { label: '', to: '', description: '' },
            order: data.order ?? 0,
          })
          setBodyText(Array.isArray(data.body) ? data.body.join('\n\n') : data.body || '')
        }
      } catch (err) {
        setMessage({ type: 'error', text: err.message || 'Failed to load division.' })
      } finally {
        setLoading(false)
      }
    }

    loadUnit()
  }, [slug])

  const handleImageFileChange = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    try {
      setUploadingImage(true)
      setUploadError('')
      const result = await uploadImageAdmin(file)
      if (result && result.url) {
        setUnit((prev) => ({
          ...prev,
          heroImage: result.url,
          imageStatus: 'final',
        }))
        setMessage({ type: 'success', text: 'Image uploaded successfully from local disk!' })
      }
    } catch (err) {
      setUploadError(err.message || 'Failed to upload image from disk.')
    } finally {
      setUploadingImage(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      setSaving(true)
      setMessage({ type: '', text: '' })

      const paragraphs = bodyText
        .split('\n\n')
        .map((p) => p.trim())
        .filter(Boolean)

      const { _id: _ignoredId, __v: _ignoredV, createdAt: _ignoredCreated, updatedAt: _ignoredUpdated, ...editable } = unit
      const cleanSections = (unit.sections || [])
        .filter((section) => section.title?.trim())
        .map((section) => ({
          title: section.title.trim(),
          body: section.body || [],
          items: (section.items || [])
            .filter((item) => item.title?.trim() && item.body?.trim())
            .map((item) => ({
              title: item.title.trim(),
              body: item.body.trim(),
              ...(item.cta?.label && item.cta?.to ? { cta: item.cta } : {}),
            })),
        }))

      const updatedData = {
        ...editable,
        cluster: unit.cluster.trim() || null,
        externalSiteUrl: unit.externalSiteUrl || null,
        body: paragraphs,
        sections: cleanSections,
        subPage:
          unit.subPage?.label && unit.subPage?.to
            ? unit.subPage
            : { label: '', to: '', description: '' },
        order: Number(unit.order) || 0,
      }

      await updateUnitAdmin(slug, updatedData)
      setMessage({ type: 'success', text: 'Division updated successfully!' })
      setTimeout(() => setMessage({ type: '', text: '' }), 4000)
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'Failed to save changes.' })
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <PageLoader />

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            to="/admin/divisions"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-ink-300 hover:bg-white/10 hover:text-white"
          >
            <Icon name="arrowLeft" size={18} />
          </Link>
          <div>
            <h1 className="font-display text-2xl font-bold text-white">
              Edit Division: {unit.shortLabel}
            </h1>
            <p className="text-xs text-ink-400">URL path: /group/{unit.slug}</p>
          </div>
        </div>

        <Link
          to={`/group/${unit.slug}`}
          target="_blank"
          className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white/80 hover:bg-white/10 hover:text-white"
        >
          <Icon name="externalLink" size={14} />
          View Live Page
        </Link>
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

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Card 1: Core Details */}
        <div className="rounded-3xl border border-white/10 bg-ink-900/80 p-6 space-y-5">
          <h2 className="font-display text-base font-bold text-white border-b border-white/10 pb-3">
            Core Info & Metadata
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-ink-300 uppercase mb-1.5">
                Full Page Title (h1)
              </label>
              <input
                type="text"
                required
                value={unit.name}
                onChange={(e) => setUnit({ ...unit, name: e.target.value })}
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs text-white focus:border-brand-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-ink-300 uppercase mb-1.5">
                Short Label (Nav & Card)
              </label>
              <input
                type="text"
                required
                value={unit.shortLabel}
                onChange={(e) => setUnit({ ...unit, shortLabel: e.target.value })}
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs text-white focus:border-brand-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-ink-300 uppercase mb-1.5">
                Cluster Grouping
              </label>
              <input
                type="text"
                list="division-cluster-list"
                value={unit.cluster}
                onChange={(e) => setUnit({ ...unit, cluster: e.target.value })}
                placeholder="Leave empty for a standalone division"
                className="w-full rounded-xl border border-white/15 bg-ink-950 px-4 py-2.5 text-xs text-white focus:border-brand-500 focus:outline-none"
              />
              <datalist id="division-cluster-list">
                {clusterOptions.map((cluster) => (
                  <option key={cluster} value={cluster} />
                ))}
              </datalist>
              <p className="mt-1 text-[11px] text-ink-500">
                Controls where this division appears in the Group menu and Group page
                (see Site Content → Navigation &amp; Menus).
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-ink-300 uppercase mb-1.5">
                Display Order
              </label>
              <input
                type="number"
                value={unit.order}
                onChange={(e) => setUnit({ ...unit, order: e.target.value })}
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs text-white focus:border-brand-500 focus:outline-none"
              />
              <p className="mt-1 text-[11px] text-ink-500">Lower numbers appear first everywhere on the site.</p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-ink-300 uppercase mb-1.5">
                External Microsite URL
              </label>
              <input
                type="text"
                value={unit.externalSiteUrl}
                onChange={(e) => setUnit({ ...unit, externalSiteUrl: e.target.value })}
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs text-white focus:border-brand-500 focus:outline-none"
                placeholder="https://agri.vrushahi.com"
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 pt-2">
            <div>
              <label className="block text-xs font-semibold text-ink-300 uppercase mb-1.5">
                Content Status Badge
              </label>
              <select
                value={unit.contentStatus}
                onChange={(e) => setUnit({ ...unit, contentStatus: e.target.value })}
                className="w-full rounded-xl border border-white/15 bg-ink-950 px-4 py-2.5 text-xs text-white focus:border-brand-500 focus:outline-none"
              >
                <option value="complete">Complete Copy (Approved)</option>
                <option value="placeholder">Placeholder (Shows 'Content Pending' badge)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-ink-300 uppercase mb-1.5">
                Image Status
              </label>
              <select
                value={unit.imageStatus}
                onChange={(e) => setUnit({ ...unit, imageStatus: e.target.value })}
                className="w-full rounded-xl border border-white/15 bg-ink-950 px-4 py-2.5 text-xs text-white focus:border-brand-500 focus:outline-none"
              >
                <option value="final">Final Photography Rendered</option>
                <option value="placeholder">Placeholder Hatch Rendered</option>
              </select>
            </div>
          </div>
        </div>

        {/* Card 2: Image Configuration */}
        <div className="rounded-3xl border border-white/10 bg-ink-900/80 p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h2 className="font-display text-base font-bold text-white">
              Division Hero Photography
            </h2>
            <span className="text-xs font-semibold text-emerald-400">Disk Upload Ready</span>
          </div>

          <div className="grid gap-6 md:grid-cols-12">
            <div className="md:col-span-8 space-y-4">
              {/* Local Disk Upload Input */}
              <div>
                <label className="block text-xs font-semibold text-ink-300 uppercase mb-2">
                  Choose Image File from Local Disk / Computer
                </label>

                <div className="relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-white/20 bg-white/5 p-6 transition-all hover:border-brand-500 hover:bg-white/[0.08]">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageFileChange}
                    disabled={uploadingImage}
                    className="absolute inset-0 cursor-pointer opacity-0 w-full h-full"
                    id="hero-file-upload-input"
                  />
                  <div className="flex flex-col items-center text-center space-y-2">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-500/20 text-brand-400">
                      {uploadingImage ? (
                        <Icon name="spinner" size={24} className="animate-spin" />
                      ) : (
                        <Icon name="upload" size={24} />
                      )}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-white">
                        {uploadingImage ? 'Uploading Image to Server...' : 'Click or Drag & Drop local image file'}
                      </p>
                      <p className="text-[11px] text-ink-400 mt-1">
                        JPG, PNG, WEBP, GIF, SVG (Up to 10MB)
                      </p>
                    </div>
                  </div>
                </div>

                {uploadError && (
                  <p className="mt-2 text-xs font-medium text-red-400">{uploadError}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink-300 uppercase mb-1.5">
                  Uploaded Image Path / URL (Auto-updated on upload)
                </label>
                <input
                  type="text"
                  value={unit.heroImage}
                  onChange={(e) => setUnit({ ...unit, heroImage: e.target.value })}
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs text-white focus:border-brand-500 focus:outline-none"
                  placeholder="/uploads/unit-1725.jpg or /images/units/industries.png"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink-300 uppercase mb-1.5">
                  Image Alt Text Description
                </label>
                <input
                  type="text"
                  value={unit.heroImageAlt}
                  onChange={(e) => setUnit({ ...unit, heroImageAlt: e.target.value })}
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs text-white focus:border-brand-500 focus:outline-none"
                  placeholder="Describe the photo for accessibility..."
                />
              </div>
            </div>

            <div className="md:col-span-4 space-y-2">
              <label className="block text-xs font-semibold text-ink-300 uppercase mb-1.5">
                Image Preview
              </label>
              <div className="relative h-44 w-full overflow-hidden rounded-2xl border border-white/15 bg-ink-950">
                {unit.heroImage ? (
                  <img
                    src={unit.heroImage}
                    alt={unit.heroImageAlt || unit.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center text-xs text-ink-500 gap-2">
                    <Icon name="image" size={32} className="text-ink-600" />
                    <span>No image uploaded</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Card 3: Summary & Body Copy */}
        <div className="rounded-3xl border border-white/10 bg-ink-900/80 p-6 space-y-5">
          <h2 className="font-display text-base font-bold text-white border-b border-white/10 pb-3">
            Marketing Copy & Description
          </h2>

          <div>
            <label className="block text-xs font-semibold text-ink-300 uppercase mb-1.5">
              Summary Teaser (One liner for homepage grid & meta)
            </label>
            <textarea
              rows={2}
              value={unit.summary}
              onChange={(e) => setUnit({ ...unit, summary: e.target.value })}
              className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs text-white focus:border-brand-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink-300 uppercase mb-1.5">
              Body Copy Paragraphs (Separate paragraphs with double newlines)
            </label>
            <textarea
              rows={8}
              value={bodyText}
              onChange={(e) => setBodyText(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-xs leading-relaxed text-white focus:border-brand-500 focus:outline-none font-mono"
            />
          </div>
        </div>

        {/* Card 4: Sub-page link & structured sections */}
        <div className="rounded-3xl border border-white/10 bg-ink-900/80 p-6 space-y-5">
          <h2 className="font-display text-base font-bold text-white border-b border-white/10 pb-3">
            Extra Sections & Links
          </h2>
          <FieldGrid
            fields={extraFields}
            value={{ subPage: unit.subPage, sections: unit.sections }}
            onChange={(next) => setUnit((prev) => ({ ...prev, ...next }))}
            idPrefix="division-extra"
          />
        </div>

        {/* Save Bar */}
        <div className="sticky bottom-4 z-20 flex items-center justify-between rounded-2xl border border-white/15 bg-ink-900/90 p-4 shadow-2xl backdrop-blur-md">
          <Link
            to="/admin/divisions"
            className="text-xs font-semibold text-ink-400 hover:text-white"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-amber-brand-600 px-6 py-2.5 text-xs font-semibold text-white shadow-lg hover:from-brand-500 hover:to-amber-brand-500 disabled:opacity-50"
          >
            <Icon name="check" size={16} />
            <span>{saving ? 'Saving...' : 'Save Division Changes'}</span>
          </button>
        </div>
      </form>
    </div>
  )
}
