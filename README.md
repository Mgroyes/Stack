# Portafolio de Miguel Rodríguez Yepes

Portafolio web personal de Miguel Rodríguez Yepes, Software Developer. Presenta su experiencia, stack técnico, formación y proyectos en una Single Page Application (SPA) construida con Angular, con tema oscuro y claro.

**Ver el sitio:** https://stack-sand.vercel.app/hero

| Tema oscuro | Tema claro |
| --- | --- |
| ![Página de inicio en tema oscuro](docs/inicio-oscuro.jpg) | ![Página de inicio en tema claro](docs/inicio-claro.jpg) |

## Contenido

- [Características](#características)
- [Tecnologías](#tecnologías)
- [Páginas](#páginas)
- [Instalación](#instalación)
- [Comandos](#comandos)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Cómo funciona](#cómo-funciona)
- [Cómo actualizar el contenido](#cómo-actualizar-el-contenido)
- [Despliegue](#despliegue)
- [Contacto](#contacto)

## Características

- **Tema oscuro y claro:** se cambia con el interruptor del menú y el navegador recuerda la elección.
- **Glow interactivo:** una luz verde sigue al mouse e ilumina los bordes de las tarjetas cercanas.
- **Navegación fija:** menú disponible en todas las páginas, con versión desplegable para móvil.
- **Transiciones entre páginas** en los navegadores compatibles con View Transitions.
- **Proyectos desplegables**, con descripción, puntos clave y tecnologías de cada uno.
- **Diseño responsive** para escritorio, tableta y móvil.
- **Carga diferida:** cada página se descarga solo cuando se visita.
- **Accesibilidad:** foco visible, etiquetas para lectores de pantalla y animaciones desactivadas si el sistema pide movimiento reducido.
- **CV en PDF** accesible desde la página de inicio.

## Tecnologías

| Área | Herramientas |
| --- | --- |
| Framework | Angular 22 (componentes standalone y signals) |
| Lenguaje | TypeScript 6 |
| Estilos | SCSS, variables CSS y Bootstrap 5 |
| Iconos | Bootstrap Icons |
| Tipografía | Space Grotesk y DM Sans (Google Fonts) |
| Navegación | Angular Router |
| Pruebas | Vitest y jsdom |
| Despliegue | Vercel |

## Páginas

| Ruta | Contenido |
| --- | --- |
| [`/hero`](https://stack-sand.vercel.app/hero) | Presentación, contacto y acceso al CV. La ruta `/` redirige aquí. |
| [`/portfolio`](https://stack-sand.vercel.app/portfolio) | Capacidades y accesos a las demás secciones. |
| [`/stack`](https://stack-sand.vercel.app/stack) | Stack técnico (frontend, UX/UI, arquitectura y backend) y educación. |
| [`/experience`](https://stack-sand.vercel.app/experience) | Experiencia laboral y proyectos. |
| [`/project-detail`](https://stack-sand.vercel.app/project-detail) | Enlaces a Behance y GitHub. |

## Instalación

### Requisitos

- [Node.js](https://nodejs.org/) 22.22.3 o superior dentro de la versión 22, 24.15 o superior dentro de la 24, o 26 en adelante
- npm
- Git

### Pasos

1. Clona el repositorio y entra en la carpeta:

   ```bash
   git clone https://github.com/Mgroyes/Stack.git
   cd Stack
   ```

2. Instala las dependencias:

   ```bash
   npm install
   ```

3. Inicia el servidor de desarrollo:

   ```bash
   npm start
   ```

4. Abre http://localhost:4200. La página se recarga al guardar cambios.

## Comandos

| Comando | Qué hace |
| --- | --- |
| `npm start` | Inicia el servidor de desarrollo. |
| `npm run build` | Genera la versión de producción en `dist/portfolio`. |
| `npm run watch` | Compila en modo desarrollo cada vez que hay un cambio. |
| `npm test` | Ejecuta las pruebas unitarias. |

## Estructura del proyecto

El código se organiza en páginas (`pages`) y piezas compartidas (`shared`). Cada componente tiene su lógica (`.ts`), plantilla (`.html`) y estilos (`.scss`). Las páginas, la app y el glow tienen además pruebas (`.spec.ts`).

```text
Stack/
├── docs/                          Capturas del README
├── public/
│   ├── CvMiguel.pdf               CV que abre el botón "Ver PDF"
│   ├── favicon.ico
│   └── images/                    Retrato y logos
└── src/
    ├── index.html                 Fuentes, metadatos y tema inicial
    ├── main.ts                    Arranque de la aplicación
    ├── styles.scss                Entrada de los estilos globales
    ├── styles/
    │   ├── variables.scss         Colores, fuentes y medidas de ambos temas
    │   ├── base.scss              Estilos base, tarjetas, botones y etiquetas
    │   └── mixins.scss            Reservado para mixins
    └── app/
        ├── app.config.ts          Configuración del router
        ├── app.routes.ts          Rutas con carga diferida
        ├── app.ts / .html / .scss Estructura general y pie de página
        ├── pages/
        │   ├── home/              Inicio
        │   ├── portfolio/         Capacidades
        │   ├── stack/             Stack técnico y educación
        │   ├── experience/        Experiencia y proyectos
        │   │   └── experience.data.ts
        │   └── project-detail/    Repositorio
        └── shared/
            ├── components/
            │   ├── glow/          Luz que sigue al mouse
            │   └── navbar/        Menú e interruptor de tema
            └── services/
                └── theme.ts       Estado del tema
```

## Cómo funciona

### Tema oscuro y claro

El tema activo se guarda en el atributo `data-theme` de `<html>`, y `variables.scss` define los colores de cada uno.

1. Un script en `index.html` aplica el tema guardado antes de pintar la página, para evitar parpadeos.
2. El servicio `Theme` (`shared/services/theme.ts`) lo cambia y lo guarda en `localStorage`.
3. En la primera visita se muestra el tema oscuro.

### Glow

El componente `Glow` escucha el movimiento del mouse, mueve la luz de fondo y publica la posición en las variables CSS `--mx` y `--my`. La clase `.panel` de `base.scss` usa esas variables para iluminar las tarjetas. Para aplicar el efecto a un elemento nuevo, basta con agregarle la clase `panel`.

## Cómo actualizar el contenido

| Quiero cambiar | Archivo |
| --- | --- |
| Trabajos y proyectos | `src/app/pages/experience/experience.data.ts` |
| Tecnologías y educación | `src/app/pages/stack/stack.ts` |
| Presentación y contacto | `src/app/pages/home/home.html` |
| Textos de capacidades | `src/app/pages/portfolio/portfolio.html` |
| Enlaces a Behance y GitHub | `src/app/pages/project-detail/project-detail.html` |
| Enlaces del pie de página | `src/app/app.html` |
| Opciones del menú | `src/app/shared/components/navbar/navbar.ts` |
| Colores y fuentes | `src/styles/variables.scss` |
| CV | `public/CvMiguel.pdf` (conserva el nombre) |

Para agregar un proyecto, añade un bloque como este a la lista `PROJECTS`. El `id` no se puede repetir:

```ts
{
  id: 'mi-proyecto',
  name: 'Mi proyecto',
  summary: 'Qué es y para quién.',
  points: ['Primer punto clave.', 'Segundo punto clave.'],
  technologies: ['Angular', 'TypeScript'],
},
```

## Despliegue

El sitio está publicado en Vercel: https://stack-sand.vercel.app/hero

Para publicar una copia propia:

1. Importa el repositorio en [Vercel](https://vercel.com/new).
2. Comprueba que el framework detectado sea Angular y que el comando de compilación sea `npm run build`.
3. Pulsa **Deploy**.

Antes de publicar cambios, comprueba que `npm run build` termina sin errores.

## Contacto

**Miguel Rodríguez Yepes**, Software Developer

- Correo: [mgroyes22@gmail.com](mailto:mgroyes22@gmail.com)
- GitHub: [Mgroyes](https://github.com/Mgroyes?tab=repositories)
- Behance: [miguelrodrigu](https://www.behance.net/miguelrodrigu)
