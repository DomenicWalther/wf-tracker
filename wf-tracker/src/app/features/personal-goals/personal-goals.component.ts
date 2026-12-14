import { Component, inject, computed, ChangeDetectionStrategy } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { TrackerService } from '../../core/services/tracker.service';
import { compareText } from '../../core/utils/display-order';
import { PersonalGoal } from '../../core/models/tracker.models';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';

@Component({
  selector: 'app-personal-goals',
  imports: [ReactiveFormsModule, SectionHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page page--narrow">
      <app-section-header
        title="GOALS"
        description="Set your own custom goals. Number goals track progress toward a target amount. Completion goals are simple checkboxes."
        [completed]="progress().completed"
        [total]="progress().total"
      />

      <div class="goals-section">
        <div class="goals-section-title">Add New Goal</div>
        <div class="add-goal-form" [formGroup]="addForm">
          <input class="goal-input" type="text" placeholder="Goal description..." aria-label="Goal description" formControlName="text" />
          <select class="goal-select" aria-label="Goal type" formControlName="type">
            <option value="checkbox">Completion (checkbox)</option>
            <option value="number">Number target</option>
          </select>
          @if (addForm.controls.type.value === 'number') {
            <input class="goal-num" type="number" placeholder="Target #" aria-label="Target amount" formControlName="target" min="1" />
          }
          <button type="button" class="add-btn" (click)="addGoal()">+ Add</button>
        </div>
      </div>

      @if (numberGoals().length > 0) {
        <div class="goals-section">
          <div class="goals-section-title">Number Goals</div>
          <div class="goals-list">
            @for (goal of numberGoals(); track goal.id) {
              <div class="goal-item">
                <div class="goal-text">{{ goal.goal }}</div>
                <div class="goal-number-track">
                  <input
                    type="number"
                    class="goal-current"
                    [value]="goal.current ?? 0"
                    (change)="onCurrentChange(goal, $event)"
                    min="0"
                    [attr.aria-label]="goal.goal + ' current progress'"
                  />
                  <span class="goal-sep">/</span>
                  <span class="goal-target">{{ goal.target }}</span>
                </div>
                <div class="mini-progress">
                  <div class="progress-bar-bg" style="height:4px">
                    <div class="progress-bar-fill" [style.width.%]="goalPct(goal)"></div>
                  </div>
                </div>
                <button class="del-btn" type="button" (click)="deleteGoal(goal.id)" title="Delete" aria-label="Delete goal">✕</button>
              </div>
            }
          </div>
        </div>
      }

      @if (checkboxGoals().length > 0) {
        <div class="goals-section">
          <div class="goals-section-title">Completion Goals</div>
          <div class="goals-list">
            @for (goal of checkboxGoals(); track goal.id) {
              <div class="goal-item" [class.done]="goal.completed">
                <input
                  type="checkbox"
                  class="wf-checkbox"
                  [checked]="goal.completed"
                  (change)="toggleGoal(goal)"
                  [attr.aria-label]="goal.goal"
                />
                <span class="goal-text" [class.struck]="goal.completed">{{ goal.goal }}</span>
                <button class="del-btn" type="button" (click)="deleteGoal(goal.id)" title="Delete" aria-label="Delete goal">✕</button>
              </div>
            }
          </div>
        </div>
      }

      @if (goals().length === 0) {
        <div class="empty-state">No goals yet. Add one above!</div>
      }
    </div>
  `,
  styles: [`
    .goals-section { margin-bottom: 24px; }
    .goals-section-title {
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--color-gold);
      margin-bottom: 12px;
    }
    .add-goal-form {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      align-items: center;
    }
    .goal-input {
      flex: 1;
      min-width: 220px;
      background: var(--color-surface2);
      border: 1px solid var(--color-border);
      color: var(--color-text);
      padding: 7px 10px;
      border-radius: 4px;
      font-size: 13px;
      outline: none;
    }
    .goal-input:focus, .goal-select:focus, .goal-num:focus { border-color: var(--color-gold); }
    .goal-select, .goal-num {
      background: var(--color-surface2);
      border: 1px solid var(--color-border);
      color: var(--color-text);
      padding: 7px 10px;
      border-radius: 4px;
      font-size: 13px;
      outline: none;
    }
    .goal-num { width: 100px; }
    .add-btn {
      padding: 7px 16px;
      background: var(--color-gold);
      border: none;
      border-radius: 4px;
      color: var(--color-bg);
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
    }
    .add-btn:hover { background: var(--color-gold-light); }
    .goals-list { display: flex; flex-direction: column; gap: 6px; }
    .goal-item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 14px;
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      border-radius: 6px;
    }
    .goal-item.done { opacity: 0.6; }
    .goal-text { flex: 1; font-size: 13px; color: var(--color-text); }
    .goal-text.struck { text-decoration: line-through; color: var(--color-text-muted); }
    .goal-number-track {
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .goal-current {
      width: 70px;
      background: var(--color-surface2);
      border: 1px solid var(--color-border);
      color: var(--color-gold);
      padding: 4px 6px;
      border-radius: 3px;
      font-size: 13px;
      text-align: right;
      outline: none;
    }
    .goal-sep { color: var(--color-text-muted); }
    .goal-target { color: var(--color-text-muted); font-size: 13px; min-width: 30px; }
    .mini-progress { width: 80px; }
    .del-btn {
      background: none;
      border: none;
      color: var(--color-text-muted);
      cursor: pointer;
      font-size: 12px;
      padding: 2px 4px;
    }
    .del-btn:hover { color: var(--color-red); }
    .empty-state { padding: 40px; text-align: center; color: var(--color-text-muted); font-size: 13px; }
  `]
})
export class PersonalGoalsComponent {
  private readonly tracker = inject(TrackerService);

  readonly addForm = new FormGroup({
    text: new FormControl('', { nonNullable: true }),
    type: new FormControl<'checkbox' | 'number'>('checkbox', { nonNullable: true }),
    target: new FormControl(10, { nonNullable: true }),
  });

  readonly goals = computed(() =>
    [...this.tracker.personalGoals()].sort((a, b) => compareText(a.goal, b.goal))
  );
  readonly numberGoals = computed(() => this.goals().filter(g => g.type === 'number'));
  readonly checkboxGoals = computed(() => this.goals().filter(g => g.type === 'checkbox'));

  readonly progress = computed(() => {
    const all = this.goals();
    const completed = all.filter(g =>
      g.type === 'checkbox' ? g.completed : (g.current ?? 0) >= (g.target ?? 1)
    ).length;
    return { completed, total: all.length };
  });

  addGoal(): void {
    const { text, type, target } = this.addForm.getRawValue();
    if (!text.trim()) return;
    const goal: PersonalGoal = {
      id: crypto.randomUUID(),
      goal: text.trim(),
      type,
      current: type === 'number' ? 0 : undefined,
      target: type === 'number' ? target : undefined,
      completed: false
    };
    this.tracker.addPersonalGoal(goal);
    this.addForm.reset({ text: '', type: 'checkbox', target: 10 });
  }

  onCurrentChange(goal: PersonalGoal, event: Event): void {
    const value = (event.target as HTMLInputElement).valueAsNumber;
    this.tracker.updatePersonalGoal({ ...goal, current: Number.isNaN(value) ? 0 : value });
  }

  toggleGoal(goal: PersonalGoal): void {
    this.tracker.updatePersonalGoal({ ...goal, completed: !goal.completed });
  }

  deleteGoal(id: string): void {
    this.tracker.deletePersonalGoal(id);
  }

  goalPct(goal: PersonalGoal): number {
    return goal.target ? Math.min(100, ((goal.current ?? 0) / goal.target) * 100) : 0;
  }
}
