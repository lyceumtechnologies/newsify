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
  name: string
  handle: string
  theme: Theme | null
  app_lang: LangId | null
  news_lang: LangId | null
  region: CountryId | null
  notifications: number
  interests: CatId[]
}

export interface RemoteState {
  user: RemoteUser
  saved: Article[]
  liked: Article[]
}

export interface SettingsPatch {
  name?: string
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
