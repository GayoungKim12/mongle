export const EMOTION_COLOR_MAP: [string, string][] = [
  ['슬픔',   'rgba(181, 203, 232, 0.15)'],
  ['외로움',  'rgba(181, 203, 232, 0.15)'],
  ['불안',   'rgba(205, 191, 227, 0.18)'],
  ['걱정',   'rgba(205, 191, 227, 0.18)'],
  ['기쁨',   'rgba(236, 174, 187, 0.15)'],
  ['안도',   'rgba(236, 174, 187, 0.15)'],
  ['분노',   'rgba(180, 160, 220, 0.15)'],
  ['답답',   'rgba(180, 160, 220, 0.15)'],
  ['지침',   'rgba(200, 210, 230, 0.13)'],
  ['피로',   'rgba(200, 210, 230, 0.13)'],
]

export const DEFAULT_EMOTION_COLOR = 'rgba(236, 174, 187, 0.08)'

export function resolveEmotionColor(tags: { label: string; highlight: boolean }[]): string {
  const highlighted = tags.find(t => t.highlight)
  if (!highlighted) return DEFAULT_EMOTION_COLOR
  const keyword = highlighted.label.replace('#', '')
  return EMOTION_COLOR_MAP.find(([k]) => keyword.includes(k))?.[1] ?? DEFAULT_EMOTION_COLOR
}
