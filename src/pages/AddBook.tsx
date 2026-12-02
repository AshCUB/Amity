import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Header from '../components/Header'
import Cover from '../components/Cover'
import { ChevronLeft, SparkleIcon } from '../components/Icons'
import { books, type Book } from '../data'
import { isOnShelf, libraryMatch, matchesQuery, olCover, searchOpenLibrary, useShelf, type ExternalBook, type ShelfItem } from '../shelf'

type Status = 'idle' | 'loading' | 'done' | 'error'

function ResultCard({ to, state, cover, title, author, meta, onShelf }: {
  to: string
  state?: unknown
  cover?: string
  title: string
  author?: string
  meta?: string
  onShelf: boolean
}) {
  return (
    <Link to={to} state={state} className="result-card">
      <div className="book-cover">
        <Cover src={cover} title={title} author={author} />
        {onShelf && <span className="badge">On shelf</span>}
      </div>
      <div className="book-title">{title}</div>
      {author && <div className="book-author">{author}</div>}
      {meta && <div className="result-meta">{meta}</div>}
    </Link>
  )
}

export default function AddBook() {
  const shelf = useShelf()
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState(params.get('q') ?? '')
  const [results, setResults] = useState<ExternalBook[]>([])
  const [status, setStatus] = useState<Status>('idle')
  const q = query.trim()

  useEffect(() => {
    setParams(q ? { q } : {}, { replace: true })
    if (q.length < 2) {
      setResults([])
      setStatus('idle')
      return
    }
    const ctrl = new AbortController()
    setStatus('loading')
    const t = setTimeout(() => {
      searchOpenLibrary(q, ctrl.signal)
        .then((r) => {
          setResults(r)
          setStatus('done')
        })
        .catch((e: Error) => e.name !== 'AbortError' && setStatus('error'))
    }, 350)
    return () => {
      clearTimeout(t)
      ctrl.abort()
    }
  }, [q, setParams])

  const matched = results.map(libraryMatch).filter((b): b is Book => !!b)
  const library = q ? books.filter((b) => matchesQuery(q, b.title, b.author) || matched.includes(b)) : books
  const external = results.filter((r) => !libraryMatch(r))
  const on = (item: ShelfItem) => isOnShelf(shelf, item)

  return (
    <>
      <Header />
      <main className="page">
        <Link to="/" className="back-link"><ChevronLeft /> Back to shelf</Link>
        <section className="add-hero">
          <h1>Add a book</h1>
          <p className="subheader">Search any title or author. Books in the Amity library can be read and annotated with friends.</p>
          <input
            className="text-input add-search"
            type="search"
            autoFocus
            placeholder="Search by title or author"
            aria-label="Search books"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </section>

        <section className="shelf-section">
          <h2 className="shelf-heading subheader">
            <SparkleIcon size={16} /> {q ? 'In the Amity library' : 'Browse the Amity library'}
            <span className="count">{library.length} {library.length === 1 ? 'book' : 'books'}</span>
          </h2>
          {library.length ? (
            <div className="result-grid">
              {library.map((b) => (
                <ResultCard key={b.id} to={`/book/${b.id}`} cover={b.cover} title={b.title} author={b.author} meta="Read on Amity" onShelf={on({ kind: 'library', id: b.id })} />
              ))}
            </div>
          ) : (
            <p className="search-note">No Amity library books match "{q}".</p>
          )}
        </section>

        {q.length >= 2 && (
          <section className="shelf-section">
            <h2 className="shelf-heading subheader">
              <SparkleIcon size={16} /> From Open Library
              {status === 'done' && <span className="count">{external.length} {external.length === 1 ? 'book' : 'books'}</span>}
            </h2>
            {status === 'loading' && <p className="search-note">Searching Open Library...</p>}
            {status === 'error' && <p className="search-note">We couldn't reach Open Library. Check your connection and try again.</p>}
            {status === 'done' && !external.length && <p className="search-note">No other books found for "{q}".</p>}
            {status === 'done' && external.length > 0 && (
              <div className="result-grid">
                {external.map((r) => (
                  <ResultCard
                    key={r.key}
                    to={`/book/ol/${r.key}`}
                    state={{ book: r }}
                    cover={olCover(r.coverId)}
                    title={r.title}
                    author={r.author}
                    meta={r.year ? String(r.year) : undefined}
                    onShelf={on({ kind: 'external', ...r })}
                  />
                ))}
              </div>
            )}
          </section>
        )}
      </main>
    </>
  )
}
