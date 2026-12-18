import { API_BASE_URL } from './constants'

const PREDICT_TIMEOUT_MS = 30000

// FastAPI returns `detail` as a string (our ValueError / 500 cases) or as a
// list of { loc, msg } objects (Pydantic validation errors).
function formatDetail(detail) {
  if (typeof detail === 'string') return detail
  if (Array.isArray(detail)) {
    return detail
      .map((item) => {
        const field = Array.isArray(item.loc) ? item.loc[item.loc.length - 1] : ''
        return field ? `${field}: ${item.msg}` : item.msg
      })
      .join('; ')
  }
  return ''
}

export class ApiError extends Error {
  constructor(message, { network = false } = {}) {
    super(message)
    this.network = network
  }
}

export async function predictRisk(payload) {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), PREDICT_TIMEOUT_MS)

  let response
  try {
    response = await fetch(`${API_BASE_URL}/predict`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })
  } catch (err) {
    if (err.name === 'AbortError') {
      throw new ApiError(
        'The request timed out. If the API is waking up, wait a few seconds and try again.',
        { network: true },
      )
    }
    throw new ApiError(
      `Unable to reach the prediction API at ${API_BASE_URL}. Check that the backend is running.`,
      { network: true },
    )
  } finally {
    clearTimeout(timeoutId)
  }

  const isJson = response.headers.get('content-type')?.includes('application/json')
  const data = isJson ? await response.json() : null

  if (!response.ok) {
    const detail = formatDetail(data?.detail)
    if (response.status === 422) {
      throw new ApiError(detail ? `Invalid application: ${detail}` : 'Invalid application. Check your inputs.')
    }
    if (response.status >= 500) {
      throw new ApiError(detail || 'The prediction server hit an error. Try again later.')
    }
    throw new ApiError(detail || `Request failed with status ${response.status}.`)
  }

  const valid =
    data &&
    Number.isFinite(data.default_probability) &&
    Number.isFinite(data.threshold) &&
    typeof data.prediction_label === 'string'
  if (!valid) {
    throw new ApiError('The API returned an invalid prediction response.')
  }
  return data
}

export async function checkApiHealth() {
  const response = await fetch(API_BASE_URL, { cache: 'no-store' })
  if (!response.ok) throw new Error('API unavailable')
  const data = await response.json()
  if (data.status !== 'healthy') throw new Error('API unhealthy')
  return true
}
