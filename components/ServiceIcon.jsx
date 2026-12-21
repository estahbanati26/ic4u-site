// Simple line icons for the service grid (24px grid, stroke = currentColor).
const P = {
  tv: <><rect x="2.5" y="4" width="19" height="12" rx="1.5" /><path d="M8 20h8M12 16v4" /></>,
  theater: <><rect x="3" y="3" width="18" height="11" rx="1" /><circle cx="6" cy="19" r="2" /><circle cx="18" cy="19" r="2" /><path d="M10 19h4" /></>,
  audio: <><rect x="6" y="2.5" width="12" height="19" rx="2" /><circle cx="12" cy="14.5" r="3.5" /><circle cx="12" cy="6.5" r="1.2" /></>,
  cameras: <><path d="M3 8.5 15 5l2 6-12 3.5z" /><path d="m17 8 3.5-1v6L17 12M7 14l1 6h-3" /></>,
  network: <><path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.5 16a5 5 0 0 1 7 0" /><circle cx="12" cy="19.5" r="1" /></>,
  smarthome: <><path d="M3 11 12 3.5l9 7.5" /><path d="M5.5 9.5V20h13V9.5" /><circle cx="12" cy="14" r="2.5" /><path d="M12 11.5V10M14.5 14H16M12 16.5V18M9.5 14H8" /></>,
  wiring: <><path d="M3 6h6a3 3 0 0 1 3 3v6a3 3 0 0 0 3 3h6" /><rect x="1.5" y="4" width="3" height="4" rx=".5" /><rect x="19.5" y="16" width="3" height="4" rx=".5" /></>,
  commercial: <><path d="M3 21V7l6-3v17M9 21V9l6-2v14M15 21V11l6 2v8M2 21h20" /></>,
};
export default function ServiceIcon({ id }) {
  return <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{P[id]}</svg>;
}
