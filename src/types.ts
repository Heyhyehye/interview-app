export type AnswerMode = 'voice' | 'text'

export interface AudioClip {
  blob: Blob
  url: string // 미리듣기용 object URL (브라우저 메모리에만 존재)
  mimeType: string
  durationSec: number
}

export interface Answer {
  mode: AnswerMode
  /** 직접 입력한 글, 또는 음성을 받아 적은 글(수정 가능) */
  text: string
  audio?: AudioClip
  updatedAt: string
}

export interface ContactAnswer {
  wantsNotify: boolean | null
  contact: string
  kakaoChannelClicked: boolean
}

export type Answers = Record<string, Answer>
