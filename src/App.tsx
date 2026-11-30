import { useCallback, useEffect, useState } from 'react'
import { flatSteps } from './data/questions'
import type { Answer, AnswerMode, Answers, ContactAnswer } from './types'
import { IntroScreen } from './components/IntroScreen'
import { QuestionScreen } from './components/QuestionScreen'
import { DoneScreen } from './components/DoneScreen'
import { clearDraft, loadDraft, newSessionId, saveDraft } from './lib/storage'
import { buildPayload, submitInterview } from './lib/api'

type Screen = 'intro' | 'question' | 'done'

const emptyContact: ContactAnswer = { wantsNotify: null, contact: '', kakaoChannelClicked: false }

export default function App() {
  const [draft] = useState(loadDraft)
  const [screen, setScreen] = useState<Screen>('intro')
  const [sessionId, setSessionId] = useState(() => draft?.sessionId ?? newSessionId())
  const [startedAt, setStartedAt] = useState(() => draft?.startedAt ?? new Date().toISOString())
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Answers>({})
  const [contact, setContact] = useState<ContactAnswer>(emptyContact)
  const [preferredMode, setPreferredMode] = useState<AnswerMode>('voice')
  const [submitting, setSubmitting] = useState(false)

  const step = flatSteps[index]

  // 글 답변만 임시 저장 (음성 파일은 저장하지 않음)
  useEffect(() => {
    if (screen !== 'question') return
    const textOnly: NonNullable<ReturnType<typeof loadDraft>>['answers'] = {}
    for (const [id, a] of Object.entries(answers)) {
      textOnly[id] = { mode: a.mode, text: a.text, updatedAt: a.updatedAt, hadAudio: !!a.audio }
    }
    saveDraft({ sessionId, startedAt, index, answers: textOnly, contact })
  }, [screen, sessionId, startedAt, index, answers, contact])

  const start = () => {
    clearDraft()
    setSessionId(newSessionId())
    setStartedAt(new Date().toISOString())
    setAnswers({})
    setContact(emptyContact)
    setIndex(0)
    setScreen('question')
  }

  const inMemory = Object.keys(answers).length > 0 || contact.wantsNotify !== null

  const resume = () => {
    if (inMemory) return setScreen('question') // '처음으로'에서 돌아온 경우 (음성도 유지)
    if (!draft) return start()
    setAnswers(Object.fromEntries(Object.entries(draft.answers).map(([id, a]) => [id, { mode: a.mode, text: a.text, updatedAt: a.updatedAt }])))
    setContact(draft.contact ?? emptyContact)
    setIndex(Math.min(draft.index, flatSteps.length - 1))
    setScreen('question')
  }

  const updateAnswer = useCallback(
    (patch: Partial<Answer>) => {
      const id = step.id
      setAnswers((prev) => {
        const base: Answer = prev[id] ?? { mode: preferredMode, text: '', updatedAt: '' }
        return { ...prev, [id]: { ...base, ...patch, updatedAt: new Date().toISOString() } }
      })
    },
    [step.id, preferredMode],
  )

  const changeMode = (mode: AnswerMode) => {
    setPreferredMode(mode)
    updateAnswer({ mode })
  }

  const next = async () => {
    if (index < flatSteps.length - 1) {
      setIndex(index + 1)
      return
    }
    setSubmitting(true)
    try {
      await submitInterview(buildPayload(sessionId, startedAt, answers, contact), answers)
      // 제출 후 브라우저 메모리의 음성도 즉시 정리
      Object.values(answers).forEach((a) => a.audio && URL.revokeObjectURL(a.audio.url))
      setAnswers({})
      clearDraft()
      setScreen('done')
    } catch (e) {
      console.error(e)
      alert('전송 중 문제가 생겼어요. 잠시 후 다시 눌러 주세요.')
    } finally {
      setSubmitting(false)
    }
  }

  if (screen === 'intro') {
    return <IntroScreen hasDraft={inMemory || (!!draft && Object.keys(draft.answers).length > 0)} onStart={start} onResume={resume} />
  }
  if (screen === 'done') return <DoneScreen />

  return (
    <QuestionScreen
      step={step}
      index={index}
      total={flatSteps.length}
      answer={answers[step.id]}
      contact={contact}
      preferredMode={preferredMode}
      submitting={submitting}
      onAnswerChange={updateAnswer}
      onModeChange={changeMode}
      onContactChange={(patch) => setContact((c) => ({ ...c, ...patch }))}
      onPrev={() => setIndex((i) => Math.max(0, i - 1))}
      onNext={next}
      onExit={() => setScreen('intro')}
    />
  )
}
