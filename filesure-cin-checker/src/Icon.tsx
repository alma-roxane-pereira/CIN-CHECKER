const paths = {
  pause: 'M8 5v14M16 5v14',
  play: 'M7 4l12 8-12 8Z',
  replay: 'M3 11a9 9 0 1 0 3-6L3 8m0-6v6h6',
  building: 'M3 21h18M5 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17M9 7h1m3 0h1m-5 4h1m3 0h1M10 21v-6h3v6m4-12h3v12',
  calendar: 'M6 5h12a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3ZM7 3v4m10-4v4M3 10h18M8 15h2m4 0h2',
  chart: 'M3 3v18h18M7 16l4-5 3 2 6-8m-5 0h5v5',
  trash: 'M3 6h18M9 6V3h6v3m-10 0 1 14a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1l1-14M10 10v7m4-7v7',
  plus: 'M12 5v14M5 12h14',
  layers: 'm12 3 10 5-10 5L2 8l10-5Zm-10 9 10 5 10-5M2 16l10 5 10-5',
  up: 'M12 20V4m-7 7 7-7 7 7',
  filter: 'M3 5h18M6 12h12M10 19h4',
  edit: 'm15 5 4 4M4 20l4.5-1L21 6.5 17.5 3 5 15.5 4 20Z',
  copy: 'M9 9h12v12H9zM15 6V3H3v12h3',
  download: 'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
  sample: 'M14 3H5a2 2 0 0 0-2 2v12 M9 7h7l5 5v8a1 1 0 0 1-1 1H9a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Zm7 0v5h5m-10 1h2m-2 4h6',
  shield: 'M12 2 3.5 5.5V11c0 5.5 3.5 9 8.5 11 5-2 8.5-5.5 8.5-11V5.5L12 2ZM8.5 12l2.3 2.3 4.8-5',
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  first: 'M6 5v14M18 5l-7 7 7 7',
  last: 'M18 5v14M6 5l7 7-7 7',
  clear: 'M6 6l12 12M18 6 6 18',
  list: 'M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5',
  check: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM7.5 12l3 3 6-6',
  error: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM9 9l6 6m0-6-6 6',
  warning: 'M10.3 4a2 2 0 0 1 3.4 0l8.2 14a2 2 0 0 1-1.7 3H3.8a2 2 0 0 1-1.7-3ZM12 10v4m0 3v.1',
  info: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 11v5m0-9v.1',
  chevron: 'm6 9 6 6 6-6',
  external: 'M14 4h6v6m0-6-8 8M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5',
  doc: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Zm0 0v5h5M9 13h6m-6 4h4',
  segments: 'M3 7h4v10H3Zm7 0h4v10h-4Zm7 0h4v10h-4Z',
  scan: 'M3 8V5a2 2 0 0 1 2-2h3m8 0h3a2 2 0 0 1 2 2v3m0 8v3a2 2 0 0 1-2 2h-3m-8 0H5a2 2 0 0 1-2-2v-3M7 12h10',
  lock: 'M6 10V7a6 6 0 1 1 12 0v3M5 10h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1Z',
  pin: 'M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11ZM12 7.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Z',
}

export function Icon({ name, size = 18 }: { name: keyof typeof paths, size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d={paths[name]} />
  </svg>
}
