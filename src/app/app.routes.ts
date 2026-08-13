import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'hero',
    pathMatch: 'full'
  },

  {
    path: 'hero',
    loadComponent: () =>
      import('./pages/home/home')
        .then(m => m.Home)
  },

  {
    path: 'stack',
    loadComponent: () =>
      import('./pages/stack/stack')
        .then(m => m.Stack)
  },

  {
    path: 'experience',
    loadComponent: () =>
      import('./pages/experience/experience')
        .then(m => m.Experience)
  },

  {
    path: 'portfolio',
    loadComponent: () =>
      import('./pages/portfolio/portfolio')
        .then(m => m.Portfolio)
  },

  {
    path: 'project-detail',
    loadComponent: () =>
      import('./pages/project-detail/project-detail')
        .then(m => m.ProjectDetail)
  }

];