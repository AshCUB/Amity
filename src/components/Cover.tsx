import { useState } from 'react'

/** Book cover image, falling back to a plain title card when there's no cover (or it fails to load). */
export default function Cover({ src, title, author }: { src?: string; title: string; author?: string }) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) {
    return (
      <div className="cover-fallback" aria-label={`${title} cover`}>
        <span className="title">{title}</span>
        {author && <span className="author">{author}</span>}
      </div>
    )
  }
  return <img src={src} alt={`${title} cover`} loading="lazy" onError={() => setFailed(true)} />
}
