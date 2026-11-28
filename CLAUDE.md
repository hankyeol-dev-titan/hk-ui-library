# CLAUDE.md

React + TypeScript + raw CSS로 만든 UI 컴포넌트 모음(`src/ui`), 그 타입(`src/types`), 쇼케이스(`src/showcase`, `src/demos`).

## 원칙
- 런타임 의존성은 `react`, `react-dom`만 유지한다. 새 패키지가 필요하다고 판단되면 추가하기 전에 먼저 물어본다.
- 스타일은 순수 CSS만 쓴다. Tailwind, CSS-in-JS, CSS Modules, 아이콘/UI 라이브러리를 들이지 않는다.
- 색, 글꼴, 테두리 두께는 `src/styles/tokens.css`의 `--ui-*` 변수에서만 가져온다. 값을 컴포넌트 CSS에 직접 쓰지 않는다.

## 컴포넌트 규칙
- 폴더마다 `Name.tsx` + `Name.css`. 루트 클래스는 `ui-<name>`이고, 모든 규칙을 그 안에 CSS 중첩으로 넣는다. keyframes 이름은 `ui-` 접두사.
- 타입은 컴포넌트 파일에 선언하지 않는다. `src/types/props/<폴더>.ts`(props와 그 값 종류), `src/types/data/<폴더>.ts`(넘기는 데이터 모델), `src/types/hooks/<폴더>.ts`(훅 옵션·반환값), 두 폴더 이상이 쓰면 `src/types/common.ts`에 두고 `src/types/index.ts`에 추가한다. 컴포넌트는 그 파일에서 `import type` 한다. 인라인 props 타입(`{ children }: { children: ReactNode }`)도 이름을 붙여 옮긴다.
- import 순서: react → 다른 ui 모듈 → types → 자기 CSS.
- 상태는 `data-*` 속성(data-open, data-variant 등)으로 노출한다.
- 접근성이 기본이다: 올바른 role/aria, 키보드 조작, 보이는 포커스, 라벨 연결. 아이콘만 있는 버튼은 `aria-label` 필수.
- 값을 가진 컴포넌트는 `useControllable`로 제어/비제어를 모두 지원한다.
- 새 컴포넌트는 `src/ui/index.ts`에 export하고, `src/demos/<Name>Demo.tsx`와 `src/showcase/registry.ts`에 추가한다. 일반 컴포넌트는 `group: 'ui'`(목록에서 id 순 정렬)이고, 빈 화면·AI·제스처·움직임만 묶음을 따로 둔다. 한 폴더를 여러 항목이 나눠 쓰면 registry의 `demo` 이름을 항목마다 따로 둔다.
- 새 컴포넌트는 `src/showcase/playground/configs.tsx`에도 속성 조정 설정을 넣는다. 조정 칸은 `src/types`의 props 정의로 자동으로 생기므로, 필수 데이터(`args`)와 자동으로 못 잇는 이벤트(`on`)만 적는다. props에 JSDoc을 달면 그대로 설명으로 보인다.
- 팝오버가 아닌 오버레이(시트, 드로어)는 `useOverlay`, 바깥 클릭으로 닫는 팝오버는 `useDismiss`를 쓴다. 오버레이는 `position: 'fixed' | 'absolute'` prop을 가진다.
- 제스처로만 되는 동작은 만들지 않는다. 키보드나 보이는 버튼 대안을 항상 함께 둔다. 움직임은 `--ui-ease-*`, `--ui-dur-*` 토큰을 쓰고 `prefers-reduced-motion`에서 끈다.
- 한쪽 면에만 색 띠를 두른 카드 디자인은 쓰지 않는다.

## 작업 방식
- 파일 생성과 수정은 자유롭게 한다.
- `git push` 전에는 반드시 `npm run build`(타입 검사 + 빌드)를 통과시킨다.
- 한국어로, 존댓말이지만 편한 톤으로 답한다.
