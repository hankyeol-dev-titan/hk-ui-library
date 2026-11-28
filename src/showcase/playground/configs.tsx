/**
 * 속성 조정 탭 설정. 조정 칸은 src/types 의 props 정의로 자동으로 만들고,
 * 여기에는 필수 데이터, 보기 좋은 처음 값, 자동으로 못 잇는 이벤트만 적는다.
 *
 * 찾는 순서: registry 항목의 demo 이름 → folder 이름. 한 폴더를 여러 항목이 나눠 쓰면 demo 이름으로 따로 둔다.
 */
import type { ReactNode } from 'react';
import {
  Accordion,
  AgentSteps,
  BackButton,
  Badge,
  Banner,
  BentoMenu,
  Bounce,
  BottomSheet,
  Breadcrumb,
  Button,
  Card,
  CardBody,
  CardFooter,
  CardMedia,
  Carousel,
  ChatInput,
  Checkbox,
  CitedText,
  CoachMark,
  CommentThread,
  DatePicker,
  DonerMenu,
  Drawer,
  Dropdown,
  EditablePrompt,
  EmptyState,
  Fab,
  Fade,
  Feed,
  Field,
  FilterButton,
  HamburgerMenu,
  Icon,
  InfiniteScroll,
  InlineError,
  Input,
  InputField,
  KebabMenu,
  Loader,
  LongPressMenu,
  MeatballsMenu,
  Modal,
  MotionTrack,
  NotificationBell,
  OptimisticToggle,
  Pagination,
  PinchZoom,
  ProgressBar,
  ProgressiveImage,
  ProgressRing,
  ProgressSteps,
  PullToRefresh,
  RadioGroup,
  RangeSlider,
  ResponseFeedback,
  ResponseVariants,
  SearchField,
  SegmentedControl,
  SheetAction,
  Sidebar,
  SlideSteps,
  Slider,
  Snackbar,
  SortableList,
  Stagger,
  StairsMenu,
  Stepper,
  StickyHeader,
  StreamingText,
  SuggestedPrompts,
  SwipeRow,
  SwipeView,
  TabBar,
  Tag,
  TagFilter,
  TagInput,
  ThinkingIndicator,
  TimeSlots,
  Toggle,
  Tooltip,
  TopLoadingBar,
  TopTabs,
  useToast,
  VeggieBurger,
  WaffleMenu,
  ZoomTransition,
  type CommentData,
  type ToastOptions,
} from '../../ui';
import type { Entry } from '../registry';
import type { PlaygroundConfig } from './types';

// ---- 무대 틀 (src/demos/demos.css 의 도우미 클래스를 같이 쓴다)
const md = (el: ReactNode) => <div className="demo-md">{el}</div>;
const lg = (el: ReactNode) => <div className="demo-lg">{el}</div>;
const popover = (el: ReactNode) => <div className="demo-popover-stage">{el}</div>;
const box = (el: ReactNode) => <div className="demo-stage-rel">{el}</div>;
const scroll = (el: ReactNode) => <div className="demo-scroll">{el}</div>;
const lines = (n: number, text = '내용') => Array.from({ length: n }, (_, i) => <p key={i} className="demo-pad demo-line">{text} {i + 1}</p>);

const overlayNote = '무대가 기준 상자라서 position="fixed" 로 바꿔도 이 안에 머물러요.';

