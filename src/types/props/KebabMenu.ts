/** KebabMenu: 컴포넌트 props 타입. */
import type { ActionMenuProps } from './ActionMenu';

export type KebabMenuProps = Omit<ActionMenuProps, 'variant'>;
