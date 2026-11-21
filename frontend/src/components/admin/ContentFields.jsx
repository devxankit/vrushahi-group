import { useState } from 'react'
import Icon from '@/components/ui/Icon'
import { uploadImageAdmin } from '@/services/api'

/**
 * Schema-driven form fields for the admin content editors.
 *
 * A schema is an array of field descriptors:
 *   { name, label, type, help?, placeholder?, rows?, options?, fields?, itemLabel?, newItem? }
 *
 * Types:
 *   text | url | number | textarea  — plain inputs
 *   select      — options: [{ value, label }] or (ctx) => options
 *   image       — URL input + upload from disk + preview
 *   lines       — string[]  edited one item per line
 *   paragraphs  — string[]  edited with a blank line between items
 *   group       — nested object, rendered from `fields`
 *   list        — array of objects, each rendered from `fields`; add/remove/reorder
 */

const inputClass =
  'w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs text-white placeholder:text-ink-500 focus:border-brand-500 focus:outline-none'
const labelClass = 'mb-1.5 block text-xs font-semibold text-ink-300 uppercase'

function getIn(obj, path) {
  return path.reduce((acc, key) => (acc == null ? undefined : acc[key]), obj)
}

function setIn(obj, path, value) {
  if (!path.length) return value
  const [head, ...rest] = path
  const base = Array.isArray(obj) ? [...obj] : { ...(obj || {}) }
  base[head] = setIn(base[head], rest, value)
  return base
}

function FieldLabel({ field, htmlFor }) {
  return (
    <>
      <label htmlFor={htmlFor} className={labelClass}>
        {field.label}
      </label>
      {field.help ? <p className="-mt-1 mb-2 text-[11px] text-ink-500">{field.help}</p> : null}
    </>
  )
}

/** Textarea bound to a string[] — keeps its own text so blank lines can be typed. */
function ArrayTextarea({ id, value, onChange, separator, rows }) {
  const join = separator === 'paragraph' ? '\n\n' : '\n'
  const [text, setText] = useState(() => (Array.isArray(value) ? value.join(join) : ''))

  const handleChange = (event) => {
    const next = event.target.value
    setText(next)
    const split = separator === 'paragraph' ? next.split(/\n\s*\n/) : next.split('\n')
    onChange(split.map((item) => item.trim()).filter(Boolean))
  }

  return (
    <textarea
      id={id}
      rows={rows}
      value={text}
      onChange={handleChange}
      className={`${inputClass} font-mono leading-relaxed`}
    />
  )
}

function ImageField({ id, value, onChange }) {
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')

  const handleFile = async (event) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    try {
      setUploading(true)
      setError('')
      const result = await uploadImageAdmin(file)
      if (result?.url) onChange(result.url)
    } catch (err) {
      setError(err.message || 'Upload failed')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
      <div className="h-24 w-full shrink-0 overflow-hidden rounded-xl border border-white/15 bg-ink-950 sm:w-36">
        {value ? (
          <img src={value} alt="" className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-ink-600">
            <Icon name="image" size={26} />
          </div>
        )}
      </div>
      <div className="flex-1 space-y-2">
        <input
          id={id}
          type="text"
          value={value || ''}
          onChange={(event) => onChange(event.target.value)}
          placeholder="/uploads/… or https://…"
          className={inputClass}
        />
        <div className="flex flex-wrap items-center gap-2">
          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-white/80 hover:bg-white/10">
            <Icon name={uploading ? 'spinner' : 'upload'} size={14} className={uploading ? 'animate-spin' : ''} />
            {uploading ? 'Uploading…' : 'Upload image'}
            <input type="file" accept="image/*" onChange={handleFile} disabled={uploading} className="hidden" />
          </label>
          {value ? (
            <button
              type="button"
              onClick={() => onChange('')}
              className="rounded-lg px-2 py-1.5 text-[11px] font-semibold text-red-300 hover:bg-red-500/10"
            >
              Remove
            </button>
          ) : null}
          {error ? <span className="text-[11px] text-red-400">{error}</span> : null}
        </div>
      </div>
    </div>
  )
}

