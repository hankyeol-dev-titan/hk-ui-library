export type Group = 'ui' | 'empty' | 'ai' | 'gesture' | 'motion';

export interface Entry {
  /** 주소에 쓰는 이름. #/accordion */
  id: string;
  /** src/ui 안의 폴더 이름 */
  folder: string;
  /** src/demos 안의 예제 파일 이름(뒤의 Demo.tsx 제외). 한 폴더를 여러 항목이 나눠 쓸 수 있어서 따로 둔다. */
  demo: string;
  group: Group;
  /** 목록과 제목에 보이는 한글 이름 */
  ko: string;
  summary: string;
}

/** 목록에 보이는 순서대로 적는다. */
export const groupTitles: Record<Group, string> = {
  ui: 'UI 컴포넌트',
  empty: '빈 화면',
  ai: 'AI 화면',
  gesture: '제스처',
  motion: '움직임',
};

const groupOrder = Object.keys(groupTitles) as Group[];

/**
 * 도감 항목. 새 항목은 같은 묶음 안 아무 곳에나 추가하면 된다.
 * 'ui' 묶음은 id 순으로 정렬해서 보여 주고, 나머지 묶음은 적은 순서를 지킨다(흐름이 있는 묶음이라서).
 */
const list: Entry[] = [
  { id: 'accordion', folder: 'Accordion', demo: 'Accordion', group: 'ui', ko: '아코디언', summary: '제목을 눌러 내용을 펼치고 접는 목록. 여러 개를 동시에 열 수 있습니다.' },
  { id: 'back-navigation', folder: 'BackNavigation', demo: 'BackNavigation', group: 'ui', ko: '뒤로 가기', summary: '이전 화면으로 돌아가는 동작입니다. 헤더의 화살표 버튼과 기기의 뒤로 가기가 같은 결과를 내야 합니다.' },
  { id: 'badge', folder: 'Badge', demo: 'Badge', group: 'ui', ko: '뱃지', summary: '아이콘이나 탭 위에 붙어 새 소식의 수나 상태를 작게 알려 주는 표시입니다.' },
  { id: 'banner', folder: 'Banner', demo: 'Banner', group: 'ui', ko: '배너', summary: '화면 위쪽이나 콘텐츠 사이에 머무르며 상황을 알리는 막대입니다. 사용자가 닫기 전까지 남습니다.' },
  { id: 'bento-menu', folder: 'BentoMenu', demo: 'BentoMenu', group: 'ui', ko: '벤토 메뉴', summary: '크기가 다른 타일로 구성한 바로가기 격자 메뉴.' },
  { id: 'bottom-sheet', folder: 'BottomSheet', demo: 'BottomSheet', group: 'ui', ko: '바텀시트', summary: '화면 아래에서 올라오는 패널입니다. 모달보다 가볍게 선택지나 추가 정보를 보여 줍니다.' },
  { id: 'breadcrumb', folder: 'Breadcrumb', demo: 'Breadcrumb', group: 'ui', ko: '브레드크럼', summary: '현재 위치까지의 경로. 길어지면 가운데를 줄입니다.' },
  { id: 'button', folder: 'Button', demo: 'Button', group: 'ui', ko: '버튼', summary: '변형, 크기, 로딩 상태를 가진 기본 버튼.' },
  { id: 'card', folder: 'Card', demo: 'Card', group: 'ui', ko: '카드', summary: '미디어, 본문, 푸터로 조합하는 콘텐츠 묶음.' },
  { id: 'carousel', folder: 'Carousel', demo: 'Carousel', group: 'ui', ko: '캐러셀', summary: '스냅 스크롤 기반의 가로 슬라이드.' },
  { id: 'checkbox', folder: 'Checkbox', demo: 'Checkbox', group: 'ui', ko: '체크박스', summary: '중간 상태(indeterminate)와 오류 상태를 지원합니다.' },
  { id: 'coach-mark', folder: 'CoachMark', demo: 'CoachMark', group: 'ui', ko: '코치마크', summary: '처음 쓰는 사람에게 특정 기능의 위치와 쓰임을 짚어 알려 주는 안내입니다.' },
  { id: 'comment', folder: 'Comment', demo: 'Comment', group: 'ui', ko: '댓글', summary: '댓글 목록과 입력, 좋아요.' },
  { id: 'doner-menu', folder: 'DonerMenu', demo: 'DonerMenu', group: 'ui', ko: '되너 메뉴', summary: '세 줄 아이콘으로 여는 다중 선택 필터.' },
  { id: 'drawer', folder: 'Drawer', demo: 'Drawer', group: 'ui', ko: '드로어', summary: '화면 가장자리에서 밀려 나오는 패널입니다. 자주 쓰지 않는 메뉴나 보조 기능을 담습니다.' },
  { id: 'dropdown', folder: 'Dropdown', demo: 'Dropdown', group: 'ui', ko: '드롭다운', summary: '키보드로 조작하는 listbox 선택.' },
  { id: 'feed', folder: 'Feed', demo: 'Feed', group: 'ui', ko: '피드', summary: '활동 기록을 시간순으로 쌓는 목록.' },
  { id: 'floating-action-button', folder: 'Fab', demo: 'FloatingActionButton', group: 'ui', ko: '플로팅 버튼', summary: '스크롤과 상관없이 화면 모서리에 떠 있는 둥근 주 동작 버튼입니다. 한 화면의 가장 중요한 행동 하나에만 씁니다.' },
  { id: 'form', folder: 'Form', demo: 'Form', group: 'ui', ko: '폼', summary: 'Field 와 useForm 훅으로 만드는 검증 폼.' },
  { id: 'hamburger-menu', folder: 'HamburgerMenu', demo: 'HamburgerMenu', group: 'ui', ko: '햄버거 메뉴', summary: '좁은 화면에서 쓰는 전체 내비게이션 토글.' },
  { id: 'icon', folder: 'Icon', demo: 'Icon', group: 'ui', ko: '아이콘', summary: '외부 라이브러리 없이 쓰는 인라인 SVG 아이콘 세트.' },
  { id: 'infinite-scroll', folder: 'InfiniteScroll', demo: 'InfiniteScroll', group: 'ui', ko: '무한 스크롤', summary: '끝에 다다르면 다음 내용을 자동으로 이어 붙입니다. 목록을 훑어보는 용도에 맞고, 푸터나 특정 위치를 찾아야 할 때는 어렵습니다.' },
  { id: 'inline-error', folder: 'InlineError', demo: 'InlineError', group: 'ui', ko: '인라인 오류', summary: '문제가 생긴 입력 칸 바로 아래에 이유와 해결 방법을 알려 주는 오류 문구입니다.' },
  { id: 'input-field', folder: 'InputField', demo: 'InputField', group: 'ui', ko: '입력 필드', summary: '라벨, 도움말, 오류, 글자 수까지 묶은 텍스트 입력.' },
  { id: 'kebab-menu', folder: 'KebabMenu', demo: 'KebabMenu', group: 'ui', ko: '케밥 메뉴', summary: '세로 점 세 개로 여는 액션 메뉴.' },
  { id: 'loader', folder: 'Loader', demo: 'Loader', group: 'ui', ko: '로더', summary: '스피너, 막대, 점, 스켈레톤, 진행 바.' },
  { id: 'meatballs-menu', folder: 'MeatballsMenu', demo: 'MeatballsMenu', group: 'ui', ko: '미트볼 메뉴', summary: '가로 점 세 개로 여는 액션 메뉴.' },
  { id: 'modal', folder: 'Modal', demo: 'Modal', group: 'ui', ko: '모달', summary: '브라우저 기본 dialog 로 만든 확인 창.' },
  { id: 'notification', folder: 'Notification', demo: 'Notification', group: 'ui', ko: '알림', summary: '알림 배지와 토스트(ToastProvider, useToast).' },
  { id: 'optimistic-update', folder: 'OptimisticToggle', demo: 'OptimisticUpdate', group: 'ui', ko: '낙관적 업데이트', summary: '서버 응답을 기다리지 않고 화면을 먼저 바꿔 즉각 반응하는 것처럼 느끼게 합니다. 실패하면 원래 상태로 되돌립니다.' },
  { id: 'pagination', folder: 'Pagination', demo: 'Pagination', group: 'ui', ko: '페이지네이션', summary: '현재 페이지 주변만 보여 주는 번호 이동.' },
  { id: 'picker', folder: 'Picker', demo: 'Picker', group: 'ui', ko: '피커', summary: '날짜 선택과 시간대 선택.' },
  { id: 'progress-bar', folder: 'ProgressBar', demo: 'ProgressBar', group: 'ui', ko: '진행 표시줄', summary: '진행률 막대와 단계 표시.' },
  { id: 'progress-ring', folder: 'ProgressRing', demo: 'ProgressRing', group: 'ui', ko: '원형 진행', summary: '진행률을 원형으로 보여 줍니다. 좁은 자리에서 목표 달성도를 한눈에 알려 줄 때 씁니다.' },
  { id: 'progressive-image', folder: 'ProgressiveImage', demo: 'ProgressiveImage', group: 'ui', ko: '이미지 블러 로딩', summary: '이미지가 다 내려오기 전에 흐릿한 미리보기를 먼저 보여 주고, 도착하면 선명하게 바꿔 화면이 덜컥 바뀌지 않게 합니다.' },
  { id: 'radio-buttons', folder: 'RadioButtons', demo: 'RadioButtons', group: 'ui', ko: '라디오 버튼', summary: '설명을 붙일 수 있는 단일 선택 그룹.' },
  { id: 'search-field', folder: 'SearchField', demo: 'SearchField', group: 'ui', ko: '검색 필드', summary: '지우기 버튼과 단축키 힌트, 결과 강조(Highlight).' },
  { id: 'segmented-control', folder: 'SegmentedControl', demo: 'SegmentedControl', group: 'ui', ko: '세그먼트', summary: '서로 배타적인 선택지 2~4개를 한 줄에 붙여 두고 하나만 고르게 합니다. 화면 전환 없이 보기 방식을 바꿀 때 씁니다.' },
  { id: 'sidebar', folder: 'Sidebar', demo: 'Sidebar', group: 'ui', ko: '사이드바', summary: '접을 수 있는 세로 내비게이션.' },
  { id: 'slider-controls', folder: 'SliderControls', demo: 'SliderControls', group: 'ui', ko: '슬라이더', summary: '단일 값과 범위 슬라이더.' },
  { id: 'sliders-icon', folder: 'FilterButton', demo: 'SlidersIcon', group: 'ui', ko: '슬라이더 아이콘', summary: '가로선 위에 손잡이가 달린 아이콘으로 필터와 조건 설정 패널을 여는 메뉴입니다.' },
  { id: 'snackbar', folder: 'Snackbar', demo: 'Snackbar', group: 'ui', ko: '스낵바', summary: '결과를 알리면서 되돌리기 같은 동작 하나를 함께 제안하는 알림입니다. 토스트와 달리 버튼이 있습니다.' },
  { id: 'stairs-menu', folder: 'StairsMenu', demo: 'StairsMenu', group: 'ui', ko: '계단 메뉴', summary: '길이가 점점 달라지는 계단 모양 아이콘으로 정렬 순서 같은 옵션 목록을 여는 메뉴입니다.' },
  { id: 'stepper', folder: 'Stepper', demo: 'Stepper', group: 'ui', ko: '스테퍼', summary: '＋/－ 버튼으로 숫자를 조절합니다.' },
  { id: 'sticky-header', folder: 'StickyHeader', demo: 'StickyHeader', group: 'ui', ko: '고정 헤더', summary: '스크롤해도 화면 위에 붙어 있는 헤더입니다. 어디까지 내려가도 현재 위치와 주요 동작을 잃지 않게 합니다.' },
  { id: 'tab-bar', folder: 'TabBar', demo: 'TabBar', group: 'ui', ko: '탭 바', summary: '화면 하단 탭 내비게이션. 방향키로 이동합니다.' },
  { id: 'tag', folder: 'Tag', demo: 'Tag', group: 'ui', ko: '태그', summary: '상태 태그, 태그 입력, 태그 필터.' },
  { id: 'toast', folder: 'Toast', demo: 'Toast', group: 'ui', ko: '토스트', summary: '화면 아래에 잠깐 떴다가 스스로 사라지는 짧은 알림입니다. 사용자가 하던 일을 막지 않습니다.' },
  { id: 'toggle', folder: 'Toggle', demo: 'Toggle', group: 'ui', ko: '토글', summary: '즉시 적용되는 켜기/끄기 스위치.' },
  { id: 'tooltip', folder: 'Tooltip', demo: 'Tooltip', group: 'ui', ko: '툴팁', summary: '호버와 포커스에서 보이는 짧은 설명.' },
  { id: 'top-loading-bar', folder: 'TopLoadingBar', demo: 'TopLoadingBar', group: 'ui', ko: '상단 로딩 바', summary: '화면 맨 위를 가로지르는 얇은 진행 막대입니다. 페이지 전환이나 데이터 요청이 진행 중임을 방해 없이 알립니다.' },
  { id: 'top-tabs', folder: 'TopTabs', demo: 'TopTabs', group: 'ui', ko: '상단 탭', summary: '같은 층위의 콘텐츠를 화면 위쪽 탭으로 나눠 보여 줍니다. 탭을 바꿔도 페이지는 이동하지 않습니다.' },
  { id: 'veggie-burger', folder: 'VeggieBurger', demo: 'VeggieBurger', group: 'ui', ko: '베지 버거', summary: '가운데 선이 짧은 햄버거 변형, 또는 선 두 개만 쓰는 메뉴 아이콘입니다. 누르면 X로 변하는 전환과 함께 자주 씁니다.' },
  { id: 'waffle-menu', folder: 'WaffleMenu', demo: 'WaffleMenu', group: 'ui', ko: '와플 메뉴', summary: '점 아홉 개 격자 아이콘으로 여는 앱 모음 메뉴입니다. 여러 서비스 사이를 오갈 때 씁니다.' },
  { id: 'empty-first-use', folder: 'EmptyState', demo: 'EmptyFirstUse', group: 'empty', ko: '첫 사용 빈 화면', summary: '처음 들어왔을 때 아직 채워진 것이 없는 화면입니다. 무엇이 여기 들어오는지와 첫 행동을 안내합니다.' },
  { id: 'empty-no-results', folder: 'EmptyState', demo: 'EmptyNoResults', group: 'empty', ko: '검색 결과 없음', summary: '검색어에 맞는 결과가 없을 때의 화면입니다. 입력한 검색어를 되짚어 주고, 다른 방법을 제안합니다.' },
  { id: 'empty-no-filter-results', folder: 'EmptyState', demo: 'EmptyNoFilterResults', group: 'empty', ko: '필터 결과 없음', summary: '걸어 둔 조건이 너무 많아 결과가 0개일 때의 화면입니다. 어느 조건이 원인인지 보여 주고 풀 수 있게 합니다.' },
  { id: 'empty-offline', folder: 'EmptyState', demo: 'EmptyOffline', group: 'empty', ko: '오프라인', summary: '네트워크가 끊겼을 때의 화면입니다. 지금 볼 수 있는 것과 연결이 돌아오면 일어날 일을 알려 줍니다.' },
  { id: 'empty-permission', folder: 'EmptyState', demo: 'EmptyPermission', group: 'empty', ko: '권한 필요', summary: '기능에 필요한 권한이 꺼져 있어 내용을 보여 줄 수 없을 때의 화면입니다. 왜 필요한지와 켜면 얻는 이득을 먼저 말합니다.' },
  { id: 'empty-all-done', folder: 'EmptyState', demo: 'EmptyAllDone', group: 'empty', ko: '모두 완료', summary: '해야 할 일을 모두 끝냈을 때의 화면입니다. 성취를 인정하고 다음 행동을 가볍게 제안합니다.' },
  { id: 'empty-after-delete', folder: 'EmptyState', demo: 'EmptyAfterDelete', group: 'empty', ko: '삭제 직후', summary: '항목을 모두 지운 직후의 화면입니다. 지운 사실을 알려 주고, 실수였을 때 바로 되돌릴 길을 줍니다.' },
  { id: 'empty-error', folder: 'EmptyState', demo: 'EmptyError', group: 'empty', ko: '오류 화면', summary: '불러오기에 실패했을 때의 화면입니다. 사용자 잘못이 아니라는 점과 다시 시도할 방법을 알려 줍니다.' },
  { id: 'empty-locked', folder: 'EmptyState', demo: 'EmptyLocked', group: 'empty', ko: '잠김', summary: '아직 조건을 채우지 못해 열 수 없는 기능의 화면입니다. 왜 잠겨 있는지와 얼마나 남았는지를 보여 줍니다.' },
  { id: 'ai-thinking', folder: 'ThinkingIndicator', demo: 'AiThinking', group: 'ai', ko: '생각 중 표시', summary: 'AI가 답을 만드는 동안 응답이 오고 있음을 알려 주는 표시입니다. 점이나 문구로 기다림의 불안을 줄입니다.' },
  { id: 'ai-streaming', folder: 'StreamingText', demo: 'AiStreaming', group: 'ai', ko: '스트리밍 답변', summary: '답변을 다 만든 뒤 한 번에 보여 주지 않고 만들어지는 대로 이어 붙입니다. 중간에 멈출 수 있어야 합니다.' },
  { id: 'ai-suggested-prompts', folder: 'SuggestedPrompts', demo: 'AiSuggestedPrompts', group: 'ai', ko: '추천 질문 칩', summary: '빈 대화창에서 무엇을 물을 수 있는지 예시 질문을 칩으로 보여 줍니다. 누르면 바로 질문이 됩니다.' },
  { id: 'ai-regenerate', folder: 'ResponseVariants', demo: 'AiRegenerate', group: 'ai', ko: '다시 생성', summary: '마음에 들지 않는 답을 새로 만들게 하는 동작입니다. 이전 답을 버리지 않고 넘겨 볼 수 있게 하면 안심하고 누릅니다.' },
  { id: 'ai-citations', folder: 'CitedText', demo: 'AiCitations', group: 'ai', ko: '출처 표시', summary: 'AI 답변의 근거가 된 자료를 번호로 표시해 사용자가 직접 확인할 수 있게 합니다.' },
  { id: 'ai-feedback', folder: 'ResponseFeedback', demo: 'AiFeedback', group: 'ai', ko: '답변 피드백', summary: '답변이 도움이 됐는지 엄지로 평가하게 합니다. 평가 뒤에는 이유를 한 번 더 물어 품질 개선에 씁니다.' },
  { id: 'ai-edit-prompt', folder: 'EditablePrompt', demo: 'AiEditPrompt', group: 'ai', ko: '고쳐 묻기', summary: '이미 보낸 질문을 수정해 다시 보내는 기능입니다. 처음부터 다시 쓰지 않고 일부만 바꿔 다른 답을 받을 수 있습니다.' },
  { id: 'ai-file-attachment', folder: 'ChatInput', demo: 'AiFileAttachment', group: 'ai', ko: '파일 첨부', summary: '질문에 파일을 붙이는 입력창입니다. 붙인 파일은 입력창 위에 보여 주고 보내기 전에 뺄 수 있습니다.' },
  { id: 'ai-agent-steps', folder: 'AgentSteps', demo: 'AiAgentSteps', group: 'ai', ko: '에이전트 단계', summary: 'AI가 여러 단계로 일할 때 지금 어디까지 했는지 목록으로 보여 줍니다. 각 단계의 상태를 모양으로 구분합니다.' },
  { id: 'gesture-tap', folder: 'Button', demo: 'GestureTap', group: 'gesture', ko: '탭', summary: '화면의 요소를 한 번 짧게 누르는 가장 기본 동작입니다. 누르는 순간 즉시 눌렸다는 반응이 있어야 합니다.' },
  { id: 'gesture-long-press', folder: 'LongPress', demo: 'GestureLongPress', group: 'gesture', ko: '길게 누르기', summary: '한 요소를 잠시 누르고 있으면 추가 메뉴가 나타납니다. 숨은 기능이므로 같은 기능을 보이는 버튼으로도 제공해야 합니다.' },
  { id: 'gesture-swipe', folder: 'SwipeView', demo: 'GestureSwipe', group: 'gesture', ko: '스와이프', summary: '손가락이나 마우스를 한 방향으로 쓸어 넘기는 동작입니다. 일정 거리나 속도를 넘으면 다음 항목으로 넘어갑니다.' },
  { id: 'gesture-swipe-to-delete', folder: 'SwipeRow', demo: 'GestureSwipeToDelete', group: 'gesture', ko: '밀어서 삭제', summary: '목록 항목을 옆으로 밀면 삭제 버튼이 드러납니다. 실수를 막으려고 버튼을 한 번 더 누르게 하거나 되돌리기를 줍니다.' },
  { id: 'gesture-drag', folder: 'SortableList', demo: 'GestureDrag', group: 'gesture', ko: '드래그', summary: '요소를 눌러 끌어 위치를 옮기는 동작입니다. 순서 바꾸기에 쓰며, 손잡이 아이콘으로 끌 수 있음을 알려 줍니다. 키보드로도 옮길 수 있어야 합니다.' },
  { id: 'gesture-pinch', folder: 'PinchZoom', demo: 'GesturePinch', group: 'gesture', ko: '핀치', summary: '두 손가락을 모으거나 벌려 확대·축소하는 동작입니다. 지도와 사진에서 씁니다. 버튼으로도 같은 조작을 제공합니다.' },
  { id: 'gesture-double-tap', folder: 'DoubleTap', demo: 'GestureDoubleTap', group: 'gesture', ko: '두 번 탭', summary: '같은 곳을 빠르게 두 번 누르는 동작입니다. 사진에서 좋아요나 확대에 쓰고, 한 번 탭의 동작과 겹치지 않게 합니다.' },
  { id: 'gesture-pull-to-refresh', folder: 'PullToRefresh', demo: 'GesturePullToRefresh', group: 'gesture', ko: '당겨서 새로고침', summary: '목록 맨 위에서 아래로 당겼다 놓으면 새로 불러옵니다. 당기는 거리에 따라 표시가 자라나 충분히 당겼음을 알려 줍니다.' },
  { id: 'gesture-edge-swipe', folder: 'EdgeSwipe', demo: 'GestureEdgeSwipe', group: 'gesture', ko: '가장자리 스와이프', summary: '화면 가장자리에서 안쪽으로 미는 동작입니다. 뒤로 가기나 사이드 메뉴 열기에 쓰이며, 가장자리 영역을 따로 두어 일반 스와이프와 구분합니다.' },
  { id: 'motion-ease-in', folder: 'Motion', demo: 'MotionEaseIn', group: 'motion', ko: '이즈 인', summary: '천천히 출발해서 점점 빨라지는 움직임입니다. 화면 밖으로 나가는 요소에 어울립니다.' },
  { id: 'motion-ease-out', folder: 'Motion', demo: 'MotionEaseOut', group: 'motion', ko: '이즈 아웃', summary: '빠르게 들어와서 살살 멈추는 움직임입니다. 화면에 나타나는 요소와 사용자 입력에 대한 반응에 가장 많이 씁니다.' },
  { id: 'motion-spring', folder: 'Motion', demo: 'MotionSpring', group: 'motion', ko: '스프링', summary: '목표를 살짝 지나쳤다가 되돌아와 자리 잡는 탄성 움직임입니다. 물체에 무게가 있는 것처럼 느끼게 합니다.' },
  { id: 'motion-bounce', folder: 'Motion', demo: 'MotionBounce', group: 'motion', ko: '바운스', summary: '바닥에 떨어진 공처럼 통통 튀며 멈추는 움직임입니다. 완료나 성공 같은 보상 순간에 짧게 씁니다.' },
  { id: 'motion-stagger', folder: 'Motion', demo: 'MotionStagger', group: 'motion', ko: '순차 등장', summary: '여러 요소를 한꺼번에 띄우지 않고 조금씩 시간차를 두어 나타냅니다. 눈이 순서대로 따라가며 목록을 파악하기 쉽습니다.' },
  { id: 'motion-fade', folder: 'Motion', demo: 'MotionFade', group: 'motion', ko: '페이드', summary: '투명도만 바꿔 서서히 나타나거나 사라지게 합니다. 위치가 바뀌지 않아서 가장 조용한 전환입니다.' },
  { id: 'motion-slide', folder: 'Motion', demo: 'MotionSlide', group: 'motion', ko: '슬라이드', summary: '화면이 옆으로 밀려 들어오며 전환됩니다. 앞뒤 단계가 있는 흐름에서 진행 방향을 알려 줍니다.' },
  { id: 'motion-zoom-transition', folder: 'Motion', demo: 'MotionZoomTransition', group: 'motion', ko: '확대 전환', summary: '작은 요소가 화면 전체로 커지며 상세 화면으로 이어집니다. 어디서 온 내용인지 눈으로 따라갈 수 있습니다.' },
  { id: 'motion-shared-element', folder: 'Motion', demo: 'MotionSharedElement', group: 'motion', ko: '공유 요소 전환', summary: '목록의 요소가 그대로 상세 화면의 요소로 이어져 움직이는 전환입니다. 같은 대상이라는 연속성을 줍니다.' },
];

export const entries: Entry[] = groupOrder.flatMap((g) => {
  const inGroup = list.filter((e) => e.group === g);
  return g === 'ui' ? inGroup.sort((a, b) => a.id.localeCompare(b.id)) : inGroup;
});
