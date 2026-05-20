<template>
    <div v-if="store.showKeyboardLayout"
         class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono"
         :class="store.theme === 'dark' ? 'bg-[#313244]' : 'bg-[#ccd0da]'">
        <span class="opacity-60">⌨</span>
        <span>{{ layout }}</span>
        <span class="opacity-40">·</span>
        <span>{{ isANSI ? 'ANSI' : 'ISO' }}</span>
    </div>
</template>

<script setup>
import { useKeyboardLayout } from '@/composables/useKeyboardLayout'
import { useSettingsStore } from '@/stores/settings'

const store = useSettingsStore()
const { layout, isANSI } = useKeyboardLayout()
</script>