function ListField({ field, value, onChange, ctx, idPrefix }) {
  const items = Array.isArray(value) ? value : []

  const update = (next) => onChange(next)
  const move = (from, to) => {
    if (to < 0 || to >= items.length) return
    const next = [...items]
    const [item] = next.splice(from, 1)
    next.splice(to, 0, item)
    update(next)
  }
  const newItem = () =>
    typeof field.newItem === 'function' ? field.newItem() : structuredClone(field.newItem ?? {})

  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <div key={index} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="text-xs font-semibold text-white/80">
              {field.itemLabel ? field.itemLabel(item, index) : `Item ${index + 1}`}
            </span>
            <div className="flex items-center gap-1">
              <IconButton icon="chevronUp" label="Move up" onClick={() => move(index, index - 1)} disabled={index === 0} />
              <IconButton
                icon="chevronDown"
                label="Move down"
                onClick={() => move(index, index + 1)}
                disabled={index === items.length - 1}
              />
              <IconButton
                icon="close"
                label="Remove"
                danger
                onClick={() => update(items.filter((_, i) => i !== index))}
              />
            </div>
          </div>
          <FieldGrid
            fields={field.fields}
            value={item}
            onChange={(next) => update(items.map((it, i) => (i === index ? next : it)))}
            ctx={ctx}
            idPrefix={`${idPrefix}-${index}`}
          />
        </div>
      ))}

      <button
        type="button"
        onClick={() => update([...items, newItem()])}
        className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-white/20 px-4 py-2 text-xs font-semibold text-white/70 hover:border-brand-500 hover:text-white"
      >
        + {field.addLabel || 'Add item'}
      </button>
    </div>
  )
}

function IconButton({ icon, label, onClick, disabled, danger }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className={`flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 disabled:opacity-30 ${
        danger ? 'text-red-300 hover:bg-red-500/15' : 'text-white/70 hover:bg-white/10'
      }`}
    >
      <Icon name={icon} size={14} />
    </button>
  )
}

function Field({ field, value, onChange, ctx, idPrefix }) {
  const id = `${idPrefix}-${field.name}`
  const wide = ['textarea', 'paragraphs', 'lines', 'image', 'group', 'list'].includes(field.type) || field.wide

  let control
  switch (field.type) {
    case 'textarea':
      control = (
        <textarea
          id={id}
          rows={field.rows || 3}
          value={value ?? ''}
          onChange={(event) => onChange(event.target.value)}
          placeholder={field.placeholder}
          className={`${inputClass} leading-relaxed`}
        />
      )
      break
    case 'number':
      control = (
        <input
          id={id}
          type="number"
          step="any"
          value={value ?? ''}
          onChange={(event) =>
            onChange(event.target.value === '' ? null : Number(event.target.value))
          }
          className={inputClass}
        />
      )
      break
    case 'select': {
      const options = typeof field.options === 'function' ? field.options(ctx) : field.options
      control = (
        <select
          id={id}
          value={value ?? ''}
          onChange={(event) => onChange(event.target.value)}
          className={`${inputClass} bg-ink-950`}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      )
      break
    }
    case 'image':
      control = <ImageField id={id} value={value} onChange={onChange} />
      break
    case 'lines':
    case 'paragraphs':
      control = (
        <ArrayTextarea
          id={id}
          value={value}
          onChange={onChange}
          separator={field.type === 'paragraphs' ? 'paragraph' : 'line'}
          rows={field.rows || (field.type === 'paragraphs' ? 8 : 4)}
        />
      )
      break
    case 'group':
      return (
        <fieldset className="sm:col-span-2 rounded-2xl border border-white/10 p-4">
          <legend className="px-2 text-xs font-semibold text-brand-300">{field.label}</legend>
          {field.help ? <p className="mb-3 text-[11px] text-ink-500">{field.help}</p> : null}
          <FieldGrid fields={field.fields} value={value || {}} onChange={onChange} ctx={ctx} idPrefix={id} />
        </fieldset>
      )
    case 'list':
      return (
        <div className="sm:col-span-2">
          <FieldLabel field={field} htmlFor={id} />
          <ListField field={field} value={value} onChange={onChange} ctx={ctx} idPrefix={id} />
        </div>
      )
    default:
      control = (
        <input
          id={id}
          type="text"
          value={value ?? ''}
          onChange={(event) => onChange(event.target.value)}
          placeholder={field.placeholder}
          list={field.datalist ? `${id}-list` : undefined}
          className={inputClass}
        />
      )
  }

  const datalist =
    field.datalist && !['select', 'image'].includes(field.type) ? (
      <datalist id={`${id}-list`}>
        {(typeof field.datalist === 'function' ? field.datalist(ctx) : field.datalist).map((item) => (
          <option key={item} value={item} />
        ))}
      </datalist>
    ) : null

  return (
    <div className={wide ? 'sm:col-span-2' : undefined}>
      <FieldLabel field={field} htmlFor={id} />
      {control}
      {datalist}
    </div>
  )
}

/** Renders a schema against an object value. */
export function FieldGrid({ fields, value, onChange, ctx = {}, idPrefix = 'f' }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {fields.map((field) =>
        field.flatten ? (
          // Visual grouping only: the group's fields live on the parent object.
          <Field
            key={field.name}
            field={field}
            value={value}
            onChange={onChange}
            ctx={ctx}
            idPrefix={idPrefix}
          />
        ) : (
          <Field
            key={field.name}
            field={field}
            value={getIn(value, [field.name])}
            onChange={(next) => onChange(setIn(value, [field.name], next))}
            ctx={ctx}
            idPrefix={idPrefix}
          />
        )
      )}
    </div>
  )
}
