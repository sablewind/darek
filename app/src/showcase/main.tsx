import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../fonts";
import { LangProvider } from "../i18n";
import { applyTheme } from "../theme";
import "../theme.css";
import "./showcase.css";
import { Showcase } from "./Showcase";

applyTheme();
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LangProvider>
      <Showcase />
    </LangProvider>
  </StrictMode>,
);
