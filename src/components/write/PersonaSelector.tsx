'use client'

import { motion, AnimatePresence } from 'framer-motion'
import {
  useEmotionStore,
  type PersonaId,
  type PersonaCategory,
} from '@/store/emotionStore'
import Image from "next/image";

/* ── 카테고리 탭 ──────────────────────────────────────────── */

const CATEGORIES: { id: PersonaCategory; label: string }[] = [
  { id: 'family', label: '가족' },
  { id: 'friend', label: '친구' },
  // { id: 'mbti',   label: 'MBTI' },
  { id: 'pet',    label: '반려동물' },
]

/* ── 카드 데이터 타입 ─────────────────────────────────────── */

type IconCard = {
  type: 'icon'
  id: PersonaId
  imageSrc: string
  label: string
  accent: string
}

type MbtiCard = {
  type: 'mbti'
  id: PersonaId
  badge: string
  label: string
  sub: string
  accent: string
}

type PersonaCard = IconCard | MbtiCard

/* ── 카테고리별 카드 정의 ─────────────────────────────────── */

const CATEGORY_MAP: Record<PersonaCategory, PersonaCard[]> = {
  family: [
    { type: 'icon', id: 'mom', imageSrc: "/images/엄마.png",  label: '다정한 엄마', accent: '#ECAEBB' },
    { type: 'icon', id: 'dad', imageSrc: "/images/아빠.png",  label: '든든한 아빠', accent: '#ECAEBB' },
  ],
  friend: [
    { type: 'icon', id: 'friend_empathy',  imageSrc: "/images/공감 만렙 친구.png",  label: '공감 만렙 친구',   accent: '#ECAEBB' },
    { type: 'icon', id: 'friend_bright',   imageSrc: "/images/유쾌한 친구.png",   label: '유쾌한 친구',      accent: '#ECAEBB' },
    { type: 'icon', id: 'friend_thinker',  imageSrc: "/images/해결사 친구.png",  label: '해결사 친구', accent: '#ECAEBB' },
    { type: 'icon', id: 'friend_honest',   imageSrc: "/images/팩폭 친구.png",   label: '팩폭 친구',        accent: '#ECAEBB' },
  ],
  // mbti: [
  //   { type: 'mbti', id: 'mbti_nf', badge: 'NF', label: '감성 공감형', sub: '감정을 먼저 들어줘요',    accent: '#ECAEBB' },
  //   { type: 'mbti', id: 'mbti_nt', badge: 'NT', label: '논리 분석형', sub: '상황을 냉정하게 짚어줘요', accent: '#B5CBE8' },
  //   { type: 'mbti', id: 'mbti_sf', badge: 'SF', label: '현실 배려형', sub: '따뜻하고 실질적이에요',   accent: '#B5E0C8' },
  //   { type: 'mbti', id: 'mbti_st', badge: 'ST', label: '직설 해결형', sub: '짧고 명확하게 말해줘요',  accent: '#CDBFE3' },
  // ],
  pet: [
    { type: 'icon', id: 'dog', imageSrc:"/images/puppy.png", label: '반려견', accent: '#ECAEBB' },
  ],
}

/* ─── Persona map helper ─────────────────────────────────── */

export const PERSONA_IMAGE_SOURCE = {
  mom: "/images/엄마.png",
  dad: "/images/아빠.png",
  friend_empathy: "/images/공감 만렙 친구.png",
  friend_bright: "/images/유쾌한 친구.png",
  friend_honest: "/images/팩폭 친구.png",
  friend_thinker: "/images/해결사 친구.png",
  dog: "/images/puppy.png",
} as const

/* ── 카드 컴포넌트 ────────────────────────────────────────── */

function IconPersonaCard({ card, isActive, onClick }: {
  card: IconCard
  isActive: boolean
  onClick: () => void
}) {
  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.88 }}
      animate={{ y: isActive ? -4 : 0 }}
      transition={{ type: 'spring', stiffness: 380, damping: 18 }}
      className="flex flex-col items-center gap-1.5 min-w-[72px]"
    >
      <motion.span
        animate={isActive ? {
          boxShadow: `0 10px 24px ${card.accent}99, 0 0 0 3px rgba(255,255,255,0.95)`,
        } : {
          boxShadow: '0 4px 10px rgba(0,0,0,0.05), 0 0 0 0px rgba(255,255,255,0)',
        }}
        transition={{ duration: 0.3 }}
        className="w-[62px] h-[62px] rounded-full overflow-hidden flex items-center justify-center"
        style={isActive ? {
          // background: `linear-gradient(140deg, ${card.accent} 0%, #CDBFE3 60%, #B5CBE8 100%)`,
          border: '2.5px solid white',
        } : {
          background: 'rgba(255,255,255,0.55)',
          border: '1.5px solid rgba(255,255,255,0.88)',
        }}
      >
        <Image src={card.imageSrc} alt="" width={80} height={80} />
      </motion.span>
      <span
        className="text-[11px] text-center leading-[1.3] max-w-[70px]"
        style={{ color: isActive ? 'var(--text-main)' : 'var(--text-sub)', fontWeight: isActive ? 700 : 400 }}
      >
        {card.label}
      </span>
    </motion.button>
  )
}

