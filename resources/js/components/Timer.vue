<template>
    <div class="text-center">
        <div class="text-6xl font-mono font-light tracking-wider"
             :style="{ color: timerColor }">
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

const timerColor = computed(() => {
    if (props.timeRemaining > 0 && props.timeRemaining <= 5) return '#f38ba8'
    return 'var(--color-timer)'
})

const display = computed(() => {
    if (props.mode === 'zen') return '∞'
    const seconds = Math.ceil(props.timeRemaining)
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m}:${s.toString().padStart(2, '0')}`
})
</script>
