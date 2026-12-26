import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Glow } from './shared/components/glow/glow';
import { Navbar } from './shared/components/navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Glow, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  readonly year = new Date().getFullYear();
}
