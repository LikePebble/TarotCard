import { ColorSchemeArea } from "@toss/tds-mobile";
import { TDSMobileAITProvider } from "@toss/tds-mobile-ait";
import { createRoot } from "react-dom/client";
import App from "./App";
import config from "../apps-in-toss.config";
import "./theme.css";

const container = document.getElementById("root");
if (container) {
  createRoot(container).render(
    <TDSMobileAITProvider brandPrimaryColor={config.brand?.primaryColor}>
      {/* TDS 기본 스킨은 흰 바탕을 전제한다. 어두운 스킴으로 돌려야
          그 위에 올린 브랜드 색과 대비가 어긋나지 않는다. */}
      <ColorSchemeArea theme="dark">
        <App />
      </ColorSchemeArea>
    </TDSMobileAITProvider>,
  );
}
