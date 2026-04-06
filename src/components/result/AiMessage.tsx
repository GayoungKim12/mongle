'use client'

import { motion } from 'framer-motion'
import { useEmotionStore } from '@/store/emotionStore'
import {PERSONA_IMAGE_SOURCE} from "@/components/write/PersonaSelector";
import Image from "next/image";

export default function AiMessage({ message }: { message: string }) {
  const { persona } = useEmotionStore()
  const personaImageSrc = PERSONA_IMAGE_SOURCE[persona as keyof typeof PERSONA_IMAGE_SOURCE] ?? PERSONA_IMAGE_SOURCE.mom

  return (
    <div className="flex gap-3 items-start mt-2 mb-6">
      {/* Persona avatar */}
      <span
        className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center flex-shrink-0"
        style={{
          background: 'linear-gradient(140deg, #ECAEBB 0%, #CDBFE3 100%)',
          boxShadow: '0 6px 16px rgba(236,174,187,0.45), 0 0 0 3px rgba(255,255,255,0.9)',
        }}
      >
        <Image src={personaImageSrc} alt="" width={80} height={80} />
      </span>

      {/* Speech bubble */}
      <motion.div
        initial={{ opacity: 0, filter: 'blur(6px)' }}
        animate={{ opacity: 1, filter: 'blur(0px)' }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="glass rounded-cloud p-5 relative text-[15px] leading-[1.7] flex-1"
        style={{ boxShadow: 'var(--shadow-soft), var(--shadow-inner)', whiteSpace: 'pre-line' }}
      >
        {/* Bubble tail */}
        {message}
      </motion.div>
    </div>
  )
}
