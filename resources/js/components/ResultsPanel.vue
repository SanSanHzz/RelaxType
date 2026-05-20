<template>
    <transition name="fade">
        <div v-if="results"
             class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
             @click.self="$emit('close')">
            <div class="rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl"
                 :class="store.theme === 'dark' ? 'bg-[#1e1e2e] border border-[#313244]' : 'bg-[#eff1f5] border border-[#ccd0da]'">
                <h2 class="text-2xl font-bold mb-6 text-center">test complete</h2>

                <div class="grid grid-cols-2 gap-6 mb-8">
                    <div class="text-center">
                        <div class="text-4xl font-bold text-[#f5c2e7]">{{ results.wpm }}</div>
                        <div class="text-xs opacity-50 uppercase tracking-wider mt-1">wpm</div>
                    </div>
                    <div class="text-center">
                        <div class="text-4xl font-bold text-[#a6e3a1]">{{ results.accuracy }}%</div>
                        <div class="text-xs opacity-50 uppercase tracking-wider mt-1">accuracy</div>
                    </div>
                    <div class="text-center">
                        <div class="text-2xl font-bold text-[#89b4fa]">{{ results.rawWpm }}</div>
                        <div class="text-xs opacity-50 uppercase tracking-wider mt-1">raw wpm</div>
                    </div>
                    <div class="text-center">
                        <div class="text-2xl font-bold text-[#fab387]">{{ formatTime(results.testDuration) }}</div>
                        <div class="text-xs opacity-50 uppercase tracking-wider mt-1">duration</div>
                    </div>
                </div>

                <div class="flex flex-col gap-2">
                    <div class="flex justify-between text-sm">
                        <span class="opacity-50">characters</span>
                        <span>{{ results.correctCharacters }} / {{ results.charactersTyped }}</span>
                    </div>
                    <div class="flex justify-between text-sm">
                        <span class="opacity-50">correct / incorrect</span>
                        <span class="text-[#a6e3a1]">{{ results.correctCharacters }}</span>
                        <span class="text-[#f38ba8]">{{ results.incorrectCharacters }}</span>
                    </div>
                    <div class="flex justify-between text-sm">
                        <span class="opacity-50">mode</span>
                        <span>{{ results.mode }} {{ results.mode === 'time' ? results.modeValue + 's' : '' }}</span>
                    </div>
                    <div class="flex justify-between text-sm">
                        <span class="opacity-50">language</span>
                        <span>{{ results.language }}</span>
                    </div>
                </div>

                <div class="mt-8 flex gap-3">
                    <button @click="$emit('restart')"
                            class="flex-1 py-2.5 rounded-xl font-medium text-sm transition-all
                                   bg-[#f5c2e7] text-[#1e1e2e] hover:opacity-90">
                        try again
                    </button>
                    <button @click="$emit('close')"
                            class="flex-1 py-2.5 rounded-xl font-medium text-sm transition-all opacity-60
                                   hover:opacity-100 border border-current">
                        close
                    </button>
                </div>
            </div>
        </div>
    </transition>
</template>

<script setup>
import { useSettingsStore } from '@/stores/settings'

defineProps({
    results: { type: Object, default: null },
})

defineEmits(['close', 'restart'])

const store = useSettingsStore()

function formatTime(seconds) {
    const m = Math.floor(seconds / 60)
    const s = Math.round(seconds % 60)
    return m > 0 ? `${m}m ${s}s` : `${s}s`
}
</script>

<style scoped>
.fade-enter-active, .fade-leave-active {
    transition: opacity 0.2s ease;
}
.fade-enter-from, .fade-leave-to {
    opacity: 0;
}
</style>
