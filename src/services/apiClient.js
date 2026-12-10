import { apiConfig } from '../config/api.js';
import { clearAccessToken, getAccessToken } from './authSession.js';

export class ApiError extends Error {
  constructor(message, { status = 0, cause } = {}) {
    super(message, { cause });
    this.name = 'ApiError';
    this.status = status;
  }
}

export async function request(path, { method = 'GET', body, headers = {}, timeoutMs = apiConfig.timeoutMs } = {}) {
  if (!apiConfig.baseUrl) throw new ApiError('Backend URL is not configured. Set VITE_API_BASE_URL.');
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  const token = getAccessToken();
  const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;
  try {
    const response = await fetch(`${apiConfig.baseUrl}${path}`, {
      method,
      signal: controller.signal,
      credentials: 'include',
      headers: {
        ...(body == null || isFormData ? {} : { 'Content-Type': 'application/json' }),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...headers,
      },
      body: body == null ? undefined : isFormData ? body : JSON.stringify(body),
    });
    if (response.status === 401) {
      clearAccessToken();
      window.dispatchEvent(new CustomEvent('cybershield:unauthorized'));
    }
    const payload = response.status === 204 ? null : await response.json().catch(() => null);
    if (!response.ok) throw new ApiError(payload?.message || `Request failed (${response.status}).`, { status: response.status });
    return payload?.data ?? payload;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    if (error.name === 'AbortError') throw new ApiError('The request timed out.', { cause: error });
    throw new ApiError('Could not reach the backend. Check the server and CORS settings.', { cause: error });
  } finally {
    clearTimeout(timeout);
  }
}
