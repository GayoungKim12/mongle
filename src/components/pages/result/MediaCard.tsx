'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { IconHeadphones, IconSparkle, IconVideo } from '@/components/ui/Icons'

export interface MediaItem {
  title: string
  reason: string
  badge?: string
  badgeColor?: string
  imageUrl?: string
}

interface MediaSectionProps {
  type: 'music' | 'video'
  items: [MediaItem, MediaItem]
}

const SECTION_META = {
  music: { label: '마음 환기 플레이리스트', Icon: IconHeadphones },
  video: { label: '잠깐 쉬어갈 영상', Icon: IconVideo },
}

export default function MediaSection({ type, items }: MediaSectionProps) {
  const { label, Icon } = SECTION_META[type]

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
      className="mb-5"
    >
      <h3 className="font-cute text-[17px] mb-3 ml-1 text-text-main flex items-center gap-2">
        <Icon size={18} className="text-accent-purple" />
        {label}
        <IconSparkle
          size={11}
          className="text-accent-pink opacity-70"
          style={{ animation: 'twinkle 3.5s ease-in-out infinite' }}
        />
      </h3>

      <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
        {items.map((item, i) => (
          <motion.div
            key={i}
            whileTap={{ scale: 0.97 }}
            whileHover={{ y: -4 }}
            className="glass min-w-[145px] rounded-media p-3 border border-white relative cursor-pointer"
            style={{ transition: 'transform 0.25s ease', flex: 1, overflow: 'visible' }}
          >
            {item.badge && (
              <span
                className="absolute top-[-8px] right-[-5px] font-cute text-white text-[11px] font-bold px-2 py-0.5 rounded-[15px]"
                style={{
                  background: item.badgeColor ?? 'var(--accent-pink)',
                  boxShadow: '0 4px 10px rgba(236,174,187,0.5)',
                }}
              >
                {item.badge}
              </span>
            )}
            {item.imageUrl && (
              <div className="relative w-full h-[80px] rounded-[12px] overflow-hidden mb-2.5">
                <Image src={item.imageUrl} alt={item.title} fill className="object-cover" sizes="145px" />
              </div>
            )}
            <h5 className="text-[13px] font-bold text-text-main mb-1 leading-tight">{item.title}</h5>
            <p className="text-[11px] text-accent-pink font-bold m-0">{item.reason}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
