import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import ColorChanger from "./ejercicio1.jsx";

createRoot(document.getElementById("root")).render(
    <StrictMode>
    <ColorChanger />
    </StrictMode>
);