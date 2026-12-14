// Use the English UI labels and keep numbered entries like A2 before A10.
export const compareText = new Intl.Collator('en', { sensitivity: 'base', numeric: true }).compare;

export function compareNames(a: { name: string }, b: { name: string }): number {
  return compareText(a.name, b.name);
}

export function compareLabels(a: { label: string }, b: { label: string }): number {
  return compareText(a.label, b.label);
}
