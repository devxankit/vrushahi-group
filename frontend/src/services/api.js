const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

function getAuthHeader() {
  const token = localStorage.getItem('adminToken')
  return token ? { Authorization: `Bearer ${token}` } : {}
}

export async function adminLogin(email, password) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })
  const data = await res.json()
  if (!res.ok) {
    throw new Error(data.message || 'Failed to sign in')
  }
  localStorage.setItem('adminToken', data.token)
  return data
}

export async function getAdminProfile() {
  const res = await fetch(`${API_BASE}/auth/me`, {
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeader(),
    },
  })
  const data = await res.json()
  if (!res.ok) {
    throw new Error(data.message || 'Session expired')
  }
  return data.user
}

export async function updateAdminProfile(profileData) {
  const res = await fetch(`${API_BASE}/auth/profile`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeader(),
    },
    body: JSON.stringify(profileData),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'Failed to update profile')
  return data
}

export async function changeAdminPassword(passwordData) {
  const res = await fetch(`${API_BASE}/auth/change-password`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeader(),
    },
    body: JSON.stringify(passwordData),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'Failed to change password')
  return data
}

// --- Public site content (everything the website renders) ---
export async function fetchSiteContent() {
  const res = await fetch(`${API_BASE}/content`)
  const data = await res.json().catch(() => ({}))
  if (!res.ok || !data.success) throw new Error(data.message || 'Failed to load site content')
  return { settings: data.settings || {}, units: data.units || [] }
}

// --- Units ---
export async function fetchUnits() {
  const res = await fetch(`${API_BASE}/units`)
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.message || 'Failed to load divisions')
  return data.units || []
}

export async function fetchUnitBySlug(slug) {
  const res = await fetch(`${API_BASE}/units/${slug}`)
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.message || 'Division not found')
  return data.unit
}

export async function createUnitAdmin(unitData) {
  const res = await fetch(`${API_BASE}/units/admin`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeader(),
    },
    body: JSON.stringify(unitData),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'Failed to create division')
  return data.unit
}

export async function updateUnitAdmin(slug, unitData) {
  const res = await fetch(`${API_BASE}/units/admin/${slug}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeader(),
    },
    body: JSON.stringify(unitData),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'Failed to update division')
  return data.unit
}

export async function deleteUnitAdmin(slug) {
  const res = await fetch(`${API_BASE}/units/admin/${slug}`, {
    method: 'DELETE',
    headers: {
      ...getAuthHeader(),
    },
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'Failed to delete division')
  return data
}

export async function uploadImageAdmin(file) {
  const formData = new FormData()
  formData.append('image', file)

  const res = await fetch(`${API_BASE}/units/admin/upload-image`, {
    method: 'POST',
    headers: {
      ...getAuthHeader(),
    },
    body: formData,
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'Failed to upload image')
  return data
}

// --- Submissions ---
export async function fetchSubmissionsAdmin(type = '', status = '') {
  const params = new URLSearchParams()
  if (type) params.append('type', type)
  if (status) params.append('status', status)

  const res = await fetch(`${API_BASE}/submissions/admin?${params.toString()}`, {
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeader(),
    },
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'Failed to fetch submissions')
  return data
}

export async function updateSubmissionStatusAdmin(id, status) {
  const res = await fetch(`${API_BASE}/submissions/admin/${id}/status`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeader(),
    },
    body: JSON.stringify({ status }),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'Failed to update submission status')
  return data.submission
}

export async function deleteSubmissionAdmin(id) {
  const res = await fetch(`${API_BASE}/submissions/admin/${id}`, {
    method: 'DELETE',
    headers: {
      ...getAuthHeader(),
    },
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'Failed to delete submission')
  return data
}

// --- Public Form Submissions ---
export async function submitContactFormAPI(formData) {
  const res = await fetch(`${API_BASE}/submissions/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'Failed to submit message')
  return data
}

export async function submitCareerFormAPI(formData) {
  let body
  let headers = {}

  if (formData instanceof FormData) {
    body = formData
  } else {
    headers['Content-Type'] = 'application/json'
    body = JSON.stringify(formData)
  }

  const res = await fetch(`${API_BASE}/submissions/career`, {
    method: 'POST',
    headers,
    body,
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'Failed to submit application')
  return data
}

// --- Settings ---
export async function fetchSetting(key) {
  const res = await fetch(`${API_BASE}/settings/${key}`)
  const data = await res.json().catch(() => ({}))
  if (res.status === 404) return null
  if (!res.ok) throw new Error(data.message || `Failed to load "${key}"`)
  return data.data
}

export async function fetchAllSettingsAdmin() {
  const res = await fetch(`${API_BASE}/settings/admin/all`, {
    headers: { ...getAuthHeader() },
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.message || 'Failed to load settings')
  return Object.fromEntries((data.settings || []).map((s) => [s.key, s.data]))
}

export async function updateSettingAdmin(key, settingData) {
  const res = await fetch(`${API_BASE}/settings/admin/${key}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeader(),
    },
    body: JSON.stringify({ data: settingData }),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'Failed to update setting')
  return data.data
}
