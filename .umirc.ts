import { defineConfig } from "umi";

export default defineConfig({
  routes: [
    { 
      path: "/", 
      component: "@/layouts/MainLayout",
      routes: [
        { path: "/", component: "index" },
        { path: "/blog", component: "blog/index" },
        { path: "/docs", component: "docs/index" },
        { path: "/projects", component: "projects/index" },
        { path: "/photos", component: "photos/index" },
        { path: "/videos", component: "videos/index" },
        { path: "/tools", component: "tools/index" },
        { path: "/about", component: "about/index" },
      ]
    },
  ],
  npmClient: 'npm',
  esbuildMinifyIIFE: true,
  plugins: [
    '@umijs/plugins/dist/tailwindcss',
  ],
  tailwindcss: {},
});
