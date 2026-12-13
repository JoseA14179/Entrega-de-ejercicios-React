import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import TextCounter from "./ejercicio8.jsx";

createRoot(document.getElementById("root")).render(
    <StrictMode>
    <TextCounter />
    </StrictMode>
);