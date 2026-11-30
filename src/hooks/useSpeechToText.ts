import { useCallback, useEffect, useRef, useState } from 'react'

/* 브라우저 내장 음성 인식(Web Speech API). Chrome·Edge·Safari 일부에서 동작합니다.
 * 지원되지 않는 브라우저에서는 녹음만 되고, 받아쓰기는 나중에 서버에서 처리하면 됩니다. */

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyRecognition = any

function getRecognitionCtor(): (new () => AnyRecognition) | null {
  if (typeof window === 'undefined') return null
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const w = window as any
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null
}

export function useSpeechToText(onFinal: (text: string) => void) {
  const Ctor = getRecognitionCtor()
  const supported = !!Ctor
  const [listening, setListening] = useState(false)
  const [interim, setInterim] = useState('')
  const recRef = useRef<AnyRecognition>(null)
  const wantRef = useRef(false)
  const onFinalRef = useRef(onFinal)
  onFinalRef.current = onFinal

  const start = useCallback(() => {
    if (!Ctor) return
    wantRef.current = true
    const rec = new Ctor()
    rec.lang = 'ko-KR'
    rec.continuous = true
    rec.interimResults = true
    rec.onresult = (e: AnyRecognition) => {
      let interimText = ''
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i]
        if (r.isFinal) onFinalRef.current(r[0].transcript.trim())
        else interimText += r[0].transcript
      }
      setInterim(interimText)
    }
    rec.onerror = (e: AnyRecognition) => {
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') wantRef.current = false
    }
    rec.onend = () => {
      // 말을 잠시 멈추면 자동 종료되므로, 녹음 중이면 다시 시작
      if (wantRef.current) {
        try {
          rec.start()
          return
        } catch {
          /* ignore */
        }
      }
      setListening(false)
      setInterim('')
    }
    try {
      rec.start()
      recRef.current = rec
      setListening(true)
    } catch {
      wantRef.current = false
    }
  }, [Ctor])

  const stop = useCallback(() => {
    wantRef.current = false
    recRef.current?.stop()
  }, [])

  useEffect(() => () => {
    wantRef.current = false
    recRef.current?.abort?.()
  }, [])

  return { supported, listening, interim, start, stop }
}
