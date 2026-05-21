<template>
    <div class="min-h-screen transition-colors duration-300"
         :class="store.theme === 'dark' ? 'text-[#cdd6f4]' : 'text-[#4c4f69]'"
         :style="bgStyle">
        <nav class="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto">
            <router-link to="/" class="text-xl font-semibold tracking-tight">
                relax<span class="text-[#f5c2e7]">type</span>
            </router-link>
            <div class="flex items-center gap-4">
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
import { computed } from 'vue'
import { useSettingsStore } from '@/stores/settings'

const store = useSettingsStore()
store.load()

const themeBg = computed(() =>
    store.theme === 'dark' ? '#1e1e2e' : '#eff1f5'
)

const bgStyle = computed(() => ({
    backgroundColor: store.backgroundColor || themeBg.value,
    '--color-correct': store.correctColor,
    '--color-incorrect': store.incorrectColor,
    '--color-timer': store.timerColor,
}))
</script>
