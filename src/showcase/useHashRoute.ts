import { useSyncExternalStore } from 'react';

const subscribe = (cb: () => void) => {
  window.addEventListener('hashchange', cb);
  return () => window.removeEventListener('hashchange', cb);
};

const read = () => window.location.hash.replace(/^#\/?/, '');

/** 라우터 라이브러리 없이 #/주소 를 읽는다. */
export function useHashRoute(): string {
  return useSyncExternalStore(subscribe, read, () => '');
}

export const go = (id: string) => {
  window.location.hash = `/${id}`;
};
