# UI 요소 도감 (React + raw CSS)

UI 요소 90가지(UI 컴포넌트 54 + 빈 화면 9 + AI 화면 9 + 제스처 9 + 움직임 9)를 **React + 순수 CSS**로 만든 모음입니다. 쇼케이스 SPA가 함께 들어 있어서, 미리보기와 소스(TSX/CSS)를 바로 확인할 수 있어요.

- 런타임 의존성은 `react`, `react-dom` 두 개뿐입니다. (CSS 라이브러리, 아이콘 라이브러리, 라우터, 상태 관리, 구문 강조 라이브러리 모두 없음)
- 스타일은 네이티브 CSS 중첩으로 작성했고, 컴포넌트마다 루트 클래스 `ui-<이름>` 아래에 전부 중첩되어 있어서 다른 CSS와 충돌하지 않습니다.
- 모든 컴포넌트는 키보드와 스크린리더를 고려해 만들었습니다. (listbox, menu, tablist, switch 등 ARIA 패턴)

```bash
npm install
npm run dev        # 쇼케이스 실행 (미리보기, 속성 조정, 소스 보기)
npm run build      # 타입 검사 + 빌드
```

## 속성 조정 탭

쇼케이스의 각 항목에는 **속성 조정** 탭이 있어서 props 값을 바꾸며 컴포넌트가 어떻게 달라지는지 바로 볼 수 있어요.

- 조정 칸은 `src/types/props`의 타입 정의를 읽어 자동으로 만들어요. `boolean`은 체크박스, `'a' | 'b'` 유니언과 `ButtonVariant` 같은 별칭은 선택 상자, `number`는 숫자 칸(설정하면 슬라이더), `string`/`ReactNode`는 글자 칸, `IconName`은 아이콘 목록이 돼요. 배열이나 요소 같은 값은 예제 값을 그대로 씁니다.
- 타입 옆에 컴포넌트 소스에서 읽은 **기본값**과 props의 JSDoc **설명**이 함께 보여요.
- 컴포넌트를 직접 조작하면 짝이 되는 값이 따라 바뀌어요(`onChange` → `value`/`checked`/`page`, `onOpenChange` → `open`, `onClose` → `open=false`). 모든 이벤트 호출은 **이벤트 기록**에 남습니다.
- 지금 값으로 쓴 **JSX 코드**가 바로 옆에 갱신돼요.
- 무대가 기준 상자라서 오버레이의 `position="fixed"`도 무대 안에 머물러요. 이상한 값으로 컴포넌트가 깨지면 "처음 값으로 되돌리기"가 나와요.

설정은 `src/showcase/playground/configs.tsx`에 있고, 컴포넌트마다 필수 데이터(`args`)와 자동으로 못 잇는 이벤트(`on`)만 적어요. 훅만 있는 항목(두 번 탭, 가장자리 스와이프, 공유 요소 전환)에는 이 탭이 없어요.

## 내 프로젝트에 가져다 쓰기

1. `src/ui/`, `src/types/`, `src/styles/` 세 폴더를 통째로 복사합니다. (`ui`가 `types`를 상대 경로로 가져오므로 둘은 같은 부모 폴더 아래에 둡니다.)
2. 앱 진입점에서 공용 스타일을 **한 번** 불러옵니다.

   ```tsx
   import './styles/tokens.css';
   import './styles/base.css';
   ```

   `base.css`는 필수입니다. `box-sizing`, `[hidden]`, 폼 요소 글꼴 상속, `:focus-visible`, `.ui-sr-only`가 여기 있습니다.
3. 필요한 컴포넌트를 import 해서 씁니다. 컴포넌트의 CSS는 컴포넌트가 직접 import 하므로 따로 불러올 필요가 없습니다.

   ```tsx
   import { Button, Modal, useToast, type ButtonProps } from './ui';
   ```

   타입도 `./ui`에서 함께 나옵니다. 타입만 필요하면 `./types`에서 바로 가져와도 됩니다.

4. 토스트를 쓴다면 앱 최상단에서 한 번 감쌉니다.

   ```tsx
   <ToastProvider><App /></ToastProvider>
   ```

필요한 컴포넌트 폴더만 골라 복사해도 됩니다. 단, 아래 "공용 의존" 표의 폴더는 같이 가져가야 해요.

