/** 소스 보기 탭용: 파일 원문을 문자열로 가져온다. 화면 컴포넌트는 별도 lazy 로드. */
const raw = import.meta.glob(['../ui/**/*.{ts,tsx,css}', '../types/**/*.ts', '../demos/*.tsx'], {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

export interface SourceFile {
  /** 탭에 보이는 이름 */
  name: string;
  /** src 기준 경로 */
  path: string;
  code: string;
  kind: 'tsx' | 'css';
  /** 이 컴포넌트가 import 해서 쓰는 다른 폴더의 파일인지 */
  shared: boolean;
}

const get = (path: string) => raw[`..${path}`];

const exts = ['', '.ts', '.tsx', '.css', '/index.ts', '/index.tsx'];

function resolve(from: string, spec: string): string | undefined {
  const parts = from.split('/').slice(0, -1);
  for (const seg of spec.split('/')) {
    if (seg === '.') continue;
    if (seg === '..') parts.pop();
    else parts.push(seg);
  }
  const base = parts.join('/');
  return exts.map((e) => base + e).find((p) => get(p) !== undefined);
}

function importsOf(path: string): string[] {
  const code = get(path) ?? '';
  const found: string[] = [];
  for (const m of code.matchAll(/(?:from|import)\s+['"](\.[^'"]+)['"]/g)) {
    const target = resolve(path, m[1]!);
    if (target) found.push(target);
  }
  return found;
}

const toFile = (path: string, shared: boolean): SourceFile => ({
  // 타입 파일은 types/props/Button.ts 처럼, 다른 폴더 파일은 Icon/Icon.tsx 처럼 보여 준다
  name: path.startsWith('/types/') ? path.slice(1) : path.split('/').slice(shared ? -2 : -1).join('/'),
  path,
  code: get(path) ?? '',
  kind: path.endsWith('.css') ? 'css' : 'tsx',
  shared,
});

export interface EntryFiles {
  demo: SourceFile | undefined;
  own: SourceFile[];
  shared: SourceFile[];
}

const cache = new Map<string, EntryFiles>();

export function filesFor(folder: string, demoName: string = folder): EntryFiles {
  const key = `${folder}/${demoName}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const demoPath = `/demos/${demoName}Demo.tsx`;
  const demo = get(demoPath) !== undefined ? toFile(demoPath, false) : undefined;

  const prefix = `/ui/${folder}/`;
  const ownPaths = Object.keys(raw)
    .map((k) => k.slice(2))
    .filter((p) => p.startsWith(prefix))
    .sort((a, b) => Number(a.endsWith('.css')) - Number(b.endsWith('.css')) || a.localeCompare(b));

  // 같은 폴더 밖에서 가져오는 파일(타입, 공용 훅, Icon, Field 등)을 따라가며 모은다
  const seen = new Set(ownPaths);
  const shared: string[] = [];
  const queue = [...ownPaths];
  while (queue.length) {
    const next = queue.shift()!;
    for (const dep of importsOf(next)) {
      if (seen.has(dep)) continue;
      seen.add(dep);
      shared.push(dep);
      queue.push(dep);
    }
  }
  const result: EntryFiles = {
    demo,
    own: ownPaths.map((p) => toFile(p, false)),
    // 타입 파일을 먼저, 그다음 다른 컴포넌트와 공용 도구
    shared: shared
      .sort((a, b) => Number(!a.startsWith('/types/')) - Number(!b.startsWith('/types/')) || a.localeCompare(b))
      .map((p) => toFile(p, true)),
  };
  cache.set(key, result);
  return result;
}

/** 예제가 './ui' 에서 실제로 가져다 쓰는 이름. 상세 화면의 import 한 줄에 보여 준다. */
export function importsFromUi(demoName: string): string[] {
  const code = get(`/demos/${demoName}Demo.tsx`) ?? '';
  const m = code.match(/import\s*\{([^}]*)\}\s*from\s*'\.\.\/ui'/);
  return m ? m[1]!.split(',').map((s) => s.trim()).filter(Boolean) : [];
}

/** src/types 파일 원문. 속성 조정 탭이 props 정의를 읽는 데 쓴다. */
export const typeSources = (): string[] =>
  Object.keys(raw)
    .filter((k) => k.startsWith('../types/'))
    .map((k) => raw[k]!);

const literal = (s: string): unknown =>
  s.startsWith("'") ? s.slice(1, -1) : s === 'true' ? true : s === 'false' ? false : s === 'null' ? null : Number(s);

/**
 * 컴포넌트 함수의 구조 분해 기본값을 읽는다. `variant = 'solid'` → { variant: 'solid' }.
 * 글자, 숫자, true/false/null 만 읽고 나머지(식, 객체)는 건너뛴다.
 */
export function defaultsOf(component: string): Record<string, unknown> {
  const head = new RegExp(`function ${component}(?:<[^>]*>)?\\(`);
  for (const [key, code] of Object.entries(raw)) {
    if (!key.startsWith('../ui/') || !key.endsWith('.tsx')) continue;
    const at = code.search(head);
    if (at < 0) continue;
    const open = code.indexOf('{', at);
    let depth = 0;
    let end = open;
    for (; end < code.length; end++) {
      if (code[end] === '{') depth++;
      else if (code[end] === '}' && --depth === 0) break;
    }
    const out: Record<string, unknown> = {};
    for (const m of code.slice(open + 1, end).matchAll(/(\w+)(?::\s*\w+)?\s*=\s*('[^']*'|-?\d+(?:\.\d+)?|true|false|null)\s*(?=,|$)/gm)) {
      out[m[1]!] = literal(m[2]!);
    }
    return out;
  }
  return {};
}
