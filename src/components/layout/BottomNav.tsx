'use client'

import { useRouter, usePathname } from 'next/navigation'
import { IconHome, IconCloud, IconArchive } from '@/components/ui/Icons'

export default function BottomNav() {
  const router   = useRouter()
  const pathname = usePathname()

  const items = [
    { href: '/write',   Icon: IconHome,    label: '홈',  size: 26 },
    { href: '/write',   Icon: IconCloud,   label: '쓰기', size: 28 },
    { href: '/archive', Icon: IconArchive, label: '기록', size: 26 },
  ] as const

  return (
    <div
      className="absolute bottom-0 left-0 right-0 h-[72px] flex justify-around items-center z-20 px-8"
      style={{
        background: 'linear-gradient(to top, rgba(248,243,246,0.96) 55%, rgba(248,243,246,0))',
      }}
    >
      {items.map(({ href, Icon, label, size }, i) => {
        const isActive =
          i === 1
            ? pathname === '/write' || pathname === '/result'
            : pathname === href
        const isCenter = i === 1

        return (
          <button
            key={label}
            onClick={() => router.push(href)}
            aria-label={label}
            className="flex items-center justify-center transition-all duration-200"
            style={{
              opacity: isActive ? 1 : 0.35,
              color: isActive
                ? isCenter
                  ? 'var(--accent-purple)'
                  : 'var(--accent-pink)'
                : 'var(--text-sub)',
              transform: isCenter ? 'scale(1.12)' : 'scale(1)',
            }}
          >
            <Icon size={size} />
          </button>
        )
      })}
    </div>
  )
}
