import { useEffect, useRef, useState } from 'react'
import type { FlatStep } from '../data/questions'
import { sections } from '../data/questions'
import type { Answer, AnswerMode, ContactAnswer } from '../types'
import { AnswerInput } from './AnswerInput'
import { ContactStep } from './ContactStep'
import { MediaBlock } from './MediaBlock'

interface Props {
  step: FlatStep
  index: number
  total: number
  answer: Answer | undefined
  contact: ContactAnswer
  preferredMode: AnswerMode
  submitting: boolean
  onAnswerChange: (patch: Partial<Answer>) => void
  onModeChange: (mode: AnswerMode) => void
  onContactChange: (patch: Partial<ContactAnswer>) => void
  onPrev: () => void
  onNext: () => void
  onExit: () => void
}

export function QuestionScreen(props: Props) {
  const { step, index, total, answer, contact, preferredMode, submitting } = props
  const [showContext, setShowContext] = useState(false)
  const topRef = useRef<HTMLDivElement>(null)
  const isLast = index === total - 1
  const mode = answer?.mode ?? preferredMode

  useEffect(() => {
    setShowContext(false)
    topRef.current?.scrollIntoView({ block: 'start' })
  }, [step.id])

  const hasAnswer =
    step.kind === 'contact' ? contact.wantsNotify !== null : !!(answer?.text.trim() || answer?.audio)

  const nextLabel = submitting ? '보내는 중…' : isLast ? '제출하기' : hasAnswer ? '다음' : '건너뛰기'

  return (
    <main className="screen question" ref={topRef}>
      <header className="q-header">
        <div className="q-header-row">
          <button className="link" onClick={props.onExit}>
            ← 처음으로
          </button>
          <span className="counter">
            {index + 1} / {total}
          </span>
        </div>
        <div className="progress" aria-hidden>
          <div className="progress-bar" style={{ width: `${((index + 1) / total) * 100}%` }} />
        </div>
        <div className="section-chips">
          {sections.map((s, i) => (
            <span
              key={s.id}
              className={`chip ${i === step.sectionIndex ? 'current' : i < step.sectionIndex ? 'done' : ''}`}
              title={s.title}
            />
          ))}
          <span className="section-title">{step.sectionTitle}</span>
        </div>
      </header>

      <section className="q-body" key={step.id}>
        {step.context && (
          <div className={`context ${showContext ? 'open' : ''}`}>
            <button className="context-toggle" onClick={() => setShowContext((v) => !v)}>
              {showContext ? '큰 질문 접기' : '큰 질문 보기'}
            </button>
            {showContext && <p>{step.context}</p>}
          </div>
        )}

        <h2 className="prompt">{step.prompt}</h2>
        {step.hint && <p className="hint">{step.hint}</p>}

        {step.media && <MediaBlock media={step.media} />}

        {step.kind === 'contact' ? (
          <ContactStep value={contact} onChange={props.onContactChange} />
        ) : (
          <AnswerInput
            value={answer}
            mode={mode}
            onModeChange={props.onModeChange}
            onChange={props.onAnswerChange}
          />
        )}
      </section>

      <footer className="q-footer">
        <button className="btn ghost" onClick={props.onPrev} disabled={index === 0 || submitting}>
          이전
        </button>
        <button
          className={`btn ${hasAnswer || isLast ? 'primary' : 'secondary'}`}
          onClick={props.onNext}
          disabled={submitting}
        >
          {nextLabel}
        </button>
      </footer>
    </main>
  )
}
