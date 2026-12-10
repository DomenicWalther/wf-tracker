/** Existing ranks remain the default; exceptions are keyed by group and stored name. */
const LIMITED_GROUPS = new Set(['operator', 'amp', 'kitgun', 'zaw']);
const MAX_RANKS: Readonly<Record<string, number>> = {
  'operator:Phase': 5,
};

export function arcaneMaxRank(group: string, name: string): number {
  return MAX_RANKS[`${group}:${name}`] ?? (LIMITED_GROUPS.has(group) ? 3 : 5);
}

/** Shared by the tables and the dashboard so mixed-rank groups count identically. */
export function arcaneColumnKeys(maxRank: number, allRanks: boolean): string[] {
  return allRanks
    ? ['owned', ...Array.from({ length: Math.max(0, maxRank - 1) }, (_, i) => `r${i + 1}`), 'maxed']
    : ['owned', 'maxed'];
}
