import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import Header from '../components/Header'
import Avatar from '../components/Avatar'
import Cover from '../components/Cover'
import { ChevronLeft, SparkleIcon } from '../components/Icons'
import { getBook, getFriend } from '../data'
import {
  addToShelf,
  getLibrarySummary,
  getOpenLibraryWork,
  isOnShelf,
  olCover,
  removeFromShelf,
  useShelf,
  type ExternalBook,
  type ShelfItem,
  type WorkDetails,
} from '../shelf'

type View = {
  item: ShelfItem
  title: string
  author?: string
  cover?: string
  meta?: string
  summary?: string[]
  subjects?: string[]
}

export default function BookDetails() {
  const { bookId, workKey } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const shelf = useShelf()
  const libraryBook = getBook(bookId)

  const fromState = (location.state as { book?: ExternalBook } | null)?.book
  const fromShelf = shelf.find((i): i is Extract<ShelfItem, { kind: 'external' }> => i.kind === 'external' && i.key === workKey)
  const known = fromState?.key === workKey ? fromState : fromShelf

  const [summary, setSummary] = useState<string[] | null>(null)
  const [work, setWork] = useState<WorkDetails | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let alive = true
    setSummary(null)
    setWork(null)
    setFailed(false)
    const load = libraryBook
      ? getLibrarySummary(libraryBook.id).then((s) => alive && setSummary(s))
      : workKey
        ? getOpenLibraryWork(workKey, known).then((w) => {
            if (!alive) return
            setWork(w)
            setSummary(w.summary)
          })
        : Promise.resolve()
    load.catch(() => alive && setFailed(true))
    return () => {
      alive = false
    }
  }, [libraryBook, workKey])

  const back = () => (location.key === 'default' ? navigate('/') : navigate(-1))

  const toView = (): View | null => {
    if (libraryBook) {
      return { item: { kind: 'library', id: libraryBook.id }, title: libraryBook.title, author: libraryBook.author, cover: libraryBook.cover, summary: summary ?? undefined }
    }
    const b = work ?? known
    if (!workKey || !b) return null
    const stored: ExternalBook = { key: workKey, title: b.title, author: b.author, coverId: b.coverId, year: b.year }
    return {
      item: { kind: 'external', ...stored },
      title: b.title,
      author: b.author,
      cover: olCover(b.coverId, 'L'),
      meta: b.year ? `First published ${b.year}` : undefined,
      summary: summary ?? undefined,
      subjects: work?.subjects,
    }
  }
  const view = toView()

  if (!view) {
    return (
      <>
        <Header />
        <main className="page">
          <div className="empty-state tall">
            <h1>{failed ? "We couldn't find that book." : 'Loading book...'}</h1>
            {failed && <Link to="/add" className="btn btn-primary">Search for a book</Link>}
          </div>
        </main>
      </>
    )
  }

  const onShelf = isOnShelf(shelf, view.item)
  const partner = getFriend(libraryBook?.coReaderId)

  return (
    <>
      <Header />
      <main className="page">
        <button className="back-link link-btn" onClick={back}><ChevronLeft /> Back</button>
        <section className="book-detail">
          <div className="book-cover detail-cover">
            <Cover src={view.cover} title={view.title} author={view.author} />
          </div>
          <div className="book-detail-main">
            <div className="eyebrow">{libraryBook ? 'In the Amity library' : 'From Open Library'}</div>
            <h1>{view.title}</h1>
            {view.author && <div className="detail-author">by {view.author}</div>}
            {view.meta && <div className="result-meta">{view.meta}</div>}
            {partner && (
              <div className="co-reader">
                <Avatar friend={partner} size={22} showStatus={false} /> {partner.name.split(' ')[0]} is reading this
              </div>
            )}

            <div className="detail-actions">
              {libraryBook && <Link to={`/read/${libraryBook.id}`} className="btn btn-primary">Start reading</Link>}
              {onShelf ? (
                <button className="btn btn-secondary" onClick={() => removeFromShelf(view.item)}>Remove from shelf</button>
              ) : (
                <button className={`btn ${libraryBook ? 'btn-secondary' : 'btn-primary'}`} onClick={() => addToShelf(view.item)}>
                  <SparkleIcon size={13} /> Add to my shelf
                </button>
              )}
            </div>
            {onShelf && <div className="detail-status">On your shelf</div>}
            {!libraryBook && (
              <p className="detail-note">
                This book isn't available to read on Amity yet.
                {onShelf ? " It's saved on your shelf so you and your friends know what's next." : " Adding it keeps it on your shelf so you and your friends know what's next."}
              </p>
            )}

            <h2 className="shelf-heading subheader detail-heading"><SparkleIcon size={16} /> Summary</h2>
            {summary === null && !failed && <p className="search-note">Loading summary...</p>}
            {failed && <p className="search-note">We couldn't load the summary right now.</p>}
            {summary?.length === 0 && <p className="search-note">No summary is available for this book yet.</p>}
            <div className="detail-summary">
              {view.summary?.map((p, i) => <p key={i}>{p}</p>)}
            </div>
            {!!view.subjects?.length && (
              <div className="chips">
                {view.subjects.map((s) => <span key={s} className="chip static">{s}</span>)}
              </div>
            )}
          </div>
        </section>
      </main>
    </>
  )
}
