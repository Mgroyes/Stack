import {
  Component,
  HostListener,
  signal
} from '@angular/core';

@Component({
  selector: 'app-glow',
  standalone: true,
  templateUrl: './glow.html',
  styleUrl: './glow.scss'
})
export class Glow {

  x = signal(50);

  y = signal(50);

  @HostListener('mousemove', ['$event'])
  move(event: MouseEvent) {

    const x = (event.clientX / window.innerWidth) * 100;

    const y = (event.clientY / window.innerHeight) * 100;

    this.x.set(x);

    this.y.set(y);
  }
}