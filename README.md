# 인터뷰 응답 웹페이지

질문이 하나씩 나오고, 응답자가 글로 편하게 답하는 인터뷰 페이지입니다.
현재는 프론트엔드만 있고, 제출 시 브라우저 콘솔에 결과가 찍힙니다 (DB 연결 전).

## 실행

```bash
npm install
npm run dev
```

## 폴더 구조

| 파일 | 역할 |
| --- | --- |
| `src/data/questions.ts` | **질문 목록** (섹션 → 단계). 문구 수정은 여기서 |
| `src/config.ts` | 페이지 제목, 예상 소요 시간, 카카오톡 채널 링크 |
| `src/lib/api.ts` | **DB 연결 지점** (`submitInterview` — 지금은 mock) |
| `src/lib/storage.ts` | 새로고침 대비 답변 임시 저장 |
| `src/components/AnswerInput.tsx` | 글 답변 입력칸 |
| `src/components/MediaBlock.tsx` | 질문에 붙는 사진/영상 |

## 사진·영상 추가하기

1. 파일을 `public/media/` 에 넣습니다. (예: `public/media/screen-a.png`)
2. `src/data/questions.ts` 에서 해당 질문의 `src` 를 채웁니다.
   - 6-1 화면 A/B 비교: `id: 'q6-1'` → `items: [{ label: '화면 A', src: 'media/screen-a.png' }, ...]`
   - 소개 영상: `public/media/intro.mp4` 에 이미 들어가 있음 (원본에서 이용자 화면 0:00~1:28만 잘라 H.264로 변환, 업체 화면 제외)

`src` 가 비어 있으면 "이미지 준비 중 / 영상 준비 중" 상자가 대신 보입니다.

## 질문 반영 규칙

- `[수정]` 항목은 **수정 후 문구만** 사용 (취소선 문구 제외)
- 가설(C1~C3), 수정·추가 사유, 진행자 지시문은 응답자에게 노출하지 않음
- 섹션 이름은 의도가 드러나지 않도록 중립적으로 변경
- 영상은 앞선 답변에 영향을 주지 않도록 6-5 이후에 노출 (원본 순서 유지)

## 제출 데이터 형태

```ts
{
  sessionId, startedAt, submittedAt, userAgent,
  answers: [{ questionId: 'q1-1', prompt, text }],
  contact: { wantsNotify: true | false | null, contact: '', kakaoChannelClicked: false }
}
```

`contact.wantsNotify` 로 6-6 실제 신청 여부(O/X)를 바로 집계할 수 있습니다.
