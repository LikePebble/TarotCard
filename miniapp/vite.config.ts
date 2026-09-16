import { fileURLToPath, URL } from "node:url";
import aitDevtools from "@apps-in-toss/devtools/unplugin";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [aitDevtools.vite(), react(), tailwindcss()],
  resolve: {
    alias: {
      "@data": fileURLToPath(new URL("../src/data", import.meta.url)),
      "@lib": fileURLToPath(new URL("../src/lib", import.meta.url)),
      "@": fileURLToPath(new URL("../src", import.meta.url)),
    },
    // motion 등 peer가 React를 요구하는 패키지가 루트의 React 19로 호이스팅된다.
    // 그대로 두면 미니앱 코드는 18을, 패키지는 19를 집어 훅 dispatcher가 갈린다.
    dedupe: ["react", "react-dom"],
  },
});