function MbtiPersonaCard({ card, isActive, onClick }: {
  card: MbtiCard
  isActive: boolean
  onClick: () => void
}) {
  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.88 }}
      animate={{ y: isActive ? -4 : 0 }}
      transition={{ type: 'spring', stiffness: 380, damping: 18 }}
      className="flex flex-col items-center gap-1.5 min-w-[80px]"
    >
      <motion.span
        animate={isActive ? {
          boxShadow: `0 10px 24px ${card.accent}99, 0 0 0 3px rgba(255,255,255,0.95)`,
        } : {
          boxShadow: '0 4px 10px rgba(0,0,0,0.05), 0 0 0 0px rgba(255,255,255,0)',
        }}
        transition={{ duration: 0.3 }}
        className="w-[62px] h-[62px] rounded-[20px] flex flex-col items-center justify-center"
        style={isActive ? {
          background: `linear-gradient(140deg, ${card.accent} 0%, #CDBFE3 100%)`,
          border: '2.5px solid white',
        } : {
          background: 'rgba(255,255,255,0.55)',
          border: '1.5px solid rgba(255,255,255,0.88)',
        }}
      >
        <span
          className="font-bold text-[22px] leading-none"
          style={{ color: isActive ? 'white' : 'var(--text-sub)' }}
        >
          {card.badge}
        </span>
      </motion.span>
      <span
        className="text-[11px] text-center leading-[1.3]"
        style={{ color: isActive ? 'var(--text-main)' : 'var(--text-sub)', fontWeight: isActive ? 700 : 400 }}
      >
        {card.label}
      </span>
      <span className="text-[10px] text-center leading-[1.3] max-w-[78px]" style={{ color: 'var(--text-sub)' }}>
        {card.sub}
      </span>
    </motion.button>
  )
}

/* ── 메인 컴포넌트 ────────────────────────────────────────── */

export default function PersonaSelector() {
  const { persona, personaCategory, setPersona, setPersonaCategory } = useEmotionStore()

  const handleCategoryChange = (catId: PersonaCategory) => {
    setPersonaCategory(catId)
    // 탭 전환 시 해당 카테고리 첫 번째 캐릭터 자동 선택
    const first = CATEGORY_MAP[catId][0]
    setPersona(first.id)
  }

  const cards = CATEGORY_MAP[personaCategory]

  return (
    <div className="mb-5">
      {/* 카테고리 탭 */}
      <div className="flex gap-2 mb-4 overflow-x-auto no-scrollbar">
        {CATEGORIES.map(({ id, label }) => {
          const active = personaCategory === id
          return (
            <motion.button
              key={id}
              onClick={() => handleCategoryChange(id)}
              whileTap={{ scale: 0.94 }}
              className="px-3.5 py-1.5 rounded-pill text-[12.5px] whitespace-nowrap transition-colors duration-200"
              style={active ? {
                background: 'rgba(255,255,255,0.58)',
                border: '1.5px solid rgba(255,255,255,0.88)',
                color: 'var(--text-main)',
                fontWeight: 700,
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.9), 0 3px 12px rgba(180,160,170,0.12)',
                backdropFilter: 'blur(14px)',
              } : {
                background: 'transparent',
                border: '1.5px solid transparent',
                color: 'var(--text-sub)',
                fontWeight: 400,
              }}
            >
              {label}
            </motion.button>
          )
        })}
      </div>

      {/* 캐릭터 카드 가로 스크롤 */}
      <AnimatePresence mode="wait">
        <motion.div
          key={personaCategory}
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -14 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className="flex gap-4 overflow-x-auto no-scrollbar pb-2 -mx-1 px-1"
          style={{overflow: "visible"}}
        >
          {cards.map((card) => {
            const isActive = persona === card.id
            if (card.type === 'mbti') {
              return (
                <MbtiPersonaCard
                  key={card.id}
                  card={card}
                  isActive={isActive}
                  onClick={() => setPersona(card.id)}
                />
              )
            }
            return (
              <IconPersonaCard
                key={card.id}
                card={card}
                isActive={isActive}
                onClick={() => setPersona(card.id)}
              />
            )
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
