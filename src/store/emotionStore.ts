import { create } from 'zustand'

export type PersonaCategory = 'family' | 'friend' | 'pet'

export type PersonaId =
  | 'mom' | 'dad'
  | 'friend_empathy' | 'friend_bright' | 'friend_honest' | 'friend_thinker'
  | 'mbti_nf' | 'mbti_nt' | 'mbti_sf' | 'mbti_st'
  | 'dog'

interface EmotionState {
  persona:           PersonaId
  personaCategory:   PersonaCategory
  journalText:       string
  customPersonaText: string
  isCustomPersona:   boolean
  setPersona:           (persona: PersonaId)        => void
  setPersonaCategory:   (category: PersonaCategory) => void
  setJournalText:       (text: string)              => void
  setCustomPersonaText: (text: string)              => void
  setIsCustomPersona:   (v: boolean)                => void
  reset:                ()                          => void
}

export const useEmotionStore = create<EmotionState>((set) => ({
  persona:           'mom',
  personaCategory:   'family',
  journalText:       '',
  customPersonaText: '',
  isCustomPersona:   false,

  setPersona:           (persona)           => set({ persona }),
  setPersonaCategory:   (personaCategory)   => set({ personaCategory }),
  setJournalText:       (journalText)       => set({ journalText }),
  setCustomPersonaText: (customPersonaText) => set({ customPersonaText }),
  setIsCustomPersona:   (isCustomPersona)   => set({ isCustomPersona }),
  reset:                ()                  => set({ persona: 'mom', personaCategory: 'family', journalText: '', customPersonaText: '', isCustomPersona: false }),
}))
