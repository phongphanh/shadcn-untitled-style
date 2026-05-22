import path from "node:path"
import tailwindcss from "@tailwindcss/vite"
import { tanstackRouter } from "@tanstack/router-plugin/vite"
import react from "@vitejs/plugin-react"
import { defineConfig, type Plugin } from "vite"

function componentRouteRewrite(): Plugin {
  return {
    name: "component-route-rewrite",
    configureServer(server) {
      server.middlewares.use((request, _response, next) => {
        if (
          request.url === "/components" ||
          request.url?.startsWith("/components?")
        ) {
          const queryIndex = request.url.indexOf("?")
          request.url =
            queryIndex === -1
              ? "/index.html"
              : `/index.html${request.url.slice(queryIndex)}`
        }

        next()
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    componentRouteRewrite(),
    tanstackRouter({
      target: "react",
      autoCodeSplitting: true,
      quoteStyle: "double",
    }),
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
