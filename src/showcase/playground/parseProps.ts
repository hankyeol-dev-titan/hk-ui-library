/**
 * src/types 의 원문을 읽어 props 목록을 만든다.
 * 타입 검사기를 번들에 넣지 않으려고, 이 프로젝트의 타입 파일이 쓰는 문법(interface, extends, Omit, 유니언 별칭)만 다룬다.
 */
import { typeSources } from '../sources';

export type ControlKind = 'boolean' | 'enum' | 'number' | 'text' | 'node' | 'icon' | 'function' | 'fixed';

export interface PropDef {
  name: string;
  /** 원문 그대로의 타입 */
  type: string;
  optional: boolean;
  doc?: string;
  kind: ControlKind;
  /** enum 일 때 고를 수 있는 값 */
  options?: string[];
  /** null 을 받을 수 있는지 */
  nullable?: boolean;
}

export interface PropsInfo {
  name: string;
  props: PropDef[];
  /** 그대로 물려받는 HTML 속성 (예: ButtonHTMLAttributes<HTMLButtonElement>) */
  inherits: string[];
}

interface Decl {
  kind: 'interface' | 'alias';
  extends?: string;
  body: string;
}

let decls: Map<string, Decl> | undefined;

/** 여는 괄호 위치에서 짝이 맞는 닫는 괄호까지 */
function matchBrace(s: string, open: number): number {
  let depth = 0;
  for (let i = open; i < s.length; i++) {
    if (s[i] === '{') depth++;
    else if (s[i] === '}' && --depth === 0) return i;
  }
  return s.length;
}

function load(): Map<string, Decl> {
  if (decls) return decls;
  decls = new Map();
  for (const src of typeSources()) {
    for (const m of src.matchAll(/export interface (\w+)(?:<[^>]*>)?(?:\s+extends\s+([^{]+?))?\s*\{/g)) {
      const open = m.index! + m[0].length - 1;
      decls.set(m[1]!, { kind: 'interface', extends: m[2]?.trim(), body: src.slice(open + 1, matchBrace(src, open)) });
    }
    for (const m of src.matchAll(/export type (\w+)(?:<[^>]*>)? = ([^;]+);/g)) {
      decls.set(m[1]!, { kind: 'alias', body: m[2]!.trim() });
    }
  }
  return decls;
}

/** 괄호 바깥의 구분자로 나눈다. `=>` 의 > 는 괄호로 치지 않는다. */
function splitTop(s: string, sep: string): string[] {
  const out: string[] = [];
  let depth = 0;
  let cur = '';
  for (let i = 0; i < s.length; i++) {
    const c = s[i]!;
    if (c === '=' && s[i + 1] === '>') {
      cur += '=>';
      i++;
      continue;
    }
    if ('({[<'.includes(c)) depth++;
    else if (')}]>'.includes(c)) depth--;
    if (c === sep && depth === 0) {
      out.push(cur);
      cur = '';
    } else cur += c;
  }
  out.push(cur);
  return out.map((x) => x.trim()).filter(Boolean);
}

function parseMembers(body: string): Array<Omit<PropDef, 'kind'>> {
  const out: Array<Omit<PropDef, 'kind'>> = [];
  let doc: string | undefined;
  let i = 0;
  while (i < body.length) {
    while (i < body.length && /\s/.test(body[i]!)) i++;
    if (i >= body.length) break;
    if (body.startsWith('/**', i)) {
      const end = body.indexOf('*/', i);
      doc = body
        .slice(i + 3, end)
        .split('\n')
        .map((l) => l.replace(/^\s*\*\s?/, '').trim())
        .filter(Boolean)
        .join(' ');
      i = end + 2;
      continue;
    }
    // 멤버 하나: 괄호 바깥의 ; 까지
    let depth = 0;
    let j = i;
    for (; j < body.length; j++) {
      const c = body[j]!;
      if (c === '=' && body[j + 1] === '>') {
        j++;
        continue;
      }
      if ('({[<'.includes(c)) depth++;
      else if (')}]>'.includes(c)) depth--;
      else if (c === ';' && depth === 0) break;
    }
    const text = body.slice(i, j).trim();
    const m = text.match(/^'?([\w-]+)'?(\?)?:\s*([\s\S]+)$/);
    if (m) out.push({ name: m[1]!, optional: !!m[2], type: m[3]!.replace(/\s+/g, ' '), doc });
    doc = undefined;
    i = j + 1;
  }
  return out;
}

/** 별칭을 따라가 유니언 조각으로 편다. */
function expand(type: string, seen = new Set<string>()): string[] {
  const parts = splitTop(type, '|');
  if (parts.length > 1) return parts.flatMap((p) => expand(p, seen));
  const t = parts[0] ?? '';
  const d = load().get(t);
  if (d?.kind === 'alias' && !seen.has(t)) {
    seen.add(t);
    if (/^keyof typeof icons$/.test(d.body)) return ['IconName'];
    return expand(d.body, seen);
  }
  return [t];
}

function classify(p: Omit<PropDef, 'kind'>): PropDef {
  const parts = expand(p.type).filter((x) => x !== 'undefined');
  const nullable = parts.includes('null');
  const rest = parts.filter((x) => x !== 'null');
  const base = { ...p, nullable };
  if (rest.length === 1 && (rest[0] === 'IconName' || rest[0] === "IconProps['name']")) return { ...base, kind: 'icon' };
  if (rest.every((x) => x === 'true' || x === 'false' || x === 'boolean')) return { ...base, kind: 'boolean' };
  if (rest.every((x) => /^'.*'$/.test(x))) return { ...base, kind: 'enum', options: rest.map((x) => x.slice(1, -1)) };
  if (rest.length === 1 && rest[0] === 'number') return { ...base, kind: 'number' };
  if (rest.every((x) => x === 'string' || x === 'number')) return { ...base, kind: 'text' };
  if (rest.length === 1 && rest[0] === 'ReactNode') return { ...base, kind: 'node' };
  if (rest.length === 1 && (/^\(.*\)\s*=>/.test(rest[0]!) || /EventHandler</.test(rest[0]!))) return { ...base, kind: 'function' };
  return { ...base, kind: 'fixed' };
}

const cache = new Map<string, PropsInfo | undefined>();

/** props 이름(예: 'ButtonProps')으로 정의를 찾는다. extends 와 Omit 은 펴서 합친다. */
export function propsOf(name: string): PropsInfo | undefined {
  if (cache.has(name)) return cache.get(name);
  const d = load().get(name);
  let result: PropsInfo | undefined;
  if (d) {
    const inherits: string[] = [];
    const merged = new Map<string, PropDef>();
    const parents = d.kind === 'alias' ? [d.body] : d.extends ? splitTop(d.extends, ',') : [];
    for (const parent of parents) {
      const om = parent.match(/^Omit<\s*([\w<>]+)\s*,\s*([^>]+)>$/);
      const target = om ? om[1]! : parent;
      const omit = om ? om[2]!.split('|').map((s) => s.trim().slice(1, -1)) : [];
      const sub = propsOf(target);
      if (!sub) {
        inherits.push(target);
        continue;
      }
      inherits.push(...sub.inherits);
      for (const p of sub.props) if (!omit.includes(p.name)) merged.set(p.name, p);
    }
    if (d.kind === 'interface') for (const p of parseMembers(d.body)) merged.set(p.name, classify(p));
    result = { name, props: [...merged.values()], inherits };
  }
  cache.set(name, result);
  return result;
}
