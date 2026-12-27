import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { JOBS, PRACTICE_PROJECTS, PROJECTS } from './experience.data';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
})
export class Experience {
  readonly jobs = JOBS;

  readonly projectGroups = [
    { title: 'Ver proyectos', projects: PROJECTS },
    { title: 'Proyectos prácticos', projects: PRACTICE_PROJECTS },
  ];

  // El primer proyecto abre desplegado para mostrar que hay detalle
  readonly openProject = signal<string | null>(PROJECTS[0].id);

  toggleProject(id: string): void {
    this.openProject.update((current) => (current === id ? null : id));
  }
}
