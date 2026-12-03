import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

const device = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
if (device.connection?.saveData || (device.deviceMemory ?? 8) <= 4 || device.hardwareConcurrency <= 4) {
  document.documentElement.classList.add("still");
}
