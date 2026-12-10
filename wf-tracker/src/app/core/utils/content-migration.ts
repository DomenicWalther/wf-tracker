import { TrackerState } from '../models/tracker.models';
import { CONTENT_KEY_ALIASES, LEGACY_RELICS } from '../config/content-migration-data';
import { relicKey } from './relic-key';

export const CONTENT_VERSION = 20261210;

/** Copy, rather than remove, old keys so an older export remains recoverable. */
export function migrateContentState(state: TrackerState): TrackerState {
  if ((state.contentVersion ?? 0) >= CONTENT_VERSION) return state;
  const checkboxes = { ...state.checkboxes };
  const numberValues = { ...state.numberValues };
  const textValues = { ...state.textValues };

  function renamed(key: string): string {
    for (const [before, after] of CONTENT_KEY_ALIASES) {
      if (key === before || key.startsWith(before + ':')) key = after + key.slice(before.length);
    }
    return key;
  }

  for (const [key, value] of Object.entries(state.checkboxes)) {
    const target = renamed(key);
    if (target !== key) checkboxes[target] = Boolean(checkboxes[target] || value);
  }
  for (const [key, value] of Object.entries(state.numberValues)) {
    const target = renamed(key);
    if (target !== key) numberValues[target] = Math.max(numberValues[target] ?? value, value);
  }
  for (const [key, value] of Object.entries(state.textValues)) {
    const target = renamed(key);
    if (target !== key && !textValues[target]) textValues[target] = value;
  }

  for (const column of ['mastery', 'lens']) {
    const key = `gear:Sirius & Orion:${column}`;
    checkboxes[key] = Boolean(checkboxes[key] || checkboxes[`gear:Sirius:${column}`] || checkboxes[`gear:Orion:${column}`]);
  }

  // The old application shared a code across eras. Preserve its meaning only
  // for the original inventory; newly added same-code relics stay unchecked.
  for (const [era, codes] of Object.entries(LEGACY_RELICS)) {
    for (const code of codes) {
      for (const column of ['owned', 'exceptional', 'flawless', 'radiant']) {
        const old = column === 'owned' ? `relic:${code}` : `relic:${code}:${column}`;
        const target = relicKey(era, code, column);
        if (old in state.checkboxes && !(target in checkboxes)) checkboxes[target] = state.checkboxes[old];
      }
    }
  }

  return { ...state, contentVersion: CONTENT_VERSION, checkboxes, numberValues, textValues };
}

/** Also used on import, when the data may already have loaded. Unknown keys survive. */
export function migrateLegacyArcaneKeys(state: TrackerState, arcanes: Record<string, string[]>): TrackerState {
  const groups = new Set(Object.keys(arcanes));
  let next: Record<string, boolean> | undefined;
  for (const [key, value] of Object.entries(state.checkboxes)) {
    if (!key.startsWith('arcane:')) continue;
    const [, name, ...suffix] = key.split(':');
    if (groups.has(name)) continue;
    for (const [group, names] of Object.entries(arcanes)) {
      if (!names.includes(name)) continue;
      const target = `arcane:${group}:${name}` + (suffix.length ? ':' + suffix.join(':') : '');
      if (target in (next ?? state.checkboxes)) continue;
      next ??= { ...state.checkboxes };
      next[target] = value;
    }
  }
  return next ? { ...state, checkboxes: next } : state;
}
