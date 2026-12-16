import { useEffect, useState } from 'react'
import './App.css'

const games = [
  { id: 1, title: 'Neon Drift', category: 'Racing', rating: '96%', emoji: '🏎️', cover: 'cover-blue', featured: true },
  { id: 2, title: 'Bubble Buddies', category: 'Puzzle', rating: '94%', emoji: '🫧', cover: 'cover-pink' },
  { id: 3, title: 'Forest Dash', category: 'Adventure', rating: '98%', emoji: '🦊', cover: 'cover-green' },
  { id: 4, title: 'Tiny Hoops', category: 'Sports', rating: '91%', emoji: '🏀', cover: 'cover-orange' },
  { id: 5, title: 'Galaxy Stack', category: 'Arcade', rating: '97%', emoji: '🚀', cover: 'cover-purple' },
  { id: 6, title: 'Sweet Match', category: 'Puzzle', rating: '93%', emoji: '🍓', cover: 'cover-red' },
  { id: 7, title: 'Ocean Sprint', category: 'Racing', rating: '95%', emoji: '🐳', cover: 'cover-cyan' },
  { id: 8, title: 'Block Builder', category: 'Casual', rating: '92%', emoji: '🧱', cover: 'cover-yellow' },
  { id: 9, title: 'Sky Jumper', category: 'Adventure', rating: '89%', emoji: '🪁', cover: 'cover-sky' },
  { id: 10, title: 'City Chef', category: 'Cooking', rating: '96%', emoji: '🍳', cover: 'cover-teal' },
  { id: 11, title: 'Dino Arena', category: 'Action', rating: '90%', emoji: '🦖', cover: 'cover-lime' },
  { id: 12, title: 'Word Pals', category: 'Puzzle', rating: '88%', emoji: '🔤', cover: 'cover-violet' },
]

const categories = ['All', 'Action', 'Adventure', 'Arcade', 'Cooking', 'Puzzle', 'Racing', 'Sports']

