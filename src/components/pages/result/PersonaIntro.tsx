'use client'

import { motion } from 'framer-motion'
import { useEmotionStore } from '@/store/emotionStore'
import { PERSONA_THEME } from '@/constants/persona/theme'
import { PERSONA_SVG } from '@/constants/persona/svgMap'

export default function PersonaIntro() {
  const { persona, isCustomPersona, customPersonaText } = useEmotionStore()

  const theme = PERSONA_THEME[persona]
  const SvgComponent = isCustomPersona ? null : PERSONA_SVG[persona]

  const name = isCustomPersona ? customPersonaText : theme?.name
  const tagline = isCustomPersona ? null : theme?.tagline

  if (!name) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="flex flex-col items-center pt-6 pb-5"
    >
      {SvgComponent && (
        <motion.div
          initial={{ opacity: 0, scale: 0.85, filter: 'blur(6px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="mb-3 rounded-full flex items-center justify-center"
          style={{
            background: 'linear-gradient(140deg, rgba(255,255,255,0.7) 0%, rgba(236,174,187,0.2) 100%)',
            boxShadow: '0 8px 24px rgba(236,174,187,0.35), 0 0 0 4px rgba(255,255,255,0.85)',
            padding: 8,
          }}
        >
          <SvgComponent size={72} />
        </motion.div>
      )}

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
        className="font-cute text-[16px] text-text-main font-semibold"
      >
        {name}
      </motion.p>

      {tagline && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.5, ease: 'easeOut' }}
          className="text-[12px] mt-0.5"
          style={{ color: 'var(--text-sub)' }}
        >
          {tagline}
        </motion.p>
      )}
    </motion.div>
  )
}
