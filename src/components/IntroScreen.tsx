import { config } from '../config'

interface Props {
  hasDraft: boolean
  onStart: () => void
  onResume: () => void
}

export function IntroScreen({ hasDraft, onStart, onResume }: Props) {
  return (
    <main className="screen intro">
      <div className="intro-badge">인터뷰</div>
      <h1>{config.title}</h1>
      <p className="lead">
        {config.subtitle}. 질문이 하나씩 나오고, 정답은 없어요.
        <br />
        최근 경험을 떠올리며 있는 그대로 적어 주시면 돼요.
      </p>

      <ul className="how">
        <li>
          <span className="how-icon" aria-hidden>✍️</span>
          <div>
            <strong>짧게 적어도 괜찮아요</strong>
            <p>떠오르는 대로 편하게 적어 주세요.</p>
          </div>
        </li>
        <li>
          <span className="how-icon" aria-hidden>⏱️</span>
          <div>
            <strong>약 {config.estimatedMinutes}분 정도 걸려요</strong>
            <p>답하기 어려운 질문은 건너뛰어도 괜찮아요.</p>
          </div>
        </li>
      </ul>

      <div className="privacy">
        <strong>🔒 개인 정보는 묻지 않아요</strong>
        <p>이름이나 연락처 없이 답할 수 있어요. 답변은 서비스 연구에만 쓰여요.</p>
      </div>

      <div className="intro-actions">
        {hasDraft && (
          <button className="btn primary block" onClick={onResume}>
            이어서 답하기
          </button>
        )}
        <button className={`btn block ${hasDraft ? 'ghost' : 'primary'}`} onClick={onStart}>
          {hasDraft ? '처음부터 다시 하기' : '시작하기'}
        </button>
      </div>
    </main>
  )
}
