import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://lkrawczyk.pl",
  i18n: {
    locales: ["pl", "en"],
    defaultLocale: "pl",
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