// ---- 예제 데이터
const menuItems = [
  { id: 'edit', label: '수정', onSelect: () => {}, shortcut: 'E' },
  { id: 'copy', label: '복제', onSelect: () => {} },
  { id: 'delete', label: '삭제', onSelect: () => {}, danger: true },
];
const navItems = [
  { id: 'home', label: '홈', current: true },
  { id: 'courses', label: '강의' },
  { id: 'mentors', label: '멘토' },
  { id: 'me', label: '내 정보' },
];
const comments: CommentData[] = [
  { id: 'c1', author: '김하늘', time: '3분 전', text: '예제가 정말 이해하기 쉬웠어요.', likes: 4 },
  { id: 'c2', author: '이도윤', time: '1시간 전', text: '2강 자료도 올려 주실 수 있나요?', likes: 1, liked: true },
];
const slideCards = ['온보딩 1: 강의 찾기', '온보딩 2: 학습 기록', '온보딩 3: 후기 남기기'].map((c) => (
  <div key={c} className="demo-slide-fill">{c}</div>
));
const svg = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 240"><rect width="400" height="240" fill="#f1f1f1"/><circle cx="130" cy="120" r="70" fill="#ffd400"/><rect x="210" y="60" width="130" height="120" fill="#0e0e0e"/></svg>',
)}`;
const wait = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms));

/** useToast 는 훅이라서, 옵션을 props 로 받아 버튼으로 띄우는 작은 틀을 둔다. */
function ToastTrigger(options: ToastOptions) {
  const toast = useToast();
  return <Button onClick={() => toast.push(options)}>토스트 띄우기</Button>;
}

const motion = (easing: string): PlaygroundConfig => ({
  name: 'MotionTrack',
  component: MotionTrack,
  props: 'MotionTrackProps',
  args: { easing, playKey: 0 },
  ranges: { playKey: [0, 20] },
  actions: [{ label: '다시 재생', run: ({ args, set }) => set({ playKey: Number(args.playKey ?? 0) + 1 }) }],
  wrap: md,
});

const configs: Record<string, PlaygroundConfig | PlaygroundConfig[]> = {
  Accordion: {
    name: 'Accordion',
    component: Accordion,
    props: 'AccordionProps',
    args: {
      items: [
        { id: 'a', title: '수강 기간은 얼마나 되나요?', content: '결제일부터 1년 동안 들을 수 있어요.' },
        { id: 'b', title: '환불 규정이 궁금해요', content: '7일 이내, 진도율 10% 미만이면 전액 환불돼요.' },
        { id: 'c', title: '수료증이 나오나요?', content: '진도율 80%를 넘기면 바로 받을 수 있어요.', disabled: false },
      ],
      defaultOpen: ['a'],
    },
    wrap: md,
  },
  AgentSteps: {
    name: 'AgentSteps',
    component: AgentSteps,
    props: 'AgentStepsProps',
    args: {
      steps: [
        { id: '1', label: '질문 이해하기', status: 'done' },
        { id: '2', label: '자료 찾기', status: 'done', detail: '문서 4개' },
        { id: '3', label: '답변 쓰기', status: 'running' },
        { id: '4', label: '검토하기', status: 'pending' },
      ],
    },
    wrap: md,
  },
  BackNavigation: {
    name: 'BackButton',
    component: BackButton,
    props: 'BackButtonProps',
    html: ['disabled'],
    on: { onClick: () => undefined },
  },
  Badge: {
    name: 'Badge',
    component: Badge,
    props: 'BadgeProps',
    args: { count: 3, children: <Button variant="line" iconOnly aria-label="알림"><Icon name="bell" /></Button> },
    ranges: { count: [0, 120], max: [1, 99] },
  },
  Banner: {
    name: 'Banner',
    component: Banner,
    props: 'BannerProps',
    args: { tone: 'info', children: '12월 1일 새벽 2시부터 30분 동안 점검이 있어요.', action: <Button size="sm" variant="line">자세히</Button> },
    wrap: lg,
  },
  BentoMenu: {
    name: 'BentoMenu',
    component: BentoMenu,
    props: 'BentoMenuProps',
    args: {
      items: [
        { id: 'learn', label: '강의', description: '지금 듣는 강의', size: 'wide', tone: 'dark' },
        { id: 'note', label: '노트' },
        { id: 'qna', label: '질문' },
        { id: 'plan', label: '학습 계획', size: 'tall' },
        { id: 'cert', label: '수료증' },
      ],
    },
    wrap: popover,
  },
  BottomSheet: [
    {
      name: 'BottomSheet',
      component: BottomSheet,
      props: 'BottomSheetProps',
      args: {
        open: true,
        title: '공유하기',
        position: 'absolute',
        children: (
          <>
            <SheetAction>링크 복사</SheetAction>
            <SheetAction>카카오톡으로 보내기</SheetAction>
            <SheetAction danger>신고하기</SheetAction>
          </>
        ),
      },
      wrap: box,
      note: `open 을 켜고 끄며 열림을 확인해 보세요. Esc 나 바깥을 누르면 onClose 가 불려 open 이 꺼져요. ${overlayNote}`,
    },
    {
      name: 'SheetAction',
      component: SheetAction,
      props: 'SheetActionProps',
      args: { children: '링크 복사' },
      wrap: md,
    },
  ],
  Breadcrumb: {
    name: 'Breadcrumb',
    component: Breadcrumb,
    props: 'BreadcrumbProps',
    args: {
      items: [
        { label: '홈', href: '#' },
        { label: '강의', href: '#' },
        { label: '프론트엔드', href: '#' },
        { label: 'React', href: '#' },
        { label: '접근성 입문' },
      ],
      maxItems: 4,
    },
    hide: ['renderLink'],
    ranges: { maxItems: [2, 6] },
  },
  Button: {
    name: 'Button',
    component: Button,
    props: 'ButtonProps',
    args: { children: '저장하기' },
    html: ['disabled'],
    on: { onClick: () => undefined },
    note: 'iconOnly 를 켜면 정사각 버튼이 돼요. 실제로 쓸 때는 aria-label 을 꼭 넣어 주세요.',
  },
  Card: [
    {
      name: 'Card',
      component: Card,
      props: 'CardProps',
      args: {
        children: (
          <>
            <CardMedia art="circle-square" />
            <CardBody>
              <h3>접근성 입문</h3>
              <p>키보드와 스크린리더로 쓸 수 있는 UI를 만들어요.</p>
            </CardBody>
            <CardFooter>
              <Button size="sm">수강하기</Button>
            </CardFooter>
          </>
        ),
      },
      wrap: md,
    },
    {
      name: 'CardMedia',
      component: CardMedia,
      props: 'CardMediaProps',
      args: { art: 'circle-square' },
      wrap: (el) => md(<Card>{el}</Card>),
    },
  ],
  Carousel: {
    name: 'Carousel',
    component: Carousel,
    props: 'CarouselProps',
    args: {
      label: '이번 달 강의',
      slideWidth: '76%',
      children: ['접근성 입문', '디자인 시스템', '웹 성능', 'CSS 레이아웃'].map((t, i) => (
        <article key={t} className="demo-slide" data-tone={['mark', 'ink', 'paper', 'wash'][i]}>
          <div><h3>{t}</h3></div>
        </article>
      )),
    },
    wrap: lg,
  },
  ChatInput: { name: 'ChatInput', component: ChatInput, props: 'ChatInputProps', args: { placeholder: '무엇이든 물어보세요' }, wrap: md },
  Checkbox: {
    name: 'Checkbox',
    component: Checkbox,
    props: 'CheckboxProps',
    args: { label: '약관에 동의합니다', checked: false },
    html: ['checked', 'disabled'],
    on: { onChange: ({ set }, e: { target: { checked: boolean } }) => set({ checked: e.target.checked }) },
  },
  CitedText: {
    name: 'CitedText',
    component: CitedText,
    props: 'CitedTextProps',
    args: {
      text: 'WCAG는 대비 4.5:1 이상을 권장해요[1]. 키보드만으로 모든 기능을 쓸 수 있어야 해요[2].',
      sources: [
        { id: 1, title: 'WCAG 2.2 — 1.4.3 Contrast (Minimum)', href: 'https://www.w3.org/TR/WCAG22/#contrast-minimum' },
        { id: 2, title: 'WCAG 2.2 — 2.1 Keyboard Accessible', href: 'https://www.w3.org/TR/WCAG22/#keyboard-accessible' },
      ],
    },
    wrap: md,
    note: 'text 안의 [번호] 가 sources 의 id 와 이어져요.',
  },
  CoachMark: {
    name: 'CoachMark',
    component: CoachMark,
    props: 'CoachMarkProps',
    args: { open: true, content: '여기서 저장한 강의를 모아 볼 수 있어요.', children: <Button variant="mark">보관함</Button> },
    wrap: popover,
  },
  Comment: {
    name: 'CommentThread',
    component: CommentThread,
    props: 'CommentThreadProps',
    args: { comments },
    on: {
      onSubmit: ({ args, set }, text: string) =>
        set({ comments: [...(args.comments as CommentData[]), { id: `n${Date.now()}`, author: '나', time: '방금', text, likes: 0 }] }),
      onToggleLike: ({ args, set }, id: string) =>
        set({
          comments: (args.comments as CommentData[]).map((c) => (c.id === id ? { ...c, liked: !c.liked, likes: c.likes + (c.liked ? -1 : 1) } : c)),
        }),
    },
    wrap: md,
  },
  DonerMenu: {
    name: 'DonerMenu',
    component: DonerMenu,
    props: 'DonerMenuProps',
    args: {
      options: [
        { value: 'free', label: '무료' },
        { value: 'new', label: '신규' },
        { value: 'cert', label: '수료증 발급' },
      ],
      value: ['free'],
    },
    wrap: popover,
  },
  Drawer: {
    name: 'Drawer',
    component: Drawer,
    props: 'DrawerProps',
    args: {
      open: true,
      title: '설정',
      position: 'absolute',
      children: (
        <ul className="demo-plain">
          <li>알림</li>
          <li>개인정보</li>
          <li>로그아웃</li>
        </ul>
      ),
    },
    wrap: box,
    note: overlayNote,
  },
  Dropdown: {
    name: 'Dropdown',
    component: Dropdown,
    props: 'DropdownProps',
    args: {
      label: '정렬',
      value: 'new',
      options: [
        { value: 'new', label: '최신순' },
        { value: 'popular', label: '인기순' },
        { value: 'price', label: '가격순' },
        { value: 'soon', label: '마감 임박순', disabled: true },
      ],
    },
    hide: ['name'],
    wrap: popover,
  },
  EditablePrompt: {
    name: 'EditablePrompt',
    component: EditablePrompt,
    props: 'EditablePromptProps',
    args: { text: '접근성 체크리스트를 5개만 알려 줘' },
    on: { onResubmit: ({ set }, next: string) => set({ text: next }) },
    wrap: md,
  },
  EmptyState: {
    name: 'EmptyState',
    component: EmptyState,
    props: 'EmptyStateProps',
    args: { mark: '＋', title: '아직 저장한 강의가 없어요', children: '마음에 드는 강의에 북마크를 누르면 여기에 모여요.', actions: <Button variant="mark">강의 둘러보기</Button> },
    note: '빈 화면 9종은 모두 이 컴포넌트 하나로 mark, title, 문구, actions 만 바꿔 만들어요.',
  },
  Fab: {
    name: 'Fab',
    component: Fab,
    props: 'FabProps',
    args: { label: '메모 쓰기', icon: 'plus', position: 'absolute' },
    on: { onClick: () => undefined },
    wrap: (el) => <div className="demo-frame">{lines(12, '메모')}{el}</div>,
    note: overlayNote,
  },
  Feed: {
    name: 'Feed',
    component: Feed,
    props: 'FeedProps',
    args: {
      items: [
        { id: '1', kind: 'add', content: '“접근성 입문”을 보관함에 담았어요', time: '방금' },
        { id: '2', kind: 'edit', content: '학습 목표를 주 3회로 바꿨어요', time: '2시간 전' },
        { id: '3', kind: 'delete', content: '“웹 성능” 메모를 지웠어요', time: '어제' },
      ],
      freshId: '1',
    },
    wrap: md,
  },
  FilterButton: {
    name: 'FilterButton',
    component: FilterButton,
    props: 'FilterButtonProps',
    args: {
      activeCount: 1,
      children: (
        <fieldset className="demo-group">
          <legend>난이도</legend>
          {['입문', '초급', '중급'].map((l, i) => (
            <Checkbox key={l} label={l} defaultChecked={i === 0} />
          ))}
        </fieldset>
      ),
    },
    ranges: { activeCount: [0, 12] },
    wrap: popover,
  },
  Form: {
    name: 'Field',
    component: Field,
    props: 'FieldProps',
    args: {
      label: '이메일',
      help: '수강 안내를 받을 주소입니다.',
      children: ({ id, describedBy, invalid }: { id: string; describedBy?: string; invalid: boolean }) => (
        <Input id={id} type="email" aria-describedby={describedBy} invalid={invalid} placeholder="name@example.com" />
      ),
    },
    note: 'error 에 글자를 넣으면 입력 칸이 오류 상태가 되고, aria-describedby 가 오류 문구로 이어져요.',
    wrap: md,
  },
  HamburgerMenu: {
    name: 'HamburgerMenu',
    component: HamburgerMenu,
    props: 'HamburgerMenuProps',
    args: { items: navItems, open: false, position: 'absolute' },
    wrap: box,
    note: overlayNote,
  },
  Icon: {
    name: 'Icon',
    component: Icon,
    props: 'IconProps',
    args: { name: 'bell', size: 48 },
    ranges: { size: [12, 96], strokeWidth: [0.5, 4, 0.25] },
  },
  InfiniteScroll: {
    name: 'InfiniteScroll',
    component: InfiniteScroll,
    props: 'InfiniteScrollProps',
    args: { hasMore: true, loading: false, children: lines(6, '게시글'), endMessage: '마지막 글이에요' },
    hide: ['root'],
    on: {
      onLoadMore: ({ args, set }) => {
        if (args.loading) return;
        set({ loading: true });
        window.setTimeout(() => {
          const now = (args.children as ReactNode[]).length;
          set({ loading: false, children: lines(now + 4, '게시글'), hasMore: now + 4 < 20 });
        }, 700);
      },
    },
    wrap: scroll,
    note: 'hasMore 와 loading 을 직접 바꿔 보거나, 상자를 끝까지 스크롤해 onLoadMore 를 불러 보세요.',
  },
  InlineError: { name: 'InlineError', component: InlineError, props: 'InlineErrorProps', args: { children: '이메일 형식이 아니에요. @ 뒤에 주소를 넣어 주세요.' }, hide: ['id'] },
  Input: {
    name: 'Input',
    component: Input,
    props: 'InputProps',
    args: { value: '', placeholder: '검색어', 'aria-label': '검색어' },
    html: ['placeholder', 'disabled', 'readOnly', 'type'],
    on: { onChange: ({ set }, e: { target: { value: string } }) => set({ value: e.target.value }) },
    wrap: md,
  },
  InputField: {
    name: 'InputField',
    component: InputField,
    props: 'InputFieldProps',
    args: { label: '비밀번호', type: 'password', value: '', help: '8자 이상', maxLength: 20, revealable: true, showCount: true },
    hide: ['startAddon', 'endAddon'],
    html: ['type', 'placeholder', 'maxLength', 'disabled', 'required'],
    on: { onChange: ({ set }, e: { target: { value: string } }) => set({ value: e.target.value }) },
    wrap: md,
  },
  KebabMenu: { name: 'KebabMenu', component: KebabMenu, props: 'KebabMenuProps', args: { items: menuItems, label: '강의 더 보기' }, wrap: popover },
  Loader: { name: 'Loader', component: Loader, props: 'LoaderProps', args: { variant: 'spinner', label: '불러오는 중' }, wrap: md },
  LongPress: {
    name: 'LongPressMenu',
    component: LongPressMenu,
    props: 'LongPressMenuProps',
    args: {
      actions: [
        { id: 'pin', label: '고정', onSelect: () => {} },
        { id: 'delete', label: '삭제', danger: true, onSelect: () => {} },
      ],
      children: <div className="demo-pad">길게 누르거나 ⋯ 버튼을 눌러 보세요</div>,
    },
    wrap: popover,
  },
  MeatballsMenu: { name: 'MeatballsMenu', component: MeatballsMenu, props: 'MeatballsMenuProps', args: { items: menuItems, label: '파일 더 보기' }, wrap: popover },
  Modal: {
    name: 'Modal',
    component: Modal,
    props: 'ModalProps',
    args: { open: false, title: '강의를 삭제할까요?', description: '삭제한 강의는 되돌릴 수 없어요.' },
    on: { onClose: ({ set }) => set({ open: false }) },
    wrap: (el, { set }) => (
      <div className="demo-stack">
        <Button onClick={() => set({ open: true })}>모달 열기</Button>
        {el}
      </div>
    ),
    note: 'Modal 은 브라우저의 dialog 라서 화면 전체 위에 떠요. Esc 나 닫기를 누르면 onClose 로 open 이 꺼져요.',
  },
  Notification: {
    name: 'NotificationBell',
    component: NotificationBell,
    props: 'NotificationBellProps',
    args: { count: 3 },
    ranges: { count: [0, 30] },
    on: { onClick: ({ set }) => set({ count: 0 }) },
    note: '종을 누르면 onClick 에서 count 를 0 으로 바꿔요. 10 이상이면 9+ 로 줄여 보여 줘요.',
  },
  OptimisticToggle: {
    name: 'OptimisticToggle',
    component: OptimisticToggle,
    props: 'OptimisticToggleProps',
    args: { pressed: false, count: 12, label: '좋아요' },
    on: {
      onToggle: async ({ args, set }, next: boolean) => {
        await wait(800);
        set({ pressed: next, count: Number(args.count) + (next ? 1 : -1) });
      },
    },
    note: '누르면 바로 바뀌고, 0.8초 뒤 서버 응답이 온 것처럼 pressed 와 count 가 갱신돼요.',
  },
  Pagination: { name: 'Pagination', component: Pagination, props: 'PaginationProps', args: { page: 4, pageCount: 12 }, ranges: { page: [1, 12], pageCount: [1, 40], siblingCount: [0, 3] }, wrap: lg },
  Picker: [
    {
      name: 'DatePicker',
      component: DatePicker,
      props: 'DatePickerProps',
      args: { value: null },
      hide: ['minDate', 'defaultMonth'],
      wrap: md,
    },
    {
      name: 'TimeSlots',
      component: TimeSlots,
      props: 'TimeSlotsProps',
      args: { options: ['10:00', '11:00', '13:30', '15:00', '16:30'], value: '11:00' },
      wrap: md,
    },
  ],
  PinchZoom: {
    name: 'PinchZoom',
    component: PinchZoom,
    props: 'PinchZoomProps',
    args: { label: '캠퍼스 지도', min: 1, max: 3, children: <div className="demo-map" /> },
    ranges: { min: [0.5, 2, 0.5], max: [1.5, 6, 0.5] },
    wrap: md,
  },
  ProgressBar: [
    { name: 'ProgressBar', component: ProgressBar, props: 'ProgressBarProps', args: { value: 40, label: '진도율' }, ranges: { value: [0, 100], max: [10, 200, 10] }, wrap: md },
    { name: 'ProgressSteps', component: ProgressSteps, props: 'ProgressStepsProps', args: { steps: ['장바구니', '결제', '완료'], current: 1 }, ranges: { current: [0, 2] }, wrap: md },
  ],
  ProgressiveImage: {
    name: 'ProgressiveImage',
    component: ProgressiveImage,
    props: 'ProgressiveImageProps',
    args: { alt: '노란 원과 검은 사각형', placeholder: 'linear-gradient(135deg, #ffd400 30%, #0e0e0e 30%)', height: 220 },
    actions: [
      { label: '이미지 도착시키기', run: ({ set }) => set({ src: svg }) },
      { label: '이미지 비우기', run: ({ set }) => set({ src: undefined }) },
    ],
    hide: ['src'],
    wrap: md,
  },
  ProgressRing: { name: 'ProgressRing', component: ProgressRing, props: 'ProgressRingProps', args: { value: 7, max: 10, label: '이번 주 목표', children: '7/10' }, ranges: { value: [0, 10], max: [1, 20], size: [48, 200] } },
  PullToRefresh: {
    name: 'PullToRefresh',
    component: PullToRefresh,
    props: 'PullToRefreshProps',
    args: { height: 300, children: lines(10, '알림') },
    on: { onRefresh: () => wait(1000) },
    ranges: { threshold: [30, 160] },
    wrap: md,
  },
  RadioButtons: {
    name: 'RadioGroup',
    component: RadioGroup,
    props: 'RadioGroupProps',
    args: {
      legend: '결제 방법',
      value: 'card',
      options: [
        { value: 'card', label: '신용카드', description: '할부 가능' },
        { value: 'bank', label: '계좌이체' },
        { value: 'point', label: '포인트', disabled: true },
      ],
    },
    hide: ['name'],
    wrap: md,
  },
  ResponseFeedback: { name: 'ResponseFeedback', component: ResponseFeedback, props: 'ResponseFeedbackProps', args: { reasons: ['정확하지 않아요', '너무 길어요', '질문과 달라요'] }, wrap: md },
  ResponseVariants: {
    name: 'ResponseVariants',
    component: ResponseVariants,
    props: 'ResponseVariantsProps',
    args: { variants: ['첫 번째 답변이에요. 짧게 요약했어요.'] },
    on: {
      onRegenerate: ({ args, set }) => {
        set({ loading: true });
        window.setTimeout(() => {
          const list = args.variants as ReactNode[];
          set({ loading: false, variants: [...list, `${list.length + 1}번째 답변이에요. 조금 다르게 써 봤어요.`] });
        }, 900);
      },
    },
    wrap: md,
  },
  SearchField: { name: 'SearchField', component: SearchField, props: 'SearchFieldProps', args: { value: '', placeholder: '강의 검색', shortcut: '/' }, hide: ['controls'], wrap: md },
  SegmentedControl: {
    name: 'SegmentedControl',
    component: SegmentedControl,
    props: 'SegmentedControlProps',
    args: {
      label: '보기 방식',
      value: 'list',
      options: [
        { value: 'list', label: '목록' },
        { value: 'grid', label: '격자' },
        { value: 'map', label: '지도', disabled: true },
      ],
    },
  },
  Sidebar: {
    name: 'Sidebar',
    component: Sidebar,
    props: 'SidebarProps',
    args: {
      current: 'home',
      collapsed: false,
      items: [
        { id: 'home', label: '홈', icon: 'home' },
        { id: 'calendar', label: '일정', icon: 'calendar' },
        { id: 'alerts', label: '알림', icon: 'bell' },
        { id: 'me', label: '내 정보', icon: 'user' },
      ],
    },
    hide: ['renderLink'],
    on: { onSelect: ({ set }, id: string) => set({ current: id }) },
    wrap: (el) => <div className="demo-shell">{el}</div>,
  },
  SliderControls: [
    { name: 'Slider', component: Slider, props: 'SliderProps', args: { label: '최대 인원', min: 0, max: 30, value: 12 }, hide: ['format', 'defaultValue'], wrap: md },
    { name: 'RangeSlider', component: RangeSlider, props: 'RangeSliderProps', args: { label: '가격', min: 0, max: 100, value: [20, 70] }, hide: ['format', 'defaultValue'], wrap: md },
  ],
  Snackbar: {
    name: 'Snackbar',
    component: Snackbar,
    props: 'SnackbarProps',
    args: { open: true, message: '강의를 삭제했어요', actionLabel: '되돌리기', position: 'absolute', duration: 5000 },
    on: { onAction: ({ set }) => set({ open: false }) },
    ranges: { duration: [1000, 10000, 500] },
    wrap: (el) => <div className="demo-snack">{el}</div>,
    note: `duration 이 지나면 onClose 가 불려 open 이 꺼져요. ${overlayNote}`,
  },
  SortableList: {
    name: 'SortableList',
    component: SortableList,
    props: 'SortableListProps',
    args: {
      label: '학습 순서',
      items: [
        { id: 'a', label: 'HTML 기초' },
        { id: 'b', label: 'CSS 레이아웃' },
        { id: 'c', label: 'JavaScript' },
        { id: 'd', label: 'React' },
      ],
    },
    on: { onReorder: ({ set }, items: unknown[]) => set({ items }) },
    wrap: md,
  },
  StairsMenu: {
    name: 'StairsMenu',
    component: StairsMenu,
    props: 'StairsMenuProps',
    args: {
      label: '정렬',
      value: 'new',
      options: [
        { value: 'new', label: '최신순' },
        { value: 'popular', label: '인기순' },
        { value: 'rating', label: '평점순' },
      ],
    },
    wrap: popover,
  },
  Stepper: { name: 'Stepper', component: Stepper, props: 'StepperProps', args: { label: '인원', min: 1, max: 10, value: 2, unit: '명' }, hide: ['defaultValue'] },
  StickyHeader: {
    name: 'StickyHeader',
    component: StickyHeader,
    props: 'StickyHeaderProps',
    args: { children: <strong>강의 목록</strong> },
    wrap: (el) => <div className="demo-scroll">{el}{lines(20)}</div>,
  },
  StreamingText: {
    name: 'StreamingText',
    component: StreamingText,
    props: 'StreamingTextProps',
    args: { text: '스트리밍 중인 답변은 이렇게 이어 붙어요. streaming 을 끄면 커서와 멈춤 버튼이 사라져요.', streaming: true },
    on: { onStop: ({ set }) => set({ streaming: false }) },
    wrap: md,
  },
  SuggestedPrompts: { name: 'SuggestedPrompts', component: SuggestedPrompts, props: 'SuggestedPromptsProps', args: { prompts: ['이번 주 학습 계획 짜 줘', '접근성 체크리스트', 'CSS grid 예제'] }, wrap: md },
  SwipeRow: {
    name: 'SwipeRow',
    component: SwipeRow,
    props: 'SwipeRowProps',
    args: { children: <div className="demo-pad">옆으로 밀어 보세요</div>, deleteLabel: '삭제' },
    ranges: { actionWidth: [56, 160] },
    wrap: md,
  },
  SwipeView: {
    name: 'SwipeView',
    component: SwipeView,
    props: 'SwipeViewProps',
    args: { label: '시작 안내', index: 0, children: slideCards },
    ranges: { index: [0, 2], threshold: [10, 200] },
    hide: ['defaultIndex'],
    wrap: md,
  },
  TabBar: {
    name: 'TabBar',
    component: TabBar,
    props: 'TabBarProps',
    args: {
      idBase: 'pg-tabbar',
      value: 'home',
      items: [
        { id: 'home', label: '홈', icon: 'home' },
        { id: 'search', label: '검색', icon: 'search' },
        { id: 'alerts', label: '알림', icon: 'bell', badge: 2 },
        { id: 'me', label: '내 정보', icon: 'user' },
      ],
    },
    hide: ['idBase'],
    wrap: md,
  },
  Tag: [
    { name: 'Tag', component: Tag, props: 'TagProps', args: { children: '신규' }, on: { onRemove: () => undefined } },
    { name: 'TagInput', component: TagInput, props: 'TagInputProps', args: { label: '관심 기술', value: ['React', 'CSS'], placeholder: '입력 후 Enter' }, ranges: { max: [1, 10] }, wrap: md },
    {
      name: 'TagFilter',
      component: TagFilter,
      props: 'TagFilterProps',
      args: {
        label: '분야',
        value: 'all',
        options: [
          { value: 'all', label: '전체' },
          { value: 'fe', label: '프론트엔드' },
          { value: 'be', label: '백엔드' },
          { value: 'design', label: '디자인' },
        ],
      },
    },
  ],
  ThinkingIndicator: { name: 'ThinkingIndicator', component: ThinkingIndicator, props: 'ThinkingIndicatorProps' },
  Toast: {
    name: 'ToastTrigger',
    component: ToastTrigger,
    props: 'ToastOptions',
    args: { kind: 'ok', message: '저장했어요', duration: 4000 },
    ranges: { duration: [1000, 10000, 500] },
    note: '토스트는 useToast().push(옵션) 으로 띄워요. 여기서는 옵션(ToastOptions)을 조정하고 버튼으로 띄워 봐요.',
  },
  Toggle: { name: 'Toggle', component: Toggle, props: 'ToggleProps', args: { label: '알림 받기', description: '새 강의가 열리면 알려 드려요.', checked: true }, hide: ['defaultChecked'], wrap: md },
  Tooltip: {
    name: 'Tooltip',
    component: Tooltip,
    props: 'TooltipProps',
    args: { content: '변경 사항을 저장해요', children: <Button variant="line">마우스를 올려 보세요</Button> },
    wrap: popover,
  },
  TopLoadingBar: { name: 'TopLoadingBar', component: TopLoadingBar, props: 'TopLoadingBarProps', args: { active: true, position: 'absolute' }, wrap: box, note: overlayNote },
  TopTabs: {
    name: 'TopTabs',
    component: TopTabs,
    props: 'TopTabsProps',
    args: {
      idBase: 'pg-toptabs',
      value: 'all',
      items: [
        { id: 'all', label: '전체', count: 24 },
        { id: 'ing', label: '수강 중', count: 3 },
        { id: 'done', label: '완료' },
      ],
    },
    hide: ['idBase'],
    wrap: md,
  },
  VeggieBurger: { name: 'VeggieBurger', component: VeggieBurger, props: 'VeggieBurgerProps', args: { items: navItems, open: false }, wrap: popover },
  WaffleMenu: {
    name: 'WaffleMenu',
    component: WaffleMenu,
    props: 'WaffleMenuProps',
    args: {
      open: false,
      items: ['메일', '캘린더', '드라이브', '문서', '노트', '채팅'].map((label, i) => ({ id: `app${i}`, label })),
    },
    wrap: popover,
  },

  // ---- 움직임: 폴더 하나를 여러 항목이 나눠 써서 demo 이름으로 둔다
  MotionEaseIn: motion('ease-in'),
  MotionEaseOut: motion('ease-out'),
  MotionSpring: motion('spring'),
  MotionBounce: {
    name: 'Bounce',
    component: Bounce,
    props: 'BounceProps',
    args: { playKey: 0, children: <span className="demo-ball" /> },
    actions: [{ label: '다시 재생', run: ({ args, set }) => set({ playKey: Number(args.playKey ?? 0) + 1 }) }],
    wrap: (el) => <div className="demo-bounce-stage">{el}</div>,
  },
  MotionStagger: {
    name: 'Stagger',
    component: Stagger,
    props: 'StaggerProps',
    args: { playKey: 0, step: 60, children: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript'].map((t) => <p key={t} className="demo-pad demo-line">{t}</p>) },
    ranges: { step: [0, 300, 10] },
    actions: [{ label: '다시 재생', run: ({ args, set }) => set({ playKey: Number(args.playKey ?? 0) + 1 }) }],
    wrap: md,
  },
  MotionFade: {
    name: 'Fade',
    component: Fade,
    props: 'FadeProps',
    args: { show: true, children: <div className="demo-bubble">위치는 그대로, 투명도만 바뀌어요.</div> },
    wrap: (el) => <div className="demo-fade-box">{el}</div>,
  },
  MotionSlide: {
    name: 'SlideSteps',
    component: SlideSteps,
    props: 'SlideStepsProps',
    args: { index: 0, steps: ['1단계 · 계정 만들기', '2단계 · 관심 분야 고르기', '3단계 · 알림 설정'].map((t) => <div key={t} className="demo-pad demo-slide-fill">{t}</div>) },
    ranges: { index: [0, 2] },
    wrap: md,
  },
  MotionZoomTransition: {
    name: 'ZoomTransition',
    component: ZoomTransition,
    props: 'ZoomTransitionProps',
    args: {
      label: '강의',
      items: [
        { id: 'a', title: '접근성', tone: 'mark', detail: '키보드와 스크린리더로 쓸 수 있는 UI를 만드는 6주 과정이에요.' },
        { id: 'b', title: '디자인 시스템', tone: 'ink', detail: '토큰과 컴포넌트로 일관된 화면을 만드는 8주 과정이에요.' },
        { id: 'c', title: '웹 성능', tone: 'wash', detail: '측정하고 줄이는 방법을 배우는 4주 과정이에요.' },
      ],
    },
    wrap: (el) => <div className="demo-md demo-zoom-stage">{el}</div>,
  },
};

/** 항목에 맞는 설정. 훅만 있는 폴더(DoubleTap, EdgeSwipe, 공유 요소 전환)는 없다. */
export function playgroundFor(entry: Entry): PlaygroundConfig[] | undefined {
  const hit = configs[entry.demo] ?? (entry.folder === 'Motion' ? undefined : configs[entry.folder]);
  return hit === undefined ? undefined : Array.isArray(hit) ? hit : [hit];
}
