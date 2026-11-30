import { useCallback, useEffect, useState } from 'react'
import { flatSteps } from './data/questions'
import type { Answers, ContactAnswer } from './types'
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
  const [submitting, setSubmitting] = useState(false)

  const step = flatSteps[index]

  // 새로고침해도 이어서 답할 수 있게 임시 저장
  useEffect(() => {
    if (screen !== 'question') return
    saveDraft({ sessionId, startedAt, index, answers, contact })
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
    if (inMemory) return setScreen('question') // '처음으로'에서 돌아온 경우
    if (!draft) return start()
    setAnswers(draft.answers)
    setContact(draft.contact ?? emptyContact)
    setIndex(Math.min(draft.index, flatSteps.length - 1))
    setScreen('question')
  }

  const updateAnswer = useCallback(
    (text: string) => {
      setAnswers((prev) => ({ ...prev, [step.id]: { text, updatedAt: new Date().toISOString() } }))
    },
    [step.id],
  )

  const next = async () => {
    if (index < flatSteps.length - 1) {
      setIndex(index + 1)
      return
    }
    setSubmitting(true)
    try {
      await submitInterview(buildPayload(sessionId, startedAt, answers, contact))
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
      submitting={submitting}
      onAnswerChange={updateAnswer}
      onContactChange={(patch) => setContact((c) => ({ ...c, ...patch }))}
      onPrev={() => setIndex((i) => Math.max(0, i - 1))}
      onNext={next}
      onExit={() => setScreen('intro')}
    />
  )
}
