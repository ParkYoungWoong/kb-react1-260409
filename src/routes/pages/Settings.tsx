import { useNavigate } from 'react-router'

const SURFACE = '#101822'
const FILL_DEFAULT = '#1e293b'
const FILL_DANGER = '#341924'
const DANGER_LABEL = '#f44'

const profileImg =
  'https://www.figma.com/api/mcp/asset/ad6addf0-5654-455e-a195-017307a98553'

interface ListButtonProps {
  icon: React.ReactNode
  label: string
  trailing?: React.ReactNode
  variant?: 'default' | 'danger'
  onClick?: () => void
}

function ListButton({
  icon,
  label,
  trailing,
  variant = 'default',
  onClick
}: ListButtonProps) {
  const isDanger = variant === 'danger'
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-[52px] w-full items-center gap-3 overflow-hidden rounded-[12px] px-4 py-[14px] text-left transition active:scale-[0.99]"
      style={{ background: isDanger ? FILL_DANGER : FILL_DEFAULT }}>
      <span
        className="grid h-[22px] w-[22px] shrink-0 place-items-center"
        style={{ color: isDanger ? DANGER_LABEL : '#ffffff' }}>
        {icon}
      </span>
      <span
        className="flex-1 truncate text-[16px] font-medium"
        style={{ color: isDanger ? DANGER_LABEL : '#ffffff' }}>
        {label}
      </span>
      {trailing && (
        <span className="grid h-5 w-5 shrink-0 place-items-center text-white/50">
          {trailing}
        </span>
      )}
    </button>
  )
}

const ICON_SIZE = 20

function MoonIcon() {
  return (
    <svg width={ICON_SIZE} height={ICON_SIZE} viewBox="0 0 24 24" fill="none">
      <path
        d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"
        fill="currentColor"
      />
    </svg>
  )
}

function LogoutIcon() {
  return (
    <svg width={ICON_SIZE} height={ICON_SIZE} viewBox="0 0 24 24" fill="none">
      <path
        d="M16 17l5-5-5-5M21 12H9M13 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function PersonRemoveIcon() {
  return (
    <svg width={ICON_SIZE} height={ICON_SIZE} viewBox="0 0 24 24" fill="none">
      <path
        d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17 11h6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function SwapIcon() {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="none">
      <path
        d="M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l4-4m-4 4l-4-4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ArrowBackIcon() {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="none">
      <path
        d="M19 12H5M12 19l-7-7 7-7"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function Settings() {
  const navigate = useNavigate()

  return (
    <div
      className="min-h-dvh w-full"
      style={{ background: SURFACE, color: '#ffffff' }}>
      <div className="mx-auto w-full max-w-[412px] px-5 pt-6 pb-10">
        {/* Header */}
        <header className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="뒤로가기"
            className="grid h-[50px] w-[50px] shrink-0 place-items-center rounded-[12px]"
            style={{ background: FILL_DEFAULT, color: '#adbcd4' }}>
            <ArrowBackIcon />
          </button>
          <h1 className="text-[20px] font-bold">설정</h1>
        </header>

        {/* Profile */}
        <section className="mt-12 flex flex-col items-center gap-[10px]">
          <div
            className="h-20 w-20 overflow-hidden rounded-full"
            style={{ background: FILL_DEFAULT }}>
            <img
              src={profileImg}
              alt="Neo"
              className="h-full w-full object-cover"
            />
          </div>
          <p className="text-[20px] font-bold leading-none">Neo</p>
          <p className="text-[14px] font-medium text-white/70">
            neo@heropy.dev
          </p>
        </section>

        {/* List */}
        <section className="mt-10 flex flex-col gap-4">
          <ListButton
            icon={<MoonIcon />}
            label="다크 모드"
            trailing={<SwapIcon />}
          />
          <ListButton icon={<LogoutIcon />} label="로그아웃" />
          <ListButton
            icon={<PersonRemoveIcon />}
            label="회원 탈퇴"
            variant="danger"
          />
        </section>
      </div>
    </div>
  )
}
