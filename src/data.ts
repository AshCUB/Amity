import { asset } from './asset'

export type Book = {
  id: string
  title: string
  author: string
  file: string
  cover: string
  shelf: 'reading' | 'recommended'
  coReaderId?: string
  mockProgress?: number
}

export type FriendStatus = 'online' | 'idle' | 'offline'

export type Friend = {
  id: string
  name: string
  handle: string
  bio: string
  joined: string
  booksRead: number
  favoriteGenres: string[]
  color: string
  status: FriendStatus
  lastSeen: string
  newAnnotations: number
  reading?: { bookId?: string; title: string; minutes: number; color?: string }
}

export const books: Book[] = [
  {
    id: 'time-machine',
    title: 'The Time Machine',
    author: 'H. G. Wells',
    file: asset('/books/time-machine.epub'),
    cover: asset('/covers/time-machine.jpg'),
    shelf: 'reading',
    coReaderId: 'theo',
    mockProgress: 0.04,
  },
  {
    id: 'divine-comedy',
    title: 'The Divine Comedy',
    author: 'Dante Alighieri',
    file: asset('/books/divine-comedy.epub'),
    cover: asset('/covers/divine-comedy.jpg'),
    shelf: 'recommended',
  },
  {
    id: 'enchanted-april',
    title: 'The Enchanted April',
    author: 'Elizabeth von Arnim',
    file: asset('/books/enchanted-april.epub'),
    cover: asset('/covers/enchanted-april.jpg'),
    shelf: 'recommended',
  },
  {
    id: 'great-gatsby',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    file: asset('/books/great-gatsby.epub'),
    cover: asset('/covers/great-gatsby.jpg'),
    shelf: 'recommended',
  },
  {
    id: 'history-of-the-peloponnesian-war',
    title: 'History of the Peloponnesian War',
    author: 'Thucydides',
    file: asset('/books/history-of-the-peloponnesian-war.epub'),
    cover: asset('/covers/history-of-the-peloponnesian-war.jpg'),
    shelf: 'recommended',
  },
  {
    id: 'hound-of-the-baskervilles',
    title: 'The Hound of the Baskervilles',
    author: 'Arthur Conan Doyle',
    file: asset('/books/hound-of-the-baskervilles.epub'),
    cover: asset('/covers/hound-of-the-baskervilles.jpg'),
    shelf: 'recommended',
  },
  {
    id: 'house-of-mirth',
    title: 'The House of Mirth',
    author: 'Edith Wharton',
    file: asset('/books/house-of-mirth.epub'),
    cover: asset('/covers/house-of-mirth.jpg'),
    shelf: 'recommended',
  },
  {
    id: 'iliad',
    title: 'The Iliad',
    author: 'Homer',
    file: asset('/books/iliad.epub'),
    cover: asset('/covers/iliad.jpg'),
    shelf: 'recommended',
  },
  {
    id: 'importance-of-being-earnest',
    title: 'The Importance of Being Earnest',
    author: 'Oscar Wilde',
    file: asset('/books/importance-of-being-earnest.epub'),
    cover: asset('/covers/importance-of-being-earnest.jpg'),
    shelf: 'recommended',
  },
  {
    id: 'interesting-narrative-of-the-life-of-olaudah-equiano',
    title: 'The Interesting Narrative of the Life of Olaudah Equiano',
    author: 'Olaudah Equiano',
    file: asset('/books/interesting-narrative-of-the-life-of-olaudah-equiano.epub'),
    cover: asset('/covers/interesting-narrative-of-the-life-of-olaudah-equiano.jpg'),
    shelf: 'recommended',
  },
  {
    id: 'king-in-yellow',
    title: 'The King in Yellow',
    author: 'Robert W. Chambers',
    file: asset('/books/king-in-yellow.epub'),
    cover: asset('/covers/king-in-yellow.jpg'),
    shelf: 'recommended',
  },
  {
    id: 'last-of-the-mohicans',
    title: 'The Last of the Mohicans',
    author: 'James Fenimore Cooper',
    file: asset('/books/last-of-the-mohicans.epub'),
    cover: asset('/covers/last-of-the-mohicans.jpg'),
    shelf: 'recommended',
  },
  {
    id: 'life-and-adventures-of-robinson-crusoe',
    title: 'The Life and Adventures of Robinson Crusoe',
    author: 'Daniel Defoe',
    file: asset('/books/life-and-adventures-of-robinson-crusoe.epub'),
    cover: asset('/covers/life-and-adventures-of-robinson-crusoe.jpg'),
    shelf: 'recommended',
  },
  {
    id: 'origin-of-species',
    title: 'The Origin of Species',
    author: 'Charles Darwin',
    file: asset('/books/origin-of-species.epub'),
    cover: asset('/covers/origin-of-species.jpg'),
    shelf: 'recommended',
    coReaderId: 'marisol',
  },
  {
    id: 'picture-of-dorian-gray',
    title: 'The Picture of Dorian Gray',
    author: 'Oscar Wilde',
    file: asset('/books/picture-of-dorian-gray.epub'),
    cover: asset('/covers/picture-of-dorian-gray.jpg'),
    shelf: 'recommended',
  },
  {
    id: 'prince',
    title: 'The Prince',
    author: 'Niccolò Machiavelli',
    file: asset('/books/prince.epub'),
    cover: asset('/covers/prince.jpg'),
    shelf: 'recommended',
  },
  {
    id: 'problems-of-philosophy',
    title: 'The Problems of Philosophy',
    author: 'Bertrand Russell',
    file: asset('/books/problems-of-philosophy.epub'),
    cover: asset('/covers/problems-of-philosophy.jpg'),
    shelf: 'recommended',
  },
  {
    id: 'scarlet-letter',
    title: 'The Scarlet Letter',
    author: 'Nathaniel Hawthorne',
    file: asset('/books/scarlet-letter.epub'),
    cover: asset('/covers/scarlet-letter.jpg'),
    shelf: 'recommended',
  },
  {
    id: 'secret-garden',
    title: 'The Secret Garden',
    author: 'Frances Hodgson Burnett',
    file: asset('/books/secret-garden.epub'),
    cover: asset('/covers/secret-garden.jpg'),
    shelf: 'recommended',
  },
  {
    id: 'sketchbook-of-geoffrey-crayon-gent',
    title: 'The Sketchbook of Geoffrey Crayon, Gent.',
    author: 'Washington Irving',
    file: asset('/books/sketchbook-of-geoffrey-crayon-gent.epub'),
    cover: asset('/covers/sketchbook-of-geoffrey-crayon-gent.jpg'),
    shelf: 'recommended',
  },
  {
    id: 'souls-of-black-folk',
    title: 'The Souls of Black Folk',
    author: 'W. E. B. Du Bois',
    file: asset('/books/souls-of-black-folk.epub'),
    cover: asset('/covers/souls-of-black-folk.jpg'),
    shelf: 'recommended',
  },
  {
    id: 'story-of-my-experiments-with-truth',
    title: 'The Story of My Experiments with Truth',
    author: 'Mahatma Gandhi',
    file: asset('/books/story-of-my-experiments-with-truth.epub'),
    cover: asset('/covers/story-of-my-experiments-with-truth.jpg'),
    shelf: 'recommended',
  },
  {
    id: 'strange-case-of-dr-jekyll-and-mr-hyde',
    title: 'The Strange Case of Dr. Jekyll and Mr. Hyde',
    author: 'Robert Louis Stevenson',
    file: asset('/books/strange-case-of-dr-jekyll-and-mr-hyde.epub'),
    cover: asset('/covers/strange-case-of-dr-jekyll-and-mr-hyde.jpg'),
    shelf: 'recommended',
  },
  {
    id: 'sun-also-rises',
    title: 'The Sun Also Rises',
    author: 'Ernest Hemingway',
    file: asset('/books/sun-also-rises.epub'),
    cover: asset('/covers/sun-also-rises.jpg'),
    shelf: 'recommended',
  },
  {
    id: 'thus-spake-zarathustra',
    title: 'Thus Spake Zarathustra',
    author: 'Friedrich Nietzsche',
    file: asset('/books/thus-spake-zarathustra.epub'),
    cover: asset('/covers/thus-spake-zarathustra.jpg'),
    shelf: 'recommended',
  },
  {
    id: 'tractatus-logico-philosophicus',
    title: 'Tractatus Logico-Philosophicus',
    author: 'Ludwig Wittgenstein',
    file: asset('/books/tractatus-logico-philosophicus.epub'),
    cover: asset('/covers/tractatus-logico-philosophicus.jpg'),
    shelf: 'recommended',
  },
  {
    id: 'turn-of-the-screw',
    title: 'The Turn of the Screw',
    author: 'Henry James',
    file: asset('/books/turn-of-the-screw.epub'),
    cover: asset('/covers/turn-of-the-screw.jpg'),
    shelf: 'recommended',
  },
  {
    id: 'twenty-years-after',
    title: 'Twenty Years After',
    author: 'Alexandre Dumas',
    file: asset('/books/twenty-years-after.epub'),
    cover: asset('/covers/twenty-years-after.jpg'),
    shelf: 'recommended',
  },
  {
    id: 'walden',
    title: 'Walden',
    author: 'Henry David Thoreau',
    file: asset('/books/walden.epub'),
    cover: asset('/covers/walden.jpg'),
    shelf: 'recommended',
  },
  {
    id: 'war-and-peace',
    title: 'War and Peace',
    author: 'Leo Tolstoy',
    file: asset('/books/war-and-peace.epub'),
    cover: asset('/covers/war-and-peace.jpg'),
    shelf: 'recommended',
  },
  {
    id: 'war-of-the-worlds',
    title: 'The War of the Worlds',
    author: 'H. G. Wells',
    file: asset('/books/war-of-the-worlds.epub'),
    cover: asset('/covers/war-of-the-worlds.jpg'),
    shelf: 'recommended',
  },
  {
    id: 'wealth-of-nations',
    title: 'The Wealth of Nations',
    author: 'Adam Smith',
    file: asset('/books/wealth-of-nations.epub'),
    cover: asset('/covers/wealth-of-nations.jpg'),
    shelf: 'recommended',
  },
  {
    id: 'winnie-the-pooh',
    title: 'Winnie-the-Pooh',
    author: 'A. A. Milne',
    file: asset('/books/winnie-the-pooh.epub'),
    cover: asset('/covers/winnie-the-pooh.jpg'),
    shelf: 'recommended',
  },
  {
    id: 'women-and-economics',
    title: 'Women and Economics',
    author: 'Charlotte Perkins Gilman',
    file: asset('/books/women-and-economics.epub'),
    cover: asset('/covers/women-and-economics.jpg'),
    shelf: 'recommended',
  },
  {
    id: 'wonderful-wizard-of-oz',
    title: 'The Wonderful Wizard of Oz',
    author: 'L. Frank Baum',
    file: asset('/books/wonderful-wizard-of-oz.epub'),
    cover: asset('/covers/wonderful-wizard-of-oz.jpg'),
    shelf: 'reading',
    coReaderId: 'juniper',
    mockProgress: 0.18,
  },
  {
    id: 'wuthering-heights',
    title: 'Wuthering Heights',
    author: 'Emily Brontë',
    file: asset('/books/wuthering-heights.epub'),
    cover: asset('/covers/wuthering-heights.jpg'),
    shelf: 'recommended',
  },
]

