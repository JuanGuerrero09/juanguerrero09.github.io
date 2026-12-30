---
title: "Bienvenido a mi sitio"
description: "Primer artículo de este espacio personal."
pubDatetime: 2026-11-14T00:00:00Z
lang: "es"
tags: ["bienvenida"]
featured: false
---

Este es el primer artículo de mi sitio. Lo puedes usar como plantilla para
escribir el siguiente: cambia el título, la fecha, las etiquetas y el contenido.

## Cómo escribir una publicación

Cada artículo vive en `src/content/posts/` como un archivo Markdown (`*.md`) o
MDX (`*.mdx`). El nombre del archivo se convierte en la URL.

```md
---
title: "Mi primera publicación"
description: "Una descripción corta para SEO."
pubDatetime: 2026-11-14T00:00:00Z
tags: ["programación", "notas"]
featured: false
draft: false
---

Contenido del artículo...
```

Cuando termines, haz commit y push: GitHub Actions compila el sitio y lo publica
automáticamente.
