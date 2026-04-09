import { useState } from 'react'
import AccountCard from '@/components/kb/AccountCard'
import TransactionItem from '@/components/kb/TransactionItem'
import AmountInput from '@/components/kb/AmountInput'
import BottomSheet from '@/components/kb/BottomSheet'
import Button from '@/components/kb/Button'

const accounts = [
  { name: '입출금통장', number: '110-***-482910', balance: 12442910 },
  { name: 'KB패스통장', number: '110-***-119204', balance: 3850000 },
  { name: '저축예금', number: '110-***-772031', balance: 25000000 }
]

const transactions = [
  { merchant: '스타벅스 광화문점', category: '카페', time: '14:22', amount: -6800, balanceAfter: 12442910 },
  { merchant: '월급 (주)아틀리에', category: '급여', time: '09:00', amount: 4820000, balanceAfter: 12449710 },
  { merchant: '쿠팡', category: '쇼핑', time: '어제 21:14', amount: -38900, balanceAfter: 7629710 },
  { merchant: 'GS25 역삼점', category: '편의점', time: '어제 18:40', amount: -4200, balanceAfter: 7668610 },
  { merchant: '네이버페이 충전', category: '충전', time: '어제 12:00', amount: -50000, balanceAfter: 7672810 }
]

export default function Accounts() {
  const [transferOpen, setTransferOpen] = useState(false)
  const [amount, setAmount] = useState(0)
  const [toAccount, setToAccount] = useState('')
  const [sent, setSent] = useState(false)

  const totalBalance = accounts.reduce((sum, a) => sum + a.balance, 0)

  const handleSend = () => {
    if (amount > 0 && toAccount.trim()) {
      setSent(true)
      setTimeout(() => {
        setTransferOpen(false)
        setSent(false)
        setAmount(0)
        setToAccount('')
      }, 1500)
    }
  }

  return (
    <main className="mx-auto max-w-7xl px-5 py-6 lg:px-8 lg:py-10">
      {/* 총 잔액 */}
      <div className="rounded-2xl bg-surface p-6 shadow-card lg:flex lg:items-center lg:justify-between lg:p-8">
        <div>
          <p className="text-[13px] font-medium text-ink-3">전체 계좌 잔액</p>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-[36px] font-bold tracking-tight tabular-nums text-ink lg:text-[44px]">
              {totalBalance.toLocaleString('ko-KR')}
            </span>
            <span className="text-xl font-bold text-ink-2 lg:text-2xl">원</span>
          </div>
        </div>
        <Button
          className="mt-4 lg:mt-0"
          onClick={() => setTransferOpen(true)}
          fullWidth={false}
          size="lg">
          송금하기
        </Button>
      </div>

      <div className="mt-6 grid gap-5 lg:mt-8 lg:grid-cols-5 lg:gap-8">
        {/* 왼쪽: 계좌 목록 */}
        <div className="space-y-4 lg:col-span-2">
          <h2 className="text-[16px] font-bold text-ink lg:text-[18px]">내 계좌</h2>
          {accounts.map(account => (
            <AccountCard
              key={account.number}
              name={account.name}
              number={account.number}
              balance={account.balance}
              onTransfer={() => setTransferOpen(true)}
            />
          ))}
        </div>

        {/* 오른쪽: 전체 거래내역 */}
        <div className="rounded-2xl bg-surface p-6 shadow-card lg:col-span-3 lg:p-8">
          <h2 className="text-[16px] font-bold lg:text-[18px]">전체 거래내역</h2>
          <ul className="mt-2 divide-y divide-line">
            {transactions.map((tx, i) => (
              <TransactionItem
                key={`${tx.merchant}-${i}`}
                {...tx}
              />
            ))}
          </ul>
        </div>
      </div>

      {/* 송금 바텀시트 */}
      <BottomSheet
        open={transferOpen}
        onClose={() => {
          setTransferOpen(false)
          setSent(false)
          setAmount(0)
          setToAccount('')
        }}
        title="송금">
        {sent ? (
          <div className="py-10 text-center">
            <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-positive/10">
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#1EC894"
                strokeWidth="2.5">
                <path d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-[20px] font-bold text-ink">송금 완료!</p>
            <p className="mt-1 text-[14px] text-ink-3">
              {amount.toLocaleString('ko-KR')}원을 보냈어요
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            <div>
              <label className="mb-1.5 block text-[13px] font-semibold text-ink-2">
                받는 계좌번호
              </label>
              <input
                type="text"
                value={toAccount}
                onChange={e => setToAccount(e.target.value)}
                placeholder="계좌번호를 입력하세요"
                className="h-13 w-full rounded-xl border border-line-2 bg-bg px-4 text-[15px] text-ink outline-none placeholder:text-ink-4 focus:border-kb-yellow"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-[13px] font-semibold text-ink-2">
                보낼 금액
              </label>
              <AmountInput
                value={amount}
                onChange={setAmount}
              />
            </div>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <Button
                variant="secondary"
                size="lg"
                fullWidth
                onClick={() => setTransferOpen(false)}>
                취소
              </Button>
              <Button
                size="lg"
                fullWidth
                disabled={amount === 0 || !toAccount.trim()}
                onClick={handleSend}>
                보내기
              </Button>
            </div>
          </div>
        )}
      </BottomSheet>
    </main>
  )
}
