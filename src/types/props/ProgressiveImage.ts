/** ProgressiveImage: 컴포넌트 props 타입. */

export interface ProgressiveImageProps {
  /** 원본 주소. 아직 모르면 비워 두면 흐릿한 자리표시만 보인다. */
  src?: string;
  alt: string;
  /** 흐릿한 미리보기. 작은 이미지 주소나 CSS 배경(gradient, color)을 쓴다. */
  placeholder: string;
  width?: number | string;
  height?: number | string;
  className?: string;
}
