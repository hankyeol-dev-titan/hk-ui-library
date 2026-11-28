import type { ReactNode } from 'react';

/**
 * 24px 격자, 2px 선, 각진 끝으로 통일한 선 아이콘.
 * 새 아이콘은 같은 규칙으로 여기에 추가하면 Icon의 name 타입에 자동으로 반영된다.
 */
export const icons = {
  search: (
    <>
      <circle cx="10" cy="10" r="6" />
      <path d="M14.5 14.5L20 20" />
    </>
  ),
  close: <path d="M5 5l14 14M19 5L5 19" />,
  check: <path d="M4 12.5l5 5L20 6.5" />,
  plus: <path d="M12 4v16M4 12h16" />,
  'arrow-right': <path d="M4 12h15M13 6l6 6-6 6" />,
  'arrow-left': <path d="M20 12H5M11 6l-6 6 6 6" />,
  'chevron-down': <path d="M5 9l7 7 7-7" />,
  'chevron-left': <path d="M15 5l-7 7 7 7" />,
  'chevron-right': <path d="M9 5l7 7-7 7" />,
  home: <path d="M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6" />,
  bell: <path d="M6 17v-6a6 6 0 0 1 12 0v6M4 17h16M10 21h4" />,
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21v-2c0-3 3.6-5 8-5s8 2 8 5v2" />
    </>
  ),
  calendar: (
    <>
      <rect x="4" y="5" width="16" height="15" />
      <path d="M4 10h16M9 3v4M15 3v4" />
    </>
  ),
  trash: <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6" />,
  download: <path d="M12 4v11M7 10l5 5 5-5M4 20h16" />,
  sliders: (
    <>
      <path d="M4 7h10M18 7h2M4 17h2M10 17h10" />
      <rect x="14" y="4" width="4" height="6" />
      <rect x="6" y="14" width="4" height="6" />
    </>
  ),
  refresh: <path d="M20 5v5h-5M4 19v-5h5M19 10a7 7 0 0 0-12-3M5 14a7 7 0 0 0 12 3" />,
  paperclip: <path d="M20 11l-8 8a5 5 0 0 1-7-7l9-9a3.5 3.5 0 0 1 5 5l-9 9a2 2 0 0 1-3-3l8-8" />,
  lock: (
    <>
      <rect x="5" y="11" width="14" height="9" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </>
  ),
  alert: <path d="M12 4v11M12 19v1" />,
  info: <path d="M12 10v9M12 5v1" />,
  'thumb-up': <path d="M7 11v9H4v-9zM7 11l4-7c2 0 3 1 3 3v3h5l-1 9H7" />,
  'thumb-down': <path d="M7 13V4H4v9zM7 13l4 7c2 0 3-1 3-3v-3h5l-1-9H7" />,
} satisfies Record<string, ReactNode>;
