import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-stack',
  imports: [RouterLink],
  templateUrl: './stack.html',
  styleUrl: './stack.scss',
})
export class Stack {
  // Para agregar un área o una tecnología, edita esta lista
  readonly areas = [
    {
      name: 'Frontend',
      icon: 'bi-window',
      tags: ['Angular', 'React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3'],
      text: 'Desarrollo de interfaces responsivas, componentes reutilizables y consumo de API REST.',
    },
    {
      name: 'UX/UI',
      icon: 'bi-vector-pen',
      tags: [
        'Figma',
        'Wireframes',
        'Prototipos',
        'Arquitectura de información',
        'Diseño de interfaces',
      ],
      text: 'Experiencia previa en diseño visual aplicada al desarrollo de productos digitales.',
    },
    {
      name: 'Arquitectura',
      icon: 'bi-diagram-3',
      tags: [
        'Arquitectura basada en componentes',
        'Separación de responsabilidades',
        'Organización modular',
      ],
      text: 'Manejo de rutas, servicios, modelos y estructuras reutilizables en aplicaciones Frontend.',
    },
    {
      name: 'Backend',
      icon: 'bi-hdd-stack',
      tags: ['Node.js', 'Express', 'MySQL', 'Consumo de servicios mediante API REST'],
      text: 'Manejo básico de servidores, persistencia de datos y comunicación entre frontend y backend.',
    },
  ];

  readonly education = [
    {
      school: 'Universidad de Antioquia',
      year: '2025',
      title: 'Talento tech/ Bootcamp programación',
      logo: 'images/logo-udea2.png',
      text: 'Formación práctica en fundamentos de desarrollo web y programación.',
    },
    {
      school: 'Politécnico de Colombia',
      year: '2025',
      title: 'Desarrollo de software',
      logo: 'images/logo-poli.png',
      text: 'Levantamiento de la información, modelado de bases de datos, HTML, CSS, JavaScript, Java, PHP, MYSQL.',
    },
    {
      school: 'Bellas artes',
      year: '2020',
      title: 'Diseño visual',
      logo: 'images/fuba.png',
      text: 'Diseño de experiencias, diseño multimedia, creación conceptualización y diseño de producto.',
    },
  ];
}
