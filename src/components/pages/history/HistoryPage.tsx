'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import StatusBar from '@/components/layout/StatusBar'
import { getAllRecords, type ComfortRecord } from '@/lib/comfortHistory'

export default function HistoryPage() {
  const [records, setRecords] = useState<ComfortRecord[]>([])

  useEffect(() => {
    setRecords(getAllRecords())
  }, [])

  return (
    <div className="flex flex-col min-h-screen">
      <StatusBar />
      <div className="px-5 pt-4 pb-[90px]">
        <h1 className="font-cute text-[20px] text-text-main mb-1">지난 위로들</h1>
        <p className="text-[13px] mb-8" style={{ color: 'var(--text-sub)' }}>
          구름이 되어 돌아온 마음들
        </p>

        {records.length === 0 ? (
          <div className="text-center mt-24 text-[14px]" style={{ color: 'var(--text-sub)' }}>
            아직 저장된 위로가 없어요
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {records.map((record, i) => (
              <motion.div
                key={record.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: 'easeOut' }}
                className="glass rounded-[20px] p-5 border border-white"
                style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px]" style={{ color: 'var(--text-sub)' }}>{record.date}</span>
                  <span
                    className="font-cute text-[11px] px-2.5 py-0.5 rounded-[12px] text-white"
                    style={{ background: 'linear-gradient(130deg, #ECAEBB, #CDBFE3)' }}
                  >
                    {record.personaName}
                  </span>
                </div>

                <p className="text-[15px] font-semibold text-text-main mb-1">{record.essayTitle}</p>
                <p className="text-[12px] leading-[1.7]" style={{ color: 'var(--text-sub)' }}>
                  {record.essayBody}
                </p>

                {record.emotionTags.length > 0 && (
                  <div className="flex gap-1.5 flex-wrap mt-3">
                    {record.emotionTags.map(tag => (
                      <span
                        key={tag}
                        className="text-[11px] px-2.5 py-0.5 rounded-[12px] text-white font-cute"
                        style={{ background: 'linear-gradient(130deg, #ECAEBB, #CDBFE3)' }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
