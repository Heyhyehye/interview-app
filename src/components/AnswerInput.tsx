interface Props {
  value: string
  onChange: (text: string) => void
}

/** 글 답변 입력칸 */
export function AnswerInput({ value, onChange }: Props) {
  return (
    <div className="answer">
      <textarea
        className="textarea"
        placeholder="생각나는 대로 편하게 적어 주세요."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={6}
      />
    </div>
  )
}
