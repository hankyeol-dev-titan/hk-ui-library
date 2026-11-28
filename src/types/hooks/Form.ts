/** Form: 훅 옵션과 반환값 타입. */

/** 규칙은 통과하면 빈 문자열, 실패하면 오류 문구를 돌려준다. */
export type FormRules<T> = { [K in keyof T]?: (value: T[K], all: T) => string };

export type FormErrors<T> = { [K in keyof T]?: string };
