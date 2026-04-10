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
  setPersona:           (persona: PersonaId)        => void
  setPersonaCategory:   (category: PersonaCategory) => void
  setJournalText:       (text: string)              => void
  setCustomPersonaText: (text: string)              => void
  reset:                ()                          => void
}

export const useEmotionStore = create<EmotionState>((set) => ({
  persona:           'mom',
  personaCategory:   'family',
  journalText:       '',
  customPersonaText: '',

  setPersona:           (persona)           => set({ persona }),
  setPersonaCategory:   (personaCategory)   => set({ personaCategory }),
  setJournalText:       (journalText)       => set({ journalText }),
  setCustomPersonaText: (customPersonaText) => set({ customPersonaText }),
  reset:                ()                  => set({ persona: 'mom', personaCategory: 'family', journalText: '', customPersonaText: '' }),
}))
