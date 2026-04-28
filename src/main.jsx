import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import GuitarMastery from "./GuitarMastery.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <GuitarMastery />
  </StrictMode>,
);
