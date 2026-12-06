<script setup lang="ts">
import laravel from '../../images/laravel.svg'

const props = defineProps<{
    laravelVersion: string
    test: number
}>()

const docs = 'https://laravel.com/go/docs'
</script>

<template>
    <div class="flex min-h-screen flex-col items-center justify-center bg-[#FDFDFC] p-6 text-[#1b1b18]">
        <main class="flex w-full max-w-md flex-col items-center gap-6 text-center">
            <img
                :src="laravel"
                alt="Laravel"
                class="h-12 w-auto"
            />
            <div class="flex flex-col gap-2">
                <h1 class="text-xl font-medium">Laravel for Go</h1>
                <p class="text-sm text-[#706f6c]">v{{ props.laravelVersion }} &middot; Inertia + Vue</p>
            </div>

            {{ props.test }}
            <a
                :href="docs"
                target="_blank"
                class="inline-block rounded-sm border border-[#19140035] px-5 py-1.5 text-sm leading-normal hover:border-[#1915014a]"
            >
                Documentation
            </a>
        </main>
    </div>
</template>
