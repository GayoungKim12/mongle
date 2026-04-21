import type { ComponentType } from 'react'
import type { PersonaId } from '@/store/emotionStore'
import {
  PersonaMom,
  PersonaDad,
  PersonaDog,
  PersonaFriendEmpathy,
  PersonaFriendBright,
  PersonaFriendHonest,
  PersonaFriendThinker,
} from '@/components/ui/Icons'

export const PERSONA_SVG: Partial<Record<PersonaId, ComponentType<{ size?: number }>>> = {
  mom:            PersonaMom,
  dad:            PersonaDad,
  friend_empathy: PersonaFriendEmpathy,
  friend_bright:  PersonaFriendBright,
  friend_honest:  PersonaFriendHonest,
  friend_thinker: PersonaFriendThinker,
  dog:            PersonaDog,
}
