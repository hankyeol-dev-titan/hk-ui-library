import { ActionMenu } from '../ActionMenu/ActionMenu';
import type { KebabMenuProps } from '../../types/props/KebabMenu';

/** 세로 점 세 개로 여는 메뉴. 목록의 행마다 붙이는 부가 동작에 어울린다. */
export function KebabMenu(props: KebabMenuProps) {
  return <ActionMenu variant="kebab" {...props} />;
}
