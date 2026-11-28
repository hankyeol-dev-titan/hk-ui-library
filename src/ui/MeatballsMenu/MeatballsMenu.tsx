import { ActionMenu } from '../ActionMenu/ActionMenu';
import type { MeatballsMenuProps } from '../../types/props/MeatballsMenu';

/** 가로 점 세 개로 여는 메뉴. 카드나 파일 타일의 모서리처럼 좁은 자리에 어울린다. */
export function MeatballsMenu(props: MeatballsMenuProps) {
  return <ActionMenu variant="meatballs" {...props} />;
}
