import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import ExpertComponet from "./pages/experts/expertsContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ExpertComponet>
      <App />
    </ExpertComponet>
  </StrictMode>,
);
