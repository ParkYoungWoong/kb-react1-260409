import { Link, useLocation, useNavigate } from 'react-router'
import { isAuthenticated, logout } from '@/utils/auth'

export default function Header() {
  const { pathname } = useLocation()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const links = [
    { to: '/', label: '홈' },
    { to: '/accounts', label: '전체계좌' },
  ]

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/90 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-5 lg:px-8">
        <div className="flex items-center gap-2">
          <div className="grid h-7 w-7 place-items-center rounded-lg bg-kb-yellow text-kb-black">
            <span className="text-sm font-bold">KB</span>
          </div>
          <span className="font-display text-base font-bold">KB스타뱅킹</span>
        </div>

        <nav className="flex items-center gap-1">
          {links.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`rounded-lg px-3 py-1.5 text-[13px] font-semibold transition ${
                pathname === link.to
                  ? 'bg-kb-yellow-soft text-kb-black'
                  : 'text-ink-3 hover:bg-line'
              }`}>
              {link.label}
            </Link>
          ))}
          {isAuthenticated() ? (
            <button
              onClick={handleLogout}
              className="rounded-lg px-3 py-1.5 text-[13px] font-semibold text-ink-3 hover:bg-line">
              로그아웃
            </button>
          ) : (
            <Link
              to="/login"
              className={`rounded-lg px-3 py-1.5 text-[13px] font-semibold transition ${
                pathname === '/login'
                  ? 'bg-kb-yellow-soft text-kb-black'
                  : 'text-ink-3 hover:bg-line'
              }`}>
              로그인
            </Link>
          )}
        </nav>
      </div>
    </header>
  )
}
