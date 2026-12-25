import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./fonts";
import { LangProvider } from "./i18n";
import { applyTheme } from "./theme";
import "./theme.css";

applyTheme();
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LangProvider>
      <App />
    </LangProvider>
  </StrictMode>,
);
