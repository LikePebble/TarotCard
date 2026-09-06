import { TDSMobileAITProvider } from "@toss/tds-mobile-ait";
import { createRoot } from "react-dom/client";
import App from "./App";
import config from "../apps-in-toss.config";

const container = document.getElementById("root");
if (container) {
  createRoot(container).render(
    <TDSMobileAITProvider brandPrimaryColor={config.brand?.primaryColor}>
      <App />
    </TDSMobileAITProvider>,
  );
}
