import { useState, type ReactNode } from 'react'

/** Blurs its content until the reader chooses to reveal it; can be hidden again. */
export default function Spoiler({ children }: { children: ReactNode }) {
  const [shown, setShown] = useState(false)
  const toggle = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setShown((s) => !s)
  }
  return (
    <div className={`spoiler ${shown ? 'revealed' : ''}`}>
      <div className="spoiler-content" aria-hidden={!shown}>{children}</div>
      {shown ? (
        <button className="spoiler-hide" onClick={toggle}>Hide spoiler</button>
      ) : (
        <button className="spoiler-reveal" onClick={toggle}>Spoiler · Reveal</button>
      )}
    </div>
  )
}

export const SpoilerTag = () => <span className="spoiler-tag">Spoiler</span>