/** Curated picks for the home page's Recommended row (books already on the reader's shelf are hidden). The rest of the library is found via Add a book. */
export const recommendedIds = [
  'origin-of-species',
  'great-gatsby',
  'picture-of-dorian-gray',
  'secret-garden',
  'hound-of-the-baskervilles',
  'war-of-the-worlds',
  'wuthering-heights',
  'importance-of-being-earnest',
  'winnie-the-pooh',
  'enchanted-april',
]

export const friends: Friend[] = [
  {
    id: 'juniper',
    name: 'Juniper Hale',
    handle: 'booklover',
    bio: 'Chronic re-reader. Will annotate anything with a pulse and a plot twist.',
    joined: 'March 2025',
    booksRead: 41,
    favoriteGenres: ['Fantasy', 'Comedy', 'Classics'],
    color: '#434fa1',
    status: 'online',
    lastSeen: 'Active now',
    newAnnotations: 7,
    reading: { bookId: 'wonderful-wizard-of-oz', title: 'The Wonderful Wizard of Oz', minutes: 66 },
  },
  {
    id: 'theo',
    name: 'Theo Marchetti',
    handle: 'dogearedtheo',
    bio: 'Dog-ears pages and refuses to apologize. Big on worldbuilding.',
    joined: 'June 2025',
    booksRead: 27,
    favoriteGenres: ['Epic fantasy', 'Sci-fi'],
    color: '#b5673f',
    status: 'online',
    lastSeen: 'Active now',
    newAnnotations: 8,
    reading: { bookId: 'time-machine', title: 'The Time Machine', minutes: 23 },
  },
  {
    id: 'marisol',
    name: 'Marisol Vega',
    handle: 'tidepoolreads',
    bio: 'Marine biologist by day, aquarium nerd by night. Ask me about shrimp.',
    joined: 'January 2026',
    booksRead: 18,
    favoriteGenres: ['Nature', 'Sea stories', 'Cozy mystery'],
    color: '#2f8f83',
    status: 'idle',
    lastSeen: 'Idle · 12m',
    newAnnotations: 5,
    reading: { bookId: 'origin-of-species', title: 'The Origin of Species', minutes: 141 },
  },
  {
    id: 'wren',
    name: 'Wren Okafor',
    handle: 'marginalia',
    bio: 'My margins have margins. Collector of beautiful sentences.',
    joined: 'February 2025',
    booksRead: 63,
    favoriteGenres: ['Literary', 'Magical realism'],
    color: '#8a4f9e',
    status: 'online',
    lastSeen: 'Active now',
    newAnnotations: 9,
    reading: { title: 'Piranesi', minutes: 48, color: '#5c7fa3' },
  },
  {
    id: 'august',
    name: 'August Lindqvist',
    handle: 'quietchapters',
    bio: 'Reads slowly on purpose. Tea, rain, and found family stories.',
    joined: 'August 2025',
    booksRead: 22,
    favoriteGenres: ['Cozy fantasy', 'Romance'],
    color: '#c0883a',
    status: 'offline',
    lastSeen: '3h ago',
    newAnnotations: 10,
    reading: { title: 'The House in the Cerulean Sea', minutes: 95, color: '#4d9bb8' },
  },
  {
    id: 'priya',
    name: 'Priya Raman',
    handle: 'inkandtea',
    bio: 'Book club organizer. I will make you a reading schedule.',
    joined: 'April 2025',
    booksRead: 35,
    favoriteGenres: ['Cozy fantasy', 'Historical'],
    color: '#b8455b',
    status: 'idle',
    lastSeen: 'Idle · 40m',
    newAnnotations: 11,
    reading: { title: 'Legends & Lattes', minutes: 12, color: '#a3643c' },
  },
  {
    id: 'felix',
    name: 'Felix Brandt',
    handle: 'paperbackfelix',
    bio: 'Secondhand bookstore regular. Studio Ghibli apologist.',
    joined: 'October 2025',
    booksRead: 14,
    favoriteGenres: ['Classics', 'Fantasy'],
    color: '#5a7d3a',
    status: 'offline',
    lastSeen: 'Yesterday',
    newAnnotations: 2,
    reading: { title: "Howl's Moving Castle", minutes: 210, color: '#7a5aa8' },
  },
  {
    id: 'ines',
    name: 'Inès Moreau',
    handle: 'nightstandstack',
    bio: 'My to-be-read pile is load-bearing. Currently between books.',
    joined: 'September 2025',
    booksRead: 9,
    favoriteGenres: ['Thriller', 'Poetry'],
    color: '#3d6fa0',
    status: 'offline',
    lastSeen: '2d ago',
    newAnnotations: 0,
  },
]

