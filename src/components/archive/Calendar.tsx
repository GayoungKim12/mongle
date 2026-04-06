'use client'

import { useState } from 'react'

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토']

interface CalendarProps {
  recordedDates?: number[]
  selectedDate?: number
  onSelectDate?: (day: number) => void
}

export default function Calendar({
  recordedDates = [21, 22],
  selectedDate = 24,
  onSelectDate,
}: CalendarProps) {
  const [year, setYear]   = useState(2024)
  const [month, setMonth] = useState(4)

  const prevMonth = () => {
    if (month === 1) { setMonth(12); setYear(y => y - 1) }
    else setMonth(m => m - 1)
  }
  const nextMonth = () => {
    if (month === 12) { setMonth(1); setYear(y => y + 1) }
    else setMonth(m => m + 1)
  }

  // Generate days for the visible week (simplified for MVP)
  const visibleDays = Array.from({ length: 7 }, (_, i) => i + 21)

  return (
    <div className="mb-5">
      <div className="flex justify-between items-center px-1 mb-5 font-cute text-[18px] text-text-main">
        <button onClick={prevMonth} className="px-1">〈</button>
        <span>{year}년 {month}월</span>
        <button onClick={nextMonth} className="px-1">〉</button>
      </div>

      <div className="glass rounded-cloud p-4">
        <div className="grid grid-cols-7 text-center text-[14px] text-text-sub mb-4">
          {WEEKDAYS.map(d => <span key={d}>{d}</span>)}
        </div>
        <div className="grid grid-cols-7 text-center text-[15px] gap-y-3">
          {visibleDays.map((day) => {
            const isSelected  = day === selectedDate
            const hasRecord   = recordedDates.includes(day)
            return (
              <button
                key={day}
                onClick={() => onSelectDate?.(day)}
                className="relative h-[35px] flex items-center justify-center mx-auto w-[35px] rounded-[12px] transition-all"
                style={
                  isSelected
                    ? {
                        background: 'var(--accent-purple)',
                        color: 'white',
                        fontWeight: 'bold',
                        boxShadow: '0 4px 10px rgba(205,191,227,0.6)',
                      }
                    : {}
                }
              >
                {day}
                {hasRecord && (
                  <span
                    className="absolute bottom-0.5 w-[5px] h-[5px] rounded-full bg-accent-pink"
                    style={{ left: '50%', transform: 'translateX(-50%)' }}
                  />
                )}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
