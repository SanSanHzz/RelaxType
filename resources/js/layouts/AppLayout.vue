<template>
    <div class="min-h-screen transition-colors duration-300"
         :class="store.theme === 'dark' ? 'bg-[#1e1e2e] text-[#cdd6f4]' : 'bg-[#eff1f5] text-[#4c4f69]'"
         :style="{ '--color-correct': store.correctColor, '--color-incorrect': store.incorrectColor }">
        <nav class="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto">
            <router-link to="/" class="text-xl font-semibold tracking-tight">
                relax<span class="text-[#f5c2e7]">type</span>
            </router-link>
            <div class="flex items-center gap-4">
                <MediaWidget />
                <router-link to="/settings"
                    class="text-sm opacity-60 hover:opacity-100 transition-opacity">
                    settings
                </router-link>
            </div>
        </nav>
        <main class="px-4 pb-16">
            <router-view />
        </main>
    </div>
</template>

<script setup>
import { useSettingsStore } from '@/stores/settings'
import MediaWidget from '@/components/MediaWidget.vue'

const store = useSettingsStore()
store.load()
</script>
