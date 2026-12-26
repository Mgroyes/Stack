import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { Theme } from '../../services/theme';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
  host: { '(document:keydown.escape)': 'closeMenu()' },
})
export class Navbar {
  readonly theme = inject(Theme);

  readonly menuOpen = signal(false);

  readonly links = [
    { path: '/hero', label: 'Inicio' },
    { path: '/portfolio', label: 'Capacidades' },
    { path: '/stack', label: 'Stack' },
    { path: '/experience', label: 'Experiencia' },
    { path: '/project-detail', label: 'Repositorio' },
  ];

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
