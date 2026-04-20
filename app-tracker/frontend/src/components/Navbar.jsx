import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const { pathname } = useLocation()

  return (
    <header className="bg-ink-950 text-white sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-14">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-7 h-7 bg-accent rounded flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 3h10M2 7h7M2 11h9" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
          </div>
          <span className="font-bold text-base tracking-tight">AppTrack</span>
        </Link>

        <nav className="flex items-center gap-1">
          <Link
            to="/"
            className={`px-4 py-1.5 rounded text-sm font-medium transition-colors ${
              pathname === '/' ? 'bg-ink-800 text-white' : 'text-ink-400 hover:text-white'
            }`}
          >
            Dashboard
          </Link>
          <Link
            to="/applications"
            className={`px-4 py-1.5 rounded text-sm font-medium transition-colors ${
              pathname.startsWith('/applications') ? 'bg-ink-800 text-white' : 'text-ink-400 hover:text-white'
            }`}
          >
            Applications
          </Link>
          <Link
            to="/applications/new"
            className="ml-2 bg-accent text-white px-4 py-1.5 rounded text-sm font-semibold hover:bg-accent-dark transition-colors"
          >
            + Add New
          </Link>
        </nav>
      </div>
    </header>
  )
}
