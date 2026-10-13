# Portfolio — Miguel Rodríguez Yepes

Portfolio web personal desarrollado con Angular, enfocado en presentar
experiencia, stack tecnológico y proyectos de desarrollo de software mediante
una arquitectura moderna, modular y preparada para escalar.

El proyecto está construido como una Single Page Application (SPA),
utilizando componentes standalone, Angular Router, Lazy loading carga diferida de
componentes y una estructura organizada por páginas y componentes
compartidos.

---

##  Tecnologías

- Angular 22
- TypeScript
- HTML5
- SCSS
- Angular Router
- RxJS
- Bootstrap 5
- Bootstrap Icons
- Lucide
- npm

---

##  Características

- Arquitectura basada en componentes standalone.
- Navegación mediante Angular Router.
- Lazy loading de páginas mediante `loadComponent`.
- Estructura organizada por páginas y componentes compartidos.
- Componentes reutilizables.
- Diseño responsive.
- Estilos independientes mediante SCSS.
- Componente global `Glow` reutilizable.
- Arquitectura preparada para incorporar nuevas funcionalidades.
- Separación entre páginas y componentes compartidos.
- Estructura preparada para escalar el portfolio.

---

##  link del proyecto

https://stack-sand.vercel.app/hero

---

##  Estructura del proyecto

La estructura utiliza una organización basada en páginas (`pages`) y
componentes reutilizables (`shared`).

```text
src/
└── app/
    ├── app.config.ts
    ├── app.html
    ├── app.routes.ts
    ├── app.scss
    ├── app.ts
    │
    ├── pages/
    │   ├── home/
    │   │   ├── home.html
    │   │   ├── home.scss
    │   │   ├── home.spec.ts
    │   │   └── home.ts
    │   │
    │   ├── stack/
    │   │   ├── stack.html
    │   │   ├── stack.scss
    │   │   ├── stack.spec.ts
    │   │   └── stack.ts
    │   │
    │   ├── experience/
    │   │   ├── experience.html
    │   │   ├── experience.scss
    │   │   ├── experience.spec.ts
    │   │   └── experience.ts
    │   │
    │   ├── portfolio/
    │   │   ├── portfolio.html
    │   │   ├── portfolio.scss
    │   │   ├── portfolio.spec.ts
    │   │   └── portfolio.ts
    │   │
    │   └── project-detail/
    │       ├── project-detail.html
    │       ├── project-detail.scss
    │       ├── project-detail.spec.ts
    │       └── project-detail.ts
    │
    └── shared/
        └── components/
            └── glow/
                ├── glow.html
                ├── glow.scss
                ├── glow.spec.ts
                └── glow.ts
