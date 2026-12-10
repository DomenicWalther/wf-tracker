/** Prepared rewards stay outside collection totals until their announced distribution date. */
const COLLECTION_RELEASES: Readonly<Record<string, number>> = {
  'PENDING TENNOBAUM — 6 JANUARY 2027': Date.UTC(2027, 0, 6),
  'Pending Tennobaum — 6 January 2027': Date.UTC(2027, 0, 6),
};

export function collectionGroupReleased(group: string, now = Date.now()): boolean {
  return now >= (COLLECTION_RELEASES[group] ?? 0);
}

/** Time-limited claim prompts must not survive their redemption windows. */
export function contentTaskAvailable(id: string, now = Date.now()): boolean {
  if (id === 'other_kullervo_code') return now < Date.UTC(2027, 0, 1);
  if (id === 'other_conquera_claim') return now < Date.UTC(2027, 0, 1, 5);
  return true;
}
