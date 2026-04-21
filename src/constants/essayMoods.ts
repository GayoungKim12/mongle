export const ESSAY_MOOD_IMAGE: Record<string, string> = {
  dawn:   '/images/essay/essay-dawn.jpg',
  rain:   '/images/essay/essay-rain.jpg',
  forest: '/images/essay/essay-forest.jpg',
  sea:    '/images/essay/essay-sea.jpg',
  cloud:  '/images/essay/essay-cloud.jpg',
  night:  '/images/essay/essay-night.jpg',
}

export function resolveEssayImage(mood?: string): string | undefined {
  if (!mood) return undefined
  return ESSAY_MOOD_IMAGE[mood]
}
