import { defineConfig } from "vitepress";

export default defineConfig({
  base: "/NovaJS",
  title: "NovaJS",
  description: "A modular 2D game engine for the web.",
  themeConfig: {
    nav: [
      { text: "Guide", link: "/guide/introduction" },
      { text: "API", link: "/api" },
      { text: "Plugins", link: "/guide/plugins" },
    ],
    sidebar: {
      "/guide/": [
        { text: "Introduction", link: "/guide/introduction" },
        { text: "Installation", link: "/guide/installation" },
        { text: "Your First Game", link: "/guide/your-first-game" },
        { text: "Tutorial: Platformer", link: "/guide/tutorial-platformer" },
        { text: "Understanding Scenes", link: "/guide/understanding-scenes" },
        { text: "Entities and Components", link: "/guide/entities-and-components" },
        { text: "Rendering", link: "/guide/rendering" },
        { text: "Input Handling", link: "/guide/input-handling" },
        { text: "Physics and Collisions", link: "/guide/physics-and-collisions" },
        { text: "Audio and Animation", link: "/guide/audio-and-animation" },
        { text: "Particle System", link: "/guide/particles" },
        { text: "Object Pooling", link: "/guide/object-pooling" },
        { text: "Tweening & Easing", link: "/guide/tweening" },
        { text: "Plugin Development", link: "/guide/plugin-development" },
        { text: "Plugins", link: "/guide/plugins" },
        { text: "API Reference", link: "/guide/api-reference" },
        { text: "Migration Guides", link: "/guide/migration-guides" },
        { text: "Troubleshooting", link: "/guide/troubleshooting" },
      ],
    },
  },
});
