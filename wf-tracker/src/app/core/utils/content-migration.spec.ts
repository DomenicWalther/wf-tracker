import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { DEFAULT_SETTINGS, DEFAULT_SECTION_TOGGLES, TrackerData, TrackerState } from '../models/tracker.models';
import { CONTENT_VERSION, migrateContentState, migrateLegacyArcaneKeys } from './content-migration';
import { arcaneColumnKeys, arcaneMaxRank } from '../config/arcane-ranks';
import { sectionKeys, sectionProgress } from './section-progress';
import { buildFlatGroups } from './checklist.utils';
import { collectionId } from './collection-entry';
import { countDualFrameItem } from './gear-variants';
import { railjackKey } from './railjack-key';
import { relicKey, relicKeyFromLabel } from './relic-key';
import { collectionGroupReleased, contentTaskAvailable } from '../config/content-availability';
import { DataService } from '../services/data.service';
import { HonoriaService } from '../services/honoria.service';
import { TrackerService } from '../services/tracker.service';

function state(): TrackerState {
  return {
    checkboxes: {}, numberValues: {}, textValues: {},
    settings: structuredClone(DEFAULT_SETTINGS), sectionToggles: { ...DEFAULT_SECTION_TOGGLES },
    personalGoals: [], todoItems: [], bigGoals: [], bigGoalsSeeded: false,
  };
}

function dataset(): TrackerData {
  return {
    quests: [], gear: {}, lichGear: {}, incarnon: [], arcanes: {}, mods: [], atragraph: [],
    subsume: [], railjack: { intrinsics: [], components: [] }, relics: {}, blueprints: {},
    items: {}, cosmetics: {}, collectable: {}, accolade: {}, decorations: {}, codex: {},
    market: {}, extra: {}, bigGoals: [], versionLog: [], modularGear: {}, settingsDefinitions: {},
  };
}

describe('confirmed content migrations', () => {
  it('preserves all ranks, numbers, notes and unrelated personal progress on rename', () => {
    const old = state();
    old.checkboxes = { 'mod:Sonic Fracture:owned': true, 'mod:Sonic Fracture:r2': true, 'custom:untouched': true };
    old.numberValues = { 'gear:EEV-5 Jupiter:forma': 6 };
    old.textValues = { 'gear:EEV-5 Jupiter:note': 'Keep this build' };
    old.personalGoals = [{ id: 'my-goal', goal: 'My own plan', type: 'checkbox', completed: true }];
    const next = migrateContentState(old);
    expect(next.checkboxes['mod:Sonic Siphon:owned']).toBe(true);
    expect(next.checkboxes['mod:Sonic Siphon:r2']).toBe(true);
    expect(next.checkboxes['custom:untouched']).toBe(true);
    expect(next.numberValues['gear:EFV-5 Jupiter:forma']).toBe(6);
    expect(next.textValues['gear:EFV-5 Jupiter:note']).toBe('Keep this build');
    expect(next.personalGoals).toEqual(old.personalGoals);
    expect(old.checkboxes).not.toHaveProperty('mod:Sonic Siphon:owned');
    expect(next.checkboxes['mod:Sonic Fracture:owned']).toBe(true);
  });

  it('does not re-check a migrated entry after the user deliberately clears it', () => {
    const old = state(); old.checkboxes['mod:Resonating Quake:maxed'] = true;
    const migrated = migrateContentState(old);
    migrated.checkboxes['mod:Gaseous Quake:maxed'] = false;
    expect(migrateContentState(migrated)).toBe(migrated);
    expect(migrateContentState(migrated).checkboxes['mod:Gaseous Quake:maxed']).toBe(false);
    expect(migrated.contentVersion).toBe(CONTENT_VERSION);
  });

  it('composes the Zetki spelling fix with the confirmed bonus update', () => {
    const old = state();
    const key = 'rj:comp:Zekti:Shield Array MK III:Gain 25% Railjack damage while shield depleted';
    old.checkboxes[key] = true;
    const next = migrateContentState(old);
    expect(next.checkboxes['rj:comp:Zetki:Shield Array MK III:Gain 100% Railjack damage while shield depleted']).toBe(true);
    expect(next.checkboxes[key]).toBe(true);
  });

  it('preserves either son’s shared mastery and Lens but leaves separate builds separate', () => {
    const old = state();
    old.checkboxes = { 'gear:Orion:mastery': true, 'gear:Sirius:lens': true, 'gear:Orion:maxBuild': true };
    const next = migrateContentState(old);
    expect(next.checkboxes['gear:Sirius & Orion:mastery']).toBe(true);
    expect(next.checkboxes['gear:Sirius & Orion:lens']).toBe(true);
    expect(next.checkboxes['gear:Sirius:maxBuild']).toBeUndefined();
    const p = countDualFrameItem('Sirius & Orion', ['Sirius', 'Orion'], ['mastery', 'lens'], ['mastery', 'lens', 'maxBuild'],
      (name, col) => next.checkboxes[`gear:${name}:${col}`] ?? false);
    expect(p).toEqual({ completed: 3, total: 4 });
  });

  it('copies shared legacy relic progress only to eras in the pre-update inventory', () => {
    const old = state(); old.checkboxes = { 'relic:A11': true, 'relic:A11:radiant': true };
    const next = migrateContentState(old);
    expect(next.checkboxes['relic:Neo:A11']).toBe(true);
    expect(next.checkboxes['relic:Axi:A11:radiant']).toBe(true);
    expect(next.checkboxes['relic:Lith:A11']).toBeUndefined();
    expect(next.checkboxes['relic:Meso:A11:radiant']).toBeUndefined();
    expect(next.checkboxes['relic:A11']).toBe(true);
  });

  it('does not turn a completed 20-slot goal into a completed 36-slot goal', () => {
    const old = state(); old.checkboxes['extra:Max Loadout slots (20 purchased)'] = true;
    const next = migrateContentState(old);
    expect(next.checkboxes['extra:Max Loadout slots (20 purchased)']).toBe(true);
    expect(next.checkboxes['extra:Max Loadout slots (36 purchased)']).toBeUndefined();
  });

  it('recovers legacy arcanes without dropping unknown keys or overriding explicit new values', () => {
    const old = state();
    old.checkboxes = { 'arcane:Deadhead': true, 'arcane:Deadhead:r2': true, 'arcane:Unknown Custom': true, 'arcane:primary:Deadhead': false };
    const next = migrateLegacyArcaneKeys(old, { primary: ['Deadhead'], secondary: ['Deadhead'] });
    expect(next.checkboxes['arcane:primary:Deadhead']).toBe(false);
    expect(next.checkboxes['arcane:secondary:Deadhead']).toBe(true);
    expect(next.checkboxes['arcane:primary:Deadhead:r2']).toBe(true);
    expect(next.checkboxes['arcane:Unknown Custom']).toBe(true);
    expect(migrateLegacyArcaneKeys(next, { primary: ['Deadhead'], secondary: ['Deadhead'] })).toBe(next);
  });
});

