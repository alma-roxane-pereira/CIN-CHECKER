const paths = {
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
}

export function Icon({ name }: { name: keyof typeof paths }) {
  return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d={paths[name]} />
  </svg>
}
