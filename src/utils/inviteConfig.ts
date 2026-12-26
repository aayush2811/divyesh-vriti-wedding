export type InviteEventId = 'sangeet' | 'manglik' | 'haldi' | 'wedding';

export const ALL_INVITE_EVENTS: InviteEventId[] = ['sangeet', 'manglik', 'haldi', 'wedding'];

export const INVITE_EVENT_META: { id: InviteEventId; label: string; guj: string }[] = [
  { id: 'sangeet', label: 'Sangeet & Ring', guj: 'સંગીત સંધ્યા' },
  { id: 'manglik', label: 'Manglik Prasango', guj: 'માંગલિક પ્રસંગો' },
  { id: 'haldi', label: 'Mameru / Haldi', guj: 'મામેરું / હલ્દી' },
  { id: 'wedding', label: 'Shubh Lagnotsav', guj: 'શુભ લગ્નોત્સવ' },
];

// Opaque 3-char codes for each 4-bit event mask (1..15) so guests cannot guess or edit URLs
const MASK_TO_CODE: Record<number, string> = {
  1: 's9k',
  2: 'm4p',
  3: 'r8w',
  4: 'h2n',
  5: 't6v',
  6: 'p3x',
  7: 'q5z',
  8: 'w8d',
  9: 'c4f',
  10: 'g7j',
  11: 'y2b',
  12: 'n6r',
  13: 'k3h',
  14: 'v9t',
  15: 'd7v',
};

const CODE_TO_MASK: Record<string, number> = Object.fromEntries(
  Object.entries(MASK_TO_CODE).map(([mask, code]) => [code, Number(mask)])
);

export function encodeInviteEvents(events: InviteEventId[]): string | null {
  let mask = 0;
  ALL_INVITE_EVENTS.forEach((id, idx) => {
    if (events.includes(id)) {
      mask |= 1 << idx;
    }
  });
  if (mask === 0 || mask === 15) return null;
  return MASK_TO_CODE[mask] ?? null;
}

export function decodeInviteCode(code: string | null): InviteEventId[] {
  if (!code) return ALL_INVITE_EVENTS;
  const mask = CODE_TO_MASK[code.trim()];
  if (!mask || mask === 15) return ALL_INVITE_EVENTS;
  const decoded = ALL_INVITE_EVENTS.filter((_, idx) => (mask & (1 << idx)) !== 0);
  return decoded.length > 0 ? decoded : ALL_INVITE_EVENTS;
}

const INVITE_STORAGE_KEY = 'dv_invite_k';

export function getActiveEventsFromUrl(): InviteEventId[] {
  if (typeof window === 'undefined') return ALL_INVITE_EVENTS;
  const params = new URLSearchParams(window.location.search);
  const urlCode = params.get('k');
  if (urlCode && CODE_TO_MASK[urlCode.trim()]) {
    try {
      localStorage.setItem(INVITE_STORAGE_KEY, urlCode.trim());
    } catch {
      // Ignore storage errors in private browsing
    }
    return decodeInviteCode(urlCode);
  }
  try {
    const savedCode = localStorage.getItem(INVITE_STORAGE_KEY);
    if (savedCode && CODE_TO_MASK[savedCode]) {
      return decodeInviteCode(savedCode);
    }
  } catch {
    // Ignore storage errors
  }
  return ALL_INVITE_EVENTS;
}

export function isBuilderMode(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.has('make-invite');
}

export function buildInviteUrl(events: InviteEventId[]): string {
  const origin =
    typeof window !== 'undefined' ? window.location.origin : 'https://divyesh-vriti-wedding.vercel.app';
  const code = encodeInviteEvents(events);
  return code ? `${origin}/?k=${code}` : `${origin}/`;
}
