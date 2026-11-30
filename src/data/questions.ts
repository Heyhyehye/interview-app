// 인터뷰 질문 데이터
// - 원본 수합본의 [수정] 항목은 '수정 후' 문구만 사용합니다.
// - 가설(C1~C3), 수정/추가 사유, 진행자용 지시문은 응답자에게 보이지 않도록 제외했습니다.
// - 사진/영상이 필요한 단계는 media 필드에 자리만 잡아 두었습니다. src 를 채우면 바로 표시됩니다.

export type MediaImage = { label: string; src?: string; alt?: string }

export type Media =
  | { type: 'images'; items: MediaImage[]; caption?: string }
  | { type: 'video'; src?: string; poster?: string; caption?: string }

export type StepKind = 'answer' | 'contact'

export interface Step {
  /** DB 저장 시 키로 쓰이는 고유 ID (예: 'q1-1') */
  id: string
  kind: StepKind
  /** 상위 질문 (원본 질문지 구조 기록용, 화면에는 표시하지 않음) */
  context?: string
  /** 응답자에게 보이는 질문 */
  prompt: string
  /** 질문 아래에 보이는 짧은 도움말 */
  hint?: string
  media?: Media
}

export interface Section {
  id: string
  /** 응답자에게 보이는 중립적인 섹션 이름 */
  title: string
  steps: Step[]
}

const Q1 =
  '평소 외출할 때 약속이나 일정을 어떤 방식으로 계획하시며, 가장 최근(신촌, 연희, 연남, 홍대 등에서) 예상치 못하게 2~3시간 이상 여유시간이 생겼던 날을 떠올려 말씀해 주세요.'
const Q2 = '그때(또는 최근 즉흥 외출 시) 할 일을 찾고 결정했던 과정을 순서대로 말씀해 주세요.'
const Q3 =
  '당일 활동을 고를 때 중요했던 조건과, 정보가 부족하거나 결정하기 어려웠을 때 어떻게 해결하셨는지 실제 사례로 설명해 주세요.'
const Q4 =
  '눈에 보이는 곳에 가는 대신, 최근 당일 예약 가능한 유료 체험(공방, 원데이클래스 등)이나 실내 액티비티(방탈출, 스크린야구 등)를 알아보거나 예약, 결제했던 경험을 말씀해 주세요.'
const Q5 = '비용(예산) 문제로 당일 여가활동 계획을 조정했던 경험과 할인 혜택에 대한 생각을 말씀해 주세요.'
const Q6 = '기존의 당일 체험 탐색, 예약 과정을 개선한 신규 서비스에 대해 의견을 말씀해 주세요.'

