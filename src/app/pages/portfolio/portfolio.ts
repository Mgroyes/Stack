import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-portfolio',
  imports: [RouterLink],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.scss',
})
export class Portfolio {
  readonly sections = [
    { number: '01', label: 'Educación/Stack técnico', path: '/stack' },
    { number: '02', label: 'Experiencia/Logros', path: '/experience' },
    { number: '03', label: 'Repositorio', path: '/project-detail' },
  ];
}
