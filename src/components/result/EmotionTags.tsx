'use client'

import { motion } from 'framer-motion'
import { IconSparkle, IconCloud } from '@/components/ui/Icons'

interface EmotionTagsProps {
  tags: { label: string; highlight?: boolean }[]
}

export default function EmotionTags({ tags }: EmotionTagsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
    >
      <h3 className="font-cute text-[17px] mb-3 ml-1 flex items-center gap-2 text-text-main">
        <IconSparkle size={13} className="text-accent-pink" style={{ animation: 'twinkle 3s ease-in-out infinite' }} />
        지금 너의 감정 구름
        <IconCloud size={18} className="text-accent-blue" filled style={{ animation: 'twinkle 3s ease-in-out infinite', animationDelay: '1s' }} />
      </h3>

      <div className="flex gap-2 flex-wrap mb-6">
        {tags.map((tag) => (
          <span
            key={tag.label}
            className="font-cute px-3.5 py-1.5 rounded-[20px] text-[13px]"
            style={
              tag.highlight
                ? {
                    background: 'linear-gradient(130deg, #ECAEBB, #CDBFE3)',
                    color: 'white',
                    boxShadow: '0 4px 12px rgba(236,174,187,0.4)',
                  }
                : {
                    background: 'rgba(255,255,255,0.8)',
                    color: 'var(--text-sub)',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                    border: '1px solid rgba(255,255,255,0.9)',
                  }
            }
          >
            {tag.label}
          </span>
        ))}
      </div>
    </motion.div>
  )
}
