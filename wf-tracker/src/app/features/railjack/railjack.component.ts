import { railjackKey } from '../../core/utils/railjack-key';
import { Component, computed, ChangeDetectionStrategy } from '@angular/core';
import { TrackerData, ChecklistGroup, ChecklistItem } from '../../core/models/tracker.models';
import { ChecklistPageComponent } from '../../shared/components/checklist-page/checklist-page.component';
import { ChecklistPageBase } from '../../core/base/checklist-page.base';

@Component({
  selector: 'app-railjack',
  imports: [ChecklistPageComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-checklist-page
      title="RAILJACK"
      description="Track Railjack intrinsics (level 10) and component collection."
      [groups]="groups()"
      (toggle)="onToggle($event)"
      (bulkChange)="onBulkChange($event)"
    />
  `,
})
export class RailjackComponent extends ChecklistPageBase {
  readonly groups = computed(() => {
    const d = this.data();
    if (!d) return [];
    return this.buildGroups(d);
  });

  private buildGroups(d: TrackerData): ChecklistGroup[] {
    const rj = d.railjack;
    if (!rj) return [];

    const groups: ChecklistGroup[] = [];

    if (rj.intrinsics) {
      groups.push({
        name: 'Intrinsics (Level 10)',
        items: rj.intrinsics.map(name => ({
          key: 'rj:intr:' + name,
          label: name + ' Level 10',
          checked: this.tracker.isChecked('rj:intr:' + name),
        })),
      });
    }

    if (rj.components) {
      const partHoarder = this.tracker.settings().railjack.partHoarder;
      const byHouse: Record<string, ChecklistItem[]> = {};
      const seen = new Set<string>();
      for (const c of rj.components) {
        if (!byHouse[c.house]) byHouse[c.house] = [];
        if (partHoarder) {
          byHouse[c.house].push({
            key: railjackKey(c, true),
            label: c.component + (c.bonus && c.bonus !== 'None' ? ' — ' + c.bonus : ''),
            checked: this.tracker.isChecked(railjackKey(c, true)),
            tag: c.bonus === undefined ? 'Ownership only' : undefined,
          });
        } else {
          const dedupeKey = c.house + ':' + c.component;
          if (!seen.has(dedupeKey)) {
            seen.add(dedupeKey);
            byHouse[c.house].push({
              key: 'rj:comp:' + c.house + ':' + c.component,
              label: c.component,
              checked: this.tracker.isChecked('rj:comp:' + c.house + ':' + c.component),
            });
          }
        }
      }
      for (const [house, items] of Object.entries(byHouse)) {
        groups.push({ name: house + ' Components', items });
      }
    }

    return groups;
  }
}
