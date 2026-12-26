import { Component, HostListener, signal } from '@angular/core';

@Component({
  selector: 'app-glow',
  standalone: true,
  templateUrl: './glow.html',
  styleUrl: './glow.scss'
})
export class Glow {

  x = signal(window.innerWidth / 2);

  y = signal(window.innerHeight / 2);

  @HostListener('window:mousemove', ['$event'])
  onMouseMove(event: MouseEvent) {

    this.x.set(event.clientX);

    this.y.set(event.clientY);

    // Comparte la posición con los paneles (.panel en base.scss)
    const root = document.documentElement.style;

    root.setProperty('--mx', `${event.clientX}px`);

    root.setProperty('--my', `${event.clientY}px`);

  }

}
