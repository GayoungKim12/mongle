'use client'

import { motion } from 'framer-motion'

export default function AiMessage({ message }: { message: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, filter: 'blur(6px)' }}
      animate={{ opacity: 1, filter: 'blur(0px)' }}
      transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
      className="glass rounded-cloud p-5 mb-6 text-[15px] leading-[1.7]"
      style={{ boxShadow: 'var(--shadow-soft), var(--shadow-inner)', whiteSpace: 'pre-line' }}
    >
      {message}
    </motion.div>
  )
}
