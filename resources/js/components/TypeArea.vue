<template>
    <div ref="containerRef"
         class="w-full max-w-4xl mx-auto select-none relative cursor-default"
         @click="focusInput">

        <div ref="wordsContainer"
             class="text-2xl leading-relaxed tracking-wide h-32 overflow-hidden pointer-events-none"
             :class="{ 'mb-6': !isFinished }"
             :style="{ fontFamily: store.wordsFontFamily }">
            <span v-for="(word, wIdx) in words" :key="wIdx"
                  class="mr-3 inline-block"
                  :class="wordClass(wIdx)">
                <span v-for="(ch, cIdx) in word.split('')" :key="cIdx"
                      :class="charClass(wIdx, cIdx)">
                    {{ ch }}
                </span>
            </span>
        </div>

        <input ref="inputEl"
               @keydown="onKeydown"
               @input="onInput"
               @compositionstart="onCompositionStart"
               @compositionend="onCompositionEnd"
               :disabled="isFinished"
               autocomplete="off"
               autocorrect="off"
               autocapitalize="off"
               spellcheck="false"
               class="opacity-0 absolute inset-0 w-full h-full cursor-default outline-none"
               style="caret-color: transparent;"
        />
    </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useSettingsStore } from '@/stores/settings'

const props = defineProps({
    words: { type: Array, required: true },
    charStates: { type: Array, required: true },
    wordIndex: { type: Number, required: true },
    charIndex: { type: Number, required: true },
    isFinished: { type: Boolean, default: false },
})

const emit = defineEmits(['keydown', 'input'])

const store = useSettingsStore()
const inputEl = ref(null)
const wordsContainer = ref(null)
const containerRef = ref(null)
const composing = ref(false)

const activeWord = computed(() => props.wordIndex)

function wordClass(wIdx) {
    if (wIdx < activeWord.value) return ''
    if (wIdx === activeWord.value) return 'text-[#f5c2e7]'
    return 'opacity-70'
}

function charClass(wIdx, cIdx) {
    const globalIdx = getGlobalIndex(wIdx, cIdx)
    const state = props.charStates[globalIdx]
    if (!state || state.status === 'pending') return ''
    if (state.status === 'correct') {
        return store.animationsEnabled ? 'char-correct animate-bounce-in' : 'char-correct'
    }
    if (state.status === 'missed') return 'text-[#f9e2af] opacity-40'
    return store.animationsEnabled ? 'char-incorrect animate-shake' : 'char-incorrect'
}

function getGlobalIndex(wIdx, cIdx) {
    let idx = 0
    for (let w = 0; w < wIdx; w++) {
        idx += (props.words[w]?.length || 0) + 1
    }
    return idx + cIdx
}

function onKeydown(event) {
    if (composing.value && event.key !== ' ') return
    emit('keydown', event)
}

function onInput(event) {
    if (composing.value) return
    emit('input', event)
    scrollToActiveWord()
}

function onCompositionStart() {
    composing.value = true
}

function onCompositionEnd(event) {
    composing.value = false
    onInput(event)
}

function focusInput() {
    inputEl.value?.focus({ preventScroll: true })
}

function scrollToActiveWord() {
    if (!wordsContainer.value) return
    const children = wordsContainer.value.children
    const idx = activeWord.value
    if (idx >= 0 && idx < children.length) {
        children[idx].scrollIntoView({ block: 'nearest', behavior: 'smooth' })
    }
}

watch(() => props.wordIndex, () => {
    if (inputEl.value) {
        inputEl.value.value = ''
    }
})

onMounted(() => {
    setTimeout(() => focusInput(), 50)
})

defineExpose({ focus: focusInput, inputEl })
</script>

<style scoped>
@keyframes bounce-in {
    0% { transform: scale(1); }
    50% { transform: scale(1.15); }
    100% { transform: scale(1); }
}
@keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-3px); }
    75% { transform: translateX(3px); }
}
.animate-bounce-in {
    animation: bounce-in 0.15s ease-out;
}
.animate-shake {
    animation: shake 0.1s ease-in-out;
}
</style>
