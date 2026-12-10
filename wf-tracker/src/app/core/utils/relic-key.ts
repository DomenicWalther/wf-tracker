export function relicKey(era: string, code: string, column = 'owned'): string {
  const base = `relic:${era}:${code}`;
  return column === 'owned' ? base : `${base}:${column}`;
}

/** Table labels include their era, also making wiki links unambiguous. */
export function relicKeyFromLabel(label: string, column: string): string {
  const separator = label.indexOf(' ');
  return relicKey(label.slice(0, separator), label.slice(separator + 1), column);
}
