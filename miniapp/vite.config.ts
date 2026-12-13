import { fileURLToPath, URL } from "node:url";
import aitDevtools from "@apps-in-toss/devtools/unplugin";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export const path = (name: string) => fileURLToPath(new URL(name, import.meta.url));

export function appConfig(target: "mobile" | "toss") {
  return defineConfig({
    plugins: [target === "toss" && aitDevtools.vite(), react(), tailwindcss()],
    resolve: {
      alias: {
        "@platform": path(`./src/platform/${target}.ts`),
        "@data": path("../src/data"),
        "@lib": path("../src/lib"),
        "@": path("../src"),
      },
      // 루트로 호이스팅된 motion도 미니앱의 React 18을 사용한다.
      dedupe: ["react", "react-dom"],
    },
  });
}

export default appConfig("toss");
