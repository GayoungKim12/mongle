'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import StatusBar      from '@/components/layout/StatusBar'
import AiMessage      from '@/components/pages/result/AiMessage'
import EmotionTags    from '@/components/pages/result/EmotionTags'
import EssayCard      from '@/components/pages/result/EssayCard'
import MediaSection   from '@/components/pages/result/MediaCard'
import LoadingShimmer from '@/components/pages/result/LoadingShimmer'
import { useEmotionStore } from '@/store/emotionStore'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
interface MediaItem   { title: string; reason: string; badge: string }
interface ComfortResponse {
  message:     string
  emotionTags: { label: string; highlight: boolean }[]
  essay:       { title: string; body: string; badge: string }
  music:       [MediaItem, MediaItem]
  video:       [MediaItem, MediaItem]
}

type Status = 'loading' | 'done' | 'error'

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------
export default function ResultPage() {
  const router = useRouter()
  const { journalText, customPersonaText } = useEmotionStore()

  const [status, setStatus] = useState<Status>('loading')
  const [data,   setData]   = useState<ComfortResponse | null>(null)
  const calledRef = useRef(false)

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
          body:    JSON.stringify({ journalText, personaText: customPersonaText }),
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
      } catch {
        setStatus('error')
      }
    }

    fetchComfort()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="flex flex-col min-h-screen">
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
            <AiMessage message={data.message} />
            <EmotionTags tags={data.emotionTags} />
            <EssayCard
              title={data.essay.title}
              body={data.essay.body}
              badge={data.essay.badge}
            />
            <MediaSection type="music" items={data.music} />
            <MediaSection type="video" items={data.video} />
          </>
        )}
      </main>
    </div>
  )
}
