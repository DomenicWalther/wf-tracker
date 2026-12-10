import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { DataService } from './core/services/data.service';
import { WorldStateService } from './core/services/world-state.service';

describe('Tracker app shell', () => {
  beforeEach(async () => {
    const storage = new Map<string, string>();
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => storage.get(key) ?? null,
      setItem: (key: string, value: string) => { storage.set(key, value); },
    });
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideRouter([]),
        { provide: DataService, useValue: { data: signal(undefined) } },
        { provide: WorldStateService, useValue: { data: signal(null), loading: signal(false), error: signal(null), load: vi.fn() } },
      ],
    }).compileComponents();
  });
  afterEach(() => { TestBed.resetTestingModule(); vi.unstubAllGlobals(); });

  it('renders the current Tracker navigation and main content', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const root: HTMLElement = fixture.nativeElement;
    expect(root.querySelector('main.main-content')).toBeTruthy();
    expect(root.querySelector('button[aria-label="Open navigation menu"]')).toBeTruthy();
    expect(root.textContent).toContain('TRACKER');
  });
});
