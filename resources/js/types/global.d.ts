// Props shared with every page by `share` in bootstrap/app.go...
declare module '@inertiajs/core' {
    export interface InertiaConfig {
        sharedPageProps: {
            name: string
            status: string | null
            [key: string]: unknown
        }
    }
}

export {}
