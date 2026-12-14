import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import PasswordGenerator from "./ejercicio7.jsx";

createRoot(document.getElementById("root")).render(
    <StrictMode>
    <PasswordGenerator />
    </StrictMode>
);