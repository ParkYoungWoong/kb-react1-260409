import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { login } from '@/utils/auth'
import Button from '@/components/kb/Button'

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const [id, setId] = useState('')
  const [pw, setPw] = useState('')

  const from = (location.state as { from?: string })?.from || '/'

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!id.trim() || !pw.trim()) return
    login()
    navigate(from, { replace: true })
  }

  return (
    <main className="mx-auto flex min-h-[calc(100vh-57px)] max-w-md flex-col justify-center px-5 py-10">
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-2xl bg-kb-yellow">
          <span className="text-2xl font-bold text-kb-black">KB</span>
        </div>
        <h1 className="text-[24px] font-bold text-ink">KB스타뱅킹</h1>
        <p className="mt-1 text-[14px] text-ink-3">로그인하고 편리하게 이용하세요</p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4">
        <div>
          <label
            htmlFor="login-id"
            className="mb-1.5 block text-[13px] font-semibold text-ink-2">
            아이디
          </label>
          <input
            id="login-id"
            type="text"
            value={id}
            onChange={e => setId(e.target.value)}
            placeholder="아이디를 입력하세요"
            className="h-13 w-full rounded-xl border border-line-2 bg-surface px-4 text-[15px] text-ink outline-none placeholder:text-ink-4 focus:border-kb-yellow"
          />
        </div>
        <div>
          <label
            htmlFor="login-pw"
            className="mb-1.5 block text-[13px] font-semibold text-ink-2">
            비밀번호
          </label>
          <input
            id="login-pw"
            type="password"
            value={pw}
            onChange={e => setPw(e.target.value)}
            placeholder="비밀번호를 입력하세요"
            className="h-13 w-full rounded-xl border border-line-2 bg-surface px-4 text-[15px] text-ink outline-none placeholder:text-ink-4 focus:border-kb-yellow"
          />
        </div>
        <Button
          type="submit"
          size="lg"
          fullWidth
          disabled={!id.trim() || !pw.trim()}>
          로그인
        </Button>
      </form>

      <p className="mt-6 text-center text-[12px] text-ink-3">
        아무 아이디/비밀번호로 로그인할 수 있습니다
      </p>
    </main>
  )
}
