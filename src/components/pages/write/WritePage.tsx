'use client'

import { useCallback, useState } from 'react'
import { useRouter } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import StatusBar from '@/components/layout/StatusBar'
import CloudLayer from '@/components/ui/CloudLayer'
import PersonaSelector from '@/components/pages/write/PersonaSelector'
import { CloudButtonBg, IconSparkle } from '@/components/ui/Icons'
import { useEmotionStore } from '@/store/emotionStore'

const MAX_LENGTH = 1000

function getBgTint(length: number) {
  if (length === 0) return 'rgba(236,174,187,0.0)'
  if (length < 100) return 'rgba(236,174,187,0.06)'
  if (length < 300) return 'rgba(205,191,227,0.10)'
  return 'rgba(181,203,232,0.14)'
}

export default function WritePage() {
  const router = useRouter()
  const { journalText, setJournalText, customPersonaText } = useEmotionStore()
  const [isFocused, setIsFocused] = useState(false)

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      if (e.target.value.length <= MAX_LENGTH) setJournalText(e.target.value)
    },
    [setJournalText],
  )

  const handleSubmit = () => {
    if (!journalText.trim()) return
    router.push('/result')
  }

  return (
    <div className="flex flex-col min-h-full">
      {/* Dynamic background tint */}
      <motion.div
        animate={{ backgroundColor: getBgTint(journalText.length) }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        className="pointer-events-none fixed inset-0 z-0"
      />

      <StatusBar />

      <main className="flex-1 overflow-y-auto no-scrollbar px-5 sm:px-7 pt-3 pb-[90px] relative z-10">
        {/* Decorative dot row */}
        <div className="flex justify-center gap-3 mt-1 mb-3">
          {['#ECAEBB', '#CDBFE3', '#B5CBE8', '#CDBFE3', '#ECAEBB'].map((c, i) => (
            <span
              key={i}
              style={{
                display: 'inline-block',
                width: i === 2 ? 10 : 7,
                height: i === 2 ? 10 : 7,
                borderRadius: '50%',
                backgroundColor: c,
                opacity: 0.7,
                animation: `floatDot ${2.2 + i * 0.25}s ease-in-out infinite`,
                animationDelay: `${i * 0.18}s`,
              }}
            />
          ))}
        </div>

        <h2 className="font-cute text-[22px] sm:text-[24px] text-text-main mb-1 flex items-center gap-1.5">
          누구에게 털어놓을까요?
          <IconSparkle
            size={15}
            className="text-accent-pink"
            style={{ animation: 'twinkle 3s ease-in-out infinite' }}
          />
        </h2>
        <p className="text-[12px] text-text-sub mb-4">오늘의 마음을 편하게 꺼내보세요</p>

        <PersonaSelector />

        <CloudLayer
          className={`px-6 py-5 transition-all duration-300 ${isFocused ? 'shadow-[0_0_0_2px_rgba(205,191,227,0.4),var(--shadow-soft)]' : ''}`}>
          <textarea
            className="w-full h-[250px] sm:h-[280px] text-[16px] leading-[1.7] text-text-main font-sans"
            placeholder={'오늘 하루, 어떤 일이 있었나요?\n정리하지 않아도 괜찮아요.\n생각나는 대로 모두 쏟아내 보세요.'}
            value={journalText}
            onChange={handleChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          />
          <div className="text-right text-[12px] text-text-sub mt-1">
            {journalText.length} / {MAX_LENGTH}
          </div>
        </CloudLayer>

        <AnimatePresence>
          {journalText.trim().length > 0 && customPersonaText.trim().length > 0 && (
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              whileTap={{ scale: 0.96 }}
              onClick={handleSubmit}
              className="relative w-full h-20 flex items-center justify-center"
              style={{ filter: 'drop-shadow(0 8px 22px rgba(205,191,227,0.50))' }}
            >
              <CloudButtonBg className="absolute inset-0 w-full h-full" />
              <span className="relative z-10 flex items-center gap-2 font-cute text-[17px] mt-2"
                    style={{ color: '#8C7A99' }}>
                내 마음 구름 띄우기
              </span>
            </motion.button>
          )}
        </AnimatePresence>
      </main>
    </div>
  )
}