describe('collection identity and progress', () => {
  it('gives rank-5 Phase six rank cells while retaining rank-3 Operator totals', () => {
    const d = dataset(); d.arcanes = { operator: ['Anomaly', 'Phase'] };
    const settings = structuredClone(DEFAULT_SETTINGS); settings.arcane.psycho = true;
    expect(arcaneMaxRank('operator', 'Phase')).toBe(5);
    expect(arcaneMaxRank('operator', 'Anomaly')).toBe(3);
    expect(arcaneColumnKeys(5, true)).toEqual(['owned', 'r1', 'r2', 'r3', 'r4', 'maxed']);
    const keys = sectionKeys('arcanes', d, settings);
    expect(keys).toHaveLength(10);
    expect(keys).toContain('arcane:operator:Phase:r4');
    expect(keys).not.toContain('arcane:operator:Anomaly:r3');
    expect(sectionProgress('arcanes', d, settings, k => k === 'arcane:operator:Phase:r4')).toEqual({ completed: 1, total: 10 });
  });

  it('keeps eight same-name Tatters distinct in rendering, toggling and totals', () => {
    const entries = [...'ABCDEFGH'].map(letter => ({ id: `/NarinPoem${letter}`, name: 'Tethyan Parchment Tatter', detail: `Piece ${letter}` }));
    const checked = (key: string) => key === 'dec:/NarinPoemA';
    const groups = buildFlatGroups({ Parchment: entries }, 'dec:', checked);
    expect(new Set(groups[0].items.map(i => i.key)).size).toBe(8);
    expect(groups[0].items[0].label).toBe('Tethyan Parchment Tatter — Piece A');
    expect(groups[0].items.filter(i => i.checked)).toHaveLength(1);
    expect(collectionId({ ...entries[0], name: 'Localized display text' })).toBe('/NarinPoemA');
    const d = dataset(); d.decorations = { Parchment: entries };
    expect(sectionProgress('decorations', d, DEFAULT_SETTINGS, checked)).toEqual({ completed: 1, total: 8 });
  });

  it('keeps old string decoration keys unchanged', () => {
    expect(buildFlatGroups({ Plants: ['Bonsai'] }, 'dec:', () => false)[0].items[0].key).toBe('dec:Bonsai');
  });

  it('separates same-code relics and counts only the selected era', () => {
    const d = dataset(); d.relics = { Lith: ['A1'], Meso: ['A1'] };
    expect(relicKeyFromLabel('Meso A1', 'radiant')).toBe('relic:Meso:A1:radiant');
    expect(relicKey('Lith', 'A1')).toBe('relic:Lith:A1');
    expect(sectionProgress('relics', d, DEFAULT_SETTINGS, k => k === 'relic:Lith:A1')).toEqual({ completed: 1, total: 4 });
  });

  it('tracks MK IV ownership in both modes without inventing a bonus requirement', () => {
    const c = { house: 'Zetki', component: 'Apoc MK IV' };
    expect(railjackKey(c, true)).toBe('rj:comp:Zetki:Apoc MK IV');
    expect(railjackKey(c, false)).toBe(railjackKey(c, true));
    const d = dataset(); d.railjack.components = [c];
    const settings = structuredClone(DEFAULT_SETTINGS); settings.railjack.partHoarder = true;
    expect(sectionKeys('railjack', d, settings)).toEqual(['rj:comp:Zetki:Apoc MK IV']);
  });

  it('does not add independent mastery for the new ability equipment', () => {
    const d = dataset(); d.gear = { extras: [{ name: 'Corecracker', mastery: false }] };
    const settings = structuredClone(DEFAULT_SETTINGS); settings.gear.maxBuild = true;
    expect(sectionProgress('gear', d, settings, () => false)).toEqual({ completed: 0, total: 1 });
    settings.gear.primeOnlyGear = true;
    expect(sectionProgress('gear', d, settings, () => true)).toEqual({ completed: 1, total: 1 });
  });

  it('keeps scheduled rewards outside current totals, without automatically granting them later', () => {
    expect(collectionGroupReleased('PENDING TENNOBAUM — 6 JANUARY 2027', Date.UTC(2026, 11, 10))).toBe(false);
    expect(collectionGroupReleased('Pending Tennobaum — 6 January 2027', Date.UTC(2027, 0, 6))).toBe(true);
    expect(contentTaskAvailable('other_kullervo_code', Date.UTC(2027, 0, 1))).toBe(false);
    expect(contentTaskAvailable('other_conquera_claim', Date.UTC(2027, 0, 1, 4))).toBe(true);
    expect(contentTaskAvailable('other_conquera_claim', Date.UTC(2027, 0, 1, 5))).toBe(false);
  });
});

