import type { ContactAnswer } from '../types'
import { config } from '../config'

interface Props {
  value: ContactAnswer
  onChange: (patch: Partial<ContactAnswer>) => void
}

export function ContactStep({ value, onChange }: Props) {
  return (
    <div className="contact">
      <div className="choice-row">
        <button
          className={`choice ${value.wantsNotify === true ? 'selected' : ''}`}
          onClick={() => onChange({ wantsNotify: true })}
        >
          네, 알려 주세요
        </button>
        <button
          className={`choice ${value.wantsNotify === false ? 'selected' : ''}`}
          onClick={() => onChange({ wantsNotify: false, contact: '' })}
        >
          괜찮아요
        </button>
      </div>

      {value.wantsNotify && (
        <div className="contact-fields">
          {config.kakaoChannelUrl && (
            <a
              className="btn kakao"
              href={config.kakaoChannelUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => onChange({ kakaoChannelClicked: true })}
            >
              카카오톡 채널 추가하기
            </a>
          )}
          <label className="field">
            <span>연락처 (휴대폰 번호 또는 이메일)</span>
            <input
              type="text"
              inputMode="email"
              autoComplete="email"
              placeholder="010-0000-0000 또는 name@email.com"
              value={value.contact}
              onChange={(e) => onChange({ contact: e.target.value })}
            />
          </label>
          <p className="fine">남겨 주신 연락처는 출시 소식을 알려 드리는 데에만 사용돼요.</p>
        </div>
      )}
    </div>
  )
}
