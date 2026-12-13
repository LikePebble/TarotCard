import { cpSync } from "node:fs";
import { mergeConfig, defineConfig } from "vite";
import { appConfig, path } from "./vite.config";

export default mergeConfig(defineConfig({
  build: { outDir: path("../mobile/web"), emptyOutDir: true, target: "es2020" },
  plugins: [
    {
      name: "arca-offline",
      enforce: "pre",
      transform(code, id) {
        if (!id.endsWith("/src/styles.css")) return;
        // 원격 서체를 요청하지 않고, 큰 화면에서도 탭과 뒤로가기를 유지한다.
        return code.replace(/@import url\("https:\/\/fonts\.googleapis\.com[^"]*"\);/, "") + "\n@theme { --breakpoint-lg: initial; }";
      },
      transformIndexHtml() {
        return [{ tag: "meta", injectTo: "head-prepend", attrs: {
          "http-equiv": "Content-Security-Policy",
          content: "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; frame-src 'none'; base-uri 'none'; connect-src 'none'",
        } }];
      },
      writeBundle() {
        cpSync(path("../public/decks"), path("../mobile/web/decks"), {
          recursive: true,
          filter: (file) => !file.endsWith("/.DS_Store"),
        });
      },
    },
  ],
}), appConfig("mobile"));
