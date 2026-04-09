import { useEffect, useState } from 'react'
import NumericKeypad from '@/components/kb/NumericKeypad'
import PINInput from '@/components/kb/PINInput'

const CORRECT_PIN = '123456'
const PIN_LENGTH = 6

export default function PinTest() {
  const [pin, setPin] = useState('')
  const [shuffle, setShuffle] = useState(true)
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')

  useEffect(() => {
    if (pin.length !== PIN_LENGTH) {
      if (status !== 'idle') setStatus('idle')
      return
    }
    if (pin === CORRECT_PIN) {
      setStatus('success')
    } else {
      setStatus('error')
      const t = setTimeout(() => {
        setPin('')
        setStatus('idle')
      }, 600)
      return () => clearTimeout(t)
    }
  }, [pin, status])

  const message =
    status === 'success'
      ? '인증에 성공했어요'
      : status === 'error'
        ? '비밀번호가 일치하지 않아요'
        : '간편비밀번호를 입력하세요'

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[480px] flex-col bg-surface">
      <header className="flex items-center justify-between px-6 pt-6 pb-4">
        <h1 className="text-[18px] font-bold text-ink">KB 컴포넌트 테스트</h1>
        <button
          type="button"
          onClick={() => setShuffle((s) => !s)}
          className="rounded-full border border-line-2 px-3 py-1 text-[12px] font-bold text-ink-2">
          {shuffle ? '보안키패드 ON' : '보안키패드 OFF'}
        </button>
      </header>

      <section className="flex flex-1 flex-col items-center justify-center gap-6 px-6">
        <p
          className={`text-[15px] font-bold ${
            status === 'success'
              ? 'text-positive'
              : status === 'error'
                ? 'text-negative'
                : 'text-ink-2'
          }`}>
          {message}
        </p>
        <PINInput value={pin} length={PIN_LENGTH} error={status === 'error'} />
        <p className="text-[12px] text-ink-3">
          테스트용 PIN: <span className="font-bold text-ink-2">{CORRECT_PIN}</span>
        </p>
      </section>

      <section className="px-4 pb-6">
        <NumericKeypad
          shuffle={shuffle}
          onPress={(k) =>
            setPin((p) => (p.length < PIN_LENGTH ? p + k : p))
          }
          onBackspace={() => setPin((p) => p.slice(0, -1))}
          onClear={() => setPin('')}
        />
      </section>
    </div>
  )
}
