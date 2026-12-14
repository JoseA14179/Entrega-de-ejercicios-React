import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import ClickCounter from "./ejercicio2.jsx";

createRoot(document.getElementById("root")).render(
    <StrictMode>
    <ClickCounter />
    </StrictMode>
);