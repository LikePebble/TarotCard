import { createRoot } from "react-dom/client";
import App from "./App";
import { RouterProvider } from "./Router";
import { ThemeProvider } from "./theme/ThemeProvider";
import "./styles.css";

// TDS 프로바이더를 두지 않는다. 화면은 웹 globals.css로 그리고 TDS 컴포넌트는
// 하나도 쓰지 않는데, 프로바이더가 주입하는 전역 스타일이 웹 클래스를 덮었다
// (예: `a`의 색이 .btn-gold보다 이겼다). 안전 영역은 웹과 같이 env()로 받는다.
const container = document.getElementById("root");
if (container) {
  createRoot(container).render(
    <ThemeProvider>
      <RouterProvider>
        <App />
      </RouterProvider>
    </ThemeProvider>,
  );
}
