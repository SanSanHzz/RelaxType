import { ref, onUnmounted } from 'vue'

export function useTimer({ mode, modeValue, onTick, onEnd }) {
    const timeRemaining = ref(0)
    const isRunning = ref(false)
    let interval = null
    let startedAt = 0

    function start() {
        if (isRunning.value) return
        if (mode.value === 'time') {
            timeRemaining.value = modeValue.value
            startedAt = Date.now()
            isRunning.value = true
            interval = setInterval(() => {
                const elapsed = (Date.now() - startedAt) / 1000
                timeRemaining.value = Math.max(0, modeValue.value - elapsed)
                if (onTick) onTick(timeRemaining.value)
                if (timeRemaining.value <= 0) {
                    stop()
                    if (onEnd) onEnd()
                }
            }, 100)
        } else {
            isRunning.value = true
            startedAt = Date.now()
        }
    }

    function stop() {
        isRunning.value = false
        if (interval) {
            clearInterval(interval)
            interval = null
        }
    }

    function reset() {
        stop()
        if (mode.value === 'time') {
            timeRemaining.value = modeValue.value
        } else {
            timeRemaining.value = 0
        }
    }

    function getElapsed() {
        return (Date.now() - startedAt) / 1000
    }

    onUnmounted(stop)

    return { timeRemaining, isRunning, start, stop, reset, getElapsed }
}
