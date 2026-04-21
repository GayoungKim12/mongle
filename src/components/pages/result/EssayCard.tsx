'use client'

import { motion } from 'framer-motion'
import { IconBook, IconSparkle, IconSparkleRound } from '@/components/ui/Icons'
import { resolveEssayImage } from '@/constants/essayMoods'

interface EssayCardProps {
  title: string
  body: string
  badge?: string
  mood?: string
}

export default function EssayCard({ title, body, badge, mood }: EssayCardProps) {
  const imageUrl = resolveEssayImage(mood)
  const bg = imageUrl
    ? `linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.88) 100%), url('${imageUrl}') center/cover`
    : 'linear-gradient(180deg, rgba(236,174,187,0.15) 0%, rgba(255,255,255,0.95) 100%)'

  return (
    <motion.div
      initial={{ opacity: 0, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, filter: 'blur(0px)' }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, delay: 0.1, ease: 'easeOut' }}
    >
      <h3 className="font-cute text-[17px] mb-3 ml-1 flex items-center gap-2 text-text-main">
        <IconBook size={18} className="text-accent-purple" />
        너를 위한 위로 한 조각
      </h3>

      <div
        className="relative rounded-essay p-6 mb-5 border border-white shadow-card overflow-hidden"
        style={{ background: bg }}
      >
        {badge && (
          <span
            className="absolute top-[-10px] right-[15px] font-cute text-white text-[11px] font-bold px-3 py-1 rounded-[15px]"
            style={{
              background: 'var(--accent-blue)',
              boxShadow: '0 4px 10px rgba(181,203,232,0.5)',
            }}
          >
            {badge}
          </span>
        )}

        <h4 className="font-cute text-[18px] text-[#4A3C41] mb-2">{title}</h4>
        <p className="text-[13px] leading-[1.6] text-text-sub">{body}</p>

        <span
          aria-hidden
          className="absolute bottom-3 right-4 text-accent-pink opacity-55"
          style={{ animation: 'twinkle 4s ease-in-out infinite', animationDelay: '0.5s' }}
        >
          <IconSparkle size={16} />
        </span>
        <span
          aria-hidden
          className="absolute top-3 left-4 text-accent-purple opacity-40"
          style={{ animation: 'twinkle 3.5s ease-in-out infinite' }}
        >
          <IconSparkleRound size={12} />
        </span>
      </div>
    </motion.div>
  )
}
