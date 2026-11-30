export function DoneScreen() {
  return (
    <main className="screen done">
      <div className="done-mark" aria-hidden>✓</div>
      <h1>소중한 이야기 감사합니다</h1>
      <p className="lead">
        답변이 잘 전달되었어요.
        <br />
        녹음된 음성은 수합 후 바로 삭제됩니다.
      </p>
      <p className="fine">이 창은 닫으셔도 됩니다.</p>
    </main>
  )
}
