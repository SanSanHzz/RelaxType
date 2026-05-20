<template>
    <div class="flex items-center gap-2 text-sm font-mono">
        <button v-for="opt in timeOptions" :key="opt.value"
                @click="select(opt)"
                class="px-3 py-1 rounded-lg transition-all"
                :class="isActive(opt.value, opt.mode)
                    ? 'bg-[#f5c2e7] text-[#1e1e2e]'
                    : 'opacity-40 hover:opacity-70'">
            {{ opt.label }}
        </button>
        <span class="opacity-20 mx-1">|</span>
        <button @click="$emit('set-zen')"
                class="px-3 py-1 rounded-lg transition-all"
                :class="mode === 'zen'
                    ? 'bg-[#f5c2e7] text-[#1e1e2e]'
                    : 'opacity-40 hover:opacity-70'">
            zen
        </button>
        <div v-if="mode === 'time' && showCustom" class="flex items-center gap-1">
            <input type="number"
                   v-model="customValue"
                   min="1"
                   max="3600"
                   class="w-16 px-2 py-1 rounded-lg bg-transparent border border-[#45475a] text-center text-sm outline-none
                          focus:border-[#f5c2e7]"
            />
            <button @click="setCustom"
                    class="px-2 py-1 rounded-lg bg-[#f5c2e7] text-[#1e1e2e] text-xs font-medium">
                set
            </button>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
    mode: { type: String, default: 'time' },
    modeValue: { type: Number, default: 30 },
})

const emit = defineEmits(['set-mode'])

const showCustom = ref(false)
const customValue = ref(60)

const timeOptions = [
    { label: '15s', value: 15, mode: 'time' },
    { label: '30s', value: 30, mode: 'time' },
    { label: '60s', value: 60, mode: 'time' },
    { label: '120s', value: 120, mode: 'time' },
    { label: 'custom', value: 0, mode: 'custom' },
]

function isActive(value, optMode) {
    if (optMode === 'custom') return false
    return props.mode === 'time' && props.modeValue === value
}

function select(opt) {
    if (opt.mode === 'custom') {
        showCustom.value = !showCustom.value
        return
    }
    showCustom.value = false
    emit('set-mode', { mode: 'time', value: opt.value })
}

function setCustom() {
    const v = parseInt(customValue.value)
    if (v > 0 && v <= 3600) {
        emit('set-mode', { mode: 'time', value: v })
        showCustom.value = false
    }
}
</script>
