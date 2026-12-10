import { RailjackComponent } from '../models/tracker.models';

/** Unpublished bonus values must not become invented completion requirements. */
export function railjackKey(component: RailjackComponent, hoarder: boolean): string {
  const base = `rj:comp:${component.house}:${component.component}`;
  return hoarder && component.bonus !== undefined ? `${base}:${component.bonus}` : base;
}
