import type { Answers, ContactAnswer } from '../types'
import { flatSteps } from '../data/questions'

/**
 * ⚠️ DB 연결 전 임시 구현입니다.
 * 나중에 Supabase / Firebase / 자체 API 등으로 교체하세요.
 *
 * 권장 흐름
 *  1) 음성 파일 업로드 → 서버에서 텍스트 변환(STT)
 *  2) 변환이 끝나면 음성 파일 즉시 삭제 (안내 문구와 동일하게!)
 *  3) 텍스트 답변만 DB에 저장
 */

export interface SubmitPayload {
  sessionId: string
  startedAt: string
  submittedAt: string
  userAgent: string
  answers: {
    questionId: string
    prompt: string
    mode: 'voice' | 'text'
    text: string
    audioDurationSec?: number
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
          mode: a?.mode ?? 'text',
          text: a?.text ?? '',
          audioDurationSec: a?.audio?.durationSec,
        }
      }),
    contact,
  }
}

/** TODO: 음성 파일 업로드 (업로드 → STT → 원본 삭제는 서버에서) */
export async function uploadAudio(sessionId: string, questionId: string, blob: Blob): Promise<void> {
  console.info('[mock] uploadAudio', { sessionId, questionId, size: blob.size, type: blob.type })
}

/** TODO: 응답 저장 */
export async function submitInterview(payload: SubmitPayload, answers: Answers): Promise<void> {
  for (const [questionId, a] of Object.entries(answers)) {
    if (a.audio) await uploadAudio(payload.sessionId, questionId, a.audio.blob)
  }
  console.info('[mock] submitInterview', payload)
  await new Promise((r) => setTimeout(r, 800))
}
