import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-stack',
  imports: [RouterLink],
  templateUrl: './stack.html',
  styleUrl: './stack.scss'
})
export class Stack {

  activeSection = signal<string | null>(null);

  toggleSection(section: string): void {
    this.activeSection.update(current =>
      current === section ? null : section
    );
  }

  isOpen(section: string): boolean {
    return this.activeSection() === section;
  }

}