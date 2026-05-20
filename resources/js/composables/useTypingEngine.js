import { ref, shallowRef } from 'vue'
import enWords from '@/words/en.json'
import esWords from '@/words/es.json'

const WORD_LISTS = { english: enWords, spanish: esWords }

function pickWords(language, count = 200) {
    const pool = WORD_LISTS[language] || enWords
    const words = []
    for (let i = 0; i < count; i++) {
        words.push(pool[Math.floor(Math.random() * pool.length)])
    }
    return words
}

export function useTypingEngine({ language, mode, modeValue, onComplete }) {
    const words = shallowRef([])
    const wordIndex = ref(0)
    const charIndex = ref(0)
    const isActive = ref(false)
    const isFinished = ref(false)
    const elapsed = ref(0)
    const charStates = shallowRef([])

    let startTime = 0
    let totalKeystrokes = 0
    let correctKeystrokes = 0
    let incorrectKeystrokes = 0

    function generateTest() {
        words.value = pickWords(language.value, 200)
        wordIndex.value = 0
        charIndex.value = 0
        isFinished.value = false
        isActive.value = false
        elapsed.value = 0
        totalKeystrokes = 0
        correctKeystrokes = 0
        incorrectKeystrokes = 0
        buildCharStates()
    }

    function buildCharStates() {
        const states = []
        for (const word of words.value) {
            for (const ch of word) {
                states.push({ char: ch, status: 'pending' })
            }
            states.push({ char: ' ', status: 'pending' })
        }
        charStates.value = states
    }

    function start() {
        if (isActive.value) return
        isActive.value = true
        startTime = performance.now()
    }

    function globalIndexOfWord(wIdx) {
        let idx = 0
        for (let w = 0; w < wIdx; w++) {
            idx += words.value[w].length + 1
        }
        return idx
    }

    function replaceCharState(idx, status) {
        if (idx < 0 || idx >= charStates.value.length) return
        const copy = charStates.value.slice()
        copy[idx] = { ...copy[idx], status }
        charStates.value = copy
    }

    function handleKeydown(event) {
        if (isFinished.value) {
            if (event.key.length === 1 || event.key === ' ') {
                generateTest()
            }
            return
        }

        if (event.key === ' ') {
            event.preventDefault()
            if (!isActive.value) start()

            const currentWord = words.value[wordIndex.value]
            if (!currentWord) return

            const wordStart = globalIndexOfWord(wordIndex.value)
            const wordEnd = wordStart + currentWord.length - 1

            for (let i = wordStart; i <= wordEnd; i++) {
                if (charStates.value[i]?.status === 'pending') {
                    replaceCharState(i, 'missed')
                }
            }

            replaceCharState(wordEnd + 1, 'correct')

            wordIndex.value++
            charIndex.value = globalIndexOfWord(wordIndex.value)

            if (wordIndex.value >= words.value.length) {
                stop()
            }
            return
        }

        if (event.key === 'Backspace') {
            event.preventDefault()
            if (charIndex.value > 0) {
                const prevIdx = charIndex.value - 1
                const prevState = charStates.value[prevIdx]
                if (prevState && prevState.status !== 'pending') {
                    replaceCharState(prevIdx, 'pending')
                    charIndex.value = prevIdx
                    totalKeystrokes = Math.max(0, totalKeystrokes - 1)
                    if (prevState.status === 'correct') {
                        correctKeystrokes = Math.max(0, correctKeystrokes - 1)
                    } else {
                        incorrectKeystrokes = Math.max(0, incorrectKeystrokes - 1)
                    }
                }
            }
            return
        }

        if (event.key.length === 1) {
            if (!isActive.value) start()
        }
    }

    function handleInput(event) {
        if (isFinished.value) return

        const inputVal = event.target.value
        if (inputVal.length === 0) return

        const lastChar = inputVal[inputVal.length - 1]
        if (lastChar === ' ' || lastChar === '\n') {
            event.target.value = event.target.value.slice(0, -1)
            return
        }

        const expected = getCurrentChar()
        if (lastChar === expected) {
            correctKeystrokes++
            replaceCharState(charIndex.value, 'correct')
        } else {
            incorrectKeystrokes++
            replaceCharState(charIndex.value, 'incorrect')
        }

        totalKeystrokes++
        charIndex.value++
    }

    function getCurrentChar() {
        const idx = charIndex.value
        if (idx >= 0 && idx < charStates.value.length) {
            return charStates.value[idx].char
        }
        return ''
    }

    function stop() {
        isActive.value = false
        isFinished.value = true
        elapsed.value = (performance.now() - startTime) / 1000
        if (onComplete) {
            onComplete(getResults())
        }
    }

    function getResults() {
        const elapsedSeconds = elapsed.value || 0.1
        const charsTyped = correctKeystrokes + incorrectKeystrokes
        const minutes = elapsedSeconds / 60
        const grossWpm = (totalKeystrokes / 5) / minutes
        const netWpm = (correctKeystrokes / 5) / minutes
        const accuracy = totalKeystrokes > 0 ? (correctKeystrokes / totalKeystrokes) * 100 : 0

        return {
            wpm: Math.round(Math.max(0, netWpm)),
            rawWpm: Math.round(Math.max(0, grossWpm)),
            accuracy: Math.round(accuracy * 100) / 100,
            charactersTyped: charsTyped,
            correctCharacters: correctKeystrokes,
            incorrectCharacters: incorrectKeystrokes,
            charactersMissed: 0,
            testDuration: elapsedSeconds,
            mode: mode.value,
            modeValue: modeValue.value,
            language: language.value,
        }
    }

    function getCurrentWord() {
        return words.value[wordIndex.value] || ''
    }

    return {
        words,
        charStates,
        wordIndex,
        charIndex,
        isActive,
        isFinished,
        elapsed,
        generateTest,
        handleKeydown,
        handleInput,
        stop,
        getResults,
        getCurrentWord,
    }
}
