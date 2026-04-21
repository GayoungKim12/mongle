'use client'

import { usePathname, useRouter } from 'next/navigation'
import { IconArchive, IconCloudOutline, IconHistory } from '@/components/ui/Icons'

export default function BottomNav() {
  const router = useRouter()
  const pathname = usePathname()

  const items = [
    { href: '/write',   Icon: IconCloudOutline, label: '쓰기',   size: 26 },
    { href: '/history', Icon: IconHistory,      label: '위로',   size: 22 },
    { href: '/archive', Icon: IconArchive,      label: '기록',   size: 24 },
  ] as const

  return (
    <div
      className="absolute bottom-0 left-0 right-0 h-[72px] flex justify-around items-center z-20 px-8"
      style={{
        position: 'fixed',
        bottom: 0,
        background: 'linear-gradient(to top, rgba(248,243,246,1) 0%, rgba(248,243,246,0))',
      }}
    >
      {items.map(({ href, Icon, label, size }, i) => {

        return (
          <button
            key={label}
            onClick={() => router.push(href)}
            aria-label={label}
            className="flex items-center justify-center transition-all duration-200"
            style={{
              opacity: pathname === href ? 1 : 0.5,
              color: pathname === href ? 'var(--accent-pink)' : 'var(--text-sub)',
            }}
          >
            <Icon size={size} />
          </button>
        )
      })}
    </div>
  )
}
