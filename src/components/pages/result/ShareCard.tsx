'use client'

import { forwardRef } from 'react'
import Image from 'next/image'
import { useEmotionStore } from '@/store/emotionStore'
import { PERSONA_IMAGE_SOURCE } from '@/constants/persona/images'
import { PERSONA_THEME } from '@/constants/persona/theme'

interface ShareCardProps {
  essayTitle: string
  essayBody: string
  emotionTags: { label: string; highlight: boolean }[]
  date: string
}

const ShareCard = forwardRef<HTMLDivElement, ShareCardProps>(
  ({ essayTitle, essayBody, emotionTags, date }, ref) => {
    const { persona, isCustomPersona, customPersonaText } = useEmotionStore()
    const imageSrc = PERSONA_IMAGE_SOURCE[persona] ?? PERSONA_IMAGE_SOURCE.mom
    const personaName = isCustomPersona ? customPersonaText : PERSONA_THEME[persona]?.name

    return (
      <div
        ref={ref}
        style={{
          width: 390,
          minHeight: 693,
          background: 'linear-gradient(160deg, #FADADD 0%, #E6D6FF 100%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '48px 32px 36px',
          fontFamily: 'Pretendard, sans-serif',
          position: 'fixed',
          left: -9999,
          top: 0,
          zIndex: -1,
        }}
      >
        {/* 날짜 */}
        <p style={{ fontSize: 12, color: 'rgba(100,80,100,0.6)', marginBottom: 24 }}>{date}</p>

        {/* 페르소나 아바타 */}
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: '50%',
            overflow: 'hidden',
            background: 'linear-gradient(140deg, #ECAEBB 0%, #CDBFE3 100%)',
            boxShadow: '0 6px 20px rgba(236,174,187,0.5)',
            marginBottom: 8,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Image src={imageSrc} alt={personaName ?? ''} width={80} height={80} />
        </div>
        <p style={{ fontSize: 13, color: '#7A5C6E', marginBottom: 28 }}>{personaName}</p>

        {/* essay */}
        <div
          style={{
            background: 'rgba(255,255,255,0.7)',
            borderRadius: 24,
            padding: '28px 24px',
            width: '100%',
            boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
            marginBottom: 24,
          }}
        >
          <p style={{ fontSize: 16, fontWeight: 600, color: '#4A3C41', marginBottom: 12 }}>
            {essayTitle}
          </p>
          <p style={{ fontSize: 13, lineHeight: 1.8, color: '#7A6070' }}>{essayBody}</p>
        </div>

        {/* emotion tags */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 32 }}>
          {emotionTags.map(tag => (
            <span
              key={tag.label}
              style={{
                padding: '6px 14px',
                borderRadius: 20,
                fontSize: 12,
                background: tag.highlight
                  ? 'linear-gradient(130deg, #ECAEBB, #CDBFE3)'
                  : 'rgba(255,255,255,0.8)',
                color: tag.highlight ? 'white' : '#9A7E8A',
              }}
            >
              {tag.label}
            </span>
          ))}
        </div>

        {/* 워터마크 */}
        <p style={{ fontSize: 11, color: 'rgba(100,80,100,0.4)', marginTop: 'auto' }}>mongle</p>
      </div>
    )
  },
)

ShareCard.displayName = 'ShareCard'
export default ShareCard
