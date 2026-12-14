import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

const fromRoot = (relPath) =>
    fileURLToPath(new URL(relPath, import.meta.url));

export default defineConfig({
    base: "/Entrega-de-ejercicios-React/",
    plugins: [react()],
    build: {
        rollupOptions: {
            input: {
                main: fromRoot("./index.html"),
                ej1: fromRoot("./ejercicio 1/ejercicio_1.html"),
                ej2: fromRoot("./ejercicio 2/ejercicio_2.html"),
                ej3: fromRoot("./ejercicio 3/ejercicio_3.html"),
                ej4: fromRoot("./ejercicio 4/ejercicio_4.html"),
                ej5: fromRoot("./ejercicio 5/ejercicio_5.html"),
                ej6: fromRoot("./ejercicio 6/ejercicio_6.html"),
                ej7: fromRoot("./ejercicio 7/ejercicio_7.html"),
                ej8: fromRoot("./ejercicio 8/ejercicio_8.html"),
                ej9: fromRoot("./ejercicio 9/ejercicio_9.html"),
            },
        },
    },
});