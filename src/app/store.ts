/* ============ newsify — persistence client (MySQL via /api) ============
 *
 * Talks to the API server for durable per-user state (profile, saved news,
 * interests, settings). Every call is best-effort: on any failure it resolves
 * to null/false so the caller keeps working against localStorage. The app never
 * blocks on the network.
 */
import type { Article, CatId, CountryId, LangId, Theme } from './types'

const API = '/api'

/** Stable per-device user id (until real auth exists). */
export function getUserId(): string {
  const KEY = 'nf-uid'
  try {
    let id = localStorage.getItem(KEY)
    if (!id) {
      id =
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID()
          : 'u-' + Math.random().toString(36).slice(2) + Date.now().toString(36)
      localStorage.setItem(KEY, id)
    }
    return id
  } catch {
    return 'anon'
  }
}

export interface RemoteUser {
  id: string
  name: string | null
  handle: string | null
  theme: Theme | null
  app_lang: LangId | null
  news_lang: LangId | null
  region: CountryId | null
  notifications: number
  interests: CatId[]
  streak: number
}

export interface RemoteState {
  user: RemoteUser
  saved: Article[]
  liked: Article[]
}

export interface SettingsPatch {
  name?: string
  handle?: string
  theme?: Theme
  appLang?: LangId
  newsLang?: LangId
  region?: CountryId
  notifications?: boolean
  interests?: CatId[]
}

async function req<T>(path: string, init?: RequestInit): Promise<T | null> {
  try {
    const res = await fetch(API + path, {
      ...init,
      headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) },
    })
    if (!res.ok) return null
    return (await res.json()) as T
  } catch {
    return null
  }
}

/** Load the full user record, or null if the backend/DB is unavailable. */
export function loadState(id: string): Promise<RemoteState | null> {
  return req<RemoteState>(`/user/${encodeURIComponent(id)}`)
}

/** Persist profile / settings changes. */
export function saveSettings(id: string, patch: SettingsPatch): Promise<unknown> {
  return req(`/user/${encodeURIComponent(id)}`, { method: 'PUT', body: JSON.stringify(patch) })
}

/** Record an app open; returns the updated day streak (or null if unavailable). */
export function visit(id: string): Promise<{ streak: number } | null> {
  return req<{ streak: number }>(`/user/${encodeURIComponent(id)}/visit`, { method: 'POST' })
}

/** Add/replace an article in a collection. */
export function saveItem(id: string, kind: 'saved' | 'liked', article: Article): Promise<unknown> {
  return req(`/user/${encodeURIComponent(id)}/collection/${kind}/${encodeURIComponent(article.id)}`, {
    method: 'PUT',
    body: JSON.stringify({ article }),
  })
}

/** Remove an article from a collection. */
export function removeItem(id: string, kind: 'saved' | 'liked', articleId: string): Promise<unknown> {
  return req(`/user/${encodeURIComponent(id)}/collection/${kind}/${encodeURIComponent(articleId)}`, {
    method: 'DELETE',
  })
}

/** A breaking-news alert (generated server-side from live headlines). */
export interface Alert {
  key: string
  title: string
  source: string | null
  url: string | null
  image?: string | null
  cat?: string | null
  /** ISO / datetime string of when the story was published (or created). */
  at: string | null
  read: boolean
}

export interface AlertsResponse {
  alerts: Alert[]
  unread: number
}

/** Fetch (and server-side refresh) the user's alerts, or null if unavailable. */
export function loadAlerts(id: string): Promise<AlertsResponse | null> {
  return req<AlertsResponse>(`/user/${encodeURIComponent(id)}/alerts`)
}

/** Mark alerts read — all of them, or just the given keys. */
export function markAlertsRead(id: string, keys?: string[]): Promise<unknown> {
  return req(`/user/${encodeURIComponent(id)}/alerts/read`, {
    method: 'POST',
    body: JSON.stringify(keys ? { keys } : {}),
  })
}

/* ---------------- accounts (email + password) ---------------- */

export interface Account {
  token: string
  userId: string
  email: string
  name: string | null
}

export interface AuthResult {
  ok: boolean
  account?: Account
  /** 'email_taken' | 'invalid_credentials' | 'invalid_input' | 'offline' | 'error' */
  error?: string
}

async function authPost(path: string, body: unknown): Promise<AuthResult> {
  try {
    const res = await fetch(API + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    const data = (await res.json().catch(() => null)) as
      | { token: string; user: { userId: string; email: string; name: string | null }; error?: string }
      | null
    if (!res.ok || !data?.token) return { ok: false, error: data?.error || 'error' }
    return { ok: true, account: { token: data.token, ...data.user } }
  } catch {
    return { ok: false, error: 'offline' }
  }
}

/** Create an account. `deviceId` lets the account adopt this device's saves. */
export function authRegister(email: string, password: string, name: string, deviceId: string): Promise<AuthResult> {
  return authPost('/auth/register', { email, password, name: name || null, deviceId })
}

/** Log in. `deviceId` merges any saves made on this device into the account. */
export function authLogin(email: string, password: string, deviceId: string): Promise<AuthResult> {
  return authPost('/auth/login', { email, password, deviceId })
}

/** Invalidate the current bearer token (best-effort). */
export function authLogout(token: string): Promise<unknown> {
  return req('/auth/logout', { method: 'POST', headers: { Authorization: `Bearer ${token}` } })
}
