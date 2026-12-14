import react from "@vitejs/plugin-react";
import { defineConfig, lazyPlugins } from "vite-plus";

// https://vite.dev/config/
export default defineConfig({
  fmt: {},
  lint: {
    plugins: ["react", "typescript", "oxc"],
    rules: {
      "react/rules-of-hooks": "error",
      "react/only-export-components": [
        "warn",
        {
          allowConstantExport: true,
        },
      ],
    },
    options: {
      typeAware: true,
      typeCheck: true,
    },
  },
  server: {
    allowedHosts: process.env.FREECODE_PREVIEW_HOST ? [process.env.FREECODE_PREVIEW_HOST] : [],
    fs: {
      // node_modules is a junction to the template so each clinic site runs offline.
      // Without this, Vite resolves assets to the template path and blocks them.
      allow: [".", ".."],
    },
  },
  resolve: {
    // Keep symlinked node_modules paths inside this project.
    preserveSymlinks: true,
  },
  plugins: lazyPlugins(() => [react()]),
});
