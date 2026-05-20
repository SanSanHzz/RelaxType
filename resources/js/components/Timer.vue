<template>
    <div class="text-center">
        <div class="text-6xl font-mono font-light tracking-wider"
             :class="timeRemaining <= 5 && timeRemaining > 0 ? 'text-[#f38ba8]' : ''">
            {{ display }}
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
    timeRemaining: { type: Number, default: 0 },
    mode: { type: String, default: 'time' },
})

const display = computed(() => {
    if (props.mode === 'zen') return '∞'
    const seconds = Math.ceil(props.timeRemaining)
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m}:${s.toString().padStart(2, '0')}`
})
</script>