## 폴더 구조

```
src/
  styles/
    tokens.css        디자인 토큰 (색, 글꼴, 테두리 두께, 움직임)
    base.css          리셋과 접근성 공용 규칙
  ui/                 컴포넌트 (동작과 마크업만, 타입 선언 없음)
    index.ts          전체 export (컴포넌트 + 공용 도구 + types 다시 내보내기)
    _shared/          cx, useControllable, useDismiss, useOverlay
    ActionMenu/       KebabMenu, MeatballsMenu가 함께 쓰는 메뉴 본체 (따로 export 하지 않음)
    Input/            InputField, 검색 등에서 쓰는 맨 입력 칸
    Button/ ... WaffleMenu/   컴포넌트 폴더, 폴더마다 Name.tsx + Name.css
  types/              컴포넌트 타입 (값 없음, 타입 선언만)
    index.ts          전체 타입 export
    common.ts         여러 컴포넌트가 함께 쓰는 타입 (LinkRenderer)
    props/<폴더>.ts   컴포넌트 props, variant/size 같은 props 값 종류
    data/<폴더>.ts    컴포넌트에 넘기는 데이터 모델 (목록 항목, 선택지, 상태 값)
    hooks/<폴더>.ts   훅의 옵션과 반환값 (useForm, useLongPress, useToast 등)
  demos/              컴포넌트별 사용 예제 (복사할 필요 없음)
  showcase/           쇼케이스 SPA (복사할 필요 없음)
    playground/       속성 조정 탭 (타입 파서, 컴포넌트별 설정, 화면)
```

`types/` 파일 이름은 `ui/` 폴더 이름과 같습니다. `ui/Sidebar`의 타입은 `types/props/Sidebar.ts`(props)와 `types/data/Sidebar.ts`(`SidebarItem`)에 있어요. 데이터 타입이나 훅 타입이 없는 컴포넌트는 `props` 파일만 있습니다.

| 이런 타입이면 | 여기에 |
| --- | --- |
| `XxxProps`, 그리고 `ButtonVariant`처럼 props 하나의 값 종류 | `props/` |
| `items`, `options`처럼 배열로 넘기는 항목, 서버에서 받아 그대로 넣는 모델 (`FeedItem`, `CommentData`, `ToastOptions`) | `data/` |
| 훅 인자와 반환값 (`FormRules`, `LongPressOptions`, `ScreenStack`) | `hooks/` |
| 두 개 이상 폴더가 쓰는 타입 | `common.ts` |

## 추가로 들어간 것들

빈 화면, AI 화면, 제스처, 움직임 36개 항목은 컴포넌트 하나에 항목 하나가 아니라, 상황별로 묶어 두었어요.

| 묶음 | 폴더 | 쓰는 법 |
| --- | --- | --- |
| 빈 화면 9종 | `EmptyState` | 첫 사용, 검색 없음, 오프라인, 권한, 완료, 삭제 직후, 오류, 잠김을 `mark`, `title`, 문구, `actions`만 바꿔서 만듭니다. 오류는 `tone="bad"`. |
| AI 화면 | `ThinkingIndicator`, `StreamingText` + `useStreamingText`, `SuggestedPrompts`, `ResponseVariants`, `CitedText`, `ResponseFeedback`, `EditablePrompt`, `ChatInput`, `AgentSteps` | 실제 모델 호출은 포함하지 않았습니다. `useStreamingText`는 연출용이고, 서버 조각은 state에 이어 붙이면 됩니다. |
| 제스처 | `LongPress`(`useLongPress`), `SwipeView`, `SwipeRow`, `SortableList`, `PinchZoom`, `DoubleTap`(`useDoubleTap`), `PullToRefresh`, `EdgeSwipe`(`useEdgeSwipe`) | 포인터 이벤트로 구현했고, 숨은 동작마다 키보드나 보이는 버튼 대안을 함께 둡니다. |
| 움직임 | `Motion` (`MotionTrack`, `Bounce`, `Stagger`, `Fade`, `SlideSteps`, `ZoomTransition`, `useFlip`) | 곡선과 시간은 `tokens.css`의 `--ui-ease-*`, `--ui-dur-*`. `prefers-reduced-motion`이면 꺼집니다. |

