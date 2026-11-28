import { Component, useCallback, useId, useMemo, useRef, useState, type ReactNode } from 'react';
import { icons } from '../../ui';
import { Code } from '../highlight';
import { defaultsOf } from '../sources';
import { propsOf, type PropDef } from './parseProps';
import type { Args, PlaygroundConfig } from './types';
import './playground.css';

/** 물려받은 HTML 속성 중 조정 칸을 만들어 줄 수 있는 것 */
const htmlProps: Record<string, Omit<PropDef, 'name'>> = {
  disabled: { type: 'boolean', optional: true, kind: 'boolean', doc: 'HTML 속성. 누르거나 입력할 수 없게 한다.' },
  readOnly: { type: 'boolean', optional: true, kind: 'boolean', doc: 'HTML 속성. 값은 보이지만 고칠 수 없다.' },
  required: { type: 'boolean', optional: true, kind: 'boolean', doc: 'HTML 속성. 꼭 채워야 하는 칸.' },
  checked: { type: 'boolean', optional: true, kind: 'boolean', doc: 'HTML 속성. 체크 여부(제어 모드).' },
  placeholder: { type: 'string', optional: true, kind: 'text', doc: 'HTML 속성. 비어 있을 때 보이는 안내 문구.' },
  maxLength: { type: 'number', optional: true, kind: 'number', doc: 'HTML 속성. 최대 글자 수.' },
  type: { type: "'text' | 'password' | 'email' | 'number'", optional: true, kind: 'enum', options: ['text', 'password', 'email', 'number'], doc: 'HTML 속성. 입력 종류.' },
};

const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

/** 이벤트 인자를 기록용 글자로 만든다. */
function fmt(v: unknown, depth = 0): string {
  if (v === undefined) return 'undefined';
  if (v === null) return 'null';
  if (typeof v === 'string') return JSON.stringify(v.length > 40 ? `${v.slice(0, 40)}…` : v);
  if (typeof v === 'number' || typeof v === 'boolean') return String(v);
  if (typeof v === 'function') return 'ƒ';
  if (v instanceof Date) return `Date(${v.toLocaleDateString('ko-KR')})`;
  if (typeof File !== 'undefined' && v instanceof File) return `File(${v.name})`;
  if (Array.isArray(v)) {
    if (depth > 0) return `[…${v.length}]`;
    const shown = v.slice(0, 4).map((x) => fmt(x, depth + 1));
    return `[${shown.join(', ')}${v.length > 4 ? `, …${v.length - 4}` : ''}]`;
  }
  if (typeof v === 'object') {
    if ('nativeEvent' in v) {
      const e = v as unknown as { type: string; target?: { value?: unknown; checked?: unknown; type?: string } };
      const t = e.target;
      const detail = t?.type === 'checkbox' ? ` checked=${String(t.checked)}` : typeof t?.value === 'string' ? ` value=${fmt(t.value)}` : '';
      return `${e.type} 이벤트${detail}`;
    }
    if ('$$typeof' in v) return '<요소>';
    if (depth > 0) return '{…}';
    const keys = Object.keys(v);
    return `{ ${keys.slice(0, 3).map((k) => `${k}: ${fmt((v as Args)[k], depth + 1)}`).join(', ')}${keys.length > 3 ? ', …' : ''} }`;
  }
  return String(v);
}

/** 값 칸에 못 보여 주는 값(배열, 요소, 함수)을 짧게 설명한다. */
function describe(v: unknown): string {
  if (Array.isArray(v)) return `예제 배열 · ${v.length}개`;
  if (v instanceof Date) return `Date · ${v.toLocaleDateString('ko-KR')}`;
  if (typeof v === 'function') return '예제 함수';
  if (v && typeof v === 'object') return '$$typeof' in v ? '예제 요소' : '예제 객체';
  return '없음';
}

