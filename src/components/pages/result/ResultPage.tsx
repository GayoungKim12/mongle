'use client'

import StatusBar    from '@/components/layout/StatusBar'
import AiMessage    from '@/components/pages/result/AiMessage'
import EmotionTags  from '@/components/pages/result/EmotionTags'
import EssayCard    from '@/components/pages/result/EssayCard'
import MediaSection from '@/components/pages/result/MediaCard'
import { useEmotionStore } from '@/store/emotionStore'

// ---------------------------------------------------------------------------
// Placeholder data — replace with real AI API response
// ---------------------------------------------------------------------------
const PERSONA_MESSAGES: Record<string, string> = {
  mom: '회사 일로 많이 지치고 속상했구나.\n열심히 했는데 몰라주면 참 섭섭하지.\n오늘 하루 버텨낸 것만으로도 대단해.\n엄마가 꽉 안아줄게. 토닥토닥 ☁️',
  dad: '힘들었겠다. 그런 날도 있는 거야.\n너는 충분히 잘 하고 있어.\n오늘은 그냥 푹 쉬어라.',
  dog: '멍! 🐶 나는 항상 네 편이야!\n오늘 힘들었지? 괜찮아, 괜찮아!\n같이 낮잠 자자~ 꼬리 흔들흔들 🐾',
}

const EMOTION_TAGS = [
  { label: '#무기력함',     highlight: true },
  { label: '#인정받고싶은', highlight: false },
  { label: '#스트레스_70%', highlight: false },
  { label: '#휴식필요',     highlight: false },
]

const MUSIC_ITEMS = [
  {
    title:      '포근한 이불 속 피아노',
    reason:     '긴장 이완',
    badge:      '안정용',
    badgeColor: 'var(--accent-pink)',
    imageUrl:   'https://images.unsplash.com/photo-1518814461623-146317b35e80?w=150&h=100&fit=crop',
  },
  {
    title:      '햇살 가득 숲길 산책',
    reason:     '리프레시',
    badge:      '주의 전환',
    badgeColor: 'var(--accent-purple)',
    imageUrl:   'https://images.unsplash.com/photo-1490323814405-4aa634235c2b?w=150&h=100&fit=crop',
  },
] as const

const VIDEO_ITEMS = [
  {
    title:      '빗소리 ASMR 1시간',
    reason:     '마음 진정',
    badge:      '힐링',
    badgeColor: 'var(--accent-blue)',
    imageUrl:   'https://images.unsplash.com/photo-1501691223387-dd0500403074?w=150&h=100&fit=crop',
  },
  {
    title:      '고양이 낮잠 모음',
    reason:     '기분 전환',
    badge:      '미소',
    badgeColor: 'var(--accent-purple)',
    imageUrl:   'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=150&h=100&fit=crop',
  },
] as const

export default function ResultPage() {
  const { persona } = useEmotionStore()
  const message     = PERSONA_MESSAGES[persona] ?? PERSONA_MESSAGES.mom

  return (
    <div className="flex flex-col min-h-screen">
      <StatusBar />

      <main className="flex-1 overflow-y-auto no-scrollbar px-5 sm:px-7 pt-3 pb-[90px]">
        <AiMessage message={message} />

        <EmotionTags tags={EMOTION_TAGS} />

        <EssayCard
          title="당신의 속도대로 가도 괜찮아요"
          body="가끔은 남들보다 뒤처지는 것 같아 조바심이 날 때가 있죠. 하지만 정원이 저마다의 계절에 꽃을 피우듯, 당신에게도 분명 그 시간이 옵니다."
          badge="공감이 필요할 때"
          imageUrl="https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=400&h=200&fit=crop"
        />

        <MediaSection type="music" items={[...MUSIC_ITEMS] as [typeof MUSIC_ITEMS[0], typeof MUSIC_ITEMS[1]]} />
        <MediaSection type="video" items={[...VIDEO_ITEMS] as [typeof VIDEO_ITEMS[0], typeof VIDEO_ITEMS[1]]} />
      </main>
    </div>
  )
}
