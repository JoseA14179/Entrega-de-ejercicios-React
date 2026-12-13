import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import ToDosList from "./ejercicio3.jsx";

createRoot(document.getElementById("root")).render(
    <StrictMode>
    <ToDosList />
    </StrictMode>
);