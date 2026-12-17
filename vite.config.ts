import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const basePath: string = "/";

// https://vite.dev/config/
export default defineConfig({ plugins: [react()], base: basePath });
