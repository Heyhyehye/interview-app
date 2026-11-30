import type { Answers, ContactAnswer } from '../types'
import { flatSteps } from '../data/questions'

/**
 * ⚠️ DB 연결 전 임시 구현입니다.
 * 나중에 Supabase / Firebase / 자체 API 등으로 교체하세요.
 */

export interface SubmitPayload {
  sessionId: string
  startedAt: string
  submittedAt: string
  userAgent: string
  answers: {
    questionId: string
    prompt: string
    text: string
  }[]
  contact: ContactAnswer
}

export function buildPayload(
  sessionId: string,
  startedAt: string,
  answers: Answers,
  contact: ContactAnswer,
): SubmitPayload {
  return {
    sessionId,
    startedAt,
    submittedAt: new Date().toISOString(),
    userAgent: navigator.userAgent,
    answers: flatSteps
      .filter((s) => s.kind === 'answer')
      .map((s) => {
        const a = answers[s.id]
        return {
          questionId: s.id,
          prompt: s.prompt,
          text: a?.text ?? '',
        }
      }),
    contact,
  }
}

/** TODO: 응답 저장 */
export async function submitInterview(payload: SubmitPayload): Promise<void> {
  console.info('[mock] submitInterview', payload)
  await new Promise((r) => setTimeout(r, 800))
}
