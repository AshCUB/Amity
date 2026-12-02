import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Avatar from '../components/Avatar'
import { ChevronLeft, ChevronRight, FriendsIcon, SparkleIcon } from '../components/Icons'
import { activity, books, friends, getBook, getFriend, recommendedIds, type Book } from '../data'
import { friendNewCount, loadNotes, loadProgress, unseenCount } from '../annotations'
import { useSettings } from '../settings'
import Cover from '../components/Cover'
import Spoiler from '../components/Spoiler'
import { detailsPath, isOnShelf, olCover, useShelf, type ShelfItem } from '../shelf'

const greetingFor = (h: number) => (h < 5 ? 'Up late' : h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening')

function BookCard({ book, reading }: { book: Book; reading: boolean }) {
  const partner = getFriend(book.coReaderId)
  const percent = loadProgress(book.id)?.percent ?? (reading ? book.mockProgress : undefined) ?? 0
  const newNotes = unseenCount(book.id) ?? partner?.newAnnotations ?? 0

  return (
    <div className="book-card">
      <Link to={`/read/${book.id}`} className="book-card-link">
        <div className="book-cover">
          <img src={book.cover} alt={`${book.title} cover`} loading="lazy" />
          {reading && partner && newNotes > 0 && (
            <span className="badge" title={`${newNotes} new annotations from ${partner.name}`}>
              <SparkleIcon size={11} color="black" /> {newNotes}
            </span>
          )}
        </div>
        <div className="book-title">{book.title}</div>
        <div className="book-author">{book.author}</div>
        {reading ? (
          <>
            <div className="progress"><span style={{ width: `${Math.max(2, percent * 100)}%` }} /></div>
            <div className="progress-label">{Math.round(percent * 100)}% read · {loadNotes(book.id).length} of your notes</div>
            {partner && (
              <div className="co-reader">
                <Avatar friend={partner} size={20} showStatus={false} /> Reading with {partner.name.split(' ')[0]}
              </div>
            )}
          </>
        ) : (
          <>
            {partner && (
              <div className="co-reader">
                <Avatar friend={partner} size={20} showStatus={false} /> {partner.name.split(' ')[0]} is reading this
              </div>
            )}
            <span className="btn btn-secondary btn-sm" style={{ alignSelf: 'flex-start' }}>Start reading</span>
          </>
        )}
      </Link>
      {reading && <Link to={`/book/${book.id}`} className="card-details-link">About this book</Link>}
    </div>
  )
}

function ExternalCard({ item }: { item: Extract<ShelfItem, { kind: 'external' }> }) {
  return (
    <Link to={detailsPath(item)} className="book-card">
      <div className="book-cover">
        <Cover src={olCover(item.coverId)} title={item.title} author={item.author} />
      </div>
      <div className="book-title">{item.title}</div>
      {item.author && <div className="book-author">{item.author}</div>}
      <div className="progress-label">Not on Amity yet · See details</div>
    </Link>
  )
}

function ShelfRow({ title, count, children }: { title: string; count: number; children: ReactNode }) {
  const row = useRef<HTMLDivElement>(null)
  const [edges, setEdges] = useState({ start: true, end: true })

  const update = useCallback(() => {
    const el = row.current
    if (el) setEdges({ start: el.scrollLeft <= 1, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 1 })
  }, [])

  useEffect(() => {
    update()
    const ro = new ResizeObserver(update)
    if (row.current) ro.observe(row.current)
    return () => ro.disconnect()
  }, [update, count])

  const scroll = (dir: 1 | -1) => row.current?.scrollBy({ left: dir * row.current.clientWidth * 0.8, behavior: 'smooth' })

  return (
    <section className="shelf-section">
      <h2 className="shelf-heading subheader">
        <SparkleIcon size={16} /> {title}
        <span className="count">{count} {count === 1 ? 'book' : 'books'}</span>
        {!(edges.start && edges.end) && (
          <span className="shelf-arrows">
            <button className="icon-btn on-cream" onClick={() => scroll(-1)} disabled={edges.start} aria-label={`Scroll ${title} left`}><ChevronLeft /></button>
            <button className="icon-btn on-cream" onClick={() => scroll(1)} disabled={edges.end} aria-label={`Scroll ${title} right`}><ChevronRight /></button>
          </span>
        )}
      </h2>
      <div className="shelf-row" ref={row} onScroll={update}>
        {children}
      </div>
    </section>
  )
}

function MyShelf({ items }: { items: ShelfItem[] }) {
  return (
    <ShelfRow title="My Shelf" count={items.length}>
      {items.map((i) =>
        i.kind === 'library' ? <BookCard key={i.id} book={getBook(i.id)!} reading /> : <ExternalCard key={i.key} item={i} />,
      )}
      <Link to="/add" className="book-card add-book">
        <div className="book-cover add-book-cover">
          <span className="plus" aria-hidden>+</span>
          <span>Add a book</span>
        </div>
        <div className="progress-label">Search the library or any book</div>
      </Link>
    </ShelfRow>
  )
}

function Recommended({ items }: { items: Book[] }) {
  return (
    <ShelfRow title="Recommended" count={items.length}>
      {items.map((b) => <BookCard key={b.id} book={b} reading={false} />)}
    </ShelfRow>
  )
}

function ContinueReading() {
  const last = books
    .map((b) => ({ b, p: loadProgress(b.id) }))
    .filter((x) => x.p?.at)
    .sort((a, b) => b.p!.at! - a.p!.at!)[0]
  if (!last) return null
  return (
    <Link to={`/read/${last.b.id}`} className="continue-card">
      <img src={last.b.cover} alt="" />
      <div>
        <div className="eyebrow">Pick up where you left off</div>
        <div className="continue-title">{last.b.title}</div>
        <div className="continue-meta">
          {last.p!.chapter ?? 'Saved spot'}
          {last.p!.percent != null && ` · ${Math.round(last.p!.percent * 100)}% read`}
        </div>
      </div>
      <span className="btn btn-primary btn-sm">Continue</span>
    </Link>
  )
}

const timeAgo = (t: number) => {
  const m = Math.round((Date.now() - t) / 60000)
  if (m < 1) return 'just now'
  if (m < 60) return `${m}m ago`
  if (m < 60 * 24) return `${Math.round(m / 60)}h ago`
  return m < 60 * 48 ? 'yesterday' : new Date(t).toLocaleDateString()
}

const Quote = ({ text, spoiler }: { text: string; spoiler?: boolean }) => {
  const quote = <div className="activity-quote">"{text}"</div>
  return spoiler ? <Spoiler>{quote}</Spoiler> : quote
}

function ActivityFeed({ name }: { name: string }) {
  const initials = name.split(/\s+/).map((p) => p[0]).join('').slice(0, 2).toUpperCase()
  const mine = books
    .flatMap((b) => loadNotes(b.id).map((n) => ({ b, n })))
    .sort((x, y) => y.n.createdAt - x.n.createdAt)
    .slice(0, 3)

  return (
    <aside className="activity">
      <h2 className="shelf-heading subheader">
        <SparkleIcon size={16} /> From your book club
      </h2>
      <ul className="activity-list">
        {mine.map(({ b, n }) => (
          <li key={n.id} className="activity-item">
            <Link to="/profile"><span className="avatar" style={{ width: 34, height: 34, background: 'var(--purple)', fontSize: 14 }}>{initials}</span></Link>
            <div className="activity-body">
              <div>
                <span className="activity-name">You</span> left a note in{' '}
                <Link to={`/read/${b.id}?note=mine:${n.id}`} className="activity-book">{b.title}</Link>
              </div>
              <Quote text={n.comment} spoiler={n.spoiler} />
              <div className="activity-when">{timeAgo(n.createdAt)}</div>
            </div>
          </li>
        ))}
        {activity.map((a) => {
          const f = getFriend(a.friendId)!
          const b = getBook(a.bookId)
          return (
            <li key={a.id} className="activity-item">
              <Link to={`/friends/${f.id}`}><Avatar friend={f} size={34} /></Link>
              <div className="activity-body">
                <div>
                  <Link to={`/friends/${f.id}`} className="activity-name">{f.name.split(' ')[0]}</Link> {a.verb}{' '}
                  {b ? <Link to={`/read/${b.id}${a.quote ? '?panel=notes' : ''}`} className="activity-book">{b.title}</Link> : <em>{a.title}</em>}
                </div>
                {a.quote && <Quote text={a.quote} spoiler={a.spoiler} />}
                <div className="activity-when">{a.when}</div>
              </div>
            </li>
          )
        })}
      </ul>
    </aside>
  )
}

export default function Home() {
  const { settings } = useSettings()
  const shelf = useShelf()
  const unread = friends.reduce((sum, f) => sum + friendNewCount(f), 0)
  const online = friends.filter((f) => f.status === 'online').length
  return (
    <>
      <Header />
      <main className="page">
        <div className="home-top">
          <Link to="/friends" className="friends-pill" title="Friends" aria-label="Friends">
            <FriendsIcon />
            <span>{online} friends online</span>
            {unread > 0 && <span className="badge">{unread}</span>}
          </Link>
          <span className="home-date subheader">{greetingFor(new Date().getHours())}</span>
        </div>
        <section className="greeting">
          <h1>Hello, {settings.name.trim() || 'Reader'}</h1>
          <p className="subheader">Ready to Dive In?</p>
        </section>
        <div className="home-grid">
          <div>
            <ContinueReading />
            <MyShelf items={shelf} />
            <Recommended items={recommendedIds.map((id) => getBook(id)!).filter((b) => !isOnShelf(shelf, { kind: 'library', id: b.id }))} />
          </div>
          <ActivityFeed name={settings.name.trim() || 'Reader'} />
        </div>
      </main>
    </>
  )
}
