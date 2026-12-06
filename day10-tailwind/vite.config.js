import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';

export default defineConfig({
    plugins: [tailwindcss()],

    build: {
        rollupOptions: {
            input: {
                main: fileURLToPath(
                    new URL('./index.html', import.meta.url)
                ),

                dashboard: fileURLToPath(
                    new URL('./dashboard.html', import.meta.url)
                ),

                login: fileURLToPath(
                    new URL('./login.html', import.meta.url)
                ),

                register: fileURLToPath(
                    new URL('./register.html', import.meta.url)
                )
            }
        }
    }
});