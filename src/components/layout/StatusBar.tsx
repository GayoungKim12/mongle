import { IconSignal, IconBattery } from '@/components/ui/Icons'

export default function StatusBar() {
  const now     = new Date()
  const hours   = now.getHours().toString().padStart(2, '0')
  const minutes = now.getMinutes().toString().padStart(2, '0')

  return (
    <div className="flex justify-between items-center px-6 pt-4 pb-0 text-[13px] text-text-sub">
      <span className="font-medium tabular-nums">{hours}:{minutes}</span>
      <span className="flex items-center gap-1.5">
        <IconSignal size={16} className="text-text-sub" />
        <IconBattery size={22} className="text-text-sub" />
      </span>
    </div>
  )
}
