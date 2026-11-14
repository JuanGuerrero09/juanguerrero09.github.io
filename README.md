# juanguerrero09.github.io

Sitio personal de Juan David Guerrero, construido con [Astro](https://astro.build/)
y el tema [AstroPaper](https://github.com/satnaing/astro-paper) v7.

## Requisitos

- Node.js >= 22.23.4
- pnpm 10

## Comandos

| Comando        | Acción                                       |
| -------------- | -------------------------------------------- |
| `pnpm dev`     | Servidor de desarrollo en `localhost:4321`   |
| `pnpm build`   | Compila el sitio (incluye búsqueda Pagefind) |
| `pnpm preview` | Previsualiza el resultado de `dist/`         |
| `pnpm lint`    | Ejecuta ESLint                               |
| `pnpm format`  | Formatea el código con Prettier              |

## Estructura

- `astro-paper.config.ts`: configuración del sitio (título, autor, redes, etc.).
- `src/content/posts/`: publicaciones en Markdown o MDX.
- `src/content/pages/`: páginas fijas, como "Sobre mí".
- `src/i18n/lang/`: traducciones de la interfaz (`es.ts`, `en.ts`).
- `public/`: archivos estáticos (favicon, imagen OG por defecto).

## Publicación

Cada push a `main` dispara el workflow `.github/workflows/astro.yml`, que compila
el sitio y lo publica en GitHub Pages.

## Licencia

El tema AstroPaper es MIT. Consulta `LICENSE` para la atribución original.
