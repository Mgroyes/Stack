
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import {
  faBehance,
  faLinkedin,
  faGithub,
  faWhatsapp
} from '@fortawesome/free-brands-svg-icons';

import { Glow } from './shared/components/glow/glow';
import { Navbar } from './shared/components/navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    Glow,
    Navbar,
    FontAwesomeModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  readonly year = new Date().getFullYear();

  // Iconos de redes sociales
  faBehance = faBehance;
  faLinkedin = faLinkedin;
  faGithub = faGithub;
  faWhatsapp = faWhatsapp;
}
