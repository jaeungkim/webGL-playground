import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// outDir "build" keeps the S3 deploy step in .github/workflows/main.yml unchanged
export default defineConfig({
  plugins: [react()],
  build: { outDir: "build" },
});
