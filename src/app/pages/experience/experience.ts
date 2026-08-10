import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './experience.html',
  styleUrl: './experience.scss'
})
export class Experience {

  isProjectsOpen = false;

  openProject: string | null = null;


  toggleProjects(): void {
    this.isProjectsOpen = !this.isProjectsOpen;

    if (!this.isProjectsOpen) {
      this.openProject = null;
    }
  }


  toggleProject(project: string): void {
    this.openProject =
      this.openProject === project
        ? null
        : project;
  }


  isProjectOpen(project: string): boolean {
    return this.openProject === project;
  }

}