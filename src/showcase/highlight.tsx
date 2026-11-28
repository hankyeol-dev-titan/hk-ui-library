import type { ReactNode } from 'react';

type Kind = 'tsx' | 'css';

const tsKeywords =
  'import|export|from|default|const|let|var|function|return|if|else|for|while|switch|case|break|new|typeof|as|type|interface|extends|implements|async|await|void|null|undefined|true|false|in|of|class|readonly|keyof';

const patterns: Record<Kind, RegExp> = {
  tsx: new RegExp(
    [
      '(\\/\\*[\\s\\S]*?\\*\\/|\\/\\/[^\\n]*)', // 1 주석
      '(`(?:\\\\.|[^`\\\\])*`|"(?:\\\\.|[^"\\\\\\n])*"|\'(?:\\\\.|[^\'\\\\\\n])*\')', // 2 문자열
      `\\b(${tsKeywords})\\b`, // 3 키워드
      '(<\\/?[A-Z][A-Za-z0-9.]*)', // 4 컴포넌트 태그
      '\\b(\\d+(?:\\.\\d+)?)\\b', // 5 숫자
    ].join('|'),
    'g',
  ),
  css: new RegExp(
    [
      '(\\/\\*[\\s\\S]*?\\*\\/)', // 1 주석
      '("(?:\\\\.|[^"\\\\\\n])*"|\'(?:\\\\.|[^\'\\\\\\n])*\')', // 2 문자열
      '(@[a-z-]+)', // 3 at-rule
      '(--[a-z0-9-]+)', // 4 변수
      '(#[0-9a-fA-F]{3,8}\\b|\\b\\d+(?:\\.\\d+)?(?:px|rem|em|%|s|ms|deg|vh|vw|fr)?\\b)', // 5 값
    ].join('|'),
    'g',
  ),
};

const cls: Record<Kind, Array<string | undefined>> = {
  tsx: [undefined, 'c', 's', 'k', 't', 'n'],
  css: [undefined, 'c', 's', 'k', 'v', 'n'],
};

/** 의존성 없이 쓰는 작은 구문 강조기. 정확한 파서가 아니라 읽기 편한 수준을 목표로 한다. */
export function Code({ code, kind }: { code: string; kind: Kind }) {
  const out: ReactNode[] = [];
  const re = new RegExp(patterns[kind].source, 'g');
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(code))) {
    if (m.index > last) out.push(code.slice(last, m.index));
    const g = m.slice(1).findIndex((v) => v !== undefined) + 1;
    out.push(
      <span key={m.index} className={`tok-${cls[kind][g]}`}>
        {m[0]}
      </span>,
    );
    last = m.index + m[0].length;
    if (m[0].length === 0) re.lastIndex++;
  }
  out.push(code.slice(last));
  return (
    <pre className="showcase-code" tabIndex={0}>
      <code>{out}</code>
    </pre>
  );
}
