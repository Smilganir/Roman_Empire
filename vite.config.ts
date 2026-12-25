import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative base so GitHub Pages works at the case-sensitive repo path
// https://smilganir.github.io/Roman_Empire/ without hardcoding the folder name.
export default defineConfig({
  plugins: [react()],
  base: "./",
});
