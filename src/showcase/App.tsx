import { Suspense, lazy, useEffect, useId, useMemo, useRef, useState, type ComponentType, type KeyboardEvent } from 'react';
import { Loader } from '../ui';
import { Code } from './highlight';
import { entries, groupTitles, type Entry } from './registry';
import { configsFor } from './playground';
import { filesFor, importsFromUi } from './sources';
import { useHashRoute } from './useHashRoute';

const Playground = lazy(() => import('./playground/Playground').then((m) => ({ default: m.Playground })));

const demoModules = import.meta.glob<{ default: ComponentType }>('../demos/*Demo.tsx');
const lazyCache = new Map<string, ComponentType>();
function demoOf(name: string): ComponentType | undefined {
  const loader = demoModules[`../demos/${name}Demo.tsx`];
  if (!loader) return undefined;
  let c = lazyCache.get(name);
  if (!c) {
    c = lazy(loader);
    lazyCache.set(name, c);
  }
  return c;
}

function Detail({ entry, index }: { entry: Entry; index: number }) {
  const baseId = useId();
  const files = useMemo(() => filesFor(entry.folder, entry.demo), [entry.folder, entry.demo]);
  const uiImports = useMemo(() => importsFromUi(entry.demo), [entry.demo]);
  const playground = useMemo(() => configsFor(entry), [entry]);
  const tabs = useMemo(
    () => [
      { id: 'preview', label: '미리보기' },
      ...(playground ? [{ id: 'playground', label: '속성 조정' }] : []),
      ...(files.demo ? [{ id: 'usage', label: '사용 예제' }] : []),
      ...files.own.map((f) => ({ id: f.path, label: f.name })),
      ...files.shared.map((f) => ({ id: f.path, label: f.name })),
    ],
    [files, playground],
  );
  const [tab, setTab] = useState('preview');
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const Demo = demoOf(entry.demo);

  useEffect(() => setTab('preview'), [entry.id]);

  const onKey = (e: KeyboardEvent) => {
    const i = tabs.findIndex((t) => t.id === tab);
    const move = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    const to = e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : move ? (i + move + tabs.length) % tabs.length : -1;
    if (to < 0) return;
    e.preventDefault();
    const next = tabs[to]!;
    setTab(next.id);
    refs.current[next.id]?.focus();
  };

  const current = [files.demo, ...files.own, ...files.shared].find((f) => f && (tab === 'usage' ? f === files.demo : f.path === tab));

  return (
    <article className="showcase-detail">
      <header>
        <p className="num">{String(index + 1).padStart(2, '0')} / {entries.length}</p>
        <h1>{entry.ko} <span>{entry.folder}</span></h1>
        <p className="summary">{entry.summary}</p>
        {uiImports.length > 0 && <code className="import">{`import { ${uiImports.join(', ')} } from './ui';`}</code>}
      </header>

      <div className="showcase-tabs" role="tablist" aria-label="보기 선택" onKeyDown={onKey}>
        {tabs.map((t) => (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[t.id] = el;
            }}
            role="tab"
            type="button"
            id={`${baseId}-t-${tabs.indexOf(t)}`}
            aria-selected={tab === t.id}
            aria-controls={`${baseId}-panel`}
            tabIndex={tab === t.id ? 0 : -1}
            data-shared={files.shared.some((f) => f.path === t.id) || undefined}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="showcase-panel" role="tabpanel" id={`${baseId}-panel`} aria-labelledby={`${baseId}-t-${tabs.findIndex((t) => t.id === tab)}`}>
        {tab === 'playground' && playground ? (
          <Suspense fallback={<Loader variant="spinner" label="속성 조정을 불러오는 중" />}>
            <Playground key={entry.id} configs={playground} />
          </Suspense>
        ) : tab === 'preview' ? (
          <div className="showcase-stage">
            <Suspense fallback={<Loader variant="spinner" label="예제를 불러오는 중" />}>{Demo ? <Demo /> : null}</Suspense>
          </div>
        ) : current ? (
          <>
            <p className="showcase-path">src{current.path}</p>
            <Code code={current.code} kind={current.kind} />
          </>
        ) : null}
      </div>
    </article>
  );
}

export default function App() {
  const route = useHashRoute();
  const [navOpen, setNavOpen] = useState(false);
  const index = Math.max(0, entries.findIndex((e) => e.id === route));
  const entry = entries[index]!;

  useEffect(() => {
    setNavOpen(false);
    window.scrollTo(0, 0);
    document.title = `${entry.ko} · UI 요소 도감`;
  }, [entry]);

  return (
    <div className="showcase">
      <header className="showcase-top">
        <button type="button" className="showcase-navtoggle" aria-expanded={navOpen} aria-controls="showcase-nav" onClick={() => setNavOpen((o) => !o)}>
          목록 {navOpen ? '닫기' : '열기'}
        </button>
        <strong>UI 요소 도감</strong>
        <span>React · raw CSS</span>
      </header>
      <nav id="showcase-nav" className="showcase-nav" data-open={navOpen} aria-label="UI 요소 목록">
        {(Object.keys(groupTitles) as Array<keyof typeof groupTitles>).map((g) => (
          <section key={g} aria-labelledby={`nav-${g}`}>
            <h2 id={`nav-${g}`}>{groupTitles[g]}</h2>
            <ol>
              {entries.map((e, i) =>
                e.group !== g ? null : (
                  <li key={e.id}>
                    <a href={`#/${e.id}`} aria-current={e.id === entry.id ? 'page' : undefined}>
                      <span className="i">{String(i + 1).padStart(2, '0')}</span>
                      {e.ko}
                    </a>
                  </li>
                ),
              )}
            </ol>
          </section>
        ))}
      </nav>
      <main className="showcase-main">
        <Detail entry={entry} index={index} />
      </main>
    </div>
  );
}
