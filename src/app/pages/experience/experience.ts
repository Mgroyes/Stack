import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { JOBS, PROJECTS } from './experience.data';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
})
export class Experience {
  readonly jobs = JOBS;

  readonly projects = PROJECTS;

  // El primer proyecto abre desplegado para mostrar que hay detalle
  readonly openProject = signal<string | null>(PROJECTS[0].id);

  toggleProject(id: string): void {
    this.openProject.update((current) => (current === id ? null : id));
  }
}
