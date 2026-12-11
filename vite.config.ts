import inertia from '@inertiajs/vite'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import laravel from 'laravel-vite-plugin'
import { defineConfig, lazyPlugins, loadEnv } from 'vite-plus'

export default defineConfig(({ mode, isSsrBuild }) => {
    // https://vite.dev/config/#using-environment-variables-in-config
    const env = loadEnv(mode, process.cwd(), '')
    const devPort = env.VITE_APP_PORT ? Number(env.VITE_APP_PORT) : 5173
    const devServerUrl = env.VITE_DEV_SERVER_URL ? new URL(env.VITE_DEV_SERVER_URL) : undefined

    return {
        lint: {
            ignorePatterns: ['public/**', 'bootstrap/ssr/**', 'storage/**'],
            options: { denyWarnings: true, typeAware: true, typeCheck: true },
        },
        fmt: {
            printWidth: 120,
            tabWidth: 4,
            singleQuote: true,
            semi: false,
            singleAttributePerLine: true,
            htmlWhitespaceSensitivity: 'ignore',
            ignorePatterns: ['**/*.md', 'resources/views/**', 'docker-compose*.yml', '.devcontainer/**'],
        },
        plugins: lazyPlugins(() => [
            laravel({
                input: ['resources/css/app.css', 'resources/js/app.ts'],
                ssr: 'resources/js/app.ts',
                refresh: false,
                detectTls: false,
            }),
            inertia(),
            vue({
                template: {
                    transformAssetUrls: {
                        base: null,
                        includeAbsolute: false,
                    },
                },
            }),
            tailwindcss(),
        ]),
        ssr: isSsrBuild ? { noExternal: true } : undefined,
        server: {
            port: devPort,
            strictPort: true,
            host: devServerUrl ? '0.0.0.0' : 'localhost',
            origin: devServerUrl?.origin,
            allowedHosts: devServerUrl ? [devServerUrl.hostname] : undefined,
            cors: devServerUrl ? { origin: env.APP_URL } : undefined,
            watch: {
                ignored: ['**/storage/**'],
                usePolling: env.VITE_USE_POLLING === 'true',
            },
        },
        preview: {
            port: devPort,
        },
    }
})
