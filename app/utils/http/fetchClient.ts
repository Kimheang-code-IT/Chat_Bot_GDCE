/**
 * Fetch-based HTTP client. Use this instead of Axios.
 * Compatible with BaseService when used as BaseService.$http.
 */

export type HttpMethod = 'get' | 'post' | 'put' | 'patch' | 'delete'

export interface FetchRequestConfig {
  url: string
  method: HttpMethod
  data?: unknown
  headers?: HeadersInit
  signal?: AbortSignal
}

export interface FetchResponse<T = unknown> {
  data: T
  status: number
  statusText: string
  headers: Headers
}

export interface FetchErrorResponse {
  status: number
  data: Record<string, unknown>
}

/** Named ApiFetchError to avoid conflict with global FetchError (e.g. from node-fetch). */
export class ApiFetchError extends Error {
  response?: FetchErrorResponse

  constructor(message: string, response?: FetchErrorResponse) {
    super(message)
    this.name = 'ApiFetchError'
    this.response = response
  }
}

/**
 * Build full URL from base and path (handles double slashes).
 */
function buildUrl(baseUrl: string, path: string): string {
  const base = baseUrl.replace(/\/+$/, '')
  const p = path.replace(/^\/+/, '/')
  if (!base) return p
  return `${base}${p.startsWith('/') ? p : `/${p}`}`
}

/**
 * Create a fetch-based HTTP client that returns { data } on success
 * and throws ApiFetchError with response: { status, data } on HTTP errors.
 * Use as BaseService.$http for API calls without Axios.
 */
export function createFetchClient(baseURL = ''): (config: FetchRequestConfig) => Promise<FetchResponse<unknown>> {
  return async function http(config: FetchRequestConfig): Promise<FetchResponse<unknown>> {
    const { url, method, data, headers: customHeaders = {} } = config
    const fullUrl = buildUrl(baseURL, url)
    const isGet = method === 'get'

    const headers: HeadersInit = {
      ...(typeof customHeaders === 'object' && !(customHeaders instanceof Headers)
        ? (customHeaders as Record<string, string>)
        : {}),
    }

    let body: BodyInit | undefined
    if (!isGet && data !== undefined && data !== null) {
      if (data instanceof FormData) {
        body = data
        // Don't set Content-Type; browser sets multipart boundary
        if (headers && typeof headers === 'object' && !Array.isArray(headers)) {
          const h = headers as Record<string, string>
          delete h['Content-Type']
        }
      } else {
        body = JSON.stringify(data)
        if (headers && typeof headers === 'object' && !Array.isArray(headers)) {
          (headers as Record<string, string>)['Content-Type'] = 'application/json'
        }
      }
    }

    const response = await fetch(fullUrl, {
      method: method.toUpperCase(),
      headers: Object.keys(headers).length ? headers : undefined,
      body,
      signal: config.signal,
    })

    let responseData: unknown
    const contentType = response.headers.get('Content-Type') ?? ''
    if (contentType.includes('application/json')) {
      try {
        responseData = await response.json()
      } catch {
        responseData = {}
      }
    } else {
      responseData = await response.text()
    }

    if (!response.ok) {
      throw new ApiFetchError(response.statusText, {
        status: response.status,
        data: typeof responseData === 'object' && responseData !== null ? (responseData as Record<string, unknown>) : { message: String(responseData) },
      })
    }

    return {
      data: responseData,
      status: response.status,
      statusText: response.statusText,
      headers: response.headers,
    }
  }
}
