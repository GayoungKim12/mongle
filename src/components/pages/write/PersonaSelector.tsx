'use client'

import { useRef } from 'react'
import { motion } from 'framer-motion'
import { type PersonaId, useEmotionStore } from '@/store/emotionStore'

const PRESET_CHIPS: { label: string; personaId: PersonaId }[] = [
  { label: '다정한 엄마',    personaId: 'mom' },
  { label: '든든한 아빠',    personaId: 'dad' },
  { label: '공감 만렙 친구', personaId: 'friend_empathy' },
  { label: '유쾌한 친구',    personaId: 'friend_bright' },
  { label: '해결사 친구',    personaId: 'friend_thinker' },
  { label: '팩폭 친구',      personaId: 'friend_honest' },
  { label: '반려견',         personaId: 'dog' },
]

export default function PersonaSelector() {
  const { customPersonaText, setCustomPersonaText, setPersona, setIsCustomPersona } = useEmotionStore()
  const inputRef = useRef<HTMLInputElement>(null)

  const handleChipClick = (chip: typeof PRESET_CHIPS[0]) => {
    setCustomPersonaText(chip.label)
    setPersona(chip.personaId)
    setIsCustomPersona(false)
    inputRef.current?.focus()
  }

  return (
    <div className="mb-5">
      {/* 자유 입력 필드 */}
      <div
        className="glass rounded-cloud px-5 py-4 mb-3"
        onClick={() => inputRef.current?.focus()}
      >
        <input
          ref={inputRef}
          type="text"
          className="w-full text-[15px] leading-[1.6] text-text-main bg-transparent outline-none"
          placeholder="이름, 관계, 캐릭터 뭐든 괜찮아요"
          value={customPersonaText}
          onChange={(e) => {
            setCustomPersonaText(e.target.value)
            setIsCustomPersona(true)
          }}
          maxLength={40}
        />
      </div>

      {/* 추천 칩 */}
      <p className="text-[11px] text-text-sub mb-2 ml-1">추천</p>
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {PRESET_CHIPS.map((chip) => {
          const active = customPersonaText === chip.label
          return (
            <motion.button
              key={chip.personaId}
              whileTap={{ scale: 0.93 }}
              onClick={() => handleChipClick(chip)}
              className="px-3.5 py-1.5 rounded-pill text-[12.5px] whitespace-nowrap flex-shrink-0"
              style={active ? {
                background: 'linear-gradient(130deg, #ECAEBB, #CDBFE3)',
                color: 'white',
                boxShadow: '0 4px 12px rgba(236,174,187,0.4)',
              } : {
                background: 'rgba(255,255,255,0.55)',
                color: 'var(--text-sub)',
                border: '1px solid rgba(255,255,255,0.8)',
              }}
            >
              {chip.label}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
