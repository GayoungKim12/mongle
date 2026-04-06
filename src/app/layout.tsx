import type { Metadata, Viewport } from 'next'
import { Gowun_Dodum, Jua } from 'next/font/google'
import FloatingDecorations from '@/components/ui/FloatingDecorations'
import BottomNav from '@/components/layout/BottomNav'
import './globals.css'

const gowunDodum = Gowun_Dodum({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-gowun',
  display: 'swap',
})

const jua = Jua({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-jua',
  display: 'swap',
})

export const metadata: Metadata = {
  title: '몽글',
  description: '생각을 구름으로 흘려보내면, 위로가 되어 돌아온다.',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#F8F3F6',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={`${gowunDodum.variable} ${jua.variable}`}>
      {/*
        모바일: 전체 화면, 상단 정렬
        sm (640px+): 가운데 정렬, 폰 프레임 카드 형태
      */}
      <body className="font-sans min-h-screen flex justify-center items-start sm:items-center sm:py-10 bg-outer-bg">
        <div
          className={[
            /* ── 공통 ── */
            'w-full relative bg-bg-base overflow-hidden',
            /* ── 모바일: 전체 화면 ── */
            'max-w-[390px] min-h-screen',
            /* ── 태블릿·데스크탑: 폰 프레임 ── */
            'sm:max-w-[430px] sm:min-h-[812px] sm:rounded-[44px]',
            'sm:shadow-[0_32px_80px_rgba(180,150,165,0.32),0_0_0_1px_rgba(255,255,255,0.55)]',
          ].join(' ')}
        >
          {/* Watercolor layered background */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background: [
                'radial-gradient(ellipse at 10%  8%,   rgba(236,174,187,0.30) 0%, transparent 45%)',
                'radial-gradient(ellipse at 90%  90%,  rgba(181,203,232,0.32) 0%, transparent 45%)',
                'radial-gradient(ellipse at 80%  15%,  rgba(205,191,227,0.22) 0%, transparent 40%)',
                'radial-gradient(ellipse at 20%  85%,  rgba(236,174,187,0.18) 0%, transparent 40%)',
                'radial-gradient(ellipse at 50%  50%,  rgba(205,191,227,0.12) 0%, transparent 60%)',
                '#F8F3F6',
              ].join(','),
            }}
          />

          {/* Animated floating blobs + sparkles */}
          <FloatingDecorations />

          <div className="relative z-10 flex flex-col min-h-screen sm:min-h-[812px]">
            {children}
          </div>

          <BottomNav />
        </div>
      </body>
    </html>
  )
}


