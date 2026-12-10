import { CollectionEntry } from '../models/tracker.models';

/** Strings keep their historic storage keys; identified entries can share a display name. */
export function collectionId(entry: CollectionEntry): string {
  return typeof entry === 'string' ? entry : entry.id;
}

export function collectionLabel(entry: CollectionEntry): string {
  if (typeof entry === 'string') return entry;
  return entry.detail ? `${entry.name} — ${entry.detail}` : entry.name;
}
