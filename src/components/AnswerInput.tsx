import { useEffect, useRef } from 'react'
import type { Answer, AnswerMode, AudioClip } from '../types'
import { useRecorder } from '../hooks/useRecorder'
import { useSpeechToText } from '../hooks/useSpeechToText'

interface Props {
  value: Answer | undefined
  mode: AnswerMode
  onModeChange: (mode: AnswerMode) => void
  onChange: (patch: Partial<Answer>) => void
}

function fmt(sec: number) {
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

export function AnswerInput({ value, mode, onModeChange, onChange }: Props) {
  const text = value?.text ?? ''
  const textRef = useRef(text)
  textRef.current = text

  const stt = useSpeechToText((chunk) => {
    if (!chunk) return
    const prev = textRef.current
    onChange({ text: prev ? `${prev} ${chunk}` : chunk })
  })

  const recorder = useRecorder((clip: AudioClip) => {
    if (value?.audio) URL.revokeObjectURL(value.audio.url)
    onChange({ audio: clip, mode: 'voice' })
  })

  const recording = recorder.status === 'recording'

  // 다른 질문으로 넘어가면 녹음 중지
  useEffect(() => () => stt.stop(), []) // eslint-disable-line react-hooks/exhaustive-deps

  const startRecording = async () => {
    if (value?.audio) {
      if (!confirm('이전 녹음을 지우고 다시 녹음할까요?')) return
      URL.revokeObjectURL(value.audio.url)
      onChange({ audio: undefined, text: '' })
      textRef.current = ''
    }
    const ok = await recorder.start()
    if (ok && stt.supported) stt.start()
  }

  const stopRecording = () => {
    recorder.stop()
    stt.stop()
  }

  const deleteRecording = () => {
    if (!value?.audio) return
    if (!confirm('녹음과 받아 적은 내용을 삭제할까요?')) return
    URL.revokeObjectURL(value.audio.url)
    onChange({ audio: undefined, text: '' })
  }

  return (
    <div className="answer">
      <div className="segmented" role="tablist" aria-label="답변 방식">
        <button
          role="tab"
          aria-selected={mode === 'voice'}
          className={mode === 'voice' ? 'active' : ''}
          onClick={() => onModeChange('voice')}
          disabled={recording}
        >
          <MicIcon /> 말로 답하기
        </button>
        <button
          role="tab"
          aria-selected={mode === 'text'}
          className={mode === 'text' ? 'active' : ''}
          onClick={() => onModeChange('text')}
          disabled={recording}
        >
          <KeyboardIcon /> 글로 답하기
        </button>
      </div>

      {mode === 'text' ? (
        <textarea
          className="textarea"
          placeholder="생각나는 대로 편하게 적어 주세요."
          value={text}
          onChange={(e) => onChange({ text: e.target.value, mode: 'text' })}
          rows={6}
        />
      ) : (
        <div className="voice">
          {recorder.status === 'unsupported' && (
            <p className="notice warn">이 브라우저에서는 녹음을 지원하지 않아요. 글로 답해 주세요.</p>
          )}
          {recorder.status === 'denied' && (
            <p className="notice warn">
              마이크 권한이 필요해요. 브라우저 주소창 옆 설정에서 마이크를 허용한 뒤 다시 눌러 주세요.
            </p>
          )}

          {!value?.audio || recording ? (
            <div className="recorder">
              <button
                className={`mic-btn ${recording ? 'recording' : ''}`}
                onClick={recording ? stopRecording : startRecording}
                disabled={recorder.status === 'unsupported' || recorder.status === 'requesting'}
                aria-label={recording ? '녹음 멈추기' : '녹음 시작'}
              >
                {recording ? <StopIcon /> : <MicIcon size={34} />}
              </button>
              <div className="recorder-label">
                {recording ? (
                  <>
                    <span className="rec-dot" /> 듣고 있어요 · {fmt(recorder.elapsed)}
                  </>
                ) : recorder.status === 'requesting' ? (
                  '마이크 연결 중…'
                ) : (
                  '버튼을 누르고 편하게 말씀해 주세요'
                )}
              </div>
              {recording && (text || stt.interim) && (
                <p className="live-transcript">
                  {text} <span className="interim">{stt.interim}</span>
                </p>
              )}
            </div>
          ) : (
            <div className="clip">
              <audio controls src={value.audio.url} />
              <div className="clip-actions">
                <button className="btn ghost small" onClick={startRecording}>
                  다시 녹음
                </button>
                <button className="btn ghost small danger" onClick={deleteRecording}>
                  삭제
                </button>
              </div>
            </div>
          )}

          {value?.audio && !recording && (
            <label className="transcript-edit">
              <span>
                {stt.supported ? '받아 적은 내용 · 틀린 부분은 고쳐 주셔도 돼요' : '덧붙이고 싶은 말이 있다면 적어 주세요 (선택)'}
              </span>
              <textarea
                className="textarea"
                value={text}
                onChange={(e) => onChange({ text: e.target.value })}
                rows={4}
              />
            </label>
          )}
        </div>
      )}
    </div>
  )
}

function MicIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="9" y="2" width="6" height="12" rx="3" />
      <path d="M5 10a7 7 0 0 0 14 0M12 17v5M8 22h8" />
    </svg>
  )
}

function KeyboardIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M6 13h.01M18 13h.01M8 16h8" />
    </svg>
  )
}

function StopIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden>
      <rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" />
    </svg>
  )
}
