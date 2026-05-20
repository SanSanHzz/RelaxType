<template>
    <div class="flex items-center gap-2 text-sm font-mono">
        <button v-for="lang in languages" :key="lang.code"
                @click="$emit('set-language', lang.code)"
                class="px-3 py-1 rounded-lg transition-all uppercase tracking-wider"
                :class="current === lang.code
                    ? 'bg-[#f5c2e7] text-[#1e1e2e]'
                    : 'opacity-40 hover:opacity-70'">
            {{ lang.label }}
        </button>
    </div>
</template>

<script setup>
defineProps({
    current: { type: String, default: 'english' },
})

defineEmits(['set-language'])

const languages = [
    { code: 'english', label: 'EN' },
    { code: 'spanish', label: 'ES' },
]
</script>
