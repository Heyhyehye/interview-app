export interface Answer {
  text: string
  updatedAt: string
}

export interface ContactAnswer {
  wantsNotify: boolean | null
  contact: string
  kakaoChannelClicked: boolean
}

export type Answers = Record<string, Answer>
