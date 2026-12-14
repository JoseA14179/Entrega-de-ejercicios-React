<<<<<<< HEAD
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

export default defineConfig({
    base: "/TU_REPO_EJERCICIOS/",
    plugins: [react()],
    build: {
        rollupOptions: {
            input: {
                main: resolve(__dirname, "index.html"),
                ej1: resolve(__dirname, "ejercicio 1/index.html"),
                ej2: resolve(__dirname, "ejercicio 2/index.html"),
                ej3: resolve(__dirname, "ejercicio 3/index.html"),
                ej4: resolve(__dirname, "ejercicio 4/index.html"),
                ej5: resolve(__dirname, "ejercicio 5/index.html"),
                ej6: resolve(__dirname, "ejercicio 6/index.html"),
                ej7: resolve(__dirname, "ejercicio 7/index.html"),
                ej8: resolve(__dirname, "ejercicio 8/index.html"),
                ej9: resolve(__dirname, "ejercicio 9/index.html"),
            },
        },
    },
=======
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],
>>>>>>> c7c45314a8b44d20483f0439abbcbb21ac9d3264
});