모달이 아닌 오버레이(`BottomSheet`, `Drawer`, `ZoomTransition`)는 `_shared/useOverlay`로 포커스 이동, Tab 가두기, Esc 닫기, 포커스 복원을 처리합니다. 오버레이 컴포넌트에는 `position="fixed"`(기본) 또는 `"absolute"`가 있어서, 작은 영역 안에서 쓸 때는 `absolute`로 바꾸세요.

`OptimisticToggle`은 React 19의 `useOptimistic`, `useTransition`을 씁니다. React 18 이하에서는 동작하지 않아요.

## 테마 바꾸기

색과 글꼴은 `src/styles/tokens.css`의 변수만 덮어쓰면 됩니다.

```css
:root {
  --ui-ink: #1b1f3a;      /* 글자, 테두리 */
  --ui-mark: #7ee0c3;     /* 강조색 */
  --ui-font: 'Pretendard', system-ui, sans-serif;
  --ui-bw: 1px;           /* 테두리 두께 */
}
```

글꼴 파일은 포함하지 않았습니다. 쇼케이스는 `index.html`에서 Google Fonts의 IBM Plex Sans KR, IBM Plex Mono를 불러오고, 내 앱에서는 쓰는 글꼴로 `--ui-font`만 바꾸면 됩니다.

## 라우터 연결 (react-router, Next 등)

링크가 있는 컴포넌트(`Breadcrumb`, `Sidebar`, `CardLink`)는 기본적으로 `<a href>`를 그립니다. 라우터의 Link를 쓰려면 `renderLink`로 넘기세요.

```tsx
import { Link } from 'react-router-dom';
import type { LinkRenderer } from './ui';

const renderLink: LinkRenderer = ({ href, children, ...rest }) => (
  <Link to={href} {...rest}>{children}</Link>
);

<Sidebar items={items} current={path} onSelect={...} renderLink={renderLink} />
```

## 컴포넌트 사용 패턴

- **제어/비제어 둘 다 지원**: `value` + `onChange`로 제어하거나, `defaultValue`만 주고 내버려 둘 수 있습니다. (`Accordion`, `Dropdown`, `Toggle`, `Slider` 등)
- **상태는 data 속성**: `data-open`, `data-variant`처럼 CSS가 읽을 수 있게 노출합니다. 직접 스타일을 덮어쓸 때 참고하세요.
- **폼**: `Field`가 라벨, 도움말, 오류 문구의 id 연결을 맡고, `useForm`이 값, 검증, 첫 오류 칸 포커스를 맡습니다. 예제는 `src/demos/FormDemo.tsx`.
- **모달**: 브라우저 기본 `<dialog>`를 씁니다. 배경 비활성화, 포커스 가두기, Esc 닫기는 브라우저가 처리합니다.

## 공용 의존 (같이 복사해야 하는 폴더)

| 컴포넌트 | 같이 필요한 것 |
| --- | --- |
| 전부 | `types/` (해당 컴포넌트의 타입 파일) |
| 거의 전부 | `_shared/` (cx, useControllable, useDismiss, useOverlay) |
| TopTabs | `TabBar/` 의 `tabId`, `panelId`, `TabPanel` |
| InfiniteScroll | `Loader/` |
| Button, Sidebar, TabBar, Notification 외 | `Icon/` |
| Dropdown, InputField | `Form/` 의 `Field` |
| InputField | `Input/` |
| KebabMenu, MeatballsMenu | `ActionMenu/` |
| Card, Breadcrumb, Sidebar | `types/common.ts` (링크 렌더러) |

쇼케이스의 **소스 탭**은 이 의존 파일을 자동으로 따라가서 `types/props/...`, `_shared/...` 처럼 함께 보여 줍니다.

## 알아둘 점

- CSS 중첩과 `:has()` 등 최신 CSS를 씁니다. 최신 Chrome, Safari, Firefox 기준이에요. 빌드(Vite)가 중첩을 풀어 주긴 하지만, 아주 오래된 브라우저는 목표가 아닙니다.
- 쇼케이스는 소스 탭을 위해 모든 소스를 `?raw`로 번들에 넣습니다(약 650KB). 실제 앱에서는 `src/ui`만 가져가므로 영향이 없어요.
- 쇼케이스 라우팅은 해시(`#/accordion`) 방식이라 정적 호스팅에 바로 올릴 수 있습니다.