function ArcadeGame({ game, onClose }) {
  const [active, setActive] = useState(4)
  const [score, setScore] = useState(0)
  const [time, setTime] = useState(20)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    if (!started || time <= 0) return
    const timer = window.setInterval(() => setTime((value) => value - 1), 1000)
    return () => window.clearInterval(timer)
  }, [started, time])

  const hit = (index) => {
    if (!started || time <= 0) return
    if (index === active) {
      setScore((value) => value + 1)
      setActive(Math.floor(Math.random() * 9))
    }
  }

  const start = () => {
    setScore(0)
    setTime(20)
    setActive(Math.floor(Math.random() * 9))
    setStarted(true)
  }

  return (
    <div className="game-modal" role="dialog" aria-modal="true" aria-label={`Play ${game.title}`}>
      <div className="game-shell">
        <div className="game-toolbar">
          <div>
            <strong>{game.title}</strong>
            <span>{game.category}</span>
          </div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close game">×</button>
        </div>
        <div className="game-stage">
          <div className="game-scorebar">
            <span>Score <strong>{score}</strong></span>
            <span>Time <strong>{time}s</strong></span>
          </div>
          {time === 0 ? (
            <div className="game-result">
              <span className="result-emoji">{game.emoji}</span>
              <h2>Nice run!</h2>
              <p>You scored {score} points</p>
              <button type="button" onClick={start}>Play again</button>
            </div>
          ) : (
            <div className="target-grid">
              {!started && (
                <div className="game-start">
                  <span>{game.emoji}</span>
                  <h2>Ready?</h2>
                  <p>Tap the glowing tile as fast as you can.</p>
                  <button type="button" onClick={start}>Start game</button>
                </div>
              )}
              {started && Array.from({ length: 9 }, (_, index) => (
                <button
                  className={index === active ? 'target active' : 'target'}
                  type="button"
                  onClick={() => hit(index)}
                  aria-label={index === active ? 'Target tile' : 'Empty tile'}
                  key={index}
                >
                  {index === active ? game.emoji : ''}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function App() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [favorites, setFavorites] = useState(new Set([3, 5]))
  const [selectedGame, setSelectedGame] = useState(null)

  const visibleGames = games.filter((game) => {
    const matchesCategory = category === 'All' || game.category === category
    const matchesQuery = game.title.toLowerCase().includes(query.trim().toLowerCase())
    return matchesCategory && matchesQuery
  })

  const toggleFavorite = (id) => {
    setFavorites((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <div className="app">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Play Fun home">
          <span className="brand-mark"><span>▶</span></span>
          <span>Play<span>Fun</span></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a className="active" href="#popular">Home</a>
          <a href="#categories">Categories</a>
          <a href="#popular">New</a>
        </nav>
        <div className="header-actions">
          <label className="search">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m21 21-4.35-4.35m1.35-5.15a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0Z"/></svg>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search games" aria-label="Search games" />
          </label>
          <button className="profile" type="button" aria-label="Open profile">A</button>
        </div>
      </header>

      <main>
        <section className="hero-section">
          <div className="hero-copy">
            <span className="eyebrow">Trending today</span>
            <h1>Ready for your<br/><em>next adventure?</em></h1>
            <p>Jump into hand-picked games made for instant fun.</p>
            <button type="button" onClick={() => setSelectedGame(games[0])}>
              <span>Play now</span>
              <b>▶</b>
            </button>
          </div>
          <button className="featured-card" type="button" onClick={() => setSelectedGame(games[0])} aria-label="Play Neon Drift">
            <span className="featured-glow"></span>
            <span className="featured-road road-one"></span>
            <span className="featured-road road-two"></span>
            <span className="featured-car">🏎️</span>
            <span className="featured-badge">#1 Popular</span>
            <span className="featured-name">
              <small>Racing</small>
              <strong>Neon Drift</strong>
            </span>
          </button>
        </section>

        <section className="category-strip" id="categories" aria-label="Game categories">
          {categories.map((item) => (
            <button
              className={category === item ? 'category active' : 'category'}
              type="button"
              onClick={() => setCategory(item)}
              key={item}
            >
              {item}
            </button>
          ))}
        </section>

        <section className="game-section" id="popular">
          <div className="section-heading">
            <div>
              <span className="title-accent"></span>
              <h2>{category === 'All' ? 'Popular games' : `${category} games`}</h2>
            </div>
            <button type="button" onClick={() => setCategory('All')}>View all <span>→</span></button>
          </div>

          {visibleGames.length ? (
            <div className="game-grid">
              {visibleGames.map((game) => (
                <article className="game-card" key={game.id}>
                  <button className={`game-cover ${game.cover}`} type="button" onClick={() => setSelectedGame(game)} aria-label={`Play ${game.title}`}>
                    <span className="cover-orbit orbit-one"></span>
                    <span className="cover-orbit orbit-two"></span>
                    <span className="game-emoji">{game.emoji}</span>
                    <span className="play-button">▶</span>
                  </button>
                  <div className="game-info">
                    <button className="game-title" type="button" onClick={() => setSelectedGame(game)}>{game.title}</button>
                    <button
                      className={favorites.has(game.id) ? 'favorite active' : 'favorite'}
                      type="button"
                      onClick={() => toggleFavorite(game.id)}
                      aria-label={favorites.has(game.id) ? `Remove ${game.title} from favorites` : `Add ${game.title} to favorites`}
                    >♥</button>
                    <div className="game-meta">
                      <span>{game.category}</span>
                      <span className="rating">★ {game.rating}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span>🔎</span>
              <h3>No games found</h3>
              <p>Try another title or category.</p>
            </div>
          )}
        </section>
      </main>

      {selectedGame && <ArcadeGame game={selectedGame} onClose={() => setSelectedGame(null)} />}
    </div>
  )
}

export default App