/** 지금 값으로 JSX 코드를 만든다. */
function toCode(name: string, args: Args, handlers: string[]): string {
  const attrs: string[] = [];
  for (const [k, v] of Object.entries(args)) {
    if (k === 'children' || v === undefined) continue;
    if (v === true) attrs.push(k);
    else if (typeof v === 'string') attrs.push(v.includes('"') || v.includes('\n') ? `${k}={${JSON.stringify(v)}}` : `${k}="${v}"`);
    else if (typeof v === 'number' || typeof v === 'boolean' || v === null) attrs.push(`${k}={${String(v)}}`);
    else if (typeof v === 'function') attrs.push(`${k}={…}`);
    else attrs.push(`${k}={${k}}`);
  }
  for (const h of handlers) attrs.push(`${h}={…}`);
  const kids = args.children;
  const inner = kids === undefined ? undefined : typeof kids === 'string' || typeof kids === 'number' ? String(kids) : '{children}';
  const oneLine = `<${name}${attrs.map((a) => ` ${a}`).join('')}${inner === undefined ? ' />' : `>${inner}</${name}>`}`;
  if (oneLine.length <= 72) return oneLine;
  const open = `<${name}\n${attrs.map((a) => `  ${a}`).join('\n')}\n`;
  return inner === undefined ? `${open}/>` : `${open}>\n  ${inner}\n</${name}>`;
}

class Boundary extends Component<{ children: ReactNode; onReset: () => void }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="pg-error" role="alert">
        <strong>이 값으로는 그릴 수 없어요.</strong>
        <p>{this.state.error.message}</p>
        <button type="button" onClick={() => { this.setState({ error: null }); this.props.onReset(); }}>처음 값으로 되돌리기</button>
      </div>
    );
  }
}

interface ControlProps {
  def: PropDef;
  value: unknown;
  /** 값이 없을 때 컴포넌트가 쓰는 기본값 */
  fallback: unknown;
  onChange: (v: unknown) => void;
  id: string;
  range?: [number, number, number?];
}