export type Activity = {
  id: string
  friendId: string
  verb: string
  bookId?: string
  title?: string
  when: string
  quote?: string
  spoiler?: boolean
}

export const activity: Activity[] = [
  { id: 'a1', friendId: 'juniper', verb: 'left new notes for you in', bookId: 'wonderful-wizard-of-oz', when: '5h ago', quote: 'The Scarecrow is the funniest character and I will not be taking questions.' },
  { id: 'a2', friendId: 'wren', verb: 'finished a chapter of', title: 'Piranesi', when: '2h ago' },
  { id: 'a3', friendId: 'theo', verb: 'left you a note in', bookId: 'time-machine', when: 'yesterday', quote: "The Eloi aren't the future's rulers at all. They're the Morlocks' livestock. I'm still not okay.", spoiler: true },
  { id: 'a4', friendId: 'marisol', verb: 'recommended', bookId: 'origin-of-species', when: '3 days ago', quote: 'Skip nothing. Even the pigeon-breeding chapter. Trust me.' },
  { id: 'a5', friendId: 'priya', verb: 'added to her shelf:', title: 'Legends & Lattes', when: '4 days ago' },
  { id: 'a6', friendId: 'august', verb: 'highlighted 12 passages in', title: 'The House in the Cerulean Sea', when: 'last week' },
]