describe('saved state and imported backups', () => {
  let saved: Map<string, string>;
  const data = signal<TrackerData | undefined>(undefined);
  beforeEach(() => {
    saved = new Map(); data.set(undefined);
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => saved.get(key) ?? null,
      setItem: (key: string, value: string) => { saved.set(key, value); },
    });
    TestBed.configureTestingModule({ providers: [
      TrackerService, { provide: DataService, useValue: { data } },
      { provide: HonoriaService, useValue: { total: 0, completed: () => 0 } },
    ] });
  });
  afterEach(() => { TestBed.resetTestingModule(); vi.unstubAllGlobals(); vi.restoreAllMocks(); });

  it('retains the original browser backup before writing migrated state', () => {
    const old = state(); old.checkboxes['mod:Sonic Fracture:maxed'] = true;
    const original = JSON.stringify(old); saved.set('wf-tracker-state', original);
    const service = TestBed.inject(TrackerService);
    expect(service.isChecked('mod:Sonic Siphon:maxed')).toBe(true);
    expect(saved.get('wf-tracker-state-before-20261210')).toBe(original);
    expect(JSON.parse(saved.get('wf-tracker-state') ?? '{}').contentVersion).toBe(CONTENT_VERSION);
  });

  it('migrates an old import after data is already available, then round-trips cleared values', () => {
    const d = dataset(); d.arcanes = { warframe: ['Energize'] }; data.set(d);
    const service = TestBed.inject(TrackerService);
    const old = state(); old.checkboxes = { 'mod:Resonating Quake:r3': true, 'arcane:Energize:maxed': true };
    service.importState(JSON.stringify(old));
    expect(service.isChecked('mod:Gaseous Quake:r3')).toBe(true);
    expect(service.isChecked('arcane:warframe:Energize:maxed')).toBe(true);
    service.toggle('mod:Gaseous Quake:r3');
    service.importState(service.exportState());
    expect(service.isChecked('mod:Gaseous Quake:r3')).toBe(false);
  });

  it('keeps loaded progress when storage quota prevents backup/persistence', () => {
    const old = state(); old.checkboxes['mod:Sonic Fracture:owned'] = true;
    saved.set('wf-tracker-state', JSON.stringify(old));
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    vi.stubGlobal('localStorage', { getItem: (key: string) => saved.get(key) ?? null, setItem: () => { throw new Error('quota'); } });
    expect(TestBed.inject(TrackerService).isChecked('mod:Sonic Siphon:owned')).toBe(true);
  });
});
