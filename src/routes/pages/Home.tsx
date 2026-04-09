import { useNavigate } from 'react-router'
import AccountCard from '@/components/kb/AccountCard'
import QuickMenuGrid from '@/components/kb/QuickMenuGrid'
import TransactionItem from '@/components/kb/TransactionItem'

export default function Home() {
  const navigate = useNavigate()

  return (
    <main className="mx-auto max-w-7xl px-5 py-6 lg:px-8 lg:py-10">
      {/* 인사 */}
      <div className="mb-6">
        <h1 className="text-[24px] font-bold leading-tight lg:text-[28px]">
          안녕하세요, <span className="text-kb-yellow-strong">고객</span>님
        </h1>
        <p className="mt-1 text-[14px] text-ink-2">오늘도 안전하게 거래하세요</p>
      </div>

      <div className="grid gap-5 lg:grid-cols-3 lg:gap-8">
        {/* 왼쪽: 계좌 + 퀵메뉴 */}
        <div className="space-y-5 lg:col-span-1">
          <AccountCard
            name="입출금통장"
            number="110-***-482910"
            balance={12442910}
            onTransfer={() => navigate('/accounts')}
          />

          <QuickMenuGrid
            items={[
              { label: '계좌송금', icon: '↑', highlight: true, onClick: () => navigate('/accounts') },
              { label: '내계좌', icon: '◎', highlight: true, onClick: () => navigate('/accounts') },
              { label: '공과금', icon: '☐', highlight: true },
              { label: '환전', icon: '⇋', highlight: true },
              { label: '카드', icon: '▭' },
              { label: '대출', icon: '＄' },
              { label: '예적금', icon: '★' },
              { label: '더보기', icon: '＋' }
            ]}
          />
        </div>

        {/* 오른쪽: 거래내역 + 프로모 */}
        <div className="space-y-5 lg:col-span-2">
          {/* 최근 거래내역 */}
          <div className="rounded-2xl bg-surface p-6 shadow-card lg:p-8">
            <div className="flex items-center justify-between">
              <h2 className="text-[16px] font-bold lg:text-[18px]">최근 거래내역</h2>
              <button
                onClick={() => navigate('/accounts')}
                className="text-[12px] font-medium text-ink-2 lg:text-[13px]">
                전체보기 ›
              </button>
            </div>
            <ul className="mt-2 divide-y divide-line">
              <TransactionItem
                merchant="스타벅스 광화문점"
                category="카페"
                time="14:22"
                amount={-6800}
                balanceAfter={12442910}
              />
              <TransactionItem
                merchant="월급 (주)아틀리에"
                category="급여"
                time="09:00"
                amount={4820000}
                balanceAfter={12449710}
              />
              <TransactionItem
                merchant="쿠팡"
                category="쇼핑"
                time="어제 21:14"
                amount={-38900}
                balanceAfter={7629710}
              />
            </ul>
          </div>

          {/* 프로모션 배너 */}
          <div className="overflow-hidden rounded-2xl bg-kb-yellow p-6 text-kb-black lg:flex lg:items-center lg:justify-between lg:p-8">
            <div>
              <p className="text-[12px] font-bold opacity-80">신규 이벤트</p>
              <p className="mt-1 text-[18px] font-bold leading-snug lg:text-[20px]">
                첫 적금 가입하고
                <br className="lg:hidden" />
                {' '}커피 쿠폰 받기
              </p>
            </div>
            <button className="mt-4 rounded-full bg-kb-black px-4 py-2 text-[13px] font-bold text-kb-yellow lg:mt-0 lg:px-6 lg:py-2.5">
              자세히 보기
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}