export const sections: Section[] = [
  {
    id: 'part1',
    title: '최근에 시간이 비었던 날',
    steps: [
      { id: 'q1', kind: 'answer', prompt: Q1 },
      {
        id: 'q1-1',
        kind: 'answer',
        context: Q1,
        prompt:
          '그날 언제, 어디에서, 몇 분/몇 시간 정도 시간이 비었고, 어떤 이유로 발생했나요? 이러한 상황이 한 달에 몇 번 정도 있으신가요?',
      },
      {
        id: 'q1-2',
        kind: 'answer',
        context: Q1,
        prompt: '다음 일정까지 시간은 얼마나 남아 있었고, 어디까지 이동할 수 있었나요?',
      },
      {
        id: 'q1-3',
        kind: 'answer',
        context: Q1,
        prompt:
          '그날은 혼자였나요, 누군가와 함께였나요? 그날 함께 있었던 사람과 가장 먼저 떠올린(처음 하고 싶었던) 활동 후보들은 무엇이었나요?',
      },
      {
        id: 'q1-4',
        kind: 'answer',
        context: Q1,
        prompt:
          '실제로는 무엇을 하며 시간을 보냈나요? 처음 생각했던 활동과 달라졌거나 선택하지 않은 이유가 있다면 무엇이었나요?',
      },
      {
        id: 'q1-5',
        kind: 'answer',
        context: Q1,
        prompt:
          '결국 시간을 보낸 뒤 얼마나 만족스러웠고 가장 아쉬웠던 점은 무엇인가요? 그 결정 대신 다른 활동에 시간을 쓸 걸 그랬다는 후회가 든 적이 있다면, 어떤 활동을 하고 싶으셨나요?',
      },
    ],
  },
  {
    id: 'part2',
    title: '할 일을 찾고 정하는 과정',
    steps: [
      {
        id: 'q2-1',
        kind: 'answer',
        context: Q2,
        prompt:
          '후보를 찾기 위해 어떤 앱, 사이트, 검색어, SNS, 전화, DM, 지인 추천 등을 사용하셨고, 가장 처음 확인한 정보는 무엇이었나요?',
      },
      {
        id: 'q2-2',
        kind: 'answer',
        context: Q2,
        prompt: '왜 그 앱/경로들을 사용하셨으며, 사용한 순서와 이유는 무엇인가요?',
      },
      {
        id: 'q2-3',
        kind: 'answer',
        context: Q2,
        prompt: '검색을 시작한 뒤 최종적으로 활동을 정하거나 포기하기까지 시간은 얼마나 걸렸나요?',
      },
      {
        id: 'q2-4',
        kind: 'answer',
        context: Q2,
        prompt:
          '찾는 과정에서 가장 어렵거나 확인하기 힘들어 여러 번 알아봐야 했던 정보는 무엇이었나요? 검색으로 새로운 곳을 찾아가는 대신 주변에 눈에 보이는 곳으로 가게 되었다면 그 이유는 무엇이었나요?',
      },
      {
        id: 'q2-5',
        kind: 'answer',
        context: Q2,
        prompt:
          '빈 시간 말고, 당일에 급하게 갈 곳을 찾아야 했던 적(갑자기 잡힌 약속, 기념일 등)도 있었나요? 있었다면 한 달에 몇 번 정도였고, 빈 시간이 생겼을 때와 비교하면 어느 쪽이 더 곤란했나요?',
      },
      {
        id: 'q3-1',
        kind: 'answer',
        context: Q3,
        prompt:
          '활동을 고를 때 시간, 거리, 예산(가격), 인원, 취향 가운데 무엇을 가장 우선(중시)하셨고, 어떻게 비교하셨나요?',
      },
      {
        id: 'q3-2',
        kind: 'answer',
        context: Q3,
        prompt:
          '그 조건에 맞는지 어떤 정보로 확인하셨나요? 조건이 맞지 않아 다른 활동으로 바꾸거나 마음에 드는 활동을 포기한 사례가 있다면 무엇 때문이었나요? (무엇은 양보할 수 있었고, 무엇은 왜 양보하기 어려웠나요?)',
      },
      {
        id: 'q3-3',
        kind: 'answer',
        context: Q3,
        prompt:
          '친구나 연인과 함께 빈 시간을 보낼 때는 무엇을 할지 어떤 방식으로 의견을 모으고, 예약과 비용 정산은 어떻게 처리하셨나요?',
      },
      {
        id: 'q3-4',
        kind: 'answer',
        context: Q3,
        prompt:
          '정보가 부족할 때 다른 앱을 찾아보거나 업체에 직접 문의했다면 어떤 내용을 확인하셨나요? 그 방법을 쓰는 데 시간이나 비용이 얼마나 들었으며, 그렇게 확인한 뒤에도 해결되지 않은 점은 무엇이었나요?',
      },
    ],
  },
  {
    id: 'part3',
    title: '체험·실내 활동 경험',
    steps: [
      {
        id: 'q4-1',
        kind: 'answer',
        context: Q4,
        prompt:
          '시도한 적이 있다면 어떤 활동을, 누구와, 어느 경로에서 찾았나요? 그때 시간은 얼마나 비어 있었나요? 시도한 적이 없다면 빈 시간에 실내 액티비티나 유료 체험을 선택지로 떠올리지 않은 가장 큰 이유는 무엇인가요?',
      },
      {
        id: 'q4-2',
        kind: 'answer',
        context: Q4,
        prompt:
          '당일 시작 가능한 시간과 지금 바로 입장 가능한 잔여석은 어떻게 확인하셨나요? 가격, 예약 가능 여부, 취소 규정 중 확인하기 가장 어려웠던 부분은 무엇인가요?',
      },
      {
        id: 'q4-3',
        kind: 'answer',
        context: Q4,
        prompt:
          '당일 지금 바로 입장 가능한 잔여석이 있는지 확인하는 과정과, 이동, 소요 시간을 고려해 다음 일정 전에 제시간에 끝날지 계산하는 과정 중 어느 쪽이 더 불편하셨나요?',
      },
      {
        id: 'q4-4',
        kind: 'answer',
        context: Q4,
        prompt:
          '최종적으로 예약하거나 방문하기까지 가장 망설여지거나 포기하게 된 결정적인 이유는 무엇이었나요? 실제로 이용하셨다면 좋았던 점과 아쉬웠던 점은 무엇이고, 이용하지 않으셨다면 어떤 조건이 충족되어야 실제로 이용하시겠습니까?',
      },
      {
        id: 'q4-5',
        kind: 'answer',
        context: Q4,
        prompt:
          "특히 혼자 빈 시간을 보낼 때 실내 액티비티/체험을 이용하기 어려운 이유가 '1인 이용 불가 조건' 때문인가요, 아니면 '혼자 체험하는 것에 대한 심리적 부담' 때문인가요? 아니면 다른 이유가 있나요?",
      },
    ],
  },
  {
    id: 'part4',
    title: '비용과 새로운 서비스',
    steps: [
      {
        id: 'q5-1',
        kind: 'answer',
        context: Q5,
        prompt:
          '빈 시간을 혼자 보내는 경우와 누군가와 함께 보내는 경우, 실제로 쓴 돈은 각각 얼마였고, 어디에 썼나요?',
      },
      {
        id: 'q5-2',
        kind: 'answer',
        context: Q5,
        prompt:
          '실제 탐색 시 처음 생각한 예산과 확인한 실제 가격은 어느 정도였으며, 할인, 프로모션 정보를 어디에서 어떻게 찾아봤나요? 예산에 맞추기 위해 포기하거나 바꾼 조건은 무엇인가요?',
      },
      {
        id: 'q5-3',
        kind: 'answer',
        context: Q5,
        prompt:
          '당일 빈자리가 있는 실내 액티비티/체험을 이용할 때, 정가인 경우와 할인(예: 10% 또는 20% 할인)을 제공하는 경우 새로운 장소나 서비스를 이용할 의향은 얼마나 달라지나요?',
      },
      {
        id: 'q5-4',
        kind: 'answer',
        context: Q5,
        prompt:
          '몇 분, 몇 시간 정도 시간이 비어 있을 때 그 선택을 하시겠습니까? 만약 10% 할인만으로 결정을 내리기에 부족하다면, 최소 몇 % 이상의 할인이나 어떤 추가 혜택이 있어야 눈에 보이는 곳 대신 액티비티/체험을 선택하시겠습니까?',
      },
      {
        id: 'q6-1',
        kind: 'answer',
        context: Q6,
        prompt:
          '이동 및 활동 소요 시간을 계산해 다음 일정 시작 전까지 이용 가능한 주변 액티비티/체험 목록을 보여준다면, 두 화면 중 어느 쪽에서 무엇을 선택하시겠어요? 시간, 지역, 예산, 인원별 목록에서 무엇을 가장 먼저 보겠으며, 어떤 요인이 선택에 가장 큰 영향을 미칠 것 같나요?',
        media: {
          type: 'images',
          caption: '두 화면을 비교해 보세요. 이미지를 누르면 크게 볼 수 있어요.',
          items: [
            { label: '화면 A', src: 'media/screen-a.jpg', alt: '지도 앱에서 보드카페를 검색한 화면' },
            { label: '화면 B', src: 'media/screen-b.jpg', alt: '남은 시간 안에 끝나는 활동 목록 화면' },
          ],
        },
      },
      {
        id: 'q6-2',
        kind: 'answer',
        context: Q6,
        prompt:
          '반대로 10% 할인이 없더라도, 지금 당장 입장 가능한 주변 잔여석과 소요 시간을 한눈에 보여준다면 정가로도 이용하실 의향이 있으신가요?',
      },
      {
        id: 'q6-3',
        kind: 'answer',
        context: Q6,
        prompt:
          '할인된 당일 체험의 즉시 예약을 최종 결정하기 전에 추가로 확인하고 싶은 조건, 꼭 필요한 신뢰 정보, 그리고 가장 걱정되는 부분은 무엇인가요?',
      },
      {
        id: 'q6-4',
        kind: 'answer',
        context: Q6,
        prompt:
          '기존 탐색, 예약 방법과 비교해 이 서비스를 이용할 이유 또는 이용하지 않을 이유는 무엇인가요? 시간이 떴을 때 바로 이용할 수 있는 주변 실내 액티비티/체험을 할인받아 즉시 예약할 수 있는 서비스가 있다면 한 달에 몇 번 정도 이용하실 것 같으며, 앞서 말씀하신 월평균 빈 시간 발생 횟수 중 해당 횟수만큼 실제 돈을 내고 이용할 수 있다고 판단하신 구체적인 근거는 무엇인가요?',
      },
      {
        id: 'q6-5',
        kind: 'answer',
        context: Q6,
        prompt:
          '이런 서비스가 있다면, 앱에서 바로 예약하고 결제하는 것과 정보만 보고 원래 쓰던 앱(네이버 등)에서 예약하는 것 중 어느 쪽이 더 편하실 것 같나요? 그 이유는 무엇인가요?',
      },
    ],
  },
  {
    id: 'part5',
    title: '영상 보고 마무리',
    steps: [
      {
        id: 'video-reaction',
        kind: 'answer',
        prompt: '영상을 보신 직후, 이 서비스에 대해 어떻게 느끼셨나요? 떠오르는 생각을 자유롭게 말씀해 주세요.',
        hint: '좋았던 점, 아쉬웠던 점, 궁금한 점 무엇이든 괜찮아요.',
        media: {
          type: 'video',
          src: 'media/intro.mp4',
          poster: 'media/intro-poster.jpg',
          caption: '약 1분 30초 분량의 짧은 영상이에요. 끝까지 보신 뒤 답해 주세요.',
        },
      },
      {
        id: 'q6-6',
        kind: 'contact',
        prompt: '출시되면 가장 먼저 알려 드릴까요? 원하시면 카카오톡 채널을 추가하거나 연락처를 남겨 주세요.',
        hint: '선택 사항이에요. 남기지 않으셔도 괜찮아요.',
      },
    ],
  },
]

export interface FlatStep extends Step {
  sectionId: string
  sectionTitle: string
  sectionIndex: number
}

export const flatSteps: FlatStep[] = sections.flatMap((section, sectionIndex) =>
  section.steps.map((step) => ({
    ...step,
    sectionId: section.id,
    sectionTitle: section.title,
    sectionIndex,
  })),
)
