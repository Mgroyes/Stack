import { Injectable, signal } from '@angular/core';

export type ThemeName = 'dark' | 'light';

@Injectable({ providedIn: 'root' })
export class Theme {
  // index.html ya aplicó el tema guardado; aquí solo lo leemos
  readonly current = signal<ThemeName>(
    document.documentElement.dataset['theme'] === 'light' ? 'light' : 'dark',
  );

  toggle(): void {
    const next: ThemeName = this.current() === 'dark' ? 'light' : 'dark';

    this.current.set(next);
    document.documentElement.dataset['theme'] = next;

    try {
      localStorage.setItem('theme', next);
    } catch {
      // Sin almacenamiento disponible: el tema cambia, pero no se recuerda
    }
  }
}
