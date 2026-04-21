'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import StatusBar      from '@/components/layout/StatusBar'
import AiMessage      from '@/components/pages/result/AiMessage'
import EmotionTags    from '@/components/pages/result/EmotionTags'
import EssayCard      from '@/components/pages/result/EssayCard'
import MediaSection   from '@/components/pages/result/MediaCard'
import LoadingShimmer  from '@/components/pages/result/LoadingShimmer'
import PersonaIntro    from '@/components/pages/result/PersonaIntro'
import ShareCard       from '@/components/pages/result/ShareCard'
import { useEmotionStore } from '@/store/emotionStore'
import { resolveEmotionColor, DEFAULT_EMOTION_COLOR } from '@/constants/emotionColors'
import { saveComfortRecord } from '@/lib/comfortHistory'
import { PERSONA_THEME } from '@/constants/persona/theme'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
interface MediaItem   { title: string; reason: string; badge: string }
interface ComfortResponse {
  message:     string
  emotionTags: { label: string; highlight: boolean }[]
  essay:       { title: string; body: string; badge: string; mood?: string }
  music:       [MediaItem, MediaItem]
  video:       [MediaItem, MediaItem]
}

type Status = 'loading' | 'done' | 'error'

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------
export default function ResultPage() {
  const router = useRouter()
  const { journalText, persona, customPersonaText, isCustomPersona } = useEmotionStore()

  const [status, setStatus]   = useState<Status>('loading')
  const [data,   setData]     = useState<ComfortResponse | null>(null)
  const [sharing, setSharing] = useState(false)
  const calledRef   = useRef(false)
  const shareCardRef = useRef<HTMLDivElement>(null)

  const today = useMemo(() => {
    const d = new Date()
    return `${d.getFullYear()}. ${d.getMonth() + 1}. ${d.getDate()}.`
  }, [])

  const emotionColor = useMemo(
    () => data ? resolveEmotionColor(data.emotionTags) : DEFAULT_EMOTION_COLOR,
    [data],
  )

  useEffect(() => {
    if (calledRef.current) return
    calledRef.current = true

    if (!journalText.trim() || !customPersonaText.trim()) {
      router.replace('/write')
      return
    }

    async function fetchComfort() {
      try {
        const res = await fetch('/api/comfort', {
          method:  'POST',
          headers: { 'Content-Type': 'application/json' },
          body:    JSON.stringify({
            journalText,
            personaId:   isCustomPersona ? null : persona,
            personaText: customPersonaText,
          }),
        })

        if (!res.ok || !res.body) throw new Error('API error')

        const reader  = res.body.getReader()
        const decoder = new TextDecoder()
        let accumulated = ''

        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          accumulated += decoder.decode(value, { stream: true })
        }

        // JSON 파싱 — AI가 코드블록으로 감쌀 경우 제거
        const cleaned = accumulated.replace(/^```json\s*|```\s*$/g, '').trim()
        const parsed  = JSON.parse(cleaned) as ComfortResponse

        setData(parsed)
        setStatus('done')

        const personaName = isCustomPersona
          ? customPersonaText
          : PERSONA_THEME[persona]?.name ?? customPersonaText
        saveComfortRecord({
          personaName,
          emotionTags: parsed.emotionTags.filter(t => t.highlight).map(t => t.label),
          essayTitle:  parsed.essay.title,
          essayBody:   parsed.essay.body,
          message:     parsed.message,
        })
      } catch {
        setStatus('error')
      }
    }

    fetchComfort()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const handleShare = useCallback(async () => {
    if (!shareCardRef.current || !data || sharing) return
    setSharing(true)
    try {
      const html2canvas = (await import('html2canvas')).default
      const canvas = await html2canvas(shareCardRef.current, { useCORS: true, scale: 2 })
      canvas.toBlob(async (blob) => {
        if (!blob) return
        const file = new File([blob], 'mongle-comfort.png', { type: 'image/png' })
        if (navigator.share && navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], title: '오늘의 위로' })
        } else {
          const url = URL.createObjectURL(blob)
          const a = document.createElement('a')
          a.href = url
          a.download = 'mongle-comfort.png'
          a.click()
          URL.revokeObjectURL(url)
        }
      }, 'image/png')
    } finally {
      setSharing(false)
    }
  }, [data, sharing])

  return (
    <div className="flex flex-col min-h-screen relative">
      {/* 감정 색조 overlay — 워터컬러 배경 위에 얹혀 tint만 변경 */}
      <motion.div
        className="absolute inset-0 pointer-events-none z-0"
        animate={{ backgroundColor: emotionColor }}
        transition={{ duration: 3.5, ease: 'easeInOut' }}
      />
      <StatusBar />

      <main className="flex-1 overflow-y-auto no-scrollbar px-5 sm:px-7 pt-3 pb-[90px]">
        {status === 'loading' && <LoadingShimmer />}

        {status === 'error' && (
          <div
            className="text-center mt-20 text-[15px] leading-[1.9]"
            style={{ color: 'var(--text-sub)', whiteSpace: 'pre-line' }}
          >
            {'마음을 읽는 중에 잠깐 문제가 생겼어요.\n잠시 후 다시 시도해 주세요.'}
          </div>
        )}

        {status === 'done' && data && (
          <>
            <PersonaIntro />
            <AiMessage message={data.message} />
            <EmotionTags tags={data.emotionTags} />
            <EssayCard
              title={data.essay.title}
              body={data.essay.body}
              badge={data.essay.badge}
              mood={data.essay.mood}
            />
            <MediaSection type="music" items={data.music} />
            <MediaSection type="video" items={data.video} />

            {/* 저장하기 버튼 */}
            <motion.button
              initial={{ opacity: 0 }}
              whileInView={{ opacity: sharing ? 0.7 : 1 }}
              animate={{ opacity: sharing ? 0.7 : 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleShare}
              disabled={sharing}
              className="w-full mt-2 mb-4 py-3.5 rounded-[50px] text-[14px] font-semibold text-white"
              style={{
                background: 'linear-gradient(130deg, #ECAEBB 0%, #CDBFE3 100%)',
                boxShadow: '0 4px 16px rgba(236,174,187,0.4)',
              }}
            >
              {sharing ? '저장 중...' : '☁️ 위로 카드 저장하기'}
            </motion.button>

          </>
        )}
      </main>

      {/* hidden ShareCard — overflow 밖에 위치해야 html2canvas 캡처 가능 */}
      {status === 'done' && data && (
        <ShareCard
          ref={shareCardRef}
          essayTitle={data.essay.title}
          essayBody={data.essay.body}
          emotionTags={data.emotionTags}
          date={today}
        />
      )}
    </div>
  )
}
