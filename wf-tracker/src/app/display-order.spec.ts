import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { describe, expect, it, vi } from 'vitest';
import { DEFAULT_SECTION_TOGGLES } from './core/models/tracker.models';
import { DataService } from './core/services/data.service';
import { HonoriaService } from './core/services/honoria.service';
import { TrackerService } from './core/services/tracker.service';
import { WorldStateService } from './core/services/world-state.service';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { ChecklistComponent } from './shared/components/checklist/checklist.component';
import { TrackerTableComponent } from './shared/components/tracker-table/tracker-table.component';

describe('Alphabetical display', () => {
  it('orders all dashboard cards and shows the five closest suggestions in label order', async () => {
    const checkboxes: Record<string, boolean> = {};
    for (const label of ['Zulu', 'Delta', 'Bravo', 'Charlie', 'Echo', 'Alpha']) {
      checkboxes[`gear:${label}:first`] = true;
      checkboxes[`gear:${label}:second`] = false;
    }
    checkboxes['gear:Alpha:third'] = false;
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        { provide: DataService, useValue: { data: signal({}) } },
        { provide: HonoriaService, useValue: {} },
        { provide: TrackerService, useValue: {
          sectionToggles: signal(DEFAULT_SECTION_TOGGLES),
          sectionProgress: () => ({ completed: 0, total: 0 }),
          totalTrackable: () => ({ completed: 0, total: 0 }),
          checkboxes: signal(checkboxes),
        } },
        { provide: WorldStateService, useValue: {
          data: signal(null), loading: signal(false), error: signal(null), load: vi.fn(),
        } },
      ],
    });
    const fixture = TestBed.createComponent(DashboardComponent);
    await fixture.whenStable();
    const root: HTMLElement = fixture.nativeElement;
    const labels = (selector: string) =>
      Array.from(root.querySelectorAll(selector), el => el.textContent?.trim());
    const cards = labels('.card-label');
    expect(cards).toHaveLength(Object.keys(DEFAULT_SECTION_TOGGLES).length);
    expect(cards).toEqual([...cards].sort());
    expect(labels('.wn-name')).toEqual(['Bravo', 'Charlie', 'Delta', 'Echo', 'Zulu']);
  });

  it('opens the first alphabetical group and filters by label without changing keys or input order', async () => {
    const fixture = TestBed.createComponent(ChecklistComponent);
    const checklist = fixture.componentInstance;
    const groups = [
      { name: 'Zulu', items: [{ key: 'id1', label: 'Other', checked: false }] },
      { name: 'Alpha', items: [
        { key: 'id2', label: 'Entry 10', checked: false },
        { key: 'id3', label: 'entry 2', checked: true },
      ] },
    ];
    fixture.componentRef.setInput('groups', groups);
    await fixture.whenStable();
    expect(checklist.isGroupOpen('Alpha')).toBe(true);
    expect(checklist.filteredItems().map(i => i.key)).toEqual(['id3', 'id2', 'id1']);
    checklist.searchControl.setValue('entry');
    expect(checklist.filteredItems().map(i => i.key)).toEqual(['id3', 'id2']);
    expect(checklist.checkedCount()).toBe(1);
    expect(groups[0].name).toBe('Zulu');
    expect(groups[1].items[0].key).toBe('id2');
  });

  it('keeps table rows alphabetical within completion filters and leaves source rows intact', async () => {
    TestBed.configureTestingModule({
      providers: [{ provide: TrackerService, useValue: { settings: signal({ showWikiLinks: false }) } }],
    });
    const fixture = TestBed.createComponent(TrackerTableComponent);
    const table = fixture.componentInstance;
    const rows = [{ name: 'Zulu' }, { name: 'alpha' }, { name: 'Bravo' }];
    fixture.componentRef.setInput('rows', rows);
    fixture.componentRef.setInput('columns', [{ key: 'owned', label: 'Owned' }]);
    fixture.componentRef.setInput('checkedFn', (name: string) => name === 'alpha');
    await fixture.whenStable();
    const names = () => table.displayRows().map(row => row.name);
    expect(names()).toEqual(['alpha', 'Bravo', 'Zulu']);
    table.sortIncompleteFirst.set(true);
    expect(names()).toEqual(['Bravo', 'Zulu', 'alpha']);
    table.hideComplete.set(true);
    expect(names()).toEqual(['Bravo', 'Zulu']);
    expect(rows.map(row => row.name)).toEqual(['Zulu', 'alpha', 'Bravo']);
  });
});
