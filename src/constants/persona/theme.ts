import type { PersonaId } from '@/store/emotionStore'

export const PERSONA_THEME: Record<PersonaId, { name: string; tagline: string }> = {
  mom:            { name: '엄마',        tagline: '세상에서 가장 네 편' },
  dad:            { name: '아빠',        tagline: '묵직하고 든든한 한마디' },
  friend_empathy: { name: '공감 친구',   tagline: '완전히 이해해, 나라도 그랬을 거야' },
  friend_bright:  { name: '유쾌한 친구', tagline: '같이 있어줄게, 조금씩 괜찮아질 거야' },
  friend_honest:  { name: '솔직한 친구', tagline: '포장 없이, 진심으로' },
  friend_thinker: { name: '분석 친구',   tagline: '차분하게 같이 생각해보자' },
  dog:            { name: '반려견',      tagline: '그냥 여기 있을게, 항상 네 편' },
  mbti_nf:        { name: '',            tagline: '' },
  mbti_nt:        { name: '',            tagline: '' },
  mbti_sf:        { name: '',            tagline: '' },
  mbti_st:        { name: '',            tagline: '' },
}
