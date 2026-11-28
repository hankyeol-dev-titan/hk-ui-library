/** MeatballsMenu: 컴포넌트 props 타입. */
import type { ActionMenuProps } from './ActionMenu';

export type MeatballsMenuProps = Omit<ActionMenuProps, 'variant'>;
