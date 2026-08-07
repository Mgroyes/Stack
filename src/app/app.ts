import { Component } from '@angular/core';

import { RouterOutlet } from '@angular/router';

import { Glow } from './shared/components/glow/glow';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    Glow
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
}