export const getBook = (id?: string) => books.find((b) => b.id === id)
export const getFriend = (id?: string) => friends.find((f) => f.id === id)

export const formatDuration = (minutes: number) => {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return h ? `${h}h ${String(m).padStart(2, '0')}m` : `${m}m`
}

const genericComments = [
  'This line stopped me in my tracks. Had to read it twice.',
  'Okay, I laughed out loud on the bus at this one.',
  'Bookmarking this for our next chat. So good.',
  'Do you think this is foreshadowing? I have a theory...',
  'The way this is phrased is just perfect.',
  'I did NOT see this coming the first time around.',
  'Underlining this because it feels important later.',
  'This reminded me of that conversation we had last week!',
  'Such a cozy little moment. I love it.',
  'Wait, re-read this part. Tell me what you think.',
  "Hmm, I'm not sure I trust this narrator here.",
  'Favourite passage so far, no contest.',
]

const commentsByBook: Record<string, string[]> = {
  'wonderful-wizard-of-oz': [
    'The Scarecrow is the funniest character and I will not be taking questions.',
    'Silver shoes?! The movie lied to me.',
    'The Tin Woodman deserves his own book.',
    'This is where I knew I was going to stay up way too late.',
    'Imagine being out-reasoned by a man made of straw. Mortifying.',
  ],
  'time-machine': [
    'The worldbuilding in this bit is wild.',
    'Pretty sure this connects back to the dinner party!',
    'Wells really loves a chaotic setup, huh.',
  ],
  'origin-of-species': [
    'Darwin would have loved a cozy aquarium.',
    'Okay, the barnacle tangent is secretly my favourite.',
    'The pigeon fancier era of Darwin is so real.',
    'Tangled bank paragraph. Read it twice.',
    'This is basically a love letter to variation.',
  ],
}

export const commentPool = (bookId: string) => [...(commentsByBook[bookId] ?? []), ...genericComments]
