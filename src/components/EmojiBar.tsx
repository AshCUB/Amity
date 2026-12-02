import { useState } from 'react'

const COMMON = ['😂', '❤️', '😭', '🤯', '👀', '🔥']

const CATEGORIES: { icon: string; label: string; emojis: string }[] = [
  { icon: '😀', label: 'Faces', emojis: '😀 😃 😄 😁 😆 😅 🤣 😂 🙂 🙃 😉 😊 😇 🥰 😍 🤩 😘 😋 😛 😜 🤪 😝 🤑 🤗 🤭 🤫 🤔 🤐 🤨 😐 😑 😶 😏 😒 🙄 😬 😮‍💨 🤥 😌 😔 😪 🤤 😴 😷 🤒 🤕 🤢 🤮 🥵 🥶 🥴 😵 🤯 🤠 🥳 🥸 😎 🤓 🧐 😕 😟 🙁 😮 😯 😲 😳 🥺 🥹 😦 😧 😨 😰 😥 😢 😭 😱 😖 😣 😞 😓 😩 😫 🥱 😤 😡 😠 🤬 😈 👿 💀 ☠️ 💩 🤡 👻 👽 🤖' },
  { icon: '👍', label: 'People', emojis: '👋 🤚 ✋ 👌 🤌 🤏 ✌️ 🤞 🫰 🤟 🤘 🤙 👈 👉 👆 👇 ☝️ 👍 👎 ✊ 👊 👏 🙌 🫶 👐 🤲 🤝 🙏 ✍️ 💪 🧠 👁️ 👀 👄 🫦 🙋 🙇 🤦 🤷 💁 🙅 🙆 🧏 🕵️ 🧙 🧛 🧟 🧜 🧚 👑 💃 🕺' },
  { icon: '❤️', label: 'Hearts', emojis: '❤️ 🧡 💛 💚 💙 💜 🤎 🖤 🤍 💔 ❤️‍🔥 ❤️‍🩹 💕 💞 💓 💗 💖 💘 💝 💟 💌 💋 💯 💢 💥 💫 💦 💨 🕳️ 💬 💭 💤' },
  { icon: '🐶', label: 'Nature', emojis: '🐶 🐱 🐭 🐰 🦊 🐻 🐼 🐨 🐯 🦁 🐮 🐷 🐸 🐵 🙈 🙉 🙊 🐔 🐧 🐦 🦆 🦉 🦇 🐺 🐴 🦄 🐝 🦋 🐌 🐞 🐢 🐍 🐉 🐙 🦑 🦀 🐠 🐬 🐳 🐋 🦈 🌵 🌲 🌳 🌴 🌱 🌿 🍀 🍁 🍂 🌷 🌹 🌺 🌸 🌼 🌻 🌞 🌝 🌚 🌙 ⭐ 🌟 ✨ ⚡ 🔥 🌈 ☀️ ☁️ 🌧️ ⛈️ ❄️ ☃️ 🌊' },
  { icon: '🍵', label: 'Food', emojis: '🍎 🍐 🍊 🍋 🍌 🍉 🍇 🍓 🫐 🍒 🍑 🥭 🍍 🥥 🥑 🍆 🥕 🌽 🍞 🥐 🧀 🍳 🥞 🧇 🥓 🍔 🍟 🍕 🌭 🌮 🍝 🍜 🍣 🍱 🍰 🎂 🧁 🍪 🍩 🍫 🍬 🍭 🍿 ☕ 🍵 🧋 🍷 🍸 🍹 🍺 🥂' },
  { icon: '📚', label: 'Objects', emojis: '📚 📖 📕 📗 📘 📙 📓 📔 📒 📝 ✏️ 🖊️ 🖋️ 📌 📎 🔖 🏷️ 🔍 💡 🕯️ 🗝️ 🔑 🗡️ ⚔️ 🛡️ 🏹 🔮 🧿 🪄 💎 💍 👑 🎩 🎭 🎨 🎬 🎤 🎧 🎵 🎶 🎹 🎸 🎻 🎲 🧩 🕰️ ⏳ ⌛ 🧭 🗺️ 🚀 ⛵ 🚂 🏰 🏝️ 🏔️ 🎉 🎊 🎁 🏆 ⚽' },
  { icon: '❓', label: 'Symbols', emojis: '❓ ❗ ‼️ ⁉️ ❔ ❕ ✅ ❌ ⭕ 🚫 ⛔ ⚠️ 🔞 ♻️ ✳️ ❇️ 🆗 🆕 🆒 🆘 🔝 🔜 ➡️ ⬅️ ⬆️ ⬇️ 🔄 🔁 ➕ ➖ ✖️ ➗ ♾️ 💲 ©️ ®️ ™️ 🔴 🟠 🟡 🟢 🔵 🟣 ⚫ ⚪ 🟥 🟨 🟩 🟦 🟪' },
]

/** One row of common emojis, plus a "+" that opens a panel with the rest. Every pick is typed into the note. */
export default function EmojiBar({ onPick }: { onPick: (emoji: string) => void }) {
  const [open, setOpen] = useState(false)
  const [cat, setCat] = useState(0)

  // Keep focus (and the cursor position) in the text box when clicking emoji buttons.
  const keepFocus = (ev: React.MouseEvent) => ev.preventDefault()

  return (
    <div className="emoji-bar">
      <div className="emoji-hot">
        {COMMON.map((e) => (
          <button key={e} type="button" className="emoji-btn" onMouseDown={keepFocus} onClick={() => onPick(e)} aria-label={`Insert ${e}`}>
            {e}
          </button>
        ))}
        <button
          type="button"
          className={`emoji-btn emoji-more ${open ? 'active' : ''}`}
          onMouseDown={keepFocus}
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={open ? 'Close emoji panel' : 'More emojis'}
          title={open ? 'Close' : 'More emojis'}
        >
          {open ? '×' : '+'}
        </button>
      </div>
      {open && (
        <div className="emoji-picker" role="dialog" aria-label="Emoji panel">
          <div className="emoji-tabs">
            {CATEGORIES.map((c, i) => (
              <button
                key={c.label}
                type="button"
                className={`emoji-tab ${i === cat ? 'active' : ''}`}
                onMouseDown={keepFocus}
                onClick={() => setCat(i)}
                title={c.label}
                aria-label={c.label}
              >
                {c.icon}
              </button>
            ))}
          </div>
          <div className="emoji-grid">
            {CATEGORIES[cat].emojis.split(' ').map((e) => (
              <button key={e} type="button" className="emoji-btn" onMouseDown={keepFocus} onClick={() => onPick(e)} aria-label={`Insert ${e}`}>
                {e}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