function Control({ def, value, fallback, onChange, id, range }: ControlProps) {
  const shown = value === undefined ? fallback : value;
  const unset = (v: unknown) => (def.optional ? undefined : v);
  switch (def.kind) {
    case 'boolean':
      return (
        <label className="pg-check">
          <input id={id} type="checkbox" checked={shown === true} onChange={(e) => onChange(e.target.checked)} />
          <span>{shown === true ? 'true' : 'false'}</span>
        </label>
      );
    case 'enum':
    case 'icon': {
      const options = def.kind === 'icon' ? Object.keys(icons) : (def.options ?? []);
      return (
        <select id={id} value={value === undefined ? '' : value === null ? '__null' : String(value)} onChange={(e) => onChange(e.target.value === '' ? undefined : e.target.value === '__null' ? null : e.target.value)}>
          {def.optional && <option value="">기본값{fallback !== undefined ? ` (${String(fallback)})` : ''}</option>}
          {options.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
          {def.nullable && <option value="__null">null</option>}
        </select>
      );
    }
    case 'number':
      return <NumberControl id={id} value={value} fallback={fallback} range={range} onChange={(v) => onChange(v === undefined ? unset(0) : v)} />;
    case 'text':
    case 'node':
      if (value !== undefined && typeof value !== 'string' && typeof value !== 'number') return <span className="pg-fixed">{describe(value)}</span>;
      return (
        <input
          id={id}
          type="text"
          value={value === undefined ? '' : String(value)}
          placeholder={fallback !== undefined ? String(fallback) : def.optional ? '비워 두면 없음' : ''}
          onChange={(e) => onChange(e.target.value === '' ? unset('') : e.target.value)}
        />
      );
    case 'function':
      return <span className="pg-fixed">{value === undefined ? '이벤트 · 아래 기록에 남아요' : describe(value)}</span>;
    default:
      return <span className="pg-fixed">{describe(value)}</span>;
  }
}

function NumberControl({ id, value, fallback, onChange, range }: { id: string; value: unknown; fallback: unknown; onChange: (v: number | undefined) => void; range?: [number, number, number?] }) {
  const n = typeof value === 'number' ? value : undefined;
  return (
    <span className="pg-number">
      {range && (
        <input type="range" aria-hidden="true" tabIndex={-1} min={range[0]} max={range[1]} step={range[2] ?? 1} value={n ?? (typeof fallback === 'number' ? fallback : range[0])} onChange={(e) => onChange(Number(e.target.value))} />
      )}
      <input
        id={id}
        type="number"
        value={n ?? ''}
        min={range?.[0]}
        max={range?.[1]}
        step={range?.[2] ?? 'any'}
        placeholder={typeof fallback === 'number' ? String(fallback) : ''}
        onChange={(e) => onChange(e.target.value === '' ? undefined : Number(e.target.value))}
      />
    </span>
  );
}

function Pane({ config }: { config: PlaygroundConfig }) {
  const baseId = useId();
  const info = useMemo(() => propsOf(config.props), [config.props]);
  const defaults = useMemo(() => defaultsOf(config.name), [config.name]);
  const defs = useMemo(() => {
    const hide = new Set(['className', ...(config.hide ?? [])]);
    const own = (info?.props ?? []).filter((p) => !hide.has(p.name));
    const extra = (config.html ?? []).filter((n) => htmlProps[n] && !own.some((p) => p.name === n)).map((n) => ({ name: n, ...htmlProps[n]! }));
    return [...own, ...extra];
  }, [info, config]);

  const [args, setArgs] = useState<Args>(() => ({ ...config.args }));
  const argsRef = useRef(args);
  argsRef.current = args;
  const [log, setLog] = useState<Array<{ n: number; text: string }>>([]);
  const seq = useRef(0);
  const [mount, setMount] = useState(0);

  const set = useCallback((patch: Args) => setArgs((a) => ({ ...a, ...patch })), []);
  const reset = useCallback(() => {
    setArgs({ ...config.args });
    setLog([]);
    setMount((m) => m + 1);
  }, [config]);

  // 함수 props 는 기록을 남기고, 짝이 되는 값(value ↔ onChange, open ↔ onOpenChange)을 갱신한다
  const handlerNames = useMemo(
    () => [...new Set([...defs.filter((d) => d.kind === 'function' && config.args?.[d.name] === undefined).map((d) => d.name), ...Object.keys(config.on ?? {})])],
    [defs, config],
  );
  const handlers = useMemo(() => {
    const has = (n: string) => defs.some((d) => d.name === n);
    const out: Record<string, (...a: unknown[]) => unknown> = {};
    for (const name of handlerNames) {
      out[name] = (...a: unknown[]) => {
        const text = `${name}(${a.map((x) => fmt(x)).join(', ')})`;
        setLog((l) => [{ n: ++seq.current, text }, ...l].slice(0, 8));
        const custom = config.on?.[name];
        if (custom) return custom({ args: argsRef.current, set }, ...a);
        const cur = argsRef.current;
        if (name === 'onClose' && has('open')) return set({ open: false });
        const pair = name.match(/^on(\w+)Change$/);
        const target = pair ? lowerFirst(pair[1]!) : name === 'onChange' ? ['value', 'checked', 'page'].find(has) : undefined;
        if (target && cur[target] !== undefined) set({ [target]: a[0] });
        return undefined;
      };
    }
    return out;
  }, [handlerNames, defs, config, set]);

  // default* 값은 처음 그릴 때만 읽히므로 바뀌면 다시 그린다
  const remountKey = `${mount}|${defs.filter((d) => /^default[A-Z]/.test(d.name)).map((d) => fmt(args[d.name])).join('|')}`;
  const C = config.component;
  const element = <C key={remountKey} {...args} {...handlers} />;
  const ctx = { args, set };

  return (
    <div className="pg">
      <div className="showcase-stage pg-stage">
        <Boundary key={mount} onReset={reset}>{config.wrap ? config.wrap(element, ctx) : element}</Boundary>
      </div>

      <div className="pg-bar">
        {config.actions?.map((a) => (
          <button key={a.label} type="button" onClick={() => a.run(ctx)}>{a.label}</button>
        ))}
        <button type="button" className="pg-reset" onClick={reset}>처음 값으로</button>
      </div>
      {config.note && <p className="pg-note">{config.note}</p>}

      <div className="pg-grid">
        <section aria-labelledby={`${baseId}-props`}>
          <h3 id={`${baseId}-props`}>
            Props <code>{config.props}</code>
          </h3>
          {!info && <p className="pg-note">타입 파일에서 {config.props} 를 찾지 못했어요.</p>}
          <table className="pg-table">
            <thead>
              <tr>
                <th scope="col">이름</th>
                <th scope="col">값</th>
                <th scope="col">타입과 설명</th>
              </tr>
            </thead>
            <tbody>
              {defs.map((d) => {
                const id = `${baseId}-${d.name}`;
                const changed = args[d.name] !== undefined && args[d.name] !== config.args?.[d.name];
                return (
                  <tr key={d.name} data-changed={changed || undefined}>
                    <th scope="row">
                      <label htmlFor={id}>
                        {d.name}
                        {!d.optional && <abbr title="필수">*</abbr>}
                      </label>
                    </th>
                    <td>
                      <div className="pg-value">
                        <Control id={id} def={d} value={args[d.name]} fallback={defaults[d.name]} range={config.ranges?.[d.name]} onChange={(v) => set({ [d.name]: v })} />
                        {d.optional && args[d.name] !== undefined && ['boolean', 'enum', 'icon', 'number', 'text', 'node'].includes(d.kind) && typeof args[d.name] !== 'object' && (
                          <button type="button" className="pg-unset" aria-label={`${d.name} 기본값으로`} title="기본값으로" onClick={() => set({ [d.name]: undefined })}>
                            ↺
                          </button>
                        )}
                      </div>
                    </td>
                    <td>
                      <code className="pg-type">{d.type}</code>
                      {defaults[d.name] !== undefined && <span className="pg-default">기본값 {fmt(defaults[d.name])}</span>}
                      {d.doc && <p>{d.doc}</p>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {info && info.inherits.length > 0 && (
            <p className="pg-note">
              이 밖에 <code>{info.inherits.join(', ')}</code> 의 속성을 모두 그대로 받습니다.
            </p>
          )}
        </section>

        <section aria-labelledby={`${baseId}-code`}>
          <h3 id={`${baseId}-code`}>지금 값으로 쓴 코드</h3>
          <Code code={toCode(config.name, args, handlerNames.filter((h) => defs.some((d) => d.name === h)))} kind="tsx" />
          <h3 id={`${baseId}-log`}>이벤트 기록</h3>
          <ol className="pg-log" aria-labelledby={`${baseId}-log`} aria-live="polite">
            {log.length === 0 ? <li className="empty">컴포넌트를 조작하면 여기에 호출이 남아요.</li> : log.map((l) => <li key={l.n}>{l.text}</li>)}
          </ol>
        </section>
      </div>
    </div>
  );
}

/** 속성 조정 탭. 한 폴더에 컴포넌트가 여럿이면 위에서 고른다. */
export function Playground({ configs }: { configs: PlaygroundConfig[] }) {
  const [pick, setPick] = useState(0);
  const current = configs[Math.min(pick, configs.length - 1)]!;
  return (
    <>
      {configs.length > 1 && (
        <div className="pg-pick" role="group" aria-label="조정할 컴포넌트">
          {configs.map((c, i) => (
            <button key={c.name} type="button" aria-pressed={c === current} onClick={() => setPick(i)}>
              {c.name}
            </button>
          ))}
        </div>
      )}
      <Pane key={current.name} config={current} />
    </>
  );
}
