# 인터뷰 응답 웹페이지

질문이 하나씩 나오고, 응답자가 **말(음성)** 또는 **글**로 편하게 답하는 인터뷰 페이지입니다.
현재는 프론트엔드만 있고, 제출 시 브라우저 콘솔에 결과가 찍힙니다 (DB 연결 전).

## 실행

```bash
npm install
npm run dev
```

> 마이크 녹음은 **HTTPS 또는 localhost** 에서만 동작합니다. 배포 시 HTTPS 주소를 사용하세요.

## 폴더 구조

| 파일 | 역할 |
| --- | --- |
| `src/data/questions.ts` | **질문 목록** (섹션 → 단계). 문구 수정은 여기서 |
| `src/config.ts` | 페이지 제목, 예상 소요 시간, 카카오톡 채널 링크 |
| `src/lib/api.ts` | **DB 연결 지점** (`submitInterview`, `uploadAudio` — 지금은 mock) |
| `src/lib/storage.ts` | 새로고침 대비 글 답변 임시 저장 (음성은 저장 안 함) |
| `src/components/AnswerInput.tsx` | 말로/글로 답하기 (녹음 + 브라우저 받아쓰기) |
| `src/components/MediaBlock.tsx` | 질문에 붙는 사진/영상 |

## 사진·영상 추가하기

1. 파일을 `public/media/` 에 넣습니다. (예: `public/media/screen-a.png`, `public/media/intro.mp4`)
2. `src/data/questions.ts` 에서 해당 질문의 `src` 를 채웁니다.
   - 6-1 화면 A/B 비교: `id: 'q6-1'` → `items: [{ label: '화면 A', src: '/media/screen-a.png' }, ...]`
   - 소개 영상(0:00~1:30 구간만 편집한 파일): `id: 'video-reaction'` → `src: '/media/intro.mp4'`

`src` 가 비어 있으면 "이미지 준비 중 / 영상 준비 중" 상자가 대신 보입니다.

## 질문 반영 규칙

- `[수정]` 항목은 **수정 후 문구만** 사용 (취소선 문구 제외)
- 가설(C1~C3), 수정·추가 사유, 진행자 지시문은 응답자에게 노출하지 않음
- 섹션 이름은 의도가 드러나지 않도록 중립적으로 변경
- 영상은 앞선 답변에 영향을 주지 않도록 6-5 이후에 노출 (원본 순서 유지)

## 음성 처리 (DB 연결 시 권장 흐름)

1. 녹음 파일은 제출 전까지 **브라우저 메모리에만** 존재 (새로고침하면 사라짐)
2. 제출 시 `uploadAudio` 로 업로드 → 서버에서 텍스트 변환(STT)
3. 변환 직후 **원본 음성 즉시 삭제** — 응답자에게 이렇게 안내하고 있으므로 꼭 지켜 주세요
4. 텍스트만 DB에 저장

Chrome·Edge 등에서는 녹음하는 동안 브라우저가 실시간으로 받아 적어 주고, 응답자가 그 내용을 고칠 수 있습니다.
지원하지 않는 브라우저(일부 Safari 등)에서는 녹음만 되므로 서버 STT가 필요합니다.

## 제출 데이터 형태

```ts
{
  sessionId, startedAt, submittedAt, userAgent,
  answers: [{ questionId: 'q1-1', prompt, mode: 'voice' | 'text', text, audioDurationSec? }],
  contact: { wantsNotify: true | false | null, contact: '', kakaoChannelClicked: false }
}
```

`contact.wantsNotify` 로 6-6 실제 신청 여부(O/X)를 바로 집계할 수 있습니다.
