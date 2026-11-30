import type { Answers, ContactAnswer } from '../types'

// 새로고침해도 이어서 답할 수 있도록 '글' 답변만 브라우저에 임시 저장합니다.
// 음성 파일은 저장하지 않습니다.
const KEY = 'interview-draft-v1'

export interface Draft {
  sessionId: string
  startedAt: string
  index: number
  answers: Record<string, Omit<Answers[string], 'audio'> & { hadAudio?: boolean }>
  contact: ContactAnswer
}

export function loadDraft(): Draft | null {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as Draft) : null
  } catch {
    return null
  }
}

export function saveDraft(draft: Draft) {
  try {
    localStorage.setItem(KEY, JSON.stringify(draft))
  } catch {
    /* 저장 불가 환경(시크릿 모드 등)은 무시 */
  }
}

export function clearDraft() {
  try {
    localStorage.removeItem(KEY)
  } catch {
    /* ignore */
  }
}

export function newSessionId() {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `s-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}
