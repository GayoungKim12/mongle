'use client'

export default function LoadingShimmer() {
  return (
    <div className="animate-pulse">
      {/* AiMessage shimmer */}
      <div className="flex gap-3 items-start mt-2 mb-6">
        <div
          className="w-12 h-12 rounded-full flex-shrink-0"
          style={{ background: 'rgba(236,174,187,0.25)' }}
        />
        <div className="flex-1 glass rounded-cloud p-5">
          <div className="h-3 rounded-full mb-2.5 w-3/4" style={{ background: 'rgba(205,191,227,0.35)' }} />
          <div className="h-3 rounded-full mb-2.5"       style={{ background: 'rgba(205,191,227,0.25)' }} />
          <div className="h-3 rounded-full w-1/2"        style={{ background: 'rgba(205,191,227,0.25)' }} />
        </div>
      </div>

      {/* EmotionTags shimmer */}
      <div className="mb-6">
        <div className="h-4 w-28 rounded-full mb-3" style={{ background: 'rgba(205,191,227,0.3)' }} />
        <div className="flex gap-2">
          {[72, 100, 84, 68].map((w, i) => (
            <div
              key={i}
              className="h-8 rounded-[20px]"
              style={{ width: w, background: 'rgba(205,191,227,0.25)' }}
            />
          ))}
        </div>
      </div>

      {/* EssayCard shimmer */}
      <div className="rounded-essay p-6 mb-5 glass">
        <div className="h-5 w-2/3 rounded-full mb-4" style={{ background: 'rgba(205,191,227,0.3)' }} />
        <div className="h-3 rounded-full mb-2"       style={{ background: 'rgba(205,191,227,0.2)' }} />
        <div className="h-3 rounded-full mb-2 w-5/6" style={{ background: 'rgba(205,191,227,0.2)' }} />
        <div className="h-3 rounded-full w-4/6"      style={{ background: 'rgba(205,191,227,0.2)' }} />
      </div>

      {/* MediaSection shimmer × 2 (음악, 영상) */}
      {[0, 1].map((s) => (
        <div key={s} className="mb-5">
          <div className="h-4 w-36 rounded-full mb-3" style={{ background: 'rgba(205,191,227,0.3)' }} />
          <div className="flex gap-3">
            {[0, 1].map((c) => (
              <div key={c} className="flex-1 min-w-[145px] rounded-media p-3 glass">
                <div className="h-[80px] rounded-[12px] mb-2.5" style={{ background: 'rgba(205,191,227,0.25)' }} />
                <div className="h-3 rounded-full mb-1.5 w-3/4"  style={{ background: 'rgba(205,191,227,0.3)' }} />
                <div className="h-2.5 rounded-full w-1/2"       style={{ background: 'rgba(236,174,187,0.3)' }} />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
