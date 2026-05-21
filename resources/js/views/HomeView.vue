<template>
    <div class="max-w-6xl mx-auto pt-8 md:pt-16">
        <!-- Top bar: mode selector, language, keyboard layout -->
        <div class="flex flex-wrap items-center justify-center gap-4 mb-10">
            <ModeSelector :mode="store.mode" :modeValue="store.modeValue" @set-mode="onSetMode" />
            <span class="opacity-20 hidden sm:inline">·</span>
            <LanguageToggle :current="store.language" @set-language="onSetLanguage" />
            <span class="opacity-20 hidden sm:inline">·</span>
            <KeyboardLayout />
        </div>

        <!-- Timer -->
        <div class="mb-8">
            <Timer :timeRemaining="timer.timeRemaining.value" :mode="store.mode" />
        </div>

        <!-- Stats during typing -->
        <div v-if="engine.isActive.value && !engine.isFinished.value" class="mb-8">
            <StatsBar
                :wpm="liveWpm"
                :rawWpm="liveRawWpm"
                :accuracy="liveAccuracy"
                :language="store.language"
            />
        </div>

        <!-- Typing area -->
        <TypeArea
            ref="typeAreaRef"
            :words="engine.words.value"
            :charStates="engine.charStates.value"
            :wordIndex="engine.wordIndex.value"
            :charIndex="engine.charIndex.value"
            :isFinished="engine.isFinished.value"
            @keydown="onTypeKeydown"
            @input="onTypeInput"
        />

        <!-- Restart hint -->
        <div v-if="engine.isFinished.value" class="text-center mt-8">
            <p class="text-sm opacity-40 font-mono">
                press any key to restart
            </p>
        </div>

        <!-- Media player -->
        <MediaWidget />
    </div>

    <!-- Results overlay -->
    <ResultsPanel
        :results="lastResults"
        @restart="restartTest"
        @close="lastResults = null"
    />
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useTypingEngine } from '@/composables/useTypingEngine'
import { useTimer } from '@/composables/useTimer'
import { useSettingsStore } from '@/stores/settings'
import TypeArea from '@/components/TypeArea.vue'
import Timer from '@/components/Timer.vue'
import StatsBar from '@/components/StatsBar.vue'
import KeyboardLayout from '@/components/KeyboardLayout.vue'
import ModeSelector from '@/components/ModeSelector.vue'
import LanguageToggle from '@/components/LanguageToggle.vue'
import MediaWidget from '@/components/MediaWidget.vue'
import ResultsPanel from '@/components/ResultsPanel.vue'

const store = useSettingsStore()
const typeAreaRef = ref(null)
const lastResults = ref(null)

const engine = useTypingEngine({
    language: computed(() => store.language),
    mode: computed(() => store.mode),
    modeValue: computed(() => store.modeValue),
    onComplete: (results) => {
        lastResults.value = results
    },
})

const timer = useTimer({
    mode: computed(() => store.mode),
    modeValue: computed(() => store.modeValue),
    onEnd: () => {
        engine.stop()
    },
})

const liveWpm = ref(0)
const liveRawWpm = ref(0)
const liveAccuracy = ref(100)
let statsInterval = null

function onTypeKeydown(event) {
    engine.handleKeydown(event)
}

function onTypeInput(event) {
    engine.handleInput(event)
}

function onSetMode({ mode, value }) {
    store.mode = mode
    store.modeValue = value
    engine.generateTest()
    timer.reset()
}

function onSetLanguage(lang) {
    store.language = lang
    engine.generateTest()
    timer.reset()
}

function restartTest() {
    lastResults.value = null
    engine.generateTest()
    timer.reset()
    typeAreaRef.value?.focus()
}

function startStatsUpdate() {
    statsInterval = setInterval(() => {
        if (engine.isActive.value && !engine.isFinished.value) {
            const results = engine.getResults()
            liveWpm.value = results.wpm
            liveRawWpm.value = results.rawWpm
            liveAccuracy.value = results.accuracy
        }
    }, 500)
}

// start timer when typing starts
watch(() => engine.isActive.value, (active) => {
    if (active) {
        timer.start()
        startStatsUpdate()
    }
})

onMounted(() => {
    engine.generateTest()
    setTimeout(() => typeAreaRef.value?.focus(), 100)
})

onUnmounted(() => {
    if (statsInterval) clearInterval(statsInterval)
})
</script>
