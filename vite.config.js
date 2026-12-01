import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" : le site marche sur GitHub Pages / n'importe quel sous-dossier
export default defineConfig({ base: "./", plugins: [react()] });
