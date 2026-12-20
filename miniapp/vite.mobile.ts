import { createHash } from "node:crypto";
import { cpSync } from "node:fs";
import { mergeConfig, defineConfig } from "vite";
import { appConfig, path } from "./vite.config";

export default mergeConfig(defineConfig({
  build: { outDir: path("../mobile/web"), emptyOutDir: true, target: "es2020",
    modulePreload: false,
    rollupOptions: { output: { format: "iife", inlineDynamicImports: true } } },
  plugins: [
    {
      name: "arca-offline",
      enforce: "pre",
      transform(code, id) {
        if (!id.endsWith("/src/styles.css")) return;
        // 원격 서체를 요청하지 않고, 큰 화면에서도 탭과 뒤로가기를 유지한다.
        return code.replace(/@import url\("https:\/\/fonts\.googleapis\.com[^"]*"\);/, "") + "\n@theme { --breakpoint-lg: initial; }";
      },
      writeBundle() {
        cpSync(path("../public/decks"), path("../mobile/web/decks"), {
          recursive: true,
          filter: (file) => !file.endsWith("/.DS_Store"),
        });
      },
    },
    {
      name: "arca-native-entry",
      enforce: "post",
      // WKWebView의 사용자 정의 스킴에서 모듈 CORS 요청 없이 앱을 시작한다.
      transformIndexHtml: {
        order: "post",
        handler(html, { bundle }) {
          if (!bundle) return html;
          const entry = Object.values(bundle).find(item => item.type === "chunk" && item.isEntry);
          if (!entry || entry.type !== "chunk") throw new Error("Missing mobile entry");
          const script = entry.code.replace(/<\/script/gi, "<\\/script");
          const hash = createHash("sha256").update(script).digest("base64");
          const tag = /<script[^>]+src="[^"]+"[^>]*><\/script>/;
          if (!tag.test(html) || !html.includes(entry.fileName)) throw new Error("Missing mobile script tag");
          delete bundle[entry.fileName];
          return {
            html: html.replace(tag, "").replace(" crossorigin ", " ")
              .replace('<html lang="ko">', '<html lang="ko" data-theme="dark">')
              .replace("</body>", () => `<script>${script}</script></body>`),
            tags: [{ tag: "meta", injectTo: "head-prepend", attrs: {
              "http-equiv": "Content-Security-Policy",
              content: `default-src 'self'; script-src 'sha256-${hash}'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; frame-src 'none'; base-uri 'none'; connect-src 'none'`,
            } }],
          };
        },
      },
    },
  ],
}), appConfig("mobile"));
