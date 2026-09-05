import { fileURLToPath, URL } from "node:url";
import aitDevtools from "@apps-in-toss/devtools/unplugin";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [aitDevtools.vite(), react()],
  resolve: {
    alias: {
      "@data": fileURLToPath(new URL("../src/data", import.meta.url)),
      "@lib": fileURLToPath(new URL("../src/lib", import.meta.url)),
      "@": fileURLToPath(new URL("../src", import.meta.url)),
    },
    // @emotion/react는 peer가 >=16.8.0이라 루트의 React 19로도 충족돼 호이스팅된다.
    // 그대로 두면 미니앱 코드는 18을, emotion은 19를 집어 훅 dispatcher가 갈린다.
    dedupe: ["react", "react-dom", "@emotion/react"],
  },
});
