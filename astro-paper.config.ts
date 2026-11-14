import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://juanguerrero09.github.io/",
    title: "Juan Guerrero",
    description:
      "Sitio personal sobre ingeniería, programación y aprendizaje.",
    author: "Juan David Guerrero",
    profile: "https://juanguerrero09.github.io/about/",
    ogImage: "default-og.jpg",
    lang: "es",
    // Cambia esto por tu zona horaria (por ejemplo, "America/Bogota").
    timezone: "UTC",
    dir: "ltr",
  },
  posts: {
    perPage: 6,
    perIndex: 4,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: true,
      url: "https://github.com/JuanGuerrero09/juanguerrero09.github.io/edit/main/",
    },
    search: "pagefind",
    toc: true,
  },
  socials: [
    { name: "github", url: "https://github.com/JuanGuerrero09" },
    // Añade tus redes cuando quieras, por ejemplo:
    // { name: "linkedin", url: "https://www.linkedin.com/in/tu-usuario/" },
    // { name: "mail", url: "mailto:tu-correo@ejemplo.com" },
  ],
  shareLinks: [
    { name: "whatsapp", url: "https://wa.me/?text=" },
    { name: "facebook", url: "https://www.facebook.com/sharer.php?u=" },
    { name: "x", url: "https://x.com/intent/post?url=" },
    { name: "telegram", url: "https://t.me/share/url?url=" },
    { name: "pinterest", url: "https://pinterest.com/pin/create/button/?url=" },
    { name: "mail", url: "mailto:?subject=See%20this%20post&body=" },
  ],
});
