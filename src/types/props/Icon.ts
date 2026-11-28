/** Icon: 컴포넌트 props 타입. */
import type { SVGAttributes } from 'react';
import type { icons } from '../../ui/Icon/icons';

/** 쓸 수 있는 아이콘 이름. ui/Icon/icons.tsx 에 아이콘을 추가하면 자동으로 늘어난다. */
export type IconName = keyof typeof icons;

export interface IconProps extends Omit<SVGAttributes<SVGSVGElement>, 'name'> {
  name: IconName;
  /** px 단위 크기. 기본 20. */
  size?: number;
  strokeWidth?: number;
  /** 의미를 전달하는 아이콘이면 읽어 줄 이름을 넣는다. 없으면 장식으로 보고 숨긴다. */
  title?: string;
}
