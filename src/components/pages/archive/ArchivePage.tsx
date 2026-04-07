'use client'

import StatusBar from '@/components/layout/StatusBar'
import Calendar from '@/components/pages/archive/Calendar'
import TodoList from '@/components/pages/archive/TodoList'
import CloudLayer from '@/components/ui/CloudLayer'

export default function ArchivePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <StatusBar />

      <main className="flex-1 overflow-y-auto no-scrollbar px-5 pt-4 pb-[90px]">
        <Calendar recordedDates={[21, 22]} selectedDate={24} />

        <h3 className="font-cute text-[17px] flex items-center gap-1 text-text-main mb-3">
          ☁️ 4월 24일의 마음 요약
        </h3>

        <CloudLayer className="px-7 py-6">
          <div
            className="pl-4 mb-5 text-[14px] leading-[1.6] text-text-sub"
            style={{ borderLeft: '4px solid var(--accent-blue)' }}
          >
            <p>
              회사에서 진행한 프로젝트 피드백 때문에 속상했던 날.
              노력한 만큼 인정받지 못한 것 같아 무기력함을 느꼈다.
            </p>
          </div>

          <TodoList />
        </CloudLayer>
      </main>
    </div>
  )
}
