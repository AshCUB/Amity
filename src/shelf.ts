import { useSyncExternalStore } from 'react'
import { asset } from './asset'
import { books, getBook } from './data'

/** A book from Open Library that isn't in the Amity library (no ebook file, so it can't be opened in the reader). */
export type ExternalBook = { key: string; title: string; author?: string; coverId?: number; year?: number }
export type ShelfItem = { kind: 'library'; id: string } | ({ kind: 'external' } & ExternalBook)

const KEY = 'amity:shelf'
const defaults: ShelfItem[] = books.filter((b) => b.shelf === 'reading').map((b) => ({ kind: 'library', id: b.id }))
const listeners = new Set<() => void>()
let cache: ShelfItem[] | null = null

const load = () => {
  if (cache) return cache
  try {
    const raw = localStorage.getItem(KEY)
    cache = raw ? (JSON.parse(raw) as ShelfItem[]).filter((i) => i.kind === 'external' || getBook(i.id)) : defaults
  } catch {
    cache = defaults
  }
  return cache
}

const save = (items: ShelfItem[]) => {
  cache = items
  localStorage.setItem(KEY, JSON.stringify(items))
  listeners.forEach((l) => l())
}

const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => listeners.delete(l)
}

const sameItem = (a: ShelfItem, b: ShelfItem) => (a.kind === 'library' ? b.kind === 'library' && a.id === b.id : b.kind === 'external' && a.key === b.key)

export const useShelf = () => useSyncExternalStore(subscribe, load)
export const isOnShelf = (items: ShelfItem[], item: ShelfItem) => items.some((i) => sameItem(i, item))
export const addToShelf = (item: ShelfItem) => {
  if (!isOnShelf(load(), item)) save([...load(), item])
}
export const removeFromShelf = (item: ShelfItem) => save(load().filter((i) => !sameItem(i, item)))

export const detailsPath = (item: ShelfItem) => (item.kind === 'library' ? `/book/${item.id}` : `/book/ol/${item.key}`)

// ---------- Open Library ----------

export const olCover = (coverId: number | undefined, size: 'M' | 'L' = 'M') =>
  coverId ? `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg` : undefined

/** Third-party summaries/study guides that crowd out the real book in Open Library results. */
const studyAid = /^(summary|study guide|workbook|analysis)\b|\bsummary (and|&) (review|analysis)\b/i

type SearchDoc = { key: string; title: string; author_name?: string[]; cover_i?: number; first_publish_year?: number }

export async function searchOpenLibrary(q: string, signal: AbortSignal): Promise<ExternalBook[]> {
  const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(q)}&fields=key,title,author_name,cover_i,first_publish_year&limit=24`
  const res = await fetch(url, { signal })
  if (!res.ok) throw new Error(`Open Library search failed (${res.status})`)
  const { docs } = (await res.json()) as { docs: SearchDoc[] }
  return docs.filter((d) => !studyAid.test(d.title)).map((d) => ({
    key: d.key.replace('/works/', ''),
    title: d.title,
    author: d.author_name?.[0],
    coverId: d.cover_i,
    year: d.first_publish_year,
  }))
}

export type WorkDetails = ExternalBook & { summary: string[]; subjects: string[] }

const cleanDescription = (text: string) =>
  text
    .split(/\r?\n-{3,}/)[0]
    .replace(/\(\[source\]\[\d+\]\)/gi, '')
    .replace(/^\s*\[\d+\]:.*$/gm, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/(\*\*?|__?)(\S[^*_]*?)\1/g, '$2')
    .split(/\r?\n\s*\r?\n/)
    .map((p) => p.replace(/\s+/g, ' ').trim())
    .filter(Boolean)

export async function getOpenLibraryWork(key: string, known?: ExternalBook): Promise<WorkDetails> {
  const res = await fetch(`https://openlibrary.org/works/${key}.json`)
  if (!res.ok) throw new Error(`Open Library work failed (${res.status})`)
  const w = (await res.json()) as {
    title: string
    description?: string | { value: string }
    covers?: number[]
    subjects?: string[]
    first_publish_date?: string
    authors?: { author: { key: string } }[]
  }
  let author = known?.author
  const authorKey = w.authors?.[0]?.author.key
  if (!author && authorKey) {
    author = await fetch(`https://openlibrary.org${authorKey}.json`)
      .then((r) => (r.ok ? r.json() : null))
      .then((a: { name?: string } | null) => a?.name)
      .catch(() => undefined)
  }
  const desc = typeof w.description === 'string' ? w.description : w.description?.value
  return {
    key,
    title: w.title ?? known?.title,
    author,
    coverId: w.covers?.find((c) => c > 0) ?? known?.coverId,
    year: known?.year ?? (Number(w.first_publish_date?.match(/\d{4}/)?.[0]) || undefined),
    summary: desc ? cleanDescription(desc) : [],
    subjects: (w.subjects ?? []).filter((s) => s.length < 30 && !/[:=]/.test(s)).slice(0, 6),
  }
}

// ---------- Amity library summaries (extracted from each epub's long description) ----------

let summaries: Promise<Record<string, string[]>> | null = null
export const getLibrarySummary = (id: string) =>
  (summaries ??= fetch(asset('/summaries.json')).then((r) => r.json())).then((s) => s[id] ?? [])

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/^the /, '').replace(/[^a-z0-9]+/g, ' ').trim()
export const matchesQuery = (q: string, ...fields: (string | undefined)[]) => {
  const n = norm(q)
  return !!n && fields.some((f) => f && norm(f).includes(n))
}
/** Library book with the same title as an Open Library result, so search can point to the readable copy instead. */
export const libraryMatch = (b: ExternalBook) =>
  books.find((x) => norm(x.title) === norm(b.title) && (!b.author || norm(b.author).includes(norm(x.author).split(' ').pop()!)))
