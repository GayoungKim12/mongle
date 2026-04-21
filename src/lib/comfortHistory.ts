const STORAGE_KEY = 'mongle_comfort_history'
const MAX_RECORDS = 30

export interface ComfortRecord {
  id: string
  date: string
  personaName: string
  emotionTags: string[]
  essayTitle: string
  essayBody: string
  message: string
}

export function saveComfortRecord(record: Omit<ComfortRecord, 'id' | 'date'>): void {
  const all = getAllRecords()
  const next: ComfortRecord = {
    ...record,
    id: Date.now().toString(),
    date: new Date().toISOString().slice(0, 10),
  }
  const trimmed = [next, ...all].slice(0, MAX_RECORDS)
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed))
  } catch {
    // localStorage 용량 초과 시 무시
  }
}

export function getAllRecords(): ComfortRecord[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
  } catch {
    return []
  }
}

export function clearHistory(): void {
  localStorage.removeItem(STORAGE_KEY)
}
