import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/redaction/latin-400.css";
import "@fontsource/redaction/latin-400-italic.css";
import "@fontsource/redaction-35/latin-400.css";
import "@fontsource/redaction-70/latin-400.css";
import "@fontsource/redaction-100/latin-400.css";
import "./index.css";
import App from "./App";

const root = document.getElementById("root");
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
