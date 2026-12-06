import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';

const pages = [
    'index',
    'dashboard',
    'login',
    'register',
    'projects',
    'tasks',
    'reports',
    'settings',
    'pricing'
];

export default defineConfig({

    base: './',

    plugins: [
        tailwindcss()
    ],

    build: {

        rollupOptions: {

            input: Object.fromEntries(

                pages.map(page => [

                    page,

                    fileURLToPath(
                        new URL(`./${page}.html`, import.meta.url)
                    )

                ])

            )

        }

    }

});